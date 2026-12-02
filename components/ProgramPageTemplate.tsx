'use client'

import { useState, useEffect, Fragment } from 'react'
import { useRouter } from 'next/navigation'
import { AnimatePresence } from 'framer-motion'
import { getImageProps } from 'next/image'
import Image from '@/components/audience/Img'
import { womenPreload } from '@/components/audience/preload'
import DevicePicture from '@/components/audience/DevicePicture'
import { Accent, accent } from '@/components/audience/Accent'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ImageryNote from '@/components/ImageryNote'
import HeroStartModal from '@/components/HeroStartModal'
import TrustChips from '@/components/TrustChips'
import FieldNotes from '@/components/FieldNotes'
import { notesFor } from '@/lib/field-notes'
import { CLINIC_PHONE_DISPLAY, CLINIC_PHONE_E164 } from '@/lib/contact'

/**
 * Program pages in the AlgoRx system (12 Nov 2026), the same tokens, type and
 * cards as the home page and /order-bloods (styles/algo.css + styles/programs-al.css).
 * Order, phone first: full-bleed photo hero (headline bottom-left, one CTA, the
 * phone number) -> what it is (bordered cards + one photo card) -> photo break
 * -> numbered steps on black -> what's included (bordered cards + one photo
 * card) -> FAQ accordion -> photo CTA band. Content is unchanged and comes
 * from lib/program-configs.ts. No medicines, vials, pens or prices anywhere.
 */

export interface ProgramPageConfig {
  slug: string
  name: string
  category: string

  headline: string
  headlineAccent: string
  heroBody: string
  heroBullets: string[]
  /** Legacy fields from the old bento hero. Not rendered. */
  heroBentoPortrait?: string
  heroBentoStat?: { value: string; label: string }
  heroBentoLifestyle?: string

  empathyHeadline: string
  empathyBody: string
  empathyChips: string[]
  empathyImage?: string

  evidenceHeadline: string
  evidencePoints: { value: string; label: string; detail: string }[]
  evidenceImage?: string

  processSteps: { title: string; body: string; time: string; image?: string }[]

  mechanismHeadline: string
  mechanismBody: string
  mechanismFeatures: { title: string; body: string }[]
  mechanismImage?: string

  faqs: { q: string; a: string }[]

  ctaHeadline: string
  ctaBody: string
  ctaImage?: string
  intakeUrl?: string

  /** Copy shown instead on the women's site (Noah, 15 Nov 2026), only where it differs. Lists line up by
   *  position with the men's list; `undefined`, or a field left out, keeps the men's line. */
  women?: WomenCopy
}

type WomenCopy = {
  category?: string
  heroBody?: string
  empathyHeadline?: string
  empathyBody?: string
  empathyChips?: (string | undefined)[]
  evidencePoints?: ({ label?: string; detail?: string } | undefined)[]
  mechanismHeadline?: string
  mechanismBody?: string
  mechanismFeatures?: ({ title?: string; body?: string } | undefined)[]
  faqs?: ({ q?: string; a?: string } | undefined)[]
  ctaHeadline?: string
  ctaBody?: string
}

/** One line of copy with a women's version. Both ship; html[data-audience] shows one (.for-men / .for-women in
 *  stage.css), so the men's line never flashes on the women's site. Same text, or no women's line: plain text. */
function T({ m, w, acc }: { m: string; w?: string; acc?: boolean }) {
  const f = (t: string) => (acc ? accent(t) : t)
  if (w === undefined || w === m) return <>{f(m)}</>
  return <><span className="for-men">{f(m)}</span><span className="for-women">{f(w)}</span></>
}

// ─── Photos (repo images only; one distinct hero per page, no repeat within a page) ──
// pos / posM are object-position on desktop / phone, set on the subject's face.

// women: the photo shown instead once the visitor has picked Women (Noah, 15 Nov 2026). Both ship in the HTML;
// html[data-audience] hides one (.for-men / .for-women in stage.css), so there is no flash.
type Shot = { src: string; alt: string; pos?: string; posM?: string; posD?: string; portrait?: boolean; women?: Shot }

