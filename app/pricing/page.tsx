import Nav from '@/components/Nav'
import ImageryNote from '@/components/ImageryNote'
import TrustChips from '@/components/TrustChips'
import CoreHealthPanels from '@/components/CoreHealthPanels'
import { OBJECTIONS } from '@/components/Objections'
import { PORTAL_MEMBERSHIP, START_HREF } from '@/lib/portal'
import { InnerHero, Head, FaqSection, CtaBand, InnerFoot, Arrow, SHOTS, type Faq } from '@/components/inner/InnerSections'
import Link from 'next/link'

/**
 * /pricing in the AlgoRx lab-packages structure (12 Nov 2026), Apex's numbers.
 * Hero (headline, sub, chips only: no price on the first screen) -> the dark
 * Core Health Panels cards -> the three paths added up as white bordered cards
 * with mono line items and one big total -> every fee side by side -> "Before
 * you start" as the numbered FAQ accordion -> photo CTA band.
 *
 * Every figure matches Noah's 28 Nov 2026 official price list: initial blood
 * referral $280 / $180 member, follow-up blood referral $180 / $139 member,
 * hormone consultation $275 / $199 member, protocol consultation $199 / $125
 * member, script release fee $155 (free for members), clinic dispensing fee
 * averaging $350 to $650 per invoice (waived for members: pharmacy price only,
 * no clinic dispensing fee or clinic markups), travel letters, referrals and
 * medical certificates $25 each (free for members), membership $99 a month.
 * Medication is never included in a total: it depends on what, if anything,
 * a doctor prescribes. Private clinic, no Medicare rebate.
 *
 * 15 Nov 2026 clean-up (Noah, after comparing BIOV8's programs page: "a lot
 * cleaner"; COMPARE.md section A, changes 1 to 8). Layout and density only.
 */

type Line = { k: string; v: string }
type Path = { id: string; tag?: string; name: string; who: string; lines: Line[]; total: { k: string; v: string }; then: string; cta: { label: string; href: string }; featured?: boolean }

const PATHS: Path[] = [
  {
    id: 'single', name: 'Script only', who: 'You want a doctor’s script and will fill it at any pharmacy.',
    lines: [
      { k: 'Initial blood referral', v: '$280' },
      { k: 'Protocol consultation', v: '$199' },
      { k: 'Script release fee', v: '$155' },
    ],
    total: { k: 'First 3 months, before medication', v: '$634' },
    then: 'With the hormone consultation ($275) instead: $710. Plus the medication itself at your pharmacy’s price. Travel letters, referrals and medical certificates are $25 each.',
    cta: { label: 'Create your free account', href: START_HREF },
  },
  {
    id: 'partner', name: 'Non-member', who: 'No monthly membership. You pay standard rates per consult and panel, plus a clinic dispensing fee and a script release fee on each invoice.',
    lines: [
      { k: 'Initial blood referral', v: '$280' },
      { k: 'Protocol consultation', v: '$199' },
      { k: 'Clinic dispensing fee, on average', v: '$350 to $650' },
      { k: 'Script release fee', v: '$155' },
    ],
    total: { k: 'First 3 months, one invoice', v: '$984 to $1,284' },
    then: 'The medication is at the pharmacy price, plus a clinic dispensing fee (on average $350 to $650 per invoice) and a $155 script release fee. Each further invoice adds both again. Follow-up blood referrals are $180, hormone consultations $275, and travel letters, referrals and medical certificates are $25 each.',
    cta: { label: 'Create your free account', href: START_HREF },
  },
  {
    id: 'member', tag: 'Most included', name: 'Apex member', who: 'Ongoing care with member rates. You pay the pharmacy price, and the clinic dispensing fee and script release fee are included, with admin and nursing support. Pause or cancel from your account.', featured: true,
    lines: [
      { k: 'Initial blood referral, member rate', v: '$180' },
      { k: 'Protocol consultation, member rate', v: '$125' },
      { k: 'Membership, 3 x $99', v: '$297' },
      { k: 'Clinic dispensing fee and script release', v: 'Included' },
    ],
    total: { k: 'First 3 months', v: '$602' },
    then: 'Assumes you join before your first panel: member rates apply from the day you join. You pay the pharmacy price. The clinic dispensing fee (on average $350 to $650 per invoice) and the $155 script release fee are included. Follow-up blood referrals are $139 for members.',
    cta: { label: 'Join as a member', href: PORTAL_MEMBERSHIP },
  },
]

