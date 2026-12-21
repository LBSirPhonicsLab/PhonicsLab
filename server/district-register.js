// 75-District Master Attendance, Assessment & 5-Member Group Register
// SCERT UP Lucknow & ELTI Prayagraj - English Phonics Workshop 2026
const fs = require('fs');
const path = require('path');

const UP_75_DISTRICTS = [
  'Agra (आगरा)', 'Aligarh (अलीगढ़)', 'Ambedkar Nagar (अम्बेडकर नगर)', 'Amethi (अमेठी)', 'Amroha (अमरोहा)',
  'Auraiya (औरैया)', 'Ayodhya (अयोध्या)', 'Azamgarh (आजमगढ़)', 'Baghpat (बागपत)', 'Bahraich (बहराइच)',
  'Ballia (बलिया)', 'Balrampur (बलरामपुर)', 'Banda (बांदा)', 'Barabanki (बाराबंकी)', 'Bareilly (बरेली)',
  'Basti (बस्ती)', 'Bhadohi (भदोही)', 'Bijnor (बिजनौर)', 'Budaun (बदायूँ)', 'Bulandshahr (बुलन्दशहर)',
  'Chandauli (चंदौली)', 'Chitrakoot (चित्रकूट)', 'Deoria (देवरिया)', 'Etah (एटा)', 'Etawah (इटावा)',
  'Farrukhabad (फर्रुखाबाद)', 'Fatehpur (फतेहपुर)', 'Firozabad (फिरोजाबाद)', 'Gautam Buddha Nagar (गौतम बुद्ध नगर)', 'Ghaziabad (गाजियाबाद)',
  'Ghazipur (गाजीपुर)', 'Gonda (गोंडा)', 'Gorakhpur (गोरखपुर)', 'Hamirpur (हमीरपुर)', 'Hapur (हापुड़)',
  'Hardoi (हरदोई)', 'Hathras (हाथरस)', 'Jalaun (जालौन)', 'Jaunpur (जौनपुर)', 'Jhansi (झांसी)',
  'Kannauj (कन्नौज)', 'Kanpur Dehat (कानपुर देहात)', 'Kanpur Nagar (कानपुर नगर)', 'Kasganj (कासगंज)', 'Kaushambi (कौशाम्बी)',
  'Kheri (लखीमपुर खीरी)', 'Kushinagar (कुशीनगर)', 'Lalitpur (ललितपुर)', 'Lucknow (लखनऊ)', 'Maharajganj (महाराजगंज)',
  'Mahoba (महोबा)', 'Mainpuri (मैनपुरी)', 'Mathura (मथुरा)', 'Mau (मऊ)', 'Meerut (मेरठ)',
  'Mirzapur (मिर्जापुर)', 'Moradabad (मुरादाबाद)', 'Muzaffarnagar (मुजफ्फरनगर)', 'Pilibhit (पीलीभीत)', 'Pratapgarh (प्रतापगढ़)',
  'Prayagraj (प्रयागराज)', 'Raebareli (रायबरेली)', 'Rampur (रामपुर)', 'Saharanpur (सहारनपुर)', 'Sambhal (सम्भल)',
  'Sant Kabir Nagar (संत कबीर नगर)', 'Shahjahanpur (शाहजहाँपुर)', 'Shamli (शामली)', 'Shravasti (श्रावस्ती)', 'Siddharthnagar (सिद्धार्थनगर)',
  'Sitapur (सीतापुर)', 'Sonbhadra (सोनभद्र)', 'Sultanpur (सुलतानपुर)', 'Unnao (उन्नाव)', 'Varanasi (वाराणसी)'
];

