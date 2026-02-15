"use client"

import Link from "next/link"
import { Logo } from "@/components/logo"
import { MessageCircle } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { getWhatsAppLink } from "@/lib/whatsapp"

export function Footer() {
  const [footerRef, isFooterVisible] = useScrollAnimation({ threshold: 0.1 })

  return (
    <footer ref={footerRef} className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className={`sm:col-span-2 transition-all duration-700 ${
            isFooterVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            <div className="mb-4">
              <Logo size="md" variant="light" />
            </div>
            <p className="text-primary-foreground/70 max-w-sm mb-4">
              HypeSkill connects job seekers, employers, and freelancers in Jhansi. 
              Simple process. Verified users. Real local opportunities.
            </p>
            <a
              href={getWhatsAppLink("support")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#6B9071] hover:text-[#AEC3B0] transition-colors group"
            >
              <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
              <span>Chat with us on WhatsApp</span>
            </a>
          </div>

          <div className={`transition-all duration-700 delay-100 ${
            isFooterVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: "#how-it-works", label: "How It Works" },
                { href: "#roles", label: "Get Started" },
                { href: "#why-hypeskill", label: "Why HypeSkill" },
                { href: "#pricing", label: "Pricing" },
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors hover:translate-x-1 inline-block duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={`transition-all duration-700 delay-200 ${
            isFooterVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              {[
                { href: "/privacy-policy", label: "Privacy Policy" },
                { href: "/terms-and-conditions", label: "Terms & Conditions" },
                { href: "/refund-policy", label: "Refund Policy" },
              ].map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href} 
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors hover:translate-x-1 inline-block duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`mt-12 pt-8 border-t border-primary-foreground/10 transition-all duration-700 delay-300 ${
          isFooterVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}>
          <p className="text-primary-foreground/50 text-xs text-center mb-4">
            Currently available in a limited location.
          </p>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/60 text-sm">
              © {new Date().getFullYear()} HypeSkill. All rights reserved.
            </p>
            <p className="text-primary-foreground/60 text-sm">
              Made with care for Jhansi
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
