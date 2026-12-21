// 44 IPA Sounds Listen & Record Test (Connected to Dashboard & Teacher Profile)
// Automatically ends when Dashboard server closes, plus manual ON/OFF toggle!
const fs = require('fs');
const path = require('path');
const { VOICE_TEST_44_SOUNDS, VOICE_TEST_SENTENCES } = require('./voice-test-engine.js');
const { UP_75_DISTRICTS } = require('./district-register.js');
const TEST_4_SENTENCES = VOICE_TEST_SENTENCES.slice(0, 4);

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const digits = (s) => String(s || '').replace(/[^0-9]/g, '').slice(-10);

function getLinkState(dir) {
  const f = path.join(dir, '44-sounds-config.json');
  try {
    const cfg = JSON.parse(fs.readFileSync(f, 'utf8'));
    return cfg.enabled !== false;
  } catch (e) {
    return true;
  }
}

function setLinkState(dir, enabled) {
  const f = path.join(dir, '44-sounds-config.json');
  fs.writeFileSync(f, JSON.stringify({ enabled: !!enabled, updatedAt: new Date().toISOString() }, null, 2), 'utf8');
}

function handle(req, res, reqPath, query, dir, base) {
  // 0. Get Link Status (GET)
  if (reqPath === '/api/44-sounds-status' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', 'Cache-Control': 'no-cache' });
    res.end(JSON.stringify({ ok: true, enabled: getLinkState(dir) }));
    return true;
  }

  // 1. Toggle Link ON/OFF (Admin)
  if (reqPath === '/api/toggle-44-sounds' && req.method === 'POST') {
    let body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      try {
        const p = JSON.parse(body || '{}');
        const next = typeof p.enabled === 'boolean' ? p.enabled : !getLinkState(dir);
        setLinkState(dir, next);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: true, enabled: next }));
      } catch (e) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, message: e.message }));
      }
    });
    return true;
  }

  // 2. Submit 44-Sounds Recordings
  if (reqPath === '/api/submit-44-sounds' && req.method === 'POST') {
    const chunks = [];
    req.on('data', c => chunks.push(c));
    req.on('end', () => {
      try {
        if (!getLinkState(dir)) {
          res.writeHead(403, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, message: 'यह टेस्ट लिंक अभी बंद है।' }));
          return;
        }
        const p = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
        const name = String(p.name || '').trim();
        const mob = digits(p.mobile);
        if (!name || mob.length < 10) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, message: 'कृपया पूरा नाम और 10-अंकीय मोबाइल नंबर दर्ज करें।' }));
          return;
        }

        const recordings = p.recordings || {};
        const sentRecordings = p.sentenceRecordings || {};
        const outDir = path.join(dir, 'uploads', '44-sounds', mob);
        if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

        const savedSounds = {};
        Object.keys(recordings).forEach(idxStr => {
          const dataUrl = recordings[idxStr];
          const m = typeof dataUrl === 'string' && dataUrl.match(/^data:([^;]+);base64,(.+)$/);
          if (!m) return;
          const ext = m[1].includes('mp4') ? 'mp4' : (m[1].includes('ogg') ? 'ogg' : 'webm');
          const fileName = `sound_${idxStr}.${ext}`;
          fs.writeFileSync(path.join(outDir, fileName), Buffer.from(m[2], 'base64'));
          const snd = VOICE_TEST_44_SOUNDS.find(s => String(s.idx) === String(idxStr)) || {};
          savedSounds[idxStr] = {
            idx: Number(idxStr),
            ipa: snd.ipa || '',
            word: snd.word || '',
            url: `/uploads/44-sounds/${mob}/${fileName}`
          };
        });

        const savedSentences = {};
        Object.keys(sentRecordings).forEach(idxStr => {
          const dataUrl = sentRecordings[idxStr];
          const m = typeof dataUrl === 'string' && dataUrl.match(/^data:([^;]+);base64,(.+)$/);
          if (!m) return;
          const ext = m[1].includes('mp4') ? 'mp4' : (m[1].includes('ogg') ? 'ogg' : 'webm');
          const fileName = `sentence_${idxStr}.${ext}`;
          fs.writeFileSync(path.join(outDir, fileName), Buffer.from(m[2], 'base64'));
          const sent = TEST_4_SENTENCES[Number(idxStr)] || {};
          savedSentences[idxStr] = {
            idx: Number(idxStr),
            id: sent.id || ('S0' + (Number(idxStr) + 1)),
            text: sent.text || '',
            url: `/uploads/44-sounds/${mob}/${fileName}`
          };
        });

        const subFile = path.join(dir, '44-sounds-submissions.json');
        let list = [];
        try { list = JSON.parse(fs.readFileSync(subFile, 'utf8')); } catch (e) { list = []; }
        if (!Array.isArray(list)) list = [];

        const existingIdx = list.findIndex(x => digits(x.mobile) === mob);
        const mergedSounds = existingIdx !== -1
          ? Object.assign({}, list[existingIdx].sounds || {}, savedSounds)
          : savedSounds;
        const mergedSentences = existingIdx !== -1
          ? Object.assign({}, list[existingIdx].sentences || {}, savedSentences)
          : savedSentences;

        const record = {
          id: existingIdx !== -1 ? list[existingIdx].id : ('S44-' + Date.now()),
          name,
          mobile: mob,
          district: String(p.district || '-').trim(),
          recordedCount: Object.keys(mergedSounds).length,
          totalSounds: 44,
          sentenceCount: Object.keys(mergedSentences).length,
          totalSentences: 4,
          sounds: mergedSounds,
          sentences: mergedSentences,
          submittedAt: new Date().toISOString(),
          submittedAtFormatted: new Date().toLocaleString('hi-IN', { timeZone: 'Asia/Kolkata' })
        };

        if (existingIdx !== -1) list[existingIdx] = record;
        else list.unshift(record);

        fs.writeFileSync(subFile, JSON.stringify(list, null, 2), 'utf8');
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: true, message: `सफलतापूर्वक सबमिट! (${record.recordedCount}/44 ध्वनियाँ व ${record.sentenceCount}/4 वाक्य रिकॉर्डेड)`, record }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, message: err.message }));
      }
    });
    return true;
  }

  // 3. Page: /44-sounds-test
  if (reqPath !== '/44-sounds-test' && reqPath !== '/44-sounds-test.html') {
    return false;
  }

  const isEnabled = getLinkState(dir);
  const isAdmin = query.mode === 'admin' || query.tab === 'responses';

  let regs = [];
  try { regs = JSON.parse(fs.readFileSync(path.join(dir, 'diet-registrations.json'), 'utf8')); } catch (e) { regs = []; }
  if (!Array.isArray(regs)) regs = [];

  let subs = [];
  try { subs = JSON.parse(fs.readFileSync(path.join(dir, '44-sounds-submissions.json'), 'utf8')); } catch (e) { subs = []; }
  if (!Array.isArray(subs)) subs = [];

  if (!isEnabled && !isAdmin) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
    res.end(`<!DOCTYPE html><html lang="hi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>44 Sounds Test Closed</title></head><body style="font-family:'Segoe UI',sans-serif;background:#fef2f2;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:16px;"><div style="background:#fff;border:2px solid #ef4444;border-radius:16px;padding:28px;max-width:460px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,0.1);"><h2 style="color:#b91c1c;margin-top:0;">⛔ 44-ध्वनि टेस्ट लिंक बंद है</h2><p style="color:#334155;">यह लाइव टेस्ट लिंक अभी प्रशिक्षक / डैशबोर्ड द्वारा बंद कर दिया गया है।</p></div></body></html>`);
    return true;
  }

  const soundsJson = JSON.stringify(VOICE_TEST_44_SOUNDS);
  const sentencesJson = JSON.stringify(TEST_4_SENTENCES);
  const distOptions = UP_75_DISTRICTS.map(d => `<option value="${esc(d)}">${esc(d)}</option>`).join('');
  const teacherOptions = regs.map(r => `<option value="${esc(digits(r.mobile))}" data-name="${esc(r.name)}" data-dist="${esc(r.district || '')}">${esc(r.name)} (${esc(r.district || '')} - ${esc(r.mobile)})</option>`).join('');
  const teacherDatalist = regs.map(r => `<option value="${esc(r.name)}">`).join('');

  const respHtml = subs.length === 0
    ? '<div style="background:#fff;padding:20px;border-radius:10px;text-align:center;color:#64748b;">अभी तक किसी शिक्षक ने 44-ध्वनि व 4-वाक्य टेस्ट सबमिट नहीं किया है।</div>'
    : subs.map((s, i) => {
        const audioList = Object.values(s.sounds || {}).map(snd =>
          `<div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:6px 10px;display:inline-flex;flex-direction:column;gap:4px;min-width:170px;">
            <b style="color:#1e3a8a;font-size:0.84rem;">#${snd.idx + 1} ${esc(snd.ipa)} — ${esc(snd.word)}</b>
            <audio controls src="${esc(snd.url)}" style="height:28px;width:165px;"></audio>
          </div>`
        ).join('');
        const sentList = Object.values(s.sentences || {}).map(st =>
          `<div style="background:#faf5ff;border:1px solid #d8b4fe;border-radius:8px;padding:6px 10px;display:inline-flex;flex-direction:column;gap:4px;min-width:240px;">
            <b style="color:#6b21a8;font-size:0.82rem;">📖 वाक्य #${st.idx + 1}: ${esc(st.text.slice(0, 40))}...</b>
            <audio controls src="${esc(st.url)}" style="height:28px;width:230px;"></audio>
          </div>`
        ).join('');
        return `<div style="background:#fff;border:1.5px solid #93c5fd;border-radius:12px;padding:14px;margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <strong style="color:#1e3a8a;font-size:1rem;">${i + 1}. ${esc(s.name)} (📱 ${esc(s.mobile)} • 📍 ${esc(s.district)})</strong>
            <span style="background:#dcfce7;color:#166534;padding:3px 10px;border-radius:12px;font-weight:800;font-size:0.84rem;">✅ ${s.recordedCount}/44 ध्वनियाँ • ${s.sentenceCount || 0}/4 वाक्य (${esc(s.submittedAtFormatted)})</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">${audioList}</div>
          ${sentList ? `<div style="display:flex;gap:8px;flex-wrap:wrap;">${sentList}</div>` : ''}
        </div>`;
      }).join('');

  const html = `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>44 IPA Sounds Listen & Record Test — SCERT UP Phonics 2026</title>
<style>
  body { font-family: 'Segoe UI', 'Noto Sans Devanagari', Arial, sans-serif; background: linear-gradient(135deg, #dbeafe 0%, #fef9c3 50%, #dcfce7 100%); min-height: 100vh; margin: 0; padding: 14px; color: #0f172a; }
  .wrap { max-width: 1020px; margin: 0 auto; }
  .hdr { background: linear-gradient(135deg, #0f296e 0%, #2563eb 55%, #7e22ce 100%); color: #fff; padding: 20px 22px; border-radius: 16px; margin-bottom: 14px; border: 2px solid #fde047; box-shadow: 0 10px 25px rgba(30,58,138,0.25); }
  .hdr h1 { margin: 0 0 6px; font-size: 1.4rem; color: #fde047; text-shadow: 0 2px 4px rgba(0,0,0,0.25); }
  .hdr p { margin: 0; font-size: 0.92rem; color: #e0f2fe; }
  .bar { background: rgba(255,255,255,0.95); border: 2px solid #60a5fa; border-radius: 14px; padding: 12px 14px; margin-bottom: 14px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center; justify-content: space-between; box-shadow: 0 4px 12px rgba(0,0,0,0.06); }
  .btn { padding: 8px 14px; border-radius: 8px; border: none; font-weight: 800; cursor: pointer; font-size: 0.86rem; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; }
  .btn-blue { background: linear-gradient(135deg, #2563eb, #1e40af); color: #fff; }
  .btn-green { background: linear-gradient(135deg, #10b981, #047857); color: #fff; }
  .btn-red { background: linear-gradient(135deg, #ef4444, #b91c1c); color: #fff; }
  .btn-wa { background: linear-gradient(135deg, #22c55e, #15803d); color: #fff; }
  .btn-amber { background: linear-gradient(135deg, #f59e0b, #b45309); color: #fff; }
  .id-card { background: linear-gradient(135deg, #ffffff 0%, #eff6ff 100%); border: 2.5px solid #3b82f6; border-radius: 14px; padding: 16px; margin-bottom: 16px; display: grid; grid-template-columns: repeat(auto-fit, minmax(215px, 1fr)); gap: 12px; box-shadow: 0 6px 18px rgba(37,99,235,0.12); }
  .id-card label { display: block; font-size: 0.82rem; font-weight: 800; color: #1e3a8a; margin-bottom: 4px; }
  .id-card input, .id-card select { width: 100%; padding: 9px; border: 1.5px solid #93c5fd; border-radius: 8px; box-sizing: border-box; font-size: 0.92rem; background: #fff; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(275px, 1fr)); gap: 12px; }
  .scard { background: #fff; border: 2px solid #cbd5e1; border-top: 6px solid #2563eb; border-radius: 14px; padding: 13px; box-shadow: 0 4px 12px rgba(0,0,0,0.06); transition: 0.15s; }
  .scard.cat-long { border-top-color: #7e22ce; background: linear-gradient(180deg, #faf5ff 0%, #ffffff 35%); }
  .scard.cat-diph { border-top-color: #d97706; background: linear-gradient(180deg, #fffbeb 0%, #ffffff 35%); }
  .scard.cat-cons { border-top-color: #0d9488; background: linear-gradient(180deg, #f0fdfa 0%, #ffffff 35%); }
  .scard.cat-short { border-top-color: #2563eb; background: linear-gradient(180deg, #eff6ff 0%, #ffffff 35%); }
  .scard.done { border-color: #16a34a !important; border-top-color: #16a34a !important; background: #f0fdf4 !important; }
  .scard-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
  .ipa { font-size: 1.35rem; font-weight: 900; color: #1e3a8a; }
  .type-pill { font-size: 0.72rem; background: #e0f2fe; color: #0369a1; padding: 2px 7px; border-radius: 10px; font-weight: 800; }
  .word { font-size: 1rem; font-weight: 800; color: #0f172a; margin-bottom: 4px; }
  .tip { font-size: 0.78rem; color: #475569; margin-bottom: 8px; min-height: 30px; }
  .actions { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
  .sbtn { padding: 6px 10px; border-radius: 7px; border: none; font-weight: 800; font-size: 0.8rem; cursor: pointer; }
  .sbtn-listen { background: #e0f2fe; color: #0369a1; }
  .sbtn-rec { background: #dc2626; color: #fff; }
  .sbtn-rec.recording { background: #7f1d1d; animation: pulse 1s infinite; }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.6; } }
</style>
</head>
<body>
<div class="wrap">
  <div class="hdr">
    <h1>🔊 SCERT UP 44 IPA Sounds — सुनें, बोलें व रिकॉर्ड करें (Live Test)</h1>
    <p>पहले <b>🔊 सुनें</b> दबाकर मानक उच्चारण सुनें, फिर <b>🎙️ बोलें/रिकॉर्ड करें</b> दबाकर अपनी आवाज़ रिकॉर्ड करें और अंत में <b>✅ सबमिट करें</b>!</p>
  </div>

  <div class="bar">
    <div>
      <button type="button" class="btn ${isAdmin ? 'btn-blue' : 'btn-blue'}" onclick="showView('test')">🎙️ 44-ध्वनि टेस्ट दें</button>
      <button type="button" class="btn btn-amber" onclick="showView('resp')">📊 प्राप्त रिस्पॉन्स सुनें (${subs.length})</button>
      <a class="btn btn-blue" style="background:#4f46e5;" href="${esc(base)}/teacher-profiles.html">👤 टीचर प्रोफाइल</a>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
      <span id="prog-badge" style="background:#fef3c7;color:#92400e;padding:6px 12px;border-radius:16px;font-weight:900;font-size:0.86rem;">रिकॉर्डेड: 0 / 44</span>
      ${isAdmin ? `<button type="button" class="btn ${isEnabled ? 'btn-red' : 'btn-green'}" onclick="toggleLink(${!isEnabled})">${isEnabled ? '🔴 लिंक बंद (End) करें' : '🟢 लिंक चालू करें'}</button>
      <button type="button" class="btn btn-wa" onclick="share44Link()">💬 लिंक WhatsApp भेजें</button>` : ''}
    </div>
  </div>

  <div id="view-test" style="display:${isAdmin && query.tab === 'responses' ? 'none' : 'block'};">
    <div class="id-card">
      <div>
        <label>पंजीकृत सूची से अपना नाम चुनें *</label>
        <select id="t-select" onchange="pickTeacher()">
          <option value="">-- सूची से अपना नाम चुनें --</option>
          ${teacherOptions}
          <option value="__CUSTOM__">✏️ अन्य / नया या ट्रायल नाम टाइप करें</option>
        </select>
        <div id="custom-name-wrap" style="display:none;margin-top:8px;">
          <input type="text" id="t-name" placeholder="अपना नाम / ट्रायल नाम टाइप करें...">
        </div>
      </div>
      <div>
        <label>10-अंकीय मोबाइल नंबर *</label>
        <input type="text" id="t-mob" placeholder="10 अंकों का मोबाइल नंबर...">
      </div>
      <div>
        <label>जनपद चुनें (UP 75 Districts) *</label>
        <select id="t-dist">
          <option value="">-- अपना जनपद चुनें (75 Districts) --</option>
          ${distOptions}
        </select>
      </div>
    </div>

    <div class="grid" id="sounds-grid"></div>

    <div style="background:#fff;border:2px solid #7e22ce;border-radius:12px;padding:14px;margin-top:16px;">
      <h2 style="margin:0 0 10px;color:#581c87;font-size:1.1rem;">📖 4 पठन वाक्य (4 Reading Sentences — पहले सुनें फिर बोलें व रिकॉर्ड करें)</h2>
      <div id="sentences-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px;"></div>
    </div>

    <div class="bar" style="margin-top:16px;justify-content:center;">
      <button type="button" class="btn btn-green" id="btn-submit-44" style="font-size:1.05rem;padding:12px 30px;" onclick="submit44Sounds()">✅ सभी रिकॉर्डेड ध्वनियाँ व 4 वाक्य सबमिट करें (Submit)</button>
    </div>
  </div>

  <div id="view-resp" style="display:${isAdmin && query.tab === 'responses' ? 'block' : 'none'};">
    ${respHtml}
  </div>
</div>

<script>
const SOUNDS = ${soundsJson};
const SENTENCES = ${sentencesJson};
const recordedMap = {};
const sentRecordedMap = {};
let activeRecorder = null;
let activeIdx = null;

function showView(v) {
  document.getElementById('view-test').style.display = v === 'test' ? 'block' : 'none';
  document.getElementById('view-resp').style.display = v === 'resp' ? 'block' : 'none';
}

function autoFillByTypedName() {
  const typed = (document.getElementById('t-name').value || '').trim().toLowerCase();
  if (!typed) return;
  const sel = document.getElementById('t-select');
  for (let i = 1; i < sel.options.length; i++) {
    const opt = sel.options[i];
    if ((opt.getAttribute('data-name') || '').trim().toLowerCase() === typed) {
      sel.selectedIndex = i;
      pickTeacher();
      break;
    }
  }
}

function pickTeacher() {
  const sel = document.getElementById('t-select');
  const opt = sel.options[sel.selectedIndex];
  const wrap = document.getElementById('custom-name-wrap');
  if (!sel.value) {
    if (wrap) wrap.style.display = 'none';
    document.getElementById('t-name').value = '';
    return;
  }
  if (sel.value === '__CUSTOM__') {
    if (wrap) wrap.style.display = 'block';
    document.getElementById('t-name').value = '';
    document.getElementById('t-mob').value = '';
    document.getElementById('t-dist').selectedIndex = 0;
    document.getElementById('t-name').focus();
    return;
  }
  if (wrap) wrap.style.display = 'none';
  document.getElementById('t-mob').value = sel.value;
  document.getElementById('t-name').value = opt.getAttribute('data-name') || '';
  const rawDist = (opt.getAttribute('data-dist') || '').toLowerCase().trim();
  const distSel = document.getElementById('t-dist');
  if (rawDist && distSel) {
    for (let i = 0; i < distSel.options.length; i++) {
      const ov = distSel.options[i].value.toLowerCase();
      if (ov && (ov === rawDist || ov.indexOf(rawDist) !== -1 || rawDist.indexOf(ov.split(' (')[0]) !== -1)) {
        distSel.selectedIndex = i;
        break;
      }
    }
  }
}

function speakSound(word) {
  if (!('speechSynthesis' in window)) {
    alert('इस ब्राउज़र में स्पीच सपोर्ट उपलब्ध नहीं है।');
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(word);
  u.lang = 'en-GB';
  u.rate = 0.8;
  window.speechSynthesis.speak(u);
}

function ensureTeacherIdentity() {
  const name = document.getElementById('t-name').value.trim();
  const mob = document.getElementById('t-mob').value.replace(/[^0-9]/g, '');
  if (!name || mob.length < 10) {
    alert('⚠️ रिकॉर्डिंग शुरू करने से पहले ऊपर अपना पूरा नाम और 10-अंकीय मोबाइल नंबर जरूर भरें (या सूची से चुनें)!');
    if (!name) document.getElementById('t-name').focus();
    else document.getElementById('t-mob').focus();
    return false;
  }
  return true;
}

function updateProgressBadge() {
  document.getElementById('prog-badge').textContent =
    'ध्वनियाँ: ' + Object.keys(recordedMap).length + '/44 | वाक्य: ' + Object.keys(sentRecordedMap).length + '/4';
}

async function toggleRecord(idx, kind) {
  if (!ensureTeacherIdentity()) return;
  const isSent = kind === 'sentence';
  const btnId = (isSent ? 'srec-btn-' : 'rec-btn-') + idx;
  const btn = document.getElementById(btnId);
  if (activeRecorder && activeRecorder.state === 'recording') {
    activeRecorder.stop();
    if (activeIdx === btnId) return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks = [];
    const rec = new MediaRecorder(stream);
    activeRecorder = rec;
    activeIdx = btnId;
    btn.classList.add('recording');
    btn.textContent = '⏹️ रोकें';

    rec.ondataavailable = e => { if (e.data && e.data.size > 0) chunks.push(e.data); };
    rec.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      btn.classList.remove('recording');
      btn.textContent = '🎙️ फिर बोलें';
      const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
      const reader = new FileReader();
      reader.onload = ev => {
        if (isSent) {
          sentRecordedMap[idx] = ev.target.result;
          document.getElementById('sentcard-' + idx).classList.add('done');
          const aud = document.getElementById('saud-' + idx);
          aud.src = ev.target.result;
          aud.style.display = 'block';
        } else {
          recordedMap[idx] = ev.target.result;
          document.getElementById('scard-' + idx).classList.add('done');
          const aud = document.getElementById('aud-' + idx);
          aud.src = ev.target.result;
          aud.style.display = 'block';
        }
        updateProgressBadge();
      };
      reader.readAsDataURL(blob);
    };
    rec.start();
  } catch (err) {
    alert('माइक्रोफोन की अनुमति दें: ' + err.message);
  }
}

function renderGrid() {
  document.getElementById('sounds-grid').innerHTML = SOUNDS.map(s => {
    const catCls = s.type.includes('Long') ? 'cat-long' : (s.type.includes('Diphthong') ? 'cat-diph' : (s.type.includes('Consonant') ? 'cat-cons' : 'cat-short'));
    return '<div class="scard ' + catCls + '" id="scard-' + s.idx + '">' +
      '<div class="scard-top"><span class="ipa">#' + (s.idx + 1) + ' ' + s.ipa + '</span><span class="type-pill">' + s.type + '</span></div>' +
      '<div class="word">शब्द: <b>' + s.word + '</b> <small style="color:#0369a1;">(' + s.hindi + ')</small></div>' +
      '<div class="tip">' + s.tip + '</div>' +
      '<div class="actions">' +
        '<button type="button" class="sbtn sbtn-listen" onclick="speakSound(\\'' + s.word + '\\')">🔊 पहले सुनें</button>' +
        '<button type="button" class="sbtn sbtn-rec" id="rec-btn-' + s.idx + '" onclick="toggleRecord(' + s.idx + ', \\'sound\\')">🎙️ बोलें / रिकॉर्ड करें</button>' +
      '</div>' +
      '<audio id="aud-' + s.idx + '" controls style="display:none;width:100%;height:30px;margin-top:8px;"></audio>' +
    '</div>';
  }).join('');

  document.getElementById('sentences-grid').innerHTML = SENTENCES.map((st, idx) =>
    '<div class="scard" id="sentcard-' + idx + '">' +
      '<div class="scard-top"><span class="ipa" style="font-size:1rem;color:#581c87;">📖 वाक्य #' + (idx + 1) + '</span><span class="type-pill">' + st.focus + '</span></div>' +
      '<div class="word" style="font-size:0.95rem;">' + st.text + '</div>' +
      '<div class="tip">' + st.hindi + '</div>' +
      '<div class="actions">' +
        '<button type="button" class="sbtn sbtn-listen" onclick="speakSound(\\'' + st.text.replace(/'/g, '') + '\\')">🔊 वाक्य सुनें</button>' +
        '<button type="button" class="sbtn sbtn-rec" id="srec-btn-' + idx + '" onclick="toggleRecord(' + idx + ', \\'sentence\\')">🎙️ बोलें / रिकॉर्ड करें</button>' +
      '</div>' +
      '<audio id="saud-' + idx + '" controls style="display:none;width:100%;height:30px;margin-top:8px;"></audio>' +
    '</div>'
  ).join('');
}

function submit44Sounds() {
  if (!ensureTeacherIdentity()) return;
  const name = document.getElementById('t-name').value.trim();
  const mobile = document.getElementById('t-mob').value.trim();
  const district = document.getElementById('t-dist').value.trim();
  const count = Object.keys(recordedMap).length + Object.keys(sentRecordedMap).length;
  if (count === 0) {
    alert('कृपया कम से कम 1 ध्वनि या वाक्य रिकॉर्ड करें!');
    return;
  }
  const btn = document.getElementById('btn-submit-44');
  btn.disabled = true;
  btn.textContent = '⏳ सबमिट हो रहा है...';

  fetch('/api/submit-44-sounds', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, mobile, district, recordings: recordedMap, sentenceRecordings: sentRecordedMap })
  }).then(r => r.json()).then(res => {
    btn.disabled = false;
    btn.textContent = '✅ सभी रिकॉर्डेड ध्वनियाँ व 4 वाक्य सबमिट करें (Submit)';
    if (res.ok) {
      alert('✅ ' + res.message);
      location.reload();
    } else {
      alert('⚠️ ' + (res.message || 'Error'));
    }
  }).catch(err => {
    btn.disabled = false;
    btn.textContent = '✅ सभी रिकॉर्डेड ध्वनियाँ सबमिट करें (Submit)';
    alert('Error: ' + err.message);
  });
}

function toggleLink(enable) {
  fetch('/api/toggle-44-sounds', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ enabled: enable })
  }).then(r => r.json()).then(() => location.reload());
}

function share44Link() {
  const link = window.location.origin + '/44-sounds-test';
  const msg = '🔊 *SCERT UP Phonics 2026 — 44 IPA ध्वनियाँ उच्चारण टेस्ट*\\n\\nकृपया इस लिंक को खोलकर प्रत्येक ध्वनि को पहले सुनें और फिर बोलकर रिकॉर्ड करके सबमिट करें:\\n' + link;
  window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(msg), '_blank');
}

renderGrid();
</script>
</body>
</html>`;

  res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8', 'Cache-Control': 'no-cache' });
  res.end(html);
  return true;
}

module.exports = { handle };