const IMG = {
  windowMan: { src: '/photos/hero-window-portrait.webp', alt: 'Man looking out of a window in low evening light', pos: '50% 30%', posM: '62% 30%', posD: '50% 20%', portrait: true },
  kitchenMan: { src: '/photos/man-kitchen-dawn.webp', alt: 'Man leaning on a kitchen bench at dawn', pos: '50% 28%', posM: '55% 25%', posD: '50% 18%', portrait: true },
  greyMan: { src: '/photos/portrait-man.webp', alt: 'Portrait of a grey-haired man in a black t-shirt', pos: '50% 26%', posM: '50% 22%', posD: '50% 14%', portrait: true },
  hairBack: { src: '/team/hair-editorial.webp', alt: 'The back of a man’s head and hairline, close up', pos: '50% 30%', posM: '50% 22%', posD: '50% 20%', portrait: true },
  darkWoman: { src: '/photos/portrait-woman.webp', alt: 'Portrait of a woman with dark hair in a black t-shirt', pos: '50% 26%', posM: '50% 20%', posD: '50% 16%', portrait: true },
  oceanWindow: { src: '/photos/hero-window-wide.webp', alt: 'Man looking out over the ocean from a high window', pos: '50% 40%', posM: '40% 40%' },
  balconyCall: { src: '/photos/man-balcony-call.webp', alt: 'Man on a phone call on a coastal balcony', pos: '50% 30%', posM: '46% 30%' },
  duskWoman: { src: '/photos/hero-window-woman.webp', alt: 'Woman looking out at the ocean at dusk', pos: '30% 50%', posM: '22% 50%' },
  phoneDesk: { src: '/photos/device-tablet-1600.webp', alt: 'A tablet showing a glowing outline of the human body beside four result rings', pos: '50% 50%', posM: '50% 50%' },
  // 13 Nov 2026 (Noah): the hand-held phone becomes his device render.
  phoneHand: { src: '/photos/device-phone-1200.webp', alt: 'A phone showing a glowing outline of the human body', pos: '50% 46%', portrait: true },
  balance: { src: '/photos/injury-hero.webp', alt: 'Man doing a single-leg balance exercise in a home gym', pos: '50% 30%', posM: '50% 30%', posD: '50% 0%', portrait: true },
  runner: { src: '/photos/performance-hero.webp', alt: 'Man running on a coastal path at dawn', pos: '50% 35%', posM: '45% 35%', posD: '50% 8%', portrait: true },
  sprintMan: { src: '/photos/man-sprint-track.webp', alt: 'Man sprinting on a running track, seen from above', pos: '80% 40%', posM: '84% 42%', posD: '70% 40%', portrait: true },
  sprintWoman: { src: '/photos/woman-sprint-night.webp', alt: 'Woman sprinting on a track at night', pos: '50% 40%', posM: '50% 40%', posD: '50% 30%', portrait: true },
  trailRun: { src: '/photos/woman-trail-run.webp', alt: 'Woman running up a grassy volcanic hillside under a grey sky', pos: '50% 50%', posM: '50% 50%', posD: '50% 45%', portrait: true },
  trackRest: { src: '/photos/man-track-rest.webp', alt: 'Man bent over, hands on knees, catching his breath on a running track', pos: '50% 30%', posM: '50% 30%', posD: '50% 20%', portrait: true },
  womanKitchen: { src: '/photos/woman-kitchen.webp', alt: 'Woman holding a glass of water in a sunlit kitchen', pos: '50% 28%', posD: '50% 12%', portrait: true },
  womanStairs: { src: '/photos/woman-stairs.webp', alt: 'Woman climbing outdoor stairs above the coast', pos: '50% 28%', posD: '50% 3%', portrait: true },
  womanLaptop: { src: '/photos/woman-laptop-1400.webp', alt: 'A woman in her forties working on a laptop at a marble kitchen bench', pos: '50% 26%', posM: '50% 24%', posD: '50% 22%', portrait: true },
  womanCall: { src: '/photos/woman-video-call.webp', alt: 'Woman on a video call at a laptop by a window', pos: '50% 34%', posM: '45% 34%', posD: '50% 15%', portrait: true },
  parkBench: { src: '/photos/man-park-bench.webp', alt: 'Man in a hoodie resting on a park bench', pos: '50% 26%', posD: '50% 17%', portrait: true },
  kettlebell: { src: '/photos/man-kettlebell.webp', alt: 'Man resting between sets in a timber-walled home gym', pos: '50% 30%', posD: '50% 0%', portrait: true },
  // Women's photo set, 16 Nov 2026: one woman per program hero on the women's site (3:4 portraits).
  wKettlebell: { src: '/photos/woman-performance-kettlebell.webp', alt: 'A woman lifting a kettlebell in a timber-walled home gym', pos: '50% 18%', posM: '50% 16%', posD: '50% 8%', portrait: true },
  wWalk: { src: '/photos/woman-weight-loss-walk.webp', alt: 'A woman walking a coastal path at sunrise with a city skyline in the distance', pos: '50% 18%', posM: '50% 16%', posD: '50% 8%', portrait: true },
  wVerandah: { src: '/photos/woman-menopause-verandah.webp', alt: 'A woman in her fifties holding a mug on a sunlit verandah', pos: '50% 18%', posM: '50% 16%', posD: '50% 8%', portrait: true },
  wSkin: { src: '/photos/woman-skin-portrait.webp', alt: 'Portrait of a woman with auburn hair and freckles in a knit jumper', pos: '50% 30%', posM: '50% 28%', posD: '50% 22%', portrait: true },
  wBlood: { src: '/photos/woman-blood-test.webp', alt: 'A woman seated in a clinic chair with a small plaster on her inner arm', pos: '50% 22%', posM: '50% 20%', posD: '50% 12%', portrait: true },
  wStretch: { src: '/photos/woman-recovery-stretch.webp', alt: 'A woman stretching her leg on a mat in a sunlit living room', pos: '50% 22%', posM: '50% 20%', posD: '50% 14%', portrait: true },
  wHike: { src: '/photos/woman-longevity-hike.webp', alt: 'A woman in her late fifties walking a eucalypt bush track in morning light', pos: '50% 18%', posM: '50% 16%', posD: '50% 8%', portrait: true },
  wHair: { src: '/photos/woman-hair-window.webp', alt: 'A woman with long dark hair running a hand through it by a window', pos: '50% 22%', posM: '50% 20%', posD: '50% 16%', portrait: true },
} satisfies Record<string, Shot>

