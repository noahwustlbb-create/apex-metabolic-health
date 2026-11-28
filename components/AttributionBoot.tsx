'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { captureAttribution, decoratePortalLinks, startAttribution } from '@/lib/attribution'
import { CONSENT_EVENT, readConsent } from '@/lib/consent'

/**
 * First-touch click ids, only after the visitor accepts cookies. Stores them
 * in this browser and copies them onto portal links. It does not load Google,
 * DoubleClick or LeadConnector, including on health pages.
 */
export default function AttributionBoot() {
  const pathname = usePathname()
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {
    const sync = () => setAllowed(readConsent() === 'accepted')
    sync()
    window.addEventListener(CONSENT_EVENT, sync)
    return () => window.removeEventListener(CONSENT_EVENT, sync)
  }, [])

  useEffect(() => {
    if (!allowed) return
    startAttribution()
    captureAttribution()
    decoratePortalLinks()
  }, [allowed, pathname])

  return null
}
