'use client'

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-12 sm:py-16 lg:py-24 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Privacy Policy</h1>
          <p className="text-lg text-muted-foreground">
            <strong>Effective Date:</strong> 29 January 2026
          </p>
        </div>

        <div className="prose prose-invert max-w-none space-y-6 text-foreground">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Our Commitment to Your Privacy</h2>
            <p className="text-muted-foreground leading-relaxed">
              HypeSkill respects your privacy and is committed to protecting your data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Information We Collect</h2>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Name, email, phone number</li>
              <li>Profile details submitted via forms</li>
              <li>Usage data (basic analytics)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>To provide and improve our services</li>
              <li>To connect users on the platform</li>
              <li>For communication and support purposes</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Data Sharing</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">
              We do not sell or rent your personal data. Data may be shared only:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>With trusted service providers (hosting, payment gateways)</li>
              <li>If required by law</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Data Security</h2>
            <p className="text-muted-foreground leading-relaxed">
              We take reasonable measures to protect your data. However, no online platform is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Third-Party Services</h2>
            <p className="text-muted-foreground leading-relaxed">
              HypeSkill may contain links or integrations with third-party services. We are not responsible for their privacy practices.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. User Rights</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">
              You may request:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Access to your data</li>
              <li>Correction or deletion (subject to legal requirements)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">7. Policy Updates</h2>
            <p className="text-muted-foreground leading-relaxed">
              This policy may be updated from time to time. Continued use of HypeSkill means acceptance of any changes.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  )
}
