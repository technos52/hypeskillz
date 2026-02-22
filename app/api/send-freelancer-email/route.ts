import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
    try {
        const formData = await request.json()

        // Create transporter using Hostinger SMTP (Alternative configuration)
        const transporter = nodemailer.createTransport({
            host: 'smtp.hostinger.com',
            port: 465,
            secure: true, // true for 465, false for other ports
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
            tls: {
                rejectUnauthorized: false
            }
        })

        // Verify transporter configuration
        let activeTransporter = transporter;
        try {
            await transporter.verify()
            console.log('SMTP connection verified successfully')
        } catch (verifyError) {
            console.log('SMTP verification failed, trying alternative config...')
            // Fallback to port 587
            const fallbackTransporter = nodemailer.createTransport({
                host: 'smtp.hostinger.com',
                port: 587,
                secure: false,
                auth: {
                    user: process.env.EMAIL_USER,
                    pass: process.env.EMAIL_PASS,
                },
                tls: {
                    rejectUnauthorized: false
                }
            })
            await fallbackTransporter.verify()
            console.log('Fallback SMTP connection verified')
            activeTransporter = fallbackTransporter
        }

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
        await activeTransporter.sendMail({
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