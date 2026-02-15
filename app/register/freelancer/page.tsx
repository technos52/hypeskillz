import { FreelancerRegistrationForm } from "@/components/freelancer-registration-form"
import { Logo } from "@/components/logo"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Freelancer Registration - HypeSkill",
  description: "Register as a freelancer on HypeSkill to offer your services and get local freelance work opportunities.",
}

export default function FreelancerRegistrationPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild className="gap-2">
            <Link href="/#roles">
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back</span>
            </Link>
          </Button>
          <Logo size="sm" asLink={false} />
        </div>
      </header>

      <main className="flex-1 py-8 sm:py-12">
        <div className="container mx-auto px-4">
          <FreelancerRegistrationForm />
        </div>
      </main>

      <Footer />
    </div>
  )
}
