/* =====================================================================
   02-universal-controller.js — CENTRALIZED CONFIG, AUTO-TAGGER & API
   Architecture: "Identify by Type, Not by Name"
   - Zero breaking changes: NEVER renames legacy classes, IDs, or handlers.
   - Auto-Discovery: Tags existing AND future dynamically added elements
     with data-ui-type, data-ui-role, data-ui-variant, data-ui-level,
     data-action-type, and data-state via MutationObserver.
   - Global API: window.SiteControl
   ===================================================================== */
(function () {
  if (window.SiteControl && window.SiteControl.__universalCore) return;

  const THEME_STORAGE_KEY = 'scert_universal_theme';
  const CONFIG_STORAGE_KEY = 'scert_universal_config';

  /* 1. Single Source of Truth Global Configuration */
  const SITE_CONFIG = {
    version: '1.0.0',
    theme: 'auto', // 'light' | 'dark' | 'custom' | 'auto'
    locale: 'hi-IN',
    animations: true,
    debug: false,
    apiBaseUrl: '/api',
    features: {
      phonetics: true,
      biodiversity: true,
      udgam: true,
      'innovation-review': true,
      'video-archive': true,
      workshop: true,
      library: true,
      admin: true
    }
  };

  /* 2. Type Detection Rules ("Identify by Type, Not by Name") */
  const TAG_TYPE_RULES = [
    ['SECTION', () => ({ type: 'section' })],
    ['HEADER', () => ({ type: 'header' })],
    ['FOOTER', () => ({ type: 'footer' })],
    ['ASIDE', () => ({ type: 'sidebar' })],
    ['NAV', () => ({ type: 'navbar' })],
    ['H1', () => ({ type: 'heading', level: '1' })],
    ['H2', () => ({ type: 'heading', level: '2' })],
    ['H3', () => ({ type: 'heading', level: '3' })],
    ['H4', () => ({ type: 'heading', level: '4' })],
    ['P', () => ({ type: 'text' })],
    ['HR', () => ({ type: 'divider' })],
    ['BUTTON', (el) => ({ type: 'button', variant: detectButtonVariant(el) })],
    ['A', (el) => ({ type: /\bbtn\b|\bchip-btn\b/i.test(el.className || '') ? 'button' : 'link' })],
    ['FORM', () => ({ type: 'form' })],
    ['TEXTAREA', () => ({ type: 'textarea' })],
    ['SELECT', () => ({ type: 'select' })],
    ['LABEL', () => ({ type: 'label' })],
    ['TABLE', () => ({ type: 'table' })],
    ['UL', () => ({ type: 'list' })],
    ['OL', () => ({ type: 'list' })],
    ['IMG', () => ({ type: 'image' })],
    ['INPUT', (el) => {
      const t = (el.getAttribute('type') || 'text').toLowerCase();
      if (t === 'checkbox') return { type: 'checkbox' };
      if (t === 'radio') return { type: 'radio' };
      if (t === 'submit' || t === 'button') return { type: 'button', variant: 'primary' };
      return { type: 'input', role: t };
    }]
  ];

  const CLASS_PATTERNS = [
    { re: /\b(?:v6-hub-card|photo-card|mini-card|place-mini-card|species-card|print-card|card|tile)\b/i, type: 'card' },
    { re: /\b(?:modal|overlay|v6-modal)\b/i, type: 'modal' },
    { re: /\b(?:drawer|v6-drawer)\b/i, type: 'drawer' },
    { re: /\b(?:toast|snackbar)\b/i, type: 'toast' },
    { re: /\b(?:alert|info-strip|callout)\b/i, type: 'alert' },
    { re: /\b(?:banner|hero)\b/i, type: 'banner' },
    { re: /\b(?:badge|photo-badge-overlay|photo-sci-badge|badge-ok|place-tag)\b/i, type: 'badge' },
    { re: /\b(?:tag|photo-source-tag|photo-real-tag|pill)\b/i, type: 'tag' },
    { re: /\b(?:tab-btn|nav-tab|sidebar-nav-btn)\b/i, type: 'tab' },
    { re: /\b(?:kpi|stat|counter|metric)\b/i, type: 'stat' },
    { re: /\b(?:loader|spinner)\b/i, type: 'loader' },
    { re: /\b(?:skeleton|shimmer)\b/i, type: 'skeleton' },
    { re: /\b(?:tooltip)\b/i, type: 'tooltip' },
    { re: /\b(?:avatar|profile-pic)\b/i, type: 'avatar' },
    { re: /\b(?:fa-solid|fa-regular|fa-brands|icon)\b/i, type: 'icon' },
    { re: /\b(?:container|wrapper)\b/i, type: 'container' },
    { re: /\b(?:grid|cards-grid)\b/i, type: 'grid' },
    { re: /\b(?:field-group|form-group)\b/i, type: 'field-group' },
    { re: /\b(?:doc-heading|doc-subhead)\b/i, type: 'heading' },
    { re: /\b(?:doc-p)\b/i, type: 'text' },
    { re: /\b(?:btn|mini-btn|chip-btn|v6-chip-btn|gf-btn|btn-live-map|btn-gmap-external|btn-dashboard-pin|photo-zoom-btn)\b/i, type: 'button' }
  ];

  function detectButtonVariant(el) {
    const cls = String(el.className || '');
    if (/\b(?:danger|delete|revoke|err|red)\b/i.test(cls)) return 'danger';
    if (/\b(?:ghost|outline|subtle|clear)\b/i.test(cls)) return 'ghost';
    if (/\b(?:primary|submit|cta|save)\b/i.test(cls)) return 'primary';
    return 'secondary';
  }

  function autoTagElement(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.hasAttribute('data-ui-type')) return false;

    const cls = typeof el.className === 'string' ? el.className : '';
    let meta = null;

    // Class-based functional role takes priority for semantic containers (cards, modals, tabs, KPIs)
    if (cls) {
      for (const rule of CLASS_PATTERNS) {
        if (rule.re.test(cls)) {
          meta = { type: rule.type };
          break;
        }
      }
    }

    // Fallback to native HTML tag type
    if (!meta) {
      const tag = el.tagName;
      for (const [matchTag, fn] of TAG_TYPE_RULES) {
        if (tag === matchTag) {
          meta = fn(el);
          break;
        }
      }
    }

    if (!meta) return false;

    el.setAttribute('data-ui-type', meta.type);
    if (meta.level && !el.hasAttribute('data-ui-level')) el.setAttribute('data-ui-level', meta.level);
    if (meta.role && !el.hasAttribute('data-ui-role')) el.setAttribute('data-ui-role', meta.role);
    if (meta.variant && !el.hasAttribute('data-ui-variant')) el.setAttribute('data-ui-variant', meta.variant);

    // Sync basic state attribute non-destructively
    if (!el.hasAttribute('data-state')) {
      if (el.disabled) el.setAttribute('data-state', 'disabled');
      else if (/\b(?:active|is-active)\b/.test(cls)) el.setAttribute('data-state', 'active');
    }

    // Auto-bridge existing data-rbac-module to feature toggle state
    const mod = el.getAttribute('data-rbac-module');
    if (mod && SITE_CONFIG.features[mod] === false) {
      el.setAttribute('data-feature-enabled', 'false');
    }

    return true;
  }

  function autoTag(root) {
    const scope = root && root.querySelectorAll ? root : document;
    let count = 0;
    if (scope !== document && autoTagElement(scope)) count++;
    const all = scope.querySelectorAll('*');
    for (let i = 0; i < all.length; i++) {
      if (autoTagElement(all[i])) count++;
    }
    if (SITE_CONFIG.debug && count > 0) {
      console.info(`[SiteControl] Auto-tagged ${count} elements.`);
    }
    return count;
  }

  /* 3. Centralized Action Registry (Document-level Event Delegation) */
  const ACTION_HANDLERS = {
    'theme:toggle': () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'dark';
      SiteControl.setTheme(cur === 'dark' ? 'light' : 'dark');
    },
    'theme:set': (el) => {
      const next = el.getAttribute('data-theme-value') || 'dark';
      SiteControl.setTheme(next);
    },
    'modal:open': (el) => {
      const id = el.getAttribute('data-target');
      const modal = id ? document.getElementById(id) : null;
      if (modal) modal.setAttribute('data-state', 'open');
    },
    'modal:close': (el) => {
      const target = el.closest('[data-ui-type="modal"], [data-ui-type="drawer"]');
      if (target) target.setAttribute('data-state', 'closed');
    },
    'tab:switch': (el) => {
      const group = el.parentElement;
      if (group) {
        group.querySelectorAll('[data-ui-type="tab"]').forEach((t) => t.setAttribute('data-state', 'closed'));
      }
      el.setAttribute('data-state', 'active');
    },
    'nav:toggle': (el) => {
      const id = el.getAttribute('data-target');
      const nav = id ? document.getElementById(id) : document.querySelector('[data-ui-type="sidebar"]');
      if (nav) {
        const isOpen = nav.getAttribute('data-state') === 'open';
        nav.setAttribute('data-state', isOpen ? 'closed' : 'open');
      }
    }
  };

  document.addEventListener('click', (event) => {
    const trigger = event.target && event.target.closest ? event.target.closest('[data-action-type]') : null;
    if (!trigger) return;
    const action = trigger.getAttribute('data-action-type');
    const handler = ACTION_HANDLERS[action];
    if (typeof handler === 'function') {
      handler(trigger, event);
      document.dispatchEvent(new CustomEvent('site:action', { detail: { action, target: trigger } }));
    }
  });

  /* 4. One-Click Global Control API (window.SiteControl) */
  const SiteControl = {
    __universalCore: true,
    config: SITE_CONFIG,

    setTheme(mode) {
      const valid = ['light', 'dark', 'custom'].includes(mode) ? mode : 'dark';
      if (valid === 'custom') {
        document.documentElement.setAttribute('data-brand', 'custom');
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-brand');
        document.documentElement.setAttribute('data-theme', valid);
      }
      SITE_CONFIG.theme = valid;
      try { localStorage.setItem(THEME_STORAGE_KEY, valid); } catch (e) {}
      document.dispatchEvent(new CustomEvent('site:theme', { detail: { theme: valid } }));
      return valid;
    },

    setToken(tokenName, value) {
      if (!tokenName || typeof tokenName !== 'string') return false;
      const key = tokenName.startsWith('--') ? tokenName : '--' + tokenName;
      document.documentElement.style.setProperty(key, String(value));
      document.dispatchEvent(new CustomEvent('site:token', { detail: { token: key, value } }));
      return true;
    },

    toggleFeature(moduleName, enabled) {
      if (!moduleName) return false;
      const state = Boolean(enabled);
      SITE_CONFIG.features[moduleName] = state;
      document.querySelectorAll(`[data-rbac-module="${moduleName}"], [data-module="${moduleName}"]`).forEach((el) => {
        el.setAttribute('data-feature-enabled', state ? 'true' : 'false');
      });
      try { localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(SITE_CONFIG.features)); } catch (e) {}
      return state;
    },

    registerAction(name, fn) {
      if (name && typeof fn === 'function') ACTION_HANDLERS[name] = fn;
    },

    /* 4b. Live Health & Duplicate Detector (Admin-Friendly, No Console Needed) */
    checkHealth() {
      const idCounts = new Map();
      document.querySelectorAll('[id]').forEach((el) => {
        const id = el.id;
        if (!id) return;
        idCounts.set(id, (idCounts.get(id) || 0) + 1);
      });
      const duplicateIds = [...idCounts.entries()].filter(([, c]) => c > 1).map(([id, count]) => ({ id, count }));

      const seenLinks = new Map();
      document.querySelectorAll('link[rel="stylesheet"][href], script[src]').forEach((el) => {
        const key = (el.getAttribute('href') || el.getAttribute('src') || '').split('?')[0];
        if (!key) return;
        seenLinks.set(key, (seenLinks.get(key) || 0) + 1);
      });
      const duplicateAssets = [...seenLinks.entries()].filter(([, c]) => c > 1).map(([asset, count]) => ({ asset, count }));

      const missingAltImgs = [...document.querySelectorAll('img')].filter((img) => !img.hasAttribute('alt'));
      const hasViewport = Boolean(document.querySelector('meta[name="viewport"]'));

      return {
        duplicateIds,
        duplicateAssets,
        missingAltCount: missingAltImgs.length,
        hasViewport,
        totalIssues: duplicateIds.length + duplicateAssets.length + (hasViewport ? 0 : 1) + (missingAltImgs.length > 0 ? 1 : 0)
      };
    },

    autoFixSafeIssues() {
      const fixed = { ids: 0, alts: 0, viewport: 0 };
      const seen = new Map();
      document.querySelectorAll('[id]').forEach((el) => {
        const orig = el.id;
        if (!orig) return;
        const n = (seen.get(orig) || 0) + 1;
        seen.set(orig, n);
        if (n > 1) {
          el.setAttribute('data-orig-id', orig);
          el.id = `${orig}__dup_${n}`;
          fixed.ids++;
        }
      });
      document.querySelectorAll('img').forEach((img) => {
        if (!img.hasAttribute('alt')) {
          img.setAttribute('alt', img.getAttribute('title') || 'SCERT UP Portal Image');
          fixed.alts++;
        }
      });
      if (!document.querySelector('meta[name="viewport"]')) {
        const meta = document.createElement('meta');
        meta.name = 'viewport';
        meta.content = 'width=device-width, initial-scale=1.0';
        document.head.appendChild(meta);
        fixed.viewport = 1;
      }
      return fixed;
    },

    autoTag,

    getInventory() {
      const map = {};
      document.querySelectorAll('[data-ui-type]').forEach((el) => {
        const t = el.getAttribute('data-ui-type');
        map[t] = (map[t] || 0) + 1;
      });
      const summary = {
        totalTagged: Object.values(map).reduce((a, b) => a + b, 0),
        types: map,
        theme: document.documentElement.getAttribute('data-theme') || 'default',
        url: window.location.pathname
      };
      console.table(map);
      return summary;
    }
  };

  window.SiteControl = SiteControl;

  /* 5. Visual One-Click Control Button & Drawer (no Console needed!) */
  function mountControlPanel() {
    if (document.getElementById('scertUniversalFab')) return;

    const style = document.createElement('style');
    style.id = 'scertUniversalPanelStyles';
    style.textContent = `
      .scert-uc-fab{position:fixed;right:16px;bottom:16px;z-index:var(--z-tooltip,900);width:44px;height:44px;border-radius:9999px;border:1px solid var(--border-strong,rgba(148,163,184,.34));background:var(--bg-elevated,#17233b);color:var(--text-primary,#f1f5f9);box-shadow:var(--shadow-mid,0 8px 24px rgba(2,6,23,.34));display:inline-flex;align-items:center;justify-content:center;font-size:18px;cursor:pointer;backdrop-filter:blur(10px);transition:transform .16s ease,background-color .16s ease}
      .scert-uc-fab:hover{transform:translateY(-2px) scale(1.06);background:var(--color-primary,#3b82f6);color:#fff}
      .scert-uc-panel{position:fixed;right:16px;bottom:70px;z-index:var(--z-tooltip,900);width:min(320px,calc(100vw - 32px));max-height:72vh;overflow-y:auto;border-radius:var(--radius-lg,16px);border:1px solid var(--border-strong,rgba(148,163,184,.34));background:var(--bg-surface,#111a2e);color:var(--text-primary,#f1f5f9);box-shadow:var(--shadow-high,0 18px 46px rgba(2,6,23,.48));padding:14px;font-family:var(--font-body,system-ui,sans-serif);font-size:13px;display:none}
      .scert-uc-panel[data-state="open"]{display:block}
      .scert-uc-head{display:flex;align-items:center;justify-content:space-between;padding-bottom:10px;border-bottom:1px solid var(--border-subtle,rgba(148,163,184,.18));margin-bottom:10px}
      .scert-uc-title{font-weight:700;font-size:14px}
      .scert-uc-close{background:transparent;border:none;color:var(--text-muted,#94a3b8);font-size:18px;cursor:pointer;padding:2px 6px}
      .scert-uc-sec{margin-bottom:12px}
      .scert-uc-label{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--text-muted,#94a3b8);margin-bottom:6px;display:block}
      .scert-uc-row{display:flex;gap:6px;flex-wrap:wrap}
      .scert-uc-btn{flex:1;min-width:72px;padding:7px 8px;border-radius:8px;border:1px solid var(--border-subtle,rgba(148,163,184,.25));background:var(--bg-elevated,#17233b);color:var(--text-primary,#f1f5f9);font-size:12px;font-weight:600;cursor:pointer;transition:background-color .15s ease,border-color .15s ease}
      .scert-uc-btn:hover,.scert-uc-btn.is-on{background:var(--color-primary,#3b82f6);border-color:var(--color-primary,#3b82f6);color:#fff}
      .scert-uc-toggle{display:flex;align-items:center;justify-content:space-between;padding:5px 0;font-size:12px;border-bottom:1px dashed var(--border-subtle,rgba(148,163,184,.14))}
      .scert-uc-inv{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:6px;font-size:11px;color:var(--text-secondary,#cbd5e1)}
      .scert-uc-inv div{background:var(--bg-elevated,#17233b);padding:4px 8px;border-radius:6px;display:flex;justify-content:space-between}
      .scert-uc-note{font-size:10px;color:var(--text-muted,#94a3b8);margin-top:6px;line-height:1.4}
      @media print{.scert-uc-fab,.scert-uc-panel{display:none!important}}
    `;
    document.head.appendChild(style);

    const fab = document.createElement('button');
    fab.id = 'scertUniversalFab';
    fab.type = 'button';
    fab.className = 'scert-uc-fab';
    fab.title = 'Site Control Panel (Theme, Colors, Modules)';
    fab.setAttribute('aria-label', 'Open Site Control Panel');
    fab.textContent = '🎛️';

    const panel = document.createElement('div');
    panel.id = 'scertUniversalPanel';
    panel.className = 'scert-uc-panel';
    panel.setAttribute('data-state', 'closed');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Site Control Panel');

    const modLabels = {
      phonetics: 'Phonetics Lab',
      biodiversity: 'Biodiversity Hub',
      udgam: 'UDGAM Suite',
      'innovation-review': 'Innovation Review',
      'video-archive': 'Video Archive',
      workshop: 'Workshop Forms',
      library: 'Handbook & Library',
      admin: 'Admin Tools'
    };

    const togglesHtml = Object.entries(modLabels).map(([key, label]) => `
      <label class="scert-uc-toggle">
        <span>${label}</span>
        <input type="checkbox" data-uc-mod="${key}" ${SITE_CONFIG.features[key] !== false ? 'checked' : ''}>
      </label>
    `).join('');

    panel.innerHTML = `
      <div class="scert-uc-head">
        <span class="scert-uc-title">🎛️ Site Control</span>
        <button type="button" class="scert-uc-close" id="scertUcClose" aria-label="Close">×</button>
      </div>
      <div class="scert-uc-sec">
        <span class="scert-uc-label">Theme Mode</span>
        <div class="scert-uc-row">
          <button type="button" class="scert-uc-btn" data-uc-theme="light">☀️ Light</button>
          <button type="button" class="scert-uc-btn" data-uc-theme="dark">🌙 Dark</button>
          <button type="button" class="scert-uc-btn" data-uc-theme="custom">✨ Custom</button>
        </div>
      </div>
      <div class="scert-uc-sec">
        <span class="scert-uc-label">Primary Color &amp; Motion</span>
        <div class="scert-uc-row" style="align-items:center">
          <input type="color" id="scertUcColor" value="#3b82f6" title="Pick Primary Color" style="width:42px;height:32px;border:none;background:transparent;cursor:pointer">
          <button type="button" class="scert-uc-btn" id="scertUcAnim">✨ Motion: ON</button>
        </div>
      </div>
      <div class="scert-uc-sec">
        <span class="scert-uc-label">Show / Hide Modules (Local View)</span>
        <div>${togglesHtml}</div>
      </div>
      <div class="scert-uc-sec">
        <span class="scert-uc-label">🛡️ Live Health &amp; Duplicate Guard</span>
        <div id="scertUcHealthSummary" style="font-size:11.5px;line-height:1.5;background:var(--bg-elevated,#17233b);padding:8px 10px;border-radius:8px;margin-bottom:6px;color:var(--text-secondary,#cbd5e1);">Click "Run Health Check" to scan this page.</div>
        <div class="scert-uc-row">
          <button type="button" class="scert-uc-btn" id="scertUcHealthBtn">🩺 Scan Health</button>
          <button type="button" class="scert-uc-btn" id="scertUcFixBtn">⚡ Fix Safe Issues</button>
        </div>
      </div>
      <div class="scert-uc-sec">
        <div class="scert-uc-row">
          <button type="button" class="scert-uc-btn" id="scertUcInvBtn">📊 Inspect Elements</button>
          <button type="button" class="scert-uc-btn" id="scertUcReset">↺ Reset</button>
        </div>
        <div id="scertUcInvOut" class="scert-uc-inv"></div>
      </div>
      <div class="scert-uc-note">Settings apply to your browser view only. Backend &amp; Admin security remain protected.</div>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    function refreshThemeButtons() {
      const active = document.documentElement.getAttribute('data-theme') || 'dark';
      panel.querySelectorAll('[data-uc-theme]').forEach((b) => {
        b.classList.toggle('is-on', b.getAttribute('data-uc-theme') === active);
      });
    }

    fab.addEventListener('click', () => {
      const open = panel.getAttribute('data-state') === 'open';
      panel.setAttribute('data-state', open ? 'closed' : 'open');
      if (!open) refreshThemeButtons();
    });
    panel.querySelector('#scertUcClose').addEventListener('click', () => panel.setAttribute('data-state', 'closed'));
    panel.querySelectorAll('[data-uc-theme]').forEach((b) => {
      b.addEventListener('click', () => {
        SiteControl.setTheme(b.getAttribute('data-uc-theme'));
        refreshThemeButtons();
      });
    });
    panel.querySelector('#scertUcColor').addEventListener('input', (e) => {
      SiteControl.setToken('--color-primary', e.target.value);
      SiteControl.setToken('--custom-brand-primary', e.target.value);
    });
    panel.querySelector('#scertUcAnim').addEventListener('click', (e) => {
      SITE_CONFIG.animations = !SITE_CONFIG.animations;
      document.documentElement.setAttribute('data-animations', SITE_CONFIG.animations ? 'on' : 'off');
      e.target.textContent = SITE_CONFIG.animations ? '✨ Motion: ON' : '⏸ Motion: OFF';
    });
    panel.querySelectorAll('[data-uc-mod]').forEach((chk) => {
      chk.addEventListener('change', (e) => {
        SiteControl.toggleFeature(e.target.getAttribute('data-uc-mod'), e.target.checked);
      });
    });
    function renderHealthReport(box) {
      const h = SiteControl.checkHealth();
      const badgeColor = h.totalIssues === 0 ? '#10b981' : '#f59e0b';
      const lines = [
        `<div style="font-weight:700;color:${badgeColor};margin-bottom:4px;">${h.totalIssues === 0 ? '✅ This page is clean' : '⚠️ ' + h.totalIssues + ' issue group(s) detected'}</div>`,
        `<div>• Duplicate IDs: <b>${h.duplicateIds.length}</b>${h.duplicateIds.length ? ' (' + h.duplicateIds.slice(0, 3).map((d) => d.id + '×' + d.count).join(', ') + ')' : ''}</div>`,
        `<div>• Duplicate CSS/JS: <b>${h.duplicateAssets.length}</b></div>`,
        `<div>• Images missing alt: <b>${h.missingAltCount}</b></div>`,
        `<div>• Mobile viewport tag: <b>${h.hasViewport ? 'OK' : 'Missing'}</b></div>`
      ];
      box.innerHTML = lines.join('');
      fetch('/data/health-report.json?t=' + Date.now(), { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((rep) => {
          if (!rep) return;
          const extra = document.createElement('div');
          extra.style.cssText = 'margin-top:6px;padding-top:6px;border-top:1px dashed var(--border-subtle,rgba(148,163,184,.2));font-size:10.5px;color:var(--text-muted,#94a3b8);';
          extra.innerHTML = `Site snapshot: <b>${rep.universalWiredPages}/${rep.totalActivePages}</b> wired • <b>${rep.evalCalls}</b> eval() • <b>${rep.jsSyntaxErrors}</b> JS errors • <b>${rep.openFindings ? rep.openFindings.length : 0}</b> open notes`;
          box.appendChild(extra);
        })
        .catch(() => {});
    }

    panel.querySelector('#scertUcHealthBtn').addEventListener('click', () => {
      renderHealthReport(panel.querySelector('#scertUcHealthSummary'));
    });
    panel.querySelector('#scertUcFixBtn').addEventListener('click', () => {
      const f = SiteControl.autoFixSafeIssues();
      const box = panel.querySelector('#scertUcHealthSummary');
      renderHealthReport(box);
      const note = document.createElement('div');
      note.style.cssText = 'margin-top:5px;color:#10b981;font-weight:600;font-size:11px;';
      note.textContent = `Fixed: ${f.ids} dup IDs, ${f.alts} alt tags, ${f.viewport} viewport.`;
      box.appendChild(note);
    });
    panel.querySelector('#scertUcInvBtn').addEventListener('click', () => {
      const inv = SiteControl.getInventory();
      const out = panel.querySelector('#scertUcInvOut');
      const entries = Object.entries(inv.types).sort((a, b) => b[1] - a[1]).slice(0, 10);
      out.innerHTML = entries.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('') +
        `<div style="grid-column:1/-1;justify-content:center;font-weight:700">Total Tagged: ${inv.totalTagged}</div>`;
    });
    panel.querySelector('#scertUcReset').addEventListener('click', () => {
      try {
        localStorage.removeItem(THEME_STORAGE_KEY);
        localStorage.removeItem(CONFIG_STORAGE_KEY);
      } catch (e) {}
      document.documentElement.removeAttribute('data-brand');
      document.documentElement.removeAttribute('data-theme');
      document.documentElement.style.removeProperty('--color-primary');
      document.documentElement.style.removeProperty('--custom-brand-primary');
      Object.keys(SITE_CONFIG.features).forEach((k) => SiteControl.toggleFeature(k, true));
      panel.querySelectorAll('[data-uc-mod]').forEach((c) => { c.checked = true; });
      refreshThemeButtons();
    });
  }

  /* 6. Boot: Restore persisted preferences + Auto-Tag + Mount Panel + Watch future DOM */
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme) SiteControl.setTheme(savedTheme);
    const savedFeatures = JSON.parse(localStorage.getItem(CONFIG_STORAGE_KEY) || 'null');
    if (savedFeatures && typeof savedFeatures === 'object') {
      Object.assign(SITE_CONFIG.features, savedFeatures);
    }
  } catch (e) {}

  function initUniversal() {
    document.documentElement.setAttribute('data-animations', SITE_CONFIG.animations ? 'on' : 'off');
    autoTag(document);
    mountControlPanel();

    // Watch dynamically added nodes so future injected modules auto-adjust instantly
    if (typeof MutationObserver !== 'undefined' && document.body) {
      const observer = new MutationObserver((mutations) => {
        for (const m of mutations) {
          for (const node of m.addedNodes) {
            if (node.nodeType === 1) autoTag(node);
          }
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUniversal, { once: true });
  } else {
    initUniversal();
  }
})();
