'use client'

import { useState } from 'react'
import Nav from '@/components/Nav'
import ImageryNote from '@/components/ImageryNote'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { captureLead } from '@/lib/captureLead'
import { captureAttribution, decorateUrl } from '@/lib/attribution'
import { PORTAL_ORIGIN, safeSignupRedirect } from '@/lib/portal'

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

function SignupFormInner() {
  const router = useRouter()
  const params = useSearchParams()
  // Accounts are created in the portal (Supabase auth): this page only collects
  // the email and hands off. It must never ask for a password it cannot use.
  const redirect = safeSignupRedirect(params.get('redirect'))

  const [email, setEmail] = useState('')
  const [touched, setTouched] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const trimmedEmail = email.trim()
  const valid = EMAIL_RE.test(trimmedEmail)
  const showInvalid = touched && trimmedEmail.length > 0 && !valid

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setTouched(true)
    if (!valid) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setLoading(true)

    // Best-effort lead capture: this form's job is to get the visitor to the
    // portal, so a delivery failure must never block the redirect.
    try {
      await captureLead({
        email: trimmedEmail,
        source: 'signup',
        program: 'New account registration',
      })
    } catch {
      /* captureLead already logs; both channels down shouldn't strand the user */
    }
    // The portal lives on a different origin, so next/router can't navigate there.
    // Only the portal gets the email in its URL, to prefill its own signup form,
    // along with any captured ad attribution params.
    if (redirect.startsWith(PORTAL_ORIGIN + '/')) {
      const attribution = captureAttribution()
      const sep = redirect.includes('?') ? '&' : '?'
      const target = `${redirect}${sep}email=${encodeURIComponent(trimmedEmail)}`
      window.location.href = decorateUrl(target, attribution)
    } else {
      router.push(redirect)
    }
  }

  const bad = (on: boolean) => (on ? ' su-input-bad' : '')

  return (
    <>
    <Nav />
    <main id="main-content" className="su al-page">
      <div className="su-form">

        <p className="su-kicker">{'// Create your account'}</p>
        <h1 className="stage-display su-title">
          Start with your email. The rest takes minutes.
        </h1>
        <p className="stage-lead su-lead">
          Your account holds your assessment, your results and your doctor&apos;s plan. You choose a password on the next step, in the secure patient portal.
        </p>

        <form onSubmit={handleSubmit} className="su-fields" noValidate>
          <label className="su-field">
            <span>Email</span>
            <input
              id="su-email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com"
              value={email}
              onChange={e => { setEmail(e.target.value); if (error) setError('') }}
              onBlur={() => setTouched(true)}
              aria-invalid={showInvalid || !!error}
              className={'su-input' + bad(showInvalid || !!error)}
              required
            />
            {showInvalid && <em className="su-err">Please enter a valid email address.</em>}
          </label>

          {error && !showInvalid && <p className="su-err" role="alert">{error}</p>}

          <button type="submit" disabled={!valid || loading} className="al-pill al-pill-lg su-submit">
            {loading ? 'Continuing' : 'Continue'}
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </form>

        <p className="su-alt">
          Already have an account? <a href="https://app.apexmetabolichealth.com.au/login">Log in</a>
        </p>
        <p className="su-alt su-phone">
          Prefer to talk? <a href="tel:+61468085700">Call 0468 085 700</a>, Mon to Fri, 9am to 5pm AEST.
        </p>
        <ImageryNote tone="light" />
      </div>

      <aside className="su-aside" aria-hidden="true">
        {/* A person, not a vial (no needles, vials or pens anywhere on the site). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="for-men" src="/photos/man-park-bench.webp" alt="" loading="lazy" decoding="async" />
        {/* Women's site (Noah, 15 Nov 2026): the same photo /start shows once she picks Women. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="for-women" src="/photos/woman-stairs.webp" alt="" loading="lazy" decoding="async" />
        <ul className="su-points">
          {[
            ['01', 'One blood panel', 'Collected near you, results in about 48 hours.'],
            ['02', 'A doctor reads them', 'An AHPRA-registered doctor, with your results open.'],
            ['03', 'A written plan', 'In your portal, with follow-ups when they are due.'],
          ].map(([n, t, b]) => (
            <li key={n}><span className="t-readout">{n}</span><strong>{t}</strong><span>{b}</span></li>
          ))}
        </ul>
      </aside>
    </main>
    </>
  )
}

export default function SignupForm() {
  return (
    <Suspense>
      <SignupFormInner />
    </Suspense>
  )
}
