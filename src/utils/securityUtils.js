// Security utility functions for the Personal Security Audit Assistant

/**
 * Calculate password strength score
 * @param {string} password - The password to analyze
 * @returns {object} - Score and issues array
 */
export const analyzePasswordStrength = (password) => {
  let score = 0;
  const issues = [];

  // Length check
  if (password.length >= 12) score += 25;
  else if (password.length >= 8) score += 15;
  else issues.push('Too short (minimum 8 characters)');

  // Uppercase check
  if (/[A-Z]/.test(password)) score += 15;
  else issues.push('No uppercase letters');

  // Lowercase check
  if (/[a-z]/.test(password)) score += 15;
  else issues.push('No lowercase letters');

  // Numbers check
  if (/\d/.test(password)) score += 15;
  else issues.push('No numbers');

  // Special characters check
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 20;
  else issues.push('No special characters');

  // Common password check
  const commonPasswords = ['password', '123456', 'qwerty', 'abc123', 'password123'];
  if (commonPasswords.some(common => password.toLowerCase().includes(common))) {
    score -= 20;
    issues.push('Contains common password patterns');
  }

  // Repetitive patterns
  if (/(.)\1{2,}/.test(password)) {
    score -= 10;
    issues.push('Contains repetitive characters');
  }

  return { 
    score: Math.max(0, Math.min(100, score)), 
    issues 
  };
};

/**
 * Generate a strong password
 * @param {number} length - Desired password length
 * @returns {string} - Generated password
 */
export const generateStrongPassword = (length = 16) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
  let password = '';
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
};

/**
 * Calculate overall security score
 * @param {object} metrics - Security metrics object
 * @returns {number} - Overall security score
 */
export const calculateOverallScore = (metrics) => {
  const {
    passwordStrength = 0,
    deviceSecurity = 0,
    appPermissions = 0,
    networkSecurity = 0
  } = metrics;

  return Math.round((passwordStrength + deviceSecurity + appPermissions + networkSecurity) / 4);
};

/**
 * Get risk level based on score
 * @param {number} score - Security score
 * @returns {object} - Risk level info
 */
export const getRiskLevel = (score) => {
  if (score >= 80) {
    return { level: 'low', label: 'Excellent', color: '#4CAF50' };
  } else if (score >= 60) {
    return { level: 'medium', label: 'Good', color: '#FF9800' };
  } else if (score >= 40) {
    return { level: 'medium', label: 'Fair', color: '#FF5722' };
  } else {
    return { level: 'high', label: 'Poor', color: '#F44336' };
  }
};

/**
 * Assess app permission risk
 * @param {array} permissions - Array of permission objects
 * @returns {string} - Risk level (high, medium, low)
 */
export const assessPermissionRisk = (permissions) => {
  const highRiskCount = permissions.filter(p => p.risk === 'high' && p.granted).length;
  const unnecessaryCount = permissions.filter(p => !p.necessary && p.granted).length;

  if (highRiskCount >= 3 || unnecessaryCount >= 4) return 'high';
  if (highRiskCount >= 1 || unnecessaryCount >= 2) return 'medium';
  return 'low';
};

/**
 * Format date for display
 * @param {string|Date} date - Date to format
 * @returns {string} - Formatted date string
 */
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

/**
 * Security recommendations based on score
 * @param {number} score - Security score
 * @returns {array} - Array of recommendation strings
 */
export const getSecurityRecommendations = (score) => {
  const recommendations = [];

  if (score < 40) {
    recommendations.push('Immediate action required: Update all weak passwords');
    recommendations.push('Enable two-factor authentication on all accounts');
    recommendations.push('Review and revoke unnecessary app permissions');
    recommendations.push('Update your device to the latest security patch');
  } else if (score < 60) {
    recommendations.push('Strengthen weak passwords with complex combinations');
    recommendations.push('Review app permissions and disable unnecessary access');
    recommendations.push('Enable automatic security updates');
  } else if (score < 80) {
    recommendations.push('Consider using a password manager');
    recommendations.push('Regularly review app permissions');
    recommendations.push('Enable biometric authentication where available');
  } else {
    recommendations.push('Maintain current security practices');
    recommendations.push('Stay updated with latest security patches');
    recommendations.push('Regularly audit your digital security posture');
  }

  return recommendations;
};
// Security utility functions and algorithms
