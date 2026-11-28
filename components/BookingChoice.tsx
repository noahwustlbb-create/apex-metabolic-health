'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

// Every consult is booked inside the portal (13 Nov 2026, the third-party
// booking tool is gone). /book explains the two consults and sends the visitor
// to create their account; the discovery call is a request form on this site.
const LINKS = {
  hormone: '/book',
  general: '/book',
  discovery: '/intake/discovery',
} as const

interface Props {
  type?: 'hormone' | 'general' | 'discovery'
  showDiscovery?: boolean
  delay?: number
}

export default function BookingChoice({ type = 'discovery', showDiscovery = false, delay = 0.6 }: Props) {
  const [chose, setChose] = useState<'book' | 'discovery' | 'call' | null>(null)
  const primaryLink = LINKS[type]
  const discoveryLink = LINKS.discovery
  const activeLink = chose === 'discovery' ? discoveryLink : primaryLink

  const consultLabel = type === 'hormone' ? 'Hormone consultation' : type === 'general' ? 'Protocol consultation' : 'Book now'
  const consultSub   = type === 'hormone' ? 'Comprehensive hormone consultation with your Apex doctor, booked from your portal.' : type === 'general' ? 'Protocol consultation with your Apex doctor, $199 ($125 for members), booked from your portal.' : 'Pick a time that suits you and speak to us today.'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease }}
      className="mt-10 w-full"
      style={{ maxWidth: 540 }}
    >
      <div
        className="rounded-2xl overflow-hidden"
        style={{ border: '1px solid rgba(53,164,224,0.15)', background: 'var(--surface)' }}
      >
        {/* Header */}
        <div className="px-6 py-4" style={{ borderBottom: '1px solid rgba(53,164,224,0.08)' }}>
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase" style={{ color: 'var(--blue)' }}>
            Next step
          </p>
          <p className="text-sm font-semibold mt-0.5" style={{ color: 'var(--text-primary)' }}>
            How would you like to proceed?
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!chose ? (
            <motion.div
              key="choice"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={showDiscovery ? 'flex flex-col' : 'grid grid-cols-1 sm:grid-cols-2'}
            >
              {/* Primary booking option: the portal, via /book */}
              <Link
                href={primaryLink}
                onClick={() => setChose('book')}
                className="flex gap-4 items-start p-5 transition-all duration-200"
                style={{ borderBottom: '1px solid rgba(53,164,224,0.08)', minHeight: 44 }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(53,164,224,0.04)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: 'rgba(53,164,224,0.08)', border: '1px solid rgba(53,164,224,0.18)' }}>
                  <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" aria-hidden="true">
                    <rect x="3" y="4" width="14" height="13" rx="2" stroke="#18709f" strokeWidth="1.4"/>
                    <path d="M3 8h14M7 2v4M13 2v4" stroke="#18709f" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-space-grotesk)' }}>
                    {consultLabel}
                  </p>
                  <p className="text-xs leading-relaxed mt-0.5" style={{ color: 'var(--text-primary)', opacity: 0.72 }}>
                    {consultSub}
                  </p>
                  <p className="text-xs font-semibold mt-1.5" style={{ color: 'var(--blue)' }}>Choose a time →</p>
                </div>
              </Link>

              {/* Free discovery call - only shown when showDiscovery=true */}
              {showDiscovery && (
                <Link
                  href={discoveryLink}
                  onClick={() => setChose('discovery')}
                  className="flex gap-4 items-start p-5 transition-all duration-200"
                  style={{ borderBottom: '1px solid rgba(53,164,224,0.08)', minHeight: 44 }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(53,164,224,0.04)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: 'rgba(53,164,224,0.08)', border: '1px solid rgba(53,164,224,0.18)' }}>
                    <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" aria-hidden="true">
                      <path d="M10 2a6 6 0 016 6c0 2.5-1 4.5-3 5.5V15a1 1 0 01-1 1H8a1 1 0 01-1-1v-1.5C5 12.5 4 10.5 4 8a6 6 0 016-6z" stroke="#18709f" strokeWidth="1.3"/>
                      <path d="M8 18h4" stroke="#18709f" strokeWidth="1.3" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-space-grotesk)' }}>
                      Free discovery call
                    </p>
                    <p className="text-xs leading-relaxed mt-0.5" style={{ color: 'var(--text-primary)', opacity: 0.72 }}>
                      Not sure where to start? A quick call to discuss your goals, no obligation.
                    </p>
                    <p className="text-xs font-semibold mt-1.5" style={{ color: 'var(--blue)' }}>Book free call →</p>
                  </div>
                </Link>
              )}

              {/* Wait for call */}
              <button
                onClick={() => setChose('call')}
                className="flex gap-4 items-start p-5 text-left transition-all duration-200 w-full"
                style={{ minHeight: 44 }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(53,164,224,0.04)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: 'rgba(53,164,224,0.08)', border: '1px solid rgba(53,164,224,0.18)' }}>
                  <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" aria-hidden="true">
                    <path d="M4 4.5A1.5 1.5 0 015.5 3h1.879a.5.5 0 01.478.355l1 3.5a.5.5 0 01-.284.604l-1.5.75a9.02 9.02 0 004.218 4.218l.75-1.5a.5.5 0 01.604-.284l3.5 1a.5.5 0 01.355.478V13.5A1.5 1.5 0 0114.5 15C8.701 15 4 10.299 4 4.5z" stroke="#18709f" strokeWidth="1.4" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-space-grotesk)' }}>
                    Wait for our call
                  </p>
                  <p className="text-xs leading-relaxed mt-0.5" style={{ color: 'var(--text-primary)', opacity: 0.72 }}>
                    We'll contact you within 1 business day to confirm your next step.
                  </p>
                  <p className="text-xs font-semibold mt-1.5" style={{ color: 'var(--blue)' }}>I'm happy to wait →</p>
                </div>
              </button>
            </motion.div>

          ) : chose === 'call' ? (
            <motion.div
              key="waiting"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease }}
              className="px-6 py-5 flex items-center gap-4"
            >
              <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center"
                style={{ background: 'rgba(53,164,224,0.1)', border: '1px solid rgba(53,164,224,0.2)' }}>
                <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
                  <path d="M3 8l4 4 6-7" stroke="#18709f" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Got it, we'll be in touch within 1 business day.</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-primary)', opacity: 0.72 }}>
                  Changed your mind?{' '}
                  <Link href={primaryLink} style={{ color: 'var(--blue)', display: 'inline-flex', alignItems: 'center', minHeight: 44 }}>Book a time from your portal.</Link>
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="booked"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease }}
              className="px-6 py-5 flex items-center gap-4"
            >
              <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center"
                style={{ background: 'rgba(53,164,224,0.1)', border: '1px solid rgba(53,164,224,0.2)' }}>
                <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
                  <path d="M3 8l4 4 6-7" stroke="#18709f" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {chose === 'discovery' ? 'Opening your request form.' : 'Taking you to book your consult.'}
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-primary)', opacity: 0.72 }}>
                  Still here?{' '}
                  <Link href={activeLink} style={{ color: 'var(--blue)', display: 'inline-flex', alignItems: 'center', minHeight: 44 }}>Click here to continue.</Link>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
