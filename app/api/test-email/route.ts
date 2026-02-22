import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function GET() {
  try {
    console.log('Testing email configuration...')
    console.log('EMAIL_USER:', process.env.EMAIL_USER)
    console.log('EMAIL_PASS exists:', !!process.env.EMAIL_PASS)

    // Test Hostinger SMTP configuration
    const transporter = nodemailer.createTransporter({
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

    // Verify connection
    await transporter.verify()
    console.log('SMTP connection verified successfully')

    // Send test email
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: 'Support@Hypeskill.in',
      subject: 'Test Email - Hostinger SMTP Configuration',
      html: `
        <h2>Test Email</h2>
        <p>This is a test email to verify Hostinger SMTP configuration.</p>
        <p>Sent at: ${new Date().toISOString()}</p>
      `,
    })

    console.log('Test email sent:', info.messageId)

    return NextResponse.json({ 
      success: true, 
      message: 'Test email sent successfully',
      messageId: info.messageId
    })
  } catch (error) {
    console.error('Email test failed:', error)
    return NextResponse.json(
      { 
        success: false, 
        message: 'Email test failed', 
        error: error instanceof Error ? error.message : 'Unknown error',
        details: error
      },
      { status: 500 }
    )
  }
}