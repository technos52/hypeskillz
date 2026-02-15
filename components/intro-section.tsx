"use client"

import { Building2, Briefcase, Users } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const features = [
  {
    icon: Briefcase,
    title: "For Job Seekers",
    description: "Find local job opportunities that match your skills and location preferences.",
    bgColor: "bg-[#0F2A1D]/10",
    iconColor: "text-[#0F2A1D]",
  },
  {
    icon: Building2,
    title: "For Employers",
    description: "Quickly find and hire verified local talent for your business needs.",
    bgColor: "bg-[#6B9071]/20",
    iconColor: "text-[#6B9071]",
  },
  {
    icon: Users,
    title: "For Freelancers",
    description: "Offer your services and connect with clients in your local area.",
    bgColor: "bg-[#0F2A1D]/10",
    iconColor: "text-[#0F2A1D]",
  },
]

export function IntroSection() {
  const [headingRef, isHeadingVisible] = useScrollAnimation()
  const [cardsRef, isCardsVisible] = useScrollAnimation({ threshold: 0.2 })

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div 
          ref={headingRef}
          className={`max-w-3xl mx-auto text-center transition-all duration-700 ${
            isHeadingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6 text-balance">
            Built for Local Needs
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty">
            HypeSkill is a geo-based job and hiring platform built for local needs.
            Whether you are searching for a job, hiring staff for your business, or offering freelance services —
            HypeSkill helps you connect faster and smarter.
          </p>
        </div>

        <div 
          ref={cardsRef}
          className="mt-10 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8"
        >
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className={`text-center p-6 group transition-all duration-500 ${
                isCardsVisible 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className={`w-16 h-16 mx-auto ${feature.bgColor} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-8 h-8 ${feature.iconColor}`} />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