const ALIASES = {
  'allahabad': 'Prayagraj (प्रयागराज)',
  'faizabad': 'Ayodhya (अयोध्या)',
  'lakhimpur': 'Kheri (लखीमपुर खीरी)',
  'lakhimpur kheri': 'Kheri (लखीमपुर खीरी)',
  'janpur': 'Jaunpur (जौनपुर)',
  'siddharth nagar': 'Siddharthnagar (सिद्धार्थनगर)',
  'sant ravidas nagar': 'Bhadohi (भदोही)',
  'gautam budh nagar': 'Gautam Buddha Nagar (गौतम बुद्ध नगर)',
  'noida': 'Gautam Buddha Nagar (गौतम बुद्ध नगर)',
  'kanpur': 'Kanpur Nagar (कानपुर नगर)',
  'badaun': 'Budaun (बदायूँ)',
  'barabanki': 'Barabanki (बाराबंकी)',
  'rae bareli': 'Raebareli (रायबरेली)',
  'mahrajganj': 'Maharajganj (महाराजगंज)',
  'shrawasti': 'Shravasti (श्रावस्ती)'
};

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function normalizeDistrict(raw) {
  const clean = String(raw || '').trim();
  if (!clean || clean === '-') return null;
  const eng = clean.replace(/\(.*?\)/g, '').replace(/[^a-zA-Z\s]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  if (ALIASES[eng]) return ALIASES[eng];
  for (const d of UP_75_DISTRICTS) {
    const dEng = d.replace(/\(.*?\)/g, '').trim().toLowerCase();
    if (eng === dEng || eng.includes(dEng) || (dEng.includes(eng) && eng.length >= 4)) {
      return d;
    }
  }
  return null;
}

function buildDistrictAndGroupData(dir) {
  const { buildProfiles } = require('./teacher-profile-report.js');
  const profiles = buildProfiles(dir);

  const enriched = profiles.map(p => {
    const normDist = normalizeDistrict(p.district) || normalizeDistrict(p.dietName) || 'Other / Unmapped';
    const preScore = p.bestPre ? `${p.bestPre.correctCount || p.bestPre.score}/${p.bestPre.totalQuestions || p.bestPre.maxScore || 25} (${p.bestPre.percentage}%)` : '';
    const postScore = p.bestFinal ? `${p.bestFinal.score}/${p.bestFinal.maxScore || 25} (${p.bestFinal.percentage}%)` : '';
    const mob = p.mobile && !String(p.mobile).startsWith('NAME_') ? p.mobile : '-';
    return {
      name: p.name,
      mobile: mob,
      rawKey: p.mobile,
      rawDistrict: p.district || '-',
      district: normDist,
      dietName: p.dietName || '-',
      designation: p.designation || '-',
      email: (p.reg && p.reg.email) || (p.voice && p.voice.email) || '-',
      hasPhoto: !!p.hasPhoto,
      hasReg: !!p.reg,
      hasPre: p.pre.length > 0,
      preScore,
      hasPost: p.final.length > 0,
      postScore,
      regTime: (p.reg && (p.reg.registeredAt || p.reg.submittedAt)) || (p.pre[0] && p.pre[0].submittedAt) || '2099-01-01',
      groupNo: 0
    };
  });

  // Assign Groups of 5 stably by registration time so newly added teachers join the next/new group
  const byTime = [...enriched].sort((a, b) => String(a.regTime).localeCompare(String(b.regTime)) || a.name.localeCompare(b.name));
  const groups = [];
  byTime.forEach((t, idx) => {
    const gNo = Math.floor(idx / 5) + 1;
    t.groupNo = gNo;
    if (!groups[gNo - 1]) groups[gNo - 1] = { groupNo: gNo, members: [] };
    groups[gNo - 1].members.push(t);
  });

  enriched.sort((a, b) => a.district.localeCompare(b.district) || a.name.localeCompare(b.name));

  const byDistrict = {};
  UP_75_DISTRICTS.forEach(d => { byDistrict[d] = []; });
  const unmapped = [];
  enriched.forEach(t => {
    if (byDistrict[t.district]) byDistrict[t.district].push(t);
    else unmapped.push(t);
  });

  const activeDistricts = UP_75_DISTRICTS.filter(d => byDistrict[d].length > 0).length;
  return {
    districts: UP_75_DISTRICTS,
    byDistrict,
    unmapped,
    teachers: enriched,
    groups,
    stats: {
      totalDistricts: UP_75_DISTRICTS.length,
      activeDistricts,
      emptyDistricts: UP_75_DISTRICTS.length - activeDistricts,
      totalTeachers: enriched.length,
      regDone: enriched.filter(t => t.hasReg).length,
      preDone: enriched.filter(t => t.hasPre).length,
      postDone: enriched.filter(t => t.hasPost).length,
      totalGroups: groups.length
    }
  };
}

function renderDistrictRowsHtml(data, base, isDoc) {
  const rows = [];
  data.districts.forEach((dist, dIdx) => {
    const list = data.byDistrict[dist] || [];
    if (list.length === 0) {
      rows.push(`<tr class="row-empty" data-dist="${esc(dist)}" data-group="0" data-search="${esc(dist.toLowerCase())}" data-status="empty">
        <td class="c">${dIdx + 1}</td>
        <td><b>${esc(dist)}</b></td>
        <td style="color:#64748b;font-style:italic;">⏳ कोई ऑनलाइन प्रविष्टि नहीं (ऑफलाइन हेतु खाली)</td>
        <td class="c" style="color:#94a3b8;">____________</td>
        <td class="c"><span class="badge-no">❌ नहीं</span></td>
        <td class="c"><span class="badge-wait">⏳ शेष</span></td>
        <td class="c">⬜ ______</td>
        <td class="c">—</td>
        ${isDoc ? '<td class="c"></td>' : `<td class="c noprint"><button type="button" class="mini-btn" onclick="openEditModal('','','${esc(dist)}','','','')">➕ जोड़ें</button></td><td class="c"></td>`}
      </tr>`);
    } else {
      list.forEach((t, idx) => {
        const incomplete = !t.hasReg || !t.hasPre || !t.hasPost;
        const mobClean = t.mobile !== '-' ? t.mobile : t.rawKey;
        const photoBadge = t.hasPhoto ? '<span style="color:#047857;font-size:0.75rem;font-weight:800;">🟢 फोटो</span>' : '<span style="color:#0369a1;font-size:0.75rem;font-weight:700;">🎨 दृश्य</span>';
        rows.push(`<tr class="row-active ${incomplete ? 'row-pending' : ''}" data-dist="${esc(dist)}" data-group="${t.groupNo}" data-name="${esc(t.name)}" data-mobile="${esc(t.mobile)}" data-pre="${esc(t.preScore || 'शेष')}" data-post="${esc(t.postScore || 'शेष')}" data-search="${esc((dist + ' ' + t.name + ' ' + t.mobile + ' group ' + t.groupNo).toLowerCase())}" data-status="${incomplete ? 'pending' : 'done'}">
          <td class="c">${dIdx + 1}${list.length > 1 ? '.' + (idx + 1) : ''}</td>
          <td><b>${esc(dist)}</b>${t.dietName && t.dietName !== '-' ? `<br><small style="color:#475569;">${esc(t.dietName)}</small>` : ''}</td>
          <td><b>${esc(t.name)}</b> ${photoBadge}${t.designation && t.designation !== '-' ? `<br><small style="color:#0369a1;">${esc(t.designation)}</small>` : ''}</td>
          <td class="c"><b>${esc(t.mobile)}</b></td>
          <td class="c">${t.hasReg ? '<span class="badge-ok">✅ हाँ</span>' : '<span class="badge-no">❌ नहीं</span>'}</td>
          <td class="c">${t.hasPre ? `<span class="badge-ok">✅ ${esc(t.preScore)}</span>` : '<span class="badge-wait">⏳ शेष</span>'}</td>
          <td class="c">${t.hasPost ? `<span class="badge-ok">✅ ${esc(t.postScore)}</span>` : '<span class="badge-post">⬜ ______</span>'}</td>
          <td class="c"><span class="grp-pill">Group ${t.groupNo}</span></td>
          ${isDoc ? '<td class="c"></td>' : `<td class="c noprint" style="white-space:nowrap;">
            <button type="button" class="mini-btn" onclick="openEditModal('${esc(mobClean)}','${esc(t.name)}','${esc(dist)}','${esc(t.designation)}','${esc(t.dietName)}','${esc(t.email)}')" title="विवरण एडिट करें">✏️ एडिट</button>
            <label class="mini-btn mini-photo" title="टीचर द्वारा बनाई गई इमेज / फोटो कार्ड पर अपलोड करें">📷 इमेज<input type="file" accept="image/*" style="display:none;" onchange="uploadTeacherImage('${esc(mobClean)}', this)"></label>
            <a class="mini-btn mini-card" href="${esc(base)}/api/teacher-card?mobile=${esc(mobClean)}" target="_blank">🪪 कार्ड</a>
          </td><td class="c" style="min-width:65px;">⬜</td>`}
        </tr>`);
      });
    }
  });
  return rows.join('');
}

function renderGroupsHtml(data, base, isDoc) {
  return data.groups.map(g => {
    const memberRows = g.members.map((t, idx) => {
      const mobClean = t.mobile !== '-' ? t.mobile : t.rawKey;
      return `<tr>
        <td class="c">${idx + 1}</td>
        <td><b>${esc(t.name)}</b></td>
        <td class="c">${esc(t.mobile)}</td>
        <td>${esc(t.district)}</td>
        <td class="c">${t.hasReg ? '✅ हाँ' : '❌ नहीं'}</td>
        <td class="c">${t.hasPre ? `✅ ${esc(t.preScore)}` : '⏳ शेष'}</td>
        <td class="c">${t.hasPost ? `✅ ${esc(t.postScore)}` : '⬜ ______'}</td>
        ${isDoc ? '' : `<td class="c noprint"><label class="mini-btn mini-photo">📷 इमेज<input type="file" accept="image/*" style="display:none;" onchange="uploadTeacherImage('${esc(mobClean)}', this)"></label> <a class="mini-btn mini-card" href="${esc(base)}/api/teacher-card?mobile=${esc(mobClean)}" target="_blank">🪪 कार्ड</a></td>`}
        <td class="c"></td>
      </tr>`;
    }).join('');
    return `<div class="grp-card" data-group-card="${g.groupNo}">
      <div class="grp-hdr" style="display:flex;justify-content:space-between;align-items:center;">
        <span>👥 Group ${g.groupNo} (5-सदस्यीय समूह — कुल सदस्य: ${g.members.length})</span>
        ${isDoc ? '' : `<span class="noprint" style="display:flex;gap:6px;">
          <button type="button" class="mini-btn" style="background:#fde047;color:#0f172a;border:none;" onclick="printSingleGroup(${g.groupNo})">🖨️ ग्रुप PDF</button>
          <button type="button" class="mini-btn" style="background:#16a34a;color:#fff;border:none;" onclick="shareGroupWhatsApp(${g.groupNo})">💬 WhatsApp ग्रुप</button>
        </span>`}
      </div>
      <table>
        <thead><tr>
          <th style="width:45px;">क्र.</th><th>शिक्षक / प्रवक्ता का नाम</th><th>मोबाइल नंबर</th><th>जनपद (District)</th>
          <th>रजिस्ट्रेशन</th><th>Pre-Test (25)</th><th>Post-Test</th>${isDoc ? '' : '<th class="noprint">इमेज / कार्ड</th>'}<th>हस्ताक्षर</th>
        </tr></thead>
        <tbody>${memberRows}</tbody>
      </table>
    </div>`;
  }).join('');
}

function buildCsv(data) {
  const header = '\ufeffजनपद क्र.,जनपद (75 UP Districts),शिक्षक का नाम,मोबाइल नंबर,पदनाम,डायट/संस्थान,रजिस्ट्रेशन,Pre-Test (25),Post-Test,5-सदस्यीय ग्रुप,ऑफलाइन हस्ताक्षर/टिप्पणी\n';
  const lines = [];
  data.districts.forEach((dist, idx) => {
    const list = data.byDistrict[dist] || [];
    if (list.length === 0) {
      lines.push(`"${idx + 1}","${dist}","— (कोई प्रविष्टि नहीं)","","—","—","नहीं","शेष","प्रतीक्षित","—",""`);
    } else {
      list.forEach(t => {
        const clean = (v) => `"${String(v || '').replace(/"/g, '""')}"`;
        lines.push([
          idx + 1, dist, t.name, t.mobile, t.designation, t.dietName,
          t.hasReg ? 'हाँ' : 'नहीं',
          t.hasPre ? t.preScore : 'शेष',
          t.hasPost ? t.postScore : 'प्रतीक्षित',
          `Group ${t.groupNo}`,
          ''
        ].map(clean).join(','));
      });
    }
  });
  return header + lines.join('\n');
}

function handleUpdateTeacherProfile(req, res, dir) {
  let body = '';
  req.on('data', c => { body += c; });
  req.on('end', () => {
    try {
      const p = JSON.parse(body || '{}');
      const cleanMob = String(p.mobile || '').replace(/[^0-9]/g, '').slice(-10);
      const origMob = String(p.origMobile || cleanMob).replace(/[^0-9]/g, '').slice(-10);
      const name = String(p.name || '').trim();
      if (!name) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, message: 'शिक्षक का नाम आवश्यक है' }));
        return;
      }

      const regFile = path.join(dir, 'diet-registrations.json');
      let regs = [];
      try { regs = JSON.parse(fs.readFileSync(regFile, 'utf8')); } catch (e) { regs = []; }

      let rec = regs.find(r => {
        const rm = String(r.mobile || '').replace(/[^0-9]/g, '').slice(-10);
        return (origMob && rm === origMob) || (cleanMob && rm === cleanMob);
      });

      if (rec) {
        rec.name = name;
        if (cleanMob) rec.mobile = cleanMob;
        if (p.district) rec.district = p.district;
        if (p.designation) { rec.designation = p.designation; rec.post = p.designation; }
        if (p.dietName) rec.dietName = p.dietName;
        if (p.email) rec.email = p.email;
        rec.manualEdit = true;
        rec.updatedAt = new Date().toISOString();
      } else {
        regs.push({
          id: 'DIET-MAN-' + Date.now(),
          name,
          mobile: cleanMob || '-',
          email: p.email || '-',
          district: p.district || '-',
          dietName: p.dietName || '-',
          designation: p.designation || 'प्रवक्ता',
          post: p.designation || 'प्रवक्ता',
          ehrms: '-',
          subject: 'English & Phonics',
          gender: '-',
          priorTraining: '-',
          stayRequirement: '-',
          expectations: '-',
          source: 'manual-edit',
          manualEdit: true,
          registeredAt: new Date().toISOString(),
          registeredAtFormatted: new Date().toLocaleString('hi-IN', { timeZone: 'Asia/Kolkata' })
        });
      }

      fs.writeFileSync(regFile, JSON.stringify(regs, null, 2), 'utf8');
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
      res.end(JSON.stringify({ ok: true, message: 'टीचर विवरण सफलतापूर्वक अपडेट हो गया!' }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
      res.end(JSON.stringify({ ok: false, message: err.message }));
    }
  });
  return true;
}

