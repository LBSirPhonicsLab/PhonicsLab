const fs = require('fs');
const path = require('path');

const SHEET_ID = '1rAznxxZJxZ-Rc72o_ag1aNWpNVcNZRuFwJwOrxB_eQI';
const REG_TAB = 'Form Responses 8';
const PRETEST_TAB = 'Form Responses 20';

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\r') {
      continue;
    } else if (ch === '\n') {
      row.push(field.trim());
      if (row.some(cell => cell !== '')) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field !== '' || row.length > 0) {
    row.push(field.trim());
    if (row.some(cell => cell !== '')) rows.push(row);
  }
  return rows;
}

function cleanMobile(raw) {
  const digits = String(raw || '').replace(/[^0-9]/g, '');
  if (digits.length >= 10) return digits.slice(-10);
  return digits || '';
}

function parseIndianTimestamp(ts) {
  const m = String(ts || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2}):(\d{2})$/);
  if (!m) return new Date().toISOString();
  const [, dd, mm, yyyy, hh, min, sec] = m;
  const iso = `${yyyy}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}T${hh.padStart(2, '0')}:${min}:${sec}+05:30`;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
}

async function fetchSheetRows(sheetName) {
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Google Sheet fetch failed (${sheetName}): HTTP ${res.status}`);
  }
  const csvText = await res.text();
  if (csvText.trim().startsWith('<!DOCTYPE')) {
    throw new Error(`Google Sheet returned HTML instead of CSV for ${sheetName}`);
  }
  return parseCsv(csvText);
}

/**
 * Syncs Registration (Form Responses 8) and Pre-Test (Form Responses 20)
 * from the live Google Sheet into local JSON stores without creating duplicates.
 */
async function syncGoogleSheetResponses(options = {}) {
  const publicDir = options.publicDir || __dirname;
  const brainDir = options.brainDir || '';
  const loadJson = options.loadJsonFile || ((file, def) => {
    const p = path.join(publicDir, file);
    if (!fs.existsSync(p)) return def;
    try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { return def; }
  });
  const saveJson = options.saveJsonFile || ((file, data) => {
    const str = JSON.stringify(data, null, 2);
    fs.writeFileSync(path.join(publicDir, file), str, 'utf8');
    if (brainDir && fs.existsSync(brainDir)) {
      try { fs.writeFileSync(path.join(brainDir, file), str, 'utf8'); } catch (e) {}
    }
  });

  const [regRows, preRows] = await Promise.all([
    fetchSheetRows(REG_TAB),
    fetchSheetRows(PRETEST_TAB)
  ]);

  const existingRegs = loadJson('diet-registrations.json', []);
  const localOnlyRegs = Array.isArray(existingRegs)
    ? existingRegs.filter(r => (r.source !== 'google-sheet' || r.manualEdit) && r.id !== 'DIET-UP-001' && r.id !== 'DIET-UP-002')
    : [];
  const registrations = [...localOnlyRegs];

  let addedRegs = 0;
  for (let i = 1; i < regRows.length; i++) {
    const r = regRows[i];
    const ts = r[0] || '';
    const name = (r[1] || '').trim();
    if (!name) continue;

    const mob = cleanMobile(r[5]);
    const email = (r[6] || '').trim();
    const gender = (r[12] || r[8] || '').trim() || '-';

    const existing = registrations.find(x => {
      const xMob = cleanMobile(x.mobile);
      if (mob && mob.length === 10 && xMob === mob) return true;
      return String(x.name || '').trim().toLowerCase() === name.toLowerCase() &&
             String(x.email || '').trim().toLowerCase() === email.toLowerCase();
    });

    if (!existing) {
      registrations.push({
        id: `DIET-GS-${String(i).padStart(3, '0')}`,
        name,
        mobile: mob || (r[5] || '-').trim() || '-',
        email: email || '-',
        district: (r[3] || '-').trim(),
        dietName: (r[4] || '-').trim(),
        designation: (r[2] || '-').trim(),
        post: (r[2] || '-').trim(),
        ehrms: '-',
        subject: (r[7] || '-').trim(),
        gender,
        priorTraining: (r[9] || '-').trim(),
        stayRequirement: (r[10] || '-').trim(),
        expectations: (r[11] || '-').trim(),
        customData: {},
        source: 'google-sheet',
        registeredAt: parseIndianTimestamp(ts),
        registeredAtFormatted: ts
      });
      addedRegs++;
    }
  }

  const existingSubs = loadJson('teacher-submissions.json', []);
  const localOnlySubs = Array.isArray(existingSubs)
    ? existingSubs.filter(s => s.source !== 'google-sheet')
    : [];
  const submissions = [...localOnlySubs];

  let addedPreTests = 0;
  for (let i = 1; i < preRows.length; i++) {
    const r = preRows[i];
    const ts = r[0] || '';
    const scoreRaw = r[1] || '';
    const name = (r[2] || '').trim();
    if (!name) continue;

    const scoreMatch = String(scoreRaw).match(/(\d+)\s*\/\s*(\d+)/);
    const score = scoreMatch ? Number(scoreMatch[1]) : 0;
    const maxScore = scoreMatch ? Number(scoreMatch[2]) : 25;
    const percentage = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
    const school = (r[3] || '-').trim();
    const district = (r[4] || '-').trim();
    const mob = cleanMobile(r[5]);
    const gsKey = `gs-pre-${ts}-${name.toLowerCase()}`;

    const existingSub = submissions.find(s =>
      s.gsKey === gsKey ||
      (s.testType === 'pre' && s.submittedAtFormatted === ts &&
       String(s.traineeName || '').trim().toLowerCase() === name.toLowerCase())
    );

    if (!existingSub) {
      submissions.push({
        id: `SUB-GS-${String(i).padStart(3, '0')}`,
        gsKey,
        traineeName: name,
        mobile: mob || (r[5] || '-').trim() || '-',
        ehrms: mob || '-',
        school,
        district,
        testType: 'pre',
        score,
        maxScore,
        percentage,
        isPass: percentage >= 60,
        correctCount: score,
        totalQuestions: maxScore,
        rating: 'Google Form Auto-Quiz',
        feedback: 'Synced from Google Sheet Pre-Test',
        source: 'google-sheet',
        submittedAt: parseIndianTimestamp(ts),
        submittedAtFormatted: ts
      });
      addedPreTests++;
    }
  }

  const regsChanged = JSON.stringify(existingRegs) !== JSON.stringify(registrations);
  const subsChanged = JSON.stringify(existingSubs) !== JSON.stringify(submissions);
  if (regsChanged) {
    saveJson('diet-registrations.json', registrations);
  }
  if (subsChanged) {
    saveJson('teacher-submissions.json', submissions);
  }
  if (typeof options.ensureVoiceAssignments === 'function') {
    options.ensureVoiceAssignments();
  }

  return {
    ok: true,
    sheetId: SHEET_ID,
    totalRegistrationsInSheet: Math.max(0, regRows.length - 1),
    totalPreTestsInSheet: Math.max(0, preRows.length - 1),
    addedRegistrations: addedRegs,
    addedPreTests,
    totalLocalRegistrations: registrations.length,
    totalLocalSubmissions: submissions.length,
    regsChanged,
    subsChanged,
    syncedAt: new Date().toISOString()
  };
}

if (require.main === module) {
  syncGoogleSheetResponses()
    .then(res => console.log(JSON.stringify(res, null, 2)))
    .catch(err => {
      console.error('Sync failed:', err.message);
      process.exit(1);
    });
}

module.exports = { syncGoogleSheetResponses };
