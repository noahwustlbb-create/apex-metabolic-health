'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { captureAttribution, decoratePortalLinks, startAttribution } from '@/lib/attribution'

/**
 * Boots first-touch ad attribution on mount and re-runs capture + portal link
 * decoration on every client-side route change so gclid/gbraid/wbraid/utm_*
 * survive the walk to app.apexmetabolichealth.com.au.
 */
export default function AttributionBoot() {
  const pathname = usePathname()

  useEffect(() => {
    startAttribution()
  }, [])

  useEffect(() => {
    captureAttribution()
    decoratePortalLinks()
  }, [pathname])

  return null
}
