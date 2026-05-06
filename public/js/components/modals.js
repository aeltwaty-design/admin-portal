/**
 * WalaPlus Admin - Modals, Drawers & Notifications
 * Unified module for all overlay components
 */

// ============================================
// MODAL MANAGEMENT
// ============================================

class WalaPlusModal {
  constructor(options = {}) {
    this.options = {
      closeOnBackdrop: options.closeOnBackdrop !== false,
      closeOnEscape: options.closeOnEscape !== false,
      onOpen: options.onOpen || null,
      onClose: options.onClose || null,
      ...options
    };

    this.activeModals = [];
    this.init();
  }

  init() {
    if (this.options.closeOnEscape) {
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.activeModals.length) {
          this.closeTopModal();
        }
      });
    }
  }

  open(modalId, data = {}) {
    const modal = document.getElementById(modalId);
    const backdrop = document.getElementById(modalId + 'Backdrop') || document.querySelector('.modal-backdrop');
    
    if (!modal) return;

    if (backdrop) {
      backdrop.classList.add('open');
      if (this.options.closeOnBackdrop) {
        backdrop.onclick = () => this.close(modalId);
      }
    }

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    
    this.activeModals.push(modalId);

    if (Object.keys(data).length) {
      this.populateModal(modal, data);
    }

    if (this.options.onOpen) {
      this.options.onOpen(modalId, data);
    }

    return modal;
  }

  close(modalId) {
    const modal = document.getElementById(modalId);
    const backdrop = document.getElementById(modalId + 'Backdrop') || document.querySelector('.modal-backdrop');

    if (!modal) return;

    modal.classList.remove('open');
    
    if (backdrop) {
      backdrop.classList.remove('open');
    }

    const index = this.activeModals.indexOf(modalId);
    if (index > -1) {
      this.activeModals.splice(index, 1);
    }

    if (!this.activeModals.length) {
      document.body.style.overflow = '';
    }

    if (this.options.onClose) {
      this.options.onClose(modalId);
    }
  }

  closeTopModal() {
    if (this.activeModals.length) {
      this.close(this.activeModals[this.activeModals.length - 1]);
    }
  }

  closeAll() {
    [...this.activeModals].forEach(id => this.close(id));
  }

  populateModal(modal, data) {
    Object.entries(data).forEach(([key, value]) => {
      const el = modal.querySelector(`[data-field="${key}"]`);
      if (el) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') {
          el.value = value;
        } else {
          el.textContent = value;
        }
      }
    });
  }
}

// ============================================
// DRAWER MANAGEMENT
// ============================================

class WalaPlusDrawer {
  constructor(options = {}) {
    this.options = {
      position: options.position || 'right',
      closeOnBackdrop: options.closeOnBackdrop !== false,
      closeOnEscape: options.closeOnEscape !== false,
      onOpen: options.onOpen || null,
      onClose: options.onClose || null,
      ...options
    };

    this.activeDrawers = [];
    this.init();
  }

  init() {
    if (this.options.closeOnEscape) {
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.activeDrawers.length) {
          this.closeTopDrawer();
        }
      });
    }
  }

  open(drawerId, data = {}) {
    const drawer = document.getElementById(drawerId);
    const backdrop = document.getElementById('drawerBackdrop');
    
    if (!drawer) return;

    if (backdrop) {
      backdrop.classList.add('open');
      if (this.options.closeOnBackdrop) {
        backdrop.onclick = () => this.close(drawerId);
      }
    }

    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
    
    this.activeDrawers.push(drawerId);

    if (Object.keys(data).length) {
      this.populateDrawer(drawer, data);
    }

    if (this.options.onOpen) {
      this.options.onOpen(drawerId, data);
    }

    return drawer;
  }

  close(drawerId) {
    const drawer = document.getElementById(drawerId);
    const backdrop = document.getElementById('drawerBackdrop');

    if (!drawer) return;

    drawer.classList.remove('open');
    
    if (backdrop) {
      backdrop.classList.remove('open');
    }

    const index = this.activeDrawers.indexOf(drawerId);
    if (index > -1) {
      this.activeDrawers.splice(index, 1);
    }

    if (!this.activeDrawers.length) {
      document.body.style.overflow = '';
    }

    if (this.options.onClose) {
      this.options.onClose(drawerId);
    }
  }

  closeTopDrawer() {
    if (this.activeDrawers.length) {
      this.close(this.activeDrawers[this.activeDrawers.length - 1]);
    }
  }

  populateDrawer(drawer, data) {
    Object.entries(data).forEach(([key, value]) => {
      const el = drawer.querySelector(`[data-field="${key}"]`);
      if (el) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') {
          el.value = value;
        } else {
          el.textContent = value;
        }
      }
    });
  }
}

// ============================================
// TOAST NOTIFICATIONS (Consolidated)
// ============================================

