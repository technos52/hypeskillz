"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Shield, Lock, HeadphonesIcon } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const includedFeatures = [
  "Verify genuine users",
  "Reduce spam and fake applications",
  "Provide better local matching",
  "Dedicated WhatsApp support",
]

export function PricingSection() {
  const [headingRef, isHeadingVisible] = useScrollAnimation()
  const [cardRef, isCardVisible] = useScrollAnimation({ threshold: 0.2 })
  const [featuresRef, isFeaturesVisible] = useScrollAnimation({ threshold: 0.3 })

  return (
    <section id="pricing" className="py-12 sm:py-16 lg:py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div 
          ref={headingRef}
          className={`text-center mb-8 sm:mb-12 transition-all duration-700 ${
            isHeadingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4 text-balance">
            Simple, Transparent Pricing
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            One-time registration fee. No hidden charges. No commission on your salary.
          </p>
        </div>

        <div 
          ref={cardRef}
          className={`max-w-lg mx-auto transition-all duration-700 ${
            isCardVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <Card className="border-2 border-primary relative overflow-hidden hover:shadow-2xl transition-shadow duration-500">
            <div className={`absolute top-0 right-0 bg-[#6B9071] text-white px-4 py-1 text-sm font-medium rounded-bl-xl transition-all duration-500 ${
              isCardVisible ? "translate-x-0 translate-y-0" : "translate-x-full -translate-y-full"
            }`} style={{ transitionDelay: "300ms" }}>
              One-Time Fee
            </div>
            <CardHeader className="text-center pt-10">
              <CardTitle className="text-2xl">Registration Fee</CardTitle>
              <CardDescription>Get full access to HypeSkill</CardDescription>
              <div className={`mt-4 transition-all duration-700 ${
                isCardVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
              }`} style={{ transitionDelay: "200ms" }}>
                <span className="text-5xl font-bold text-foreground">₹150</span>
                <span className="text-muted-foreground ml-2">one-time</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground mb-6">
                This fee helps us maintain quality and ensure genuine connections:
              </p>
              <ul className="space-y-3">
                {includedFeatures.map((feature, index) => (
                  <li 
                    key={feature} 
                    className={`flex items-center gap-3 transition-all duration-500 ${
                      isCardVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                    }`}
                    style={{ transitionDelay: `${300 + index * 100}ms` }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#6B9071] flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">No commission</span>
                  <span>•</span>
                  <span className="font-semibold text-foreground">No salary cuts</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button size="lg" className="w-full bg-[#6B9071] hover:bg-[#6B9071]/90 text-white font-semibold hover:scale-[1.02] transition-transform duration-200">
                Proceed to Registration
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div 
          ref={featuresRef}
          className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto"
        >
          {[
            { icon: Shield, text: "Secure Payment via Razorpay" },
            { icon: Lock, text: "Your Information Stays Private" },
            { icon: HeadphonesIcon, text: "Dedicated WhatsApp Support" },
          ].map((item, index) => (
            <div 
              key={item.text}
              className={`flex items-center gap-3 justify-center sm:justify-start transition-all duration-500 ${
                isFeaturesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 hover:scale-110 transition-transform duration-200">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