function handle(req, res, reqPath, query, dir, base) {
  if (reqPath === '/api/update-teacher-profile' && req.method === 'POST') {
    return handleUpdateTeacherProfile(req, res, dir);
  }
  if (!['/district-register', '/district-register.html', '/district-register.doc', '/district-register.csv', '/district-register-pdf'].includes(reqPath)) {
    return false;
  }

  const data = buildDistrictAndGroupData(dir);

  if (reqPath === '/district-register.csv') {
    const csv = buildCsv(data);
    res.writeHead(200, {
      'Content-Type': 'text/csv; charset=UTF-8',
      'Content-Disposition': 'attachment; filename="SCERT_75_District_Register_5_Groups.csv"'
    });
    res.end(csv);
    return true;
  }

  const isDoc = reqPath === '/district-register.doc';
  const isFullPdf = reqPath === '/district-register-pdf';
  const s = data.stats;
  const distRows = renderDistrictRowsHtml(data, base, isDoc);
  const groupsHtml = renderGroupsHtml(data, base, isDoc);
  const distOptions = data.districts.map(d => `<option value="${esc(d)}">${esc(d)} (${(data.byDistrict[d] || []).length})</option>`).join('');
  const grpOptions = data.groups.map(g => `<option value="${g.groupNo}">Group ${g.groupNo} (${g.members.length} सदस्य)</option>`).join('');

  const html = `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<title>75 जनपदवार पंजिका, फ़िल्टर व 5-सदस्यीय ग्रुप — SCERT UP Phonics 2026</title>
<style>
  body { font-family: 'Segoe UI', 'Noto Sans Devanagari', Arial, sans-serif; margin: 16px; color: #0f172a; background: #f8fafc; }
  .hdr { background: linear-gradient(135deg, #0f296e, #1d4ed8); color: #fff; padding: 16px 20px; border-radius: 12px; margin-bottom: 14px; }
  .hdr h1 { margin: 0 0 4px 0; font-size: 1.35rem; color: #fde047; }
  .hdr p { margin: 0; font-size: 0.9rem; color: #e0f2fe; }
  .kpi-row { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 14px; }
  .kpi { background: #fff; border: 1.5px solid #cbd5e1; border-radius: 10px; padding: 10px 14px; min-width: 115px; flex: 1; text-align: center; }
  .kpi b { display: block; font-size: 1.25rem; color: #1e3a8a; }
  .kpi span { font-size: 0.76rem; color: #475569; font-weight: 700; }
  .toolbar { background: #fff; border: 1.5px solid #93c5fd; border-radius: 10px; padding: 12px; margin-bottom: 14px; display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
  .btn { padding: 7px 13px; border-radius: 7px; border: none; font-weight: 700; cursor: pointer; text-decoration: none; font-size: 0.83rem; display: inline-flex; align-items: center; gap: 5px; }
  .btn-blue { background: #1d4ed8; color: #fff; }
  .btn-green { background: #059669; color: #fff; }
  .btn-wa { background: #16a34a; color: #fff; }
  .btn-amber { background: #d97706; color: #fff; }
  .btn-purple { background: #7e22ce; color: #fff; }
  .btn-outline { background: #eff6ff; color: #1e3a8a; border: 1.5px solid #3b82f6; }
  .btn-outline.active { background: #1e3a8a; color: #fff; }
  select.flt, input.search { padding: 7px 10px; border: 1.5px solid #94a3b8; border-radius: 7px; font-size: 0.85rem; background: #fff; }
  input.search { min-width: 210px; }
  table { width: 100%; border-collapse: collapse; background: #fff; font-size: 0.83rem; margin-bottom: 18px; }
  th, td { border: 1px solid #94a3b8; padding: 6px 7px; text-align: left; vertical-align: middle; }
  th { background: #1e3a8a; color: #fff; font-weight: 800; }
  tr:nth-child(even) td { background: #f8fafc; }
  tr.row-empty td { background: #fefce8; }
  .c { text-align: center; }
  .badge-ok { background: #dcfce7; color: #166534; padding: 2px 7px; border-radius: 6px; font-weight: 800; font-size: 0.76rem; }
  .badge-no { background: #fee2e2; color: #991b1b; padding: 2px 7px; border-radius: 6px; font-weight: 800; font-size: 0.76rem; }
  .badge-wait { background: #fef3c7; color: #92400e; padding: 2px 7px; border-radius: 6px; font-weight: 800; font-size: 0.76rem; }
  .badge-post { color: #334155; font-weight: 700; font-size: 0.78rem; }
  .grp-pill { background: #ede9fe; color: #5b21b6; border: 1px solid #c4b5fd; padding: 2px 8px; border-radius: 10px; font-weight: 800; font-size: 0.76rem; }
  .mini-btn { background: #e0f2fe; color: #0369a1; border: 1px solid #7dd3fc; border-radius: 5px; padding: 3px 7px; font-size: 0.76rem; font-weight: 700; cursor: pointer; text-decoration: none; display: inline-block; }
  .mini-photo { background: #ecfdf5; color: #047857; border-color: #6ee7b7; }
  .mini-card { background: #1e3a8a; color: #fff; border-color: #1e3a8a; }
  .grp-card { background: #fff; border: 2px solid #7e22ce; border-radius: 10px; margin-bottom: 14px; overflow: hidden; page-break-inside: avoid; }
  .grp-hdr { background: #6b21a8; color: #fde047; padding: 8px 14px; font-weight: 900; font-size: 0.95rem; }
  .modal-bg { display: none; position: fixed; inset: 0; background: rgba(15,23,42,0.65); z-index: 9999; align-items: center; justify-content: center; }
  .modal-box { background: #fff; border-radius: 14px; padding: 20px; width: 92%; max-width: 460px; box-shadow: 0 20px 45px rgba(0,0,0,0.3); }
  .modal-box label { display: block; font-size: 0.82rem; font-weight: 700; color: #1e3a8a; margin: 8px 0 3px; }
  .modal-box input, .modal-box select { width: 100%; padding: 8px; border: 1.5px solid #94a3b8; border-radius: 7px; box-sizing: border-box; font-size: 0.9rem; }
  .col-bar { background: #fefce8; border: 1.5px solid #facc15; border-radius: 10px; padding: 9px 12px; margin-bottom: 14px; display: flex; gap: 10px; flex-wrap: wrap; align-items: center; font-size: 0.82rem; font-weight: 700; }
  .col-bar label { display: inline-flex; align-items: center; gap: 4px; cursor: pointer; background: #fff; padding: 3px 8px; border-radius: 6px; border: 1px solid #cbd5e1; }
  @page { size: A4 landscape; margin: 8mm; }
  @media print { .noprint { display: none !important; } body { background: #fff; margin: 0; } table { font-size: 0.76rem; } }
</style>
</head>
<body>
<div class="hdr">
  <h1>📍 SCERT UP लखनऊ एवं ELTI प्रयागराज — 75 जनपदवार उपस्थिति, परीक्षा एवं 5-सदस्यीय ग्रुप पंजिका 2026</h1>
  <p>जनपद, नाम, मोबाइल व ग्रुप फ़िल्टर • फ़िल्टर PDF व WhatsApp ग्रुप शेयर • एडिट एवं टीचर इमेज/फोटो अपलोड</p>
</div>

<div class="kpi-row">
  <div class="kpi"><b>${s.totalDistricts}</b><span>कुल जनपद (UP)</span></div>
  <div class="kpi"><b style="color:#059669;">${s.activeDistricts}</b><span>सक्रिय जनपद</span></div>
  <div class="kpi"><b style="color:#dc2626;">${s.emptyDistricts}</b><span>रिक्त जनपद</span></div>
  <div class="kpi"><b>${s.totalTeachers}</b><span>कुल प्रतिभागी</span></div>
  <div class="kpi"><b style="color:#059669;">${s.regDone}</b><span>Registration</span></div>
  <div class="kpi"><b style="color:#2563eb;">${s.preDone}</b><span>Pre-Test (25)</span></div>
  <div class="kpi"><b style="color:#7e22ce;">${s.totalGroups}</b><span>5-सदस्यीय ग्रुप</span></div>
</div>

${isDoc ? '' : `<div class="toolbar noprint">
  <button class="btn btn-outline active" id="btn-all" onclick="showTab('all')">📍 सभी 75 जनपद</button>
  <button class="btn btn-outline" id="btn-pending" onclick="showTab('pending')">⚠️ अपूर्ण / रिक्त</button>
  <button class="btn btn-outline" id="btn-groups" onclick="showTab('groups')">👥 5-सदस्यीय ग्रुप (${s.totalGroups})</button>

  <select id="flt-dist" class="flt" onchange="applyFilters()">
    <option value="">🗺️ सभी 75 जनपद</option>
    ${distOptions}
  </select>
  <select id="flt-grp" class="flt" onchange="applyFilters()">
    <option value="">👥 सभी 5-सदस्यीय ग्रुप</option>
    ${grpOptions}
  </select>
  <input type="text" id="flt-search" class="search" placeholder="🔍 नाम या मोबाइल नंबर खोजें..." oninput="applyFilters()">

  <button class="btn btn-amber" onclick="window.print()">🖨️ फ़िल्टर / ग्रुप PDF</button>
  <a class="btn btn-amber" style="background:#b45309;" href="${esc(base)}/district-register-pdf" target="_blank">📑 पूरी पंजिका PDF (75 जनपद + सभी ग्रुप)</a>
  <button class="btn btn-wa" onclick="shareFilteredWhatsApp()">💬 WhatsApp ग्रुप में भेजें</button>
  <a class="btn btn-blue" href="${esc(base)}/district-register.doc">📄 Word (.doc)</a>
  <a class="btn btn-green" href="${esc(base)}/district-register.csv">📊 Excel (.csv)</a>
  <a class="btn btn-purple" href="${esc(base)}/teacher-profiles.html">👤 टीचर कार्ड पैनल</a>
  <a class="btn btn-purple" style="background:#be123c;" href="${esc(base)}/group-activity-form" target="_blank">🎬 ग्रुप वीडियो व टीचिंग प्लान फॉर्म</a>
</div>
<style id="col-hide-style"></style>
<div class="col-bar noprint">
  <span style="color:#854d0e;">☑️ ग्रुप PDF / WhatsApp में क्या भेजें (टिक करें):</span>
  <label><input type="checkbox" id="chk-dist" checked onchange="updateVisibleColumns()"> जनपद</label>
  <label><input type="checkbox" id="chk-name" checked onchange="updateVisibleColumns()"> नाम</label>
  <label><input type="checkbox" id="chk-mob" checked onchange="updateVisibleColumns()"> मोबाइल</label>
  <label><input type="checkbox" id="chk-grp" checked onchange="updateVisibleColumns()"> 5 का ग्रुप</label>
  <label><input type="checkbox" id="chk-reg" checked onchange="updateVisibleColumns()"> रजिस्ट्रेशन</label>
  <label><input type="checkbox" id="chk-pre" checked onchange="updateVisibleColumns()"> Pre-Test</label>
  <label><input type="checkbox" id="chk-post" checked onchange="updateVisibleColumns()"> Post-Test</label>
  <label><input type="checkbox" id="chk-sign" checked onchange="updateVisibleColumns()"> हस्ताक्षर</label>
  <button type="button" class="mini-btn" style="background:#7e22ce;color:#fff;border:none;" onclick="setSharePreset(true)">🎯 केवल ग्रुप शेयर (बिना Reg/Pre/Post)</button>
  <button type="button" class="mini-btn" style="background:#0f766e;color:#fff;border:none;" onclick="setSharePreset(false)">📋 पूरा रिकॉर्ड दिखाएं</button>
</div>`}

<div id="tab-districts">
  <table>
    <thead>
      <tr>
        <th style="width:42px;">क्र.</th>
        <th>जनपद (75 UP Districts)</th>
        <th>शिक्षक / प्रवक्ता का नाम</th>
        <th>मोबाइल नंबर</th>
        <th>रजिस्ट्रेशन</th>
        <th>Pre-Test (25)</th>
        <th>Post-Test</th>
        <th>5 का ग्रुप</th>
        ${isDoc ? '<th>ऑफलाइन हस्ताक्षर</th>' : '<th class="noprint">एडिट / इमेज अपलोड / कार्ड</th><th>हस्ताक्षर</th>'}
      </tr>
    </thead>
    <tbody id="dist-tbody">${distRows}</tbody>
  </table>
</div>

<div id="tab-groups" style="${(isDoc || isFullPdf) ? 'page-break-before:always;display:block;' : 'display:none;'}">
  <h2 style="color:#581c87;margin:10px 0;">👥 5-सदस्यीय प्रशिक्षण ग्रुप (5-Member Groups — कुल ${s.totalGroups} ग्रुप)</h2>
  ${groupsHtml}
</div>

${isFullPdf ? '<script>setTimeout(function(){ window.print(); }, 500);</script>' : ''}
${isDoc ? '' : `<div id="editModal" class="modal-bg noprint">
  <div class="modal-box">
    <h3 style="margin:0 0 10px;color:#1e3a8a;">✏️ टीचर प्रोफ़ाइल एडिट / जोड़ें</h3>
    <input type="hidden" id="ed-orig-mob">
    <label>शिक्षक / प्रवक्ता का नाम *</label>
    <input type="text" id="ed-name">
    <label>मोबाइल नंबर (10 अंक)</label>
    <input type="text" id="ed-mob">
    <label>जनपद (District)</label>
    <select id="ed-dist">${data.districts.map(d => `<option value="${esc(d)}">${esc(d)}</option>`).join('')}</select>
    <label>पदनाम (Designation)</label>
    <input type="text" id="ed-desig">
    <label>डायट / संस्थान का नाम</label>
    <input type="text" id="ed-diet">
    <label>ईमेल आईडी</label>
    <input type="text" id="ed-email">
    <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px;">
      <button type="button" class="btn btn-outline" onclick="closeEditModal()">रद्द करें</button>
      <button type="button" class="btn btn-green" onclick="saveEditModal()">💾 सेव करें</button>
    </div>
  </div>
</div>

<script>
let currentTab = 'all';
function showTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.toolbar .btn-outline').forEach(b => b.classList.remove('active'));
  document.getElementById('btn-' + tab).classList.add('active');
  const distDiv = document.getElementById('tab-districts');
  const grpDiv = document.getElementById('tab-groups');
  if (tab === 'groups') {
    distDiv.style.display = 'none';
    grpDiv.style.display = 'block';
    const gVal = document.getElementById('flt-grp').value;
    document.querySelectorAll('[data-group-card]').forEach(c => {
      c.style.display = !gVal || c.getAttribute('data-group-card') === gVal ? 'block' : 'none';
    });
    return;
  }
  distDiv.style.display = 'block';
  grpDiv.style.display = 'none';
  applyFilters();
}

