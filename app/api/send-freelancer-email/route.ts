import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
    try {
        const formData = await request.json()

        // Create transporter using Gmail SMTP
        const transporter = nodemailer.createTransporter({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS?.replace(/\s/g, ''), // Remove any spaces from app password
            },
        })

        // Create email content
        const emailContent = `
      <h2>New Freelancer Registration</h2>
      
      <h3>Basic Details:</h3>
      <ul>
        <li><strong>Full Name:</strong> ${formData.fullName}</li>
        <li><strong>Mobile Number:</strong> ${formData.mobile}</li>
        <li><strong>Email:</strong> ${formData.email || 'Not provided'}</li>
        <li><strong>City/Area:</strong> ${formData.cityArea}</li>
      </ul>

      <h3>Service Details:</h3>
      <ul>
        <li><strong>Service Provided:</strong> ${formData.serviceProvided}</li>
        <li><strong>Service Category:</strong> ${formData.serviceCategory}</li>
        <li><strong>Experience Level:</strong> ${formData.experienceLevel}</li>
      </ul>

      <h3>Availability & Pricing:</h3>
      <ul>
        <li><strong>Available Work Type:</strong> ${formData.availableWorkType}</li>
        <li><strong>Expected Charges:</strong> ${formData.expectedCharges || 'Not specified'}</li>
        <li><strong>Available Days/Timings:</strong> ${formData.availableDays || 'Not specified'}</li>
      </ul>

      <h3>Additional Information:</h3>
      <ul>
        <li><strong>Service Description:</strong> ${formData.serviceDescription || 'Not provided'}</li>
        <li><strong>Portfolio Link:</strong> ${formData.portfolioLink || 'Not provided'}</li>
      </ul>

      <hr>
      <p><em>This email was sent automatically from the HypeSkill Freelancer Registration form.</em></p>
    `

        // Send email
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: 'Support@Hypeskill.in',
            subject: `New Freelancer Registration - ${formData.fullName}`,
            html: emailContent,
        })

        return NextResponse.json({ success: true, message: 'Email sent successfully' })
    } catch (error) {
        console.error('Error sending email:', error)
        return NextResponse.json(
            { success: false, message: 'Failed to send email', error: error instanceof Error ? error.message : 'Unknown error' },
            { status: 500 }
        )
    }
}