// English Phonics Lab v6 — Modular UI Controller (Reads Single Source of Truth from PHONICS_UI_CONFIG)
(function () {
  function getSearchItems() {
    const cfg = window.PHONICS_UI_CONFIG;
    if (!cfg) return [];
    const out = [];
    const pushGroup = (cat, arr) => {
      (arr || []).forEach((it) => {
        out.push({
          cat,
          icon: it.icon,
          title: it.title,
          sub: it.sub || '',
          url: it.url || null,
          action: it.actionKey ? () => cfg.runAction(it.actionKey) : null
        });
      });
    };
    pushGroup('Learning Labs', cfg.labs);
    pushGroup('Practice & Portals', cfg.portals);
    pushGroup('Workshop & Forms', cfg.workshop);
    pushGroup('Library & Downloads', cfg.library);
    pushGroup('Trainer / Admin', cfg.admin);
    return out;
  }

  window.showV6Toast = function (msg, type = 'info', duration = 3500) {
    let wrap = document.getElementById('v6ToastContainer');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'v6ToastContainer';
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = 'v6-toast ' + type;
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => { el.remove(); }, duration);
  };

  function applyTheme(theme) {
    const t = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('phonics_v6_theme', t); } catch (e) {}
    document.querySelectorAll('[data-v6-theme-icon]').forEach((el) => {
      el.textContent = t === 'light' ? '🌙' : '☀️';
    });
  }

  const UI_I18N = {
    en: {
      nav_labs: 'Labs ▾',
      nav_portals: 'Portals ▾',
      nav_workshop: 'Workshop ▾',
      nav_library: 'Library ▾',
      cta_sounds: 'Explore 44 Sounds →',
      cta_wall: '🧱 Open Sound Wall',
      sec_labs: 'Core 8 Learning Labs',
      sec_eco: 'Integrated SCERT UP Portals'
    },
    hi: {
      nav_labs: 'लैब्स ▾',
      nav_portals: 'पोर्टल ▾',
      nav_workshop: 'कार्यशाला ▾',
      nav_library: 'पुस्तकालय ▾',
      cta_sounds: '44 ध्वनियाँ देखें →',
      cta_wall: '🧱 साउंड वॉल खोलें',
      sec_labs: 'मुख्य 8 लर्निंग लैब्स',
      sec_eco: 'एकीकृत SCERT UP पोर्टल'
    }
  };

  function applyLang(lang) {
    const l = lang === 'hi' ? 'hi' : 'en';
    document.documentElement.setAttribute('data-ui-lang', l);
    try { localStorage.setItem('phonics_v6_lang', l); } catch (e) {}
    const lbl = document.getElementById('v6LangLabel');
    if (lbl) lbl.textContent = l === 'hi' ? 'H' : 'E';
    const dict = UI_I18N[l];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict && dict[k]) el.textContent = dict[k];
    });
  }

  window.toggleV6Lang = function () {
    const cur = document.documentElement.getAttribute('data-ui-lang') || 'en';
    applyLang(cur === 'en' ? 'hi' : 'en');
  };

  window.toggleV6Theme = function () {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(current === 'light' ? 'dark' : 'light');
  };

  window.closeAllV6Dropdowns = function () {
    document.querySelectorAll('.v6-dropdown.open').forEach((d) => d.classList.remove('open'));
    document.querySelectorAll('.v6-nav-btn[aria-expanded="true"]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
  };

  window.toggleV6Dropdown = function (btn, id, evt) {
    if (evt) evt.stopPropagation();
    const target = document.getElementById(id);
    if (!target) return;
    const isOpen = target.classList.contains('open');
    window.closeAllV6Dropdowns();
    if (!isOpen) {
      target.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  };

  window.openV6Drawer = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  };

  window.closeV6Drawer = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  };

  const SMART_SYNONYMS = {
    dhwani: 'sound phoneme ipa phonetics',
    awaaz: 'sound voice audio listening',
    kitab: 'book handbook pdf reader',
    shikshak: 'teacher profile udgam diet',
    jila: 'district map udgam 75',
    pariksha: 'test pre post assessment quiz',
    form: 'registration diet google form',
    pravesh: 'login admin register',
    paudha: 'biodiversity tree park'
  };

  function renderSearchResults(query) {
    const box = document.getElementById('v6SearchResults');
    if (!box) return;
    const items = getSearchItems();
    const rawQ = (query || '').trim().toLowerCase();
    const tokens = rawQ.split(/\s+/).filter(Boolean).map((tok) => SMART_SYNONYMS[tok] ? `${tok} ${SMART_SYNONYMS[tok]}` : tok);
    const hits = !tokens.length
      ? items
      : items.filter((it) => {
          const hay = (it.title + ' ' + it.sub + ' ' + it.cat).toLowerCase();
          return tokens.every((tokGroup) => tokGroup.split(/\s+/).some((w) => hay.includes(w)));
        });

    if (!hits.length) {
      box.innerHTML = '<div style="padding:20px; text-align:center; color:var(--v6-text-muted); font-size:0.88rem;">कोई परिणाम नहीं मिला।</div>';
      return;
    }

    let html = '';
    let lastCat = '';
    hits.forEach((it, idx) => {
      if (it.cat !== lastCat) {
        html += `<div class="v6-drawer-group">${it.cat}</div>`;
        lastCat = it.cat;
      }
      html += `
        <button type="button" class="v6-drop-link" data-search-idx="${idx}">
          <span class="v6-drop-icon">${it.icon}</span>
          <span><strong>${it.title}</strong><small>${it.sub}</small></span>
        </button>`;
    });
    box.innerHTML = html;

    box.querySelectorAll('[data-search-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = hits[Number(btn.getAttribute('data-search-idx'))];
        window.closeV6Drawer('v6SearchOverlay');
        if (!item) return;
        if (item.url) {
          window.open(item.url, '_blank');
        } else if (typeof item.action === 'function') {
          item.action();
        }
      });
    });
  }

  window.startV6VoiceSearch = function () {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      window.showV6Toast('इस ब्राउज़र में वॉइस सर्च समर्थित नहीं है (Chrome/Edge उपयोग करें)।', 'info');
      return;
    }
    const btn = document.getElementById('v6VoiceSearchBtn');
    const inp = document.getElementById('v6SearchInput');
    const rec = new SR();
    rec.lang = 'hi-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    if (btn) btn.textContent = '🔴';
    window.showV6Toast('🎤 बोलिए… (हिंदी या English)', 'info', 2500);
    rec.onresult = (ev) => {
      const spoken = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : '';
      if (inp && spoken) {
        inp.value = spoken;
        renderSearchResults(spoken);
      }
    };
    rec.onerror = () => window.showV6Toast('आवाज़ स्पष्ट नहीं मिली, कृपया दोबारा बोलें।', 'info');
    rec.onend = () => { if (btn) btn.textContent = '🎤'; };
    rec.start();
  };

  window.openV6Search = function () {
    window.closeAllV6Dropdowns();
    window.openV6Drawer('v6SearchOverlay');
    const inp = document.getElementById('v6SearchInput');
    if (inp) {
      inp.value = '';
      renderSearchResults('');
      setTimeout(() => inp.focus(), 50);
    }
  };

  document.addEventListener('click', () => window.closeAllV6Dropdowns());

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      window.openV6Search();
      return;
    }
    if (e.key === 'Escape') {
      window.closeAllV6Dropdowns();
      window.closeV6Drawer('v6SearchOverlay');
      window.closeV6Drawer('v6AdminOverlay');
      window.closeV6Drawer('v6MobileOverlay');
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('v6-active');
    let saved = 'dark';
    try { saved = localStorage.getItem('phonics_v6_theme') || 'dark'; } catch (e) {}
    applyTheme(saved);
    let savedLang = 'en';
    try { savedLang = localStorage.getItem('phonics_v6_lang') || 'en'; } catch (e) {}
    applyLang(savedLang);

    const inp = document.getElementById('v6SearchInput');
    if (inp) {
      inp.addEventListener('input', (e) => renderSearchResults(e.target.value));
    }

    // Zero-lag Online/Offline connectivity indicator
    window.addEventListener('offline', () => {
      window.showV6Toast('📡 आप अभी ऑफलाइन हैं — मुख्य पोर्टल कैश से चल रहा है।', 'info', 5000);
    });
    window.addEventListener('online', () => {
      window.showV6Toast('✅ इंटरनेट पुनः जुड़ गया है!', 'success', 3000);
    });
  });
})();