function applyFilters() {
  const distVal = document.getElementById('flt-dist').value;
  const grpVal = document.getElementById('flt-grp').value;
  const q = (document.getElementById('flt-search').value || '').trim().toLowerCase();

  if (currentTab === 'groups') {
    document.querySelectorAll('[data-group-card]').forEach(c => {
      c.style.display = !grpVal || c.getAttribute('data-group-card') === grpVal ? 'block' : 'none';
    });
    return;
  }

  document.querySelectorAll('#dist-tbody tr').forEach(tr => {
    const rDist = tr.getAttribute('data-dist') || '';
    const rGrp = tr.getAttribute('data-group') || '0';
    const rSearch = tr.getAttribute('data-search') || '';
    const rStatus = tr.getAttribute('data-status') || '';

    let ok = true;
    if (currentTab === 'pending' && rStatus !== 'empty' && rStatus !== 'pending') ok = false;
    if (distVal && rDist !== distVal) ok = false;
    if (grpVal && rGrp !== grpVal) ok = false;
    if (q && !rSearch.includes(q)) ok = false;
    tr.style.display = ok ? '' : 'none';
  });
}

function printSingleGroup(gNo) {
  document.getElementById('flt-grp').value = String(gNo);
  showTab('groups');
  setTimeout(() => window.print(), 200);
}

