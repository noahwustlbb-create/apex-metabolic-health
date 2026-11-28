'use client'

import { useReducedMotionSafe } from '@/lib/useReducedMotionSafe'
import { useRef } from 'react'
import Link from 'next/link'
import PanelWheel from './PanelWheel'
import { motion, useInView } from 'framer-motion'
import RevealText from '@/components/motion/RevealText'

const ease = [0.22, 1, 0.36, 1] as const

/** What the doctor orders. Test names only, grouped the way the report groups them. */
// Mirrors the iMedical panels exactly (checkout, 17 Sep 2026). Change both together.
const MEN = [
  ['Hormones', 'Total and free androgen markers, SHBG, oestradiol, LH, FSH, prolactin, progesterone, DHEA-S, cortisol'],
  ['Growth', 'IGF-1, growth hormone'],
  ['Thyroid', 'TSH'],
  ['Prostate', 'PSA'],
  ['Chemistry (MBA20)', 'Glucose, liver function, kidney function, electrolytes, calcium, uric acid, cholesterol, triglycerides'],
  ['Blood and inflammation', 'Full blood count including haematocrit, hs-CRP'],
]
const WOMEN = [
  ['Hormones', 'Oestradiol, progesterone, total and free androgen markers, SHBG, LH, FSH, prolactin, DHEA-S, cortisol'],
  ['Thyroid', 'TSH, free T4, free T3'],
  ['Chemistry (MBA20)', 'Glucose, liver function, kidney function, electrolytes, calcium, uric acid, cholesterol, triglycerides'],
  ['Metabolic', 'HbA1c, lipase'],
  ['Iron and vitamins', 'Iron studies including ferritin, vitamin D'],
  ['Blood and inflammation', 'Full blood count, hs-CRP'],
]

/**
 * PROVE, part three: exactly what is on the panel, for men and for women.
 * Two glass columns on a mesh field; the doctor adds or removes markers on
 * the call, and the copy says so.
 */
export default function PanelMarkers() {
  const reduced = useReducedMotionSafe()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-120px' })
  const reveal = (delay: number, y = 22) =>
    reduced ? { initial: false as const } : { initial: { opacity: 0, y }, animate: inView ? { opacity: 1, y: 0 } : {}, transition: { duration: 0.7, delay, ease } }

  return (
    <section ref={ref} id="panel" className="band-light section-y" style={{ background: 'var(--surface)' }} aria-label="What is on the panel">
      <div className="container-x">
        <div className="max-w-2xl mb-12 md:mb-16">
          <RevealText as="h2" className="t-h2" style={{ marginBottom: 20 }} text="Every marker, for men and for women." />
          <motion.p {...reveal(0.3, 14)} className="t-body" style={{ color: 'var(--text-secondary)', maxWidth: '54ch' }}>
            This is the baseline your doctor orders. Nothing is hidden behind a consult. The markers differ by sex because the questions do.
          </motion.p>
        </div>
        <PanelWheel men={MEN as [string, string][]} women={WOMEN as [string, string][]} />
        {/* Ultrahuman Vision Cloud: bring the bloods you already have. */}
        <motion.div {...reveal(0.4)} className="pw-upload">
          <div>
            <p className="pw-upload-t">Had bloods in the last year?</p>
            <p className="pw-upload-b">Upload the report after you sign up. We read every marker into your portal, and your doctor goes through it with you, so you may not need to retest.</p>
          </div>
          <a href="https://app.apexmetabolichealth.com.au/signup?next=upload" className="stage-link">Upload your results</a>
        </motion.div>
        <motion.div {...reveal(0.5)} className="flex flex-wrap items-center justify-between gap-4 mt-8">
          <p className="text-[12.5px] leading-relaxed m-0" style={{ color: 'var(--text-muted)', maxWidth: '62ch' }}>
            Collected at any of 4,000+ accredited centres. Most results are back within 48 hours and reviewed by your doctor before your call.
          </p>
          <Link href="/programs/pathology" className="link-draw tap44 text-[15px] font-medium" style={{ color: 'var(--color-accent-fg)' }}>
            See the pathology pathway
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
