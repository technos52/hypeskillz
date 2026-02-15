# Email Setup Guide

## Gmail Configuration

To send emails from your Job Seeker Registration form, you need to configure Gmail SMTP:

### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account settings
2. Navigate to Security
3. Enable 2-Step Verification if not already enabled

### Step 2: Generate App Password
1. In Google Account Security settings
2. Go to "2-Step Verification"
3. Scroll down to "App passwords"
4. Generate a new app password for "Mail"
5. Copy the generated 16-character password

### Step 3: Update Environment Variables
1. Open `.env.local` file in your project root
2. Replace the placeholder values:
   ```
   EMAIL_USER=your-actual-email@gmail.com
   EMAIL_PASS=your-16-character-app-password
   ```

### Step 4: Test the Setup
1. Run your development server: `npm run dev`
2. Go to the Job Seeker Registration page
3. Fill out and submit the form
4. Check if the email is received at imshailesharma@gmail.com

## Alternative Email Providers

If you prefer to use other email providers, update the transporter configuration in `app/api/send-registration-email/route.ts`:

### For Outlook/Hotmail:
```javascript
const transporter = nodemailer.createTransporter({
  service: 'hotmail',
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
- Use App Passwords instead of regular passwords for Gmail
- Consider using environment-specific email addresses for different deployments