function shareGroupWhatsApp(gNo) {
  document.getElementById('flt-grp').value = String(gNo);
  document.getElementById('flt-dist').value = '';
  document.getElementById('flt-search').value = '';
  currentTab = 'all';
  applyFilters();
  shareFilteredWhatsApp();
}

function updateVisibleColumns() {
  const show = (id) => { const el = document.getElementById(id); return !el || el.checked; };
  const rules = [];
  if (!show('chk-dist')) { rules.push('#tab-districts th:nth-child(2), #tab-districts td:nth-child(2), #tab-groups th:nth-child(4), #tab-groups td:nth-child(4) { display:none; }'); }
  if (!show('chk-name')) { rules.push('#tab-districts th:nth-child(3), #tab-districts td:nth-child(3), #tab-groups th:nth-child(2), #tab-groups td:nth-child(2) { display:none; }'); }
  if (!show('chk-mob'))  { rules.push('#tab-districts th:nth-child(4), #tab-districts td:nth-child(4), #tab-groups th:nth-child(3), #tab-groups td:nth-child(3) { display:none; }'); }
  if (!show('chk-reg'))  { rules.push('#tab-districts th:nth-child(5), #tab-districts td:nth-child(5), #tab-groups th:nth-child(5), #tab-groups td:nth-child(5) { display:none; }'); }
  if (!show('chk-pre'))  { rules.push('#tab-districts th:nth-child(6), #tab-districts td:nth-child(6), #tab-groups th:nth-child(6), #tab-groups td:nth-child(6) { display:none; }'); }
  if (!show('chk-post')) { rules.push('#tab-districts th:nth-child(7), #tab-districts td:nth-child(7), #tab-groups th:nth-child(7), #tab-groups td:nth-child(7) { display:none; }'); }
  if (!show('chk-grp'))  { rules.push('#tab-districts th:nth-child(8), #tab-districts td:nth-child(8) { display:none; }'); }
  if (!show('chk-sign')) { rules.push('#tab-districts th:nth-child(10), #tab-districts td:nth-child(10), #tab-groups th:nth-child(9), #tab-groups td:nth-child(9) { display:none; }'); }
  const st = document.getElementById('col-hide-style');
  if (st) st.textContent = rules.join(' ');
}

