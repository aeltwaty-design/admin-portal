/**
 * WalaPlus Admin - Validation Utilities
 * Form validation helper functions
 */

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} True if valid email format
 */
export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

/**
 * Validate phone number format
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid phone format
 */
export function validatePhone(phone) {
  const re = /^[\d\s+()-]{9,}$/;
  return re.test(phone);
}

/**
 * Validate Saudi phone number
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid Saudi phone
 */
export function validateSaudiPhone(phone) {
  const cleaned = phone.replace(/\s|-/g, '');
  const re = /^(\+966|966|05)[0-9]{8}$/;
  return re.test(cleaned);
}

/**
 * Validate required field
 * @param {string} value - Value to check
 * @returns {boolean} True if not empty
 */
export function validateRequired(value) {
  return value && value.trim().length > 0;
}

/**
 * Validate minimum length
 * @param {string} value - Value to check
 * @param {number} minLength - Minimum length required
 * @returns {boolean} True if meets minimum length
 */
export function validateMinLength(value, minLength) {
  return value && value.trim().length >= minLength;
}

/**
 * Validate maximum length
 * @param {string} value - Value to check
 * @param {number} maxLength - Maximum length allowed
 * @returns {boolean} True if within maximum length
 */
export function validateMaxLength(value, maxLength) {
  return !value || value.trim().length <= maxLength;
}

/**
 * Validate number range
 * @param {number} value - Number to validate
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {boolean} True if within range
 */
export function validateRange(value, min, max) {
  const num = parseFloat(value);
  return !isNaN(num) && num >= min && num <= max;
}

/**
 * Validate URL format
 * @param {string} url - URL to validate
 * @returns {boolean} True if valid URL
 */
export function validateUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} Validation result with strength score and issues
 */
export function validatePassword(password) {
  const issues = [];
  let score = 0;

  if (password.length >= 8) score++;
  else issues.push('يجب أن تكون كلمة المرور 8 أحرف على الأقل');

  if (/[a-z]/.test(password)) score++;
  else issues.push('يجب أن تحتوي على حرف صغير');

  if (/[A-Z]/.test(password)) score++;
  else issues.push('يجب أن تحتوي على حرف كبير');

  if (/[0-9]/.test(password)) score++;
  else issues.push('يجب أن تحتوي على رقم');

  if (/[^a-zA-Z0-9]/.test(password)) score++;

  return {
    valid: score >= 4,
    score,
    strength: score <= 2 ? 'ضعيفة' : score <= 3 ? 'متوسطة' : 'قوية',
    issues
  };
}

// Make available globally
if (typeof window !== 'undefined') {
  window.validateEmail = validateEmail;
  window.validatePhone = validatePhone;
  window.validateSaudiPhone = validateSaudiPhone;
  window.validateRequired = validateRequired;
  window.validateMinLength = validateMinLength;
  window.validateMaxLength = validateMaxLength;
  window.validateRange = validateRange;
  window.validateUrl = validateUrl;
  window.validatePassword = validatePassword;
}

