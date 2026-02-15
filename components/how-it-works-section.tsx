"use client"

import { ClipboardList, CreditCard, MessageCircle } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const steps = [
  {
    number: "01",
    title: "Select Your Role",
    description: "Choose your role and fill a short registration form with your details and preferences.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Complete Registration",
    description: "Pay a one-time registration fee to activate your request and verify your profile.",
    icon: CreditCard,
  },
  {
    number: "03",
    title: "Get Connected",
    description: "Get connected via WhatsApp for matching and updates. Start your local journey!",
    icon: MessageCircle,
  },
]

export function HowItWorksSection() {
  const [headingRef, isHeadingVisible] = useScrollAnimation()
  const [stepsRef, isStepsVisible] = useScrollAnimation({ threshold: 0.2 })

  return (
    <section id="how-it-works" className="py-12 sm:py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div 
          ref={headingRef}
          className={`text-center mb-8 sm:mb-12 transition-all duration-700 ${
            isHeadingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4 text-balance">
            How It Works
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Get started in 3 simple steps. Our streamlined process gets you connected quickly.
          </p>
        </div>

        <div className="relative">
          <div className={`hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2 transition-all duration-1000 ${
            isStepsVisible ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
          }`}></div>
          
          <div 
            ref={stepsRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative"
          >
            {steps.map((step, index) => (
              <div 
                key={step.number} 
                className={`relative transition-all duration-700 ${
                  isStepsVisible 
                    ? "opacity-100 translate-y-0" 
                    : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="bg-background p-8 rounded-2xl border border-border hover:border-primary/50 transition-all duration-300 text-center group hover:shadow-lg hover:-translate-y-1">
                  <div className="w-20 h-20 mx-auto bg-[#0F2A1D] rounded-2xl flex items-center justify-center mb-6 relative group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="w-10 h-10 text-[#E3EED4]" />
                    <div className={`absolute -top-2 -right-2 w-8 h-8 bg-[#6B9071] rounded-full flex items-center justify-center text-sm font-bold text-white transition-all duration-500 ${
                      isStepsVisible ? "scale-100 rotate-0" : "scale-0 rotate-180"
                    }`} style={{ transitionDelay: `${index * 200 + 300}ms` }}>
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