function setSharePreset(onlyGroup) {
  document.getElementById('chk-dist').checked = true;
  document.getElementById('chk-name').checked = true;
  document.getElementById('chk-mob').checked = true;
  document.getElementById('chk-grp').checked = true;
  document.getElementById('chk-sign').checked = true;
  document.getElementById('chk-reg').checked = !onlyGroup;
  document.getElementById('chk-pre').checked = !onlyGroup;
  document.getElementById('chk-post').checked = !onlyGroup;
  updateVisibleColumns();
}

function shareFilteredWhatsApp() {
  const show = (id) => { const el = document.getElementById(id); return !el || el.checked; };
  const lines = [];
  document.querySelectorAll('#dist-tbody tr.row-active').forEach(tr => {
    if (tr.style.display !== 'none') {
      const parts = [];
      if (show('chk-name')) parts.push(tr.getAttribute('data-name'));
      if (show('chk-dist')) parts.push('(' + tr.getAttribute('data-dist') + ')');
      if (show('chk-mob'))  parts.push('📱 ' + tr.getAttribute('data-mobile'));
      if (show('chk-grp'))  parts.push('Group ' + tr.getAttribute('data-group'));
      if (show('chk-pre'))  parts.push('Pre: ' + tr.getAttribute('data-pre'));
      if (show('chk-post')) parts.push('Post: ' + tr.getAttribute('data-post'));
      lines.push('• ' + parts.join(' | '));
    }
  });
  if (lines.length === 0) {
    alert('WhatsApp पर भेजने हेतु कोई सक्रिय शिक्षक फ़िल्टर में नहीं मिला।');
    return;
  }
  const msg = '🏛️ *SCERT UP & ELTI Phonics 2026 — प्रतिभागी व ग्रुप सूची*\\n\\n' + lines.slice(0, 25).join('\\n');
  window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(msg), '_blank');
}