const texture = (slug: string, tone: string): Shot => ({ src: `/programs-grid/${slug}-1200.webp`, alt: `Close-up natural texture in ${tone} tones` })

type ProgramPhotos = { hero: Shot; card: Shot; brk: Shot; bandA: Shot; bandB: Shot; how: Shot; cta: Shot }

const PORTAL_CARD: Shot = { ...IMG.phoneHand, posM: '50% 45%', posD: '50% 32%' }

// No young couple anywhere (Noah, 13 Nov 2026: "our target audience isn't young couples"). Wide-band crops for
// the photos that replace it, measured by Hugo (HUGO-SPEC.md section C).
const BAND = {
  duskWoman: { ...IMG.duskWoman, posM: '22% 50%', posD: '30% 0%' },
  oceanWindow: { ...IMG.oceanWindow, posM: '35% 40%', posD: '50% 5%' },
} satisfies Record<string, Shot>

// hero: first screen · card: photo card in "What it is" · brk: photo break ·
// bandA: after How it works · bandB: between What's included and the FAQ ·
// how: phone-only photo between steps 02 and 03 · cta: closing band.
const PHOTOS: Record<string, ProgramPhotos> = {
  // Hero: the sprinter, for men as for women (Noah, 15 Nov 2026: "Do the same for men").
  'hormone-optimisation': { hero: IMG.sprintMan, card: IMG.parkBench, brk: IMG.womanKitchen, bandA: IMG.kettlebell, bandB: BAND.duskWoman, how: IMG.womanCall, cta: IMG.womanStairs },
  'metabolic-weight-loss': { hero: IMG.kitchenMan, card: IMG.womanKitchen, brk: BAND.oceanWindow, bandA: IMG.womanStairs, bandB: IMG.parkBench, how: IMG.kettlebell, cta: IMG.duskWoman },
  longevity: { hero: IMG.greyMan, card: { ...IMG.womanStairs, pos: '50% 22%', posM: '50% 22%', posD: '50% 20%' }, brk: IMG.runner, bandA: BAND.oceanWindow, bandB: IMG.womanKitchen, how: IMG.duskWoman, cta: IMG.womanCall },
  'hair-restoration': { hero: IMG.hairBack, card: texture('hair-restoration', 'green'), brk: IMG.parkBench, bandA: IMG.womanCall, bandB: BAND.duskWoman, how: IMG.kettlebell, cta: IMG.womanKitchen },
  'skin-regeneration': { hero: IMG.darkWoman, card: texture('skin-regeneration', 'soft rose'), brk: IMG.womanKitchen, bandA: IMG.womanCall, bandB: BAND.oceanWindow, how: IMG.duskWoman, cta: IMG.womanStairs },
  'injury-repair': { hero: IMG.balance, card: IMG.kettlebell, brk: IMG.trackRest, bandA: IMG.parkBench, bandB: BAND.duskWoman, how: IMG.womanKitchen, cta: IMG.womanCall },
  'performance-plus': { hero: IMG.sprintMan, card: IMG.kettlebell, brk: IMG.sprintWoman, bandA: { ...IMG.balconyCall, posM: '46% 30%', posD: '50% 20%' }, bandB: IMG.parkBench, how: IMG.womanCall, cta: IMG.trackRest },
  'sexual-health': { hero: IMG.balconyCall, card: texture('sexual-health', 'deep red'), brk: { ...IMG.womanKitchen, posM: '50% 28%', posD: '50% 12%' }, bandA: IMG.parkBench, bandB: IMG.womanCall, how: IMG.duskWoman, cta: IMG.oceanWindow },
  pathology: { hero: IMG.womanCall, card: texture('pathology', 'dark red'), brk: IMG.parkBench, bandA: BAND.duskWoman, bandB: IMG.womanKitchen, how: IMG.womanStairs, cta: IMG.windowMan },
}
// The women's site: only the slots that show a man change, and no page repeats a photo. A hero twin keeps the
// same shape as the hero it replaces (portrait for portrait, wide for wide) so the layout does not move.
const PHOTOS_WOMEN: Record<string, Partial<ProgramPhotos>> = {
  // Hero is the sprinter (Noah, 15 Nov 2026: "for women's hormone make it this photo"), the same photo as the
  // women's Hormone card on the home page. Performance Optimisation has its own kettlebell photo (16 Nov 2026).
  'hormone-optimisation': { hero: IMG.sprintWoman, card: IMG.womanLaptop, bandA: IMG.trailRun },
  'metabolic-weight-loss': { hero: IMG.wWalk, card: IMG.womanLaptop, brk: IMG.trailRun, bandB: BAND.duskWoman, how: IMG.darkWoman, cta: IMG.womanCall },
  // Longevity also shows the Field Notes rail (trail run, sprinter, laptop), so those three stay off the page.
  longevity: { hero: IMG.wHike, card: texture('longevity', 'deep green'), brk: IMG.womanKitchen, bandA: BAND.duskWoman, how: { ...IMG.womanStairs, posM: '50% 6%' } },
  'hair-restoration': { hero: IMG.wHair, brk: IMG.womanStairs, how: IMG.womanLaptop },
  'skin-regeneration': { hero: IMG.wSkin, bandB: IMG.trailRun },
  'injury-repair': { hero: IMG.wStretch, card: IMG.sprintWoman, brk: IMG.trailRun, bandA: { ...IMG.womanLaptop, posD: '50% 20%' } },
  'performance-plus': { hero: IMG.wKettlebell, card: IMG.womanStairs, brk: IMG.trailRun, bandA: BAND.duskWoman, bandB: IMG.womanKitchen, cta: IMG.darkWoman },
  // The one page whose hero changes shape (wide to portrait): data-portrait-w on the hero handles the desktop layout.
  'sexual-health': { hero: IMG.wVerandah, bandA: IMG.womanStairs, bandB: BAND.duskWoman, how: IMG.womanLaptop, cta: IMG.darkWoman },
  pathology: { hero: IMG.wBlood, brk: IMG.womanLaptop, cta: IMG.darkWoman },
}
const SLOTS = ['hero', 'card', 'brk', 'bandA', 'bandB', 'how', 'cta'] as const
const photosFor = (slug: string): ProgramPhotos => {
  const men = PHOTOS[slug] ?? PHOTOS.pathology
  const women = PHOTOS_WOMEN[PHOTOS[slug] ? slug : 'pathology'] ?? {}
  const out = { ...men }
  for (const k of SLOTS) { const w = women[k]; if (w && w.src !== men[k].src) out[k] = { ...men[k], women: w } }
  return out
}

