"use client"

import Link from "next/link"
import { Logo } from "@/components/logo"
import { MessageCircle } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { getWhatsAppLink } from "@/lib/whatsapp"

export function Footer() {
  const [footerRef, isFooterVisible] = useScrollAnimation({ threshold: 0.1 })

  return (
    <footer ref={footerRef} className="bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white rounded-full translate-x-40 translate-y-40"></div>
      </div>
      
      <div className="container mx-auto px-6 py-16 relative z-10">
        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand Section - Takes more space */}
          <div className={`lg:col-span-5 transition-all duration-700 ${
            isFooterVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <Logo size="lg" variant="light" />
              <p className="text-primary-foreground/90 text-base leading-relaxed mb-6 font-light mt-0">
                HypeSkill connects job seekers, employers, and freelancers in Jhansi. 
                Simple process. Verified users. Real local opportunities.
              </p>
              <a
                href={getWhatsAppLink("support")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-[#6B9071] to-[#AEC3B0] hover:from-[#AEC3B0] hover:to-[#6B9071] text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg group"
              >
                <MessageCircle className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                <span>Chat with us on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Navigation Sections */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Quick Links */}
            <div className={`transition-all duration-700 delay-100 ${
              isFooterVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 h-full">
                <h3 className="font-semibold text-lg text-primary-foreground mb-6 flex items-center">
                  <span className="w-2 h-2 bg-[#6B9071] rounded-full mr-3"></span>
                  Quick Links
                </h3>
                <nav>
                  <ul className="space-y-4">
                    {[
                      { href: "#how-it-works", label: "How It Works" },
                      { href: "#roles", label: "Get Started" },
                      { href: "#why-hypeskill", label: "Why HypeSkill" },
                      { href: "#pricing", label: "Pricing" },
                    ].map((link) => (
                      <li key={link.href}>
                        <Link 
                          href={link.href} 
                          className="text-primary-foreground/80 hover:text-primary-foreground transition-all duration-300 hover:translate-x-2 inline-flex items-center group text-sm font-medium"
                        >
                          <span className="w-1 h-1 bg-primary-foreground/40 rounded-full mr-3 group-hover:bg-[#6B9071] transition-colors duration-300"></span>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>

            {/* Legal Links */}
            <div className={`transition-all duration-700 delay-200 ${
              isFooterVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 h-full">
                <h3 className="font-semibold text-lg text-primary-foreground mb-6 flex items-center">
                  <span className="w-2 h-2 bg-[#AEC3B0] rounded-full mr-3"></span>
                  Legal
                </h3>
                <nav>
                  <ul className="space-y-4">
                    {[
                      { href: "/privacy-policy", label: "Privacy Policy" },
                      { href: "/terms-and-conditions", label: "Terms & Conditions" },
                      { href: "/refund-policy", label: "Refund Policy" },
                    ].map((link) => (
                      <li key={link.label}>
                        <Link 
                          href={link.href} 
                          className="text-primary-foreground/80 hover:text-primary-foreground transition-all duration-300 hover:translate-x-2 inline-flex items-center group text-sm font-medium"
                        >
                          <span className="w-1 h-1 bg-primary-foreground/40 rounded-full mr-3 group-hover:bg-[#AEC3B0] transition-colors duration-300"></span>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className={`border-t border-white/20 pt-8 transition-all duration-700 delay-300 ${
          isFooterVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}>
          {/* Location Notice */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
              <div className="w-2 h-2 bg-[#6B9071] rounded-full animate-pulse"></div>
              <span className="text-primary-foreground/80 text-sm font-medium">
                Currently available in a limited location
              </span>
            </div>
          </div>
          
          {/* Copyright Row */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <p className="text-primary-foreground/70 text-sm font-light">
              © {new Date().getFullYear()} HypeSkill. All rights reserved.
            </p>
            <p className="text-primary-foreground/70 text-sm font-light flex items-center gap-2">
              Made with care for Jhansi 
              <span className="text-red-400 animate-pulse">❤️</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
