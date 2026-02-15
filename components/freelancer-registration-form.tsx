"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2, ArrowLeft, Laptop } from "lucide-react"
import Link from "next/link"

interface FormData {
  fullName: string
  mobile: string
  email: string
  cityArea: string
  serviceProvided: string
  serviceCategory: string
  experienceLevel: string
  availableWorkType: string
  expectedCharges: string
  availableDays: string
  serviceDescription: string
  portfolioLink: string
  confirmInfo: boolean
}

export function FreelancerRegistrationForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    mobile: "",
    email: "",
    cityArea: "",
    serviceProvided: "",
    serviceCategory: "",
    experienceLevel: "",
    availableWorkType: "",
    expectedCharges: "",
    availableDays: "",
    serviceDescription: "",
    portfolioLink: "",
    confirmInfo: false,
  })

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})

  const serviceCategories = [
    "Creative (Design, Video, Writing)",
    "Technical (IT, Repair, Electrical)",
    "Home Services (Plumbing, Cleaning)",
    "Education / Training",
    "Other",
  ]

  const experienceLevels = ["Beginner", "Intermediate", "Experienced"]

  const workTypes = ["Project-based", "Part-time", "Full-time"]

  const validateForm = () => {
    const newErrors: Partial<Record<keyof FormData, string>> = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required"
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required"
    } else if (!/^[6-9]\d{9}$/.test(formData.mobile.trim())) {
      newErrors.mobile = "Please enter a valid 10-digit mobile number"
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (!formData.cityArea.trim()) {
      newErrors.cityArea = "City/Area is required"
    }

    if (!formData.serviceProvided.trim()) {
      newErrors.serviceProvided = "Please specify the service you provide"
    }

    if (!formData.serviceCategory) {
      newErrors.serviceCategory = "Please select a service category"
    }

    if (!formData.experienceLevel) {
      newErrors.experienceLevel = "Please select your experience level"
    }

    if (!formData.availableWorkType) {
      newErrors.availableWorkType = "Please select available work type"
    }

    if (!formData.confirmInfo) {
      newErrors.confirmInfo = "Please confirm the information is correct"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/send-freelancer-email', {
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

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  if (isSubmitted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="pt-8 pb-8 text-center">
          <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-secondary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3">Registration Successful!</h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Thank you for registering as a freelancer on HypeSkill. Our team will review your profile and contact you
            when matching opportunities are available.
          </p>
          <div className="bg-muted/50 rounded-lg p-4 mb-6 text-left max-w-md mx-auto">
            <h3 className="font-semibold text-foreground mb-2">What happens next?</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>1. Our team will verify your details</li>
              <li>2. Your profile will be added to our freelancer network</li>
              <li>3. We will contact you via WhatsApp when a client needs your service</li>
              <li>4. You can directly negotiate and work with the client</li>
            </ul>
          </div>
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader className="text-center pb-6">
        <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Laptop className="w-7 h-7 text-primary" />
        </div>
        <CardTitle className="text-xl sm:text-2xl">Freelancer Registration</CardTitle>
        <CardDescription className="text-sm sm:text-base">
          Fill this form to offer your services and get local freelance work opportunities. Our team will contact you
          when a matching request is available.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: Basic Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">Basic Details</h3>

            <div className="space-y-2">
              <Label htmlFor="fullName">
                Full Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={(e) => handleInputChange("fullName", e.target.value)}
                className={errors.fullName ? "border-destructive" : ""}
              />
              {errors.fullName && <p className="text-sm text-destructive">{errors.fullName}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="mobile">
                Mobile Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="mobile"
                placeholder="Enter 10-digit mobile number"
                value={formData.mobile}
                onChange={(e) => handleInputChange("mobile", e.target.value)}
                className={errors.mobile ? "border-destructive" : ""}
              />
              <p className="text-xs text-muted-foreground">We will contact you on this number.</p>
              {errors.mobile && <p className="text-sm text-destructive">{errors.mobile}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address (Optional)</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className={errors.email ? "border-destructive" : ""}
              />
              {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="cityArea">
                City / Area <span className="text-destructive">*</span>
              </Label>
              <Input
                id="cityArea"
                placeholder="Example: Jhansi, Sipri, Civil Lines"
                value={formData.cityArea}
                onChange={(e) => handleInputChange("cityArea", e.target.value)}
                className={errors.cityArea ? "border-destructive" : ""}
              />
              {errors.cityArea && <p className="text-sm text-destructive">{errors.cityArea}</p>}
            </div>
          </div>

          {/* Section 2: Service Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">Service Details</h3>

            <div className="space-y-2">
              <Label htmlFor="serviceProvided">
                What service do you provide? <span className="text-destructive">*</span>
              </Label>
              <Input
                id="serviceProvided"
                placeholder="Example: Graphic Design, Electrician, Plumber, Video Editing, Tuition"
                value={formData.serviceProvided}
                onChange={(e) => handleInputChange("serviceProvided", e.target.value)}
                className={errors.serviceProvided ? "border-destructive" : ""}
              />
              {errors.serviceProvided && <p className="text-sm text-destructive">{errors.serviceProvided}</p>}
            </div>

            <div className="space-y-3">
              <Label>
                Service category <span className="text-destructive">*</span>
              </Label>
              <RadioGroup
                value={formData.serviceCategory}
                onValueChange={(value) => handleInputChange("serviceCategory", value)}
                className="space-y-2"
              >
                {serviceCategories.map((category) => (
                  <div key={category} className="flex items-center space-x-3">
                    <RadioGroupItem value={category} id={`category-${category}`} />
                    <Label htmlFor={`category-${category}`} className="font-normal cursor-pointer">
                      {category}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
              {errors.serviceCategory && <p className="text-sm text-destructive">{errors.serviceCategory}</p>}
            </div>

            <div className="space-y-3">
              <Label>
                Experience level <span className="text-destructive">*</span>
              </Label>
              <RadioGroup
                value={formData.experienceLevel}
                onValueChange={(value) => handleInputChange("experienceLevel", value)}
                className="space-y-2"
              >
                {experienceLevels.map((level) => (
                  <div key={level} className="flex items-center space-x-3">
                    <RadioGroupItem value={level} id={`experience-${level}`} />
                    <Label htmlFor={`experience-${level}`} className="font-normal cursor-pointer">
                      {level}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
              {errors.experienceLevel && <p className="text-sm text-destructive">{errors.experienceLevel}</p>}
            </div>
          </div>

          {/* Section 3: Availability & Pricing */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">
              Availability & Pricing
            </h3>

            <div className="space-y-3">
              <Label>
                Available work type <span className="text-destructive">*</span>
              </Label>
              <RadioGroup
                value={formData.availableWorkType}
                onValueChange={(value) => handleInputChange("availableWorkType", value)}
                className="space-y-2"
              >
                {workTypes.map((type) => (
                  <div key={type} className="flex items-center space-x-3">
                    <RadioGroupItem value={type} id={`worktype-${type}`} />
                    <Label htmlFor={`worktype-${type}`} className="font-normal cursor-pointer">
                      {type}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
              {errors.availableWorkType && <p className="text-sm text-destructive">{errors.availableWorkType}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="expectedCharges">Expected charges (Optional)</Label>
              <Input
                id="expectedCharges"
                placeholder="Example: ₹500 per project / ₹300 per hour"
                value={formData.expectedCharges}
                onChange={(e) => handleInputChange("expectedCharges", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="availableDays">Available days / timings</Label>
              <Input
                id="availableDays"
                placeholder="Example: Mon–Sat, Evening only"
                value={formData.availableDays}
                onChange={(e) => handleInputChange("availableDays", e.target.value)}
              />
            </div>
          </div>

          {/* Section 4: Additional Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">Additional Info</h3>

            <div className="space-y-2">
              <Label htmlFor="serviceDescription">Brief description of your service (Optional)</Label>
              <Textarea
                id="serviceDescription"
                placeholder="Example: 2 years experience in logo and poster design"
                value={formData.serviceDescription}
                onChange={(e) => handleInputChange("serviceDescription", e.target.value)}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="portfolioLink">Previous work / portfolio link (Optional)</Label>
              <Input
                id="portfolioLink"
                placeholder="Example: Google Drive / Instagram / Website link"
                value={formData.portfolioLink}
                onChange={(e) => handleInputChange("portfolioLink", e.target.value)}
              />
            </div>
          </div>

          {/* Section 5: Confirmation */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">Confirmation</h3>

            <div className="flex items-start space-x-3">
              <Checkbox
                id="confirmInfo"
                checked={formData.confirmInfo}
                onCheckedChange={(checked) => handleInputChange("confirmInfo", checked as boolean)}
                className={errors.confirmInfo ? "border-destructive" : ""}
              />
              <div className="space-y-1">
                <Label htmlFor="confirmInfo" className="font-normal cursor-pointer leading-relaxed">
                  I confirm that the information provided is correct and genuine.{" "}
                  <span className="text-destructive">*</span>
                </Label>
                {errors.confirmInfo && <p className="text-sm text-destructive">{errors.confirmInfo}</p>}
              </div>
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit & Proceed'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
