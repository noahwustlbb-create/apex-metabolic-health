import Link from 'next/link'
import { HowBand, BLOOD_STEPS, PROGRAM_STEPS, Head as InnerHead, SHOTS } from '@/components/inner/InnerSections'
import { START_HREF } from '@/lib/portal'
import { FAQS } from '@/lib/faqs'
import { OBJECTIONS } from '@/components/Objections'
import { CLINIC_PHONE_DISPLAY, CLINIC_PHONE_E164 } from '@/lib/contact'
import { ATHLETES } from '@/lib/athletes'
import StepRail from '@/components/inner/StepRail'
import { FOUNDER_NOTE } from '@/lib/founder'
import FounderNote from '@/components/home/FounderNote'
import { accent } from '@/components/audience/Accent'

/**
 * Home sections in the AlgoRx system, to Noah's structure (12 Nov 2026):
 * 01 hero, 02 about you, 03 protocols, 04 approach, 05 why Apex, FAQ,
 * 06 ready to start. 02 is about the person, 03 is the programs, so neither
 * repeats the other. Facts come from the brand platform
 * (~/Clients/Apex/brand/BRAND-PLATFORM-2026-11-12.md), lib/faqs.ts and
 * components/Objections.tsx. No medicine names, no outcomes, no invented
 * numbers, no prices above the fold.
 */

/** The 45-second health quiz (app/start/quiz, lib/startFunnel.ts). Secondary only: no primary CTA points here. */
export const QUIZ_HREF = '/start/quiz'

const Arrow = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
    <path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

function Head({ id, n, k, title, cap, dark }: { id: string; n: string; k: string; title: string; cap?: string[]; dark?: boolean }) {
  return (
    <div className="al-head" data-dark={dark || undefined}>
      <div>
        <p className="al-k al-num">// {n} {k}</p>
        <h2 id={id} className="al-h2">{accent(title)}</h2>
      </div>
      {cap && <p className="al-cap">{cap.map((c, i) => <span key={c}>{c}{i < cap.length - 1 && <br />}</span>)}</p>}
    </div>
  )
}

/* eslint-disable @next/next/no-img-element */
/** `women`: the photo shown instead once the visitor has picked Women (Noah, 15 Nov 2026). Both ship; the
 *  html[data-audience] rules in stage.css (.for-men / .for-women) show one, so nothing flashes. */
type Twin = { src: string; alt: string; pos?: string }
function Photo({ src, alt, className, sizes = '(min-width: 900px) 50vw, 100vw', women }: { src: string; alt: string; className?: string; sizes?: string; women?: Twin }) {
  return (
    <figure className={`al-photo ${className ?? ''}`}>
      <img className={women ? 'for-men' : undefined} src={src} alt={alt} loading="lazy" decoding="async" sizes={sizes} />
      {women && <img className="for-women" src={women.src} alt={women.alt} loading="lazy" decoding="async" sizes={sizes} style={women.pos ? { objectPosition: women.pos } : undefined} />}
    </figure>
  )
}

// Women's home page. None of these repeats a photo already on the page (the sprinter on the Hormone card,
// kitchen, trail run, and the laptop on the Field Notes card).
const W = {
  portrait: { src: '/photos/portrait-woman.webp', alt: 'Portrait of a woman with dark hair in a black t-shirt, looking straight at the camera', pos: '50% 20%' },
  stairs: { src: '/photos/woman-stairs.webp', alt: 'A woman climbing outdoor stairs above the coast' },
  window: { src: '/photos/hero-window-woman.webp', alt: 'A woman looking out at the ocean at dusk', pos: '30% 50%' },
  call: { src: '/photos/woman-video-call.webp', alt: '', pos: '50% 22%' },
} satisfies Record<string, Twin>