function openEditModal(mob, name, dist, desig, diet, email) {
  document.getElementById('ed-orig-mob').value = mob || '';
  document.getElementById('ed-name').value = name || '';
  document.getElementById('ed-mob').value = mob && mob !== '-' ? mob : '';
  document.getElementById('ed-dist').value = dist || '';
  document.getElementById('ed-desig').value = desig && desig !== '-' ? desig : '';
  document.getElementById('ed-diet').value = diet && diet !== '-' ? diet : '';
  document.getElementById('ed-email').value = email && email !== '-' ? email : '';
  document.getElementById('editModal').style.display = 'flex';
}
function closeEditModal() {
  document.getElementById('editModal').style.display = 'none';
}
function saveEditModal() {
  const payload = {
    origMobile: document.getElementById('ed-orig-mob').value,
    name: document.getElementById('ed-name').value,
    mobile: document.getElementById('ed-mob').value,
    district: document.getElementById('ed-dist').value,
    designation: document.getElementById('ed-desig').value,
    dietName: document.getElementById('ed-diet').value,
    email: document.getElementById('ed-email').value
  };
  fetch('/api/update-teacher-profile', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).then(r => r.json()).then(res => {
    if (res.ok) {
      alert('✅ ' + res.message);
      location.reload();
    } else {
      alert('⚠️ ' + (res.message || 'Error saving'));
    }
  }).catch(err => alert('Error: ' + err.message));
}

