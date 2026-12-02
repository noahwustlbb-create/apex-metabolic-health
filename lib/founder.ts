/**
 * The co-founder note on the home page (Noah, 15 Nov 2026: "add a co founder
 * comment to the top as well", AlgoRx founder card as the reference). One
 * card, shown after the Verified section and above the sponsored athletes.
 * `null` renders nothing.
 *
 * Rules:
 *  - the words are the named person's own, and they have approved them. Never
 *    a made-up story (brand platform, decision 3);
 *  - it is the business speaking about how it works, not a testimonial
 *    (National Law s 133(1)(c)): no "it worked for me", no result, no claim
 *    about a treatment, nothing the rest of the site does not already say;
 *  - no "Dr" unless the person is an AHPRA-registered doctor;
 *  - first name only (Noah, 15 Nov 2026), and a personal story, not a slogan.
 *    A personal story stops at why the clinic exists: it never says what the
 *    clinic or a treatment did for him. Noah asked (15 Nov) for "a clinic that
 *    optimises me to the best version of myself"; that is a personal result,
 *    so the line states the aim for anyone instead, keeping his phrase.
 */
export type FounderNote = {
  quote: string
  name: string
  role: string
}

export const FOUNDER_NOTE: FounderNote | null = {
  quote: 'I got tired of guessing about my own health, so I helped build a clinic where anyone can see their numbers and talk them through with a doctor.',
  name: 'Noah',
  role: 'Co-founder',
}
