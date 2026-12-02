// Advertising guard (AHPRA s 133, TGA, Meta/Google health policy). Fails the
// build if wording we have removed comes back. Comments are ignored; code
// identifiers and URL slugs (hormone-optimisation, hairRestorationConfig) are
// not copy and do not match. To allow a new phrase, change this list on purpose.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const ROOTS = ['app', 'components', 'lib']
const BANNED = [
  [/(?<![-/\w])optimi[sz]/i, 'optimise / optimisation / optimal claim'],
  [/\boptimal\b/i, 'optimal claim'],
  [/normal isn/i, '"normal isn\'t optimal"'],
  [/perform(ing)? (better|best)|at your best|best version/i, 'performance outcome claim'],
  [/\b(Restoration|Regeneration)\b/, 'restoration / regeneration outcome name'],
  [/\banti-?age?ing\b/i, 'anti-ageing claim'],
  [/biological age|chronological/i, 'biological age result claim'],
  [/dosing|treatment response/i, 'implies a prescription'],
  [/feel flat|told you.re fine|came back .{0,12}normal/i, 'Meta personal-attribute pattern'],
  [/free escript|member: 'Free'/i, 'inducement: say "Included"'],
  [/\bTRT\b/, 'medicine route'],
  [/\b(peptides?|semaglutide|tirzepatide|ozempic|wegovy|mounjaro|sildenafil|tadalafil|viagra|cialis|finasteride|minoxidil|enclomiphene|bpc-?157)\b/i, 'medicine name'],
  [/world No\.|Fight of the Year/i, 'unsourced athlete claim'],
]

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) yield* files(p)
    else if (/\.(tsx?|mjs)$/.test(name)) yield p
  }
}
const isComment = l => /^\s*(\/\/|\*|\/\*|\{\/\*)/.test(l)
// Internal keys, not copy: enquiry ids, HighLevel keyword routing, the portal's stored program names.
const KEYS = /'anti-aging'|value\.includes\('[^']*'\)|portal: '[^']*'/g

test('no banned advertising wording in site copy', () => {
  const hits = []
  for (const root of ROOTS) for (const f of files(root)) {
    readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
      if (isComment(line)) return
      const code = line.replace(/\/\/.*$/, '').replace(/\{\/\*.*?\*\/\}/g, '').replace(KEYS, '')
      for (const [re, why] of BANNED) if (re.test(code)) hits.push(`${f}:${i + 1}  ${why}\n    ${code.trim().slice(0, 140)}`)
    })
  }
  assert.equal(hits.length, 0, `Banned wording found:\n${hits.join('\n')}`)
})