const photoStyle = (s: Shot) => ({
  ['--pos' as string]: s.pos ?? '50% 50%',
  ['--pos-m' as string]: s.posM ?? s.pos ?? '50% 50%',
  // Wide crops of portrait photos (desktop bands, break, CTA): keep the head in frame.
  ['--pos-d' as string]: s.posD ?? s.pos ?? '50% 50%',
})

function Photo({ shot, priority, sizes = '100vw', className = '' }: { shot: Shot; priority?: boolean; sizes?: string; className?: string }) {
  const w = shot.women
  // First-screen photo: on the women's site, start the twin's download early (same srcset the <img> below asks for).
  const pre = priority && w ? getImageProps({ src: w.src, alt: '', fill: true, sizes }).props : null
  return (
    <div className={`pa-photo ${className}`} style={photoStyle(shot)}>
      {pre && <script dangerouslySetInnerHTML={{ __html: womenPreload({ href: pre.src, srcset: pre.srcSet, sizes: pre.sizes }) }} />}
      <Image className={shot.women ? 'for-men' : undefined} src={shot.src} alt={shot.alt} fill priority={priority} loading={priority ? undefined : 'lazy'} sizes={sizes} />
      {shot.women && <Image className="for-women" src={shot.women.src} alt={shot.women.alt} fill loading="lazy" sizes={sizes} style={photoStyle(shot.women)} />}
    </div>
  )
}

