import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Shop Owner, Mumbai",
    content: "I found reliable staff for my store within 2 days. The local matching feature saved me so much time compared to other platforms.",
    rating: 5,
    type: "Employer",
  },
  {
    name: "Priya Sharma",
    role: "Sales Executive",
    content: "After months of searching, HypeSkill connected me with a job near my home. The WhatsApp communication made everything so easy!",
    rating: 5,
    type: "Job Seeker",
  },
  {
    name: "Amit Patel",
    role: "Electrician, Ahmedabad",
    content: "As a freelancer, I now get regular local clients through HypeSkill. The one-time fee is totally worth it for the connections I get.",
    rating: 5,
    type: "Freelancer",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4 text-balance">
            What Our Users Say
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Real stories from job seekers, employers, and freelancers who found success with HypeSkill.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-border hover:border-primary/30 transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <div className="relative mb-4">
                  <Quote className="w-8 h-8 text-primary/10 absolute -top-2 -left-1" />
                  <p className="text-muted-foreground leading-relaxed pl-6">
                    {testimonial.content}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                  <div className="px-3 py-1 bg-primary/10 rounded-full text-xs font-medium text-primary">
                    {testimonial.type}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
