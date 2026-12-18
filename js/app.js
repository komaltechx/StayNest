// Shared SVG Icons & UI Helpers for Komal Sharma's StayNest Portal
(function () {
  const SVG_PATHS = {
    home: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    building: '<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M15 9h3a2 2 0 0 1 2 2v10M2 21h20M8 7h3M8 11h3M8 15h3"/>',
    heart: '<path d="M12 20.5s-7.5-4.7-9.2-9A5.2 5.2 0 0 1 12 6.6a5.2 5.2 0 0 1 9.2 4.9c-1.7 4.3-9.2 9-9.2 9z"/>',
    heartFill: '<path fill="currentColor" stroke="none" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5A5.5 5.5 0 0 1 7.5 3c1.74 0 3.41.81 4.5 2.09A5.99 5.99 0 0 1 16.5 3 5.5 5.5 0 0 1 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>',
    mapPin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/>',
    sliders: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/>',
    check: '<path d="M5 13l4 4L19 7"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14a5 5 0 0 1 5 5"/>',
    star: '<path fill="currentColor" stroke="none" d="M12 2l2.9 6.1L21.6 9l-4.9 4.7 1.2 6.7L12 17.2 6.1 20.4l1.2-6.7L2.4 9l6.7-.9L12 2z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    compare: '<path d="M16 3h5v5M21 3l-7 7M8 21H3v-5M3 21l7-7"/>',
    barChart: '<path d="M4 20h16M7 16v-5M12 16V7M17 16v-8"/>',
    eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.5"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    wifi: '<path d="M5 12.6a10 10 0 0 1 14 0M8.5 16.1a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/>',
    utensils: '<path d="M6 3v7a3 3 0 0 0 3 3v8M9 3v7M15 3v18M15 3c2.5 1.5 3.5 4.5 3.5 8H15"/>',
    laundry: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M8 7h2"/>',
    ac: '<path d="M12 2v20M4.9 7l14.2 10M19.1 7L4.9 17"/>',
    cctv: '<path d="M3 10l12-4 3 6-12 4zM14 16v4H7"/>',
    zap: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
    broom: '<path d="M5 19l8-8M14 4l6 6-4 4-6-6zM3 21l4-2"/>',
    car: '<path d="M5 17h14l-1.5-6h-11zM7 17v2M17 17v2"/>',
    flame: '<path d="M12 3c2.5 3 5 5.5 5 9a5 5 0 0 1-10 0c0-2.5 1.5-4.5 2.5-6 0 2 1.5 2.5 2.5 2z"/>',
    desk: '<path d="M3 10h18M5 10v9M19 10v9M9 10v4h6v-4"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'
  };

  function icon(name, size = 18, extraClass = '') {
    const path = SVG_PATHS[name] || SVG_PATHS.building;
    return `<svg class="sn-svg ${extraClass}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  }

  function escapeHtml(value) {
    const div = document.createElement('div');
    div.textContent = value === null || value === undefined ? '' : String(value);
    return div.innerHTML;
  }

  function formatCurrency(val) {
    return Number(val || 0).toLocaleString('en-IN');
  }

  function formatDate(iso, withTime = false) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    const opts = { month: 'short', day: 'numeric', year: 'numeric' };
    if (withTime) {
      opts.hour = '2-digit';
      opts.minute = '2-digit';
    }
    return d.toLocaleDateString('en-IN', opts);
  }

  function getQueryParams() {
    return new URLSearchParams(window.location.search);
  }

  function showToast(message, tone = 'success') {
    let region = document.getElementById('sn-toast-region');
    if (!region) {
      region = document.createElement('div');
      region.id = 'sn-toast-region';
      region.className = 'sn-toast-region';
      region.setAttribute('aria-live', 'polite');
      document.body.appendChild(region);
    }
    const toast = document.createElement('div');
    toast.className = `sn-toast ${tone === 'warning' ? 'warn' : tone === 'danger' ? 'danger' : ''}`;
    toast.innerHTML = `${icon(tone === 'warning' ? 'clock' : tone === 'danger' ? 'x' : 'check', 18)}<span>${escapeHtml(message)}</span>`;
    region.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3400);
  }

  function renderNavbar(activePage = '') {
    const mount = document.getElementById('navbar-mount');
    if (!mount) return;
    const user = window.StayNestStore.getCurrentUser();
    const savedCount = user ? window.StayNestStore.getInterestedIds().length : 0;
    const isDark = window.StayNestStore.getTheme() === 'dark';

    const authDesktop = user
      ? `<a href="add-property.html" class="btn btn-coral btn-sm btn-desktop-only">${icon('plus', 15)} List PG</a>
         <div class="sn-dropdown" id="user-menu-dropdown">
           <button type="button" class="sn-user-btn" id="user-menu-btn" aria-expanded="false" aria-haspopup="true">
             <span class="sn-avatar-dot">${escapeHtml(user.name.charAt(0).toUpperCase())}</span>
             <span>${escapeHtml(user.name)}</span>
           </button>
           <div class="sn-dropdown-menu" role="menu">
             <a href="profile.html" class="sn-dropdown-item" role="menuitem">${icon('user', 16)} Student Profile</a>
             <a href="interested.html" class="sn-dropdown-item" role="menuitem">${icon('heart', 16)} My Shortlist (${savedCount})</a>
             <a href="my-properties.html" class="sn-dropdown-item" role="menuitem">${icon('building', 16)} My Submissions</a>
             ${user.role === 'admin' ? `<div class="sn-dropdown-divider"></div><a href="admin/index.html" class="sn-dropdown-item" role="menuitem">${icon('shield', 16)} Admin Console</a>` : ''}
             <div class="sn-dropdown-divider"></div>
             <button type="button" class="sn-dropdown-item text-coral" data-action="logout" role="menuitem">${icon('logout', 16)} Sign Out</button>
           </div>
         </div>`
      : `<a href="login.html" class="btn btn-outline btn-sm btn-desktop-only">Sign In</a>
         <a href="signup.html" class="btn btn-primary btn-sm btn-desktop-only">Join Free</a>`;

    mount.innerHTML = `
      <a href="#main-content" class="skip-link">Skip to main content</a>
      <header class="sn-navbar">
        <div class="container sn-nav-inner">
          <a href="index.html" class="sn-brand" aria-label="StayNest Campus Living Home">
            <img src="images/logo/${isDark ? 'logo-light.svg' : 'logo.svg'}" alt="StayNest Campus Living">
          </a>

          <nav aria-label="Main Navigation">
            <ul class="sn-nav-links">
              <li><a href="index.html" class="sn-nav-link ${activePage === 'index.html' ? 'active' : ''}">${icon('home', 16)} Home</a></li>
              <li><a href="properties.html" class="sn-nav-link ${activePage === 'properties.html' ? 'active' : ''}">${icon('building', 16)} Browse Stays</a></li>
              <li>
                <a href="interested.html" class="sn-nav-link ${activePage === 'interested.html' ? 'active' : ''}">
                  ${icon('heart', 16)} Shortlist
                  ${user ? `<span class="sn-count-pill" id="nav-shortlist-count">${savedCount}</span>` : ''}
                </a>
              </li>
              ${user ? `<li><a href="my-properties.html" class="sn-nav-link ${activePage === 'my-properties.html' ? 'active' : ''}">${icon('list', 16)} My PGs</a></li>` : ''}
            </ul>
          </nav>

          <div class="sn-nav-actions">
            <button type="button" class="sn-icon-btn" id="theme-toggle-btn" aria-label="Switch light or dark theme" title="Toggle theme">
              ${icon(isDark ? 'sun' : 'moon', 18)}
            </button>
            ${authDesktop}
            <button type="button" class="sn-icon-btn sn-mobile-toggle" id="mobile-nav-btn" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Toggle navigation menu">
              ${icon('menu', 20)}
            </button>
          </div>
        </div>

        <div class="sn-nav-drawer" id="mobile-drawer">
          <a href="index.html" class="sn-nav-link ${activePage === 'index.html' ? 'active' : ''}">${icon('home', 16)} Home</a>
          <a href="properties.html" class="sn-nav-link ${activePage === 'properties.html' ? 'active' : ''}">${icon('building', 16)} Browse Stays</a>
          <a href="interested.html" class="sn-nav-link ${activePage === 'interested.html' ? 'active' : ''}">${icon('heart', 16)} Shortlist ${user ? `(${savedCount})` : ''}</a>
          ${user ? `
            <a href="add-property.html" class="sn-nav-link">${icon('plus', 16)} List a PG</a>
            <a href="my-properties.html" class="sn-nav-link">${icon('list', 16)} My Submissions</a>
            <a href="profile.html" class="sn-nav-link">${icon('user', 16)} Profile</a>
            ${user.role === 'admin' ? `<a href="admin/index.html" class="sn-nav-link">${icon('shield', 16)} Admin Console</a>` : ''}
            <button type="button" class="btn btn-danger-outline btn-sm" data-action="logout">${icon('logout', 16)} Sign Out</button>
          ` : `
            <div class="flex gap-2" style="padding-top:8px;">
              <a href="login.html" class="btn btn-outline btn-sm" style="flex:1;">Sign In</a>
              <a href="signup.html" class="btn btn-primary btn-sm" style="flex:1;">Join Free</a>
            </div>
          `}
        </div>
      </header>`;

    bindNavbarInteractions(activePage);
    renderCompareTray();
  }

  function bindNavbarInteractions(activePage) {
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const next = window.StayNestStore.getTheme() === 'dark' ? 'light' : 'dark';
        window.StayNestStore.setTheme(next);
        renderNavbar(activePage);
        window.dispatchEvent(new CustomEvent('staynest:themeChanged', { detail: { theme: next } }));
      });
    }

    const mobBtn = document.getElementById('mobile-nav-btn');
    const drawer = document.getElementById('mobile-drawer');
    if (mobBtn && drawer) {
      mobBtn.addEventListener('click', () => {
        const open = drawer.classList.toggle('open');
        mobBtn.setAttribute('aria-expanded', String(open));
      });
    }

    const dropWrap = document.getElementById('user-menu-dropdown');
    const dropBtn = document.getElementById('user-menu-btn');
    if (dropWrap && dropBtn) {
      dropBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = dropWrap.classList.toggle('open');
        dropBtn.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('click', () => {
        dropWrap.classList.remove('open');
        dropBtn.setAttribute('aria-expanded', 'false');
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          dropWrap.classList.remove('open');
          dropBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById('footer-mount');
    if (!mount) return;
    mount.innerHTML = `
      <footer class="sn-footer">
        <div class="container">
          <div class="sn-footer-grid">
            <div>
              <img src="images/logo/logo-light.svg" alt="StayNest Campus Living" style="height:44px; width:auto; margin-bottom:14px;">
              <p style="font-size:14px; line-height:1.65; max-width:34ch;">
                Zero-brokerage student PG &amp; hostel discovery portal designed around verified photos, clear monthly pricing, and safety-first moderation.
              </p>
            </div>
            <div>
              <h4>Campus Hubs</h4>
              <ul>
                <li><a href="properties.html?city=Lucknow">Lucknow Stays</a></li>
                <li><a href="properties.html?city=Delhi">Delhi University Belt</a></li>
                <li><a href="properties.html?city=Noida">Noida Sector 62</a></li>
                <li><a href="properties.html?city=Bangalore">Bangalore Corridors</a></li>
              </ul>
            </div>
            <div>
              <h4>Student Tools</h4>
              <ul>
                <li><a href="properties.html">Filter Directory</a></li>
                <li><a href="interested.html">Saved Shortlist</a></li>
                <li><a href="add-property.html">List a PG Property</a></li>
                <li><a href="login.html">Portal Login</a></li>
              </ul>
            </div>
            <div>
              <h4>Academic Project</h4>
              <ul>
                <li>BCA Industrial Training (NBCA-308P)</li>
                <li>City College of Management, Lucknow</li>
                <li>Developer: Komal Sharma</li>
                <li>Supervisor: Mr. Danish Khan</li>
              </ul>
            </div>
          </div>
          <div class="sn-footer-bottom">
            <span>&copy; 2026 StayNest Campus Living — Crafted with Pure HTML5, CSS3 &amp; Vanilla JS</span>
            <span>Session 2026–27 | University of Lucknow Curriculum</span>
          </div>
        </div>
      </footer>`;
  }

  function renderPortalTabs(activeFile) {
    const mount = document.getElementById('portal-tabs-mount');
    if (!mount) return;
    const tabs = [
      { href: 'profile.html', label: 'My Profile', icon: 'user' },
      { href: 'interested.html', label: 'Shortlist', icon: 'heart' },
      { href: 'my-properties.html', label: 'My Submissions', icon: 'list' },
      { href: 'add-property.html', label: 'Submit New PG', icon: 'plus' }
    ];
    mount.innerHTML = `<nav class="portal-nav" aria-label="Student Account Workspace">
      ${tabs.map((t) => `<a href="${t.href}" class="portal-tab ${activeFile === t.href ? 'active' : ''}">${icon(t.icon, 16)} ${t.label}</a>`).join('')}
    </nav>`;
  }

  function renderAdminSidebar(activePage, title) {
    const user = window.StayNestStore.getCurrentUser();
    const sidebar = document.getElementById('admin-sidebar');
    const topbar = document.getElementById('admin-topbar');
    if (sidebar) {
      sidebar.innerHTML = `
        <div class="admin-sidebar-brand">
          <a href="../index.html"><img src="../images/logo/logo-light.svg" alt="StayNest"></a>
          <button type="button" class="btn btn-sm btn-ghost sn-mobile-toggle" id="admin-close-btn" style="color:#fff;" aria-label="Close sidebar">${icon('x', 18)}</button>
        </div>
        <div style="font-size:11px; font-weight:800; letter-spacing:0.08em; text-transform:uppercase; color:#94A3B8; padding-inline:14px;">Moderation Suite</div>
        <ul class="admin-nav-list">
          <li><a href="index.html" class="admin-nav-link ${activePage === 'index.html' ? 'active' : ''}">${icon('barChart', 18)} Dashboard &amp; Queue</a></li>
          <li><a href="properties.html" class="admin-nav-link ${activePage === 'properties.html' ? 'active' : ''}">${icon('building', 18)} All Listings</a></li>
          <li><a href="users.html" class="admin-nav-link ${activePage === 'users.html' ? 'active' : ''}">${icon('users', 18)} Users Directory</a></li>
        </ul>
        <div style="margin-top:auto; display:grid; gap:8px;">
          <a href="../index.html" class="admin-nav-link">${icon('home', 18)} View Public Site</a>
          <button type="button" class="admin-nav-link" style="background:rgba(185,28,28,0.22); border:0; color:#FCA5A5; cursor:pointer;" data-action="admin-logout">${icon('logout', 18)} Sign Out</button>
        </div>`;
    }
    if (topbar) {
      const isDark = window.StayNestStore.getTheme() === 'dark';
      topbar.innerHTML = `
        <div class="flex gap-3" style="align-items:center;">
          <button type="button" class="sn-icon-btn sn-mobile-toggle" id="admin-menu-btn" aria-label="Open admin navigation">${icon('menu', 19)}</button>
          <div>
            <h1 style="font-size:1.15rem; margin:0; font-weight:800;">${escapeHtml(title)}</h1>
            <div style="font-size:12px; color:var(--ink-muted);">Role-Protected Governance Console</div>
          </div>
        </div>
        <div class="flex gap-2" style="align-items:center;">
          <button type="button" class="sn-icon-btn" id="admin-theme-btn" aria-label="Switch theme">${icon(isDark ? 'sun' : 'moon', 17)}</button>
          <span class="badge badge-teal">${icon('shield', 14)} ${user ? escapeHtml(user.name) : 'Admin'}</span>
        </div>`;

      const menuBtn = document.getElementById('admin-menu-btn');
      const closeBtn = document.getElementById('admin-close-btn');
      if (menuBtn && sidebar) menuBtn.addEventListener('click', () => sidebar.classList.add('open'));
      if (closeBtn && sidebar) closeBtn.addEventListener('click', () => sidebar.classList.remove('open'));
      const tBtn = document.getElementById('admin-theme-btn');
      if (tBtn) {
        tBtn.addEventListener('click', () => {
          const next = window.StayNestStore.getTheme() === 'dark' ? 'light' : 'dark';
          window.StayNestStore.setTheme(next);
          renderAdminSidebar(activePage, title);
          window.dispatchEvent(new CustomEvent('staynest:themeChanged', { detail: { theme: next } }));
        });
      }
    }
  }

  function renderPropertyCard(prop, options = {}) {
    const compareIds = window.StayNestStore.getCompareIds();
    const isCompared = compareIds.includes(prop.id);
    const genderBadgeClass = prop.gender === 'Female' ? 'badge-coral' : prop.gender === 'Male' ? 'badge-teal' : 'badge-neutral';
    const topAmenities = (prop.amenities || []).slice(0, 3);
    const extraCount = Math.max(0, (prop.amenities || []).length - 3);

    return `
      <article class="pg-card" data-prop-card="${prop.id}">
        <div class="pg-card-media">
          <a href="property-details.html?id=${prop.id}" aria-label="View details for ${escapeHtml(prop.name)}">
            <img src="${escapeHtml(prop.image)}" alt="${escapeHtml(prop.name)} in ${escapeHtml(prop.city)}" loading="lazy" onerror="this.onerror=null;this.src='images/properties/property-01-main.jpg';">
          </a>
          <div class="pg-badge-row">
            <span class="badge badge-glass">${icon('star', 13)} ${prop.rating ? prop.rating.toFixed(1) : 'New'}</span>
            <button type="button"
              class="pg-heart-btn btn-interest ${prop.is_interested ? 'saved' : ''}"
              data-property-id="${prop.id}"
              data-interested="${prop.is_interested ? 'true' : 'false'}"
              aria-pressed="${prop.is_interested ? 'true' : 'false'}"
              aria-label="${prop.is_interested ? 'Remove from shortlist' : 'Save to shortlist'}">
              ${icon(prop.is_interested ? 'heartFill' : 'heart', 18)}
            </button>
          </div>
        </div>

        <div class="pg-card-body">
          <div class="pg-meta-top">
            <span style="display:inline-flex;align-items:center;gap:4px;">${icon('mapPin', 14)} ${escapeHtml(prop.city)}</span>
            <span class="badge ${genderBadgeClass}">${escapeHtml(prop.gender)} PG</span>
          </div>
          <h3 class="pg-title">
            <a href="property-details.html?id=${prop.id}" style="color:inherit;">${escapeHtml(prop.name)}</a>
          </h3>
          <p class="pg-address" title="${escapeHtml(prop.address)}">${escapeHtml(prop.address)}</p>

          <div class="pg-amenities">
            ${topAmenities.map((a) => `<span class="pg-amenity-tag">${icon(a.icon, 13)} ${escapeHtml(a.name)}</span>`).join('')}
            ${extraCount > 0 ? `<span class="pg-amenity-tag">+${extraCount} more</span>` : ''}
          </div>

          <div class="pg-card-footer">
            <div class="pg-price">&#8377;${formatCurrency(prop.price)} <small>/mo</small></div>
            <div class="flex gap-2">
              ${options.showCompare !== false ? `
                <button type="button" class="btn btn-outline btn-sm btn-compare ${isCompared ? 'badge-teal' : ''}" data-compare-id="${prop.id}" aria-pressed="${isCompared ? 'true' : 'false'}">
                  ${icon('compare', 14)} ${isCompared ? 'Added' : 'Compare'}
                </button>` : ''}
              <a href="property-details.html?id=${prop.id}" class="btn btn-primary btn-sm">Details</a>
            </div>
          </div>
        </div>
      </article>`;
  }

  function renderCompareTray() {
    let tray = document.getElementById('sn-compare-tray');
    const items = window.StayNestStore.getComparedProperties();
    if (!items.length) {
      if (tray) tray.remove();
      return;
    }
    if (!tray) {
      tray = document.createElement('div');
      tray.id = 'sn-compare-tray';
      tray.className = 'sn-compare-tray';
      document.body.appendChild(tray);
    }
    tray.innerHTML = `
      <span style="font-size:13.5px;font-weight:700;">${icon('compare', 16)} ${items.length}/3 Stays Selected</span>
      <button type="button" class="btn btn-coral btn-sm" id="btn-open-compare">Compare Now</button>
      <button type="button" class="btn btn-ghost btn-sm" id="btn-clear-compare" style="color:#E2E8F0;" aria-label="Clear comparison selection">${icon('x', 16)}</button>`;

    document.getElementById('btn-open-compare').onclick = openCompareModal;
    document.getElementById('btn-clear-compare').onclick = () => {
      window.StayNestStore.clearCompare();
      document.querySelectorAll('.btn-compare').forEach((btn) => {
        btn.classList.remove('badge-teal');
        btn.setAttribute('aria-pressed', 'false');
        btn.innerHTML = `${icon('compare', 14)} Compare`;
      });
      renderCompareTray();
    };
  }

  function openCompareModal() {
    const items = window.StayNestStore.getComparedProperties();
    if (!items.length) return;
    const allAmenities = window.StayNestStore.getAmenities().slice(0, 6);

    const backdrop = document.createElement('div');
    backdrop.className = 'sn-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'compare-modal-title');
    backdrop.innerHTML = `
      <div class="sn-modal">
        <div class="flex-between" style="margin-bottom:18px;">
          <div>
            <h2 id="compare-modal-title" style="margin:0;font-size:1.35rem;">Side-by-Side Accommodation Comparison</h2>
            <p class="text-muted" style="margin:4px 0 0;font-size:13.5px;">Comparing rent, location, category, rating, and top amenities</p>
          </div>
          <button type="button" class="sn-icon-btn" id="close-compare-modal" aria-label="Close comparison dialog">${icon('x', 18)}</button>
        </div>
        <div class="table-wrap">
          <table class="sn-table">
            <thead>
              <tr>
                <th>Attribute</th>
                ${items.map((p) => `<th><a href="property-details.html?id=${p.id}">${escapeHtml(p.name)}</a></th>`).join('')}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>City</strong></td>
                ${items.map((p) => `<td>${escapeHtml(p.city)}</td>`).join('')}
              </tr>
              <tr>
                <td><strong>Monthly Rent</strong></td>
                ${items.map((p) => `<td class="font-mono"><strong>&#8377;${formatCurrency(p.price)}</strong>/mo</td>`).join('')}
              </tr>
              <tr>
                <td><strong>Residency Type</strong></td>
                ${items.map((p) => `<td><span class="badge badge-teal">${escapeHtml(p.gender)}</span></td>`).join('')}
              </tr>
              <tr>
                <td><strong>Verified Rating</strong></td>
                ${items.map((p) => `<td>${p.rating ? `${p.rating.toFixed(1)} / 5.0` : 'New'}</td>`).join('')}
              </tr>
              ${allAmenities.map((am) => `
                <tr>
                  <td>${escapeHtml(am.name)}</td>
                  ${items.map((p) => {
                    const has = (p.amenityIds || []).includes(am.id);
                    return `<td>${has ? `<span class="text-teal" style="font-weight:700;">${icon('check', 15)} Included</span>` : `<span class="text-muted">No</span>`}</td>`;
                  }).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>`;

    const close = () => backdrop.remove();
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
    document.body.appendChild(backdrop);
    document.getElementById('close-compare-modal').onclick = close;
  }

  // Generative SVG Bar Chart (Rent & Inventory by City)
  function renderCityRentChart(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const stats = window.StayNestStore.getCityAnalytics();
    const maxAvg = Math.max(...stats.map((s) => s.avgPrice), 15000);
    const w = 680;
    const h = 260;
    const padL = 56;
    const padR = 24;
    const padB = 42;
    const padT = 28;
    const chartH = h - padB - padT;
    const colW = (w - padL - padR) / stats.length;

    const bars = stats.map((s, idx) => {
      const barH = Math.round((s.avgPrice / maxAvg) * chartH);
      const x = Math.round(padL + idx * colW + colW * 0.2);
      const bw = Math.round(colW * 0.6);
      const y = h - padB - barH;
      const fill = idx % 2 === 0 ? 'var(--brand-teal)' : 'var(--accent-coral)';
      return `
        <g>
          <rect x="${x}" y="${y}" width="${bw}" height="${barH}" rx="8" fill="${fill}" opacity="0.92"></rect>
          <text x="${x + bw / 2}" y="${y - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink-primary)">&#8377;${formatCurrency(s.avgPrice)}</text>
          <text x="${x + bw / 2}" y="${h - 20}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink-secondary)">${escapeHtml(s.city)}</text>
          <text x="${x + bw / 2}" y="${h - 5}" text-anchor="middle" font-size="11" fill="var(--ink-muted)">${s.count} ${s.count === 1 ? 'stay' : 'stays'}</text>
        </g>`;
    }).join('');

    el.innerHTML = `
      <svg class="chart-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Average monthly PG rent across 6 Indian student cities">
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="var(--border-strong)" stroke-width="1"/>
        <line x1="${padL}" y1="${h - padB}" x2="${w - 16}" y2="${h - padB}" stroke="var(--border-strong)" stroke-width="1"/>
        <text x="8" y="${padT + 8}" font-size="11" fill="var(--ink-muted)">&#8377;${formatCurrency(maxAvg)}</text>
        <text x="8" y="${padT + chartH / 2}" font-size="11" fill="var(--ink-muted)">&#8377;${formatCurrency(Math.round(maxAvg / 2))}</text>
        <text x="20" y="${h - padB}" font-size="11" fill="var(--ink-muted)">&#8377;0</text>
        ${bars}
      </svg>`;
  }

  // Global Delegated Handlers for Shortlist, Compare, Logout
  document.addEventListener('click', (e) => {
    const logoutBtn = e.target.closest('[data-action="logout"]');
    if (logoutBtn) {
      e.preventDefault();
      window.StayNestStore.logout();
      window.location.href = 'index.html?logged_out=1';
      return;
    }

    const adminLogout = e.target.closest('[data-action="admin-logout"]');
    if (adminLogout) {
      e.preventDefault();
      window.StayNestStore.logout();
      window.location.href = '../login.html?logged_out=1';
      return;
    }

    const interestBtn = e.target.closest('.btn-interest');
    if (interestBtn) {
      e.preventDefault();
      e.stopPropagation();
      const pid = interestBtn.dataset.propertyId;
      const res = window.StayNestStore.toggleInterest(pid);
      if (res.require_login) {
        showToast(res.message, 'warning');
        return;
      }
      if (res.success) {
        const saved = res.interested;
        document.querySelectorAll(`.btn-interest[data-property-id="${pid}"]`).forEach((btn) => {
          btn.dataset.interested = saved ? 'true' : 'false';
          btn.setAttribute('aria-pressed', saved ? 'true' : 'false');
          btn.setAttribute('aria-label', saved ? 'Remove from shortlist' : 'Save to shortlist');
          btn.classList.toggle('saved', saved);
          if (btn.id === 'btn-details-interest') {
            btn.className = saved ? 'btn btn-danger btn-interest' : 'btn btn-outline btn-interest';
            btn.innerHTML = `${icon(saved ? 'heartFill' : 'heart', 17)} <span>${saved ? 'Shortlisted in Your List' : 'Save to Shortlist'}</span>`;
          } else {
            btn.innerHTML = icon(saved ? 'heartFill' : 'heart', 18);
          }
        });
        const countEl = document.getElementById('nav-shortlist-count');
        if (countEl) countEl.textContent = String(window.StayNestStore.getInterestedIds().length);
        showToast(saved ? 'Saved to your shortlist.' : 'Removed from your shortlist.');
        window.dispatchEvent(new CustomEvent('staynest:shortlistChanged', { detail: { propertyId: Number(pid), interested: saved } }));
      }
      return;
    }

    const compareBtn = e.target.closest('.btn-compare');
    if (compareBtn) {
      e.preventDefault();
      const pid = compareBtn.dataset.compareId;
      const res = window.StayNestStore.toggleCompare(pid);
      if (!res.success) {
        showToast(res.message, 'warning');
        return;
      }
      document.querySelectorAll(`.btn-compare[data-compare-id="${pid}"]`).forEach((btn) => {
        btn.classList.toggle('badge-teal', res.added);
        btn.setAttribute('aria-pressed', res.added ? 'true' : 'false');
        btn.innerHTML = `${icon('compare', 14)} ${res.added ? 'Added' : 'Compare'}`;
      });
      renderCompareTray();
      showToast(res.added ? 'Added to comparison tray.' : 'Removed from comparison tray.');
    }
  });

  window.StayNestIcons = { svg: icon };
  window.StayNestUI = {
    escapeHtml,
    formatCurrency,
    formatDate,
    getQueryParams,
    showToast,
    renderNavbar,
    renderFooter,
    renderPortalTabs,
    renderAdminSidebar,
    renderPropertyCard,
    renderCompareTray,
    openCompareModal,
    renderCityRentChart
  };
})();
