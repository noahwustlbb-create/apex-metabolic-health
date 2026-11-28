'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'

const ease = [0.22, 1, 0.36, 1] as const

const LEFT_CALLOUTS = [
  {
    title: 'Biomarker Trends',
    body: 'Every draw plots a point. Patterns emerge across months, not single moments.',
  },
  {
    title: 'Biological Age',
    body: 'See how your biology ages relative to your chronological years.',
  },
  {
    title: 'Review Timeline',
    body: 'Know exactly when your next review is, and what will be assessed.',
  },
]

const RIGHT_CALLOUTS = [
  {
    title: 'Protocol Visibility',
    body: 'Your current protocol, dosing schedule, and doctor notes. Always visible.',
  },
  {
    title: 'Clinical Progress',
    body: 'Track your treatment response between consultations, not just at them.',
  },
  {
    title: 'Clinical Team',
    body: 'Message your care team directly from the app without leaving the platform.',
  },
]

export function AppPhoneMockup({ inView, delay = 0.2 }: { inView: boolean; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.85, delay, ease }}
      className="flex justify-center"
    >
      <div
        style={{
          width: 240,
          borderRadius: 32,
          background: 'var(--elevated-high)',
          border: '1.5px solid rgba(53,164,224,0.15)',
          boxShadow:
            '0 48px 80px rgba(0,0,0,0.7), 0 0 80px rgba(53,164,224,0.07), 0 0 160px rgba(53,164,224,0.03)',
          padding: '10px 10px 16px',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
          <div
            style={{
              width: 72,
              height: 6,
              borderRadius: 3,
              background: 'var(--surface)',
              border: '1px solid rgba(53,164,224,0.08)',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 8px',
            marginBottom: 10,
          }}
        >
          <span style={{ fontSize: 7, color: 'var(--text-primary)', fontWeight: 700 }}>9:41</span>
          <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
            {[3, 4, 5, 6].map((h) => (
              <div
                key={h}
                style={{
                  width: 2.5,
                  height: h,
                  borderRadius: 1,
                  background: h >= 5 ? 'var(--blue)' : 'rgba(53,164,224,0.12)',
                }}
              />
            ))}
            <div
              style={{
                width: 14,
                height: 7,
                borderRadius: 2,
                border: '1px solid rgba(53,164,224,0.14)',
                marginLeft: 2,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 1,
                  top: 1,
                  bottom: 1,
                  width: '75%',
                  borderRadius: 1,
                  background: 'var(--blue)',
                }}
              />
            </div>
          </div>
        </div>

        <div
          style={{
            padding: '0 8px 10px',
            borderBottom: '1px solid rgba(53,164,224,0.07)',
            marginBottom: 10,
          }}
        >
          <p
            style={{
              fontSize: 6.5,
              color: 'var(--text-primary)',
              letterSpacing: '0.18em',
              fontWeight: 700,
              textTransform: 'uppercase',
              marginBottom: 2,
            }}
          >
            APEX
          </p>
          <p
            style={{
              fontSize: 12,
              fontWeight: 800,
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-space-grotesk)',
              letterSpacing: '-0.02em',
            }}
          >
            Dashboard
          </p>
        </div>

        <div
          style={{
            margin: '0 6px 8px',
            padding: '10px',
            borderRadius: 10,
            background: 'rgba(53,164,224,0.04)',
            border: '1px solid rgba(53,164,224,0.12)',
          }}
        >
          <p
            style={{
              fontSize: 7,
              color: 'var(--blue-dark)',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            Biological Age
          </p>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              marginBottom: 7,
            }}
          >
            <div>
              <span
                style={{
                  fontSize: 30,
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-space-grotesk)',
                  lineHeight: 1,
                  letterSpacing: '-0.04em',
                }}
              >
                31
              </span>
              <span style={{ fontSize: 7.5, color: 'var(--text-primary)', display: 'block', marginTop: 1 }}>
                biological
              </span>
            </div>
            <div style={{ textAlign: 'right', paddingBottom: 10 }}>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-space-grotesk)',
                  lineHeight: 1,
                }}
              >
                38
              </span>
              <span style={{ fontSize: 7.5, color: 'var(--blue-dark)', display: 'block', marginTop: 1 }}>
                chronological
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <svg viewBox="0 0 10 10" fill="none" width="8" height="8" aria-hidden="true">
              <path
                d="M5 8V2M2 5l3-3 3 3"
                stroke="#18709f"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span style={{ fontSize: 7.5, color: 'var(--blue-dark)', fontWeight: 700 }}>
              Biological age tracked over time
            </span>
          </div>
        </div>

        <div
          style={{
            margin: '0 6px 8px',
            padding: '8px 10px',
            borderRadius: 8,
            background: 'var(--bg)',
            border: '1px solid rgba(0,0,0,0.07)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 6,
            }}
          >
            <p style={{ fontSize: 7.5, fontWeight: 700, color: 'var(--text-primary)' }}>Hormone profile</p>
            <span style={{ fontSize: 8, color: 'var(--blue-dark)', fontWeight: 700 }}>22.4 nmol/L</span>
          </div>
          <svg
            viewBox="0 0 200 38"
            fill="none"
            width="100%"
            style={{ display: 'block' }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#18709f" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#18709f" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 30 L32 26 L64 20 L96 16 L128 11 L160 7 L200 4"
              stroke="#18709f"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M0 30 L32 26 L64 20 L96 16 L128 11 L160 7 L200 4 L200 38 L0 38 Z"
              fill="url(#sparkGrad)"
            />
          </svg>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 3 }}>
            <span style={{ fontSize: 6.5, color: 'var(--text-primary)' }}>Jan</span>
            <span style={{ fontSize: 6.5, color: 'var(--text-primary)' }}>Apr</span>
            <span style={{ fontSize: 6.5, color: 'var(--blue-dark)', fontWeight: 600 }}>Now</span>
          </div>
        </div>

        <div
          style={{
            margin: '0 6px',
            padding: '8px 10px',
            borderRadius: 8,
            background: 'var(--bg)',
            border: '1px solid rgba(0,0,0,0.07)',
          }}
        >
          <div
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
          >
            <p style={{ fontSize: 7.5, fontWeight: 700, color: 'var(--text-primary)' }}>Active Protocol</p>
            <div
              style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--blue)', opacity: 0.7 }}
            />
          </div>
          <p style={{ fontSize: 7.5, color: 'var(--blue-dark)', marginTop: 3 }}>
            Next review: 14 Aug 2025
          </p>
        </div>

        <div
          style={{
            marginTop: 12,
            padding: '0 6px',
            display: 'flex',
            justifyContent: 'space-around',
          }}
        >
          {['Dashboard', 'Results', 'Protocol', 'Team'].map((tab, i) => (
            <div
              key={tab}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 3,
                  background: i === 0 ? 'rgba(53,164,224,0.1)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 1,
                    background: i === 0 ? 'var(--blue)' : '#0a0e1a',
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: 5.5,
                  color: i === 0 ? 'var(--blue-dark)' : '#9ca3af',
                  fontWeight: i === 0 ? 700 : 400,
                }}
              >
                {tab}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function LeftCallout({ title, body, index, inView }: { title: string; body: string; index: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.4 + index * 0.1, ease }}
      className="flex flex-col items-end text-right gap-1.5"
    >
      <div className="flex items-center gap-2.5">
        <p
          className="text-sm font-semibold"
          style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--text-primary)' }}
        >
          {title}
        </p>
        <div
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{ background: 'rgba(53,164,224,0.55)' }}
        />
      </div>
      <p
        className="text-xs leading-relaxed"
        style={{ color: 'var(--text-primary)', maxWidth: '200px' }}
      >
        {body}
      </p>
    </motion.div>
  )
}

