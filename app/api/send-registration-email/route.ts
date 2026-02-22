import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    console.log('Processing job seeker registration email...')
    const formData = await request.json()
    console.log('Form data received:', { 
      fullName: formData.fullName, 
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

    // Format work categories
    const workCategoriesText = formData.workCategories.length > 0
      ? formData.workCategories.map((cat: string) => cat.replace('-', ' ')).join(', ')
      : 'Not specified'

    // Create email content
    const emailContent = `
      <h2>New Job Seeker Registration</h2>
      
      <h3>Basic Details:</h3>
      <ul>
        <li><strong>Full Name:</strong> ${formData.fullName}</li>
        <li><strong>Mobile Number:</strong> ${formData.mobile}</li>
        <li><strong>Email:</strong> ${formData.email || 'Not provided'}</li>
        <li><strong>City/Area:</strong> ${formData.cityArea}</li>
      </ul>

      <h3>Job Preferences:</h3>
      <ul>
        <li><strong>Job Type:</strong> ${formData.jobType || 'Not specified'}</li>
        <li><strong>Work Categories:</strong> ${workCategoriesText}</li>
        <li><strong>Working Hours:</strong> ${formData.workingHours || 'Not specified'}</li>
      </ul>

      <h3>Skills & Experience:</h3>
      <ul>
        <li><strong>Has Experience:</strong> ${formData.hasExperience || 'Not specified'}</li>
        ${formData.experienceDetails ? `<li><strong>Experience Details:</strong> ${formData.experienceDetails}</li>` : ''}
        <li><strong>Skills:</strong> ${formData.skills || 'Not specified'}</li>
      </ul>

      <h3>Additional Details:</h3>
      <ul>
        <li><strong>Expected Salary:</strong> ${formData.expectedSalary || 'Not specified'}</li>
        <li><strong>Start Immediately:</strong> ${formData.startImmediately || 'Not specified'}</li>
      </ul>

      <hr>
      <p><em>This email was sent automatically from the HypeSkill Job Seeker Registration form.</em></p>
    `

    // Send email
    console.log('Sending email...')
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: 'Support@Hypeskill.in',
      subject: `New Job Seeker Registration - ${formData.fullName}`,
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