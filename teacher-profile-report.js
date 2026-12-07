// Teacher 360° Profile: links Registration + Pre-Test + Final-Test + Voice Test per teacher.
// Produces editable Word (.doc) / printable PDF pages with ACTIVE links.
// Supports dynamic Teacher Photo with Educational Scene Fallback & Instant Photo Upload.

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const digits = (s) => String(s || '').replace(/[^0-9]/g, '');
const cleanTitleName = (s) => String(s || '')
  .replace(/\s*\(\d{10}\)/g, '')
  .replace(/\b(dr|mr|mrs|ms|smt|km|shri|prof)\.?\s+/gi, '')
  .replace(/\s+/g, ' ')
  .trim()
  .toLowerCase();

const DATA_URI_CACHE = {};
function fileToDataUri(filePath, mime) {
  if (!filePath || !fs.existsSync(filePath)) return '';
  if (DATA_URI_CACHE[filePath]) return DATA_URI_CACHE[filePath];
  try {
    const uri = `data:${mime};base64,${fs.readFileSync(filePath).toString('base64')}`;
    DATA_URI_CACHE[filePath] = uri;
    return uri;
  } catch (e) {
    return '';
  }
}

function getTeacherPhotoDataUri(dir, mobile) {
  const m = digits(mobile);
  const candidates = m ? [
    [path.join(dir, 'uploads', 'photos', `${m}.jpg`), 'image/jpeg'],
    [path.join(dir, 'uploads', 'photos', `${m}.jpeg`), 'image/jpeg'],
    [path.join(dir, 'uploads', 'photos', `${m}.png`), 'image/png'],
    [path.join(dir, 'assets', 'photos', `${m}.jpg`), 'image/jpeg'],
    [path.join(dir, 'assets', 'photos', `${m}.jpeg`), 'image/jpeg'],
    [path.join(dir, 'assets', 'photos', `${m}.png`), 'image/png']
  ] : [];
  for (const [p, mime] of candidates) {
    if (fs.existsSync(p)) {
      try { return `data:${mime};base64,${fs.readFileSync(p).toString('base64')}`; } catch (e) {}
    }
  }
  return fileToDataUri(path.join(dir, 'assets', 'photos', 'default_scene.jpg'), 'image/jpeg');
}

