// Group Activity Video & Teaching Plan Upload Form (Google-Form Style)
// Auto-loads the 5 teachers of the selected Group with checkboxes + Image & Video Upload
const fs = require('fs');
const path = require('path');

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function saveDataUrlFile(dir, folder, prefix, dataUrl, defaultExt) {
  if (!dataUrl || typeof dataUrl !== 'string') return null;
  const m = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
  if (!m) return null;
  const mime = m[1];
  let ext = defaultExt || 'bin';
  if (mime.includes('png')) ext = 'png';
  else if (mime.includes('jpeg') || mime.includes('jpg')) ext = 'jpg';
  else if (mime.includes('pdf')) ext = 'pdf';
  else if (mime.includes('mp4')) ext = 'mp4';
  else if (mime.includes('webm')) ext = 'webm';
  else if (mime.includes('quicktime') || mime.includes('mov')) ext = 'mov';

  const outDir = path.join(dir, 'uploads', folder);
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const fileName = `${prefix}_${Date.now()}.${ext}`;
  fs.writeFileSync(path.join(outDir, fileName), Buffer.from(m[2], 'base64'));
  return `/uploads/${folder}/${fileName}`;
}

function handle(req, res, reqPath, query, dir, base) {
  // 1. API: Get live Groups & their 5 Teachers
  if (reqPath === '/api/group-members' && req.method === 'GET') {
    const { buildDistrictAndGroupData } = require('./district-register.js');
    const data = buildDistrictAndGroupData(dir);
    res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', 'Cache-Control': 'no-cache' });
    res.end(JSON.stringify({ ok: true, groups: data.groups }));
    return true;
  }

  // 2. API: Submit Group Activity (Ticked Teachers + Work Image + Activity Video)
  if (reqPath === '/api/submit-group-activity' && req.method === 'POST') {
    const chunks = [];
    req.on('data', c => chunks.push(c));
    req.on('end', () => {
      try {
        const bodyStr = Buffer.concat(chunks).toString('utf8');
        const p = JSON.parse(bodyStr || '{}');
        const gNo = Number(p.groupNo || 0);
        if (!gNo) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, message: 'कृपया पहले अपना ग्रुप चुनें।' }));
          return;
        }
        const teachers = Array.isArray(p.selectedTeachers) ? p.selectedTeachers : [];
        if (teachers.length === 0) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, message: 'कृपया कम से कम 1 शिक्षक का नाम टिक करें।' }));
          return;
        }

        const imageUrl = saveDataUrlFile(dir, 'group-activities', `grp${gNo}_plan`, p.planImage, 'jpg');
        const videoUrl = saveDataUrlFile(dir, 'group-activities', `grp${gNo}_video`, p.activityVideo, 'mp4');

        const subFile = path.join(dir, 'group-activity-submissions.json');
        let list = [];
        try { list = JSON.parse(fs.readFileSync(subFile, 'utf8')); } catch (e) { list = []; }
        if (!Array.isArray(list)) list = [];

        const record = {
          id: 'GRP-ACT-' + Date.now(),
          groupNo: gNo,
          selectedTeachers: teachers,
          topic: String(p.topic || '').trim() || 'Phonics Group Activity',
          remarks: String(p.remarks || '').trim() || '-',
          imageUrl: imageUrl || '',
          videoUrl: videoUrl || '',
          submittedAt: new Date().toISOString(),
          submittedAtFormatted: new Date().toLocaleString('hi-IN', { timeZone: 'Asia/Kolkata' })
        };
        list.unshift(record);
        fs.writeFileSync(subFile, JSON.stringify(list, null, 2), 'utf8');

        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: true, message: 'ग्रुप एक्टिविटी सफलतापूर्वक सबमिट हो गई!', record }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, message: err.message }));
      }
    });
    return true;
  }

  // 3. Page: /group-activity-form
  if (reqPath !== '/group-activity-form' && reqPath !== '/group-activity-form.html') {
    return false;
  }

  const { buildDistrictAndGroupData } = require('./district-register.js');
  const data = buildDistrictAndGroupData(dir);
  const subFile = path.join(dir, 'group-activity-submissions.json');
  let subs = [];
  try { subs = JSON.parse(fs.readFileSync(subFile, 'utf8')); } catch (e) { subs = []; }
  if (!Array.isArray(subs)) subs = [];

  const groupOptions = data.groups.map(g => `<option value="${g.groupNo}">Group ${g.groupNo} (${g.members.length} शिक्षक)</option>`).join('');
  const groupsJson = JSON.stringify(data.groups);
  const showResponses = query.tab === 'responses';

  const subCards = subs.length === 0
    ? '<div style="padding:20px;text-align:center;color:#64748b;background:#fff;border-radius:10px;border:1px dashed #94a3b8;">अभी तक कोई ग्रुप एक्टिविटी सबमिट नहीं हुई है।</div>'
    : subs.map((s, i) => `<div style="background:#fff;border:1.5px solid #cbd5e1;border-radius:12px;padding:14px;margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <strong style="color:#6b21a8;font-size:1.05rem;">${i + 1}. 👥 Group ${s.groupNo} — ${esc(s.topic)}</strong>
          <span style="font-size:0.82rem;color:#475569;">🕒 ${esc(s.submittedAtFormatted)}</span>
        </div>
        <div style="margin-bottom:8px;font-size:0.88rem;">
          <b>✅ टिक किए गए शिक्षक:</b> ${s.selectedTeachers.map(t => `<span style="background:#dcfce7;color:#166534;padding:2px 8px;border-radius:12px;font-weight:700;margin-right:4px;display:inline-block;">${esc(t.name)} (${esc(t.district)})</span>`).join('')}
        </div>
        ${s.remarks && s.remarks !== '-' ? `<div style="font-size:0.85rem;color:#334155;margin-bottom:8px;"><b>📝 विवरण:</b> ${esc(s.remarks)}</div>` : ''}
        <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start;">
          ${s.imageUrl ? `<div><div style="font-size:0.8rem;font-weight:700;color:#1e3a8a;margin-bottom:4px;">📄 टीचिंग प्लान / वर्क इमेज:</div><a href="${esc(s.imageUrl)}" target="_blank"><img src="${esc(s.imageUrl)}" style="max-width:220px;max-height:160px;border-radius:8px;border:1.5px solid #3b82f6;"></a></div>` : ''}
          ${s.videoUrl ? `<div><div style="font-size:0.8rem;font-weight:700;color:#be123c;margin-bottom:4px;">🎥 एक्टिविटी वीडियो:</div><video src="${esc(s.videoUrl)}" controls style="max-width:280px;max-height:170px;border-radius:8px;border:1.5px solid #e11d48;"></video></div>` : ''}
        </div>
      </div>`).join('');

  const html = `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Group Activity Video & Teaching Plan Form — SCERT UP Phonics 2026</title>
<style>
  body { font-family: 'Segoe UI', 'Noto Sans Devanagari', Arial, sans-serif; background: #f0ebf8; margin: 0; padding: 18px 12px; color: #0f172a; }
  .wrap { max-width: 720px; margin: 0 auto; }
  .gf-top { background: #fff; border-top: 10px solid #673ab7; border-radius: 10px; padding: 22px; margin-bottom: 14px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
  .gf-top h1 { margin: 0 0 6px; font-size: 1.45rem; color: #1e3a8a; }
  .gf-top p { margin: 0; font-size: 0.9rem; color: #475569; }
  .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 14px; }
  .tab-btn { padding: 8px 15px; border-radius: 8px; border: 1.5px solid #673ab7; background: #fff; color: #673ab7; font-weight: 800; cursor: pointer; text-decoration: none; font-size: 0.86rem; }
  .tab-btn.active { background: #673ab7; color: #fff; }
  .gf-card { background: #fff; border-radius: 10px; padding: 18px 20px; margin-bottom: 14px; box-shadow: 0 2px 6px rgba(0,0,0,0.06); border: 1px solid #e2e8f0; }
  .gf-q { font-weight: 800; font-size: 0.98rem; color: #0f172a; margin-bottom: 10px; }
  .req { color: #dc2626; }
  select, input[type=text], textarea { width: 100%; padding: 10px; border: 1.5px solid #cbd5e1; border-radius: 8px; font-size: 0.95rem; box-sizing: border-box; }
  .teacher-chk { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border: 1.5px solid #cbd5e1; border-radius: 8px; margin-bottom: 8px; cursor: pointer; background: #f8fafc; transition: 0.15s; }
  .teacher-chk:hover { border-color: #673ab7; background: #f3e8ff; }
  .teacher-chk input { width: 18px; height: 18px; accent-color: #673ab7; }
  .upload-box { border: 2px dashed #673ab7; border-radius: 10px; padding: 14px; background: #faf5ff; text-align: center; }
  .submit-btn { background: #673ab7; color: #fff; border: none; padding: 12px 28px; border-radius: 8px; font-size: 1rem; font-weight: 800; cursor: pointer; box-shadow: 0 4px 12px rgba(103,58,183,0.3); }
  .submit-btn:disabled { opacity: 0.6; cursor: wait; }
</style>
</head>
<body>
<div class="wrap">
  <div class="gf-top">
    <h1>🎬 SCERT UP Phonics 2026 — Group Activity &amp; Teaching Plan Form</h1>
    <p>अपना ग्रुप चुनते ही आपके ग्रुप के 5 शिक्षकों के नाम अपने आप आ जाएंगे — नाम टिक करें, पेपर टीचिंग प्लान की इमेज और एक्टिविटी वीडियो अपलोड करें!</p>
    <div class="tabs">
      <button type="button" class="tab-btn ${showResponses ? '' : 'active'}" id="t-form" onclick="switchTab('form')">📝 फॉर्म भरें (Group Upload)</button>
      <button type="button" class="tab-btn ${showResponses ? 'active' : ''}" id="t-resp" onclick="switchTab('resp')">📊 अपलोड किए गए वीडियो व प्लान (${subs.length})</button>
      <a class="tab-btn" href="${esc(base)}/district-register">📍 75 जनपद व ग्रुप पंजिका</a>
    </div>
  </div>

  <div id="view-form" style="display:${showResponses ? 'none' : 'block'};">
    <div class="gf-card">
      <div class="gf-q">1. अपना ग्रुप चुनें (Select Your 5-Member Group) <span class="req">*</span></div>
      <select id="grp-select" onchange="loadGroupTeachers()">
        <option value="">-- अपना ग्रुप चुनें (Group 1, Group 2...) --</option>
        ${groupOptions}
      </select>
    </div>

    <div class="gf-card" id="teachers-card" style="display:none;">
      <div class="gf-q">2. इस ग्रुप के शिक्षकों के नाम टिक करें (Tick Participated Teachers) <span class="req">*</span></div>
      <div id="teachers-list"></div>
    </div>

    <div class="gf-card">
      <div class="gf-q">3. पेपर पर तैयार Teaching Plan / Work Image अपलोड करें (Image / PDF)</div>
      <div class="upload-box">
        <input type="file" id="plan-file" accept="image/*,.pdf" onchange="previewFile(this, 'plan-prev', 'image')">
        <div id="plan-prev" style="margin-top:8px;font-size:0.85rem;color:#047857;font-weight:700;"></div>
      </div>
    </div>

    <div class="gf-card">
      <div class="gf-q">4. Group Activity Video अपलोड करें (Video File)</div>
      <div class="upload-box" style="border-color:#e11d48;background:#fff1f2;">
        <input type="file" id="video-file" accept="video/*" onchange="previewFile(this, 'video-prev', 'video')">
        <div id="video-prev" style="margin-top:8px;font-size:0.85rem;color:#be123c;font-weight:700;"></div>
      </div>
    </div>

    <div class="gf-card">
      <div class="gf-q">5. गतिविधि का विषय / अन्य विवरण (Activity Topic / Remarks — वैकल्पिक)</div>
      <input type="text" id="act-topic" placeholder="उदा. CVC Words & Blending Activity..." style="margin-bottom:8px;">
      <textarea id="act-remarks" rows="2" placeholder="कोई अन्य टिप्पणी या नोट..."></textarea>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
      <button type="button" class="submit-btn" id="btn-submit" onclick="submitGroupActivity()">✅ सबमिट करें (Submit Activity)</button>
      <span id="submit-status" style="font-weight:800;color:#047857;"></span>
    </div>
  </div>

  <div id="view-resp" style="display:${showResponses ? 'block' : 'none'};">
    ${subCards}
  </div>
</div>

<script>
const GROUPS = ${groupsJson};
let planDataUrl = '';
let videoDataUrl = '';

function switchTab(t) {
  document.getElementById('view-form').style.display = t === 'form' ? 'block' : 'none';
  document.getElementById('view-resp').style.display = t === 'resp' ? 'block' : 'none';
  document.getElementById('t-form').classList.toggle('active', t === 'form');
  document.getElementById('t-resp').classList.toggle('active', t === 'resp');
}

function loadGroupTeachers() {
  const gNo = Number(document.getElementById('grp-select').value || 0);
  const card = document.getElementById('teachers-card');
  const listDiv = document.getElementById('teachers-list');
  if (!gNo) {
    card.style.display = 'none';
    listDiv.innerHTML = '';
    return;
  }
  const grp = GROUPS.find(g => g.groupNo === gNo);
  if (!grp || !grp.members.length) {
    card.style.display = 'none';
    return;
  }
  card.style.display = 'block';
  listDiv.innerHTML = grp.members.map((t, i) => {
    const val = encodeURIComponent(JSON.stringify({ name: t.name, mobile: t.mobile, district: t.district }));
    return '<label class="teacher-chk">' +
      '<input type="checkbox" class="t-chk" value="' + val + '" checked>' +
      '<div><b>' + (i + 1) + '. ' + t.name + '</b><br><small style="color:#475569;">📍 ' + t.district + ' | 📱 ' + t.mobile + '</small></div>' +
    '</label>';
  }).join('');
}

function previewFile(input, prevId, kind) {
  const file = input.files && input.files[0];
  const prev = document.getElementById(prevId);
  if (!file) { prev.textContent = ''; return; }
  prev.textContent = '⏳ लोड हो रहा है: ' + file.name + ' (' + Math.round(file.size / 1024) + ' KB)...';
  const reader = new FileReader();
  reader.onload = function(e) {
    if (kind === 'image') planDataUrl = e.target.result;
    else videoDataUrl = e.target.result;
    prev.textContent = '✅ तैयार है: ' + file.name;
  };
  reader.readAsDataURL(file);
}

function submitGroupActivity() {
  const gNo = Number(document.getElementById('grp-select').value || 0);
  if (!gNo) { alert('कृपया पहले अपना ग्रुप चुनें!'); return; }
  const selectedTeachers = [];
  document.querySelectorAll('.t-chk:checked').forEach(cb => {
    try { selectedTeachers.push(JSON.parse(decodeURIComponent(cb.value))); } catch (e) {}
  });
  if (selectedTeachers.length === 0) { alert('कृपया कम से कम 1 शिक्षक का नाम टिक करें!'); return; }

  const btn = document.getElementById('btn-submit');
  const st = document.getElementById('submit-status');
  btn.disabled = true;
  st.textContent = '⏳ अपलोड हो रहा है, कृपया प्रतीक्षा करें...';

  fetch('/api/submit-group-activity', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      groupNo: gNo,
      selectedTeachers,
      planImage: planDataUrl,
      activityVideo: videoDataUrl,
      topic: document.getElementById('act-topic').value,
      remarks: document.getElementById('act-remarks').value
    })
  }).then(r => r.json()).then(res => {
    btn.disabled = false;
    if (res.ok) {
      alert('✅ ' + res.message);
      window.location.href = '/group-activity-form?tab=responses';
    } else {
      st.textContent = '⚠️ ' + (res.message || 'Error');
    }
  }).catch(err => {
    btn.disabled = false;
    st.textContent = '⚠️ Error: ' + err.message;
  });
}
</script>
</body>
</html>`;

  res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8', 'Cache-Control': 'no-cache' });
  res.end(html);
  return true;
}

module.exports = { handle };
