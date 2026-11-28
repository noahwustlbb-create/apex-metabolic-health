// Loads analytics and, on marketing pages only, advertising tags.
// Called after a stored or fresh "accepted". Never call it before that.
// Health-context pages get Google Analytics only. They do not get Google Ads,
// Google Tag Manager (the container can inject Ads and DoubleClick) or the
// LeadConnector external tracker.

import { isHealthContext, readConsent } from '@/lib/consent'
import { POSTHOG_KEY, sanitizeUrl } from '@/lib/analytics'

const GA_ID = 'G-DFH5B44HVQ'
const AW_ID = 'AW-18089713060'
const GTM_ID = 'GTM-KTMMBP3M'
const LEADCONNECTOR_SRC = 'https://links.apexmetabolichealth.com.au/js/external-tracking.js'
const LEADCONNECTOR_ID = 'tk_f305a784711e4fb7ba579d4cc0264718'

const URL_PROPS = ['$current_url', '$referrer', '$initial_current_url', '$initial_referrer', '$prev_pageview_pathname']

type Gtag = (...args: unknown[]) => void

interface ApexWindow extends Window {
  dataLayer?: unknown[]
  gtag?: Gtag
  __apexGa?: boolean
  __apexAw?: boolean
}

function apexWindow(): ApexWindow {
  return window as ApexWindow
}

function ensureGtag(): Gtag {
  const w = apexWindow()
  w.dataLayer = w.dataLayer || []
  if (typeof w.gtag !== 'function') {
    w.gtag = function gtag() {
      // `arguments` is what gtag.js reads back out of the dataLayer.
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments)
    }
  }
  return w.gtag
}

function updateConsent(health: boolean) {
  const gtag = ensureGtag()
  gtag('consent', 'update', {
    analytics_storage: 'granted',
    ad_storage: health ? 'denied' : 'granted',
    ad_user_data: health ? 'denied' : 'granted',
    ad_personalization: health ? 'denied' : 'granted',
    functionality_storage: 'granted',
  })
  gtag('set', 'ads_data_redaction', health)
}

function addScript(id: string, src: string, attrs?: Record<string, string>) {
  if (document.getElementById(id)) return
  const script = document.createElement('script')
  script.id = id
  script.async = true
  script.src = src
  if (attrs) {
    for (const [key, value] of Object.entries(attrs)) script.setAttribute(key, value)
  }
  document.head.appendChild(script)
}

function loadAnalytics() {
  const w = apexWindow()
  addScript('apex-gtag', `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`)
  const gtag = ensureGtag()
  if (!w.__apexGa) {
    gtag('js', new Date())
    gtag('config', GA_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    })
    w.__apexGa = true
  }
}

// The GA4 property is linked to a Google Ads conversion. Loading gtag.js on a
// health page makes that conversion fire at googlesyndication, even with ad
// storage denied. A direct page_view to Google Analytics does not.
let lastHealthPath = ''
function loadHealthAnalytics() {
  const path = window.location.pathname
  if (path === lastHealthPath) return
  lastHealthPath = path
  const key = 'apex-ga-cid'
  let cid = ''
  try {
    cid = sessionStorage.getItem(key) || ''
    if (!cid) {
      cid = `${Math.floor(Math.random() * 1e10)}.${Math.floor(Date.now() / 1000)}`
      sessionStorage.setItem(key, cid)
    }
  } catch {
    cid = `${Math.floor(Math.random() * 1e10)}.${Math.floor(Date.now() / 1000)}`
  }
  const url = new URL('https://www.google-analytics.com/g/collect')
  url.searchParams.set('v', '2')
  url.searchParams.set('tid', GA_ID)
  url.searchParams.set('cid', cid)
  url.searchParams.set('en', 'page_view')
  url.searchParams.set('dl', String(sanitizeUrl(window.location.href)))
  url.searchParams.set('dt', document.title.slice(0, 200))
  url.searchParams.set('ul', navigator.language.toLowerCase())
  const img = new Image()
  img.src = url.toString()
}

function loadAdvertising() {
  const w = apexWindow()
  const gtag = ensureGtag()
  if (!w.__apexAw) {
    gtag('config', AW_ID)
    w.__apexAw = true
  }
  if (!document.getElementById('apex-gtm')) {
    w.dataLayer = w.dataLayer || []
    w.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })
    addScript('apex-gtm', `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`)
  }
  addScript('apex-leadconnector', LEADCONNECTOR_SRC, { 'data-tracking-id': LEADCONNECTOR_ID })
}

async function initPosthog(health: boolean) {
  if (window.location.hostname === 'localhost') return
  const { default: posthog } = await import('posthog-js')
  const ph = posthog as typeof posthog & { __loaded?: boolean; stopSessionRecording?: () => void; startSessionRecording?: () => void }
  if (ph.__loaded) {
    if (health) ph.stopSessionRecording?.()
    else ph.startSessionRecording?.()
    return
  }
  posthog.init(POSTHOG_KEY, {
    api_host: '/ingest',
    ui_host: 'https://us.posthog.com',
    person_profiles: 'identified_only',
    capture_pageview: 'history_change',
    capture_pageleave: true,
    external_scripts_inject_target: 'head',
    capture_exceptions: true,
    respect_dnt: true,
    debug: false,
    mask_all_text: true,
    disable_session_recording: health,
    session_recording: {
      maskAllInputs: true,
      maskTextSelector: '*',
      blockSelector: '[data-ph-block]',
      recordHeaders: false,
      recordBody: false,
    },
    before_send: (event) => {
      if (!event) return event
      for (const key of URL_PROPS) {
        if (event.properties?.[key] !== undefined) event.properties[key] = sanitizeUrl(event.properties[key])
      }
      if (event.$set) {
        for (const key of URL_PROPS) {
          if (event.$set[key] !== undefined) event.$set[key] = sanitizeUrl(event.$set[key])
        }
      }
      return event
    },
    loaded: (client) => client.register({ app: 'site' }),
  })
}

/** Apply the stored choice to this path. No-op unless the visitor accepted. */
export function applyTracking(pathname: string): void {
  if (typeof window === 'undefined') return
  if (readConsent() !== 'accepted') return
  const health = isHealthContext(pathname)
  updateConsent(health)
  if (health) loadHealthAnalytics()
  else {
    loadAnalytics()
    loadAdvertising()
  }
  void initPosthog(health)
}
