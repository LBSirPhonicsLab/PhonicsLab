/* =====================================================================
   English Phonics Lab v6 — Navigation UX, History Sync & Performance Layer
   - Sticky Breadcrumb Bar (Home › Learning Labs › Current Lab)
   - Browser/Mobile Back-Button Support via Hash Routing (#lab=phonetics)
   - Quick Lab Switcher Dropdown right inside every inner Lab
   - Hover Prefetching for instant-feeling Portal navigation
   - Native Lazy Loading + Async Decoding for offscreen images
   - Top Progress Bar while lazy-loading heavy data
   ===================================================================== */

(function () {
  const LAB_LABELS = {
    phonetics: '🗣️ Phonetics (44 IPA)',
    grammar: '📘 Basics of Grammar',
    listening: '🎧 Listening Lab',
    speaking: '🎙️ Speaking Lab',
    reading: '📖 Reading Lab',
    writing: '✍️ Writing Studio',
    vocabulary: '🔤 Vocabulary Builder',
    softskills: '🌟 Soft Skills'
  };

  let currentLab = 'phonetics';

  function getProgressBar() {
    let bar = document.getElementById('v6TopProgress');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'v6TopProgress';
      bar.className = 'v6-loading-overlay';
      document.body.appendChild(bar);
    }
    return bar;
  }

  window.setV6Loading = function (on) {
    getProgressBar().classList.toggle('active', !!on);
  };

  function ensureBreadcrumbBar() {
    const dash = document.getElementById('mainDashboardView');
    if (!dash || document.getElementById('v6BreadcrumbBar')) return;

    const bar = document.createElement('div');
    bar.id = 'v6BreadcrumbBar';
    bar.setAttribute('aria-label', 'Breadcrumb navigation');

    const optionsHtml = Object.entries(LAB_LABELS)
      .map(([id, label]) => `<option value="${id}">${label}</option>`)
      .join('');

    bar.innerHTML = `
      <div class="v6-bc-trail">
        <button type="button" class="v6-bc-home" id="v6BcHomeBtn" aria-label="Home" title="Home" style="width:36px;height:36px;padding:0;border-radius:50%;justify-content:center;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5"/></svg></button>
        <span class="v6-bc-sep v6-bc-sep-mid">›</span>
        <span class="v6-bc-mid-label">Learning Labs</span>
        <span class="v6-bc-sep">›</span>
        <span class="v6-bc-current" id="v6BcCurrentLabel">${LAB_LABELS.phonetics}</span>
      </div>
      <div class="v6-bc-actions">
        <select id="v6BcQuickSelect" class="v6-bc-select" aria-label="Switch learning lab">
          ${optionsHtml}
        </select>
        <button type="button" class="v6-bc-home" onclick="openV6Search()" title="Search (Ctrl+K)">🔍</button>
        <button type="button" class="v6-bc-home" onclick="toggleV6Theme()" title="Toggle Theme"><span data-v6-theme-icon>☀️</span></button>
      </div>
    `;

    dash.insertBefore(bar, dash.firstChild);

    document.getElementById('v6BcHomeBtn').addEventListener('click', () => {
      goHomeSmooth();
    });

    document.getElementById('v6BcQuickSelect').addEventListener('change', (e) => {
      const next = e.target.value;
      if (typeof window.switchModule === 'function') {
        window.switchModule(next);
      }
      updateBreadcrumb(next, true);
    });
  }

  function updateBreadcrumb(moduleId, pushHash) {
    if (!moduleId || !LAB_LABELS[moduleId]) return;
    currentLab = moduleId;
    ensureBreadcrumbBar();
    const lbl = document.getElementById('v6BcCurrentLabel');
    const sel = document.getElementById('v6BcQuickSelect');
    if (lbl) lbl.textContent = LAB_LABELS[moduleId];
    if (sel) sel.value = moduleId;
    if (pushHash && location.hash !== `#lab=${moduleId}`) {
      try { history.pushState({ view: 'lab', lab: moduleId }, '', `#lab=${moduleId}`); } catch (e) {}
    }
  }

  function goHomeSmooth() {
    if (typeof window.closeDashboardToPoster === 'function') {
      window.closeDashboardToPoster();
    }
    const p = document.getElementById('posterLandingView');
    const d = document.getElementById('mainDashboardView');
    if (d) { d.classList.remove('active'); d.style.display = 'none'; }
    if (p) { p.classList.add('active'); p.style.display = 'block'; }
    try {
      if (location.hash) history.pushState({ view: 'home' }, '', location.pathname + location.search);
    } catch (e) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function hookNavigationFunctions() {
    if (typeof window.openDashboard === 'function' && !window.openDashboard._v6Wrapped) {
      const origOpen = window.openDashboard;
      window.openDashboard = function (mod) {
        const res = origOpen.apply(this, arguments);
        updateBreadcrumb(mod || 'phonetics', true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return res;
      };
      window.openDashboard._v6Wrapped = true;
    }

    if (typeof window.switchModule === 'function' && !window.switchModule._v6Wrapped) {
      const origSwitch = window.switchModule;
      window.switchModule = function (mod) {
        const res = origSwitch.apply(this, arguments);
        updateBreadcrumb(mod || currentLab, true);
        return res;
      };
      window.switchModule._v6Wrapped = true;
    }

    if (typeof window.closeDashboardToPoster === 'function' && !window.closeDashboardToPoster._v6Wrapped) {
      const origClose = window.closeDashboardToPoster;
      window.closeDashboardToPoster = function () {
        const res = origClose.apply(this, arguments);
        const p = document.getElementById('posterLandingView');
        const d = document.getElementById('mainDashboardView');
        if (d) { d.classList.remove('active'); d.style.display = 'none'; }
        if (p) { p.classList.add('active'); p.style.display = 'block'; }
        try {
          if (location.hash) history.replaceState({ view: 'home' }, '', location.pathname + location.search);
        } catch (e) {}
        return res;
      };
      window.closeDashboardToPoster._v6Wrapped = true;
    }

    // Wrap lazy notes loader with top progress bar feedback
    if (typeof window.ensurePhonicsNotesLoaded === 'function' && !window.ensurePhonicsNotesLoaded._v6Wrapped) {
      const origLoad = window.ensurePhonicsNotesLoaded;
      window.ensurePhonicsNotesLoaded = function (container) {
        window.setV6Loading(true);
        if (container && !container.innerHTML.trim()) {
          container.innerHTML = '<div style="padding:20px;"><div class="v6-skeleton" style="height:28px; width:60%; margin-bottom:12px;"></div><div class="v6-skeleton" style="height:16px; width:90%; margin-bottom:8px;"></div><div class="v6-skeleton" style="height:16px; width:82%;"></div></div>';
        }
        return Promise.resolve(origLoad(container)).finally(() => window.setV6Loading(false));
      };
      window.ensurePhonicsNotesLoaded._v6Wrapped = true;
    }
  }

  // Handle browser/mobile Back & Forward buttons naturally
  window.addEventListener('popstate', () => {
    const m = location.hash.match(/^#lab=([a-z]+)/i);
    if (m && LAB_LABELS[m[1]] && typeof window.openDashboard === 'function') {
      window.openDashboard(m[1]);
    } else {
      if (typeof window.closeDashboardToPoster === 'function') {
        window.closeDashboardToPoster();
      }
      const p = document.getElementById('posterLandingView');
      const d = document.getElementById('mainDashboardView');
      if (d) { d.classList.remove('active'); d.style.display = 'none'; }
      if (p) { p.classList.add('active'); p.style.display = 'block'; }
    }
  });

  // Optimize offscreen images with native lazy loading & async decoding
  function optimizeImages() {
    document.querySelectorAll('img').forEach((img, idx) => {
      const inHero = img.closest('.v6-hero') || img.closest('.v6-header');
      if (!inHero && idx > 3) {
        if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
        if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
      }
    });
  }

  // Hover prefetch for fast portal transitions
  const prefetched = new Set();
  function setupHoverPrefetch() {
    document.addEventListener('mouseover', (e) => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') || prefetched.has(href)) return;
      if (!/\.(html)$|^\/(sound-wall|reading-corner|44-sounds-test|district-register|elti-handbook)/.test(href)) return;
      prefetched.add(href);
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = href;
      document.head.appendChild(link);
    }, { passive: true });
  }

  // Smooth 60fps Scroll-Reveal using IntersectionObserver
  function setupScrollReveal() {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = document.querySelectorAll(
      '#v6HomeShell .v6-section, #v6HomeShell .v6-quick-card, #v6HomeShell .v6-lab-card, #v6HomeShell .v6-hub-card, #v6HomeShell .v6-visual-card'
    );
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    targets.forEach((el, idx) => {
      el.classList.add('v6-reveal');
      el.style.transitionDelay = Math.min((idx % 4) * 55, 180) + 'ms';
      observer.observe(el);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    ensureBreadcrumbBar();
    hookNavigationFunctions();
    optimizeImages();
    setupHoverPrefetch();
    setupScrollReveal();

    // Support direct deep link like https://lbsirphonicslab.web.app/#lab=phonetics
    const m = location.hash.match(/^#lab=([a-z]+)/i);
    if (m && LAB_LABELS[m[1]]) {
      setTimeout(() => {
        if (typeof window.openDashboard === 'function') window.openDashboard(m[1]);
      }, 150);
    }
  });
})();
