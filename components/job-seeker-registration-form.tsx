"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { CheckCircle2, Briefcase } from "lucide-react"

const workCategories = [
  { id: "shop-helper", label: "Shop helper" },
  { id: "sales-counter", label: "Sales / Counter staff" },
  { id: "office-work", label: "Office work" },
  { id: "delivery-field", label: "Delivery / Field work" },
  { id: "hotel-restaurant", label: "Hotel / Restaurant" },
  { id: "any-suitable", label: "Any suitable work" },
]

export function JobSeekerRegistrationForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    cityArea: "",
    jobType: "",
    workCategories: [] as string[],
    workingHours: "",
    hasExperience: "",
    experienceDetails: "",
    skills: "",
    expectedSalary: "",
    startImmediately: "",
    confirmation: false,
  })

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      workCategories: checked 
        ? [...prev.workCategories, categoryId]
        : prev.workCategories.filter(id => id !== categoryId)
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.confirmation && formData.fullName && formData.mobile && formData.cityArea) {
      setIsSubmitting(true)
      try {
        // Send email with form data
        const response = await fetch('/api/send-registration-email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        })

        if (response.ok) {
          setIsSubmitted(true)
        } else {
          console.error('Failed to send registration email')
          // Still show success to user, but log the error
          setIsSubmitted(true)
        }
      } catch (error) {
        console.error('Error sending registration email:', error)
        // Still show success to user, but log the error
        setIsSubmitted(true)
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  if (isSubmitted) {
    return (
      <Card className="max-w-2xl mx-auto border-primary/20">
        <CardContent className="pt-10 pb-10 sm:pt-12 sm:pb-12 text-center px-4 sm:px-6">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-5 sm:mb-6">
            <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-3 sm:mb-4">
            Registration Successful!
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground mb-5 sm:mb-6 max-w-md mx-auto">
            Thank you for registering with HypeSkill. Our team will review your profile and connect you with suitable job opportunities in your area.
          </p>
          <div className="bg-muted/50 rounded-lg p-4 mb-5 sm:mb-6 max-w-sm mx-auto">
            <p className="text-sm text-muted-foreground mb-3">What happens next?</p>
            <ul className="text-sm text-left space-y-2">
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5">1</span>
                <span>Our team will verify your details</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5">2</span>
                <span>You will receive job matches via WhatsApp</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5">3</span>
                <span>Connect directly with employers</span>
              </li>
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={() => window.location.href = "/"} className="w-full sm:w-auto">
              Back to Home
            </Button>
            <Button variant="outline" className="bg-transparent w-full sm:w-auto">
              Contact Support
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-2xl mx-auto border-primary/20">
      <CardHeader className="text-center pb-2 px-4 sm:px-6">
        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
          <Briefcase className="w-6 h-6 sm:w-7 sm:h-7 text-primary-foreground" />
        </div>
        <CardTitle className="text-xl sm:text-2xl md:text-3xl">Job Seeker Registration</CardTitle>
        <CardDescription className="text-sm sm:text-base">
          Fill this form to find local jobs in your area. Our team will connect you with suitable employers.
        </CardDescription>
      </CardHeader>
      <CardContent className="px-4 sm:px-6">
        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          {/* Section 1: Basic Details */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold text-foreground border-b border-border pb-2">
              Basic Details
            </h3>
            
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name <span className="text-destructive">*</span></Label>
                <Input
                  id="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number <span className="text-destructive">*</span></Label>
                <Input
                  id="mobile"
                  type="tel"
                  placeholder="Enter your mobile number"
                  value={formData.mobile}
                  onChange={(e) => setFormData(prev => ({ ...prev, mobile: e.target.value }))}
                  required
                />
                <p className="text-xs text-muted-foreground">We will contact you on this number.</p>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email Address (Optional)</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="cityArea">City / Area <span className="text-destructive">*</span></Label>
                <Input
                  id="cityArea"
                  placeholder="Example: Jhansi, Sipri, Civil Lines"
                  value={formData.cityArea}
                  onChange={(e) => setFormData(prev => ({ ...prev, cityArea: e.target.value }))}
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 2: Job Preference */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold text-foreground border-b border-border pb-2">
              Job Preference
            </h3>
            
            <div className="space-y-5">
              <div className="space-y-3">
                <Label>What type of job are you looking for? <span className="text-destructive">*</span></Label>
                <RadioGroup
                  value={formData.jobType}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, jobType: value }))}
                  className="flex flex-col sm:flex-row gap-3 sm:gap-6"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="full-time" id="full-time" />
                    <Label htmlFor="full-time" className="font-normal cursor-pointer">Full-time</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="part-time" id="part-time" />
                    <Label htmlFor="part-time" className="font-normal cursor-pointer">Part-time</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="both" id="both" />
                    <Label htmlFor="both" className="font-normal cursor-pointer">Both</Label>
                  </div>
                </RadioGroup>
              </div>
              
              <div className="space-y-3">
                <Label>Preferred work category</Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {workCategories.map((category) => (
                    <div key={category.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={category.id}
                        checked={formData.workCategories.includes(category.id)}
                        onCheckedChange={(checked) => handleCategoryChange(category.id, checked as boolean)}
                      />
                      <Label htmlFor={category.id} className="text-sm font-normal cursor-pointer">
                        {category.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="space-y-3">
                <Label>Preferred working hours</Label>
                <RadioGroup
                  value={formData.workingHours}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, workingHours: value }))}
                  className="grid grid-cols-2 sm:flex sm:flex-row gap-3 sm:gap-6"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="morning" id="morning" />
                    <Label htmlFor="morning" className="font-normal cursor-pointer">Morning</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="evening" id="evening" />
                    <Label htmlFor="evening" className="font-normal cursor-pointer">Evening</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="night" id="night" />
                    <Label htmlFor="night" className="font-normal cursor-pointer">Night</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="flexible" id="flexible" />
                    <Label htmlFor="flexible" className="font-normal cursor-pointer">Flexible</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>

          {/* Section 3: Skills & Experience */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold text-foreground border-b border-border pb-2">
              Skills & Experience
            </h3>
            
            <div className="grid gap-4">
              <div className="space-y-3">
                <Label>Do you have any previous work experience?</Label>
                <RadioGroup
                  value={formData.hasExperience}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, hasExperience: value }))}
                  className="flex gap-6"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="exp-yes" />
                    <Label htmlFor="exp-yes" className="font-normal cursor-pointer">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="exp-no" />
                    <Label htmlFor="exp-no" className="font-normal cursor-pointer">No</Label>
                  </div>
                </RadioGroup>
              </div>
              
              {formData.hasExperience === "yes" && (
                <div className="space-y-2">
                  <Label htmlFor="experienceDetails">If yes, briefly mention your experience</Label>
                  <Textarea
                    id="experienceDetails"
                    placeholder="Example: Worked in a saree shop for 1 year"
                    value={formData.experienceDetails}
                    onChange={(e) => setFormData(prev => ({ ...prev, experienceDetails: e.target.value }))}
                    rows={3}
                  />
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="skills">Your skills (if any)</Label>
                <Input
                  id="skills"
                  placeholder="Example: Sales, customer handling, computer basics"
                  value={formData.skills}
                  onChange={(e) => setFormData(prev => ({ ...prev, skills: e.target.value }))}
                />
              </div>
            </div>
          </div>

          {/* Section 4: Additional Details */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold text-foreground border-b border-border pb-2">
              Additional Details
            </h3>
            
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="expectedSalary">Expected salary (optional)</Label>
                <Input
                  id="expectedSalary"
                  placeholder="Example: ₹8,000 per month / ₹300 per day"
                  value={formData.expectedSalary}
                  onChange={(e) => setFormData(prev => ({ ...prev, expectedSalary: e.target.value }))}
                />
              </div>
              
              <div className="space-y-3">
                <Label>Are you willing to start immediately?</Label>
                <RadioGroup
                  value={formData.startImmediately}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, startImmediately: value }))}
                  className="flex gap-6"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="start-yes" />
                    <Label htmlFor="start-yes" className="font-normal cursor-pointer">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="start-no" />
                    <Label htmlFor="start-no" className="font-normal cursor-pointer">No</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>

          {/* Section 5: Confirmation */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold text-foreground border-b border-border pb-2">
              Confirmation
            </h3>
            
            <div className="flex items-start space-x-3 bg-muted/50 p-4 rounded-lg">
              <Checkbox
                id="confirmation"
                checked={formData.confirmation}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, confirmation: checked as boolean }))}
                required
                className="mt-0.5"
              />
              <Label htmlFor="confirmation" className="text-sm font-normal cursor-pointer leading-relaxed">
                I confirm that the information provided is correct. <span className="text-destructive">*</span>
              </Label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2 sm:pt-4">
            <Button 
              type="submit" 
              size="lg" 
              className="w-full"
              disabled={!formData.confirmation || !formData.fullName || !formData.mobile || !formData.cityArea || isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Registration'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
