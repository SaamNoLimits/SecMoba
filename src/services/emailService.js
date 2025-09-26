// Email service for sending verification and password reset emails
// This module provides functions to send emails using EmailJS or a backend API

import emailjs from '@emailjs/browser';

// Configuration for EmailJS (replace with your actual values)
const EMAILJS_CONFIG = {
  serviceId: 'service_your_id', // Replace with your EmailJS service ID
  verificationTemplateId: 'template_verification', // Replace with your verification template ID
  resetTemplateId: 'template_reset', // Replace with your password reset template ID
  publicKey: 'your_public_key', // Replace with your EmailJS public key
};

// In-memory storage for verification codes (in production, use a database)
const verificationCodes = new Map();
const resetCodes = new Map();

// Generate a random 6-digit verification code
const generateVerificationCode = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Clean up expired codes (run periodically)
const cleanupExpiredCodes = () => {
  const now = Date.now();
  const expireTime = 15 * 60 * 1000; // 15 minutes
  
  for (const [key, data] of verificationCodes.entries()) {
    if (now - data.timestamp > expireTime) {
      verificationCodes.delete(key);
    }
  }
  
  for (const [key, data] of resetCodes.entries()) {
    if (now - data.timestamp > expireTime) {
      resetCodes.delete(key);
    }
  }
};

// Run cleanup every 5 minutes
setInterval(cleanupExpiredCodes, 5 * 60 * 1000);

// Store verification codes temporarily (in production, use a proper database)
// const verificationCodes = new Map();

// Send verification email using EmailJS
const sendEmailWithEmailJS = async (to, subject, message, verificationCode, templateId) => {
  try {
    const templateParams = {
      to_email: to,
      to_name: to.split('@')[0], // Extract name from email
      subject: subject,
      message: message,
      verification_code: verificationCode,
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      templateId,
      templateParams,
      EMAILJS_CONFIG.publicKey
    );

    return { success: true, response };
  } catch (error) {
    console.error('EmailJS error:', error);
    return { success: false, error: error.message };
  }
};

// Send verification email using backend API
const sendEmailWithBackend = async (to, subject, message, verificationCode) => {
  try {
    const response = await fetch(`${EMAIL_SERVICE_CONFIG.backendUrl}/send-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to,
        subject,
        message,
        verificationCode,
        type: 'verification',
      }),
    });

    const result = await response.json();
    
    if (response.ok) {
      return { success: true, result };
    } else {
      return { success: false, error: result.error || 'Failed to send email' };
    }
  } catch (error) {
    console.error('Backend email error:', error);
    return { success: false, error: error.message };
  }
};

// Main function to send verification email
export const sendVerificationEmail = async (email, name) => {
  const verificationCode = generateVerificationCode();
  
  // Store the verification code
  verificationCodes.set(email, {
    code: verificationCode,
    timestamp: Date.now(),
  });

  const subject = 'Verify Your Email - Security Audit Assistant';
  const message = `Hi ${name},\n\nThank you for signing up for Security Audit Assistant!\n\nYour verification code is: ${verificationCode}\n\nThis code will expire in 15 minutes.\n\nIf you didn't create this account, please ignore this email.\n\nBest regards,\nSecurity Audit Assistant Team`;

  // Check if EmailJS is properly configured
  if (EMAILJS_CONFIG.serviceId === 'service_your_id' || 
      EMAILJS_CONFIG.verificationTemplateId === 'template_verification' || 
      EMAILJS_CONFIG.publicKey === 'your_public_key') {
    // EmailJS not configured, return demo mode
    return {
      success: false,
      error: 'Email service not configured',
      verificationCode: verificationCode, // For demo purposes
      instructions: 'To enable real email sending:\n\n1. Sign up at emailjs.com\n2. Create an email service (Gmail, Outlook, etc.)\n3. Create a verification email template\n4. Update EMAILJS_CONFIG in src/services/emailService.js with your actual values\n\nTemplate variables to include: {{to_email}}, {{to_name}}, {{verification_code}}, {{message}}'
    };
  }

  // Try EmailJS
  try {
    const emailResult = await sendEmailWithEmailJS(
      email, 
      subject, 
      message, 
      verificationCode, 
      EMAILJS_CONFIG.verificationTemplateId
    );
    
    if (emailResult.success) {
      return { success: true };
    } else {
      throw new Error(emailResult.error);
    }
  } catch (error) {
    console.error('Failed to send verification email:', error);
    return {
      success: false,
      error: 'Failed to send email: ' + error.message,
      verificationCode: verificationCode, // For demo purposes
      instructions: 'Email sending failed. Please check your EmailJS configuration and try again.'
    };
  }
};

export const sendPasswordResetEmail = async (email) => {
  const resetCode = generateVerificationCode();
  
  // Store the reset code
  resetCodes.set(email, {
    code: resetCode,
    timestamp: Date.now(),
  });

  const subject = 'Reset Your Password - Security Audit Assistant';
  const message = `Hi there,\n\nYou requested to reset your password for Security Audit Assistant.\n\nYour password reset code is: ${resetCode}\n\nThis code will expire in 15 minutes.\n\nIf you didn't request a password reset, please ignore this email.\n\nBest regards,\nSecurity Audit Assistant Team`;

  // Check if EmailJS is properly configured
  if (EMAILJS_CONFIG.serviceId === 'service_your_id' || 
      EMAILJS_CONFIG.resetTemplateId === 'template_reset' || 
      EMAILJS_CONFIG.publicKey === 'your_public_key') {
    // EmailJS not configured, return demo mode
    return {
      success: false,
      error: 'Email service not configured',
      resetCode: resetCode, // For demo purposes
    };
  }

  // Try EmailJS
  try {
    const emailResult = await sendEmailWithEmailJS(
      email, 
      subject, 
      message, 
      resetCode, 
      EMAILJS_CONFIG.resetTemplateId
    );
    
    if (emailResult.success) {
      return { success: true };
    } else {
      throw new Error(emailResult.error);
    }
  } catch (error) {
    console.error('Failed to send reset email:', error);
    return {
      success: false,
      error: 'Failed to send email: ' + error.message,
      resetCode: resetCode, // For demo purposes
    };
  }
};

export const verifyCode = (email, code, type = 'verification') => {
  const storage = type === 'reset' ? resetCodes : verificationCodes;
  const storedData = storage.get(email);
  
  if (!storedData) {
    return { success: false, error: 'No verification code found' };
  }
  
  const expireTime = 15 * 60 * 1000; // 15 minutes
  if (Date.now() - storedData.timestamp > expireTime) {
    storage.delete(email);
    return { success: false, error: 'Verification code has expired' };
  }
  
  if (storedData.code !== code) {
    return { success: false, error: 'Invalid verification code' };
  }
  
  // Code is valid
  storage.delete(email);
  return { success: true };
};

export const resendVerificationEmail = async (email, name) => {
  // Remove existing code
  verificationCodes.delete(email);
  
  // Send new verification email
  return await sendVerificationEmail(email, name);
};
// EmailJS integration for real email sending
