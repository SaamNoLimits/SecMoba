# Deployment Guide

## Prerequisites
- Node.js 16+
- Expo CLI
- EmailJS account (for email functionality)

## Setup Steps

1. Clone the repository
2. Install dependencies: `npm install`
3. Configure EmailJS in `src/services/emailService.js`
4. Start development server: `npm start`

## Production Deployment

### Expo Build
```bash
expo build:android
expo build:ios
```

### Web Deployment
```bash
expo build:web
```

## Environment Variables
- EMAILJS_SERVICE_ID
- EMAILJS_TEMPLATE_ID
- EMAILJS_PUBLIC_KEY
