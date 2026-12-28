/* =====================================================================
   English Phonics Lab v6 — Central UI Config (Single Source of Truth)
   Edit ANY title, subtitle, icon, color, badge, or URL here to update
   Search, Menus, and dynamic references everywhere at once.
   ===================================================================== */

window.PHONICS_UI_CONFIG = {
  brand: {
    name: 'English Phonics Lab',
    shortName: 'Phonics Lab',
    version: 'v6.0',
    org: 'SCERT Lucknow • ELTI Prayagraj • 75 DIETs',
    directorName: 'श्री एल. बी. मौर्य',
    directorRole: 'Course Director • SCERT UP English Phonics Lab',
    directorPhoto: 'assets/lbsir.jpg',
    logo: 'assets/icons/icon-192.png'
  },

  labs: [
    { id: 'phonetics', icon: '🗣️', title: 'Phonetics (44 IPA Sounds)', short: 'Phonetics', badge: '★ 44 Sounds', color: '#f43f5e', star: true, sub: 'Vocal tract, AI mic check, minimal pairs', actionKey: 'openDashboard:phonetics' },
    { id: 'grammar', icon: '📘', title: 'Basics of Grammar', short: 'Grammar', badge: '8 Lessons', color: '#10b981', sub: 'Parts of speech, 12 tenses, syntax', actionKey: 'openDashboard:grammar' },
    { id: 'listening', icon: '🎧', title: 'Listening & Audio Lab', short: 'Listening', badge: '15 Tracks', color: '#8b5cf6', sub: 'Acoustic waveforms, ear training', actionKey: 'openDashboard:listening' },
    { id: 'speaking', icon: '🎙️', title: 'Speaking & Fluency Lab', short: 'Speaking', badge: 'Mic Ready', color: '#f97316', sub: 'Tongue twisters, dialogue simulator', actionKey: 'openDashboard:speaking' },
    { id: 'reading', icon: '📖', title: 'Reading Lab', short: 'Reading', badge: 'Interactive', color: '#06b6d4', sub: 'Karaoke read-along, speed reading', actionKey: 'openDashboard:reading' },
    { id: 'writing', icon: '✍️', title: 'Writing Studio', short: 'Writing', badge: 'Studio', color: '#ec4899', sub: 'Essay scaffolding, email templates', actionKey: 'openDashboard:writing' },
    { id: 'vocabulary', icon: '🔤', title: 'Vocabulary Builder', short: 'Vocabulary', badge: '520+ Words', color: '#84cc16', sub: '3D flashcards, word tree, root words', actionKey: 'openDashboard:vocabulary' },
    { id: 'softskills', icon: '🌟', title: 'Soft Skills & Life Skills', short: 'Soft Skills', badge: 'Leadership', color: '#6366f1', sub: 'Public speaking, body language', actionKey: 'openDashboard:softskills' }
  ],

  portals: [
    { icon: '🧱', title: 'Sound Wall Portal', sub: 'Interactive sound wall & login', url: '/sound-wall' },
    { icon: '📚', title: 'Reading Corner', sub: 'Stories, lessons & practice', url: '/reading-corner' },
    { icon: '✅', title: '44 Sounds Test', sub: 'Interactive phoneme quiz', url: '/44-sounds-test' },
    { icon: '🫁', title: 'Human Vocal Tract 3D Guide', sub: 'Full HD speech articulation diagram', actionKey: 'openAnatomyModal' },
    { icon: '🌿', title: 'Biodiversity India Hub', sub: 'Training module, Book Reader & Visual Dashboard', url: '/modules/biodiversity/index.html' },
    { icon: '📖', title: 'Biodiversity Book Reader (200 Pages)', sub: 'Interactive Hindi/English book reader', url: '/modules/biodiversity/book_reader.html' },
    { icon: '🚀', title: 'UDGAM Dashboard Portal', sub: 'Teacher search, UP map, analytics & reports', url: '/modules/udgam/index.html' },
    { icon: '🗺️', title: 'UDGAM UP 75-District Map', sub: 'Interactive district visualization', url: '/modules/udgam/map.html' },
    { icon: '🎬', title: 'UDGAM Teacher Video Archive Model', sub: 'Video submission plan, official letter & PDFs', url: '/modules/udgam/video-archive/udgam_model.html' },
    { icon: '📹', title: 'UDGAM Video Submission Form', sub: 'Teacher video portal form preview & guide', url: '/modules/udgam/video-archive/portal/Preview_Form.html' },
    { icon: '📊', title: 'Innovation Review Spreadsheets Analysis', sub: 'Nodal reports, teacher counts, charts & action alerts', url: '/modules/udgam/innovation-review/index.html' }
  ],

  workshop: [
    { icon: '📋', title: 'DIET प्रवक्ता पंजीकरण (75 Districts)', sub: '11-point official registration form', actionKey: 'openDietRegistrationModal' },
    { icon: '📝', title: '25 Pre-Test (प्रारंभिक मूल्यांकन)', sub: 'Online pre-training assessment', actionKey: 'openAssessmentModal:pre' },
    { icon: '🏆', title: '25 Final Post-Test', sub: 'Post-training certificate test', actionKey: 'openAssessmentModal:final' },
    { icon: '🏛️', title: '75 जनपद ग्रुप व पंजिका', sub: 'District-wise lecturer register', url: '/district-register' },
    { icon: '🎤', title: 'शिक्षक वॉइस टेस्ट', sub: '5-sound & sentence recording form', url: '/teacher-voice-test.html' },
    { icon: '🌟', title: 'All Forms Hub (सभी फॉर्म्स)', sub: 'Google Forms & sharing links', actionKey: 'openAllFormsModal' }
  ],

  library: [
    { icon: '📘', title: 'ELTI Handbook (Web Reader)', sub: 'Complete Phonetics Handbook online', url: '/elti-handbook' },
    { icon: '📄', title: 'ELTI Handbook PDF Download', sub: 'Printable 34-page PDF booklet', url: '/ELTI_Handbook_Phonetics_2026.pdf' },
    { icon: '📥', title: 'ELTI Word Book (.doc)', sub: 'Editable MS Word handbook', actionKey: 'downloadPhonicsAsWordDoc' },
    { icon: '📜', title: '3-दिवसीय समय-सारणी (Schedule)', sub: 'Session-wise schedule & scroll', actionKey: 'openScheduleEditorModal' },
    { icon: '🎨', title: '3D शैक्षिक पोस्टर गैलरी', sub: 'HD printable phonics posters', actionKey: 'openPostersModal' },
    { icon: '▶️', title: 'Web Portal & YouTube Playlist', sub: 'Official links & video lessons', actionKey: 'openWebYoutubeHubModal' }
  ],

  admin: [
    { icon: '🔐', title: '3-Level RBAC Admin Portal (Login)', sub: 'Owner • Sub-Admin • Educator approvals', url: '/admin-login' },
    { icon: '👑', title: 'RBAC Admin Dashboard', sub: 'Manage L2 Sub-Admins, L3 Users & Audit Logs', url: '/admin' },
    { icon: '✏️', title: 'Test Question Editor', sub: 'Edit or add Pre/Post questions', actionKey: 'openAssessmentEditor:pre' },
    { icon: '🔑', title: 'Pre-Test Answer Key', sub: 'Set correct answers & points', url: '/pretest-answer-key.html' },
    { icon: '🎧', title: 'Trainer Audio Review Hub', sub: 'Evaluate teacher voice links', url: '/teacher-voice-test.html?mode=admin' },
    { icon: '📈', title: 'Teacher Test Results & Feedback', sub: 'View submitted scores & records', actionKey: 'openTeacherSubmissionsModal' },
    { icon: '👥', title: 'Teacher Profiles & Cards', sub: '360° profiles & print cards', url: '/teacher-profiles.html' },
    { icon: '☁️', title: 'Google Sheets Sync Center', sub: 'Cloud sync & live responses', actionKey: 'openGoogleAccountSyncModal' },
    { icon: '⚙️', title: 'Local Server Setup', sub: 'Hotspot IP & local launcher', actionKey: 'openServerSetupModal' }
  ],

  runAction(actionKey) {
    if (!actionKey) return;
    const [fnName, arg] = actionKey.split(':');
    const fn = window[fnName];
    if (typeof fn === 'function') {
      if (arg !== undefined) fn(arg);
      else fn();
    }
  }
};
