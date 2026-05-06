/**
 * WalaPlus Admin - Clipboard Utilities
 * Copy to clipboard functionality
 */

import { showToast } from '../components/modals.js';

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} True if successful
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('تم النسخ!', 'success');
    return true;
  } catch (err) {
    // Fallback for older browsers
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.cssText = 'position: fixed; left: -9999px;';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      showToast('تم النسخ!', 'success');
      return true;
    } catch (fallbackErr) {
      showToast('فشل النسخ', 'error');
      return false;
    }
  }
}

/**
 * Copy element text content to clipboard
 * @param {HTMLElement|string} element - Element or selector
 * @returns {Promise<boolean>} True if successful
 */
export async function copyElementText(element) {
  const el = typeof element === 'string' ? document.querySelector(element) : element;
  if (!el) {
    showToast('العنصر غير موجود', 'error');
    return false;
  }
  return copyToClipboard(el.textContent);
}

// Make available globally
if (typeof window !== 'undefined') {
  window.copyToClipboard = copyToClipboard;
  window.copyElementText = copyElementText;
}

