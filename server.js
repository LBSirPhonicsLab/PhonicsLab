const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const SCERTVoiceEngine = require('./voice-test-engine.js');
const { syncGoogleSheetResponses } = require('./google-sheet-sync.js');

const PORT = 3000;
const PUBLIC_DIR = __dirname;
const BRAIN_DIR = 'C:\\Users\\LB Maurya\\.gemini\\antigravity\\brain\\77a650e2-1d0a-4453-a061-0d524661ebcb';

function loadJsonFile(filename, defaultVal = []) {
  const p = path.join(PUBLIC_DIR, filename);
  if (fs.existsSync(p)) {
    try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { return defaultVal; }
  }
  return defaultVal;
}

function saveJsonFile(filename, data) {
  const str = JSON.stringify(data, null, 2);
  fs.writeFileSync(path.join(PUBLIC_DIR, filename), str, 'utf8');
  if (fs.existsSync(BRAIN_DIR)) {
    try { fs.writeFileSync(path.join(BRAIN_DIR, filename), str, 'utf8'); } catch (e) {}
  }
}

function ensureAllTeacherVoiceAssignments() {
  const registrations = loadJsonFile('diet-registrations.json', []);
  let voiceProfiles = loadJsonFile('teacher-voice-profiles.json', []);
  let changed = false;

  registrations.forEach((reg) => {
    const cleanMob = String(reg.mobile || '').replace(/[^0-9]/g, '');
    if (!cleanMob) return;
    let existing = voiceProfiles.find(v => v.mobile === cleanMob || v.regId === reg.id);
    if (!existing) {
      const existingAssignments = voiceProfiles.map(v => v.assignment).filter(Boolean);
      const assignment = SCERTVoiceEngine.generateUniqueTeacherAssignment(cleanMob, reg.id, existingAssignments);
      existing = {
        regId: reg.id,
        name: reg.name,
        mobile: cleanMob,
        email: reg.email || '-',
        district: reg.district || '-',
        designation: reg.designation || 'प्रवक्ता',
        ehrms: reg.ehrms || '-',
        assignment: assignment,
        status: 'pending', // 'pending' | 'submitted' | 'reviewed'
        recordings: {
          sounds: {},
          sentence: null
        },
        submittedAt: null,
        submittedAtFormatted: null,
        feedback: null
      };
      voiceProfiles.unshift(existing);
      changed = true;
    } else {
      // Keep profile details in sync
      existing.name = reg.name || existing.name;
      existing.district = reg.district || existing.district;
      existing.email = reg.email || existing.email;
      existing.designation = reg.designation || existing.designation;
    }
  });

  if (changed) {
    saveJsonFile('teacher-voice-profiles.json', voiceProfiles);
  }
  return voiceProfiles;
}

function runGoogleSheetSync() {
  return syncGoogleSheetResponses({
    publicDir: PUBLIC_DIR,
    brainDir: BRAIN_DIR,
    loadJsonFile,
    saveJsonFile,
    ensureVoiceAssignments: ensureAllTeacherVoiceAssignments
  }).then((res) => {
    if (res.addedRegistrations > 0 || res.addedPreTests > 0) {
      console.log(`[GOOGLE SHEET SYNC] +${res.addedRegistrations} Registrations, +${res.addedPreTests} Pre-Tests (Total: ${res.totalLocalRegistrations} Reg, ${res.totalLocalSubmissions} Sub)`);
    }
    return res;
  }).catch((err) => {
    console.warn('[GOOGLE SHEET SYNC] Warning:', err.message);
    return { ok: false, error: err.message };
  });
}

// =========================================================================
// DIET LECTURER REGISTRATION & MASTER GOOGLE SHEET SYNC
// =========================================================================
async function syncToRealGoogleForm(opts = {}) {
  try {
    // Pure DIET Lecturer Registration sync (Voice recording section completely removed)
    console.log(`[DIET REGISTRATION SYNC] Logged registration for: ${opts.name || 'प्रवक्ता'} (${opts.mobile || '-'}) - Dist: ${opts.district || '-'}`);
  } catch (err) {
    console.warn('[DIET REGISTRATION SYNC] Non-blocking warning:', err.message);
  }
}

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.pdf': 'application/pdf'
};