const toastColors = {
  success: '#22C55E',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6'
};

const toastIcons = {
  success: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  error: '<circle cx="12" cy="12" r="10"/><line x1="15" x2="9" y1="9" y2="15"/><line x1="9" x2="15" y1="9" y2="15"/>',
  warning: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/>',
  info: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/>'
};

export function showToast(message, type = 'info', duration = 3000) {
  // Get or create toast container
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.style.cssText = `
      position: fixed;
      z-index: 9999;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      gap: 8px;
      pointer-events: none;
    `;
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.style.cssText = `
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    background: white;
    border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.15);
    border-right: 4px solid ${toastColors[type]};
    pointer-events: auto;
    transform: translateY(-20px);
    opacity: 0;
    transition: all 0.3s ease;
    min-width: 280px;
    font-family: 'Cairo', sans-serif;
  `;

  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${toastColors[type]}" stroke-width="2">${toastIcons[type]}</svg>
    <span style="flex: 1; color: #374151;">${message}</span>
    <button style="background: none; border: none; cursor: pointer; color: #9CA3AF; padding: 4px;" onclick="this.parentElement.remove()">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
    </button>
  `;

  container.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  });

  // Auto remove
  if (duration) {
    setTimeout(() => {
      toast.style.transform = 'translateY(-20px)';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  return toast;
}

// ============================================
// CONFIRM DIALOG
// ============================================

export function confirmDialog(options) {
  return new Promise((resolve) => {
    const config = typeof options === 'string' 
      ? { message: options } 
      : options;

    const {
      title = 'تأكيد',
      message = 'هل أنت متأكد؟',
      confirmText = 'تأكيد',
      cancelText = 'إلغاء',
      confirmClass = 'btn-primary',
      dangerous = false
    } = config;

    const id = 'confirmModal_' + Date.now();
    const html = `
      <div class="modal-backdrop" id="${id}Backdrop"></div>
      <div class="modal" id="${id}">
        <div class="modal-header">
          <h3 class="modal-title">${title}</h3>
          <button class="modal-close" data-action="cancel">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
          </button>
        </div>
        <div class="modal-body">
          <p>${message}</p>
        </div>
        <div class="modal-footer">
          <button class="btn btn-outline" data-action="cancel">${cancelText}</button>
          <button class="btn ${dangerous ? 'btn-danger' : confirmClass}" data-action="confirm">${confirmText}</button>
        </div>
      </div>
    `;

    const container = document.createElement('div');
    container.innerHTML = html;
    document.body.appendChild(container);

    const modal = document.getElementById(id);
    const backdrop = document.getElementById(id + 'Backdrop');

    requestAnimationFrame(() => {
      backdrop.classList.add('open');
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    const cleanup = (result) => {
      backdrop.classList.remove('open');
      modal.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(() => container.remove(), 300);
      resolve(result);
    };

    modal.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        cleanup(btn.dataset.action === 'confirm');
      });
    });

    backdrop.addEventListener('click', () => cleanup(false));
  });
}

// ============================================
// SIMPLE FUNCTION WRAPPERS (for backward compatibility)
// ============================================

export function openModal(modalId) {
  const backdrop = document.querySelector('.modal-backdrop');
  const modal = document.getElementById(modalId);
  
  if (backdrop) backdrop.classList.add('open');
  if (modal) modal.classList.add('open');
  
  document.body.style.overflow = 'hidden';
}

export function closeModal(modalId) {
  const backdrop = document.querySelector('.modal-backdrop');
  const modal = document.getElementById(modalId);
  
  if (backdrop) backdrop.classList.remove('open');
  if (modal) modal.classList.remove('open');
  
  document.body.style.overflow = '';
}

export function openDrawer(drawerId) {
  const backdrop = document.querySelector('.drawer-backdrop');
  const drawer = document.getElementById(drawerId);
  
  if (backdrop) backdrop.classList.add('open');
  if (drawer) drawer.classList.add('open');
  
  document.body.style.overflow = 'hidden';
}

export function closeDrawer(drawerId) {
  const backdrop = document.querySelector('.drawer-backdrop');
  const drawer = document.getElementById(drawerId);
  
  if (backdrop) backdrop.classList.remove('open');
  if (drawer) drawer.classList.remove('open');
  
  document.body.style.overflow = '';
}

// ============================================
// EXPORTS
// ============================================

export { WalaPlusModal, WalaPlusDrawer };

// Make available globally for inline scripts
if (typeof window !== 'undefined') {
  window.WalaPlusModal = WalaPlusModal;
  window.WalaPlusDrawer = WalaPlusDrawer;
  window.showToast = showToast;
  window.confirmDialog = confirmDialog;
  window.openModal = openModal;
  window.closeModal = closeModal;
  window.openDrawer = openDrawer;
  window.closeDrawer = closeDrawer;
}