const Arrow = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
    <path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const Kicker = ({ config }: { config: ProgramPageConfig }) => <T m={`// ${config.category}`} w={config.women?.category ? `// ${config.women.category}` : undefined} />
const n2 = (i: number) => String(i + 1).padStart(2, '0')

function StartButton({ onClick, light, lg = true }: { onClick: () => void; light?: boolean; lg?: boolean }) {
  return (
    <button type="button" onClick={onClick} className={`al-pill pa-btn${lg ? ' al-pill-lg' : ''}${light ? ' al-pill-light' : ''}`}>
      Create your free account <Arrow />
    </button>
  )
}

// ─── 1. Hero ─────────────────────────────────────────────────────────────────

function Hero({ config, photos, onStart }: { config: ProgramPageConfig; photos: ProgramPhotos; onStart: () => void }) {
  return (
    <section className="pa-hero" aria-labelledby="pa-title" data-portrait={photos.hero.portrait || undefined} data-portrait-w={(!photos.hero.portrait && photos.hero.women?.portrait) || undefined}>
      <Photo shot={photos.hero} priority className="pa-photo-hero" />
      <div className="pa-grade" aria-hidden="true" />
      <div className="container-x pa-hero-in">
        <div className="pa-hero-copy">
          <p className="al-k"><Kicker config={config} /> · Doctor-led</p>
          <h1 id="pa-title" className="pa-h1">{config.headline}<span>{config.headlineAccent}</span></h1>
          <p className="pa-hero-lead"><T m={config.heroBody} w={config.women?.heroBody} /></p>
          <div className="pa-hero-row" data-pa-hero-cta>
            <StartButton onClick={onStart} light />
            <a href={`tel:${CLINIC_PHONE_E164}`} className="pa-call">Or call {CLINIC_PHONE_DISPLAY}</a>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── 2. What it is: bordered cards, one photo card ───────────────────────────

function WhatItIs({ config, photos }: { config: ProgramPageConfig; photos: ProgramPhotos }) {
  return (
    <section className="al-sec" aria-labelledby="pa-what">
      <div className="container-x">
        <div className="pa-intro">
          <div>
            <p className="al-k">{'// What it is'}</p>
            <h2 id="pa-what" className="al-h2"><T acc m={config.empathyHeadline} w={config.women?.empathyHeadline} /></h2>
          </div>
          <div>
            <p className="al-lead"><T m={config.empathyBody} w={config.women?.empathyBody} /></p>
            <ul className="pa-chips" aria-label="Common reasons people start">
              {config.empathyChips.map((c, i) => <li key={c}><T m={c} w={config.women?.empathyChips?.[i]} /></li>)}
            </ul>
          </div>
        </div>
        <ul className="pa-bento" role="list">
          <li className="pa-photocard">
            <Photo shot={photos.card} sizes="(min-width: 900px) 33vw, 100vw" />
            <div className="pa-grade" aria-hidden="true" />
            <span className="al-k"><Kicker config={config} /></span>
            <span className="pa-photocard-name">{config.name}</span>
          </li>
          {config.mechanismFeatures.map((f, i) => (
            <li key={f.title} className="al-card pa-tcard">
              <span className="al-k">{n2(i)}</span>
              <h3><T m={f.title} w={config.women?.mechanismFeatures?.[i]?.title} /></h3>
              <p><T m={f.body} w={config.women?.mechanismFeatures?.[i]?.body} /></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ─── 3. Full-bleed photo break ───────────────────────────────────────────────

function PhotoBreak({ config, photos }: { config: ProgramPageConfig; photos: ProgramPhotos }) {
  const shot = photos.brk
  return (
    <section className="pa-break" aria-labelledby="pa-why">
      <Photo shot={shot} />
      <div className="pa-grade" aria-hidden="true" />
      <div className="container-x">
        <p className="al-k">{'// Why it matters'}</p>
        <h2 id="pa-why" className="pa-break-h"><T acc m={config.mechanismHeadline} w={config.women?.mechanismHeadline} /></h2>
        <p className="pa-break-b"><T m={config.mechanismBody} w={config.women?.mechanismBody} /></p>
      </div>
    </section>
  )
}

// ─── Photo band: a full-bleed people photo, about 40vh, between text blocks ───

function Band({ shot, label }: { shot: Shot; label: string }) {
  return (
    <section className="pa-band" aria-label={label}>
      <Photo shot={shot} />
      <div className="pa-grade" aria-hidden="true" />
      <div className="container-x"><p className="al-k">{label}</p></div>
    </section>
  )
}

// ─── 4. How it works, on black, numbered 01 to 04 ────────────────────────────

function HowItWorks({ config, photos, onStart }: { config: ProgramPageConfig; photos: ProgramPhotos; onStart: () => void }) {
  return (
    <section className="al-sec al-how" aria-labelledby="pa-how">
      <div className="container-x">
        <div className="al-head">
          <h2 id="pa-how" className="al-h2"><Accent>How it works.</Accent></h2>
          <p className="al-cap"><span>Four steps<br /></span><span>No GP referral<br /></span><span>AHPRA-registered doctors</span></p>
        </div>
        <p className="al-k al-how-row">{config.name}</p>
        {/* Two lists so a photo can sit between steps 02 and 03 on phones (no run of
            text longer than one phone screen). On desktop the lists flow as one 4-up grid. */}
        <div className="al-how-grid pa-how-grid">
          {[config.processSteps.slice(0, 2), config.processSteps.slice(2)].map((half, h) => (
            <Fragment key={h}>
              {h === 1 && (
                <figure className="pa-how-photo">
                  <Photo shot={photos.how} sizes="(max-width: 899px) 100vw, 1px" />
                </figure>
              )}
              <ol className="pa-how-ol" role="list" start={h * 2 + 1}>
                {half.map((s, j) => (
                  <li key={s.title}>
                    <span className="al-how-k">{n2(h * 2 + j)} / {s.time}</span>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </li>
                ))}
              </ol>
            </Fragment>
          ))}
        </div>
        <StartButton onClick={onStart} light />
      </div>
    </section>
  )
}

// ─── 5. What's included: bordered cards, one photo card ──────────────────────

function Included({ config }: { config: ProgramPageConfig }) {
  const isPathology = config.slug === 'pathology'
  return (
    <section className="al-sec" aria-labelledby="pa-inc">
      <div className="container-x">
        <div className="al-head">
          <div>
            <p className="al-k">{'// What’s included'}</p>
            <h2 id="pa-inc" className="al-h2" style={{ marginTop: 18 }}><Accent>What’s included.</Accent></h2>
          </div>
          <p className="al-cap"><span>Bloods first<br /></span><span>Read with your doctor<br /></span><span>Australia-wide</span></p>
        </div>
        <ul className="pa-inc" role="list">
          {config.heroBullets.map(b => <li key={b} className="al-card">{b}</li>)}
        </ul>
        <p className="al-k pa-ev-k">{config.evidenceHeadline}</p>
        <ul className="pa-ev" role="list">
          <li className="pa-photocard pa-devicecard">
            {/* Noah's renders: the phone where the slot is tall (phones), the tablet where it is wide (900 up). */}
            <div className="pa-photo">
              <DevicePicture alt={PORTAL_CARD.alt} sizesWide="(min-width: 1100px) 25vw, 50vw" />
            </div>
            <span className="al-k">{'// Your portal'}</span>
            <span className="pa-photocard-name">Results in your portal.</span>
          </li>
          {config.evidencePoints.map((p, i) => (
            <li key={p.label} className="al-card pa-evcard">
              <p className="pa-ev-v">{p.value}</p>
              <h3><T m={p.label} w={config.women?.evidencePoints?.[i]?.label} /></h3>
              <p><T m={p.detail} w={config.women?.evidencePoints?.[i]?.detail} /></p>
            </li>
          ))}
        </ul>
        {isPathology && (
          <div className="pa-inc-row">
            <Link href="/order-bloods" className="al-pill al-pill-lg">See the blood panels <Arrow /></Link>
          </div>
        )}
      </div>
    </section>
  )
}

// ─── 6. FAQ ──────────────────────────────────────────────────────────────────

function FAQ({ config }: { config: ProgramPageConfig }) {
  return (
    <section className="al-sec al-faq" id="faq" aria-labelledby="pa-faq">
      <div className="container-x al-faq-in">
        <div className="al-faq-side">
          <p className="al-k">{'// Straight answers'}</p>
          <h2 id="pa-faq" className="al-h2"><Accent><>You ask,<br />we answer.</></Accent></h2>
          <p className="al-lead pa-faq-lead">The straight answers on {config.name.toLowerCase()}, bloods and your doctor.</p>
          {/* Balanced risk line on every program page (AHPRA s 133 / TGA: do not minimise risk). */}
          <p className="al-lead pa-faq-lead pa-risk">Every treatment has risks and possible side effects. Your doctor talks them through before anything is prescribed, and a consult does not guarantee a prescription. If a treatment is an unapproved product accessed through the TGA Special Access Scheme, your doctor will tell you before you agree to it. Urgent symptoms, call 000.</p>
          <Link href="/faqs" className="al-pill">All questions <Arrow /></Link>
        </div>
        <div className="al-faq-list">
          {config.faqs.map((f, i) => (
            <details key={f.q} className="al-faq-item">
              <summary>
                <span className="al-k">{n2(i)}</span>
                <span className="al-faq-q"><T m={f.q} w={config.women?.faqs?.[i]?.q} /></span>
                <span className="al-faq-x" aria-hidden="true" />
              </summary>
              <div className="al-faq-a"><T m={f.a} w={config.women?.faqs?.[i]?.a} /></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── 7. Photo CTA band ───────────────────────────────────────────────────────

function CtaBand({ config, photos, onStart }: { config: ProgramPageConfig; photos: ProgramPhotos; onStart: () => void }) {
  const shot = photos.cta
  return (
    <section className="pa-cta" id="cta" aria-labelledby="pa-close">
      <Photo shot={shot} />
      <div className="pa-grade" aria-hidden="true" />
      <div className="container-x">
        <p className="al-k"><Kicker config={config} /></p>
        <h2 id="pa-close" className="al-h2"><T acc m={config.ctaHeadline} w={config.women?.ctaHeadline} /></h2>
        <p className="al-lead"><T m={config.ctaBody} w={config.women?.ctaBody} /></p>
        <div className="pa-cta-row">
          <StartButton onClick={onStart} light />
          <a href={`tel:${CLINIC_PHONE_E164}`} className="al-pill al-pill-lg al-pill-ghost">Call {CLINIC_PHONE_DISPLAY}</a>
        </div>
        <p className="al-k pa-cta-meta">Doctors Monday to Saturday · <Link href="/discovery-call">Prefer to talk first? Book a free call</Link></p>
      </div>
    </section>
  )
}

// ─── Sticky bar: appears once the hero CTA is off screen ─────────────────────

function StickyBar({ name, onStart }: { name: string; onStart: () => void }) {
  const [off, setOff] = useState(true)
  useEffect(() => {
    const el = document.querySelector('[data-pa-hero-cta]')
    if (!el || !('IntersectionObserver' in window)) { setOff(false); return }
    const io = new IntersectionObserver(es => {
      const e = es[0]
      // Off while the hero CTA is visible or still below the fold.
      setOff(e.isIntersecting || e.boundingClientRect.top > 0)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div className="prog-al-bar" role="region" aria-label="Quick actions" data-off={off || undefined} aria-hidden={off || undefined}>
      <div className="prog-al-bar-name">
        <strong>{name}</strong>
        <span className="al-k" style={{ color: '#a3a8b0' }}>Doctor-led · AHPRA registered · Online</span>
      </div>
      <div className="prog-al-bar-acts">
        <button type="button" onClick={onStart} className="al-pill al-pill-light pa-btn" tabIndex={off ? -1 : undefined}>Create your free account</button>
        <a href={`tel:${CLINIC_PHONE_E164}`} className="al-pill al-pill-ghost" aria-label={`Call ${CLINIC_PHONE_DISPLAY}`} tabIndex={off ? -1 : undefined}>{CLINIC_PHONE_DISPLAY}</a>
      </div>
    </div>
  )
}

// ─── Main Template ────────────────────────────────────────────────────────────

// Only these programs use the multi-step clinical questionnaire.
// Every other program gets the lighter intake-form / create-account choice.
const QUESTIONNAIRE_SLUGS = new Set(['hormone-optimisation', 'sexual-health', 'hair-restoration'])

export default function ProgramPageTemplate({ config }: { config: ProgramPageConfig }) {
  const [modalOpen, setModalOpen] = useState(false)
  const router = useRouter()
  const photos = photosFor(config.slug)

  const handleGetStarted = () => {
    if (QUESTIONNAIRE_SLUGS.has(config.slug) && config.intakeUrl) {
      router.push(config.intakeUrl)
    } else {
      setModalOpen(true)
    }
  }

  return (
    <>
      <Nav />
      <main id="main-content" className="prog-al">
        <Hero config={config} photos={photos} onStart={handleGetStarted} />
        <TrustChips />
        <WhatItIs config={config} photos={photos} />
        <PhotoBreak config={config} photos={photos} />
        <HowItWorks config={config} photos={photos} onStart={handleGetStarted} />
        <Band shot={photos.bandA} label="// Bloods first · Then a plan" />
        <Included config={config} />
        {/* Longevity: Field Notes take the second photo band's place (Noah, 13 Nov 2026; Hugo's spec B2). */}
        {config.slug === 'longevity'
          ? <FieldNotes notes={notesFor('longevity')} variant="rail" id="fn-longevity" line="Notes on training, recovery and ageing well." />
          : <Band shot={photos.bandB} label="// Doctor-led · Australia-wide" />}
        <FAQ config={config} />
        <CtaBand config={config} photos={photos} onStart={handleGetStarted} />
        <ImageryNote />
      </main>
      <div className="prog-al-foot"><Footer /></div>
      <StickyBar name={config.name} onStart={handleGetStarted} />

      <AnimatePresence>
        {modalOpen && <HeroStartModal program={config.name} onClose={() => setModalOpen(false)} />}
      </AnimatePresence>
    </>
  )
}
