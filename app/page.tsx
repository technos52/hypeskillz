import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { IntroSection } from "@/components/intro-section"
import { RolesSection } from "@/components/roles-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { WhyHypeSkillSection } from "@/components/why-hypeskill-section"
import { PricingSection } from "@/components/pricing-section"
import { FAQSection } from "@/components/faq-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <IntroSection />
      <RolesSection />
      <HowItWorksSection />
      <WhyHypeSkillSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  )
}
