import type { Metadata } from 'next'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'StillSpoke Wellness Privacy Policy — how we protect your information.',
}

export default function PrivacyPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-soil pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <p className="font-body text-xs text-ochre tracking-[0.3em] uppercase mb-4">Legal</p>
          <h1 className="font-display text-5xl text-cream mb-4">Privacy Policy</h1>
          <p className="font-body text-stone mb-12">Last updated: March 9, 2026</p>

          <div className="prose-stillspoke space-y-10">
            {[
              {
                title: '1. Who We Are',
                content: 'StillSpoke Wellness LLC ("StillSpoke," "we," "us") operates stillspokewellness.com and the Grounded World metaverse platform. We are committed to protecting the privacy and dignity of every person who interacts with our practice.',
              },
              {
                title: '2. What We Collect',
                content: 'We collect only what is necessary to provide our services: your email address and name (when you sign up or book), payment information (processed securely by Stripe — we never see your card details), session preferences, and anonymous usage analytics via Plausible (no cookies, no fingerprinting, no cross-site tracking).',
              },
              {
                title: '3. What We Never Do',
                content: 'We never sell your personal information. We never share your data with third-party advertisers. We never use your data to build behavioral profiles. We never collect precise geolocation data. We do not use Facebook Pixel, Google Analytics, or similar surveillance-based analytics.',
              },
              {
                title: '4. How We Use Your Information',
                content: 'We use your information to: provide the services you\'ve requested, send you booking confirmations and session reminders, send The Still newsletter (only if you\'ve subscribed), respond to your inquiries, and process payments. We do not use your information for any other purpose without your explicit consent.',
              },
              {
                title: '5. Data Security',
                content: 'All data is encrypted in transit (HTTPS/TLS 1.3) and at rest (AES-256 via Supabase managed infrastructure). Payment processing is handled entirely by Stripe (PCI DSS Level 1 compliant). Access to your personal data is strictly limited and audited.',
              },
              {
                title: '6. Your Rights',
                content: 'You have the right to: access a copy of your personal data, correct inaccurate information, request deletion of your account and data (honored within 30 days), withdraw consent for communications at any time, and data portability. To exercise these rights, email privacy@stillspokewellness.com.',
              },
              {
                title: '7. Data Retention',
                content: 'Active account data is retained while your account remains active. Payment records are retained for 7 years (legal/tax requirement). Analytics data uses an 18-month rolling window. Upon account deletion, all personal data is removed within 30 days.',
              },
              {
                title: '8. Cookies',
                content: 'We use only essential, functional cookies necessary for authentication and session management. We do not use advertising or tracking cookies. You can manage your cookie preferences via the consent banner on our site.',
              },
              {
                title: '9. Contact',
                content: 'For privacy inquiries: privacy@stillspokewellness.com | StillSpoke Wellness LLC',
              },
            ].map((section) => (
              <section key={section.title}>
                <h2 className="font-display text-2xl text-cream mb-3">{section.title}</h2>
                <p className="font-body text-stone leading-relaxed">{section.content}</p>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
