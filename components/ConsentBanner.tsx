'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { readConsent, writeConsent, type ConsentChoice } from '@/lib/consent'
import { applyTracking } from '@/lib/tracking'

export default function ConsentBanner() {
  const pathname = usePathname() || '/'
  const [choice, setChoice] = useState<ConsentChoice | null | undefined>(undefined)

  useEffect(() => {
    setChoice(readConsent())
  }, [])

  useEffect(() => {
    if (choice === 'accepted') applyTracking(pathname)
  }, [choice, pathname])

  if (choice !== null) return null

  const choose = (next: ConsentChoice) => {
    writeConsent(next)
    setChoice(next)
  }

  return (
    <div className="consent-banner" role="dialog" aria-labelledby="consent-title" aria-describedby="consent-body">
      <div className="consent-banner-copy">
        <p id="consent-title" className="consent-banner-title">Cookies</p>
        <p id="consent-body">
          Cookies stay off until you choose. Accept turns on analytics. On marketing pages it also turns on advertising cookies. Assessment, booking, checkout and account pages never load advertising tags.{' '}
          <Link href="/privacy-policy">Privacy policy</Link>
        </p>
      </div>
      <div className="consent-banner-actions">
        <button type="button" className="consent-reject" onClick={() => choose('rejected')}>Reject</button>
        <button type="button" className="consent-accept" onClick={() => choose('accepted')}>Accept</button>
      </div>
    </div>
  )
}
