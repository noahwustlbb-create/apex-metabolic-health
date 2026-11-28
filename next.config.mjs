// Legacy public consultation-intake forms collected medical data (DOB,
// conditions, medications) without an account. Medical intake now happens
// inside the logged-in portal, so these routes send visitors to portal
// signup instead. Temporary (307) redirects — reversible if ever needed.
const PORTAL_SIGNUP = 'https://app.apexmetabolichealth.com.au/signup'
const LEGACY_INTAKE_ROUTES = [
  '/intake/hormone-consult',
  '/intake/general-consult',
  '/intake/hormone',
  '/intake/general',
  '/intake/hair',
  '/intake/skin',
  '/intake/injury',
  '/intake/metabolic',
  '/intake/performance',
  '/intake-v2',
  '/forms/hormone',
  '/forms/general',
  // Clinical intake belongs in the portal: these pages collected health data
  // on the public site (privacy fix 2026-09-14).
  '/intake/bloods-hair',
  '/intake/bloods-hormone',
  '/intake/bloods-injury',
  '/intake/bloods-metabolic',
  '/intake/bloods-performance',
  '/intake/bloods-skin',
  '/intake/bloods-trt',
  '/intake/pre-screen',
  '/intake/fast-track',
]

const PORTAL_LOGIN = 'https://app.apexmetabolichealth.com.au/login'

// Live Google Ads final URLs that point at paths this site has never had.
// Verified 2026-09-19 against www.apexmetabolichealth.com.au: /get/started,
// /hormone/consult, /peptide/consult and /bloods all returned 404 while the
// account was spending. Fixing the ads themselves needs a Google re-auth we
// cannot complete from here, so the destination absorbs the mistake instead —
// every paid click now lands on a real page. Temporary (307): the moment the
// ad URLs are corrected these become dead weight and can be deleted.
const AD_LANDING_ROUTES = [
  ['/get/started', '/get-started'],
  ['/hormone/consult', '/start?t=hormone'],
  // No peptide page exists, and peptides are Schedule 4 — a dedicated landing
  // page would be prescription-drug advertising. Conditions overview instead.
  ['/peptide/consult', '/treatments'],
  ['/peptides', '/treatments'],
  ['/bloods', '/order-bloods'],
]

// The old per-program quizzes, retired 28 Sep 2026 (Noah: no old quizzes).
// /start is the one assessment; ?t= preselects the pathway. Some of these
// are live Google Ads destinations, so they redirect rather than 404.
const RETIRED_QUIZZES = [
  ['/intake/quiz/hormone', '/start?t=hormone'],
  ['/intake/quiz/weightloss', '/start?t=weight'],
  ['/intake/quiz/performance', '/start?t=recovery'],
  ['/intake/quiz/hair', '/start?t=skinhair'],
  ['/intake/quiz/injury', '/start?t=recovery'],
  ['/intake/quiz/antiageing', '/start?t=longevity'],
  ['/intake/quiz/sexual', '/start?t=sexual'],
  ['/intake/quiz/skin', '/start?t=skinhair'],
  ['/hormone-check', '/start?t=hormone'],
  ['/metabolic-check', '/start?t=weight'],
  ['/assessment', '/start'],
  ['/quiz', '/start'],
  ['/programs-select', '/start'],
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Inlined into both bundles at build time, so the footer's copyright year
  // is identical on the server and in the client's first render.
  env: {
    NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()),
  },
  images: {
    // AVIF disabled: Next.js AVIF image-optimizer RCE advisory
    formats: ['image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // PostHog through our own domain so ad blockers don't drop analytics.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      { source: '/ingest/static/:path*', destination: 'https://us-assets.i.posthog.com/static/:path*' },
      { source: '/ingest/:path*', destination: 'https://us.i.posthog.com/:path*' },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      // Every start goes to account creation (Noah, 12 Nov 2026). The one
      // exception is /start/quiz, the quiet secondary "health quiz" link on
      // the home page; its end CTA goes to /signup too.
      // Bloods links land on the portal's order tab after signup.
      { source: '/start', has: [{ type: 'query', key: 't', value: 'bloods' }], destination: '/signup?redirect=' + encodeURIComponent(PORTAL_SIGNUP + '?next=order'), permanent: false },
      { source: '/start/:path((?!quiz$).*)', destination: '/signup', permanent: false },
      { source: '/start', destination: '/signup', permanent: false },
      ...LEGACY_INTAKE_ROUTES.map((source) => ({
        source,
        destination: PORTAL_SIGNUP,
        permanent: false,
      })),
      ...RETIRED_QUIZZES.map(([source, destination]) => ({ source, destination, permanent: true })),
      // /learn listed six articles that were never written (live QA 24 Oct 2026).
      // The page is gone; old links land on a real page. Temporary, so the
      // path is free again when real articles are published.
      { source: '/learn', destination: '/how-it-works', permanent: false },
      { source: '/learn/:slug*', destination: '/how-it-works', permanent: false },
      // Existing patients reorder inside the portal.
      { source: '/intake/repeat-order', destination: PORTAL_LOGIN, permanent: false },
      ...AD_LANDING_ROUTES.map(([source, destination]) => ({
        source,
        destination,
        permanent: false,
      })),
      // Duplicate pages fold into their canonical page (inner pages rebuild,
      // 12 Nov 2026): one programs page, one how-it-works page. 308 permanent.
      { source: '/services', destination: '/treatments', permanent: true },
      { source: '/what-we-treat', destination: '/treatments', permanent: true },
      { source: '/our-approach', destination: '/how-it-works', permanent: true },
      { source: '/book/:slug(hormone-consult|general-consult)', destination: '/book', permanent: true },
      { source: '/contact', destination: '/get-started', permanent: true },
    ]
  },
}

export default nextConfig