// Every fee, side by side (Noah's 28 Nov 2026 official price list).
const FEES: { label: string; single: string; partner: string; member: string }[] = [
  { label: 'Initial blood referral', single: '$280', partner: '$280', member: '$180' },
  { label: 'Follow-up blood referral', single: '$180', partner: '$180', member: '$139' },
  { label: 'Hormone consultation', single: '$275', partner: '$275', member: '$199' },
  { label: 'Protocol consultation', single: '$199', partner: '$199', member: '$125' },
  { label: 'Monthly membership', single: 'None', partner: 'None', member: '$99 a month' },
  { label: 'Medication', single: 'Pharmacy price', partner: 'Pharmacy price, plus dispensing fee and script release', member: 'Pharmacy price. Dispensing fee and script release included' },
  { label: 'Clinic dispensing fee', single: 'None', partner: 'On average $350 to $650 per invoice', member: 'Included' },
  { label: 'Script release fee', single: '$155', partner: '$155', member: 'Included' },
  { label: 'Travel letters, referrals and medical certificates', single: '$25 each', partner: '$25 each', member: 'Included' },
  { label: 'Admin, nursing team and clarity calls', single: 'Standard', partner: 'Standard', member: 'Included (non-scripted clarity calls with doctors)' },
  { label: 'Health-system score history', single: 'Latest two', partner: 'Latest two', member: 'Every panel' },
  { label: 'Ask about your results', single: '5 a month', partner: '5 a month', member: 'Unlimited' },
  { label: 'Your plan and GP summary', single: 'Included', partner: 'Included', member: 'Included' },
]
const COLS = [
  { id: 'single', name: 'Script only' },
  { id: 'partner', name: 'Non-member' },
  { id: 'member', name: 'Apex member' },
] as const

const SAVINGS_6M: Line[] = [
  { k: '3 consultations ($76 saved each)', v: '$228' },
  { k: '1 initial blood referral ($280 vs $180)', v: '$100' },
  { k: '2 follow-up blood referrals ($180 vs $139)', v: '$82' },
  { k: 'Clinic dispensing fees avoided (2 to 6 invoices at $350)', v: '$700 to $2,100' },
  { k: 'Script release fees avoided (2 x $155)', v: '$310' },
  { k: 'Gross 6-month savings', v: '$1,420 to $2,820' },
  { k: 'Less 6 months membership (6 x $99)', v: '-$594' },
]

// Pricing FAQ (Noah, 15 Nov 2026: 11 rows to 7). These four leave /pricing only; they stay on /faqs.
const NOT_ON_PRICING = ['Can I cancel the membership?', 'What if I change my mind?', 'Where are my bloods taken?', 'What about side effects?']

const PRICING_FAQS: Faq[] = [
  { q: 'Is there a lock-in contract?', a: 'No. Pause or cancel your membership from your account. Clinical reviews happen about every 3 months. That is a clinical schedule, not a commercial one.' },
  { q: 'What does the membership fee cover?', a: 'The $99 a month membership covers member rates on every blood panel and consultation, the pharmacy price on medication, the clinic dispensing fee (on average $350 to $650 per invoice) and the $155 script release fee included, free referrals, medical certificates and travel letters, admin and nursing team support, and non-scripted clarity calls with doctors.' },
  { q: 'When does membership activate?', a: 'The day you join, from your account. You can join before your first blood panel and consult, and member rates apply to anything you book after joining.' },
  { q: 'Are there any hidden fees?', a: 'Every fee is on this page before you start. Non-member medication invoices add a clinic dispensing fee (on average $350 to $650 per invoice) and a $155 script release fee. Members have those two fees included. No discovery call fees and no bundled packages.' },
  { q: 'What is your refund policy?', a: <>Not happy after your consult? Contact us and we refund the consult fee, less a $50 admin fee. Cancel at least 4 hours before your appointment for a full refund. Blood panel referrals are not refundable once issued, and medication invoices once dispensed. None of this limits your rights under the Australian Consumer Law. Full details are in our <Link href="/terms">terms</Link>.</> },
  { q: 'What else should I know before I pay?', a: 'Prices may change over time. For non-members, each medication invoice adds a clinic dispensing fee (on average $350 to $650) and a $155 script release fee, both paid before the script is issued. For members, you pay the pharmacy price and those two fees are included. A consult does not guarantee a prescription: your doctor only prescribes where it is clinically appropriate.' },
]

