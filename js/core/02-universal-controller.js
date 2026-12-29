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

  /* 5. Boot: Restore persisted preferences + Auto-Tag + Watch future DOM additions */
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