/** 03 About you: who it is for, how they feel, what they want to know. */
const QUESTIONS = [
  { t: 'Where do I start?', b: 'You have questions about your health and want a straight answer from a doctor, not a guess.' },
  { t: 'What do my numbers say?', b: 'Your hormone markers, thyroid, iron, heart and metabolic health, measured in one blood panel.' },
  { t: 'What do I do about it?', b: 'A doctor who reads every result with you, and a plan you understand.' },
]
export function AboutYou() {
  return (
    <section className="al-sec al-about" aria-labelledby="about-title">
      <div className="container-x">
        <Head id="about-title" n="03" k="About you" title="Questions about your health? Start with your numbers." cap={['Men and women', 'Australians 18 to 80', 'No GP referral']} />
        <div className="al-about-grid">
          {/* Not a young couple (Noah, 13 Nov 2026): a man flat at dawn in a real kitchen, "told you're fine". */}
          <Photo className="al-about-main" src="/photos/man-kitchen-dawn.webp" alt="A man in his forties leaning on his kitchen bench at dawn, looking tired" women={W.portrait} />
          <div className="al-about-side">
            <div className="al-card al-about-card">
              <p className="al-lead al-about-lead">
                Apex is for adults who want to understand their health properly. Whether you have questions about your results or simply want to know where you stand, a doctor reads your bloods with you.
              </p>
              <ol className="al-qs" role="list">
                {QUESTIONS.map((q, i) => (
                  <li key={q.t}>
                    <span className="al-k">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{q.t}</h3>
                      <p>{q.b}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="al-about-pair">
              <Photo src="/photos/woman-kitchen.webp" alt="A woman standing at her kitchen bench with a glass of water, looking out the window" sizes="(min-width: 900px) 22vw, 50vw" />
              <Photo src="/photos/man-park-bench.webp" alt="A man in a grey hoodie resting on a park bench after a walk" sizes="(min-width: 900px) 22vw, 50vw" women={W.stairs} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** 04 Approach: Test, Assess, Plan, Review, on black. */
const STEPS = [
  { k: 'Test', t: 'Bloods near you.', b: '23+ markers from one draw at a collection centre near you. Most results are back in about 48 hours.' },
  { k: 'Assess', t: 'A doctor reads every result.', b: 'Results come into your portal automatically and a doctor reviews them before you see them. Then you talk it through, results open.' },
  { k: 'Plan', t: 'A plan that fits you.', b: 'Your doctor talks through your results, the options and their risks. Treatment is only prescribed if it is clinically suitable, and is dispensed discreetly.' },
  { k: 'Review', t: 'Measure again.', b: 'Follow-up bloods and a review about every 3 months, so the plan follows your numbers. Your trend lives in your portal.' },
]
export function Approach() {
  return (
    <section className="al-sec al-how" id="approach" aria-labelledby="how-title">
      <div className="container-x">
        <div className="al-how-top">
          <Head id="how-title" n="04" k="Approach" title="Test. Assess. Plan. Review." dark />
          <Photo className="al-how-photo" src="/photos/man-kitchen-dawn.webp" alt="A man leaning on his kitchen bench at dawn, a glass of water beside him" sizes="(min-width: 900px) 34vw, 100vw" />
        </div>
        <ol className="al-how-grid" role="list">
          {STEPS.map((s, i) => (
            <li key={s.k}>
              <span className="al-how-k">{String(i + 1).padStart(2, '0')} / {s.k}</span>
              <h3>{s.t}</h3>
              <p>{s.b}</p>
              {/* Phones only: a photo between 02 and 03, so no screen is text alone. */}
              {i === 1 && <Photo className="al-how-photo-sm" src="/photos/man-balcony-call.webp" alt="A man on a phone call on his balcony above the ocean" sizes="100vw" />}
            </li>
          ))}
        </ol>
        <Link href={START_HREF} className="al-pill al-pill-lg al-pill-light">Create your free account <Arrow /></Link>
      </div>
    </section>
  )
}

/** 04 Approach, AlgoRx "How It Works." treatment (Noah, 12 Nov 2026: "yes" to the
 * two-row dark band on home): BLOODS and PROGRAMS rows, mono step labels, outline
 * icons. Same component as /how-it-works and /treatments, so one source of truth. */
export function HomeHow() {
  return (
    <div id="approach">
      <HowBand
        id="how-title"
        kicker="04 Approach"
        title="Test. Assess. Plan. Review."
        cap={['Bloods: four steps', 'Programs: four steps', 'Doctor-led, start to finish']}
        rows={[{ label: 'Bloods', steps: BLOOD_STEPS }, { label: 'Programs', steps: PROGRAM_STEPS }]}
      />
    </div>
  )
}

/** Verified, AlgoRx "// THE COMMUNITY" composition, kicker "Verified" on Noah's
 * word (15 Nov 2026: "verified instead"). Asks, same day: "add
 * this after how it works", then "i signed up for [Trustpilot] wanna add that too
 * and then google reviews as like a small banner below it"): centred kicker,
 * headline, one line, the Trustpilot review button and the LegitScript seal,
 * then a slim Apex-blue strip for Google (the WASTED giveaway strip: one mono
 * line and one underlined link), flush above the membership band.
 *
 * Both review links are write-a-review links only. The section shows NO star
 * rating, NO review count and NO review text, and never links to a page for
 * reading reviews: National Law s 133(1)(c) bans testimonials in advertising a
 * regulated health service, and DESIGN.md (Regulatory Constraints) counts star
 * ratings and review widgets. Both asks are for service feedback only, so a
 * review left from here stays outside the clinical-aspect definition.
 *
 * Trustpilot: the evaluate page for the clinic's domain. Google: the review form
 * for the Business Profile "Apex Metabolic Health Clinic". Both checked 15 Nov
 * 2026. The seal is the real, verifiable LegitScript seal used in the footer. */
const TRUSTPILOT_REVIEW_HREF = 'https://www.trustpilot.com/evaluate/apexmetabolichealth.com.au'
const GOOGLE_REVIEW_HREF = 'https://search.google.com/local/writereview?placeid=ChIJmwBVkB0_lykRoRjs4jhY6AE'
const LEGITSCRIPT_VERIFY_HREF = 'https://www.legitscript.com/websites/?checker_keywords=apexmetabolichealth.com.au'
const TrustpilotStar = () => (
  <svg viewBox="0 -1 33.1 31.6" width="18" height="17" aria-hidden="true">
    <path fill="#00B67A" d="M33.074774 11.07005H20.444649L16.543595-.954007 12.630447 11.07005 0 11.057941l10.228377 7.435362-3.913147 12.01196 10.228377-7.423252 10.216283 7.423252-3.901053-12.01196 10.215937-7.423252z" />
    <path fill="#005128" d="M21.631369 21.211262l-.877527-2.717959-6.314165 4.582641z" />
  </svg>
)
export function Community() {
  return (
    <>
      <section className="al-comm" id="community" aria-labelledby="comm-title">
        <div className="container-x al-comm-in">
          <p className="al-k">// Verified</p>
          <h2 id="comm-title" className="al-h2">{accent('Proof you can check.')}</h2>
          <p className="al-comm-lead">Our LegitScript certification is public, so anyone can look it up. Been a patient? Leave us feedback on Trustpilot.</p>
          <div className="al-comm-review">
            <a
              className="al-pill al-pill-lg al-comm-btn"
              href={TRUSTPILOT_REVIEW_HREF}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="al-comm-g"><TrustpilotStar /></span>
              Review us on Trustpilot<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="al-comm-note">Service feedback only. No health details, please.</p>
          </div>
          <a
            className="al-comm-seal"
            href={LEGITSCRIPT_VERIFY_HREF}
            target="_blank"
            rel="noopener noreferrer"
            title="Verify LegitScript Approval for apexmetabolichealth.com.au"
            aria-label="LegitScript certified: verify at legitscript.com (opens in a new tab)"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://static.legitscript.com/seals/46014035.png" alt="LegitScript Certified seal" width={73} height={79} loading="lazy" decoding="async" />
          </a>
        </div>
      </section>
      {/* Co-founder note (lib/founder.ts): the business speaking for itself, between Verified and the
          athletes. Not a testimonial, and not part of the athletes section below. */}
      {FOUNDER_NOTE && (
        <section className="al-fnd" aria-label={`A note from our ${FOUNDER_NOTE.role.toLowerCase()}`}>
          <div className="container-x">
            <FounderNote note={FOUNDER_NOTE} />
          </div>
        </section>
      )}
      {/* Sponsored athletes (lib/athletes.ts): their own section with their own heading, NOT inside the
          Verified section above. Paid athletes shown as "proof" of the clinic would be an implied
          endorsement (s 133(1)(c)); here they are disclosed as sponsorship and the facts are sporting only. */}
      {ATHLETES.length > 0 && (
        <section className="al-ath" id="athletes" aria-labelledby="ath-title">
          <div className="container-x al-ath-in">
            <p className="al-k">// Sponsorship</p>
            <h2 id="ath-title" className="al-h2">{accent('Sponsored athletes.')}</h2>
            <p className="al-comm-lead">Paid sponsorship only. These athletes are not shown as patients, and nothing here is a clinical endorsement or a result of any Apex treatment. Their records are their own work.</p>
            <ul className="al-ath-row" role="list" data-rail>
              {ATHLETES.map(a => (
                <li key={a.name} className="al-card al-ath-card">
                  <figure className="al-ath-photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={a.photo} alt={a.alt} loading="lazy" decoding="async" style={a.pos ? { objectPosition: a.pos } : undefined} />
                  </figure>
                  <div className="al-ath-body">
                    <span className="al-k al-ath-tag">Sponsored athlete</span>
                    <h3>{a.name}</h3>
                    {/* The line is kept when there is no nickname, so the rule and facts line up across cards. */}
                    <p className="al-ath-nick" aria-hidden={a.nickname ? undefined : true}>{a.nickname ? `“${a.nickname}”` : '\u00a0'}</p>
                    <p className="al-k al-ath-sport">{a.sport}</p>
                    <ul className="al-ath-facts" role="list">
                      {a.facts.map(f => <li key={f}>{f}</li>)}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
            <StepRail count={ATHLETES.length} />
          </div>
        </section>
      )}
      <div className="al-comm-bar">
        <a className="container-x al-comm-bar-in" href={GOOGLE_REVIEW_HREF} target="_blank" rel="noopener noreferrer">
          <span className="al-comm-bar-t">Prefer Google?</span>
          <span className="al-comm-bar-a">Review us on Google <span aria-hidden="true">→</span></span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </>
  )
}

/** Apex Member on the home page, AlgoRx "Join The Performance Club." treatment
 * (Noah, 13 Nov 2026: "did you add this in as well to promote our apex membership"):
 * dark photo band, kicker, headline, three bordered dark cards, one pill to the
 * membership page. No points, no tiers. Same three facts as /membership. */
const ClubIc = {
  tag: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12l9-9h9v9l-9 9-9-9z" /><circle cx="16" cy="8" r="1.5" /></svg>,
  script: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h6M8 16h4" /></svg>,
  review: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.6" /><path d="M20 4v5h-5" /></svg>,
}
const CLUB = [
  { k: 'Member pricing', t: 'Member rates on everything.', b: 'Panels, consults and follow-ups at the member rate. For members, medication is at the pharmacy cost price, and the AHI fee (on average $350 to $650 per order, from $50) and the $155 escript fee are included.', ic: ClubIc.tag },
  { k: 'Escript fee included', t: 'Escript fee included for members.', b: 'For members, the $155 escript release fee is included in the $99 monthly membership. Scripts go to our approved cGMP partner pharmacies or to your own pharmacy.', ic: ClubIc.script },
  { k: 'Reviews', t: 'A review about every 3 months.', b: 'Follow-up bloods and a doctor review built into your plan, with nursing check-ins in between.', ic: ClubIc.review },
]
export function HomeClub() {
  // Noah, 13 Nov 2026: "push the apex membership", AlgoRx's "Join The Performance Club." band (IMG_2196-2198).
  // Centred head with one line under it, three icon cards, one pill (Hugo's spec, section A).
  return (
    <section className="ip-tier-band al-club" id="membership" aria-labelledby="club-title">
      <div className="ip-bg"><img src={SHOTS.glassSphere.src} alt="" loading="lazy" decoding="async" sizes="100vw" /></div>
      <div className="ip-grade" aria-hidden="true" />
      <div className="container-x">
        <div className="al-club-head">
          <p className="al-k">{'// Apex Membership'}</p>
          <h2 id="club-title" className="al-h2">Join <span className="al-acc">Apex Membership.</span></h2>
          <p className="al-lead">One plan and one monthly fee. Member rates on panels, consults and follow-ups. Cancel from your account.</p>
        </div>
        <ul className="ip-cards" role="list">
          {CLUB.map(c => (
            <li key={c.k} className="al-card ip-card" data-dark>
              <span className="ip-card-ic" aria-hidden="true">{c.ic}</span>
              <span className="al-k">{c.k}</span>
              <h3>{c.t}</h3>
              <p>{c.b}</p>
            </li>
          ))}
        </ul>
        <div className="al-club-cta">
          <Link href="/membership" className="al-pill al-pill-lg al-pill-light">Explore membership <Arrow /></Link>
        </div>
      </div>
    </section>
  )
}

/** 05 Why Apex: three reasons beside a patient-side photo (principles live in Approach). */
const REASONS = [
  { k: 'Doctors', t: 'Australian-registered doctors.', b: 'Every plan is set by an AHPRA-registered doctor who works in hormone and metabolic health. NATA-accredited pathology, cGMP partner pharmacies.' },
  { k: 'Pricing', t: 'Fees listed up front.', b: 'The pricing page lists every fee before you start, including the AHI fee (on average $350 to $650 per order, from $50) and the $155 escript fee on partner-pharmacy orders. No lock-in.', link: { href: '/pricing', label: 'See pricing' } },
  { k: 'Care', t: 'Personalised care.', b: 'Your plan starts from your own numbers and changes when they do. You can ask about your results any time in your portal.' },
]
export function WhyApex() {
  return (
    <section className="al-sec al-why" aria-labelledby="why-title">
      <div className="container-x">
        <Head id="why-title" n="05" k="Why Apex" title="Doctor-led. No fluff." cap={['AHPRA-registered doctors', 'No GP referral', 'Australia-wide']} />
        <div className="al-why-in">
          <ol className="al-why-cards" role="list">
            {REASONS.map((r, i) => (
              <li key={r.k} className="al-card">
                <span className="al-k">{String(i + 1).padStart(2, '0')} · {r.k}</span>
                <h3>{r.t}</h3>
                <p>{r.b}</p>
                {r.link && <Link href={r.link.href} className="al-why-link">{r.link.label} <Arrow /></Link>}
              </li>
            ))}
          </ol>
          <Photo className="al-why-photo" src="/photos/man-kettlebell.webp" alt="A man with a towel over his shoulder after a session in his home gym" sizes="(min-width: 900px) 40vw, 100vw" women={W.window} />
        </div>
      </div>
    </section>
  )
}

/** Full-bleed photo break between Why Apex and the FAQ. */
export function PhotoBreak() {
  return (
    <figure className="al-break">
      <img src="/photos/woman-trail-run.webp" alt="A woman running up a grassy volcanic hillside under a grey sky" loading="lazy" decoding="async" sizes="100vw" />
    </figure>
  )
}

/** You ask, we answer: left block, numbered accordion right. */
export function HomeFAQ() {
  // Five on the home page; the rest live on /faqs.
  const all = [...FAQS.map(f => ({ q: f.q, a: <>{f.a}</> })), ...OBJECTIONS].slice(0, 5)
  return (
    <section className="al-sec al-faq" id="faq" aria-labelledby="faq-title">
      <div className="container-x al-faq-in">
        <div className="al-faq-side">
          <p className="al-k">// Straight answers</p>
          <h2 id="faq-title" className="al-h2">You ask,<br /><span className="al-acc">we answer.</span></h2>
          <p className="al-lead">The straight answers on bloods, doctors, fees and cancelling.</p>
        </div>
        <div className="al-faq-list">
          {all.map((f, i) => (
            <details key={f.q} className="al-faq-item" open={i === 0}>
              <summary>
                <span className="al-k">{String(i + 1).padStart(2, '0')}</span>
                <span className="al-faq-q">{f.q}</span>
                <span className="al-faq-x" aria-hidden="true" />
              </summary>
              <div className="al-faq-a">{f.a}</div>
            </details>
          ))}
          <Link href="/faqs" className="al-faq-more">All questions <Arrow /></Link>
        </div>
      </div>
    </section>
  )
}

/** 06 Ready to start: one primary action, the quiz as a quiet text link. */
export function ReadyToStart() {
  return (
    <section className="al-close" id="cta" aria-labelledby="close-title">
      <img className="al-close-bg for-men" src="/photos/man-track-rest.webp" alt="" loading="lazy" decoding="async" aria-hidden="true" />
      <img className="al-close-bg for-women" src={W.call.src} alt="" loading="lazy" decoding="async" aria-hidden="true" style={{ objectPosition: W.call.pos }} />
      <div className="container-x al-close-in">
        <p className="al-k">// 06 Ready to start</p>
        <h2 id="close-title" className="al-h2">Ready to <span className="al-acc">start.</span></h2>
        <p className="al-lead">Create your free account, order your bloods, and a doctor reads every result with you. No GP referral.</p>
        <div className="al-close-row">
          <Link href={START_HREF} className="al-pill al-pill-lg al-pill-light">Create your free account <Arrow /></Link>
        </div>
        <p className="al-close-quiz">
          Not sure where to start? <Link href={QUIZ_HREF}>Take the 45-second health quiz</Link>
        </p>
        <p className="al-k al-close-meta">Doctors Monday to Saturday · <a href={`tel:${CLINIC_PHONE_E164}`}>Call {CLINIC_PHONE_DISPLAY}</a></p>
      </div>
    </section>
  )
}
