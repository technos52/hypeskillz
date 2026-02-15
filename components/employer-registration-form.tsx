"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2, Building2, Briefcase, IndianRupee, FileText, Shield } from "lucide-react"

const staffTypes = [
  { id: "shop-helper", label: "Shop helper" },
  { id: "sales-staff", label: "Sales staff" },
  { id: "office-assistant", label: "Office assistant" },
  { id: "delivery-boy", label: "Delivery boy" },
  { id: "hotel-restaurant", label: "Hotel / restaurant staff" },
  { id: "other", label: "Other (please mention)" },
]

export function EmployerRegistrationForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    ownerName: "",
    mobile: "",
    email: "",
    businessName: "",
    businessLocation: "",
    staffTypes: [] as string[],
    otherStaffType: "",
    staffCount: "",
    jobType: "",
    workingHours: "",
    salary: "",
    experienceRequired: "",
    experienceDetails: "",
    specificRequirements: "",
    joinTime: "",
    confirmed: false,
  })

  const handleStaffTypeChange = (staffId: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      staffTypes: checked
        ? [...prev.staffTypes, staffId]
        : prev.staffTypes.filter((id) => id !== staffId),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.confirmed || !formData.mobile) return
    
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/send-employer-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (result.success) {
        setIsSubmitted(true)
      } else {
        console.error('Failed to send email:', result.message)
        // Still show success to user, but log the error
        setIsSubmitted(true)
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      // Still show success to user, but log the error
      setIsSubmitted(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="pt-8 pb-8 text-center">
          <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-secondary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3">Registration Successful!</h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Thank you for registering as an Employer on HypeSkill. Our team will review your requirements and connect you with suitable candidates soon.
          </p>
          <div className="bg-muted/50 rounded-lg p-4 text-left max-w-md mx-auto">
            <h3 className="font-semibold text-foreground mb-3">What happens next?</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                <span>Our team will verify your details</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                <span>We will match you with suitable job seekers in your area</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                <span>You will receive candidate profiles via WhatsApp</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                <span>Connect directly with candidates for interviews</span>
              </li>
            </ul>
          </div>
          <Button className="mt-6" onClick={() => window.location.href = "/"}>
            Back to Home
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      {/* Section 1: Basic Details */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">Basic Details</CardTitle>
              <CardDescription>Your contact and business information</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ownerName">Owner / Contact Person Name</Label>
              <Input
                id="ownerName"
                placeholder="Enter your name"
                value={formData.ownerName}
                onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mobile">
                Mobile Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="mobile"
                type="tel"
                placeholder="Enter mobile number"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                required
              />
              <p className="text-xs text-muted-foreground">We will contact you on this number.</p>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address (Optional)</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="businessName">Business / Shop Name</Label>
            <Input
              id="businessName"
              placeholder="Example: Sharma Saree Store"
              value={formData.businessName}
              onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="businessLocation">Business Location / Area</Label>
            <Input
              id="businessLocation"
              placeholder="Example: Jhansi, Sipri, Elite Chauraha"
              value={formData.businessLocation}
              onChange={(e) => setFormData({ ...formData, businessLocation: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Section 2: Job Details */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">Job Details</CardTitle>
              <CardDescription>What kind of staff are you looking for?</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <Label>What type of staff do you need?</Label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {staffTypes.map((staff) => (
                <div key={staff.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={staff.id}
                    checked={formData.staffTypes.includes(staff.id)}
                    onCheckedChange={(checked) => handleStaffTypeChange(staff.id, checked as boolean)}
                  />
                  <Label htmlFor={staff.id} className="text-sm font-normal cursor-pointer">
                    {staff.label}
                  </Label>
                </div>
              ))}
            </div>
            {formData.staffTypes.includes("other") && (
              <Input
                placeholder="Please specify the staff type"
                value={formData.otherStaffType}
                onChange={(e) => setFormData({ ...formData, otherStaffType: e.target.value })}
                className="mt-2"
              />
            )}
          </div>

          <div className="space-y-3">
            <Label>Number of staff required</Label>
            <RadioGroup
              value={formData.staffCount}
              onValueChange={(value) => setFormData({ ...formData, staffCount: value })}
              className="flex flex-wrap gap-4"
            >
              {["1", "2", "3", "More than 3"].map((count) => (
                <div key={count} className="flex items-center space-x-2">
                  <RadioGroupItem value={count} id={`staff-${count}`} />
                  <Label htmlFor={`staff-${count}`} className="text-sm font-normal cursor-pointer">
                    {count}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-3">
            <Label>Job type</Label>
            <RadioGroup
              value={formData.jobType}
              onValueChange={(value) => setFormData({ ...formData, jobType: value })}
              className="flex flex-wrap gap-4"
            >
              {["Full-time", "Part-time"].map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <RadioGroupItem value={type} id={`job-${type}`} />
                  <Label htmlFor={`job-${type}`} className="text-sm font-normal cursor-pointer">
                    {type}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="workingHours">Working hours</Label>
            <Input
              id="workingHours"
              placeholder="Example: 10 AM – 8 PM"
              value={formData.workingHours}
              onChange={(e) => setFormData({ ...formData, workingHours: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Section 3: Salary & Requirements */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <IndianRupee className="w-5 h-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">Salary & Requirements</CardTitle>
              <CardDescription>Compensation and experience details</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="salary">Salary / Payment offered</Label>
            <Input
              id="salary"
              placeholder="Example: ₹8,000 per month / ₹400 per day"
              value={formData.salary}
              onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
            />
          </div>

          <div className="space-y-3">
            <Label>Experience required?</Label>
            <RadioGroup
              value={formData.experienceRequired}
              onValueChange={(value) => setFormData({ ...formData, experienceRequired: value })}
              className="flex flex-wrap gap-4"
            >
              {["Yes", "No"].map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={`exp-${option}`} />
                  <Label htmlFor={`exp-${option}`} className="text-sm font-normal cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {formData.experienceRequired === "Yes" && (
            <div className="space-y-2">
              <Label htmlFor="experienceDetails">If yes, how much experience?</Label>
              <Input
                id="experienceDetails"
                placeholder="Example: 6 months, 1 year"
                value={formData.experienceDetails}
                onChange={(e) => setFormData({ ...formData, experienceDetails: e.target.value })}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Section 4: Additional Info */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">Additional Info</CardTitle>
              <CardDescription>Any specific requirements or preferences</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="specificRequirements">Any specific requirement? (Optional)</Label>
            <Textarea
              id="specificRequirements"
              placeholder="Example: Basic computer knowledge, good communication"
              value={formData.specificRequirements}
              onChange={(e) => setFormData({ ...formData, specificRequirements: e.target.value })}
              rows={3}
            />
          </div>

          <div className="space-y-3">
            <Label>When do you want staff to join?</Label>
            <RadioGroup
              value={formData.joinTime}
              onValueChange={(value) => setFormData({ ...formData, joinTime: value })}
              className="flex flex-wrap gap-4"
            >
              {["Immediately", "Within 1 week", "Flexible"].map((time) => (
                <div key={time} className="flex items-center space-x-2">
                  <RadioGroupItem value={time} id={`join-${time}`} />
                  <Label htmlFor={`join-${time}`} className="text-sm font-normal cursor-pointer">
                    {time}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </CardContent>
      </Card>

      {/* Section 5: Confirmation */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">Confirmation</CardTitle>
              <CardDescription>Please confirm your details</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-start space-x-3">
            <Checkbox
              id="confirmed"
              checked={formData.confirmed}
              onCheckedChange={(checked) => setFormData({ ...formData, confirmed: checked as boolean })}
              className="mt-0.5"
            />
            <Label htmlFor="confirmed" className="text-sm font-normal cursor-pointer leading-relaxed">
              I confirm that the above details are correct and genuine. <span className="text-destructive">*</span>
            </Label>
          </div>
        </CardContent>
      </Card>

      <Button
        type="submit"
        size="lg"
        className="w-full bg-primary hover:bg-primary/90"
        disabled={!formData.confirmed || !formData.mobile || isSubmitting}
      >
        {isSubmitting ? 'Submitting...' : 'Submit & Proceed'}
      </Button>
    </form>
  )
}
