/**
 * WalaPlus Admin Portal - Main JavaScript Entry Point
 * =====================================================
 * This is the core initialization file that imports and initializes
 * all components and utilities.
 */

// Import components
import { initSidebar, initMobileMenu, highlightActiveNav } from './components/sidebar.js';
import { initDropdowns } from './components/dropdowns.js';
import { initTabs } from './components/tabs.js';
import { 
  showToast, 
  confirmDialog, 
  openModal, 
  closeModal, 
  openDrawer, 
  closeDrawer,
  WalaPlusModal,
  WalaPlusDrawer
} from './components/modals.js';

// Import utilities
import { formatNumber, formatDate, formatDateTime, formatCurrency, formatRelativeTime } from './utils/format.js';
import { validateEmail, validatePhone, validateRequired } from './utils/validation.js';
import { copyToClipboard } from './utils/clipboard.js';

// ============================================
// LANGUAGE TOGGLE
// ============================================

function initLanguageToggle() {
  const langToggle = document.getElementById('langToggle');
  
  if (!langToggle) return;
  
  langToggle.addEventListener('click', function() {
    const html = document.documentElement;
    const currentLang = html.getAttribute('lang');
    
    if (currentLang === 'ar') {
      html.setAttribute('lang', 'en');
      html.setAttribute('dir', 'ltr');
      localStorage.setItem('language', 'en');
    } else {
      html.setAttribute('lang', 'ar');
      html.setAttribute('dir', 'rtl');
      localStorage.setItem('language', 'ar');
    }
  });
  
  // Apply saved language on load
  const savedLang = localStorage.getItem('language');
  if (savedLang) {
    document.documentElement.setAttribute('lang', savedLang);
    document.documentElement.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
  }
}

// ============================================
// DEBOUNCE UTILITY
// ============================================

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ============================================
// INITIALIZATION
// ============================================

function initApp() {
  // Core components
  initSidebar();
  initMobileMenu();
  initDropdowns();
  initTabs();
  initLanguageToggle();
  highlightActiveNav();
  
  console.log('WalaPlus Admin Portal initialized');
}

// DOM Ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// ============================================
// GLOBAL EXPORTS
// ============================================

// Make utilities available globally for inline scripts
window.WalaPlus = {
  // Components
  showToast,
  confirmDialog,
  openModal,
  closeModal,
  openDrawer,
  closeDrawer,
  WalaPlusModal,
  WalaPlusDrawer,
  
  // Utilities
  formatNumber,
  formatDate,
  formatDateTime,
  formatCurrency,
  formatRelativeTime,
  validateEmail,
  validatePhone,
  validateRequired,
  copyToClipboard,
  debounce
};

// Also expose commonly used functions directly on window for convenience
window.showToast = showToast;
window.confirmDialog = confirmDialog;
window.openModal = openModal;
window.closeModal = closeModal;
window.openDrawer = openDrawer;
window.closeDrawer = closeDrawer;
window.formatNumber = formatNumber;
window.formatDate = formatDate;
window.copyToClipboard = copyToClipboard;
window.debounce = debounce;

export {
  initApp,
  showToast,
  confirmDialog,
  openModal,
  closeModal,
  openDrawer,
  closeDrawer,
  formatNumber,
  formatDate,
  formatDateTime,
  formatCurrency,
  formatRelativeTime,
  validateEmail,
  validatePhone,
  validateRequired,
  copyToClipboard,
  debounce
};
