/**
 * WalaPlus Admin - Sidebar Component
 * Handles sidebar toggle and mobile menu functionality
 */

export function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');
  
  if (!sidebar || !sidebarToggle) return;
  
  // Load saved state
  const isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
  if (isCollapsed) {
    sidebar.classList.add('collapsed');
  }
  
  sidebarToggle.addEventListener('click', function() {
    sidebar.classList.toggle('collapsed');
    localStorage.setItem('sidebarCollapsed', sidebar.classList.contains('collapsed'));
    
    // Toggle main content expansion
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.classList.toggle('expanded');
    }
  });
}

export function initMobileMenu() {
  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.getElementById('mobileMenuBtn');
  
  if (!sidebar) return;
  
  // Create mobile menu button if it doesn't exist
  if (!menuBtn) {
    const header = document.querySelector('.header');
    if (header && window.innerWidth <= 1024) {
      const btn = document.createElement('button');
      btn.id = 'mobileMenuBtn';
      btn.className = 'header-icon-btn';
      btn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="3" x2="21" y1="6" y2="6"/>
          <line x1="3" x2="21" y1="12" y2="12"/>
          <line x1="3" x2="21" y1="18" y2="18"/>
        </svg>
      `;
      header.insertBefore(btn, header.firstChild);
      
      btn.addEventListener('click', function() {
        sidebar.classList.toggle('open');
        document.body.classList.toggle('sidebar-open');
      });
    }
  }
  
  // Close sidebar when clicking outside on mobile
  document.addEventListener('click', function(e) {
    if (window.innerWidth <= 1024 && sidebar.classList.contains('open')) {
      if (!e.target.closest('.sidebar') && !e.target.closest('#mobileMenuBtn')) {
        sidebar.classList.remove('open');
        document.body.classList.remove('sidebar-open');
      }
    }
  });
}

// Active navigation highlighting
export function highlightActiveNav() {
  const currentPath = window.location.pathname;
  const navItems = document.querySelectorAll('.nav-item');
  
  navItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href && currentPath.endsWith(href.replace('../', ''))) {
      item.classList.add('active');
    } else if (!currentPath.includes('/') && href === 'index.html') {
      item.classList.add('active');
    }
  });
}

