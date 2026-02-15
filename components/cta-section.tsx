"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { getWhatsAppLink } from "@/lib/whatsapp"

export function CTASection() {
  const [sectionRef, isSectionVisible] = useScrollAnimation({ threshold: 0.3 })

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div 
          ref={sectionRef}
          className={`bg-primary rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-16 text-center relative overflow-hidden transition-all duration-700 ${
            isSectionVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-5"></div>
          <div className="relative z-10">
            <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4 sm:mb-6 text-balance transition-all duration-700 delay-200 ${
              isSectionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}>
              Start Your Local Career Journey Today
            </h2>
            <p className={`text-base sm:text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-6 sm:mb-8 text-pretty transition-all duration-700 delay-300 ${
              isSectionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}>
              Join thousands of job seekers, employers, and freelancers who are already connecting locally with HypeSkill.
            </p>
            <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center transition-all duration-700 delay-400 ${
              isSectionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}>
              <Button asChild size="lg" className="bg-[#6B9071] hover:bg-[#6B9071]/90 text-white font-semibold w-full sm:w-auto hover:scale-105 transition-transform duration-200">
                <Link href="#roles">
                  Join HypeSkill Now
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-[#AEC3B0] text-[#E3EED4] hover:bg-[#AEC3B0]/10 bg-transparent w-full sm:w-auto hover:scale-105 transition-transform duration-200">
                <a href={getWhatsAppLink("support")} target="_blank" rel="noopener noreferrer">
                  Contact Us on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
