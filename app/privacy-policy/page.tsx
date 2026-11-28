'use client'

import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function PrivacyPolicyPage() {
  return (
    <>
      <Nav />
      <main style={{ backgroundColor: 'var(--bg)', minHeight: '100vh', paddingTop: '120px', paddingBottom: '80px' }}>
        <div className="container-tight max-w-3xl">
          <div className="mb-10">
            <p className="label mb-3">Legal</p>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3" style={{ fontFamily: 'var(--font-space-grotesk)', color: 'var(--text-primary)' }}>
              Privacy Policy
            </h1>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Last updated: 28 November 2026</p>
          </div>

          <div className="space-y-8 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>

            <section>
              <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-space-grotesk)' }}>1. About This Policy</h2>
              <p>Apex Metabolic Health operates under Imperial Equity Investments Pty Ltd (ABN 91 682 876 884). We are committed to protecting the privacy of individuals who interact with our website and clinical services in accordance with the <em>Privacy Act 1988</em> (Cth) and the Australian Privacy Principles (APPs).</p>
              <p className="mt-3">This policy applies to all personal information we collect, hold, use, and disclose through apexmetabolichealth.com.au and our associated intake and booking systems.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-space-grotesk)' }}>2. Information We Collect</h2>
              <p>We collect the following categories of personal and health information:</p>
              <ul className="list-disc pl-5 mt-3 space-y-1">
                <li>Name, date of birth, address, phone number, and email address</li>
                <li>Medicare number and card details (collected for QScript monitored medicines verification only)</li>
                <li>Medical and health history, current medications, and lifestyle information provided via intake forms</li>
                <li>Pathology results shared with or ordered through our clinic</li>
                <li>Payment information (processed by third-party payment processors; we do not store card details)</li>
                <li>Website usage data, only if you accept cookies (see sections 7 and 8)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-space-grotesk)' }}>3. How We Use Your Information</h2>
              <p>Your personal and health information is used to:</p>
              <ul className="list-disc pl-5 mt-3 space-y-1">
                <li>Assess your suitability for our clinical programs</li>
                <li>Facilitate telehealth consultations with our AHPRA-registered medical practitioners</li>
                <li>Coordinate pathology testing and medication fulfilment</li>
                <li>Comply with our obligations under the <em>Poisons Standard</em>, QScript, and other regulatory frameworks</li>
                <li>Communicate with you regarding your appointments, results, and ongoing care</li>
                <li>Improve our website and services</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-space-grotesk)' }}>4. Disclosure of Your Information</h2>
              <p>We may disclose your personal and health information to:</p>
              <ul className="list-disc pl-5 mt-3 space-y-1">
                <li>Our AHPRA-registered medical practitioners providing your care</li>
                <li>Our approved cGMP partner pharmacies in Australia, for medication fulfilment</li>
                <li>Accredited pathology collection centres and laboratory providers</li>
                <li>Queensland Health&apos;s QScript system, where required by law</li>
                <li>The service providers named in section 7, for the purpose described beside each one</li>
                <li>Regulatory bodies (AHPRA, TGA, OAIC) where required by law</li>
              </ul>
              <p className="mt-3">We do not sell, rent, or trade your personal information to third parties for marketing purposes.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-space-grotesk)' }}>5. Storage and Security</h2>
              <p>Your information is stored on secure, Australian-hosted or adequately protected cloud infrastructure. We apply reasonable technical and organisational safeguards to protect health information from unauthorised access, disclosure, or loss.</p>
              <p className="mt-3">In the event of an eligible data breach under the Notifiable Data Breaches scheme, we will notify the Office of the Australian Information Commissioner (OAIC) and affected individuals as required by law.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-space-grotesk)' }}>6. Your Rights</h2>
              <p>You have the right to:</p>
              <ul className="list-disc pl-5 mt-3 space-y-1">
                <li>Request access to the personal information we hold about you</li>
                <li>Request correction of inaccurate or incomplete information</li>
                <li>Complain about a breach of the Australian Privacy Principles</li>
              </ul>
              <p className="mt-3">To exercise any of these rights, contact us at <strong style={{ color: 'var(--text-primary)' }}>admin@apexmetabolichealth.com.au</strong>. We will respond within 30 days.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-space-grotesk)' }}>7. Service providers and overseas disclosure</h2>
              <p>A banner on this website asks you to accept or reject cookies. Analytics and advertising tools stay unloaded, and do not set their cookies, until you accept. Your choice is stored in this browser. Reject leaves those tools off. You can choose again by clearing this site&apos;s stored data.</p>
              <p className="mt-3">If you accept, analytics may run on any page. Advertising and remarketing tools (Google Ads, DoubleClick, and LeadConnector tracking) load only on ordinary marketing pages. They do not load on assessment, booking, checkout, signup, discovery-call, get-started, unsubscribe, intake or account pages, even after you accept.</p>
              <p className="mt-3">Enquiry forms send your name, email, phone and the program you ask about to our own server, which passes that lead to GoHighLevel (LeadConnector) so we can reply. Clinical questionnaire answers are not included in that lead.</p>
              <p className="mt-3">Providers this website actually uses:</p>
              <ul className="list-disc pl-5 mt-3 space-y-1">
                <li>Vercel, Inc. (United States): hosts this website</li>
                <li>Google LLC, Google Tag Manager, Google Analytics, Google Ads and DoubleClick (United States): measurement and, on marketing pages after you accept, advertising</li>
                <li>PostHog, Inc. (United States): product analytics after you accept. The browser sends events through our own /ingest address, which forwards them to PostHog in the United States</li>
                <li>HighLevel / LeadConnector (United States): enquiry CRM, and the external tracking script on marketing pages after you accept</li>
                <li>Stripe, Inc. (United States): card payments. We do not store your card number</li>
                <li>Google Workspace (Google LLC): email from admin@apexmetabolichealth.com.au</li>
                <li>Resend (United States): backup email delivery if Workspace mail is unavailable</li>
                <li>Bloody Good Tests (Australia): pathology panel ordering</li>
                <li>Cliniko (Australia): a patient record created by the website payment webhook when a checkout payment completes</li>
                <li>AHPRA-registered doctors, accredited collection centres, and approved partner pharmacies in Australia, for clinical care</li>
              </ul>
              <p className="mt-3">Some of those providers are outside Australia, including in the United States. Before we disclose personal information overseas we take reasonable steps so the recipient handles it in line with the Australian Privacy Principles. Under APP 8 we can remain responsible for that handling if they do not, unless a permitted exception applies (you consent after we tell you the recipient may not be bound by the APPs, or an Australian law requires or authorises the disclosure).</p>
              <p className="mt-3">If you accept cookies, PostHog may record a session replay on marketing pages. On-screen text and form fields are masked. Replay does not start before you accept, and it does not run on assessment, booking, checkout or signup pages. We do not send your name, contact details, health information, form answers or pathology results to analytics providers.</p>
              <p className="mt-3">The patient portal at app.apexmetabolichealth.com.au is a separate application. Its own screens describe what that app stores. This policy covers this website and the lead, email and payment paths this website operates.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-space-grotesk)' }}>8. Cookies</h2>
              <p>This browser keeps a few first-party values that are not advertising cookies:</p>
              <ul className="list-disc pl-5 mt-3 space-y-1">
                <li>Your cookie choice (accept or reject)</li>
                <li>A display choice such as men or women, where you have made one</li>
                <li>Ad click ids and campaign parameters (for example gclid), so a later account in the portal can be tied back to the ad. No name and no health information</li>
              </ul>
              <p className="mt-3">Only after you accept:</p>
              <ul className="list-disc pl-5 mt-3 space-y-1">
                <li>Google Analytics cookies, such as _ga</li>
                <li>PostHog cookies</li>
                <li>On marketing pages only: Google Ads and DoubleClick cookies, and cookies set by the LeadConnector tracking script</li>
              </ul>
              <p className="mt-3">Reject, or clear this site&apos;s data, and those analytics and advertising cookies are not set on later visits. Turning on Do Not Track also tells PostHog not to capture.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-space-grotesk)' }}>9. Complaints</h2>
              <p>If you believe we have breached your privacy, please contact us in the first instance at <strong style={{ color: 'var(--text-primary)' }}>admin@apexmetabolichealth.com.au</strong>. If you are not satisfied with our response, you may lodge a complaint with the Office of the Australian Information Commissioner (OAIC) at <strong style={{ color: 'var(--text-primary)' }}>oaic.gov.au</strong>.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-3" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-space-grotesk)' }}>10. Updates to This Policy</h2>
              <p>We may update this policy from time to time. The current version will always be published at this URL with the date of last update noted above.</p>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