function load(dir, f, def) {
  try { return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { return def; }
}

function hasTeacherPhoto(dir, mobile) {
  const m = digits(mobile);
  if (!m) return false;
  const candidates = [
    path.join(dir, 'uploads', 'photos', `${m}.jpg`),
    path.join(dir, 'uploads', 'photos', `${m}.jpeg`),
    path.join(dir, 'uploads', 'photos', `${m}.png`),
    path.join(dir, 'assets', 'photos', `${m}.jpg`),
    path.join(dir, 'assets', 'photos', `${m}.jpeg`),
    path.join(dir, 'assets', 'photos', `${m}.png`)
  ];
  return candidates.some(c => fs.existsSync(c));
}

function getOrGenerateCard(dir, mobile) {
  const m = digits(mobile);
  if (!m) {
    const sample = path.join(dir, 'teacher-card-sample.jpg');
    return fs.existsSync(sample) ? sample : null;
  }
  const cardPath = path.join(dir, 'cards', `card_${m}.jpg`);
  if (!fs.existsSync(cardPath)) {
    try {
      execFileSync('python', ['generate_card.py', '--mobile', m, '--output', cardPath], { cwd: dir });
    } catch (e) {
      console.error('Error generating card for', m, e.message);
    }
  }
  return fs.existsSync(cardPath) ? cardPath : path.join(dir, 'teacher-card-sample.jpg');
}

function buildProfiles(dir) {
  const regs = load(dir, 'diet-registrations.json', []);
  const voices = load(dir, 'teacher-voice-profiles.json', []);
  const subs = load(dir, 'teacher-submissions.json', []);
  const map = {};
  const get = (mob) => (map[mob] = map[mob] || { mobile: mob, reg: null, voice: null, pre: [], final: [], voiceSubs: [], other: [] });

  regs.forEach(r => { const m = digits(r.mobile); if (m) get(m).reg = r; });
  voices.forEach(v => { const m = digits(v.mobile); if (m) get(m).voice = v; });

  const findMobileForSub = (s) => {
    const directRaw = digits(s.mobile);
    const direct = directRaw.length >= 10 ? directRaw.slice(-10) : directRaw;
    if (direct.length === 10 && map[direct]) return direct;

    const fromName = (String(s.traineeName || '').match(/(\d{10})/) || [])[1];
    if (fromName && map[fromName]) return fromName;

    const fromEhrms = (String(s.ehrms || '').match(/(\d{10})/) || [])[1];
    if (fromEhrms && map[fromEhrms]) return fromEhrms;

    // Match by normalized Teacher Name (handles Dr./Mr./extra spaces & mobile typos)
    const cleanName = cleanTitleName(s.traineeName);
    if (cleanName && cleanName !== 'प्रतिभागी शिक्षक') {
      const found = Object.values(map).find(p => {
        const pn = cleanTitleName((p.reg && p.reg.name) || (p.voice && p.voice.name) || '');
        return pn && pn === cleanName;
      });
      if (found) return found.mobile;
    }

    if (direct.length === 10) return direct;
    if (fromName) return fromName;
    if (fromEhrms) return fromEhrms;

    if (cleanName && cleanName !== 'प्रतिभागी शिक्षक') {
      return 'NAME_' + cleanName.replace(/[^a-z0-9\u0900-\u097f]/g, '_');
    }
    return null;
  };

  subs.forEach(s => {
    const m = findMobileForSub(s);
    if (!m) return;
    const p = get(m);
    if (s.testType === 'pre') p.pre.push(s);
    else if (s.testType === 'voice') p.voiceSubs.push(s);
    else if (s.testType === 'feedback' || s.school === 'Workshop Feedback Form') p.other.push(s);
    else p.final.push(s);
  });

  const list = Object.values(map).map(p => {
    const name = (p.reg && p.reg.name) || (p.voice && p.voice.name) ||
      (([...p.pre, ...p.final, ...p.voiceSubs, ...p.other][0] || {}).traineeName || '').replace(/\s*\(\d{10}\)/, '') || 'प्रवक्ता / शिक्षक';
    const district = (p.reg && p.reg.district) || (p.voice && p.voice.district) || (([...p.pre, ...p.final, ...p.other][0] || {}).district) || '';
    const dietName = (p.reg && (p.reg.dietName || p.reg.diet)) || (([...p.pre, ...p.final][0] || {}).school) || (district ? ('DIET ' + district) : '');
    const designation = (p.reg && (p.reg.designation || p.reg.post)) || '';
    const ehrms = (p.reg && (p.reg.ehrms || p.reg.number)) || (([...p.pre, ...p.final][0] || {}).ehrms) || '';
    const subject = (p.reg && p.reg.subject) || '';
    const best = (arr) => arr.length ? arr.reduce((a, b) => (Number(b.percentage) > Number(a.percentage) ? b : a)) : null;
    const hasPhoto = hasTeacherPhoto(dir, p.mobile);
    const regTime = (p.reg && (p.reg.registeredAt || p.reg.submittedAt)) || (p.pre[0] && p.pre[0].submittedAt) || '2099-01-01';
    return Object.assign(p, { name, district, dietName, designation, ehrms, subject, regTime, bestPre: best(p.pre), bestFinal: best(p.final), hasPhoto });
  });

  // Assign stable 5-member Group No & attach Group Activity Submissions
  const byTime = [...list].sort((a, b) => String(a.regTime).localeCompare(String(b.regTime)) || a.name.localeCompare(b.name));
  byTime.forEach((p, idx) => { p.groupNo = Math.floor(idx / 5) + 1; });

  const grpSubs = load(dir, 'group-activity-submissions.json', []);
  const s44Subs = load(dir, '44-sounds-submissions.json', []);
  list.forEach(p => {
    const cleanPName = cleanTitleName(p.name);
    p.groupActivities = (Array.isArray(grpSubs) ? grpSubs : []).filter(s => {
      if (Number(s.groupNo) === p.groupNo) return true;
      return Array.isArray(s.selectedTeachers) && s.selectedTeachers.some(t => {
        const tm = digits(t.mobile);
        return (tm && tm.length === 10 && tm === p.mobile) || (cleanTitleName(t.name) === cleanPName);
      });
    });
    p.sounds44 = (Array.isArray(s44Subs) ? s44Subs : []).find(s => {
      const sm = digits(s.mobile);
      return (sm && sm.length === 10 && sm === p.mobile) || (cleanTitleName(s.name) === cleanPName);
    }) || null;
  });

  return list.sort((a, b) => a.name.localeCompare(b.name));
}

function statusFlags(p) {
  const rec = p.voice && p.voice.recordings;
  const nS = rec && rec.sounds ? Object.keys(rec.sounds).length : 0;
  return {
    reg: !!p.reg, pre: p.pre.length > 0, final: p.final.length > 0,
    voice: nS > 0 || !!(rec && rec.sentence), nS,
    reviewed: !!(p.voice && p.voice.feedback)
  };
}

function link(base, label, href) { return `<a href="${esc(href)}">${esc(label)}</a>`; }

function profileBody(p, base) {
  const f = statusFlags(p);
  const tick = (b) => b ? '✅ पूर्ण (Done)' : '⏳ शेष (Pending)';
  const a = (p.voice && p.voice.assignment) || {};
  const rec = (p.voice && p.voice.recordings) || { sounds: {}, sentence: null };
  const m = p.mobile;
  const hasPhoto = p.hasPhoto;
  const L = {
    dietForm: `${base}/diet-registration.html`,
    reg: `${base}/google-form-live.html?form=registration`,
    pre: `${base}/google-form-live.html?form=pretest`,
    final: `${base}/google-form-live.html?form=finaltest`,
    voice: `${base}/google-form-live.html?form=voicetest&mobile=${m}`,
    resp: `${base}/google-form-live.html?tab=responses`,
    sheet: 'https://docs.google.com/spreadsheets/d/1rAznxxZJxZ-Rc72o_ag1aNWpNVcNZRuFwJwOrxB_eQI/edit',
    real: `${base}/diet-registration.html`,
    doc: `${base}/teacher-profile.doc?mobile=${m}`,
    pdf: `${base}/teacher-profile-print?mobile=${m}`,
    card: `${base}/api/teacher-card?mobile=${m}`
  };
  const td = 'border:1px solid #94a3b8;padding:6px 8px;vertical-align:top;';
  const th = td + 'background:#e0e7ff;font-weight:bold;';
  const testRows = (arr, label) => arr.length ? arr.map(s => `<tr><td style="${td}">${label}</td><td style="${td}">${esc(s.submittedAtFormatted || s.submittedAt || '-')}</td><td style="${td}">${esc(s.score)} / ${esc(s.maxScore)} (${esc(s.percentage)}%)</td><td style="${td}">${s.isPass ? 'उत्तीर्ण' : 'अभ्यास आवश्यक'}</td><td style="${td}">${esc(s.feedback || '-')}</td></tr>`).join('')
    : `<tr><td style="${td}">${label}</td><td style="${td}" colspan="4">⏳ अभी तक सबमिट नहीं किया</td></tr>`;

  const soundRows = (a.sounds || []).map((s, i) => {
    const r = rec.sounds && rec.sounds[s.ipa];
    const href = `${base}/api/voice-audio?mobile=${m}&kind=sound&ipa=${encodeURIComponent(s.ipa)}`;
    return `<tr><td style="${td}">${i + 1}</td><td style="${td}">${esc(s.ipa)}</td><td style="${td}">${esc(s.word)} (${esc(s.hindi || '')})</td><td style="${td}">${r && r.audioBase64 ? link(base, '▶ ऑडियो सुनें', href) : '⏳ शेष'}</td></tr>`;
  }).join('');
  const sentHref = `${base}/api/voice-audio?mobile=${m}&kind=sentence`;
  const fb = p.voice && p.voice.feedback;

  return `
<h1 style="color:#1e3a8a;">राज्य स्तरीय आंग्ल भाषा (Phonics) कार्यशाला 2026 — डायट प्रवक्ता सहभागिता एवं प्रगति पंजिका</h1>
<p style="color:#0f766e;font-weight:bold;">SCERT UP लखनऊ एवं ELTI प्रयागराज • आधिकारिक खाता: phonics.scert2026@gmail.com</p>

<div style="text-align:center;margin:16px 0 24px 0;">
  <a href="${L.card}" target="_blank" title="क्लिक करके पूरा कार्ड बड़े आकार में देखें">
    <img id="profile-card-img" src="${L.card}" alt="डायट प्रवक्ता प्रोफाइल पोस्टर" style="max-width:100%;width:680px;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,0.15);border:2px solid #3b82f6;">
  </a>
  <div style="margin-top:6px;font-size:0.85rem;color:#64748b;font-weight:bold;">🏛️ राज्य स्तरीय आंग्ल भाषा (Phonics) कार्यशाला 2026 — आधिकारिक प्रतिभागी कार्ड</div>
  
  <div class="noprint" style="margin-top:12px;display:flex;gap:12px;justify-content:center;align-items:center;flex-wrap:wrap;">
    <span id="photo-badge" style="font-size:0.9rem;padding:6px 14px;border-radius:20px;font-weight:bold;${hasPhoto ? 'background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;' : 'background:#eff6ff;color:#1e3a8a;border:1px solid #93c5fd;'}">
      ${hasPhoto ? '🟢 वास्तविक फोटो सक्रिय है' : '🎨 आकर्षक शैक्षणिक दृश्य सक्रिय है (फोटो उपलब्ध नहीं)'}
    </span>
    <label style="cursor:pointer;background:#0284c7;color:#fff;padding:8px 18px;border-radius:8px;font-weight:bold;font-size:0.9rem;box-shadow:0 4px 10px rgba(2,132,199,0.3);display:inline-flex;align-items:center;gap:6px;">
      📷 <span>फोटो अपलोड / बदलें</span>
      <input type="file" accept="image/*" style="display:none;" onchange="uploadPhoto('${m}', this)">
    </label>
    <a href="${L.card}" target="_blank" style="background:#1e3a8a;color:#fff;padding:8px 18px;border-radius:8px;font-weight:bold;font-size:0.9rem;text-decoration:none;box-shadow:0 4px 10px rgba(30,58,138,0.3);">
      🔍 कार्ड डाउनलोड (Full HD)
    </a>
  </div>
</div>

<div class="noprint" style="margin-bottom:14px;display:flex;gap:10px;flex-wrap:wrap;">
  <a href="${L.dietForm}" target="_blank" style="background:#16a34a;color:#ffffff;padding:8px 16px;border-radius:8px;font-weight:bold;text-decoration:none;display:inline-flex;align-items:center;gap:6px;box-shadow:0 3px 8px rgba(22,163,74,0.25);">
    📋 नवीन डायट प्रवक्ता पंजीकरण फॉर्म (UP 75 Districts)
  </a>
  <a href="${L.sheet}" target="_blank" style="background:#0284c7;color:#ffffff;padding:8px 16px;border-radius:8px;font-weight:bold;text-decoration:none;display:inline-flex;align-items:center;gap:6px;">
    📊 Master Google Sheet (Responses)
  </a>
</div>

<table style="border-collapse:collapse;width:100%;">
<tr><td style="${th}">प्रवक्ता का पूरा नाम</td><td style="${td}"><b>${esc(p.name)}</b></td><td style="${th}">मोबाइल (WhatsApp)</td><td style="${td}"><b>${esc(m && !m.startsWith('NAME_') ? m : '') || `<img src="${base}/assets/scert_up_seal_clean.png" style="height:18px;vertical-align:middle;border-radius:50%;margin-right:4px;"> ऑनलाइन पंजीकरण से जुड़ें`}</b></td></tr>
<tr><td style="${th}">पदस्थापित जनपद</td><td style="${td}">${p.district && p.district !== '-' ? esc(p.district) : `<img src="${base}/assets/elti_official_logo_clean.png" style="height:18px;vertical-align:middle;margin-right:4px;"> जनपद विवरण प्रतीक्षित`}</td><td style="${th}">डायट संस्थान का नाम</td><td style="${td}"><b>${p.dietName && p.dietName !== '-' ? esc(p.dietName) : `<img src="${base}/assets/scert_up_seal_clean.png" style="height:18px;vertical-align:middle;border-radius:50%;margin-right:4px;"> DIET संस्थान`}</b></td></tr>
<tr><td style="${th}">पदनाम (Post)</td><td style="${td}">${p.designation && p.designation !== '-' ? esc(p.designation) : `<img src="${base}/assets/scert_up_seal_clean.png" style="height:18px;vertical-align:middle;border-radius:50%;margin-right:4px;"> प्रवक्ता (DIET Faculty)`}</td><td style="${th}">विशेषज्ञता विषय</td><td style="${td}"><b>${p.subject && p.subject !== '-' ? esc(p.subject) : `<img src="${base}/assets/phonetics_art.jpg" style="height:18px;width:24px;object-fit:cover;vertical-align:middle;border-radius:4px;margin-right:4px;"> English & Phonics`}</b></td></tr>
<tr><td style="${th}">ईमेल आईडी</td><td style="${td}">${(p.reg && p.reg.email && p.reg.email !== '-') ? esc(p.reg.email) : ((p.voice && p.voice.email && p.voice.email !== '-') ? esc(p.voice.email) : `<img src="${base}/assets/elti_official_logo_clean.png" style="height:18px;vertical-align:middle;margin-right:4px;"> ईमेल प्रतीक्षित`)}</td><td style="${th}">पंजीकरण ID</td><td style="${td}">${esc((p.reg && p.reg.id) || (p.voice && p.voice.regId) || (p.pre[0] && p.pre[0].id) || 'SCERT-2026')}</td></tr>
<tr><td style="${th}">आवास एवं भोजन व्यवस्था</td><td style="${td}">${(p.reg && (p.reg.accommodation || p.reg.stayRequirement) && (p.reg.accommodation || p.reg.stayRequirement) !== '-') ? esc(p.reg.accommodation || p.reg.stayRequirement) : `<img src="${base}/assets/softskills_art.jpg" style="height:22px;width:30px;object-fit:cover;vertical-align:middle;border-radius:4px;margin-right:6px;"> SCERT / ELTI कार्यशाला प्रतिभागी व्यवस्था`}</td><td style="${th}">लिंग (Gender)</td><td style="${td}">${(p.reg && p.reg.gender && p.reg.gender !== '-') ? esc(p.reg.gender) : '—'}</td></tr>
<tr><td style="${th}">पूर्व Phonics प्रशिक्षण</td><td style="${td}">${(p.reg && p.reg.priorTraining && p.reg.priorTraining !== '-') ? esc(p.reg.priorTraining) : '—'}</td><td style="${th}">पंजीकरण दिनांक व समय</td><td style="${td}">${(p.reg && (p.reg.registeredAtFormatted || p.reg.submittedAtFormatted)) ? esc(p.reg.registeredAtFormatted || p.reg.submittedAtFormatted) : '—'}</td></tr>
<tr><td style="${th}">कार्यशाला से अपेक्षाएं / सुझाव</td><td style="${td}">${(p.reg && p.reg.expectations && p.reg.expectations !== '-') ? esc(p.reg.expectations) : '—'}</td><td style="${th}">5-सदस्यीय ग्रुप</td><td style="${td}"><b style="color:#6b21a8;">👥 Group ${esc(p.groupNo || 1)}</b></td></tr>
</table>

<h2>🎬 ग्रुप एक्टिविटी वीडियो व पेपर टीचिंग प्लान (Group ${esc(p.groupNo || 1)})</h2>
${(p.groupActivities && p.groupActivities.length > 0)
  ? p.groupActivities.map(ga => `<div style="border:1.5px solid #cbd5e1;border-radius:10px;padding:10px 14px;margin-bottom:10px;background:#faf5ff;">
      <b>📌 विषय: ${esc(ga.topic)}</b> <small style="color:#475569;">(${esc(ga.submittedAtFormatted)})</small>
      <div style="margin-top:6px;display:flex;gap:12px;flex-wrap:wrap;align-items:center;">
        ${ga.imageUrl ? `<a href="${esc(base + ga.imageUrl)}" target="_blank" style="background:#1d4ed8;color:#fff;padding:5px 12px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:0.85rem;">📄 टीचिंग प्लान इमेज देखें</a>` : ''}
        ${ga.videoUrl ? `<a href="${esc(base + ga.videoUrl)}" target="_blank" style="background:#be123c;color:#fff;padding:5px 12px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:0.85rem;">🎥 एक्टिविटी वीडियो देखें</a>` : ''}
      </div>
    </div>`).join('')
  : `<p style="color:#64748b;font-size:0.9rem;">⏳ अभी ग्रुप की एक्टिविटी वीडियो / टीचिंग प्लान अपलोड नहीं हुई है — <a href="${esc(base)}/group-activity-form" target="_blank">यहाँ से अपलोड करें</a></p>`}

<h2>सभी फॉर्म्स से जुड़ाव एवं गतिविधि सारांश (All Forms Sync Status)</h2>
<table style="border-collapse:collapse;width:100%;">
<tr><td style="${th}">गतिविधि / फॉर्म</td><td style="${th}">स्थिति (Status &amp; Visual)</td><td style="${th}">सक्रिय लिंक (Click)</td></tr>
<tr><td style="${td}">1. DIET प्रवक्ता पंजीकरण फॉर्म</td><td style="${td}">${f.reg ? tick(true) : `<img src="${base}/assets/elti_official_logo_clean.png" style="height:22px;vertical-align:middle;border-radius:4px;margin-right:6px;"> ${tick(false)}`}</td><td style="${td}">${link(base, 'पंजीकरण फॉर्म खोलें', L.dietForm)}</td></tr>
<tr><td style="${td}">2. Pre-Test (25 प्रश्न • 25 अंक)</td><td style="${td}">${f.pre ? `${tick(true)} — <b>${esc(p.bestPre.correctCount || p.bestPre.score)} / ${esc(p.bestPre.totalQuestions || p.bestPre.maxScore || 25)} सही (${esc(p.bestPre.percentage)}%)</b>` : `<img src="${base}/assets/phonetics_art.jpg" style="height:22px;width:30px;object-fit:cover;vertical-align:middle;border-radius:4px;margin-right:6px;"> ${tick(false)}`}</td><td style="${td}">${link(base, 'Pre-Test फॉर्म खोलें', L.pre)}</td></tr>
<tr><td style="${td}">3. Final Post-Test</td><td style="${td}">${f.final ? `${tick(true)} — <b>${esc(p.bestFinal.score)} / ${esc(p.bestFinal.maxScore)} (${esc(p.bestFinal.percentage)}%)</b>` : `<img src="${base}/assets/speaking_art.jpg" style="height:22px;width:30px;object-fit:cover;vertical-align:middle;border-radius:4px;margin-right:6px;"> ${tick(false)}`}</td><td style="${td}">${link(base, 'Final-Test फॉर्म खोलें', L.final)}</td></tr>
<tr><td style="${td}">4. वॉइस टेस्ट (5 साउंड + 1 वाक्य)</td><td style="${td}">${f.voice ? `${tick(true)} (${f.nS}/5 साउंड)` : `<img src="${base}/assets/listening_art.jpg" style="height:22px;width:30px;object-fit:cover;vertical-align:middle;border-radius:4px;margin-right:6px;"> ${tick(false)} (${f.nS}/5)`}</td><td style="${td}">${link(base, 'वॉइस फॉर्म खोलें', L.voice)}</td></tr>
<tr><td style="${td}">5. प्रतिभागी फीडबैक फॉर्म</td><td style="${td}">${p.other && p.other.length > 0 ? `${tick(true)} (${esc(p.other[0].rating || '5/5')})` : `<img src="${base}/assets/reading_art.jpg" style="height:22px;width:30px;object-fit:cover;vertical-align:middle;border-radius:4px;margin-right:6px;"> ${tick(false)}`}</td><td style="${td}">${link(base, 'फीडबैक फॉर्म खोलें', `${base}/google-form-live.html?form=feedback`)}</td></tr>
<tr><td style="${td}">6. प्रशिक्षक मूल्यांकन (Trainer Review)</td><td style="${td}">${f.reviewed ? `${tick(true)} — ${esc(fb.score)}%` : `<img src="${base}/assets/grammar_art.jpg" style="height:22px;width:30px;object-fit:cover;vertical-align:middle;border-radius:4px;margin-right:6px;"> ${tick(false)}`}</td><td style="${td}">${link(base, 'सभी Responses देखें', L.resp)}</td></tr>
<tr><td style="${td}">7. 44 IPA ध्वनियाँ व 4 वाक्य टेस्ट</td><td style="${td}">${p.sounds44 ? `✅ पूर्ण (${esc(p.sounds44.recordedCount)}/44 ध्वनियाँ • ${esc(p.sounds44.sentenceCount || 0)}/4 वाक्य)` : '⏳ शेष (Pending)'}</td><td style="${td}">${link(base, '44-ध्वनि व 4-वाक्य टेस्ट खोलें', `${base}/44-sounds-test`)}</td></tr>
</table>

${p.sounds44 ? `<h2>🔊 44 IPA ध्वनियाँ व 4 वाक्य रिकॉर्डिंग (${esc(p.sounds44.recordedCount)}/44 ध्वनियाँ • ${esc(p.sounds44.sentenceCount || 0)}/4 वाक्य)</h2><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">${Object.values(p.sounds44.sounds || {}).map(snd => `<a href="${esc(base + snd.url)}" target="_blank" style="background:#eff6ff;border:1px solid #93c5fd;border-radius:6px;padding:4px 9px;text-decoration:none;font-size:0.8rem;font-weight:bold;color:#1e3a8a;">▶ #${snd.idx + 1} ${esc(snd.ipa)} (${esc(snd.word)})</a>`).join('')}${Object.values(p.sounds44.sentences || {}).map(st => `<a href="${esc(base + st.url)}" target="_blank" style="background:#faf5ff;border:1px solid #d8b4fe;border-radius:6px;padding:4px 9px;text-decoration:none;font-size:0.8rem;font-weight:bold;color:#6b21a8;">📖 वाक्य #${st.idx + 1}</a>`).join('')}</div>` : ''}

<h2>Pre-Test / Final-Test परिणाम</h2>
<table style="border-collapse:collapse;width:100%;">
<tr><td style="${th}">परीक्षा</td><td style="${th}">दिनांक</td><td style="${th}">सही प्रश्न / अंक</td><td style="${th}">परिणाम</td><td style="${th}">टिप्पणी</td></tr>
${testRows(p.pre, 'Pre-Test (25 प्रश्न)')}${testRows(p.final, 'Final Post-Test')}
</table>

<h2>वॉइस टेस्ट — आवंटित 5 ध्वनियाँ व रिकॉर्डिंग</h2>
<table style="border-collapse:collapse;width:100%;">
<tr><td style="${th}">#</td><td style="${th}">ध्वनि</td><td style="${th}">शब्द</td><td style="${th}">ऑडियो लिंक</td></tr>
${soundRows || `<tr><td style="${td}" colspan="4">ध्वनियाँ अभी आवंटित नहीं</td></tr>`}
</table>
<p><b>पठन वाक्य:</b> ${esc((a.sentence && a.sentence.text) || '-')} — ${rec.sentence && rec.sentence.audioBase64 ? link(base, '▶ वाक्य ऑडियो सुनें', sentHref) : '⏳ शेष'}</p>
<p><b>प्रशिक्षक टिप्पणी:</b> ${fb ? esc(fb.trainerComment) + ' (' + esc(fb.overallStatus) + ')' : '—'}</p>

<h2>संपादन योग्य टिप्पणी (Editable Notes)</h2>
<p style="border:1px dashed #64748b;padding:14px;min-height:60px;">यहाँ अपनी टिप्पणी / प्रशिक्षक नोट्स लिखें…</p>

<h2>सभी महत्वपूर्ण लिंक</h2>
<ul>
<li>${link(base, 'असली DIET पंजीकरण Google Form (forms.gle)', L.real)}</li>
<li>${link(base, 'Master Google Sheet (Responses)', L.sheet)}</li>
<li>${link(base, 'यह प्रोफ़ाइल Word (.doc) में डाउनलोड करें', L.doc)} | ${link(base, 'PDF / Print व्यू', L.pdf)}</li>
</ul>`;
}

function wrapDoc(inner, title) {
  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>${esc(title)}</title>
<!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>90</w:Zoom></w:WordDocument></xml><![endif]-->
<style>
body{font-family:'Nirmala UI',Mangal,Arial,sans-serif;font-size:11pt;line-height:1.45;color:#1e293b;}
a{color:#1d4ed8;}
h1{color:#1e3a8a;}
h2{color:#0f766e;margin-top:18px;}
@media print{.noprint{display:none !important;}}
</style>
<script>
function copyTeacherFormLink() {
  const formUrl = window.location.origin + '/diet-registration.html';
  const msg = "🏛️ राज्य स्तरीय आंग्ल भाषा (Phonics) कार्यशाला 2026\nSCERT UP लखनऊ एवं ELTI प्रयागराज\n\nसमस्त डायट प्रवक्तागण, कृपया नीचे दिए गए लिंक से अपना आधिकारिक ऑनलाइन पंजीकरण (11 बिंदु) पूर्ण करें:\n👉 फॉर्म लिंक: " + formUrl + "\n\n(फॉर्म सबमिट होते ही आपका डेटा व कार्ड डैशबोर्ड में स्वतः अपडेट हो जाएगा)";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(msg).then(function() {
      alert("✅ नया DIET प्रवक्ता पंजीकरण लिंक व संदेश कॉपी हो गया है!\n\nअब आप इसे WhatsApp पर प्रवक्ताओं को पेस्ट (Paste) करके भेज सकते हैं।");
    }).catch(function() {
      prompt("प्रवक्ताओं को भेजने हेतु यह लिंक कॉपी करें:", formUrl);
    });
  } else {
    prompt("प्रवक्ताओं को भेजने हेतु यह लिंक कॉपी करें:", formUrl);
  }
}

function clearProfilesSearch() {
  const box = document.getElementById('reportSearchBox');
  if (box) box.value = '';
  filterProfilesTable('');
}

function applyReportFilter() {
  const distSelect = document.getElementById('reportDistrictSelect');
  const searchBox = document.getElementById('reportSearchBox');
  const dist = distSelect ? (distSelect.value || '').toLowerCase().trim() : '';
  const query = searchBox ? (searchBox.value || '').toLowerCase().trim() : '';
  
  const rows = document.querySelectorAll('table tr');
  rows.forEach(function(r, idx) {
    if (idx === 0) return;
    const text = (r.innerText || '').toLowerCase();
    const matchesDist = !dist || text.includes(dist);
    const matchesQuery = !query || text.includes(query);
    r.style.display = (matchesDist && matchesQuery) ? '' : 'none';
  });
}

function clearProfilesSearch() {
  const distSelect = document.getElementById('reportDistrictSelect');
  const searchBox = document.getElementById('reportSearchBox');
  if (distSelect) distSelect.value = '';
  if (searchBox) searchBox.value = '';
  applyReportFilter();
}

function uploadPhoto(mobile, input) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  const reader = new FileReader();
  reader.onload = function(e) {
    const badge = document.getElementById('photo-badge');
    if (badge) badge.innerHTML = '⏳ फोटो अपलोड हो रही है...';
    fetch('/api/upload-photo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobile: mobile, image: e.target.result })
    }).then(r => r.json()).then(data => {
      if (data.ok) {
        alert('✅ फोटो सफलतापूर्वक अपलोड हो गई है! वास्तविक फोटो कार्ड पर लोड हो रही है...');
        const t = Date.now();
        const img = document.getElementById('profile-card-img') || document.getElementById('card-preview-img');
        if (img) img.src = '/api/teacher-card?mobile=' + mobile + '&t=' + t;
        if (badge) {
          badge.style.background = '#ecfdf5';
          badge.style.color = '#047857';
          badge.style.border = '1px solid #a7f3d0';
          badge.innerHTML = '🟢 वास्तविक फोटो सक्रिय है';
        }
      } else {
        alert('त्रुटि: ' + (data.message || 'फोटो अपलोड नहीं हो सकी'));
        if (badge) badge.innerHTML = '⚠️ अपलोड विफल';
      }
    }).catch(err => alert('अपलोड में समस्या: ' + err.message));
  };
  reader.readAsDataURL(file);
}

function switchCardPreview(mobile) {
  const img = document.getElementById('card-preview-img');
  const link = document.getElementById('card-preview-link');
  const fullBtn = document.getElementById('card-full-btn');
  const status = document.getElementById('card-photo-status');
  const t = Date.now();
  const url = mobile ? '/api/teacher-card?mobile=' + mobile + '&t=' + t : '/api/teacher-card?t=' + t;
  if (img) img.src = url;
  if (link) link.href = url;
  if (fullBtn) fullBtn.href = url;
  
  if (!mobile) {
    if (status) status.innerHTML = '🎨 आकर्षक शैक्षणिक दृश्य (डिफ़ॉल्ट सीन)';
    return;
  }
  fetch('/api/photo-status?mobile=' + mobile).then(r => r.json()).then(res => {
    if (status) {
      if (res.hasPhoto) {
        status.innerHTML = '🟢 इस प्रवक्ता का वास्तविक फोटो कार्ड पर प्रदर्शित है';
        status.style.color = '#047857';
      } else {
        status.innerHTML = '🎨 इस प्रवक्ता का फोटो उपलब्ध नहीं — आकर्षक शैक्षणिक दृश्य प्रदर्शित है';
        status.style.color = '#0369a1';
      }
    }
  }).catch(() => {});
}

function uploadSelectedPhoto(input) {
  const sel = document.getElementById('card-teacher-selector');
  const mob = sel ? sel.value : null;
  if (!mob) {
    alert('कृपया पहले ड्रॉपडाउन से प्रवक्ता चुनें जिनका फोटो अपलोड करना है!');
    return;
  }
  uploadPhoto(mob, input);
}
</script>
</head><body>${inner}</body></html>`;
}

function allBody(profiles, base) {
  const td = 'border:1px solid #94a3b8;padding:5px 7px;';
  const th = td + 'background:#e0e7ff;font-weight:bold;';
  const rows = profiles.map((p, i) => {
    const f = statusFlags(p);
    const t = (b) => b ? '✅' : '⏳';
    const photoIcon = p.hasPhoto ? '🖼️ (फोटो)' : '🎨 (दृश्य)';
    return `<tr><td style="${td}">${i + 1}</td><td style="${td}"><a href="${esc(base)}/teacher-profile-print?mobile=${p.mobile}" style="font-weight:bold;color:#1e3a8a;">${esc(p.name)}</a> <small style="color:${p.hasPhoto ? '#059669' : '#0284c7'};font-weight:bold;">${photoIcon}</small><br><small style="color:#475569;">${esc([p.designation, p.dietName, p.subject].filter(v => v && v !== '-').join(' • '))}</small></td><td style="${td}">${esc(p.mobile)}</td><td style="${td}">${esc(p.district)}</td><td style="${td}">${t(f.reg)}</td><td style="${td}">${t(f.pre)}${p.bestPre ? ' ' + esc(p.bestPre.percentage) + '%' : ''}</td><td style="${td}">${t(f.final)}${p.bestFinal ? ' ' + esc(p.bestFinal.percentage) + '%' : ''}</td><td style="${td}">${t(f.voice)} ${f.nS}/5</td><td style="${td}">${t(f.reviewed)}</td><td style="${td}"><a href="${esc(base)}/api/teacher-card?mobile=${p.mobile}" target="_blank">कार्ड</a> | <a href="${esc(base)}/teacher-profile.doc?mobile=${p.mobile}">Word</a> | <a href="${esc(base)}/teacher-profile-print?mobile=${p.mobile}">PDF</a> | <a href="https://api.whatsapp.com/send?phone=91${p.mobile}&text=${encodeURIComponent('🏛️ SCERT UP Phonics 2026\nआदरणीय ' + p.name + ' जी, अपना वॉइस टेस्ट व कार्ड लिंक यहाँ देखें:\n' + base + '/teacher-profile-print?mobile=' + p.mobile)}" target="_blank" style="color:#16a34a;font-weight:bold;" title="WhatsApp पर भेजें">💬 WhatsApp</a> | <button type="button" onclick="deleteProfileRow('${p.mobile}')" style="background:#fee2e2;color:#b91c1c;border:1px solid #ef4444;border-radius:4px;padding:2px 6px;font-weight:bold;cursor:pointer;font-size:0.78rem;">🗑️ डिलीट</button></td></tr>`;
  }).join('');
  
  const firstMob = (profiles[0] && profiles[0].mobile) || '';
  const teacherOpts = profiles.map((p, i) => `<option value="${esc(base)}/teacher-profile-print?mobile=${p.mobile}">👤 ${i + 1}. ${esc(p.name)} — ${esc(p.district)} (${p.hasPhoto ? 'फोटो उपलब्ध' : 'शैक्षणिक दृश्य'})</option>`).join('');
  const teacherCardOptions = profiles.map((p, i) => `<option value="${p.mobile}">${i + 1}. ${esc(p.name)} — ${esc(p.district)} [${p.hasPhoto ? '✅ फोटो उपलब्ध' : '🎨 शैक्षणिक दृश्य'}]</option>`).join('');

  return `<h1 style="color:#1e3a8a;">राज्य स्तरीय आंग्ल भाषा (Phonics) कार्यशाला 2026 — समस्त डायट प्रवक्ता सहभागिता एवं प्रगति पंजिका</h1>
<p style="color:#0f766e;font-weight:bold;">SCERT UP लखनऊ एवं ELTI प्रयागराज | कुल प्रवक्ता: ${profiles.length} | <a href="${esc(base)}/teacher-profile.doc?all=1">Word (.doc) में डाउनलोड</a> | <a href="${esc(base)}/teacher-profile-print?all=1">PDF / Print</a> | <a href="${esc(base)}/district-register" style="background:#7e22ce;color:#ffffff;padding:4px 12px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:0.85rem;">📍 75 जनपदवार पंजिका व 5-ग्रुप लिस्ट</a> <a href="${esc(base)}/diet-registration.html" style="background:#16a34a;color:#ffffff;padding:4px 12px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:0.85rem;">📋 डायट प्रवक्ता नया फॉर्म (75 Districts)</a></p>

<div class="noprint" style="background:linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);border:3px solid #3b82f6;border-radius:16px;padding:22px;margin:20px 0 16px 0;display:flex;gap:26px;align-items:center;flex-wrap:wrap;box-shadow:0 8px 24px rgba(30,58,138,0.15);">
  <div style="text-align:center;">
    <a id="card-preview-link" href="${esc(base)}/api/teacher-card?mobile=${esc(firstMob)}" target="_blank" title="क्लिक करके पूरा कार्ड बड़े आकार में देखें">
      <img id="card-preview-img" src="${base}/api/teacher-card?mobile=${esc(firstMob)}" alt="आधिकारिक प्रवक्ता कार्ड" style="width:320px;max-width:100%;height:auto;border-radius:12px;box-shadow:0 10px 25px rgba(0,0,0,0.25);border:3px solid #1e3a8a;transition:0.2s;">
    </a>
    <div id="card-photo-status" style="margin-top:8px;font-size:0.85rem;color:#0369a1;font-weight:bold;">🎨 आकर्षक शैक्षणिक दृश्य (डिफ़ॉल्ट सीन सक्रिय)</div>
  </div>
  <div style="flex:1;min-width:300px;">
    <div style="display:inline-block;background:#1e3a8a;color:#fde047;font-weight:bold;padding:4px 12px;border-radius:20px;font-size:0.85rem;margin-bottom:10px;">🏛️ SCERT UP लखनऊ एवं ELTI प्रयागराज</div>
    <h2 style="margin:0 0 8px 0;color:#1e3a8a;font-size:1.45rem;">🖼️ आधिकारिक डायट प्रवक्ता सहभागिता एवं प्रगति कार्ड</h2>
    <p style="margin:0 0 14px 0;color:#334155;font-size:0.95rem;line-height:1.5;">
      💡 <b>नया अपडेट:</b> जिन प्रवक्ताओं का व्यक्तिगत फोटो उपलब्ध नहीं है, वहाँ सुंदर <b>शैक्षणिक दृश्य (Educational Scene)</b> प्रदर्शित है। प्रवक्ता का फोटो अपलोड होते ही तुरंत उनका असली फोटो कार्ड पर जुड़ जाता है!
    </p>

    <div style="margin-bottom:14px;background:#ffffff;padding:12px 14px;border-radius:8px;border:1px solid #93c5fd;">
      <label style="font-weight:bold;color:#1e3a8a;display:block;margin-bottom:6px;font-size:0.95rem;">👁️ कार्ड में देखने हेतु प्रवक्ता चुनें (Select Lecturer):</label>
      <select id="card-teacher-selector" onchange="switchCardPreview(this.value)" style="width:100%;padding:9px 12px;border:2px solid #3b82f6;border-radius:6px;font-weight:bold;color:#1e3a8a;font-size:0.95rem;background:#f8fafc;cursor:pointer;">
        <option value="">-- डिफ़ॉल्ट कार्ड (शैक्षणिक दृश्य) --</option>
        ${teacherCardOptions}
      </select>
    </div>

    <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;">
      <a id="card-full-btn" href="${esc(base)}/api/teacher-card" target="_blank" style="background:#1e3a8a;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:0.95rem;box-shadow:0 4px 12px rgba(30,58,138,0.3);">🔍 पूरा पोस्टर बड़े आकार में देखें ➔</a>
      <label style="cursor:pointer;background:#0284c7;color:#fff;padding:10px 18px;border-radius:8px;font-weight:bold;font-size:0.95rem;box-shadow:0 4px 12px rgba(2,132,199,0.3);display:inline-flex;align-items:center;gap:6px;">
        📷 <span>फोटो अपलोड / बदलें</span>
        <input type="file" accept="image/*" style="display:none;" onchange="uploadSelectedPhoto(this)">
      </label>
      <a href="${esc(base)}/teacher-profile.doc?all=1" style="background:#059669;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:0.95rem;box-shadow:0 4px 12px rgba(5,150,105,0.3);">📄 Word (.doc) मास्टर</a>
      <a href="${esc(base)}/teacher-profile-print?all=1" style="background:#d97706;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:0.95rem;box-shadow:0 4px 12px rgba(217,119,6,0.3);">🖨️ PDF प्रिंट</a>
    </div>
  </div>
</div>

<div class="noprint" style="background:#ffffff;border:2px solid #0284c7;border-radius:12px;padding:16px 20px;margin:18px 0;box-shadow:0 4px 14px rgba(2,132,199,0.12);">
  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
    <div style="font-weight:bold;color:#0369a1;font-size:1.05rem;display:flex;align-items:center;gap:8px;">
      <span>🔍 डायट प्रवक्ता खोज व रिस्पॉन्स पैनल (Search Lecturer by Name, Mobile or District):</span>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <a href="${esc(base)}/diet-registration.html" target="_blank" style="background:#ea580c;color:#fff;padding:6px 14px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:0.85rem;display:inline-flex;align-items:center;gap:5px;box-shadow:0 2px 8px rgba(234,88,12,0.35);" title="नया डायट प्रवक्ता पंजीकरण फॉर्म खोलें">
        📋 <span>डायट प्रवक्ता नया फॉर्म (75 Districts)</span>
      </a>
      <a href="https://api.whatsapp.com/send?phone=918960040776" target="_blank" style="background:linear-gradient(135deg, #10b981 0%, #059669 100%);color:#fff;padding:6px 14px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:0.85rem;display:inline-flex;align-items:center;gap:6px;box-shadow:0 2px 8px rgba(16,185,129,0.35);" title="सीधे WhatsApp पर चैट खोलें (8960040776)">
        <span>💬</span>
        <span>चैट: 8960040776</span>
      </a>
      <a href="https://docs.google.com/forms" target="_blank" style="background:#7c3aed;color:#fff;padding:6px 12px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:0.85rem;display:inline-flex;align-items:center;gap:5px;" title="Google Forms में प्रश्न या सेटिंग्स एडिट करें">
        ✏️ <span>Google Form एडिट करें</span>
      </a>
      <a href="https://docs.google.com/spreadsheets/d/1rAznxxZJxZ-Rc72o_ag1aNWpNVcNZRuFwJwOrxB_eQI/edit" target="_blank" style="background:#059669;color:#fff;padding:6px 12px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:0.85rem;display:inline-flex;align-items:center;gap:5px;" title="Google Drive में Master Sheet Responses खोलें">
        📗 <span>Google Drive रिस्पॉन्स शीट</span>
      </a>
      <a href="https://drive.google.com/drive/folders/18USHu9UlcgYatww4pgjJ7nzmTH0FEE11" target="_blank" style="background:#0284c7;color:#fff;padding:6px 12px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:0.85rem;display:inline-flex;align-items:center;gap:5px;" title="Google Drive मुख्य फ़ोल्डर खोलें">
        📁 <span>Google Drive फ़ोल्डर</span>
      </a>
    </div>
  </div>
  <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end;">
    <div style="flex:1;min-width:240px;">
      <label style="font-weight:bold;color:#0369a1;font-size:0.88rem;display:block;margin-bottom:4px;">📍 जनपद चुनें (District Dropdown):</label>
      <select id="reportDistrictSelect" onchange="applyReportFilter()" style="width:100%;padding:10px 14px;border:2px solid #0284c7;border-radius:8px;font-size:0.92rem;font-weight:bold;color:#0c4a6e;background:#ffffff;cursor:pointer;outline:none;">
        <option value="">-- सभी जनपद (All Districts) --</option>
        <option value="प्रयागराज">📍 प्रयागराज (Prayagraj)</option>
        <option value="वाराणसी">📍 वाराणसी (Varanasi)</option>
        <option value="लखनऊ">📍 लखनऊ (Lucknow)</option>
        <option value="गोरखपुर">📍 गोरखपुर (Gorakhpur)</option>
        <option value="मेरठ">📍 मेरठ (Meerut)</option>
        <option value="आगरा">📍 आगरा (Agra)</option>
        <option value="कानपुर">📍 कानपुर (Kanpur)</option>
        <option value="अयोध्या">📍 अयोध्या (Ayodhya)</option>
        <option value="झांसी">📍 झांसी (Jhansi)</option>
        <option value="बरेली">📍 बरेली (Bareilly)</option>
        <option value="अलीगढ़">📍 अलीगढ़ (Aligarh)</option>
        <option value="मुरादाबाद">📍 मुरादाबाद (Moradabad)</option>
        <option value="सहारनपुर">📍 सहारनपुर (Saharanpur)</option>
        <option value="मिर्ज़ापुर">📍 मिर्ज़ापुर (Mirzapur)</option>
        <option value="बस्ती">📍 बस्ती (Basti)</option>
        <option value="आजमगढ़">📍 आजमगढ़ (Azamgarh)</option>
        <option value="गोंडा">📍 गोंडा (Gonda)</option>
        <option value="बांदा">📍 बांदा (Banda)</option>
        <option value="चित्रकूट">📍 चित्रकूट (Chitrakoot)</option>
      </select>
    </div>
    <div style="flex:2;min-width:260px;">
      <label style="font-weight:bold;color:#0369a1;font-size:0.88rem;display:block;margin-bottom:4px;">👤 शिक्षक नाम या मोबाइल नंबर से खोजें:</label>
      <div style="display:flex;gap:8px;">
        <input type="text" id="reportSearchBox" oninput="applyReportFilter()" placeholder="🔍 नाम या 10-अंकीय मोबाइल नंबर लिखकर खोजें..." style="flex:1;padding:10px 14px;border:2px solid #38bdf8;border-radius:8px;font-size:0.92rem;font-weight:bold;color:#0c4a6e;background:#ffffff;outline:none;">
        <button type="button" onclick="clearProfilesSearch()" style="background:#e2e8f0;color:#334155;border:none;padding:10px 16px;border-radius:8px;font-weight:bold;cursor:pointer;font-size:0.9rem;white-space:nowrap;">✖️ रीसेट</button>
      </div>
    </div>
  </div>
</div>

<div class="noprint" style="background:#ffffff;border:2px solid #3b82f6;border-radius:12px;padding:16px 20px;margin:18px 0;display:flex;gap:20px;align-items:center;flex-wrap:wrap;box-shadow:0 4px 12px rgba(0,0,0,0.06);">
  <div style="flex:1;min-width:280px;">
    <label style="font-weight:bold;color:#1e3a8a;display:block;margin-bottom:6px;font-size:1rem;">👤 प्रवक्ता नाम या मोबाइल नंबर टाइप करें / चुनें:</label>
    <div style="display:flex;gap:6px;margin-bottom:6px;">
      <input type="text" id="reportTeacherTypeBox" oninput="filterReportLecturerSelect(this.value)" onkeydown="if(event.key==='Enter'){openReportTypedTeacher();}" placeholder="✍️ शिक्षक का नाम या 10-अंकीय मोबाइल लिखें..." style="flex:1;padding:8px 12px;border:2px solid #3b82f6;border-radius:6px;font-weight:bold;color:#1e3a8a;background:#fff;font-size:0.9rem;outline:none;">
      <button type="button" onclick="openReportTypedTeacher()" style="background:#1e3a8a;color:#fff;border:none;padding:8px 14px;border-radius:6px;font-weight:bold;font-size:0.85rem;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:4px;">👁️ कार्ड खोलें</button>
    </div>
    <select id="reportLecturerSelect" onchange="if(this.value) window.open(this.value, '_blank')" style="width:100%;padding:10px 14px;border:2px solid #3b82f6;border-radius:8px;font-size:0.95rem;font-weight:bold;background:#f8fafc;color:#1e3a8a;cursor:pointer;">
      <option value="">-- या ड्रॉपडाउन सूची से प्रवक्ता चुनें (Select to Open Profile) --</option>
      ${teacherOpts}
    </select>
  </div>
  <div style="flex:1;min-width:280px;">
    <label style="font-weight:bold;color:#0f766e;display:block;margin-bottom:6px;font-size:1rem;">⚡ कार्यशाला फॉर्म्स व लिंक्स (Quick Actions Dropdown):</label>
    <select onchange="if(this.value==='REFRESH'){location.reload();}else if(this.value){window.open(this.value, '_blank');}" style="width:100%;padding:10px 14px;border:2px solid #0f766e;border-radius:8px;font-size:0.95rem;font-weight:bold;background:#f0fdf4;color:#065f46;cursor:pointer;">
      <option value="">-- कार्यशाला फॉर्म / लिंक चुनें --</option>
      <option value="${esc(base)}/diet-registration.html">📋 1. DIET प्रवक्ता आधिकारिक पंजीकरण फॉर्म (UP 75 Districts)</option>
      <option value="REFRESH">🔄 2. डैशबोर्ड रिफ्रेश करें (फॉर्म भरने के बाद नए शिक्षक लोड करें)</option>
      <option value="${esc(base)}/google-form-live.html?form=registration">📋 3. डायट प्रवक्ता पंजीकरण फॉर्म</option>
      <option value="${esc(base)}/google-form-live.html?tab=responses">📊 4. सभी फॉर्म्स के लाइव रिस्पॉन्स व अंक</option>
      <option value="https://docs.google.com/spreadsheets/d/1rAznxxZJxZ-Rc72o_ag1aNWpNVcNZRuFwJwOrxB_eQI/edit">📗 5. Master Google Sheet (ऑनलाइन)</option>
      <option value="https://drive.google.com/drive/folders/18USHu9UlcgYatww4pgjJ7nzmTH0FEE11">📁 6. Google Drive मुख्य फ़ोल्डर</option>
      <option value="${esc(base)}/api/teacher-card">🖼️ 7. आधिकारिक प्रवक्ता पोस्टर कार्ड</option>
      <option value="${esc(base)}/teacher-profile.doc?all=1">📄 8. मास्टर Word (.doc) रिपोर्ट डाउनलोड करें</option>
      <option value="${esc(base)}/teacher-profile-print?all=1">🖨️ 9. PDF प्रिंट व्यू (प्रिंट / PDF सेव करें)</option>
    </select>
    <div style="margin-top: 8px; display: flex; gap: 8px; flex-wrap: wrap;">
      <button type="button" onclick="copyTeacherFormLink()" style="background: #059669; color: #fff; border: none; padding: 7px 13px; border-radius: 6px; font-weight: bold; font-size: 0.84rem; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; box-shadow: 0 2px 6px rgba(5,150,105,0.3);" title="व्हाट्सएप आमंत्रण संदेश व लिंक कॉपी करें">
        📋 <span>फॉर्म लिंक कॉपी करें</span>
      </button>
      <a href="${esc(base)}/diet-registration.html" target="_blank" style="background: #1e3a8a; color: #fff; padding: 7px 13px; border-radius: 6px; font-weight: bold; font-size: 0.84rem; text-decoration: none; display: inline-flex; align-items: center; gap: 5px;" title="DIET Form खोलें">
        👁️ <span>फॉर्म खोलें</span>
      </a>
      <a href="https://docs.google.com/forms" target="_blank" style="background: #7c3aed; color: #fff; padding: 7px 13px; border-radius: 6px; font-weight: bold; font-size: 0.84rem; text-decoration: none; display: inline-flex; align-items: center; gap: 5px; box-shadow: 0 2px 6px rgba(124,58,237,0.3);" title="Google Forms में प्रश्न या सेटिंग्स बदलें">
        ✏️ <span>Google Form एडिट करें</span>
      </a>
      <a href="https://docs.google.com/spreadsheets/d/1rAznxxZJxZ-Rc72o_ag1aNWpNVcNZRuFwJwOrxB_eQI/edit" target="_blank" style="background: #0d9488; color: #fff; padding: 7px 13px; border-radius: 6px; font-weight: bold; font-size: 0.84rem; text-decoration: none; display: inline-flex; align-items: center; gap: 5px; box-shadow: 0 2px 6px rgba(13,148,136,0.3);" title="Google Drive में Master Sheet Responses खोलें">
        📗 <span>Drive रिस्पॉन्स शीट</span>
      </a>
      <a href="https://drive.google.com/drive/folders/18USHu9UlcgYatww4pgjJ7nzmTH0FEE11" target="_blank" style="background: #0284c7; color: #fff; padding: 7px 13px; border-radius: 6px; font-weight: bold; font-size: 0.84rem; text-decoration: none; display: inline-flex; align-items: center; gap: 5px;" title="Google Drive मुख्य फ़ोल्डर खोलें">
        📁 <span>Google Drive</span>
      </a>
      <button type="button" onclick="location.reload()" style="background: #d97706; color: #fff; border: none; padding: 7px 13px; border-radius: 6px; font-weight: bold; font-size: 0.84rem; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; box-shadow: 0 2px 6px rgba(217,119,6,0.3);" title="डैशबोर्ड रिफ्रेश करें">
        🔄 <span>रिफ्रेश</span>
      </button>
      <button type="button" onclick="clearAllReportProfiles()" style="background: #dc2626; color: #fff; border: none; padding: 7px 13px; border-radius: 6px; font-weight: bold; font-size: 0.84rem; cursor: pointer; display: inline-flex; align-items: center; gap: 5px;" title="सभी रिस्पॉन्स डिलीट करें">
        🗑️ <span>सभी रिस्पॉन्स डिलीट करें</span>
      </button>
    </div>
  </div>
</div>

<div class="noprint" style="background:#ffffff;border:2px solid #0284c7;border-radius:12px;padding:16px 20px;margin:18px 0;box-shadow:0 4px 14px rgba(2,132,199,0.12);">
  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
    <div style="font-weight:bold;color:#0369a1;font-size:1.05rem;display:flex;align-items:center;gap:8px;">
      <span>🔍 डायट प्रवक्ता खोज व रिस्पॉन्स पैनल (Search Lecturer by Name, Mobile or District):</span>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <a href="https://docs.google.com/forms" target="_blank" style="background:#7c3aed;color:#fff;padding:6px 12px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:0.85rem;display:inline-flex;align-items:center;gap:5px;" title="Google Forms में प्रश्न या सेटिंग्स एडिट करें">
        ✏️ <span>Google Form एडिट करें</span>
      </a>
      <a href="https://docs.google.com/spreadsheets/d/1rAznxxZJxZ-Rc72o_ag1aNWpNVcNZRuFwJwOrxB_eQI/edit" target="_blank" style="background:#059669;color:#fff;padding:6px 12px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:0.85rem;display:inline-flex;align-items:center;gap:5px;" title="Google Drive में Master Sheet Responses खोलें">
        📗 <span>Google Drive रिस्पॉन्स शीट</span>
      </a>
      <a href="https://drive.google.com/drive/folders/18USHu9UlcgYatww4pgjJ7nzmTH0FEE11" target="_blank" style="background:#0284c7;color:#fff;padding:6px 12px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:0.85rem;display:inline-flex;align-items:center;gap:5px;" title="Google Drive मुख्य फ़ोल्डर खोलें">
        📁 <span>Google Drive फ़ोल्डर</span>
      </a>
    </div>
  </div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;">
    <input type="text" id="reportSearchBox" oninput="filterProfilesTable(this.value)" placeholder="🔍 नाम, 10-अंकीय मोबाइल नंबर (जैसे 9839), या जनपद (जैसे वाराणसी, प्रयागराज) लिखकर तुरंत खोजें..." style="flex:1;min-width:280px;padding:10px 14px;border:2px solid #38bdf8;border-radius:8px;font-size:0.95rem;font-weight:bold;color:#0c4a6e;background:#f0f9ff;outline:none;">
    <button type="button" onclick="clearProfilesSearch()" style="background:#e2e8f0;color:#334155;border:none;padding:10px 16px;border-radius:8px;font-weight:bold;cursor:pointer;font-size:0.9rem;">✖️ रीसेट</button>
  </div>
</div>

<table style="border-collapse:collapse;width:100%;"><tr><td style="${th}">#</td><td style="${th}">नाम व फोटो स्थिति</td><td style="${th}">मोबाइल</td><td style="${th}">जनपद</td><td style="${th}">पंजीकरण</td><td style="${th}">Pre-Test</td><td style="${th}">Final-Test</td><td style="${th}">वॉइस</td><td style="${th}">मूल्यांकन</td><td style="${th}">लिंक</td></tr>${rows}</table>` + `
<script>
async function deleteProfileRow(mobile) {
  if (!confirm('क्या आप इस शिक्षक का रिस्पॉन्स डिलीट करना चाहते हैं? (' + mobile + ')')) return;
  await fetch('/api/delete-form-response', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'registration', mobile })
  });
  location.reload();
}
async function clearAllReportProfiles() {
  if (!confirm('क्या आप सभी पुराने/डेमो रिस्पॉन्स डिलीट करना चाहते हैं?')) return;
  await fetch('/api/clear-all-form-responses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ target: 'all' })
  });
  location.reload();
}
</script>
`;
}

// returns true if handled
function handle(req, res, reqPath, query, dir, base) {
  const send = (code, type, body, extra) => { res.writeHead(code, Object.assign({ 'Content-Type': type + '; charset=UTF-8', 'Cache-Control': 'no-cache' }, extra || {})); res.end(body); return true; };
  const profiles = () => buildProfiles(dir);

  // API: Teacher Profiles JSON
  if (reqPath === '/api/teacher-profiles') {
    return send(200, 'application/json', JSON.stringify(profiles().map(p => Object.assign({ name: p.name, mobile: p.mobile, district: p.district, hasPhoto: p.hasPhoto }, statusFlags(p)))));
  }

  // API: Photo Status
  if (reqPath === '/api/photo-status') {
    const mob = digits(query.mobile);
    const hasPhoto = hasTeacherPhoto(dir, mob);
    return send(200, 'application/json', JSON.stringify({ ok: true, mobile: mob, hasPhoto: hasPhoto }));
  }

  // API: Teacher Card Image (Per-Teacher Official Poster Card matching SCERT/ELTI design)
  if (reqPath === '/api/teacher-card') {
    const mob = digits(query.mobile);
    const allPs = profiles();
    const p = (mob ? allPs.find(x => x.mobile === mob || x.mobile === query.mobile) : null) || allPs[0];
    if (p) {
      const f = statusFlags(p);
      const regId = (p.reg && p.reg.id) || (p.voice && p.voice.regId) || (p.pre[0] && p.pre[0].id) || 'SCERT-2026';
      const mobText = p.mobile && !String(p.mobile).startsWith('NAME_') ? p.mobile : 'पंजीकरण से प्रतीक्षित';
      const emailText = (p.reg && p.reg.email && p.reg.email !== '-') ? p.reg.email : ((p.voice && p.voice.email && p.voice.email !== '-') ? p.voice.email : 'phonics.scert2026@gmail.com');
      const distDiet = [p.district, p.dietName].filter(v => v && v !== '-').join(' / ') || 'Uttar Pradesh';
      const desigText = (p.designation && p.designation !== '-') ? p.designation : 'DIET प्रवक्ता / शिक्षक';

      const preScore = f.pre && p.bestPre ? `${p.bestPre.correctCount || p.bestPre.score}/${p.bestPre.totalQuestions || p.bestPre.maxScore || 25}` : '—';
      const preDate = f.pre && p.bestPre ? String(p.bestPre.submittedAtFormatted || '').split(' ')[0] : '—';
      const preStatus = f.pre && p.bestPre ? `पूर्ण (${preScore} • ${p.bestPre.percentage}%)` : 'शेष (Pending)';
      const finalStatus = f.final && p.bestFinal ? `पूर्ण (${p.bestFinal.score}/${p.bestFinal.maxScore})` : 'शेष (Pending)';
      const voiceStatus = f.voice ? `पूर्ण (${f.nS}/5 साउंड)` : `शेष (Pending) (${f.nS}/5)`;
      const revStatus = f.reviewed && p.voice && p.voice.feedback ? `पूर्ण (${p.voice.feedback.score}%)` : 'शेष (Pending)';

      const sounds = (p.voice && p.voice.assignment && Array.isArray(p.voice.assignment.sounds)) ? p.voice.assignment.sounds.slice(0, 5) : [];
      const voiceRowsSvg = sounds.length > 0
        ? sounds.map((s, idx) => `<text x="384" y="${736 + idx * 20}" fill="#1e293b" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600">${idx + 1}. ${esc(s.ipa || '')} — ${esc(s.word || '')}</text>`).join('')
        : `<text x="535" y="772" text-anchor="middle" fill="#1e40af" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700">ध्वनियाँ पंजीकरण से आवंटित</text>`;

      const m = p.mobile;
      const L = {
        dietForm: `${base}/diet-registration.html`,
        pre: `${base}/google-form-live.html?form=pretest`,
        final: `${base}/google-form-live.html?form=finaltest`,
        voice: `${base}/google-form-live.html?form=voicetest&mobile=${m}`,
        resp: `${base}/google-form-live.html?tab=responses`,
        sheet: 'https://docs.google.com/spreadsheets/d/1rAznxxZJxZ-Rc72o_ag1aNWpNVcNZRuFwJwOrxB_eQI/edit',
        doc: `${base}/teacher-profile.doc?mobile=${m}`,
        pdf: `${base}/teacher-profile-print?mobile=${m}`
      };
      const scertUri = fileToDataUri(path.join(dir, 'assets', 'scert_up_seal_clean.png'), 'image/png');
      const eltiUri = fileToDataUri(path.join(dir, 'assets', 'elti_official_logo_clean.png'), 'image/png');
      const photoUri = getTeacherPhotoDataUri(dir, p.mobile);

      const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="724" height="1024" viewBox="0 0 724 1024">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#bae6fd"/>
      <stop offset="30%" stop-color="#fef9c3"/>
      <stop offset="68%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#bbf7d0"/>
    </linearGradient>
    <linearGradient id="navyHdr" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0a1e5c"/>
      <stop offset="50%" stop-color="#1d4ed8"/>
      <stop offset="100%" stop-color="#0a1e5c"/>
    </linearGradient>
    <linearGradient id="redRibbon" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#991b1b"/>
      <stop offset="30%" stop-color="#ef4444"/>
      <stop offset="70%" stop-color="#dc2626"/>
      <stop offset="100%" stop-color="#991b1b"/>
    </linearGradient>
    <linearGradient id="scrollGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="50%" stop-color="#fde68a"/>
      <stop offset="100%" stop-color="#fcd34d"/>
    </linearGradient>
    <linearGradient id="purpleHdr" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#4c1d95"/>
      <stop offset="50%" stop-color="#7e22ce"/>
      <stop offset="100%" stop-color="#581c87"/>
    </linearGradient>
    <linearGradient id="greenHdr" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#14532d"/>
      <stop offset="100%" stop-color="#16a34a"/>
    </linearGradient>
    <linearGradient id="btnBlue" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3b82f6"/>
      <stop offset="100%" stop-color="#1d4ed8"/>
    </linearGradient>
    <linearGradient id="quoteGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#dc2626"/>
      <stop offset="100%" stop-color="#991b1b"/>
    </linearGradient>
    <clipPath id="photoClip"><rect x="16" y="160" width="152" height="198" rx="14"/></clipPath>
  </defs>

  <rect width="724" height="1024" fill="url(#sky)"/>
  <circle cx="362" cy="80" r="190" fill="rgba(255,255,255,0.45)"/>
  <rect x="6" y="6" width="712" height="1012" rx="14" fill="none" stroke="#1e3a8a" stroke-width="3.5"/>
  <rect x="11" y="11" width="702" height="1002" rx="11" fill="none" stroke="#f59e0b" stroke-width="1.5"/>

  <!-- Top Logos & Title -->
  ${scertUri ? `<image href="${scertUri}" x="14" y="12" width="118" height="118"/>` : ''}
  ${eltiUri ? `<image href="${eltiUri}" x="592" y="12" width="118" height="118"/>` : ''}
  <text x="362" y="42" text-anchor="middle" fill="#0f296e" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="29" font-weight="900">SCERT UP लखनऊ एवं</text>
  <text x="362" y="75" text-anchor="middle" fill="#ea580c" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="27" font-weight="900">ELTI प्रयागराज</text>
  <text x="362" y="99" text-anchor="middle" fill="#1e3a8a" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="16" font-weight="900">— प्रवक्ता —</text>

  <!-- Ribbon with tails -->
  <polygon points="198,116 238,116 226,133 238,148 198,148 210,133" fill="#7f1d1d"/>
  <polygon points="526,116 486,116 498,133 486,148 526,148 514,133" fill="#7f1d1d"/>
  <rect x="228" y="108" width="268" height="36" rx="18" fill="url(#redRibbon)" stroke="#fde047" stroke-width="2"/>
  <text x="362" y="133" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="21" font-weight="900">प्रोफ़ाइल</text>

  <!-- Official Account Pill -->
  <rect x="184" y="150" width="356" height="24" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="362" y="166" text-anchor="middle" fill="#78350f" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="800">✉️ आधिकारिक खाता: phonics.scert2026@gmail.com</text>

  <!-- Left Photo / Scene Frame -->
  <rect x="16" y="160" width="152" height="198" rx="14" fill="#ffffff" stroke="#1e3a8a" stroke-width="3"/>
  ${photoUri ? `<image href="${photoUri}" x="16" y="160" width="152" height="198" preserveAspectRatio="xMidYMid slice" clip-path="url(#photoClip)"/>` : ''}

  <!-- Center Colourful Teacher Details Card -->
  <rect x="180" y="178" width="366" height="184" rx="12" fill="#ffffff" stroke="#1e40af" stroke-width="2"/>
  <rect x="182" y="180" width="362" height="22" rx="6" fill="#eff6ff"/>
  <rect x="182" y="224" width="362" height="22" fill="#eff6ff"/>
  <rect x="182" y="268" width="362" height="22" fill="#eff6ff"/>
  <rect x="182" y="312" width="362" height="22" fill="#eff6ff"/>

  <text x="190" y="196" fill="#1e3a8a" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="11.5" font-weight="800">👤 नाम:</text>
  <text x="276" y="196" fill="#0f172a" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="13" font-weight="900">${esc(p.name.slice(0, 32))}</text>

  <text x="190" y="218" fill="#1e3a8a" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="11.5" font-weight="800">📱 मोबाइल:</text>
  <text x="276" y="218" fill="#0f172a" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="800">${esc(mobText)}</text>

  <text x="190" y="240" fill="#1e3a8a" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="11.5" font-weight="800">🏛️ जनपद/डायट:</text>
  <text x="276" y="240" fill="#0f172a" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="11" font-weight="700">${esc(distDiet.slice(0, 38))}</text>

  <text x="190" y="262" fill="#1e3a8a" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="11.5" font-weight="800">✉️ ईमेल:</text>
  <text x="276" y="262" fill="#0f172a" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700">${esc(emailText.slice(0, 38))}</text>

  <text x="190" y="284" fill="#1e3a8a" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="11.5" font-weight="800">💼 पदनाम:</text>
  <text x="276" y="284" fill="#0f172a" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="11" font-weight="700">${esc(desigText.slice(0, 38))}</text>

  <text x="190" y="306" fill="#1e3a8a" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="11.5" font-weight="800">🎓 विषय/लिंग:</text>
  <text x="276" y="306" fill="#047857" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="800">${esc(((p.subject && p.subject !== '-' ? p.subject : 'English') + ' • ' + ((p.reg && p.reg.gender && p.reg.gender !== '-') ? p.reg.gender : '-') + ' • ' + regId).slice(0, 42))}</text>

  <text x="190" y="328" fill="#1e3a8a" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="11.5" font-weight="800">📘 पूर्व प्रशिक्षण:</text>
  <text x="276" y="328" fill="#0f172a" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700">${esc((((p.reg && p.reg.priorTraining && p.reg.priorTraining !== '-') ? p.reg.priorTraining : 'No') + '  |  ' + ((p.reg && (p.reg.registeredAtFormatted || p.reg.submittedAtFormatted)) || '-')).slice(0, 42))}</text>

  <text x="190" y="350" fill="#1e3a8a" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="11.5" font-weight="800">💡 अपेक्षाएं:</text>
  <text x="276" y="350" fill="#334155" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="10.8" font-weight="600">${esc(((p.reg && p.reg.expectations && p.reg.expectations !== '-') ? p.reg.expectations : 'Phonics & Phonetics Training').slice(0, 44))}</text>

  <!-- Right Golden Parchment Scroll + Stacked Books -->
  <rect x="556" y="164" width="152" height="186" rx="14" fill="url(#scrollGrad)" stroke="#b45309" stroke-width="2.5"/>
  <rect x="550" y="158" width="164" height="14" rx="7" fill="#d97706" stroke="#92400e" stroke-width="1.5"/>
  <rect x="550" y="342" width="164" height="14" rx="7" fill="#d97706" stroke="#92400e" stroke-width="1.5"/>
  <text x="632" y="212" text-anchor="middle" fill="#1e3a8a" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="24" font-weight="900">सीखें...</text>
  <text x="632" y="254" text-anchor="middle" fill="#dc2626" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="24" font-weight="900">सिखाएँ...</text>
  <text x="632" y="296" text-anchor="middle" fill="#15803d" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="23" font-weight="900">आगे बढ़ें...</text>
  <rect x="646" y="316" width="52" height="8" rx="3" fill="#dc2626"/><rect x="649" y="325" width="48" height="8" rx="3" fill="#2563eb"/><rect x="645" y="334" width="54" height="8" rx="3" fill="#16a34a"/>

  <!-- Activity Status Banner -->
  <rect x="16" y="370" width="692" height="34" rx="17" fill="url(#navyHdr)" stroke="#fbbf24" stroke-width="1.5"/>
  <text x="362" y="393" text-anchor="middle" fill="#fde047" font-family="Segoe UI, Noto Sans Devanagari, Arial, sans-serif" font-size="18" font-weight="900">गतिविधि सारांश (Activity Status)</text>

  <!-- Zebra Activity Table -->
  <rect x="16" y="408" width="692" height="186" rx="10" fill="#ffffff" stroke="#1e3a8a" stroke-width="2"/>
  <rect x="16" y="408" width="692" height="30" rx="8" fill="#1d4ed8"/>
  <text x="36" y="428" fill="#ffffff" font-size="13" font-weight="800">क्र.सं.</text>
  <text x="135" y="428" fill="#ffffff" font-size="13" font-weight="800">गतिविधि</text>
  <text x="378" y="428" fill="#ffffff" font-size="13" font-weight="800">स्थिति (Status)</text>
  <text x="572" y="428" fill="#ffffff" font-size="13" font-weight="800">सक्रिय लिंक (Click)</text>

  <rect x="18" y="439" width="688" height="30" fill="#f0f9ff"/>
  <text x="42" y="459" fill="#0f172a" font-size="12.5" font-weight="800">1.</text>
  <text x="98" y="459" fill="#0f172a" font-size="12.5" font-weight="700">पंजीकरण फॉर्म</text>
  <text x="350" y="459" fill="${f.reg ? '#047857' : '#b45309'}" font-size="12.5" font-weight="800">${f.reg ? '✅ पूर्ण (Done)' : '⏳ शेष (Pending)'}</text>
  <a href="${esc(L.dietForm)}" target="_blank" style="cursor:pointer;"><rect x="558" y="442" width="138" height="23" rx="6" fill="url(#btnBlue)"/><text x="627" y="458" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">👆 पंजीकरण फॉर्म खोलें</text></a>

  <text x="42" y="489" fill="#0f172a" font-size="12.5" font-weight="800">2.</text>
  <text x="98" y="489" fill="#0f172a" font-size="12.5" font-weight="700">Pre-Test (25 प्रश्न)</text>
  <text x="350" y="489" fill="${f.pre ? '#047857' : '#b45309'}" font-size="12.5" font-weight="800">${esc(preStatus)}</text>
  <a href="${esc(L.pre)}" target="_blank" style="cursor:pointer;"><rect x="558" y="472" width="138" height="23" rx="6" fill="url(#btnBlue)"/><text x="627" y="488" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">👆 Pre-Test फॉर्म खोलें</text></a>

  <rect x="18" y="499" width="688" height="30" fill="#f0f9ff"/>
  <text x="42" y="519" fill="#0f172a" font-size="12.5" font-weight="800">3.</text>
  <text x="98" y="519" fill="#0f172a" font-size="12.5" font-weight="700">Final Post-Test</text>
  <text x="350" y="519" fill="${f.final ? '#047857' : '#b45309'}" font-size="12.5" font-weight="800">${esc(finalStatus)}</text>
  <a href="${esc(L.final)}" target="_blank" style="cursor:pointer;"><rect x="558" y="502" width="138" height="23" rx="6" fill="url(#btnBlue)"/><text x="627" y="518" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">👆 Final-Test खोलें</text></a>

  <text x="42" y="549" fill="#0f172a" font-size="12.5" font-weight="800">4.</text>
  <text x="98" y="549" fill="#0f172a" font-size="12.5" font-weight="700">वॉइस टेस्ट (5 साउंड + 1 वाक्य)</text>
  <text x="350" y="549" fill="${f.voice ? '#047857' : '#b45309'}" font-size="12.5" font-weight="800">${esc(voiceStatus)}</text>
  <a href="${esc(L.voice)}" target="_blank" style="cursor:pointer;"><rect x="558" y="532" width="138" height="23" rx="6" fill="url(#btnBlue)"/><text x="627" y="548" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">👆 वॉइस फॉर्म खोलें</text></a>

  <rect x="18" y="559" width="688" height="32" rx="6" fill="#f0f9ff"/>
  <text x="42" y="580" fill="#0f172a" font-size="12.5" font-weight="800">5.</text>
  <text x="98" y="580" fill="#0f172a" font-size="12.5" font-weight="700">प्रशिक्षक मूल्यांकन</text>
  <text x="350" y="580" fill="${f.reviewed ? '#047857' : '#b45309'}" font-size="12.5" font-weight="800">${esc(revStatus)}</text>
  <a href="${esc(L.resp)}" target="_blank" style="cursor:pointer;"><rect x="558" y="563" width="138" height="23" rx="6" fill="url(#btnBlue)"/><text x="627" y="579" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">👆 सभी Responses</text></a>

  <!-- Two Purple Cards -->
  <rect x="16" y="604" width="340" height="172" rx="12" fill="#ffffff" stroke="#7e22ce" stroke-width="2"/>
  <rect x="16" y="604" width="340" height="32" rx="10" fill="url(#purpleHdr)"/>
  <text x="186" y="625" text-anchor="middle" fill="#ffffff" font-size="14.5" font-weight="900">Pre-Test / Final-Test परिणाम</text>
  <rect x="24" y="642" width="324" height="24" fill="#ede9fe"/>
  <text x="32" y="658" fill="#4c1d95" font-size="11.5" font-weight="800">परीक्षा</text>
  <text x="118" y="658" fill="#4c1d95" font-size="11.5" font-weight="800">दिनांक</text>
  <text x="204" y="658" fill="#4c1d95" font-size="11.5" font-weight="800">अंक</text>
  <text x="264" y="658" fill="#4c1d95" font-size="11.5" font-weight="800">परिणाम</text>
  <text x="32" y="692" fill="#0f172a" font-size="12" font-weight="800">Pre-Test</text>
  <text x="114" y="692" fill="#334155" font-size="11">${esc(preDate)}</text>
  <text x="200" y="692" fill="#047857" font-size="12.5" font-weight="900">${esc(preScore)}</text>
  <text x="260" y="692" fill="${f.pre ? '#047857' : '#b91c1c'}" font-size="11.5" font-weight="800">${f.pre ? `${p.bestPre.percentage}%` : '⏳ प्रतीक्षित'}</text>
  <line x1="24" y1="712" x2="348" y2="712" stroke="#e2e8f0"/>
  <text x="32" y="742" fill="#0f172a" font-size="12" font-weight="800">Final Test</text>
  <text x="114" y="742" fill="#334155" font-size="11">—</text>
  <text x="200" y="742" fill="#64748b" font-size="12">${f.final && p.bestFinal ? `${p.bestFinal.score}/${p.bestFinal.maxScore}` : '—'}</text>
  <text x="260" y="742" fill="${f.final ? '#047857' : '#b91c1c'}" font-size="11.5" font-weight="800">${f.final && p.bestFinal ? `${p.bestFinal.percentage}%` : '⏳ प्रतीक्षित'}</text>

  <rect x="368" y="604" width="340" height="172" rx="12" fill="#ffffff" stroke="#7e22ce" stroke-width="2"/>
  <rect x="368" y="604" width="340" height="32" rx="10" fill="url(#purpleHdr)"/>
  <text x="538" y="625" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="900">वॉइस टेस्ट — आवंटित 5 ध्वनियाँ</text>
  <rect x="376" y="642" width="324" height="24" fill="#ede9fe"/>
  <text x="388" y="658" fill="#4c1d95" font-size="11.5" font-weight="800">🎙️ क्र.सं. • ध्वनि (IPA) • आवंटित शब्द</text>
  ${sounds.length > 0
    ? sounds.map((s, idx) => `<text x="384" y="${684 + idx * 18}" fill="#1e293b" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700">${idx + 1}. ${esc(s.ipa || '')} — ${esc(s.word || '')}</text>`).join('')
    : `<text x="538" y="718" text-anchor="middle" fill="#1e40af" font-size="13.5" font-weight="800">🎙️ ध्वनियाँ पंजीकरण से आवंटित</text>`}

  <!-- Middle Strip: Reading Sentence + Editable Notes -->
  <rect x="16" y="786" width="340" height="72" rx="10" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="28" y="812" fill="#1e3a8a" font-size="12.5" font-weight="800">📖 पठन वाक्य:  ${f.voice ? '✔ सबमिटेड' : '⏳ शेष'}</text>
  <line x1="26" y1="822" x2="346" y2="822" stroke="#e2e8f0"/>
  <text x="28" y="843" fill="#1e3a8a" font-size="12.5" font-weight="800">📝 प्रशिक्षक टिप्पणी:  ${(p.voice && p.voice.feedback && p.voice.feedback.comment) ? esc(p.voice.feedback.comment.slice(0, 28)) : '—'}</text>

  <rect x="368" y="786" width="340" height="72" rx="10" fill="#fefce8" stroke="#16a34a" stroke-width="2"/>
  <rect x="368" y="786" width="340" height="26" rx="8" fill="url(#greenHdr)"/>
  <text x="538" y="804" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">✏️ संपादन योग्य टिप्पणी (Editable Notes)</text>
  <text x="382" y="836" fill="#78716c" font-size="11.5" font-weight="600">यहाँ अपनी टिप्पणी / प्रशिक्षक नोट्स लिखें...</text>

  <!-- Bottom Footer: Important Links + Red Motto + Meadow -->
  <rect x="16" y="868" width="340" height="122" rx="12" fill="#ffffff" stroke="#0f296e" stroke-width="2"/>
  <rect x="16" y="868" width="340" height="30" rx="10" fill="url(#navyHdr)"/>
  <text x="186" y="888" text-anchor="middle" fill="#fde047" font-size="13.5" font-weight="900">🔗 सभी महत्वपूर्ण लिंक</text>
  <a href="${esc(L.dietForm)}" target="_blank" style="cursor:pointer;"><text x="28" y="918" fill="#047857" font-size="11.5" font-weight="700">✅ असली DIET पंजीकरण Google Form ↗</text></a>
  <a href="${esc(L.sheet)}" target="_blank" style="cursor:pointer;"><text x="28" y="942" fill="#047857" font-size="11.5" font-weight="700">✅ Master Google Sheet (Live Sync) ↗</text></a>
  <a href="${esc(L.doc)}" target="_blank" style="cursor:pointer;"><text x="28" y="966" fill="#1d4ed8" font-size="11.5" font-weight="700">✅ Word (.doc)</text></a>
  <a href="${esc(L.pdf)}" target="_blank" style="cursor:pointer;"><text x="135" y="966" fill="#047857" font-size="11.5" font-weight="700">| 🖨️ PDF / Print प्रोफ़ाइल ↗</text></a>

  <rect x="368" y="868" width="340" height="122" rx="12" fill="#fff7ed" stroke="#dc2626" stroke-width="2"/>
  <rect x="382" y="880" width="312" height="62" rx="14" fill="url(#quoteGrad)" stroke="#fde047" stroke-width="2"/>
  <text x="538" y="906" text-anchor="middle" fill="#fde047" font-size="18" font-weight="900">उत्तम शिक्षक</text>
  <text x="538" y="931" text-anchor="middle" fill="#ffffff" font-size="15.5" font-weight="800">उत्तम समाज का निर्माण करते हैं</text>
  <text x="538" y="968" text-anchor="middle" fill="#15803d" font-size="12" font-weight="800">📖 SCERT UP Lucknow • ELTI Prayagraj 2026</text>

  <!-- Green Meadow Strip at bottom -->
  <path d="M10,1012 Q180,992 362,1004 T714,1000 L714,1014 L10,1014 Z" fill="#16a34a" opacity="0.85"/>
</svg>`;
      res.writeHead(200, { 'Content-Type': 'image/svg+xml; charset=UTF-8', 'Cache-Control': 'no-cache' });
      res.end(svg);
      return true;
    }
    const cardFile = getOrGenerateCard(dir, query.mobile);
    if (!cardFile || !fs.existsSync(cardFile)) return send(404, 'text/plain', 'Card image not found');
    res.writeHead(200, { 'Content-Type': 'image/jpeg', 'Cache-Control': 'no-cache' });
    fs.createReadStream(cardFile).pipe(res);
    return true;
  }

  // API: Upload Teacher Photo (POST)
  if (reqPath === '/api/upload-photo' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const mob = digits(payload.mobile);
        if (!mob) return send(400, 'application/json', JSON.stringify({ ok: false, message: 'मोबाइल नंबर आवश्यक है' }));
        
        const rawImg = payload.image || '';
        const match = rawImg.match(/^data:image\/([a-zA-Z0-9]+);base64,(.+)$/);
        if (!match) return send(400, 'application/json', JSON.stringify({ ok: false, message: 'अमान्य इमेज फॉर्मेट' }));

        const buf = Buffer.from(match[2], 'base64');
        const uploadDir = path.join(dir, 'uploads', 'photos');
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
        
        const photoPath = path.join(uploadDir, `${mob}.jpg`);
        fs.writeFileSync(photoPath, buf);

        // Regenerate this teacher's card immediately
        const cardOut = path.join(dir, 'cards', `card_${mob}.jpg`);
        try {
          execFileSync('python', ['generate_card.py', '--mobile', mob, '--output', cardOut], { cwd: dir });
        } catch (e) {
          console.error('Failed to regenerate card on upload:', e.message);
        }

        return send(200, 'application/json', JSON.stringify({
          ok: true,
          mobile: mob,
          message: 'फोटो सफलतापूर्वक अपलोड हो गई!',
          cardUrl: `/api/teacher-card?mobile=${mob}`
        }));
      } catch (err) {
        return send(500, 'application/json', JSON.stringify({ ok: false, message: err.message }));
      }
    });
    return true;
  }

  // HTML Dashboard
  if (reqPath === '/teacher-profiles.html' || reqPath === '/teacher-profiles') {
    return send(200, 'text/html', wrapDoc(allBody(profiles(), base), 'Teacher Profiles'));
  }

  // Word / Print View
  if (reqPath === '/teacher-profile.doc' || reqPath === '/teacher-profile-print') {
    const isDoc = reqPath.endsWith('.doc');
    let inner, fname;
    if (query.all) {
      const ps = profiles();
      inner = allBody(ps, base) + ps.map(p => '<br style="page-break-before:always">' + profileBody(p, base)).join('');
      fname = 'SCERT_All_Teachers_Profile';
    } else {
      const p = profiles().find(x => x.mobile === digits(query.mobile));
      if (!p) return send(404, 'text/plain', 'Profile not found for this mobile');
      inner = profileBody(p, base);
      fname = 'Profile_' + p.mobile;
    }
    if (!isDoc) inner = '<div class="noprint" style="background:#fef3c7;padding:8px;">PDF बनाने हेतु: Ctrl+P ➔ Save as PDF</div>' + inner + '<script>setTimeout(function(){window.print()},600)</script>';
    return send(200, isDoc ? 'application/msword' : 'text/html', wrapDoc(inner, fname),
      isDoc ? { 'Content-Disposition': `attachment; filename="${fname}.doc"` } : {});
  }

  // Voice audio streaming
  if (reqPath === '/api/voice-audio') {
    const p = (load(dir, 'teacher-voice-profiles.json', [])).find(v => v.mobile === digits(query.mobile));
    const rec = p && p.recordings;
    const item = rec && (query.kind === 'sentence' ? rec.sentence : (rec.sounds || {})[query.ipa]);
    const m = item && item.audioBase64 && item.audioBase64.match(/^data:([^;]+);base64,(.+)$/);
    if (!m) return send(404, 'text/plain', 'Audio not found');
    res.writeHead(200, { 'Content-Type': m[1].split(';')[0], 'Cache-Control': 'no-cache' });
    res.end(Buffer.from(m[2], 'base64'));
    return true;
  }

  return false;
}

module.exports = { handle, buildProfiles };

function filterReportLecturerSelect(val) {
  val = (val || '').toLowerCase().trim();
  const select = document.getElementById('reportLecturerSelect');
  if (!select) return;
  const opts = select.options;
  for (let i = 1; i < opts.length; i++) {
    const text = (opts[i].text || '').toLowerCase();
    opts[i].style.display = (!val || text.includes(val)) ? '' : 'none';
  }
}

function openReportTypedTeacher() {
  const box = document.getElementById('reportTeacherTypeBox');
  const val = box ? (box.value || '').trim() : '';
  if (!val) {
    alert('कृपया शिक्षक का नाम या 10-अंकीय मोबाइल नंबर टाइप करें।');
    return;
  }
  const cleanMob = val.replace(/[^0-9]/g, '');
  if (cleanMob.length >= 10) {
    window.open('/teacher-profile-print?mobile=' + cleanMob, '_blank');
    return;
  }
  const select = document.getElementById('reportLecturerSelect');
  if (select) {
    const lower = val.toLowerCase();
    for (let i = 1; i < select.options.length; i++) {
      const opt = select.options[i];
      if ((opt.text || '').toLowerCase().includes(lower) && opt.value) {
        window.open(opt.value, '_blank');
        return;
      }
    }
  }
  alert('⚠️ इस नाम या मोबाइल नंबर से कोई प्रवक्ता नहीं मिले।');
}
