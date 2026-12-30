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
      if (window.leafletMap && typeof window.leafletMap.invalidateSize === 'function') {
        window.leafletMap.invalidateSize();
      }
      if (window.upMap && typeof window.upMap.invalidateSize === 'function') {
        window.upMap.invalidateSize();
      }
    }, 120);
  }

  window.UdgamShell = { setView };

  function init() {
    const content = tagContainers();
    if (!content) return;
    buildTabBar(content);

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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
