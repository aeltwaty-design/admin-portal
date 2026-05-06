/**
 * WalaPlus Admin - Formatting Utilities
 * Number and date formatting functions
 */

/**
 * Format number with locale-aware separators
 * @param {number} num - The number to format
 * @returns {string} Formatted number string
 */
export function formatNumber(num) {
  return new Intl.NumberFormat('en-US').format(num);
}

/**
 * Format date in Arabic locale
 * @param {string|Date} dateStr - Date string or Date object
 * @returns {string} Formatted date string
 */
export function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('ar-SA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
}

/**
 * Format date with time
 * @param {string|Date} dateStr - Date string or Date object
 * @returns {string} Formatted date and time string
 */
export function formatDateTime(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('ar-SA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
}

/**
 * Format currency value
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code (default: SAR)
 * @returns {string} Formatted currency string
 */
export function formatCurrency(amount, currency = 'SAR') {
  return new Intl.NumberFormat('ar-SA', {
    style: 'currency',
    currency: currency
  }).format(amount);
}

/**
 * Format relative time (e.g., "منذ 5 دقائق")
 * @param {string|Date} dateStr - Date string or Date object
 * @returns {string} Relative time string
 */
export function formatRelativeTime(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'الآن';
  if (diffMins < 60) return `منذ ${diffMins} دقيقة`;
  if (diffHours < 24) return `منذ ${diffHours} ساعة`;
  if (diffDays < 7) return `منذ ${diffDays} يوم`;
  
  return formatDate(dateStr);
}

// Make available globally
if (typeof window !== 'undefined') {
  window.formatNumber = formatNumber;
  window.formatDate = formatDate;
  window.formatDateTime = formatDateTime;
  window.formatCurrency = formatCurrency;
  window.formatRelativeTime = formatRelativeTime;
}

