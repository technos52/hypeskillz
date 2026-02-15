"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const faqs = [
  {
    question: "What is HypeSkill?",
    answer: "HypeSkill is a geo-based job and hiring platform exclusively serving Jhansi. We connect job seekers, employers, and freelancers within Jhansi, helping locals find local opportunities quickly and efficiently.",
  },
  {
    question: "Why is there a registration fee?",
    answer: "The one-time fee of Rs.150 helps us maintain quality by verifying genuine users, reducing spam and fake applications, and providing dedicated WhatsApp support. There are no hidden charges or commission on your salary.",
  },
  {
    question: "How does the matching process work?",
    answer: "After you register and complete payment, our team reviews your profile. We then match you with relevant opportunities or candidates within Jhansi based on your skills and preferences. All communication happens via WhatsApp for convenience.",
  },
  {
    question: "Is my information safe?",
    answer: "Yes, we take privacy seriously. Your personal information is kept confidential and is only shared with relevant matches in Jhansi. We use secure payment processing through Razorpay.",
  },
  {
    question: "Is HypeSkill available only in Jhansi?",
    answer: "Yes, currently HypeSkill is exclusively available in Jhansi. We are focused on building a strong local community here before expanding to other cities in the future.",
  },
  {
    question: "Can I register as both a job seeker and freelancer?",
    answer: "Yes, you can register for multiple roles if needed. Each registration requires a separate fee as they involve different matching processes.",
  },
]

export function FAQSection() {
  const [headingRef, isHeadingVisible] = useScrollAnimation()
  const [accordionRef, isAccordionVisible] = useScrollAnimation({ threshold: 0.1 })

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div 
          ref={headingRef}
          className={`text-center mb-8 sm:mb-12 transition-all duration-700 ${
            isHeadingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4 text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Have questions? We have answers. If you cannot find what you are looking for, contact us on WhatsApp.
          </p>
        </div>

        <div 
          ref={accordionRef}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className={`bg-background border border-border rounded-xl px-6 data-[state=open]:border-[#6B9071] transition-all duration-500 hover:shadow-md ${
                  isAccordionVisible 
                    ? "opacity-100 translate-y-0" 
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-4 hover:text-[#6B9071] transition-colors duration-200">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
