# API Documentation

## Email Service

### sendVerificationEmail(email, name)
Sends a verification email to the specified address.

### verifyCode(email, code)
Verifies the provided code against stored verification data.

### sendPasswordResetEmail(email)
Sends a password reset email with reset code.

## Security Utils

### calculateSecurityScore(data)
Calculates overall security score based on various factors.

### analyzePasswordStrength(password)
Analyzes password strength and provides recommendations.

### assessAppPermissions(permissions)
Evaluates app permissions for privacy risks.
