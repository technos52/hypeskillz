"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin, Shield, Zap } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function HeroSection() {
  const [contentRef, isContentVisible] = useScrollAnimation({ threshold: 0.2 })
  const [imageRef, isImageVisible] = useScrollAnimation({ threshold: 0.2 })

  return (
    <section className="relative overflow-hidden bg-primary py-12 sm:py-16 lg:py-28">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-10"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div 
            ref={contentRef}
            className={`text-center lg:text-left transition-all duration-700 ${
              isContentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className={`inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#6B9071]/30 text-[#AEC3B0] text-xs sm:text-sm font-medium mb-4 sm:mb-6 transition-all duration-500 delay-100 ${
              isContentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}>
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Geo-based job matching platform
            </div>
            <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#E3EED4] leading-tight text-balance transition-all duration-700 delay-200 ${
              isContentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}>
              Find Local Jobs & Hire Local Talent — <span className="text-[#6B9071]">Faster in Jhansi</span>
            </h1>
            <p className={`mt-4 sm:mt-6 text-base sm:text-lg text-[#AEC3B0] leading-relaxed max-w-xl mx-auto lg:mx-0 text-pretty transition-all duration-700 delay-300 ${
              isContentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}>
              HypeSkill connects job seekers, employers, and freelancers within a focused local network to deliver genuine opportunities and faster hiring. By starting city-first, we ensure verified users, better matching, and real local outcomes.
            </p>
            <p className={`mt-3 text-sm sm:text-base text-[#6B9071] font-medium transition-all duration-700 delay-350 ${
              isContentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}>
              Simple process. Verified users. Real local opportunities.
            </p>
            <div className={`mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start transition-all duration-700 delay-400 ${
              isContentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}>
              <Button asChild size="lg" className="bg-[#6B9071] hover:bg-[#6B9071]/90 text-white font-semibold w-full sm:w-auto hover:scale-105 transition-transform duration-200">
                <Link href="#roles">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-[#AEC3B0] text-[#E3EED4] hover:bg-[#AEC3B0]/10 bg-transparent w-full sm:w-auto hover:scale-105 transition-transform duration-200">
                <Link href="#how-it-works">
                  Learn More
                </Link>
              </Button>
            </div>
            <div className={`mt-6 sm:mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-[#AEC3B0] text-xs sm:text-sm transition-all duration-700 delay-500 ${
              isContentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}>
              <div className="flex items-center gap-2 hover:text-[#E3EED4] transition-colors duration-200">
                <Shield className="w-4 h-4 text-[#6B9071]" />
                <span>Verified Users</span>
              </div>
              <div className="flex items-center gap-2 hover:text-[#E3EED4] transition-colors duration-200">
                <Zap className="w-4 h-4 text-[#6B9071]" />
                <span>Fast Matching</span>
              </div>
              <div className="flex items-center gap-2 hover:text-[#E3EED4] transition-colors duration-200">
                <MapPin className="w-4 h-4 text-[#6B9071]" />
                <span>Local Focus</span>
              </div>
            </div>
          </div>
          <div 
            ref={imageRef}
            className={`relative hidden lg:block transition-all duration-1000 delay-300 ${
              isImageVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-[#6B9071]/30 rounded-3xl rotate-6 animate-pulse-soft"></div>
              <div className="absolute inset-0 bg-[#6B9071]/20 rounded-3xl -rotate-3"></div>
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="People connecting for local jobs"
                fill
                className="object-cover rounded-3xl shadow-2xl hover:scale-[1.02] transition-transform duration-500"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
