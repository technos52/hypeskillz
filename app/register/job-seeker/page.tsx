import { JobSeekerRegistrationForm } from "@/components/job-seeker-registration-form"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Job Seeker Registration - HypeSkill",
  description: "Register as a job seeker on HypeSkill and find local job opportunities in your area.",
}

export default function JobSeekerRegistrationPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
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

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 sm:py-12">
        <JobSeekerRegistrationForm />
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Need help? Contact us on WhatsApp</p>
          <p className="mt-2">&copy; 2026 HypeSkill. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
