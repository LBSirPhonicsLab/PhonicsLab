// English Phonics Lab v6 — Modular UI Controller (Search, Theme, Drawers, Menus, Toast, A11y)
(function () {
  const SEARCH_ITEMS = [
    // Learning Labs
    { cat: 'Learning Labs', icon: '🗣️', title: 'Phonetics (44 IPA Sounds)', sub: 'Vocal tract, AI mic check, minimal pairs', action: () => window.openDashboard && openDashboard('phonetics') },
    { cat: 'Learning Labs', icon: '📘', title: 'Basics of Grammar', sub: 'Parts of speech, 12 tenses, syntax', action: () => window.openDashboard && openDashboard('grammar') },
    { cat: 'Learning Labs', icon: '🎧', title: 'Listening & Audio Lab', sub: 'Acoustic waveforms, ear training', action: () => window.openDashboard && openDashboard('listening') },
    { cat: 'Learning Labs', icon: '🎙️', title: 'Speaking & Fluency Lab', sub: 'Tongue twisters, dialogue simulator', action: () => window.openDashboard && openDashboard('speaking') },
    { cat: 'Learning Labs', icon: '📖', title: 'Reading Lab', sub: 'Karaoke read-along, speed reading', action: () => window.openDashboard && openDashboard('reading') },
    { cat: 'Learning Labs', icon: '✍️', title: 'Writing Studio', sub: 'Essay scaffolding, email templates', action: () => window.openDashboard && openDashboard('writing') },
    { cat: 'Learning Labs', icon: '🔤', title: 'Vocabulary Builder', sub: '520+ words, flashcards, root words', action: () => window.openDashboard && openDashboard('vocabulary') },
    { cat: 'Learning Labs', icon: '🌟', title: 'Soft Skills & Life Skills', sub: 'Public speaking, body language', action: () => window.openDashboard && openDashboard('softskills') },

    // Practice & Portals
    { cat: 'Practice & Portals', icon: '🧱', title: 'Sound Wall Portal', sub: 'Interactive sound wall & login', url: '/sound-wall' },
    { cat: 'Practice & Portals', icon: '📚', title: 'Reading Corner', sub: 'Stories, lessons & practice', url: '/reading-corner' },
    { cat: 'Practice & Portals', icon: '✅', title: '44 Sounds Test', sub: 'Interactive phoneme test', url: '/44-sounds-test' },
    { cat: 'Practice & Portals', icon: '🫁', title: 'Human Vocal Tract 3D Guide', sub: 'Full HD speech articulation diagram', action: () => window.openAnatomyModal && openAnatomyModal() },

    // Workshop & Forms
    { cat: 'Workshop & Forms', icon: '📋', title: 'DIET प्रवक्ता पंजीकरण (75 Districts)', sub: '11-point official registration form', action: () => window.openDietRegistrationModal && openDietRegistrationModal() },
    { cat: 'Workshop & Forms', icon: '📝', title: '25 Pre-Test (प्रारंभिक मूल्यांकन)', sub: 'Online pre-training assessment', action: () => window.openAssessmentModal && openAssessmentModal('pre') },
    { cat: 'Workshop & Forms', icon: '🏆', title: '25 Final Post-Test', sub: 'Post-training certificate test', action: () => window.openAssessmentModal && openAssessmentModal('final') },
    { cat: 'Workshop & Forms', icon: '🏛️', title: '75 जनपद ग्रुप व पंजिका', sub: 'District-wise lecturer register', url: '/district-register' },
    { cat: 'Workshop & Forms', icon: '🎤', title: 'शिक्षक वॉइस टेस्ट', sub: '5-sound & sentence recording form', url: '/teacher-voice-test.html' },
    { cat: 'Workshop & Forms', icon: '🌟', title: 'All Forms Hub (सभी फॉर्म्स)', sub: 'Google Forms & sharing links', action: () => window.openAllFormsModal && openAllFormsModal() },

    // Library & Downloads
    { cat: 'Library & Downloads', icon: '📘', title: 'ELTI Handbook (Web Reader)', sub: 'Complete Phonetics Handbook online', url: '/elti-handbook' },
    { cat: 'Library & Downloads', icon: '📄', title: 'ELTI Handbook PDF Download', sub: 'Printable 34-page PDF booklet', url: '/ELTI_Handbook_Phonetics_2026.pdf' },
    { cat: 'Library & Downloads', icon: '📥', title: 'ELTI Word Book (.doc)', sub: 'Editable MS Word handbook', action: () => window.downloadPhonicsAsWordDoc && downloadPhonicsAsWordDoc() },
    { cat: 'Library & Downloads', icon: '📜', title: '3-दिवसीय समय-सारणी (Schedule)', sub: 'Session-wise schedule & scroll', action: () => window.openScheduleEditorModal && openScheduleEditorModal() },
    { cat: 'Library & Downloads', icon: '🎨', title: '3D शैक्षिक पोस्टर गैलरी', sub: 'HD printable phonics posters', action: () => window.openPostersModal && openPostersModal() },
    { cat: 'Library & Downloads', icon: '▶️', title: 'Web Portal & YouTube Playlist', sub: 'Official links & video lessons', action: () => window.openWebYoutubeHubModal && openWebYoutubeHubModal() },

    // Trainer / Admin
    { cat: 'Trainer / Admin', icon: '✏️', title: 'Test Question Editor', sub: 'Edit or add Pre/Post questions', action: () => window.openAssessmentEditor && openAssessmentEditor('pre') },
    { cat: 'Trainer / Admin', icon: '🔑', title: 'Pre-Test Answer Key', sub: 'Set correct answers & points', url: '/pretest-answer-key.html' },
    { cat: 'Trainer / Admin', icon: '🎧', title: 'Trainer Audio Review Hub', sub: 'Evaluate teacher voice links', url: '/teacher-voice-test.html?mode=admin' },
    { cat: 'Trainer / Admin', icon: '📈', title: 'Teacher Test Results & Feedback', sub: 'View submitted scores & records', action: () => window.openTeacherSubmissionsModal && openTeacherSubmissionsModal() },
    { cat: 'Trainer / Admin', icon: '👥', title: 'Teacher Profiles & Cards', sub: '360° profiles & print cards', url: '/teacher-profiles.html' },
    { cat: 'Trainer / Admin', icon: '☁️', title: 'Google Sheets Sync Center', sub: 'Cloud sync & live responses', action: () => window.openGoogleAccountSyncModal && openGoogleAccountSyncModal() },
    { cat: 'Trainer / Admin', icon: '⚙️', title: 'Local Server Setup', sub: 'Hotspot IP & local launcher', action: () => window.openServerSetupModal && openServerSetupModal() }
  ];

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

  function renderSearchResults(query) {
    const box = document.getElementById('v6SearchResults');
    if (!box) return;
    const q = (query || '').trim().toLowerCase();
    const hits = !q
      ? SEARCH_ITEMS
      : SEARCH_ITEMS.filter((it) =>
          (it.title + ' ' + it.sub + ' ' + it.cat).toLowerCase().includes(q)
        );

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

    const inp = document.getElementById('v6SearchInput');
    if (inp) {
      inp.addEventListener('input', (e) => renderSearchResults(e.target.value));
    }
  });
})();
