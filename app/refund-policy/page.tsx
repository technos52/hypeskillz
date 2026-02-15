'use client'

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function RefundPolicy() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-12 sm:py-16 lg:py-24 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Refund Policy</h1>
          <p className="text-lg text-muted-foreground">
            <strong>Effective Date:</strong> 29 January 2026
          </p>
        </div>

        <div className="prose prose-invert max-w-none space-y-6 text-foreground">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. General Policy</h2>
            <p className="text-muted-foreground leading-relaxed">
              HypeSkill offers refunds only under specific conditions mentioned in this policy. By using our services, you agree to these terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Eligible Refunds</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-[#6B9071] mb-2">a) No Client Guarantee (Special Condition)</h3>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  If a freelancer purchases a paid service on HypeSkill and does not receive any client/project through the HypeSkill platform within 2 months (60 days) from the service activation date, then the user may request a full refund, subject to verification.
                </p>
                <p className="text-muted-foreground leading-relaxed font-medium mb-2">This condition applies only if:</p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>The user profile is complete and accurate</li>
                  <li>The user has actively used the platform as intended</li>
                  <li>No violation of HypeSkill terms has occurred</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#6B9071] mb-2">b) Technical Error</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Payment deducted but service not activated</li>
                  <li>Technical failure from HypeSkill's side</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Non-Refundable Cases</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Refunds will not be provided in the following cases:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Change of mind after purchase</li>
              <li>User inactivity or incomplete profile</li>
              <li>Client rejection or dissatisfaction</li>
              <li>Disputes between users (freelancer ↔ employer)</li>
              <li>Services already consumed or partially used</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Refund Request Process</h2>
            <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
              <li>Refund requests must be submitted via email/support within 7 days after the 2-month period ends</li>
              <li>HypeSkill will review the request and verify platform activity</li>
              <li>Approved refunds will be processed to the original payment method</li>
              <li>Processing time: 7–10 working days</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Final Decision</h2>
            <p className="text-muted-foreground leading-relaxed">
              HypeSkill reserves the final right to approve or reject any refund request based on verification and platform usage data.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  )
}
