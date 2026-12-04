import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Privacy Policy - RepresentU',
  description: 'How Represent U collects, uses, and shares information from visitors to this website.',
}

const linkClass = 'text-primary underline'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-2xl font-bold text-foreground">{title}</h2>
      {children}
    </section>
  )
}

export default function PrivacyPage() {
  return (
    <main id="main-content" className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto space-y-10 text-muted-foreground leading-relaxed">
          <header className="space-y-3">
            <h1 className="text-4xl font-bold text-foreground">Privacy Policy</h1>
            <p>Effective date: December 3, 2026</p>
            <p>
              This policy explains how Represent U (&quot;we&quot;, &quot;us&quot;) handles information
              collected through this website.
            </p>
          </header>

          <Section title="Information we collect">
            <p>
              <strong>Information you give us.</strong> When you use our consultation form or email us,
              we receive what you provide, such as your name, phone number, email address, mailing
              address, and message.
            </p>
            <p>
              <strong>Information collected automatically.</strong> Our hosting, analytics, and embedded
              services may receive technical information such as your IP address, browser and device
              type, referring page, pages viewed, and the date and time of your visit.
            </p>
          </Section>

          <Section title="How we use information">
            <ul className="list-disc pl-6 space-y-1">
              <li>To respond to your inquiry and schedule consultations</li>
              <li>To provide our services</li>
              <li>To send you marketing emails about our services</li>
              <li>To understand how the website is used and improve it</li>
              <li>To protect the website and comply with the law</li>
            </ul>
            <p>
              You can stop marketing emails at any time by using the unsubscribe link in the email or by
              contacting us.
            </p>
          </Section>

          <Section title="How we share information">
            <p>
              We do not sell your personal information. We share it with service providers that help us
              run the website and our business, when the law requires it, to protect our rights, or as
              part of a merger or sale of the business.
            </p>
            <p>The website uses these third-party services, each governed by its own privacy policy:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <a className={linkClass} href="https://www.gohighlevel.com/privacy-policy" target="_blank" rel="noopener noreferrer">HighLevel (LeadConnector)</a>
                : hosts our consultation form and stores what you submit
              </li>
              <li>
                <a className={linkClass} href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google</a>
                : provides embedded YouTube videos, spam protection on forms, and our email inbox
              </li>
              <li>
                <a className={linkClass} href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel</a>
                : hosts the website and provides visitor analytics
              </li>
            </ul>
          </Section>

          <Section title="Cookies and tracking">
            <p>
              Embedded content, including YouTube videos and our HighLevel form, may set cookies or use
              similar storage in your browser. These third parties may collect information about your
              activity over time and across other websites. You can block or delete cookies in your
              browser settings, though some features may then stop working.
            </p>
            <p>Our website does not currently respond to &quot;Do Not Track&quot; browser signals.</p>
          </Section>

          <Section title="Your choices">
            <p>
              You may ask us to see, correct, or delete the personal information we hold about you by
              emailing us. We may need to verify your identity, and we may keep information that the law
              requires or allows us to keep.
            </p>
          </Section>

          <Section title="Retention and security">
            <p>
              We keep personal information only as long as needed for the purposes above or as required
              by law. We take reasonable steps to protect it, but no method of transmission or storage is
              completely secure.
            </p>
          </Section>

          <Section title="Children">
            <p>
              This website is intended for organizations and adults. We do not knowingly collect personal
              information from children under 13.
            </p>
          </Section>

          <Section title="Visitors outside the United States">
            <p>
              Our services are directed to people in the United States, and information is processed in
              the United States.
            </p>
          </Section>

          <Section title="Changes and contact">
            <p>
              We may update this policy. Changes will be posted on this page with a new effective date.
            </p>
            <p>
              Questions or requests:{' '}
              <a className={linkClass} href="mailto:info.representu@gmail.com">info.representu@gmail.com</a>
            </p>
          </Section>
        </div>
      </div>
    </main>
  )
}
