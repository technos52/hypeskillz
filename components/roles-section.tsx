"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Briefcase, Building2, Laptop } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const roles = [
  {
    title: "Job Seeker",
    description: "Looking for a job or part-time work",
    icon: Briefcase,
    image: "/images/job seeker.jpeg",
    features: ["Browse local job listings", "Get matched with employers", "Direct WhatsApp communication"],
    href: "/register/job-seeker",
  },
  {
    title: "Employer",
    description: "Hire staff for your shop or business",
    icon: Building2,
    image: "/images/employer.jpeg",
    features: ["Post job requirements", "Access verified candidates", "Find local talent fast"],
    href: "/register/employer",
  },
  {
    title: "Freelancer",
    description: "Offer services and find local work",
    icon: Laptop,
    image: "/images/freelancer.jpeg",
    features: ["Showcase your skills", "Connect with local clients", "Flexible work opportunities"],
    href: "/register/freelancer",
  },
]

export function RolesSection() {
  const [headingRef, isHeadingVisible] = useScrollAnimation()
  const [cardsRef, isCardsVisible] = useScrollAnimation({ threshold: 0.1 })

  return (
    <section id="roles" className="py-12 sm:py-16 lg:py-24 bg-primary">
      <div className="container mx-auto px-4">
        <div 
          ref={headingRef}
          className={`text-center mb-8 sm:mb-12 transition-all duration-700 ${
            isHeadingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#E3EED4] mb-3 sm:mb-4 text-balance">
            Choose Your Role to Get Started
          </h2>
          <p className="text-base sm:text-lg text-[#AEC3B0] max-w-2xl mx-auto text-pretty">
            Select your role and begin your journey with HypeSkill. Simple registration, real opportunities.
          </p>
        </div>

        <div 
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {roles.map((role, index) => (
            <Card 
              key={role.title} 
              className={`overflow-hidden border-border hover:border-primary/50 transition-all duration-500 group hover:shadow-xl hover:-translate-y-2 ${
                isCardsVisible 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative h-48 overflow-hidden bg-gray-100">
                <Image
                  src={role.image || "/placeholder.svg"}
                  alt={role.title}
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <role.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{role.title}</CardTitle>
                <CardDescription>{role.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {role.features.map((feature, featureIndex) => (
                    <li 
                      key={feature} 
                      className={`flex items-center gap-2 text-sm text-muted-foreground transition-all duration-300 ${
                        isCardsVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                      }`}
                      style={{ transitionDelay: `${(index * 150) + (featureIndex * 100) + 200}ms` }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#6B9071]"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full bg-[#0F2A1D] text-[#E3EED4] hover:bg-[#6B9071] hover:text-white transition-all duration-300 hover:scale-[1.02]">
                  <Link href={role.href}>
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