function uploadTeacherImage(mob, input) {
  const file = input.files && input.files[0];
  if (!file) return;
  if (!mob || mob.startsWith('NAME_')) {
    alert('⚠️ कृपया पहले इस टीचर का 10-अंकीय मोबाइल नंबर एडिट करके जोड़ें, फिर इमेज अपलोड करें।');
    return;
  }
  const reader = new FileReader();
  reader.onload = function(e) {
    fetch('/api/upload-photo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobile: mob, image: e.target.result })
    }).then(r => r.json()).then(res => {
      if (res.ok) {
        alert('✅ फोटो/इमेज सीधे टीचर के रिपोर्ट कार्ड में अपलोड हो गई है!');
        location.reload();
      } else {
        alert('⚠️ ' + (res.message || 'अपलोड विफल'));
      }
    }).catch(err => alert('Upload error: ' + err.message));
  };
  reader.readAsDataURL(file);
}
</script>`}
</body>
</html>`;

  res.writeHead(200, {
    'Content-Type': isDoc ? 'application/msword; charset=UTF-8' : 'text/html; charset=UTF-8',
    ...(isDoc ? { 'Content-Disposition': 'attachment; filename="SCERT_75_District_Register_5_Groups.doc"' } : {}),
    'Cache-Control': 'no-cache'
  });
  res.end(html);
  return true;
}

module.exports = { handle, buildDistrictAndGroupData, UP_75_DISTRICTS };
