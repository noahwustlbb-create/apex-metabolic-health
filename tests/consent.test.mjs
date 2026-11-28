import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { isHealthContext, CONSENT_DEFAULT_SCRIPT } from '../lib/consent.ts'

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8')

test('health pages are the assessment, booking, checkout, account and intake routes', () => {
  for (const path of [
    '/start/quiz',
    '/checkout',
    '/signup',
    '/book',
    '/book/anything',
    '/discovery-call',
    '/get-started',
    '/unsubscribe',
    '/intake',
    '/intake/discovery',
    '/app',
    '/app/results',
    '/forms/general',
  ]) {
    assert.equal(isHealthContext(path), true, path)
  }
  for (const path of ['/', '/pricing', '/about', '/how-it-works', '/start', '/programs/hormone-optimisation', '/membership']) {
    assert.equal(isHealthContext(path), false, path)
  }
  assert.equal(isHealthContext('/start/quiz?t=hormone'), true)
  assert.equal(isHealthContext('/booking'), false)
  assert.equal(isHealthContext('/about'), false)
})

test('consent defaults deny ads and analytics and do not load a tag', () => {
  assert.match(CONSENT_DEFAULT_SCRIPT, /ad_storage:\s*'denied'/)
  assert.match(CONSENT_DEFAULT_SCRIPT, /analytics_storage:\s*'denied'/)
  assert.match(CONSENT_DEFAULT_SCRIPT, /ad_user_data:\s*'denied'/)
  assert.match(CONSENT_DEFAULT_SCRIPT, /ad_personalization:\s*'denied'/)
  assert.equal(CONSENT_DEFAULT_SCRIPT.includes('googletagmanager.com'), false)
  assert.equal(CONSENT_DEFAULT_SCRIPT.includes('leadconnector'), false)
})

test('the root layout does not ship tracking tags before consent', () => {
  const layout = read('../app/layout.tsx')
  assert.equal(layout.includes('googletagmanager.com'), false)
  assert.equal(layout.includes('external-tracking.js'), false)
  assert.equal(layout.includes('ConsentBanner'), true)
  assert.equal(layout.includes('CONSENT_DEFAULT_SCRIPT'), true)
})

test('program page data does not ship clinical testimonials', () => {
  const configs = read('../lib/program-configs.ts')
  const template = read('../components/ProgramPageTemplate.tsx')
  assert.equal(configs.includes('testimonials'), false)
  assert.equal(configs.includes('Marcus T.'), false)
  assert.equal(configs.includes('James W.'), false)
  assert.equal(configs.includes('Daniel R.'), false)
  assert.equal(template.includes('testimonials'), false)
})