export default function PricingPage() {
  const objections = OBJECTIONS.filter(o => !NOT_ON_PRICING.includes(o.q))
  const faqs: Faq[] = [...objections, ...PRICING_FAQS.filter(f => !OBJECTIONS.some(o => o.q === f.q))]
  return (
    <>
      <Nav />
      <main id="main-content" className="al-page pr-page">
        <InnerHero
          kicker="Pricing"
          title="What it costs, added up."
          lead="Every fee is on this page before you start, including the clinic dispensing fee (on average $350 to $650 per invoice) and the $155 script release fee. One blood panel, a doctor who reads it with you, and three ways to be treated. Private clinic, no Medicare rebate."
          cap={['Fees listed here', 'No lock-in', 'Member rates from day one']}
          sidePhoto={SHOTS.kitchenMan}
        />
        <CoreHealthPanels variant="pricing" />

        <TrustChips />

        <section className="al-sec" aria-labelledby="pr-paths">
          <div className="container-x">
            <Head id="pr-paths" kicker="Three ways to be treated" title="Your first 3 months, added up." cap={['Bloods first', 'Then a doctor', 'Medication is extra on every path']} />
            <ul className="ip-cards" role="list">
              {PATHS.map(p => (
                <li key={p.id} className="al-card ip-path" data-featured={p.featured || undefined}>
                  {p.tag && <span className="ip-path-tag">{p.tag}</span>}
                  <h3>{p.name}</h3>
                  <p className="ip-path-who">{p.who}</p>
                  <ul className="ip-lines" role="list">
                    {p.lines.map(l => <li key={l.k}><span>{l.k}</span><b>{l.v}</b></li>)}
                  </ul>
                  <div className="ip-total">
                    <p className="ip-total-k">{p.total.k}</p>
                    <p className="ip-total-v">{p.total.v}</p>
                    <p className="ip-total-then">{p.then}</p>
                  </div>
                  <Link href={p.cta.href} className={p.featured ? 'al-pill' : 'ip-path-line'}>{p.cta.label} {p.featured && <Arrow />}</Link>
                </li>
              ))}
            </ul>
            <p className="al-k" style={{ marginTop: 20 }}>Totals use the protocol consultation. Every path starts with one panel and one doctor read. Apex is a private clinic: no Medicare rebate.</p>
          </div>
        </section>

        <section className="al-sec" aria-labelledby="pr-fees">
          <div className="container-x">
            <Head id="pr-fees" kicker="Every fee" title="Side by side." cap={['Script only', 'Non-member', 'Apex member']} />
            <div className="al-card ip-fees ip-fees-d">
              <table className="ip-table">
                <thead>
                  <tr>
                    <th scope="col"><span className="al-k">Fee</span></th>
                    {COLS.map(c => <th key={c.id} scope="col"><span className="al-k">{c.name}</span></th>)}
                  </tr>
                </thead>
                <tbody>
                  {FEES.map(f => (
                    <tr key={f.label}>
                      <th scope="row">{f.label}</th>
                      {COLS.map(c => <td key={c.id} data-col={c.name}>{f[c.id]}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Phones: two columns. Script only and Non-member share "Non-member" where they match;
                the rows where they differ keep both values, each labelled. */}
            <div className="al-card ip-fees ip-fees-m">
              <table className="ip-t2">
                <thead>
                  <tr>
                    <th scope="col"><span className="al-k">Fee</span></th>
                    <th scope="col"><span className="al-k">Non-member</span><span className="ip-t2-sub">Script only and standard care</span></th>
                    <th scope="col"><span className="al-k">Member</span></th>
                  </tr>
                </thead>
                <tbody>
                  {FEES.map(f => (
                    <tr key={f.label}>
                      <th scope="row">{f.label}</th>
                      {f.single === f.partner ? (
                        <td>{f.single}</td>
                      ) : (
                        <td>
                          <span className="ip-t2-pair"><span className="ip-t2-k">Script only</span>{f.single}</span>
                          <span className="ip-t2-pair"><span className="ip-t2-k">Non-member</span>{f.partner}</span>
                        </td>
                      )}
                      <td>{f.member}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="al-k" style={{ marginTop: 20 }}>Join from your account at any time, including before your first consult. Member rates apply to anything you book after you join.</p>
          </div>
        </section>

        <section className="al-sec" aria-labelledby="pr-savings">
          <div className="container-x">
            <Head id="pr-savings" kicker="6-month example" title="One worked example." cap={['Member vs non-member', 'Illustrative only', 'No lock-in']} />
            <div className="al-card ip-path" data-featured="true" style={{ maxWidth: 680 }}>
              <span className="ip-path-tag">6-month example</span>
              <h3>Apex member vs non-member</h3>
              <p className="ip-path-who">Based on 3 consultations, 1 initial blood referral, 2 follow-up blood referrals, 2 script releases, and 2 to 6 medication invoices over 6 months.</p>
              <ul className="ip-lines" role="list">
                {SAVINGS_6M.map(l => <li key={l.k}><span>{l.k}</span><b>{l.v}</b></li>)}
              </ul>
              <div className="ip-total">
                <p className="ip-total-k">Estimated net 6-month savings</p>
                <p className="ip-total-v">$826 to $2,226</p>
                <p className="ip-total-then">Equivalent to $138 to $371 saved per month after the $99/month membership fee. Actual savings depend on what, if anything, your doctor prescribes.</p>
              </div>
              <Link href={PORTAL_MEMBERSHIP} className="al-pill">Join as a member <Arrow /></Link>
            </div>
          </div>
        </section>

        <FaqSection faqs={faqs} kicker="Before you start" title={<>Before you start.<br />The straight answers.</>} lead="Fees, refunds, cancelling and what a consult does and does not guarantee." id="pr-faq" />

        <CtaBand shot={SHOTS.trailRun} lead="Create your free account and order your panel at the standard or member rate. A doctor reads every result with you. No GP referral." />
        <ImageryNote />
      </main>
      <InnerFoot />
    </>
  )
}
