"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { Menu, X } from "lucide-react"
import { getWhatsAppLink } from "@/lib/whatsapp"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${
      isScrolled 
        ? "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm" 
        : "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    } border-b border-border`}>
      <div className="container mx-auto px-4">
        <div className="flex h-14 sm:h-16 items-center justify-between gap-4">
          <div className={`transition-all duration-500 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}>
            <Logo size="sm" className="sm:hidden" />
            <Logo size="md" className="hidden sm:flex" />
          </div>

          <nav className={`hidden md:flex items-center gap-8 transition-all duration-500 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}>
            {[
              { href: "#how-it-works", label: "How It Works" },
              { href: "#roles", label: "Get Started" },
              { href: "#why-hypeskill", label: "Why HypeSkill" },
              { href: "#pricing", label: "Pricing" },
            ].map((link, index) => (
              <Link 
                key={link.href}
                href={link.href} 
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#6B9071] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          <div className={`hidden md:flex items-center gap-4 transition-all duration-500 delay-200 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
          }`}>
            <Button asChild variant="outline" size="sm" className="border-[#6B9071] text-[#0F2A1D] hover:bg-[#6B9071]/10 bg-transparent hover:scale-105 transition-all duration-200">
              <a href={getWhatsAppLink("support")} target="_blank" rel="noopener noreferrer">
                Contact Us
              </a>
            </Button>
            <Button asChild size="sm" className="bg-[#6B9071] hover:bg-[#6B9071]/90 text-white hover:scale-105 transition-all duration-200">
              <Link href="#roles">
                Register Now
              </Link>
            </Button>
          </div>

          <button
            className={`md:hidden p-2 transition-all duration-300 ${mobileMenuOpen ? "rotate-90" : "rotate-0"}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div className={`md:hidden border-t border-border bg-background overflow-hidden transition-all duration-300 ease-in-out ${
        mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
      }`}>
        <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
          {[
            { href: "#how-it-works", label: "How It Works" },
            { href: "#roles", label: "Get Started" },
            { href: "#why-hypeskill", label: "Why HypeSkill" },
            { href: "#pricing", label: "Pricing" },
          ].map((link, index) => (
            <Link 
              key={link.href}
              href={link.href} 
              className={`text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-300 ${
                mobileMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className={`flex flex-col gap-2 pt-4 border-t border-border transition-all duration-300 ${
            mobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`} style={{ transitionDelay: "200ms" }}>
            <Button asChild variant="outline" size="sm" className="w-full bg-transparent border-[#6B9071] text-[#0F2A1D] hover:bg-[#6B9071]/10">
              <a href={getWhatsAppLink("support")} target="_blank" rel="noopener noreferrer">
                Contact Us
              </a>
            </Button>
            <Button asChild size="sm" className="w-full bg-[#6B9071] hover:bg-[#6B9071]/90 text-white">
              <Link href="#roles" onClick={() => setMobileMenuOpen(false)}>
                Register Now
              </Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
