'use client'

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function TermsAndConditions() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-12 sm:py-16 lg:py-24 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Terms and Conditions</h1>
          <p className="text-lg text-muted-foreground">
            <strong>Effective Date:</strong> 29 January 2026
          </p>
        </div>

        <div className="prose prose-invert max-w-none space-y-6 text-foreground">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Welcome to HypeSkill</h2>
            <p className="text-muted-foreground leading-relaxed">
              By accessing or using our website or services, you agree to comply with and be bound by the following Terms & Conditions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. About HypeSkill</h2>
            <p className="text-muted-foreground leading-relaxed">
              HypeSkill is a platform that connects job seekers, freelancers, and employers. We act only as a facilitator and do not guarantee jobs, hiring, payments, or outcomes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. User Eligibility</h2>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>You must be at least 18 years old to use this platform</li>
              <li>You agree to provide accurate, truthful, and complete information</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. User Responsibilities</h2>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Users are solely responsible for their actions, communications, and agreements</li>
              <li>HypeSkill is not responsible for disputes between users</li>
              <li>Fake profiles, misleading information, or misuse may result in account suspension or termination</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Payments & Transactions</h2>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Payments (if any) are processed via third-party payment gateways (e.g., Razorpay)</li>
              <li>HypeSkill does not store payment details</li>
              <li>Any payment disputes must be resolved between users and/or the payment provider</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Refund Policy Reference</h2>
            <p className="text-muted-foreground leading-relaxed">
              Refunds are governed by our Refund Policy. HypeSkill reserves the right to approve or reject refund requests.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. Account Termination</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">
              HypeSkill reserves the right to suspend or terminate accounts that:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Violate these terms</li>
              <li>Provide false information</li>
              <li>Harm platform integrity</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">7. Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">
              HypeSkill shall not be liable for any direct or indirect loss, damages, or claims arising from:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Job outcomes</li>
              <li>Hiring decisions</li>
              <li>Payments between users</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">8. Platform Changes</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may modify, suspend, or discontinue any feature or service at any time without prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">9. Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed">
              These terms are governed by the laws of India.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">10. Contact</h2>
            <p className="text-muted-foreground leading-relaxed">
              For queries, please contact us through the contact information provided on our website.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  )
}
