# Email Setup Guide

## Hostinger Email Configuration

To send emails from your registration forms, you need to configure Hostinger SMTP:

### Step 1: Get Your Hostinger Email Credentials
1. Log into your Hostinger control panel
2. Go to Email section
3. Create or use an existing email account (e.g., support@yourdomain.com)
4. Note down your email address and password

### Step 2: Update Environment Variables
1. Create or update `.env.local` file in your project root
2. Add your Hostinger email credentials:
   ```
   EMAIL_USER=support@yourdomain.com
   EMAIL_PASS=your-email-password
   ```

### Step 3: SMTP Configuration
The application is configured to use Hostinger's SMTP settings:
- **Host:** smtp.hostinger.com
- **Port:** 587
- **Security:** STARTTLS
- **Authentication:** Required

### Step 4: Test the Setup
1. Run your development server: `npm run dev`
2. Go to any registration page (Job Seeker, Freelancer, or Employer)
3. Fill out and submit the form
4. Check if the email is received at Support@Hypeskill.in

## Alternative SMTP Configurations

If you need to use different SMTP settings, you can modify the transporter configuration in the API routes:

### For Gmail:
```javascript
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Use App Password for Gmail
  },
})
```

### For Other Hostinger Ports:
```javascript
const transporter = nodemailer.createTransporter({
  host: 'smtp.hostinger.com',
  port: 465, // Use 465 for SSL
  secure: true, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})
```

### For Custom SMTP:
```javascript
const transporter = nodemailer.createTransporter({
  host: 'your-smtp-server.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})
```

## Security Notes
- Never commit your `.env.local` file to version control
- Use strong passwords for your email accounts
- Consider using environment-specific email addresses for different deployments
- Make sure your domain's SPF and DKIM records are properly configured for better deliverability

## Troubleshooting
- If emails aren't sending, check your Hostinger email account is active
- Verify your domain's email settings in Hostinger control panel
- Check spam folders if emails aren't received
- Ensure your hosting plan includes email functionality