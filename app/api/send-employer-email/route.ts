import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
    try {
        console.log('Processing employer registration email...')
        const formData = await request.json()
        console.log('Form data received:', { 
            ownerName: formData.ownerName, 
            businessName: formData.businessName,
            email: formData.email 
        })

        // Create transporter using Hostinger SMTP
        const transporter = nodemailer.createTransport({
            host: 'smtp.hostinger.com',
            port: 587,
            secure: false, // true for 465, false for other ports
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
            tls: {
                rejectUnauthorized: false,
                ciphers: 'SSLv3'
            },
            connectionTimeout: 60000, // 60 seconds
            greetingTimeout: 30000, // 30 seconds
            socketTimeout: 60000, // 60 seconds
        })

        // Verify transporter configuration
        console.log('Verifying SMTP connection...')
        await transporter.verify()
        console.log('SMTP connection verified successfully')

        // Format staff types
        const staffTypesText = formData.staffTypes.length > 0
            ? formData.staffTypes.map((type: string) => type.replace('-', ' ')).join(', ')
            : 'Not specified'

        // Create email content
        const emailContent = `
      <h2>New Employer Registration</h2>
      
      <h3>Basic Details:</h3>
      <ul>
        <li><strong>Owner/Contact Person:</strong> ${formData.ownerName}</li>
        <li><strong>Mobile Number:</strong> ${formData.mobile}</li>
        <li><strong>Email:</strong> ${formData.email || 'Not provided'}</li>
        <li><strong>Business Name:</strong> ${formData.businessName}</li>
        <li><strong>Business Location:</strong> ${formData.businessLocation}</li>
      </ul>

      <h3>Job Requirements:</h3>
      <ul>
        <li><strong>Staff Types Needed:</strong> ${staffTypesText}</li>
        ${formData.otherStaffType ? `<li><strong>Other Staff Type:</strong> ${formData.otherStaffType}</li>` : ''}
        <li><strong>Number of Staff:</strong> ${formData.staffCount || 'Not specified'}</li>
        <li><strong>Job Type:</strong> ${formData.jobType || 'Not specified'}</li>
        <li><strong>Working Hours:</strong> ${formData.workingHours || 'Not specified'}</li>
      </ul>

      <h3>Compensation & Requirements:</h3>
      <ul>
        <li><strong>Salary Offered:</strong> ${formData.salary || 'Not specified'}</li>
        <li><strong>Experience Required:</strong> ${formData.experienceRequired || 'Not specified'}</li>
        ${formData.experienceDetails ? `<li><strong>Experience Details:</strong> ${formData.experienceDetails}</li>` : ''}
        <li><strong>Specific Requirements:</strong> ${formData.specificRequirements || 'None specified'}</li>
        <li><strong>Join Time:</strong> ${formData.joinTime || 'Not specified'}</li>
      </ul>

      <hr>
      <p><em>This email was sent automatically from the HypeSkill Employer Registration form.</em></p>
    `

        // Send email
        console.log('Sending email...')
        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: 'Support@Hypeskill.in',
            subject: `New Employer Registration - ${formData.ownerName || formData.businessName}`,
            html: emailContent,
        })
        console.log('Email sent successfully:', info.messageId)

        return NextResponse.json({ success: true, message: 'Email sent successfully' })
    } catch (error) {
        console.error('Error sending email:', error)
        return NextResponse.json(
            { success: false, message: 'Failed to send email', error: error instanceof Error ? error.message : 'Unknown error' },
            { status: 500 }
        )
    }
}