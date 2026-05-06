/**
 * WalaPlus Admin Portal - Shared Components
 * Injects sidebar and header into pages
 */

// Determine base path based on current page location
function getBasePath() {
  const path = window.location.pathname;
  const folders = ['customers', 'users', 'app-management', 'points', 'system-management', 'developer', 'catalog', 'auth', 'account'];
  for (const folder of folders) {
    if (path.includes('/' + folder + '/')) {
      return '../';
    }
  }
  return '';
}

// Get current page info for active state
function getCurrentPage() {
  const path = window.location.pathname;
  const parts = path.split('/').filter(p => p);
  const page = parts[parts.length - 1]?.replace('.html', '') || 'index';
  const folder = parts.length > 1 ? parts[parts.length - 2] : '';
  return { page, folder };
}

// Load saved accordion state
function getSectionState(sectionId) {
  try {
    const states = JSON.parse(localStorage.getItem('sidebarSections') || '{}');
    return states[sectionId] !== false;
  } catch { return true; }
}

function saveSectionState(sectionId, isOpen) {
  try {
    const states = JSON.parse(localStorage.getItem('sidebarSections') || '{}');
    states[sectionId] = isOpen;
    localStorage.setItem('sidebarSections', JSON.stringify(states));
  } catch {}
}

// Generate sidebar HTML
function generateSidebar() {
  const base = getBasePath();
  const current = getCurrentPage();
  
  const isActive = (folder, page) => {
    if (folder && page) {
      return current.folder === folder && current.page === page ? 'active' : '';
    }
    if (folder) {
      return current.folder === folder ? 'active' : '';
    }
    return current.page === 'index' && !current.folder ? 'active' : '';
  };

  const isSectionActive = (folder) => current.folder === folder;

  const sections = [
    {
      id: 'customers',
      title: 'العملاء',
      icon: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
      items: [
        { href: `${base}customers/companies.html`, label: 'الشركات', folder: 'customers', page: 'companies', icon: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>' },
        { href: `${base}customers/special-offers.html`, label: 'العروض الخاصة', folder: 'customers', page: 'special-offers', icon: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" x2="7.01" y1="7" y2="7"/>' },
        { href: `${base}customers/account-managers.html`, label: 'مديري حسابات العملاء', folder: 'customers', page: 'account-managers', icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
        { href: `${base}customers/customer-portal-managers.html`, label: 'مديري بوابة العملاء', folder: 'customers', page: 'customer-portal-managers', icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>' },
        { href: `${base}customers/statistics.html`, label: 'الإحصائيات', folder: 'customers', page: 'statistics', icon: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>' },
      ]
    },
    {
      id: 'users',
      title: 'المستخدمون',
      icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
      items: [
        { href: `${base}users/employees.html`, label: 'الموظفين', folder: 'users', page: 'employees', icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>' },
        { href: `${base}users/family.html`, label: 'حسابات العائلة', folder: 'users', page: 'family', icon: '<path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/>' },
        { href: `${base}users/invitations.html`, label: 'الدعوات', folder: 'users', page: 'invitations', icon: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>' },
      ]
    },
    {
      id: 'catalog',
      title: 'الكتالوج',
      icon: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
      items: [
        { href: `${base}catalog/corporates.html`, label: 'الكوربريت', folder: 'catalog', page: 'corporates', icon: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>' },
      ]
    },
    {
      id: 'app-management',
      title: 'ادارة التطبيق',
      icon: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
      items: [
        { href: `${base}app-management/index.html`, label: 'الشاشة الرئيسية', folder: 'app-management', page: 'index', icon: '<path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/>' },
        { href: `${base}app-management/banners.html`, label: 'البانرات', folder: 'app-management', page: 'banners', icon: '<rect width="18" height="12" x="3" y="6" rx="2"/><path d="m3 10 9 4 9-4"/>' },
      ]
    },
    {
      id: 'points',
      title: 'برنامج النقاط',
      icon: '<circle cx="12" cy="12" r="10"/><path d="M12 6v12"/><path d="M6 12h12"/>',
      items: [
        { href: `${base}points/statistics.html`, label: 'الإحصائيات', folder: 'points', page: 'statistics', icon: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>' },
        { href: `${base}points/operations.html`, label: 'سجل عمليات النقاط', folder: 'points', page: 'operations', icon: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>' },
        { href: `${base}points/withdrawals.html`, label: 'سجل سحب النقاط', folder: 'points', page: 'withdrawals', icon: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>' },
        { href: `${base}points/bank-transfers.html`, label: 'التحويلات البنكية', folder: 'points', page: 'bank-transfers', icon: '<path d="M3 21h18"/><path d="M3 7V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2"/><path d="M3 7h18v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/><path d="M5 21V11"/><path d="M19 21V11"/><path d="M12 11v10"/>' },
      ]
    },
    {
      id: 'developer',
      title: 'أدوات المطورين',
      icon: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
      items: [
        { href: `${base}developer/tools.html`, label: 'أدوات المطورين', folder: 'developer', page: 'tools', icon: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>' },
      ]
    },
    {
      id: 'system-management',
      title: 'ادارة النظام',
      icon: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
      items: [
        { href: `${base}system-management/managers.html`, label: 'مديري النظام', folder: 'system-management', page: 'managers', icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
        { href: `${base}system-management/subscription-plans.html`, label: 'الخطط', folder: 'system-management', page: 'subscription-plans', icon: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>' },
        { href: `${base}system-management/activity-log.html`, label: 'سجل النشاط', folder: 'system-management', page: 'activity-log', icon: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/>' },
      ]
    },
  ];

  // Auto-open the section that contains the active page
  sections.forEach(section => {
    if (section.items.some(item => isActive(item.folder, item.page))) {
      saveSectionState(section.id, true);
    }
  });

  let sectionsHtml = '';
  sections.forEach(section => {
    const isOpen = getSectionState(section.id) || section.items.some(item => isActive(item.folder, item.page));
    
    let itemsHtml = '';
    section.items.forEach(item => {
      itemsHtml += `
        <a href="${item.href}" class="nav-item ${isActive(item.folder, item.page)}">
          <svg class="nav-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${item.icon}</svg>
          <span class="nav-item-text">${item.label}</span>
        </a>`;
    });

    sectionsHtml += `
      <div class="nav-section ${isOpen ? 'open' : ''}" data-section="${section.id}">
        <button class="nav-section-header" onclick="toggleNavSection('${section.id}', this)">
          <div class="nav-section-header-right">
            <svg class="nav-section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${section.icon}</svg>
            <span class="nav-section-title">${section.title}</span>
          </div>
          <svg class="nav-section-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
        </button>
        <div class="nav-section-items">
          ${itemsHtml}
        </div>
      </div>`;
  });

  return `
    <div class="sidebar-header">
      <img src="${base}public/assets/WalaPlus.png" alt="WalaPlus" class="sidebar-logo">
      <button class="sidebar-toggle" id="sidebarToggle" title="طي القائمة">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="m15 18-6-6 6-6"/>
        </svg>
      </button>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section">
        <a href="${base}index.html" class="nav-item ${isActive('', 'index')}">
          <svg class="nav-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/>
            <rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>
          </svg>
          <span class="nav-item-text">الرئيسية</span>
        </a>
      </div>
      ${sectionsHtml}
      <div class="nav-section nav-section-logout">
        <a href="${base}auth/login.html" class="nav-item nav-item-logout">
          <svg class="nav-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>
          </svg>
          <span class="nav-item-text">تسجيل الخروج</span>
        </a>
      </div>
    </nav>
  `;
}

// Toggle nav section accordion
function toggleNavSection(sectionId, btn) {
  const section = btn.closest('.nav-section');
  const isOpen = section.classList.contains('open');
  section.classList.toggle('open');
  saveSectionState(sectionId, !isOpen);
}

// Make toggleNavSection globally accessible
window.toggleNavSection = toggleNavSection;

// Generate header HTML
function generateHeader() {
  const base = getBasePath();
  
  return `
    <div class="header-search">
      <input type="text" class="header-search-input" placeholder="بحث...">
      <svg class="header-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
      </svg>
    </div>
    <div class="header-actions">
      <button class="header-icon-btn" id="langToggle" title="English">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>
        </svg>
      </button>
      <button class="header-icon-btn" id="notificationsBtn" title="الإشعارات">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
        </svg>
        <span class="badge">3</span>
      </button>
      <div class="dropdown" id="userDropdown">
        <div class="header-user dropdown-trigger">
          <div class="header-user-avatar">م</div>
          <div class="header-user-info">
            <div class="header-user-name">محمد أحمد</div>
            <div class="header-user-role">مدير النظام</div>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </div>
        <div class="dropdown-menu">
          <a href="${base}account/profile.html" class="dropdown-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            الملف الشخصي
          </a>
          <a href="${base}account/notifications.html" class="dropdown-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            الإعدادات
          </a>
          <div class="dropdown-divider"></div>
          <a href="${base}auth/login.html" class="dropdown-item danger">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>
            </svg>
            تسجيل الخروج
          </a>
        </div>
      </div>
    </div>
  `;
}

// Initialize shared components
function initSharedComponents() {
  // Inject sidebar
  const sidebar = document.getElementById('sidebar');
  if (sidebar && !sidebar.querySelector('.sidebar-header')) {
    sidebar.innerHTML = generateSidebar();
  }

  // Inject header  
  const header = document.querySelector('.header');
  if (header && !header.querySelector('.header-search')) {
    header.innerHTML = generateHeader();
  }

  // Initialize sidebar toggle
  const sidebarToggle = document.getElementById('sidebarToggle');
  if (sidebarToggle) {
    const isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
    if (isCollapsed && sidebar) {
      sidebar.classList.add('collapsed');
    }
    
    sidebarToggle.addEventListener('click', function() {
      if (sidebar) {
        sidebar.classList.toggle('collapsed');
        localStorage.setItem('sidebarCollapsed', sidebar.classList.contains('collapsed'));
      }
    });
  }

  // Initialize dropdowns
  document.querySelectorAll('.dropdown').forEach(dropdown => {
    const trigger = dropdown.querySelector('.dropdown-trigger');
    if (trigger) {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelectorAll('.dropdown').forEach(d => {
          if (d !== dropdown) d.classList.remove('open');
        });
        dropdown.classList.toggle('open');
      });
    }
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('open'));
  });
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSharedComponents);
} else {
  initSharedComponents();
}

// Export for use in other modules
window.WalaPlusShared = {
  generateSidebar,
  generateHeader,
  initSharedComponents,
  getBasePath,
  getCurrentPage
};
