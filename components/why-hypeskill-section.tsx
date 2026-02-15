"use client"

import { CheckCircle2, MapPin, MessageCircle, Shield, Zap, Users } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const benefits = [
  {
    icon: MapPin,
    title: "Location-Based Matching",
    description: "Connect with opportunities and talent in your local area for better accessibility.",
  },
  {
    icon: Shield,
    title: "Verified Registrations",
    description: "Reduce fake entries with our verification process ensuring genuine users only.",
  },
  {
    icon: Zap,
    title: "Faster Than WhatsApp Groups",
    description: "More organized and efficient than scrolling through endless group messages.",
  },
  {
    icon: MessageCircle,
    title: "Direct WhatsApp Communication",
    description: "Seamless communication through the app everyone already uses.",
  },
  {
    icon: Users,
    title: "Simple & Transparent",
    description: "No hidden fees, no commission cuts. What you see is what you get.",
  },
  {
    icon: CheckCircle2,
    title: "Quality Connections",
    description: "Curated matching ensures relevant and quality connections every time.",
  },
]

export function WhyHypeSkillSection() {
  const [headingRef, isHeadingVisible] = useScrollAnimation()
  const [cardsRef, isCardsVisible] = useScrollAnimation({ threshold: 0.1 })

  return (
    <section id="why-hypeskill" className="py-12 sm:py-16 lg:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div 
          ref={headingRef}
          className={`text-center mb-8 sm:mb-12 transition-all duration-700 ${
            isHeadingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-balance">
            Why Choose HypeSkill?
          </h2>
          <p className="text-base sm:text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            We have built HypeSkill with your needs in mind. Here is why thousands trust us.
          </p>
        </div>

        <div 
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`bg-primary-foreground/5 backdrop-blur rounded-xl p-6 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all duration-500 group hover:-translate-y-1 hover:shadow-lg ${
                isCardsVisible 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 bg-[#6B9071]/30 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#6B9071]/50 transition-all duration-300">
                <benefit.icon className="w-6 h-6 text-[#AEC3B0] group-hover:text-[#E3EED4] transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
