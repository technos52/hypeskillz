import { EmployerRegistrationForm } from "@/components/employer-registration-form"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Employer Registration - HypeSkill",
  description: "Register as an employer to hire local staff for your shop or business.",
}

export default function EmployerRegistrationPage() {
  return (
    <div className="min-h-screen bg-background">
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

      <main className="container mx-auto px-4 py-8 sm:py-12">
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Employer Registration
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Fill this form to hire local staff for your shop or business. Our team will connect you with suitable candidates.
          </p>
        </div>

        <EmployerRegistrationForm />
      </main>

      <footer className="border-t border-border py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} HypeSkill. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