const server = http.createServer((req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const urlParts = req.url.split('?');
  const reqPath = decodeURI(urlParts[0]);

  // Teacher 360° profiles (Word/PDF with active links) + photo upload & audio links
  try {
    const q = Object.fromEntries(new URLSearchParams(urlParts[1] || ''));
    const hostBase = req.headers.host && !/^(localhost|127\.)/.test(req.headers.host)
      ? `${req.headers['x-forwarded-proto'] || 'https'}://${req.headers.host}`
      : `http://${req.headers.host || 'localhost:' + PORT}`;
    if (require('./teacher-profile-report.js').handle(req, res, reqPath, q, PUBLIC_DIR, hostBase)) return;
    if (require('./district-register.js').handle(req, res, reqPath, q, PUBLIC_DIR, hostBase)) return;
    if (require('./group-activity-form.js').handle(req, res, reqPath, q, PUBLIC_DIR, hostBase)) return;
    if (require('./sounds-44-test.js').handle(req, res, reqPath, q, PUBLIC_DIR, hostBase)) return;
    if (require('./sound-wall-portal.js').handle(req, res, reqPath, q, PUBLIC_DIR, hostBase)) return;
    if (require('./reading-corner.js').handle(req, res, reqPath, q, PUBLIC_DIR, hostBase)) return;
  } catch (e) { console.error('profile report error', e); }

  // ==========================================
  // API: GET ELTI SAVED WORK
  // ==========================================
  if (req.method === 'GET' && reqPath === '/api/get-elti-work') {
    const filePath = path.join(PUBLIC_DIR, 'elti-saved-work.json');
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
      res.end(data);
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
      res.end(JSON.stringify({ ok: true, data: null, message: 'No saved work yet' }));
    }
    return;
  }

  // ==========================================
  // API: POST SAVE ELTI WORK (Saves to folder)
  // ==========================================
  if (req.method === 'POST' && reqPath === '/api/save-elti-work') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        payload.savedAt = new Date().toISOString();

        // 1. Save JSON to scratch directory
        const scratchJsonPath = path.join(PUBLIC_DIR, 'elti-saved-work.json');
        fs.writeFileSync(scratchJsonPath, JSON.stringify(payload, null, 2), 'utf8');

        // 2. Save JSON to brain directory
        if (fs.existsSync(BRAIN_DIR)) {
          const brainJsonPath = path.join(BRAIN_DIR, 'elti-saved-work.json');
          fs.writeFileSync(brainJsonPath, JSON.stringify(payload, null, 2), 'utf8');
        }

        console.log(`[ELTI WORKBOOK] Saved work for: ${payload.teacherName || 'Anonymous'} at ${payload.savedAt}`);

        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({
          ok: true,
          message: 'ELTI work successfully saved to folder!',
          savedAt: payload.savedAt,
          filePath: scratchJsonPath
        }));
      } catch (err) {
        console.error('Error saving ELTI work:', err);
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // ==========================================
  
  // ==========================================
  // API: GET SCHEDULE SAVED WORK
  // ==========================================
  if (req.method === 'GET' && reqPath === '/api/get-schedule-work') {
    const filePath = path.join(PUBLIC_DIR, 'schedule-saved-work.json');
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
      res.end(data);
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
      res.end(JSON.stringify({ ok: true, data: null, message: 'No custom schedule saved yet' }));
    }
    return;
  }

  // ==========================================
  // API: POST SAVE SCHEDULE WORK (Saves to folder)
  // ==========================================
  if (req.method === 'POST' && reqPath === '/api/save-schedule-work') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        payload.savedAt = new Date().toISOString();

        // 1. Save JSON to scratch directory
        const scratchJsonPath = path.join(PUBLIC_DIR, 'schedule-saved-work.json');
        fs.writeFileSync(scratchJsonPath, JSON.stringify(payload, null, 2), 'utf8');

        // 2. Save JSON to brain directory
        if (fs.existsSync(BRAIN_DIR)) {
          const brainJsonPath = path.join(BRAIN_DIR, 'schedule-saved-work.json');
          fs.writeFileSync(brainJsonPath, JSON.stringify(payload, null, 2), 'utf8');
        }

        console.log(`[SCHEDULE EDITOR] Saved custom schedule at ${payload.savedAt}`);

        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({
          ok: true,
          message: 'Schedule successfully saved to folder!',
          savedAt: payload.savedAt,
          filePath: scratchJsonPath
        }));
      } catch (err) {
        console.error('Error saving schedule work:', err);
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // ==========================================
  // API: GET ASSESSMENT SAVED QUESTIONS
  // ==========================================
  if (req.method === 'GET' && reqPath === '/api/get-assessment-work') {
    const filePath = path.join(PUBLIC_DIR, 'assessment-saved-questions.json');
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
      res.end(data);
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
      res.end(JSON.stringify({ ok: true, data: null, message: 'No custom questions saved yet' }));
    }
    return;
  }

  // ==========================================
  // API: LIVE SYNC FROM GOOGLE SHEET
  // ==========================================
  if ((req.method === 'GET' || req.method === 'POST') && reqPath === '/api/sync-google-sheet') {
    runGoogleSheetSync().then((result) => {
      res.writeHead(result.ok ? 200 : 500, { 'Content-Type': 'application/json; charset=UTF-8' });
      res.end(JSON.stringify(result));
    });
    return;
  }

  // ==========================================
  // API: POST SAVE ASSESSMENT QUESTIONS
  // ==========================================
  if (req.method === 'POST' && reqPath === '/api/save-assessment-work') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        payload.savedAt = new Date().toISOString();

        // 1. Save JSON to scratch directory
        const scratchJsonPath = path.join(PUBLIC_DIR, 'assessment-saved-questions.json');
        fs.writeFileSync(scratchJsonPath, JSON.stringify(payload, null, 2), 'utf8');

        // 2. Save JSON to brain directory
        if (fs.existsSync(BRAIN_DIR)) {
          const brainJsonPath = path.join(BRAIN_DIR, 'assessment-saved-questions.json');
          fs.writeFileSync(brainJsonPath, JSON.stringify(payload, null, 2), 'utf8');
        }

        console.log(`[ASSESSMENT EDITOR] Saved assessment questions at ${payload.savedAt}`);

        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({
          ok: true,
          message: 'Questions successfully saved to folder!',
          savedAt: payload.savedAt,
          filePath: scratchJsonPath
        }));
      } catch (err) {
        console.error('Error saving assessment questions:', err);
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // ==========================================
  // API: SUBMIT TEACHER ASSESSMENT & FEEDBACK
  // ==========================================
  if (req.method === 'POST' && reqPath === '/api/submit-teacher-assessment') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const now = new Date();
        const record = {
          id: 'SUB-' + Date.now(),
          traineeName: payload.traineeName || 'प्रतिभागी शिक्षक',
          ehrms: payload.ehrms || '-',
          school: payload.school || '-',
          district: payload.district || '-',
          testType: payload.testType || 'pre',
          score: payload.score || 0,
          maxScore: payload.maxScore || 100,
          percentage: payload.percentage || 0,
          isPass: payload.isPass || false,
          correctCount: payload.correctCount || 0,
          totalQuestions: payload.totalQuestions || 50,
          rating: payload.rating || '⭐⭐⭐⭐⭐ 5/5 (उत्कृष्ट)',
          feedback: payload.feedback || 'प्रशिक्षण अत्यंत उपयोगी रहा।',
          submittedAt: now.toISOString(),
          submittedAtFormatted: now.toLocaleString('hi-IN', { timeZone: 'Asia/Kolkata' })
        };

        // 1. Save / Append to JSON file
        const jsonPathScratch = path.join(PUBLIC_DIR, 'teacher-submissions.json');
        let submissions = [];
        if (fs.existsSync(jsonPathScratch)) {
          try {
            submissions = JSON.parse(fs.readFileSync(jsonPathScratch, 'utf8') || '[]');
          } catch(e) { submissions = []; }
        }
        submissions.unshift(record); // newest on top
        fs.writeFileSync(jsonPathScratch, JSON.stringify(submissions, null, 2), 'utf8');

        if (fs.existsSync(BRAIN_DIR)) {
          const jsonPathBrain = path.join(BRAIN_DIR, 'teacher-submissions.json');
          fs.writeFileSync(jsonPathBrain, JSON.stringify(submissions, null, 2), 'utf8');
        }

        // 2. Save / Append to CSV file for Excel
        const csvPathScratch = path.join(PUBLIC_DIR, 'teacher-submissions.csv');
        const csvHeader = '\ufeffक्र.सं.,आईडी,दिनांक व समय,शिक्षक का नाम,eHRMS कोड,विद्यालय व ब्लॉक,जनपद,टेस्ट प्रकार,प्राप्तांक,पूर्णांक,प्रतिशत,परिणाम,रेटिंग,शिक्षक फीडबैक\n';
        
        let csvRow = `"${submissions.length}","${record.id}","${record.submittedAtFormatted}","${record.traineeName.replace(/"/g, '""')}","${record.ehrms}","${record.school.replace(/"/g, '""')}","${record.district.replace(/"/g, '""')}","${record.testType === 'pre' ? 'Pre-Test' : 'Final Post-Test'}","${record.score}","${record.maxScore}","${record.percentage}%","${record.isPass ? 'उत्तीर्ण' : 'अभ्यास आवश्यक'}","${record.rating.replace(/"/g, '""')}","${record.feedback.replace(/"/g, '""')}"\n`;

        if (!fs.existsSync(csvPathScratch)) {
          fs.writeFileSync(csvPathScratch, csvHeader + csvRow, 'utf8');
        } else {
          fs.appendFileSync(csvPathScratch, csvRow, 'utf8');
        }

        if (fs.existsSync(BRAIN_DIR)) {
          const csvPathBrain = path.join(BRAIN_DIR, 'teacher-submissions.csv');
          if (!fs.existsSync(csvPathBrain)) {
            fs.writeFileSync(csvPathBrain, csvHeader + csvRow, 'utf8');
          } else {
            fs.appendFileSync(csvPathBrain, csvRow, 'utf8');
          }
        }

        // 3. Auto-sync / link into diet-registrations.json for unified Teacher Profile
        try {
          const mobMatch = (String(record.traineeName + ' ' + record.ehrms + ' ' + (payload.mobile || '')).match(/(\d{10})/) || [])[1];
          const cleanName = String(record.traineeName || '').replace(/\s*\(\d{10}\)/, '').trim();
          const regJsonPath = path.join(PUBLIC_DIR, 'diet-registrations.json');
          let regs = [];
          if (fs.existsSync(regJsonPath)) {
            try { regs = JSON.parse(fs.readFileSync(regJsonPath, 'utf8') || '[]'); } catch(e) { regs = []; }
          }
          let existingIdx = -1;
          if (mobMatch) {
            existingIdx = regs.findIndex(r => String(r.mobile || '').replace(/[^0-9]/g, '') === mobMatch);
          } else if (cleanName && cleanName !== 'प्रतिभागी शिक्षक') {
            existingIdx = regs.findIndex(r => String(r.name || '').trim().toLowerCase() === cleanName.toLowerCase());
          }
          if (existingIdx === -1 && (mobMatch || (cleanName && cleanName !== 'प्रतिभागी शिक्षक'))) {
            regs.unshift({
              id: 'DIET-' + Date.now(),
              name: cleanName || 'प्रवक्ता',
              mobile: mobMatch || '-',
              district: record.district !== '-' ? record.district : '',
              dietName: record.school !== '-' && record.school !== 'Workshop Feedback Form' ? record.school : '',
              designation: payload.designation || '',
              subject: payload.subject || 'English & Phonics',
              email: payload.email || '',
              submittedAt: now.toISOString(),
              submittedAtFormatted: now.toLocaleString('hi-IN', { timeZone: 'Asia/Kolkata' })
            });
            fs.writeFileSync(regJsonPath, JSON.stringify(regs, null, 2), 'utf8');
            if (fs.existsSync(BRAIN_DIR)) {
              fs.writeFileSync(path.join(BRAIN_DIR, 'diet-registrations.json'), JSON.stringify(regs, null, 2), 'utf8');
            }
          }
        } catch(syncErr) {}

        console.log(`[ASSESSMENT SUBMISSION] Recorded test result for: ${record.traineeName} (${record.ehrms}) - Score: ${record.score}/${record.maxScore} (${record.percentage}%)`);

        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({
          ok: true,
          message: 'Teacher submission & feedback successfully recorded!',
          record: record,
          totalSubmissions: submissions.length,
          savedJsonPath: jsonPathScratch,
          savedCsvPath: csvPathScratch
        }));
      } catch (err) {
        console.error('Error recording teacher submission:', err);
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // ==========================================
  // API: GET ALL TEACHER SUBMISSIONS
  // ==========================================
  if (req.method === 'GET' && reqPath === '/api/get-teacher-submissions') {
    const jsonPath = path.join(PUBLIC_DIR, 'teacher-submissions.json');
    if (fs.existsSync(jsonPath)) {
      const data = fs.readFileSync(jsonPath, 'utf8');
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
      res.end(data);
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
      res.end(JSON.stringify([]));
    }
    return;
  }

  // ==========================================
  // API: DOWNLOAD TEACHER SUBMISSIONS CSV (EXCEL)
  // ==========================================
  if (req.method === 'GET' && (reqPath === '/api/download-teacher-submissions-csv' || reqPath === '/teacher-submissions.csv')) {
    const csvPath = path.join(PUBLIC_DIR, 'teacher-submissions.csv');
    if (fs.existsSync(csvPath)) {
      const stats = fs.statSync(csvPath);
      res.writeHead(200, {
        'Content-Type': 'text/csv; charset=UTF-8',
        'Content-Disposition': 'attachment; filename="SCERT_UP_Teacher_Assessment_Feedback_Records.csv"',
        'Content-Length': stats.size,
        'Cache-Control': 'no-cache'
      });
      fs.createReadStream(csvPath).pipe(res);
      return;
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
      res.end('No submission records found yet.');
      return;
    }
  }

  // ==========================================
  // API: DOWNLOAD 3-PAGE BORDERED SCHEDULE WORD DOC
  // ==========================================
  if (reqPath === '/download-schedule-doc' || reqPath === '/SCERT_UP_ELTI_3Day_Training_Schedule_Border.doc') {
    const docFile = path.join(PUBLIC_DIR, 'SCERT_UP_ELTI_3Day_Training_Schedule_Border.doc');
    if (fs.existsSync(docFile)) {
      const stats = fs.statSync(docFile);
      res.writeHead(200, {
        'Content-Type': 'application/msword',
        'Content-Disposition': 'attachment; filename="SCERT_UP_ELTI_3Day_Training_Schedule_Border.doc"',
        'Content-Length': stats.size,
        'Cache-Control': 'no-cache'
      });
      fs.createReadStream(docFile).pipe(res);
      return;
    }
  }

  // ==========================================
  // API: DOWNLOAD PRINTABLE PRE-TEST (50 MCQS) WORD DOC
  // ==========================================
  if (reqPath === '/api/download-pretest-doc' || reqPath === '/SCERT_UP_Pre_Test_50_Questions_Printable.doc') {
    const docFile = path.join(PUBLIC_DIR, 'SCERT_UP_Pre_Test_50_Questions_Printable.doc');
    if (fs.existsSync(docFile)) {
      const stats = fs.statSync(docFile);
      res.writeHead(200, {
        'Content-Type': 'application/msword',
        'Content-Disposition': 'attachment; filename="SCERT_UP_Pre_Test_50_Questions_Printable.doc"',
        'Content-Length': stats.size,
        'Cache-Control': 'no-cache'
      });
      fs.createReadStream(docFile).pipe(res);
      return;
    }
  }

  // ==========================================
  // API: DOWNLOAD PRINTABLE DIET REGISTRATION FORM WORD DOC
  // ==========================================
  if (reqPath === '/api/download-diet-registration-doc' || reqPath === '/SCERT_UP_DIET_Lecturer_Registration_Form_Printable.doc') {
    const docFile = path.join(PUBLIC_DIR, 'SCERT_UP_DIET_Lecturer_Registration_Form_Printable.doc');
    if (fs.existsSync(docFile)) {
      const stats = fs.statSync(docFile);
      res.writeHead(200, {
        'Content-Type': 'application/msword',
        'Content-Disposition': 'attachment; filename="SCERT_UP_DIET_Lecturer_Registration_Form_Printable.doc"',
        'Content-Length': stats.size,
        'Cache-Control': 'no-cache'
      });
      fs.createReadStream(docFile).pipe(res);
      return;
    }
  }

  // ==========================================
  // API: DOWNLOAD ENGLISH PRE-TEST (50 MCQS) WORD DOC
  // ==========================================
  if (reqPath === '/api/download-pretest-english-doc' || reqPath === '/SCERT_UP_Pre_Test_50_Questions_English_Printable.doc') {
    const docFile = path.join(PUBLIC_DIR, 'SCERT_UP_Pre_Test_50_Questions_English_Printable.doc');
    if (fs.existsSync(docFile)) {
      const stats = fs.statSync(docFile);
      res.writeHead(200, {
        'Content-Type': 'application/msword',
        'Content-Disposition': 'attachment; filename="SCERT_UP_Pre_Test_50_Questions_English_Printable.doc"',
        'Content-Length': stats.size,
        'Cache-Control': 'no-cache'
      });
      fs.createReadStream(docFile).pipe(res);
      return;
    }
  }

  // ==========================================
  // API: DOWNLOAD ENGLISH DIET REGISTRATION FORM WORD DOC
  // ==========================================
  if (reqPath === '/api/download-diet-registration-english-doc' || reqPath === '/SCERT_UP_DIET_Lecturer_Registration_Form_English_Printable.doc') {
    const docFile = path.join(PUBLIC_DIR, 'SCERT_UP_DIET_Lecturer_Registration_Form_English_Printable.doc');
    if (fs.existsSync(docFile)) {
      const stats = fs.statSync(docFile);
      res.writeHead(200, {
        'Content-Type': 'application/msword',
        'Content-Disposition': 'attachment; filename="SCERT_UP_DIET_Lecturer_Registration_Form_English_Printable.doc"',
        'Content-Length': stats.size,
        'Cache-Control': 'no-cache'
      });
      fs.createReadStream(docFile).pipe(res);
      return;
    }
  }

  // ==========================================
  // API: SAVE PRE-TEST 25-QUESTION ANSWER KEY
  // ==========================================
  if (req.method === 'POST' && reqPath === '/api/save-pretest-answer-key') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const answers = Array.isArray(payload.answers) ? payload.answers : [];
        const assessPath = path.join(PUBLIC_DIR, 'phonics-assessment-data.js');
        const origContent = fs.readFileSync(assessPath, 'utf8');
        const fn = new Function(origContent + '\nreturn { PRE_TEST_QUESTIONS, FINAL_TEST_QUESTIONS };');
        const { PRE_TEST_QUESTIONS } = fn();

        for (let i = 0; i < PRE_TEST_QUESTIONS.length && i < answers.length; i++) {
          const val = parseInt(answers[i], 10);
          if (!isNaN(val) && val >= 0 && val <= 3) {
            PRE_TEST_QUESTIONS[i].correct = val;
          }
        }

        const finalIdx = origContent.indexOf('const FINAL_TEST_QUESTIONS');
        const tail = finalIdx !== -1 ? origContent.slice(finalIdx) : '';
        const newAssessContent = `// ===================================================================\n// SCERT LUCKNOW (U.P.) - ENGLISH PHONICS ASSESSMENT DATA BANK\n// 25 PRE-TEST QUESTIONS (25 MARKS) & 50 FINAL POST-TEST QUESTIONS\n// ===================================================================\n\nconst PRE_TEST_QUESTIONS = ${JSON.stringify(PRE_TEST_QUESTIONS, null, 2)};\n\n${tail}`;
        fs.writeFileSync(assessPath, newAssessContent, 'utf8');

        // Also update Create_PreTest_25_Questions_GoogleForm.gs
        const gsPath = path.join(PUBLIC_DIR, 'Create_PreTest_25_Questions_GoogleForm.gs');
        const qBankForGS = PRE_TEST_QUESTIONS.map(item => ({
          q: 'Q' + item.id + '. ' + item.question,
          opts: item.options,
          ans: item.correct,
          pts: item.points || 1
        }));
        const gsContent = `// SCERT UP LUCKNOW & ELTI PRAYAGRAJ — 2026\n// DIET LECTURERS PRE-TEST (25 QUESTIONS | 25 MARKS) GOOGLE FORM CREATOR\nfunction createPreTest25QuestionsGoogleForm() {\n  var ss = SpreadsheetApp.getActiveSpreadsheet();\n  var ssFile = DriveApp.getFileById(ss.getId());\n  var parents = ssFile.getParents();\n  var myFolder = parents.hasNext() ? parents.next() : DriveApp.getRootFolder();\n  var form = FormApp.create('📝 SCERT UP DIET Pre-Test 2026 (25 Questions | 25 Marks)');\n  form.setIsQuiz(true);\n  form.setTitle('📝 State Level English Phonics Workshop 2026 — Pre-Test (25 Questions)')\n      .setDescription('Total Questions: 25 | Maximum Marks: 25 (1 Mark Each) | No Negative Marking.')\n      .setConfirmationMessage('✅ Your Pre-Test has been submitted! Click "View Score" to see how many questions you got right out of 25.');\n  form.addTextItem().setTitle('Full Name of Lecturer / Teacher').setRequired(true);\n  form.addTextItem().setTitle('Designation & DIET / School Name').setRequired(true);\n  form.addTextItem().setTitle('Posted District').setRequired(true);\n  form.addTextItem().setTitle('Active WhatsApp Mobile Number (10 Digits)').setRequired(true);\n  form.addPageBreakItem().setTitle('Section 2: 25 Pre-Test Questions (1 Mark Each)');\n  var qBank = ${JSON.stringify(qBankForGS)};\n  for (var i = 0; i < qBank.length; i++) {\n    var item = form.addMultipleChoiceItem();\n    item.setTitle(qBank[i].q).setPoints(qBank[i].pts).setRequired(true);\n    var choices = [];\n    for (var j = 0; j < qBank[i].opts.length; j++) {\n      choices.push(item.createChoice(qBank[i].opts[j], j === qBank[i].ans));\n    }\n    item.setChoices(choices);\n  }\n  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());\n  try { myFolder.addFile(DriveApp.getFileById(form.getId())); DriveApp.getRootFolder().removeFile(DriveApp.getFileById(form.getId())); } catch (e) {}\n  Logger.log('🎉 25-Question Pre-Test Google Form Created! Public Link: ' + form.getPublishedUrl());\n}\n`;
        fs.writeFileSync(gsPath, gsContent, 'utf8');

        // Recalculate any existing Pre-Test scores in teacher-submissions.json if they have userAnswers
        const subFile = path.join(PUBLIC_DIR, 'teacher-submissions.json');
        if (fs.existsSync(subFile)) {
          const subs = JSON.parse(fs.readFileSync(subFile, 'utf8') || '[]');
          let updatedSubs = false;
          subs.forEach(s => {
            if (s.type === 'pre' && Array.isArray(s.answers)) {
              let newScore = 0;
              PRE_TEST_QUESTIONS.forEach((q, idx) => {
                if (s.answers[idx] === q.correct) newScore += (q.points || 1);
              });
              s.score = newScore;
              s.maxScore = PRE_TEST_QUESTIONS.reduce((sum, q) => sum + (q.points || 1), 0);
              s.percentage = s.maxScore > 0 ? Math.round((newScore / s.maxScore) * 100) : 0;
              s.isPass = s.percentage >= 75;
              updatedSubs = true;
            }
          });
          if (updatedSubs) {
            fs.writeFileSync(subFile, JSON.stringify(subs, null, 2), 'utf8');
          }
        }

        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: true, count: PRE_TEST_QUESTIONS.length }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // ==========================================
  // API: GET DIET REGISTRATION FORM SCHEMA
  // ==========================================
  if (req.method === 'GET' && reqPath === '/api/get-diet-schema') {
    const schemaFile = path.join(PUBLIC_DIR, 'diet-form-schema.json');
    const defaultFile = path.join(PUBLIC_DIR, 'diet-default-schema.json');
    let data = null;
    if (fs.existsSync(schemaFile)) {
      data = fs.readFileSync(schemaFile, 'utf8');
    } else if (fs.existsSync(defaultFile)) {
      data = fs.readFileSync(defaultFile, 'utf8');
      fs.writeFileSync(schemaFile, data, 'utf8');
    } else {
      data = JSON.stringify({ ok: true, fields: [] });
    }
    res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
    res.end(data);
    return;
  }

  // ==========================================
  // API: SAVE DIET REGISTRATION FORM SCHEMA (EDITABLE FORM BUILDER)
  // ==========================================
  if (req.method === 'POST' && reqPath === '/api/save-diet-schema') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const schemaPathScratch = path.join(PUBLIC_DIR, 'diet-form-schema.json');
        fs.writeFileSync(schemaPathScratch, body, 'utf8');
        if (fs.existsSync(BRAIN_DIR)) {
          const schemaPathBrain = path.join(BRAIN_DIR, 'diet-form-schema.json');
          fs.writeFileSync(schemaPathBrain, body, 'utf8');
        }
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: true, message: 'DIET Form schema saved successfully!' }));
      } catch (err) {
        console.error('Error saving diet schema:', err);
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // ==========================================
  // API: SUBMIT DIET LECTURER REGISTRATION
  // ==========================================
  if (req.method === 'POST' && reqPath === '/api/submit-diet-registration') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const now = new Date();

        // Load existing registrations
        const jsonPathScratch = path.join(PUBLIC_DIR, 'diet-registrations.json');
        let registrations = [];
        if (fs.existsSync(jsonPathScratch)) {
          try {
            registrations = JSON.parse(fs.readFileSync(jsonPathScratch, 'utf8') || '[]');
          } catch(e) { registrations = []; }
        }

        const regNum = 'DIET-UP-' + String(registrations.length + 1).padStart(3, '0');
        const record = {
          id: regNum,
          name: payload.name || 'प्रवक्ता',
          mobile: payload.mobile || '-',
          email: payload.email || '-',
          district: payload.district || '-',
          dietName: payload.dietName || payload.diet || `DIET ${payload.district || ''}`,
          designation: payload.designation || payload.post || 'वरिष्ठ प्रवक्ता / प्रवक्ता',
          post: payload.post || payload.designation || 'वरिष्ठ प्रवक्ता / प्रवक्ता',
          ehrms: payload.ehrms || payload.number || '-',
          subject: payload.subject || 'अंग्रेजी (English)',
          gender: payload.gender || 'पुरुष (Male)',
          priorTraining: payload.priorTraining || 'नहीं',
          stayRequirement: payload.stayRequirement || 'अपेक्षित',
          expectations: payload.expectations || '-',
          customData: payload.customData || {},
          registeredAt: now.toISOString(),
          registeredAtFormatted: now.toLocaleString('hi-IN', { timeZone: 'Asia/Kolkata' })
        };

        registrations.unshift(record); // newest on top
        fs.writeFileSync(jsonPathScratch, JSON.stringify(registrations, null, 2), 'utf8');

        if (fs.existsSync(BRAIN_DIR)) {
          const jsonPathBrain = path.join(BRAIN_DIR, 'diet-registrations.json');
          fs.writeFileSync(jsonPathBrain, JSON.stringify(registrations, null, 2), 'utf8');
        }

        // Save / Append to CSV file for Excel
        const csvPathScratch = path.join(PUBLIC_DIR, 'diet-registrations.csv');
        const csvHeader = '\ufeff"क्र.सं.","पंजीकरण आईडी","दिनांक व समय","प्रवक्ता का नाम","पदनाम (Post)","जनपद (District)","डायट संस्थान का नाम","मोबाइल नंबर (WhatsApp)","ईमेल आईडी","मानव संपदा कोड","विशेषज्ञता विषय (Subject)","लिंग","पूर्व प्रशिक्षण","आवास व्यवस्था","सुझाव व अपेक्षाएं"\n';
        
        const csvRow = `"${registrations.length}","${record.id}","${record.registeredAtFormatted}","${(record.name || '').replace(/"/g, '""')}","${(record.designation || '').replace(/"/g, '""')}","${(record.district || '').replace(/"/g, '""')}","${(record.dietName || '').replace(/"/g, '""')}","${(record.mobile || '').replace(/"/g, '""')}","${(record.email || '').replace(/"/g, '""')}","${(record.ehrms || '').replace(/"/g, '""')}","${(record.subject || '').replace(/"/g, '""')}","${(record.gender || '').replace(/"/g, '""')}","${(record.priorTraining || '').replace(/"/g, '""')}","${(record.stayRequirement || '').replace(/"/g, '""')}","${(record.expectations || '').replace(/"/g, '""')}"\n`;

        if (!fs.existsSync(csvPathScratch)) {
          fs.writeFileSync(csvPathScratch, csvHeader + csvRow, 'utf8');
        } else {
          fs.appendFileSync(csvPathScratch, csvRow, 'utf8');
        }

        if (fs.existsSync(BRAIN_DIR)) {
          const csvPathBrain = path.join(BRAIN_DIR, 'diet-registrations.csv');
          if (!fs.existsSync(csvPathBrain)) {
            fs.writeFileSync(csvPathBrain, csvHeader + csvRow, 'utf8');
          } else {
            fs.appendFileSync(csvPathBrain, csvRow, 'utf8');
          }
        }

        console.log(`[DIET REGISTRATION] New registration: ${record.name} (${record.district}) - Mobile: ${record.mobile}, Email: ${record.email}`);

        // Immediately generate unique non-repeating 5 sounds + 1 sentence voice test profile for this teacher
        const allVoiceProfiles = ensureAllTeacherVoiceAssignments();
        const cleanMob = String(record.mobile || '').replace(/[^0-9]/g, '');
        const teacherVoiceProfile = allVoiceProfiles.find(v => v.mobile === cleanMob || v.regId === record.id) || null;
        const localIp = getLocalIp();
        const gCfg = loadJsonFile('google-cloud-config.json', {});
        const activeBase = gCfg.publicHttpsUrl || `http://${localIp}:${PORT}`;
        const voiceTestLink = `${activeBase}/teacher-voice-test.html?mobile=${cleanMob}&id=${encodeURIComponent(record.id)}`;

        const assign = (teacherVoiceProfile && teacherVoiceProfile.assignment) || {};
        const soundsList = (assign.sounds || []).map(s => `${s.ipa}(${s.word})`).join(', ');
        const sentTxt = assign.sentence ? assign.sentence.text : '';
        syncToRealGoogleForm({
          name: record.name,
          mobile: cleanMob,
          email: record.email,
          district: record.district,
          summaryText: `📋 पंजीकरण (${record.id}) | 🎯 आवंटित 5 साउंड्स: ${soundsList} | 📖 वाक्य: "${sentTxt}" | 🎙️ वॉइस रिकॉर्डिंग लिंक: ${voiceTestLink}`
        });

        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({
          ok: true,
          message: 'DIET Lecturer registration & Unique Voice Test Link successfully created!',
          registrationId: record.id,
          record: record,
          voiceProfile: teacherVoiceProfile,
          voiceTestLink: voiceTestLink,
          totalRegistrations: registrations.length
        }));
      } catch (err) {
        console.error('Error submitting diet registration:', err);
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // ==========================================
  // API: GET SERVER IP & PORT INFO FOR MOBILE LINKS
  // ==========================================
  if (req.method === 'GET' && reqPath === '/api/server-info') {
    const ip = getLocalIp();
    const gConfig = loadJsonFile('google-cloud-config.json', {
      publicHttpsUrl: '',
      googleFormUrl: '',
      googleWebAppUrl: '',
      googleSheetUrl: '',
      adminEmail: 'phonics.scert2026@gmail.com'
    });
    const activeBase = gConfig.publicHttpsUrl || `http://${ip}:${PORT}`;
    res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
    res.end(JSON.stringify({
      ok: true,
      localIp: ip,
      port: PORT,
      baseUrl: activeBase,
      localWifiUrl: `http://${ip}:${PORT}`,
      googleConfig: gConfig
    }));
    return;
  }

  // ==========================================
  // API: SAVE GOOGLE FORM & WEB APP CLOUD LINKS
  // ==========================================
  if (req.method === 'POST' && reqPath === '/api/save-google-config') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const current = loadJsonFile('google-cloud-config.json', {
          publicHttpsUrl: '',
          googleFormUrl: '',
          googleWebAppUrl: '',
          googleSheetUrl: '',
          adminEmail: 'phonics.scert2026@gmail.com'
        });
        const updated = {
          publicHttpsUrl: payload.publicHttpsUrl !== undefined ? String(payload.publicHttpsUrl).trim() : current.publicHttpsUrl,
          googleFormUrl: payload.googleFormUrl !== undefined ? String(payload.googleFormUrl).trim() : current.googleFormUrl,
          googleWebAppUrl: payload.googleWebAppUrl !== undefined ? String(payload.googleWebAppUrl).trim() : current.googleWebAppUrl,
          googleSheetUrl: payload.googleSheetUrl !== undefined ? String(payload.googleSheetUrl).trim() : current.googleSheetUrl,
          adminEmail: payload.adminEmail || current.adminEmail || 'phonics.scert2026@gmail.com',
          updatedAt: new Date().toISOString()
        };
        saveJsonFile('google-cloud-config.json', updated);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: true, googleConfig: updated }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // ==========================================
  
  // ==========================================
  // API: DELETE SINGLE FORM RESPONSE OR TEST SUBMISSION
  // ==========================================
  if (req.method === 'POST' && reqPath === '/api/delete-form-response') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const targetType = payload.type || 'registration'; // 'registration' | 'submission'
        const cleanMob = String(payload.mobile || '').replace(/[^0-9]/g, '');
        const regId = String(payload.regId || '').trim();
        const subId = String(payload.id || '').trim();
        const subIndex = typeof payload.index === 'number' ? payload.index : -1;

        if (targetType === 'registration' || targetType === 'voice') {
          let regs = loadJsonFile('diet-registrations.json', []);
          regs = regs.filter(r => {
            const rMob = String(r.mobile || '').replace(/[^0-9]/g, '');
            if (cleanMob && rMob === cleanMob) return false;
            if (regId && String(r.id || '').trim() === regId) return false;
            return true;
          });
          saveJsonFile('diet-registrations.json', regs);

          let vProfiles = loadJsonFile('teacher-voice-profiles.json', []);
          vProfiles = vProfiles.filter(p => {
            const pMob = String(p.mobile || '').replace(/[^0-9]/g, '');
            if (cleanMob && pMob === cleanMob) return false;
            if (regId && String(p.regId || '').trim() === regId) return false;
            return true;
          });
          saveJsonFile('teacher-voice-profiles.json', vProfiles);
        } else if (targetType === 'submission') {
          let subs = loadJsonFile('teacher-submissions.json', []);
          if (subId) {
            subs = subs.filter(s => String(s.id || '') !== subId);
          } else if (subIndex >= 0 && subIndex < subs.length) {
            subs.splice(subIndex, 1);
          }
          saveJsonFile('teacher-submissions.json', subs);
        }

        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: true, message: 'Response deleted successfully' }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // ==========================================
  // API: CLEAR ALL FORM RESPONSES (RESET FOR NEW PARTICIPANTS)
  // ==========================================
  if (req.method === 'POST' && reqPath === '/api/clear-all-form-responses') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const target = payload.target || 'all'; // 'all' | 'registrations' | 'submissions'

        const dietCsvHeader = '\ufeff"क्र.सं.","पंजीकरण आईडी","दिनांक व समय","प्रवक्ता का नाम","मोबाइल नंबर (WhatsApp)","ईमेल आईडी","गृह जनपद / डायट","पदनाम","मानव संपदा कोड","पूर्व प्रशिक्षण","आवास व्यवस्था","सुझाव व अपेक्षाएं"\n';
        const subCsvHeader = '\ufeff"क्र.सं.","दिनांक व समय","प्रशिक्षु शिक्षक का नाम","मानव संपदा (eHRMS) कोड","विद्यालय व विकास खंड","जनपद","टेस्ट प्रकार","प्राप्तांक","पूर्णांक","प्रतिशत (%)","परिणाम (75% बेंचमार्क)","रेटिंग (5 में से)","प्रशिक्षण फीडबैक एवं अनुभव"\n';

        if (target === 'all' || target === 'registrations') {
          saveJsonFile('diet-registrations.json', []);
          saveJsonFile('teacher-voice-profiles.json', []);
          try { fs.writeFileSync(path.join(PUBLIC_DIR, 'diet-registrations.csv'), dietCsvHeader, 'utf8'); } catch (e) {}
          try { if (fs.existsSync(BRAIN_DIR)) fs.writeFileSync(path.join(BRAIN_DIR, 'diet-registrations.csv'), dietCsvHeader, 'utf8'); } catch (e) {}
        }

        if (target === 'all' || target === 'submissions') {
          saveJsonFile('teacher-submissions.json', []);
          try { fs.writeFileSync(path.join(PUBLIC_DIR, 'teacher-submissions.csv'), subCsvHeader, 'utf8'); } catch (e) {}
          try { if (fs.existsSync(BRAIN_DIR)) fs.writeFileSync(path.join(BRAIN_DIR, 'teacher-submissions.csv'), subCsvHeader, 'utf8'); } catch (e) {}
        }

        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: true, message: 'All selected form responses cleared!' }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // API: GET ALL TEACHER VOICE PROFILES & SUBMISSIONS
  // ==========================================
  if (req.method === 'GET' && reqPath === '/api/voice-test/list') {
    const profiles = ensureAllTeacherVoiceAssignments();
    const ip = getLocalIp();
    const gConfig = loadJsonFile('google-cloud-config.json', {});
    const activeBase = gConfig.publicHttpsUrl || `http://${ip}:${PORT}`;
    res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
    res.end(JSON.stringify({
      ok: true,
      localIp: ip,
      port: PORT,
      baseUrl: activeBase,
      localWifiUrl: `http://${ip}:${PORT}`,
      profiles: profiles
    }));
    return;
  }

  // ==========================================
  // API: GET SINGLE TEACHER VOICE PROFILE BY MOBILE OR ID
  // ==========================================
  if (req.method === 'GET' && reqPath === '/api/voice-test/profile') {
    const parsedUrl = url.parse(req.url, true);
    const qMob = String(parsedUrl.query.mobile || '').replace(/[^0-9]/g, '');
    const qId = String(parsedUrl.query.id || '').trim();
    const qName = String(parsedUrl.query.name || '').trim();
    const qDistrict = String(parsedUrl.query.district || '').trim();

    let profiles = ensureAllTeacherVoiceAssignments();
    let profile = profiles.find(p => (qMob && p.mobile === qMob) || (qId && p.regId.toLowerCase() === qId.toLowerCase()));

    // Generate preview profile in memory so opening the form does NOT create fake responses before actual submission!
    if (!profile && qMob && qMob.length === 10) {
      const existingAssignments = profiles.map(v => v.assignment).filter(Boolean);
      const newRegId = qId || ('DIET-UP-' + String(profiles.length + 1).padStart(3, '0'));
      const assignment = SCERTVoiceEngine.generateUniqueTeacherAssignment(qMob, newRegId, existingAssignments);
      profile = {
        regId: newRegId,
        name: qName || '',
        mobile: qMob,
        email: '-',
        district: qDistrict || 'Lucknow (लखनऊ)',
        designation: 'प्रवक्ता / शिक्षक',
        ehrms: '-',
        assignment: assignment,
        status: 'preview',
        recordings: { sounds: {}, sentence: null },
        submittedAt: null,
        submittedAtFormatted: null,
        feedback: null
      };
      if (parsedUrl.query.create === '1') {
        profile.status = 'pending';
        profiles.unshift(profile);
        saveJsonFile('teacher-voice-profiles.json', profiles);
      }
    }

    const ip = getLocalIp();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
    res.end(JSON.stringify({
      ok: !!profile,
      localIp: ip,
      port: PORT,
      baseUrl: `http://${ip}:${PORT}`,
      profile: profile || null,
      message: profile ? 'Profile loaded' : 'कृपया पंजीकृत 10 अंकों का मोबाइल नंबर दर्ज करें'
    }));
    return;
  }

  // ==========================================
  // API: ASSIGN NEW UNIQUE SOUNDS OR CUSTOM SENTENCE TO TEACHER(S)
  // ==========================================
  if (req.method === 'POST' && reqPath === '/api/voice-test/assign') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const cleanMob = String(payload.mobile || '').replace(/[^0-9]/g, '');
        let profiles = ensureAllTeacherVoiceAssignments();
        const target = profiles.find(p => p.mobile === cleanMob || p.regId === payload.regId);

        if (!target) {
          res.writeHead(404, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, error: 'Teacher profile not found' }));
          return;
        }

        if (payload.reshuffleSounds) {
          const otherAssignments = profiles.filter(p => p.mobile !== target.mobile).map(p => p.assignment).filter(Boolean);
          const newAssign = SCERTVoiceEngine.generateUniqueTeacherAssignment(target.mobile, target.regId, otherAssignments, 'RESHUFFLE-' + Date.now());
          // Keep custom sentence if not reshuffling sentence
          if (payload.keepSentence && target.assignment && target.assignment.sentence) {
            newAssign.sentence = target.assignment.sentence;
          }
          target.assignment = newAssign;
        }

        if (payload.customSentence && String(payload.customSentence).trim()) {
          if (!target.assignment) {
            target.assignment = SCERTVoiceEngine.generateUniqueTeacherAssignment(target.mobile, target.regId, []);
          }
          target.assignment.sentence = {
            id: 'CUSTOM-' + Date.now(),
            text: String(payload.customSentence).trim(),
            focus: payload.customFocus || 'Custom Trainer Sentence',
            hindi: payload.customHindi || 'प्रशिक्षक द्वारा पढ़ने के लिए दिया गया विशेष वाक्य'
          };
        }

        if (Array.isArray(payload.customSoundIndices) && payload.customSoundIndices.length > 0) {
          const customSounds = payload.customSoundIndices
            .map(i => SCERTVoiceEngine.VOICE_TEST_44_SOUNDS[Number(i)])
            .filter(Boolean);
          if (customSounds.length > 0) {
            target.assignment.sounds = customSounds;
            target.assignment.signature = customSounds.map(s => s.ipa).join('|');
          }
        }

        saveJsonFile('teacher-voice-profiles.json', profiles);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: true, profile: target }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // ==========================================
  // API: SUBMIT TEACHER RECORDED VOICE SOUNDS & SENTENCE
  // ==========================================
  if (req.method === 'POST' && reqPath === '/api/voice-test/submit') {
    let chunks = [];
    req.on('data', chunk => chunks.push(chunk));
    req.on('end', () => {
      try {
        const body = Buffer.concat(chunks).toString('utf8');
        const payload = JSON.parse(body || '{}');
        const cleanMob = String(payload.mobile || '').replace(/[^0-9]/g, '');
        let profiles = ensureAllTeacherVoiceAssignments();
        let target = profiles.find(p => (cleanMob && p.mobile === cleanMob) || (payload.regId && p.regId === payload.regId));

        if (!target && cleanMob) {
          const existingAssignments = profiles.map(v => v.assignment).filter(Boolean);
          const newRegId = payload.regId || ('DIET-UP-' + String(profiles.length + 1).padStart(3, '0'));
          target = {
            regId: newRegId,
            name: payload.name || 'प्रवक्ता',
            mobile: cleanMob,
            email: payload.email || '-',
            district: payload.district || '-',
            designation: payload.designation || 'प्रवक्ता',
            ehrms: '-',
            assignment: SCERTVoiceEngine.generateUniqueTeacherAssignment(cleanMob, newRegId, existingAssignments),
            status: 'submitted',
            recordings: { sounds: {}, sentence: null },
            feedback: null
          };
          profiles.unshift(target);
        }

        if (!target) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, error: 'Missing mobile or registration ID' }));
          return;
        }

        if (payload.name) target.name = payload.name;
        if (payload.district) target.district = payload.district;

        if (!target.recordings) target.recordings = { sounds: {}, sentence: null };
        if (payload.sounds && typeof payload.sounds === 'object') {
          target.recordings.sounds = Object.assign({}, target.recordings.sounds || {}, payload.sounds);
        }
        if (payload.sentence) {
          target.recordings.sentence = payload.sentence;
        }

        const now = new Date();
        target.status = 'submitted';
        target.submittedAt = now.toISOString();
        target.submittedAtFormatted = now.toLocaleString('hi-IN', { timeZone: 'Asia/Kolkata' });

        saveJsonFile('teacher-voice-profiles.json', profiles);
        console.log(`[VOICE TEST] Saved recorded audio for ${target.name} (${target.mobile}) at ${target.submittedAtFormatted}`);

        const assign = target.assignment || {};
        const recS = Object.keys((target.recordings && target.recordings.sounds) || {}).length;
        const recSent = (target.recordings && target.recordings.sentence) ? 1 : 0;
        const soundsList = (assign.sounds || []).map(s => `${s.ipa}(${s.word})`).join(', ');
        const sentTxt = assign.sentence ? assign.sentence.text : '';
        syncToRealGoogleForm({
          name: `${target.name} (वॉइस सबमिटेड)`,
          mobile: target.mobile,
          email: target.email,
          district: target.district,
          summaryText: `🎙️ वॉइस रिकॉर्डिंग प्राप्त (${recS}/5 साउंड्स + ${recSent}/1 वाक्य) | 🎯 साउंड्स: ${soundsList} | 📖 वाक्य: "${sentTxt}" | समय: ${target.submittedAtFormatted}`
        });

        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({
          ok: true,
          message: 'आपकी ध्वनि एवं वाक्य रिकॉर्डिंग सफलतापूर्वक सर्वर पर सुरक्षित हो गई है!',
          profile: target
        }));
      } catch (err) {
        console.error('Error saving voice test recording:', err);
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // ==========================================
  // API: SAVE TRAINER AUDIO FEEDBACK & EVALUATION
  // ==========================================
  if (req.method === 'POST' && reqPath === '/api/voice-test/feedback') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const cleanMob = String(payload.mobile || '').replace(/[^0-9]/g, '');
        let profiles = ensureAllTeacherVoiceAssignments();
        const target = profiles.find(p => (cleanMob && p.mobile === cleanMob) || (payload.regId && p.regId === payload.regId));

        if (!target) {
          res.writeHead(404, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, error: 'Profile not found' }));
          return;
        }

        const now = new Date();
        target.status = 'reviewed';
        target.feedback = {
          overallStatus: payload.overallStatus || 'approved', // 'approved' | 'needs_practice'
          score: Number(payload.score || 90),
          soundReviews: payload.soundReviews || {},
          sentenceReview: payload.sentenceReview || 'स्पष्ट वाक्य पठन',
          trainerComment: payload.trainerComment || 'आपका उच्चारण स्पष्ट एवं सराहनीय है।',
          reviewedAt: now.toISOString(),
          reviewedAtFormatted: now.toLocaleString('hi-IN', { timeZone: 'Asia/Kolkata' })
        };

        saveJsonFile('teacher-voice-profiles.json', profiles);
        console.log(`[VOICE FEEDBACK] Trainer reviewed ${target.name} (${target.mobile}) -> ${target.feedback.overallStatus}`);

        syncToRealGoogleForm({
          name: `${target.name} (मूल्यांकित - ${target.feedback.score}%)`,
          mobile: target.mobile,
          email: target.email,
          district: target.district,
          summaryText: `🏆 प्रशिक्षक मूल्यांकन: ${target.feedback.score}% (${target.feedback.overallStatus === 'approved' ? '✅ सही उच्चारण' : '⚠️ अभ्यास आवश्यक'}) | टिप्पणी: "${target.feedback.trainerComment}"`
        });

        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: true, profile: target }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // ==========================================
  // API: GET ALL DIET REGISTRATIONS
  // ==========================================
  if (req.method === 'GET' && reqPath === '/api/get-diet-registrations') {
    const jsonPath = path.join(PUBLIC_DIR, 'diet-registrations.json');
    if (fs.existsSync(jsonPath)) {
      const data = fs.readFileSync(jsonPath, 'utf8');
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
      res.end(data);
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
      res.end(JSON.stringify([]));
    }
    return;
  }

  // ==========================================
  // API: DOWNLOAD DIET REGISTRATIONS CSV (EXCEL)
  // ==========================================
  if (req.method === 'GET' && (reqPath === '/api/download-diet-registrations-csv' || reqPath === '/diet-registrations.csv')) {
    const csvPath = path.join(PUBLIC_DIR, 'diet-registrations.csv');
    if (fs.existsSync(csvPath)) {
      const stats = fs.statSync(csvPath);
      res.writeHead(200, {
        'Content-Type': 'text/csv; charset=UTF-8',
        'Content-Disposition': 'attachment; filename="SCERT_UP_DIET_Lecturers_Registration_2026.csv"',
        'Content-Length': stats.size,
        'Cache-Control': 'no-cache'
      });
      fs.createReadStream(csvPath).pipe(res);
      return;
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
      res.end('No DIET registrations found yet.');
      return;
    }
  }

  // === API: SAVE & RESET ELTI HANDBOOK START ===
  if (req.method === 'POST' && reqPath === '/api/save-elti-handbook') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        if (!payload.html || payload.html.length < 1000) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, error: 'Invalid HTML payload' }));
          return;
        }
        const targetHtml = path.join(PUBLIC_DIR, 'Handbook_on_Phonetics_Nov_2026_Reshu_Mam_Formatted.html');
        const targetDoc = path.join(PUBLIC_DIR, 'Handbook_on_Phonetics_Nov_2026_Reshu_Mam_Formatted.doc');
        const targetCleanDoc = path.join(PUBLIC_DIR, 'ELTI_Handbook_Phonetics_Spoken_English_2026.doc');
        fs.writeFileSync(targetHtml, payload.html, 'utf8');
        let cleanWordHtml = payload.html;
        const edStart = cleanWordHtml.indexOf('<!-- === ELTI LIVE EDITOR ENGINE START === -->');
        if (edStart !== -1) {
          cleanWordHtml = cleanWordHtml.substring(0, edStart) + '\n</body>\n</html>';
        }
        fs.writeFileSync(targetDoc, cleanWordHtml, 'utf8');
        fs.writeFileSync(targetCleanDoc, cleanWordHtml, 'utf8');
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: true, savedAt: new Date().toISOString() }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  if (req.method === 'POST' && reqPath === '/api/reset-elti-handbook') {
    try {
      const backupHtml = path.join(PUBLIC_DIR, 'Handbook_on_Phonetics_Nov_2026_Reshu_Mam_Backup.html');
      const targetHtml = path.join(PUBLIC_DIR, 'Handbook_on_Phonetics_Nov_2026_Reshu_Mam_Formatted.html');
      const targetDoc = path.join(PUBLIC_DIR, 'Handbook_on_Phonetics_Nov_2026_Reshu_Mam_Formatted.doc');
      if (fs.existsSync(backupHtml)) {
        fs.copyFileSync(backupHtml, targetHtml);
        fs.copyFileSync(backupHtml, targetDoc);
      }
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
      res.end(JSON.stringify({ ok: true }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
      res.end(JSON.stringify({ ok: false, error: err.message }));
    }
    return;
  }
// === API: SAVE & RESET ELTI HANDBOOK END ===
  // STATIC FILE SERVING
  // ==========================================
  let staticPath = reqPath;
  if (staticPath === '/' || staticPath === '') {
    staticPath = '/index.html';
  }
  if (staticPath === '/elti-word' || staticPath === '/elti-word.doc') {
    staticPath = '/ELTI_Handbook_Phonetics_Spoken_English_2026.doc';
  }
  if (staticPath === '/elti-handbook' || staticPath === '/elti-handbook.html' || staticPath === '/handbook') {
    staticPath = '/Handbook_on_Phonetics_Nov_2026_Reshu_Mam_Formatted.html';
  }
  if (staticPath === '/all-forms' || staticPath === '/forms') {
    staticPath = '/all-forms.html';
  }
  if (staticPath === '/edit-form' || staticPath === '/edit' || staticPath === '/google-form') {
    res.writeHead(302, { Location: '/google-form-live.html?tab=direct_gf' });
    return res.end();
  }

  const safeSuffix = path.normalize(staticPath).replace(/^(\.\.[\/\\])+/, '');
  const filePath = path.join(PUBLIC_DIR, safeSuffix);

  fs.stat(filePath, (err, stats) => {
    if (res.headersSent || res.writableEnded) return;
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = ext === '.doc' ? 'application/msword' : (MIME_TYPES[ext] || 'application/octet-stream');
    const headers = {
      'Content-Type': contentType,
      'Content-Length': stats.size,
      'Cache-Control': 'no-cache'
    };
    if (ext === '.doc') {
      headers['Content-Disposition'] = 'attachment; filename="ELTI_Handbook_Phonetics_Spoken_English_2026.doc"';
    }
    if (res.headersSent || res.writableEnded) return;
    res.writeHead(200, headers);

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

function getLocalIp() {
  try {
    const os = require('os');
    const nets = os.networkInterfaces();
    for (const name of Object.keys(nets)) {
      for (const net of nets[name]) {
        if (net.family === 'IPv4' && !net.internal && !net.address.startsWith('169.')) {
          return net.address;
        }
      }
    }
  } catch(e) {}
  return '127.0.0.1';
}

function startAutoPublicHttpsTunnel(port) {
  try {
    const { spawn } = require('child_process');
    const cfExe = path.join(PUBLIC_DIR, 'cloudflared.exe');
    const useCloudflare = fs.existsSync(cfExe);
    const tunnel = useCloudflare
      ? spawn(cfExe, ['tunnel', '--url', `http://127.0.0.1:${port}`, '--no-autoupdate'], { windowsHide: true })
      : spawn('ssh', [
          '-o', 'StrictHostKeyChecking=no',
          '-o', 'ServerAliveInterval=20',
          '-R', `80:127.0.0.1:${port}`,
          'nokey@localhost.run'
        ], { windowsHide: true });

    const onChunk = (data) => {
      const str = data.toString();
      const match = str.match(/https:\/\/[a-z0-9.-]+\.(trycloudflare\.com|lhr\.life)/i);
      if (match && match[0]) {
        const httpsUrl = match[0];
        const cfg = {
          publicHttpsUrl: httpsUrl,
          googleFormUrl: `${httpsUrl}/google-form-live.html`,
          googleWebAppUrl: `${httpsUrl}/teacher-voice-test.html`,
          sounds44Url: `${httpsUrl}/44-sounds-test`,
          districtRegisterUrl: `${httpsUrl}/district-register`,
          eltiHandbookUrl: `${httpsUrl}/elti-handbook`,
          googleSheetUrl: `${httpsUrl}/google-form-live.html?tab=responses`,
          adminEmail: 'phonics.scert2026@gmail.com',
          updatedAt: new Date().toISOString()
        };
        saveJsonFile('google-cloud-config.json', cfg);
        console.log(` 🌐 Public Dashboard (All Mobiles/PC): ${httpsUrl}`);
        console.log(` 🔊 44-Sounds Test Link (4G/5G):       ${cfg.sounds44Url}`);
      }
    };
    tunnel.stdout.on('data', onChunk);
    tunnel.stderr.on('data', onChunk);
    tunnel.on('close', () => {
      setTimeout(() => startAutoPublicHttpsTunnel(port), 3000);
    });
    tunnel.on('error', () => {});
  } catch (e) {}
}

server.listen(PORT, '0.0.0.0', () => {
  const localIp = getLocalIp();
  console.log(`===================================================================`);
  console.log(` 🏛️  SCERT UP LUCKNOW & ELTI PRAYAGRAJ - PHONICS LAB SERVER 2026   `);
  console.log(`===================================================================`);
  console.log(` 🌐 Local PC:     http://localhost:${PORT}`);
  console.log(` 📱 Mobile Wi-Fi: http://${localIp}:${PORT}`);
  console.log(` 📝 Google Form:  http://localhost:${PORT}/google-form-live.html`);
  console.log(` 🎧 Trainer Hub:  http://localhost:${PORT}/teacher-voice-test.html?mode=admin`);
  console.log(` ☁️  Google Sync:  phonics.scert2026@gmail.com`);
  console.log(` 📂 Directory:    ${PUBLIC_DIR}`);
  console.log(`===================================================================`);
  runGoogleSheetSync();
  setInterval(runGoogleSheetSync, 60 * 1000);
  startAutoPublicHttpsTunnel(PORT);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`Port ${PORT} is already running.`);
    process.exit(0);
  } else {
    console.error('Server error:', err);
  }
});