function RightCallout({ title, body, index, inView }: { title: string; body: string; index: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.4 + index * 0.1, ease }}
      className="flex flex-col items-start text-left gap-1.5"
    >
      <div className="flex items-center gap-2.5">
        <div
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{ background: 'rgba(53,164,224,0.55)' }}
        />
        <p
          className="text-sm font-semibold"
          style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--text-primary)' }}
        >
          {title}
        </p>
      </div>
      <p
        className="text-xs leading-relaxed pl-4"
        style={{ color: 'var(--text-primary)', maxWidth: '200px' }}
      >
        {body}
      </p>
    </motion.div>
  )
}

export default function AppFeature() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="app-feature"
      className="relative overflow-hidden section-pad"
      style={{ backgroundColor: 'var(--surface)' }}
      aria-label="Apex app"
    >
      
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 60%, rgba(53,164,224,0.04) 0%, transparent 55%)',
        }}
      />

      <div ref={ref} className="container-tight relative z-10">

        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease }}
            className="label mb-5"
          >
            Apex App
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="display-heading mx-auto"
            style={{ fontSize: 'clamp(32px, 3.5vw, 56px)', maxWidth: '600px' }}
          >
            Your care,{' '}
            <span style={{ color: 'var(--blue-dark)' }}>
              visible over time.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.16, ease }}
            className="text-base leading-relaxed mt-4 mx-auto"
            style={{ color: 'var(--text-primary)', maxWidth: '480px' }}
          >
            Biomarkers, protocols, and clinical progress, in one place. Built for continuity, not just your next appointment.
          </motion.p>
        </div>

        <div className="hidden lg:grid grid-cols-[1fr_auto_1fr] gap-12 items-center mb-14">
          <div className="flex flex-col gap-10 justify-center">
            {LEFT_CALLOUTS.map((c, i) => (
              <LeftCallout key={c.title} title={c.title} body={c.body} index={i} inView={isInView} />
            ))}
          </div>
          <AppPhoneMockup inView={isInView} delay={0.2} />
          <div className="flex flex-col gap-10 justify-center">
            {RIGHT_CALLOUTS.map((c, i) => (
              <RightCallout key={c.title} title={c.title} body={c.body} index={i} inView={isInView} />
            ))}
          </div>
        </div>

        <div className="lg:hidden flex flex-col items-center gap-10 mb-10">
          <AppPhoneMockup inView={isInView} delay={0.2} />
          <div className="grid grid-cols-2 gap-5 w-full">
            {[...LEFT_CALLOUTS, ...RIGHT_CALLOUTS].map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.07, ease }}
                className="flex flex-col gap-1.5"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-1 h-1 rounded-full flex-shrink-0"
                    style={{ background: 'rgba(53,164,224,0.55)' }}
                  />
                  <p
                    className="text-xs font-semibold"
                    style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--text-primary)' }}
                  >
                    {c.title}
                  </p>
                </div>
                <p
                  className="text-[11px] leading-relaxed pl-3"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {c.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.75, ease }}
          className="flex flex-col items-center gap-3"
        >
          <Link href="/membership" className="btn-primary">
            Join Apex Membership
            <svg viewBox="0 0 16 16" fill="none" width="14" height="14" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <p className="text-xs" style={{ color: 'var(--blue-dark)' }}>
            App included with all active memberships at launch
          </p>
        </motion.div>

      </div>
    </section>
  )
}
