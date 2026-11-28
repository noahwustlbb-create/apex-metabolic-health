import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
import './globals.css'
import SmoothScroll from '@/components/SmoothScroll'
import ReferralCapture from '@/components/ReferralCapture'
import AttributionBoot from '@/components/AttributionBoot'
import { CLINIC_EMAIL, CLINIC_PHONE_E164 } from '@/lib/contact'
import { SignupGateProvider } from '@/context/SignupGateContext'
import { ThemeProvider } from '@/components/ThemeProvider'
import MotionProvider from '@/components/MotionProvider'
import { AudienceProvider, AUDIENCE_BOOT } from '@/components/audience/Audience'

const GA_ID = 'G-DFH5B44HVQ'
const AW_ID = 'AW-18089713060'

// Fonts are hosted in the repo (app/fonts), not fetched from Google at build time: the build's
// Google fetch failed at random on Vercel (15 Nov 2026, "An error occurred in next/font"). These are
// the same Latin variable files Google serves for Inter v20, Space Grotesk v22 and Doto v3 (SIL Open
// Font License; the licence text is in each file's name table). To update one, replace the file.
const inter = localFont({
  src: './fonts/inter-latin.woff2',
  variable: '--font-inter',
  display: 'swap',
  weight: '100 900',
})

const spaceGrotesk = localFont({
  src: './fonts/space-grotesk-latin.woff2',
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: '300 700',
})

// Dot-matrix readout face for numerals only (prices, hours, counts). Body copy stays Inter.
// Variable on weight and on ROND (dot roundness), as before.
const doto = localFont({
  src: './fonts/doto-latin.woff2',
  variable: '--font-doto',
  display: 'swap',
  weight: '100 900',
})


const SITE_URL = 'https://www.apexmetabolichealth.com.au'
const TITLE = 'Apex Metabolic Health | Doctor-Led Hormone & Metabolic Clinic, Australia'
const DESCRIPTION =
  'Doctor-led telehealth for hormone and metabolic health. Full pathology panels, AHPRA-registered doctors, and clinical protocols built on your numbers. 100% online, Australia-wide, no GP referral.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: '%s | Apex Metabolic Health',
  },
  description: DESCRIPTION,
  applicationName: 'Apex Metabolic Health',
  keywords: [
    'hormone clinic Australia',
    'metabolic health clinic',
    'hormone optimisation telehealth',
    'doctor-led telehealth Australia',
    'comprehensive blood test Australia',
    'medical weight loss doctor',
    'AHPRA registered telehealth',
    'men\'s and women\'s health clinic online',
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    locale: 'en_AU',
    siteName: 'Apex Metabolic Health',
    url: '/',
    images: [{ url: '/og-2026-11.jpg', width: 1200, height: 630, alt: 'Apex Metabolic Health, doctor-led hormone and metabolic care' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-2026-11.jpg'],
  },
  icons: {
    icon: [{ url: '/favicon-32.png', sizes: '32x32', type: 'image/png' }, { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }],
    apple: '/apple-icon-180.png',
  },
  robots: { index: true, follow: true },
}

// Organisation and site graph for search engines. Facts only: no outcomes,
// no medication names, nothing a TGA advertising review would object to.
const orgJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MedicalOrganization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Apex Metabolic Health',
      legalName: 'Imperial Equity Investments Pty Ltd',
      url: SITE_URL,
      logo: `${SITE_URL}/icon-192.png`,
      image: `${SITE_URL}/og-2026-11.jpg`,
      description: DESCRIPTION,
      email: CLINIC_EMAIL,
      telephone: CLINIC_PHONE_E164,
      areaServed: { '@type': 'Country', name: 'Australia' },
      medicalSpecialty: ['Endocrinology', 'PrimaryCare'],
      availableService: [
        { '@type': 'MedicalProcedure', name: 'Telehealth consultation' },
        { '@type': 'MedicalTest', name: 'Comprehensive blood panel' },
      ],
      sameAs: ['https://instagram.com/apex_metabolichealth', 'https://facebook.com/apexmetabolichealth'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Apex Metabolic Health',
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-AU',
    },
  ],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" data-theme="light" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable} ${doto.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        {/* Women's site: rose before first paint, no blue flash (components/audience). */}
        <script dangerouslySetInnerHTML={{ __html: AUDIENCE_BOOT }} />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.js='1'" }} />
      </head>
      <body className="antialiased overflow-x-clip">
        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="lazyOnload">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-KTMMBP3M');`}
        </Script>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KTMMBP3M"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="lazyOnload"
        />
        <Script id="gtag-init" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
            gtag('config', '${AW_ID}');
          `}
        </Script>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <SmoothScroll />
        <ReferralCapture />
        <AttributionBoot />
        <AudienceProvider>
        <ThemeProvider>
          <MotionProvider>
            <SignupGateProvider>
              {children}
            </SignupGateProvider>
          </MotionProvider>
        </ThemeProvider>
        </AudienceProvider>
        <Script
          id="ghl-external-tracking"
          src="https://links.apexmetabolichealth.com.au/js/external-tracking.js"
          data-tracking-id="tk_f305a784711e4fb7ba579d4cc0264718"
          strategy="lazyOnload"
        />
      </body>
    </html>
  )
}
