// Cookie choice for this browser. Tracking scripts read it and stay unloaded
// until the value is "accepted". Ad tags also stay unloaded on health pages.

export const CONSENT_STORAGE_KEY = 'apex-consent'
export const CONSENT_EVENT = 'apex-consent-change'

export type ConsentChoice = 'accepted' | 'rejected'

// Assessment, booking, checkout, account and intake routes. Advertising tags
// never load here, even after Accept. Analytics may, once accepted.
const HEALTH_PREFIXES = [
  '/start/quiz',
  '/checkout',
  '/signup',
  '/book',
  '/discovery-call',
  '/get-started',
  '/unsubscribe',
  '/intake',
  '/app',
  '/forms',
]

/** Google Consent Mode v2 defaults. Inline in <head>. No network request. */
export const CONSENT_DEFAULT_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  functionality_storage: 'denied',
  personalization_storage: 'denied',
  security_storage: 'granted',
  wait_for_update: 500
});
gtag('set', 'ads_data_redaction', true);
gtag('set', 'url_passthrough', true);
`.trim()

export function isHealthContext(pathname: string): boolean {
  const path = (pathname || '/').split('?')[0].split('#')[0] || '/'
  return HEALTH_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))
}

let memory: ConsentChoice | null = null

export function readConsent(): ConsentChoice | null {
  if (memory) return memory
  if (typeof window === 'undefined') return null
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    if (value === 'accepted' || value === 'rejected') return value
  } catch {
    /* private mode */
  }
  return null
}

export function writeConsent(choice: ConsentChoice): void {
  memory = choice
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice)
  } catch {
    /* private mode: the in-memory choice still holds for this page */
  }
  window.dispatchEvent(new Event(CONSENT_EVENT))
}
