# Email Service Setup Guide

This app uses EmailJS to send real verification and password reset emails. Follow these steps to set up email functionality:

## 1. Create EmailJS Account

1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## 2. Create Email Service

1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, Yahoo, etc.)
4. Follow the setup instructions for your provider
5. Note down your **Service ID** (e.g., `service_abc123`)

## 3. Create Email Templates

### Verification Email Template

1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Name it "Email Verification"
4. Set up the template with these variables:
   - `{{to_email}}` - Recipient email
   - `{{to_name}}` - Recipient name
   - `{{verification_code}}` - 6-digit verification code
   - `{{message}}` - Email message content

**Example Template:**
```
Subject: Verify Your Email - Security Audit Assistant

Hi {{to_name}},

{{message}}

Your verification code is: {{verification_code}}

Best regards,
Security Audit Assistant Team
```

5. Note down your **Template ID** (e.g., `template_verification123`)

### Password Reset Email Template

1. Create another template named "Password Reset"
2. Use the same variables as above
3. Note down the **Template ID** (e.g., `template_reset123`)

## 4. Get Public Key

1. Go to "Account" in your EmailJS dashboard
2. Find your **Public Key** (e.g., `user_abc123xyz`)

## 5. Update Configuration

Open `src/services/emailService.js` and update the `EMAILJS_CONFIG` object:

```javascript
const EMAILJS_CONFIG = {
  serviceId: 'service_abc123', // Your Service ID
  verificationTemplateId: 'template_verification123', // Your Verification Template ID
  resetTemplateId: 'template_reset123', // Your Reset Template ID
  publicKey: 'user_abc123xyz', // Your Public Key
};
```

## 6. Test Email Functionality

1. Run your app: `npm start`
2. Try creating a new account
3. Check if you receive the verification email
4. Test the password reset functionality

## Troubleshooting

### Common Issues:

1. **"Email service not configured"** - Make sure you've updated all values in `EMAILJS_CONFIG`
2. **"Failed to send email"** - Check your EmailJS service configuration and template setup
3. **Emails not received** - Check spam folder, verify email service is active
4. **Template errors** - Ensure all template variables are correctly named

### Free Plan Limits:

- EmailJS free plan allows 200 emails per month
- For production apps, consider upgrading to a paid plan

### Security Notes:

- EmailJS public key is safe to use in frontend code
- Never expose your private key in client-side code
- Consider rate limiting email sending in production

## Alternative: Backend API

For production applications, consider setting up a backend API with email sending capability using services like:
- SendGrid
- Mailgun
- AWS SES
- Nodemailer with SMTP

This provides better security and control over email sending.
