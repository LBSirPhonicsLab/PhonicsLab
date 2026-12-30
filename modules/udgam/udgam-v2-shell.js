/* =====================================================================
   udgam-v2-shell.js — Zero-Breaking 6-View Clean Executive App Shell
   Reorganizes UDGAM Dashboard into 6 focused, non-crowded workspace
   tabs WITHOUT renaming or deleting any legacy ID, class, or handler.
   ===================================================================== */
(function () {
  if (window.__UDGAM_V2_SHELL__) return;
  window.__UDGAM_V2_SHELL__ = true;

  const VIEWS = [
    { id: 'overview', icon: '📊', label: 'Overview' },
    { id: 'teachers', icon: '👥', label: 'Teachers' },
    { id: 'map', icon: '🗺️', label: 'UP Map' },
    { id: 'audit', icon: '✅', label: 'Data Check' },
    { id: 'media', icon: '🎬', label: 'Content & Media' },
    { id: 'tools', icon: '⚙️', label: 'Tools & Actions' },
    { id: 'all', icon: '⊞', label: 'Full View' }
  ];

  function tagContainers() {
    const content = document.querySelector('main.content-col');
    if (!content) return null;

    // 1. Tag direct major cards non-destructively with data-udgam-view
    const chartBox = document.getElementById('chart-card-box');
    const mapBox = document.querySelector('.mandals-map-box');
    const profileBox = document.getElementById('teacher-profile-card');
    const tableBox = document.getElementById('innovations-table-container');

    if (chartBox) chartBox.setAttribute('data-udgam-view', 'overview');
    if (mapBox) mapBox.setAttribute('data-udgam-view', 'map');
    if (profileBox) profileBox.setAttribute('data-udgam-view', 'teachers');
    if (tableBox) tableBox.setAttribute('data-udgam-view', 'teachers');

    // Top row: KPI strip -> overview, Content Upload box -> media
    const topRow = content.firstElementChild;
    if (topRow && topRow.children && topRow.children.length >= 2) {
      topRow.children[0].setAttribute('data-udgam-view', 'overview');
      topRow.children[1].setAttribute('data-udgam-view', 'media');
    }

    // Bottom row: Data Check -> audit, Quick Actions -> tools
    const bottomRow = document.querySelector('.bottom-row-grid');
    if (bottomRow) {
      const boxes = [...bottomRow.children];
      boxes.forEach((b) => {
        if (b === tableBox) return;
        const txt = (b.textContent || '');
        if (/Data Check|डेटा जाँच/i.test(txt)) b.setAttribute('data-udgam-view', 'audit');
        else if (/Quick Action|त्वरित कार्य/i.test(txt)) b.setAttribute('data-udgam-view', 'tools');
      });
    }

    // Collapsible toolbar: keep subheader ultra-clean with a "More Tools ▾" toggle
    const subStrip = document.querySelector('.poster-subheader-strip');
    const subActions = subStrip ? subStrip.querySelector('.subheader-actions') : null;
    if (subStrip && subActions && !document.getElementById('udgamMoreToolsBtn')) {
      subStrip.classList.add('is-tools-collapsed');
      const titleBar = subStrip.querySelector('.subheader-title');
      if (titleBar) {
        const toggleBtn = document.createElement('button');
        toggleBtn.id = 'udgamMoreToolsBtn';
        toggleBtn.type = 'button';
        toggleBtn.className = 'udgam-more-tools-btn';
        toggleBtn.innerHTML = '⚡ All Tools ▾';
        toggleBtn.addEventListener('click', () => {
          const collapsed = subStrip.classList.toggle('is-tools-collapsed');
          toggleBtn.innerHTML = collapsed ? '⚡ All Tools ▾' : '✕ Hide Tools';
        });
        titleBar.appendChild(toggleBtn);
      }
    }

    return content;
  }

  function buildTabBar(content) {
    if (document.getElementById('udgamV2TabBar')) return;
    const bar = document.createElement('div');
    bar.id = 'udgamV2TabBar';
    bar.className = 'udgam-v2-tabbar';
    bar.setAttribute('role', 'tablist');
    bar.setAttribute('aria-label', 'UDGAM Workspace Views');

    VIEWS.forEach((v) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'udgam-v2-tab';
      btn.setAttribute('data-view-target', v.id);
      btn.setAttribute('role', 'tab');
      btn.innerHTML = `<span class="udgam-v2-ico">${v.icon}</span><span>${v.label}</span>`;
      btn.addEventListener('click', () => setView(v.id));
      bar.appendChild(btn);
    });

    content.insertBefore(bar, content.firstChild);
  }

  function setView(viewId) {
    const valid = VIEWS.some((v) => v.id === viewId) ? viewId : 'overview';
    document.body.setAttribute('data-udgam-active-view', valid);

    document.querySelectorAll('#udgamV2TabBar .udgam-v2-tab').forEach((btn) => {
      const active = btn.getAttribute('data-view-target') === valid;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    try { localStorage.setItem('udgam_v2_active_view', valid); } catch (e) {}

    // Trigger resize so Leaflet UP Map & Chart.js recalculate full width cleanly!
    setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
      ['leafletMap', 'upMap', 'dashboardMap', 'googleMapInstance'].forEach((k) => {
        if (window[k] && typeof window[k].invalidateSize === 'function') {
          window[k].invalidateSize();
        }
      });
    }, 150);
  }

  window.UdgamShell = { setView };

  function organizeSidebar() {
    const ul = document.querySelector('.sidebar-menu-list');
    if (!ul || ul.getAttribute('data-v2-grouped') === 'true') return;
    ul.setAttribute('data-v2-grouped', 'true');

    const items = [...ul.querySelectorAll(':scope > li.sidebar-menu-item')];
    if (items.length < 6) return;

    const groups = [
      { id: 'core', label: 'Core Views', open: true, list: [] },
      { id: 'teachers', label: 'Teachers & Search', open: false, list: [] },
      { id: 'media', label: 'Media & Portals', open: false, list: [] },
      { id: 'reports', label: 'Reports & Audit', open: false, list: [] }
    ];

    items.forEach((li) => {
      const txt = (li.textContent || '').toLowerCase();
      const dv = (li.getAttribute('data-view') || '').toLowerCase();
      if (['dashboard', 'teacher-profile', 'teacher-list', 'data-check', '75-districts'].includes(dv)) {
        groups[0].list.push(li);
      } else if (dv === 'master-data' || dv === 'district-teacher-lists' || txt.includes('खोज') || txt.includes('प्रोफ़ाइल स्टूडियो') || txt.includes('नया शिक्षक')) {
        groups[1].list.push(li);
      } else if (txt.includes('youtube') || txt.includes('सामग्री') || txt.includes('लिंक पेस्ट') || txt.includes('live')) {
        groups[2].list.push(li);
      } else {
        groups[3].list.push(li);
      }
    });

    const wrap = document.createElement('div');
    wrap.className = 'udgam-sb-groups';

    groups.forEach((g) => {
      if (!g.list.length) return;
      const details = document.createElement('details');
      details.className = 'udgam-sb-acc';
      if (g.open) details.open = true;

      const summary = document.createElement('summary');
      summary.className = 'udgam-sb-acc-head';
      summary.innerHTML = `<span>${g.label}</span><span class="udgam-sb-count">${g.list.length}</span>`;

      const listEl = document.createElement('ul');
      listEl.className = 'sidebar-menu-list udgam-sb-acc-list';
      g.list.forEach((li) => listEl.appendChild(li));

      details.appendChild(summary);
      details.appendChild(listEl);
      wrap.appendChild(details);
    });

    ul.replaceWith(wrap);
  }

  function init() {
    const content = tagContainers();
    if (!content) return;
    buildTabBar(content);
    organizeSidebar();

    // Bridge sidebar menu clicks gently to relevant views without blocking native handlers
    const sidebar = document.querySelector('.sidebar-col');
    if (sidebar) {
      sidebar.addEventListener('click', (e) => {
        const item = e.target && e.target.closest ? e.target.closest('a, button, li') : null;
        if (!item) return;
        const t = (item.textContent || '').toLowerCase();
        if (t.includes('dashboard')) setView('overview');
        else if (t.includes('teacher list') || t.includes('teacher profile')) setView('teachers');
        else if (t.includes('data check')) setView('audit');
        else if (t.includes('report')) setView('tools');
      });
    }

    // Default to clean Overview (or user's last selected tab)
    let saved = 'overview';
    try { saved = localStorage.getItem('udgam_v2_active_view') || 'overview'; } catch (e) {}
    setView(saved);
    setupMobileDrawer();
    setupCollapsibleMap();
    setupTeacherToolbar();
  }

  function setupTeacherToolbar() {
    const body = document.querySelector('#teacher-profile-card .profile-scroll-body');
    if (!body || document.getElementById('udgamTeacherSelectorsRow')) return;

    // 1. Group District + Teacher dropdowns + Roster/PDF buttons into ONE clean horizontal bar!
    const distSel = document.getElementById('profile-district-select');
    const teacherSel = document.getElementById('profile-teacher-quick-select');
    const rosterBtn = document.getElementById('btn-toggle-district-roster');

    if (distSel && teacherSel) {
      const distBox = distSel.parentElement;
      const teacherBox = teacherSel.parentElement;
      const row = document.createElement('div');
      row.id = 'udgamTeacherSelectorsRow';
      row.className = 'udgam-prof-selectors-row';
      body.insertBefore(row, body.firstChild);
      row.appendChild(distBox);
      row.appendChild(teacherBox);
      if (rosterBtn && rosterBtn.parentElement) {
        const actionsWrap = rosterBtn.parentElement;
        actionsWrap.classList.add('udgam-prof-roster-actions');
        row.appendChild(actionsWrap);
      }
    }

    // 2. Group all bottom profile action buttons into ONE neat compact executive strip!
    const innerGrid = body.querySelector('.profile-inner-grid');
    if (innerGrid && !document.getElementById('udgamProfileActionBar')) {
      const bar = document.createElement('div');
      bar.id = 'udgamProfileActionBar';
      bar.className = 'udgam-prof-action-bar';

      const trailing = [];
      let el = innerGrid.nextElementSibling;
      while (el) {
        const next = el.nextElementSibling;
        if (el.querySelector && el.querySelector('button, a')) {
          el.querySelectorAll('button, a').forEach((item) => trailing.push(item));
          el.remove();
        } else if (el.tagName === 'BUTTON' || el.tagName === 'A') {
          trailing.push(el);
        }
        el = next;
      }

      if (trailing.length) {
        trailing.forEach((btn) => {
          btn.classList.add('udgam-prof-action-pill');
          bar.appendChild(btn);
        });
        innerGrid.after(bar);
      }
    }
  }

  function setupCollapsibleMap() {
    const mapBox = document.querySelector('.mandals-map-box');
    const mapHeader = mapBox ? mapBox.querySelector('.dash-box-header') : null;
    if (!mapBox || !mapHeader || document.getElementById('udgamMapCollapseBtn')) return;

    const btn = document.createElement('button');
    btn.id = 'udgamMapCollapseBtn';
    btn.type = 'button';
    btn.className = 'udgam-map-collapse-btn';

    function applyState(collapsed) {
      mapBox.classList.toggle('is-map-collapsed', collapsed);
      btn.textContent = collapsed ? '▼ मैप दिखाएँ' : '▲ मैप छुपाएँ';
      btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      try { localStorage.setItem('udgam_map_collapsed', collapsed ? '1' : '0'); } catch (e) {}
      if (!collapsed) {
        setTimeout(() => {
          window.dispatchEvent(new Event('resize'));
          ['leafletMap', 'upMap', 'dashboardMap', 'googleMapInstance'].forEach((k) => {
            if (window[k] && typeof window[k].invalidateSize === 'function') {
              window[k].invalidateSize();
            }
          });
        }, 160);
      }
    }

    btn.addEventListener('click', () => {
      applyState(!mapBox.classList.contains('is-map-collapsed'));
    });

    const rightControls = mapHeader.children[1] || mapHeader;
    rightControls.appendChild(btn);

    let savedCollapsed = false;
    try { savedCollapsed = localStorage.getItem('udgam_map_collapsed') === '1'; } catch (e) {}
    applyState(savedCollapsed);
  }

  function setupMobileDrawer() {
    const sidebar = document.querySelector('.sidebar-col');
    const tabBar = document.getElementById('udgamV2TabBar');
    if (!sidebar || !tabBar || document.getElementById('udgamMobileMenuBtn')) return;

    // Backdrop for mobile drawer
    const backdrop = document.createElement('div');
    backdrop.id = 'udgamMobileBackdrop';
    backdrop.className = 'udgam-mob-backdrop';
    document.body.appendChild(backdrop);

    // Compact close button inside sidebar (visible only on mobile)
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'udgam-mob-close';
    closeBtn.innerHTML = '✕ Close Menu &amp; Filters';
    sidebar.insertBefore(closeBtn, sidebar.firstChild);

    // Trigger button placed right at the front of the tab bar (visible only on mobile)
    const menuBtn = document.createElement('button');
    menuBtn.type = 'button';
    menuBtn.id = 'udgamMobileMenuBtn';
    menuBtn.className = 'udgam-mob-menu-btn';
    menuBtn.innerHTML = '☰ Menu';
    tabBar.insertBefore(menuBtn, tabBar.firstChild);

    function setOpen(open) {
      document.body.classList.toggle('udgam-mob-nav-open', open);
    }

    menuBtn.addEventListener('click', () => setOpen(true));
    closeBtn.addEventListener('click', () => setOpen(false));
    backdrop.addEventListener('click', () => setOpen(false));

    // Auto-close mobile drawer when user clicks a menu item link
    sidebar.addEventListener('click', (e) => {
      if (window.innerWidth <= 900 && e.target.closest('li.sidebar-menu-item')) {
        setTimeout(() => setOpen(false), 180);
      }
    });

    // Also add "All Tools" collapsible group inside the left drawer (mirrors top-bar actions cleanly!)
    const subActions = document.querySelector('.poster-subheader-strip .subheader-actions');
    const sbGroups = sidebar.querySelector('.udgam-sb-groups');
    if (subActions && sbGroups && !document.getElementById('udgamDrawerAllTools')) {
      const details = document.createElement('details');
      details.id = 'udgamDrawerAllTools';
      details.className = 'udgam-sb-acc';

      const summary = document.createElement('summary');
      summary.className = 'udgam-sb-acc-head';
      const toolBtns = [...subActions.querySelectorAll('a, button')];
      summary.innerHTML = `<span>⚡ All Tools</span><span class="udgam-sb-count">${toolBtns.length}</span>`;

      const listEl = document.createElement('div');
      listEl.className = 'udgam-drawer-tools-list';

      toolBtns.forEach((orig) => {
        const clone = orig.cloneNode(true);
        clone.removeAttribute('style');
        clone.className = 'udgam-drawer-tool-item';
        if (orig.tagName === 'BUTTON') {
          clone.removeAttribute('onclick');
          clone.addEventListener('click', () => {
            setOpen(false);
            orig.click();
          });
        } else {
          clone.addEventListener('click', () => setTimeout(() => setOpen(false), 120));
        }
        listEl.appendChild(clone);
      });

      details.appendChild(summary);
      details.appendChild(listEl);
      // Place All Tools prominently right after Core Views so it's immediately visible!
      sbGroups.insertBefore(details, sbGroups.children[1] || null);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
