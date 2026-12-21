const fs = require('fs');
const path = require('path');

const BRAIN_DIR = 'C:\\Users\\LB Maurya\\.gemini\\antigravity\\brain\\77a650e2-1d0a-4453-a061-0d524661ebcb';
const LESSONS_FILE = 'reading-corner-lessons.json';
const ADMIN_PINS = ['SCERT2026', 'LBSIR2026'];

const DEFAULT_LESSONS = [
  {
    id: 'lesson_1',
    lessonNo: 1,
    title: 'Lesson 1: Good Morning & Classroom Greetings',
    level: 'Beginner',
    focusSounds: '/æ/, /iː/, /θ/, /w/',
    text: 'Good morning, teachers and students. Welcome to our English Reading Corner. Please open your book and read each word clearly. When we practice every day, our pronunciation becomes smooth and confident.',
    hindiMeaning: 'सुप्रभात, शिक्षकों और विद्यार्थियों। हमारे इंग्लिश रीडिंग कॉर्नर में आपका स्वागत है। कृपया अपनी पुस्तक खोलें और प्रत्येक शब्द को स्पष्ट रूप से पढ़ें। जब हम प्रतिदिन अभ्यास करते हैं, तो हमारा उच्चारण सहज और आत्मविश्वासपूर्ण हो जाता है।',
    createdAt: '2026-11-27T00:00:00.000Z'
  },
  {
    id: 'lesson_2',
    lessonNo: 2,
    title: 'Lesson 2: Short Vowel Story — The Cat on the Mat',
    level: 'Phonics Basic',
    focusSounds: '/æ/, /e/, /ɪ/, /ɒ/, /ʌ/',
    text: 'A fat cat sat on a red mat. A big dog ran past the hut. The sun was hot, so the cat took a nap in the shade. Ten red pens lay on the desk near the bag.',
    hindiMeaning: 'एक मोटी बिल्ली लाल चटाई पर बैठी थी। एक बड़ा कुत्ता झोपड़ी के पास से दौड़ा। सूरज तेज़ था, इसलिए बिल्ली ने छाया में झपकी ली। बैग के पास मेज़ पर दस लाल कलम रखे थे।',
    createdAt: '2026-11-27T00:00:00.000Z'
  },
  {
    id: 'lesson_3',
    lessonNo: 3,
    title: 'Lesson 3: Teaching with Care and Joy',
    level: 'Intermediate',
    focusSounds: '/tʃ/, /ʃ/, /ð/, /ŋ/',
    text: 'A good teacher brings light into every classroom. Children learn best when they feel happy, safe, and heard. Let us speak English with warmth, clear rhythm, and natural intonation every single day.',
    hindiMeaning: 'एक अच्छा शिक्षक हर कक्षा में प्रकाश लाता है। बच्चे तब सबसे अच्छा सीखते हैं जब वे खुश, सुरक्षित और सुने जाने का अनुभव करते हैं। आइए हम हर दिन आत्मीयता, स्पष्ट लय और स्वाभाविक स्वर-लहर के साथ अंग्रेज़ी बोलें।',
    createdAt: '2026-11-27T00:00:00.000Z'
  }
];

function ensureLessons(publicDir) {
  const p = path.join(publicDir, LESSONS_FILE);
  if (fs.existsSync(p)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (Array.isArray(parsed) && parsed.length) return parsed;
    } catch (e) {}
  }
  saveLessons(publicDir, DEFAULT_LESSONS);
  return DEFAULT_LESSONS;
}

function saveLessons(publicDir, lessons) {
  const str = JSON.stringify(lessons, null, 2);
  fs.writeFileSync(path.join(publicDir, LESSONS_FILE), str, 'utf8');
  if (fs.existsSync(BRAIN_DIR)) {
    try { fs.writeFileSync(path.join(BRAIN_DIR, LESSONS_FILE), str, 'utf8'); } catch (e) {}
  }
}

function sendJson(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=UTF-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}

function readBody(req, cb) {
  let b = '';
  req.on('data', c => { b += c; if (b.length > 2e6) req.destroy(); });
  req.on('end', () => { try { cb(null, JSON.parse(b || '{}')); } catch (e) { cb(e); } });
}

function handle(req, res, reqPath, q, publicDir) {
  if (req.method === 'GET' && reqPath === '/reading-corner') {
    const lessons = ensureLessons(publicDir);
    res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8', 'Cache-Control': 'no-store' });
    res.end(buildReadingCornerHtml(lessons));
    return true;
  }

  if (req.method === 'GET' && reqPath === '/api/reading-corner/lessons') {
    sendJson(res, 200, { ok: true, lessons: ensureLessons(publicDir) });
    return true;
  }

  if (req.method === 'POST' && reqPath === '/api/reading-corner/add-lesson') {
    readBody(req, (err, payload) => {
      if (err) return sendJson(res, 400, { ok: false, error: 'Invalid JSON' });
      const pin = String(payload.pin || '').trim().toUpperCase();
      if (!ADMIN_PINS.includes(pin)) {
        return sendJson(res, 401, { ok: false, error: '❌ गलत Admin PIN (SCERT2026 डालें)।' });
      }
      const title = String(payload.title || '').trim();
      const text = String(payload.text || '').trim();
      if (!title || !text) return sendJson(res, 400, { ok: false, error: 'Lesson Title और English Text दोनों लिखें।' });

      const lessons = ensureLessons(publicDir);
      const nextNo = lessons.length ? Math.max(...lessons.map(l => Number(l.lessonNo) || 0)) + 1 : 1;
      const item = {
        id: 'lesson_' + Date.now(),
        lessonNo: Number(payload.lessonNo) || nextNo,
        title,
        level: String(payload.level || 'Practice').trim(),
        focusSounds: String(payload.focusSounds || '').trim(),
        text,
        hindiMeaning: String(payload.hindiMeaning || '').trim(),
        createdAt: new Date().toISOString()
      };
      lessons.push(item);
      lessons.sort((a, b) => (a.lessonNo || 0) - (b.lessonNo || 0));
      saveLessons(publicDir, lessons);
      sendJson(res, 200, { ok: true, lesson: item, lessons });
    });
    return true;
  }

  if (req.method === 'POST' && reqPath === '/api/reading-corner/delete-lesson') {
    readBody(req, (err, payload) => {
      if (err) return sendJson(res, 400, { ok: false, error: 'Invalid JSON' });
      const pin = String(payload.pin || '').trim().toUpperCase();
      if (!ADMIN_PINS.includes(pin)) {
        return sendJson(res, 401, { ok: false, error: '❌ गलत Admin PIN।' });
      }
      const id = String(payload.id || '');
      let lessons = ensureLessons(publicDir).filter(l => l.id !== id);
      saveLessons(publicDir, lessons);
      sendJson(res, 200, { ok: true, lessons });
    });
    return true;
  }

  return false;
}

function buildReadingCornerHtml(initialLessons) {
  const safeJson = JSON.stringify(initialLessons).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>🐣 Kids Reading Corner — SCERT UP Lucknow</title>
  <style>
    * { box-sizing: border-box; }
    :root {
      --bg-grad: linear-gradient(135deg, #e0f2fe 0%, #fef9c3 45%, #fce7f3 100%);
      --card-bg: #ffffff;
      --passage-bg: #fffdf2;
      --passage-text: #1e293b;
      --border-col: #93c5fd;
      --muted: #475569;
    }
    body.dark-theme {
      --bg-grad: linear-gradient(135deg, #060d20 0%, #0f172a 50%, #1e1b4b 100%);
      --card-bg: rgba(15, 23, 42, 0.94);
      --passage-bg: #020617;
      --passage-text: #f8fafc;
      --border-col: #334155;
      --muted: #94a3b8;
    }
    @keyframes floatToy {
      0%, 100% { transform: translateY(0px) rotate(-3deg); }
      50%      { transform: translateY(-7px) rotate(4deg); }
    }
    @keyframes popStar {
      0%   { transform: translateY(0) scale(0.6); opacity: 1; }
      100% { transform: translateY(-90px) scale(1.4); opacity: 0; }
    }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: 'Comic Sans MS', 'Segoe UI', Arial, 'Noto Sans Devanagari', sans-serif;
      background: var(--bg-grad);
      color: var(--passage-text);
      transition: background 0.3s ease, color 0.3s ease;
    }
    .topbar {
      position: sticky; top: 0; z-index: 50;
      background: linear-gradient(90deg, #0284c7, #6366f1, #db2777);
      border-bottom: 4px solid #fde047;
      padding: 10px 20px;
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;
      box-shadow: 0 6px 20px rgba(37, 99, 235, 0.28);
    }
    .brand { display: flex; align-items: center; gap: 10px; font-weight: 900; font-size: 1.15rem; color: #fef08a; }
    .brand-emoji { font-size: 1.7rem; animation: floatToy 2.6s ease-in-out infinite; display: inline-block; }
    .brand-sub { font-size: 0.74rem; color: #ffffff; font-weight: 700; display: block; }
    .top-actions { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
    .pill-btn {
      padding: 7px 14px; border-radius: 999px; border: 2px solid rgba(255,255,255,0.65);
      background: rgba(15, 23, 42, 0.45); color: #fff; font-weight: 800; font-size: 0.82rem;
      cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 6px;
      transition: transform 0.15s ease;
    }
    .pill-btn:hover { transform: translateY(-2px) scale(1.03); }
    .pill-btn.add { background: #16a34a; border-color: #bbf7d0; }
    .pill-btn.sw { background: #0f766e; border-color: #99f6e4; }
    .pill-btn.theme { background: #f59e0b; color: #1e1b4b; border-color: #fef08a; }

    /* Kids Hero Banner */
    .hero-banner { max-width: 1240px; margin: 16px auto 0; padding: 0 16px; }
    .hero-inner {
      background: linear-gradient(120deg, #0ea5e9 0%, #8b5cf6 52%, #ec4899 100%);
      border: 4px solid #fde047;
      border-radius: 24px; padding: 16px 24px;
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px;
      color: #fff; box-shadow: 0 12px 28px rgba(99, 102, 241, 0.28);
    }
    .hero-title { margin: 0; font-size: 1.4rem; font-weight: 900; color: #fef08a; text-shadow: 0 2px 6px rgba(0,0,0,0.2); }
    .hero-desc { margin: 4px 0 0; font-size: 0.92rem; color: #ffffff; font-weight: 700; }
    .hero-stats { display: flex; gap: 10px; flex-wrap: wrap; }
    .stat-chip {
      background: rgba(255, 255, 255, 0.22); border: 2px solid #fef08a;
      border-radius: 18px; padding: 8px 16px; text-align: center; min-width: 112px;
      backdrop-filter: blur(6px);
    }
    .stat-num { font-size: 1.35rem; font-weight: 900; color: #fef08a; }
    .stat-lbl { font-size: 0.74rem; color: #ffffff; font-weight: 800; }

    .layout {
      max-width: 1240px; margin: 18px auto 40px; padding: 0 16px;
      display: grid; grid-template-columns: 340px 1fr; gap: 20px; align-items: start;
    }
    @media (max-width: 920px) { .layout { grid-template-columns: 1fr; } }

    .sidebar {
      background: var(--card-bg); border: 3px solid #60a5fa;
      border-radius: 22px; padding: 14px;
      position: sticky; top: 72px; max-height: calc(100vh - 92px);
      display: flex; flex-direction: column;
      box-shadow: 0 12px 28px rgba(37, 99, 235, 0.14);
    }
    .filter-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
    .f-chip {
      padding: 5px 11px; border-radius: 999px; border: 2px solid var(--border-col);
      background: transparent; color: var(--muted); font-size: 0.75rem; font-weight: 800; cursor: pointer;
    }
    .f-chip.active { background: linear-gradient(135deg, #f59e0b, #ea580c); color: #fff; border-color: #fde047; }
    #lessonListBox { margin-top: 10px; overflow-y: auto; padding-right: 4px; flex: 1; }
    .lesson-item {
      padding: 10px 12px; border-radius: 14px; margin-bottom: 8px;
      background: #f0f9ff; border: 2px solid #bae6fd; color: #0f172a;
      cursor: pointer; transition: transform 0.15s, border-color 0.15s;
    }
    body.dark-theme .lesson-item { background: rgba(51, 65, 85, 0.35); border-color: #334155; color: #f8fafc; }
    .lesson-item:hover { transform: translateX(4px); border-color: #ec4899; }
    .lesson-item.active {
      background: linear-gradient(135deg, #2563eb, #7c3aed);
      color: #ffffff; border-color: #fde047; box-shadow: 0 6px 16px rgba(37, 99, 235, 0.35);
    }
    .l-badge {
      display: inline-block; padding: 2px 9px; border-radius: 999px;
      font-size: 0.7rem; font-weight: 800; background: #10b981; color: #ffffff;
    }
    .done-tick { float: right; color: #f59e0b; font-weight: 900; font-size: 0.95rem; }

    .reader-card {
      background: var(--card-bg); border: 3px solid #f59e0b;
      border-radius: 24px; padding: 24px; box-shadow: 0 16px 38px rgba(245, 158, 11, 0.18);
      position: relative; overflow: hidden;
    }
    .reader-card::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 7px;
      background: linear-gradient(90deg, #10b981, #06b6d4, #6366f1, #ec4899, #f59e0b);
    }
    .reader-top-meta { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 10px; }
    .reader-tools {
      display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between;
      margin: 14px 0; padding: 12px 14px; border-radius: 16px;
      background: linear-gradient(90deg, rgba(14,165,233,0.12), rgba(236,72,153,0.12));
      border: 2px solid var(--border-col);
    }
    .controls-row { display: flex; flex-wrap: wrap; gap: 8px; }
    .c-btn {
      padding: 10px 16px; border-radius: 14px; border: 2px solid rgba(255,255,255,0.4); font-weight: 900;
      font-size: 0.9rem; cursor: pointer; color: #fff; box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      transition: transform 0.15s ease;
    }
    .c-btn:hover { transform: translateY(-2px) scale(1.03); }
    .mini-ctrl { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .mini-btn {
      padding: 6px 11px; border-radius: 10px; border: 2px solid var(--border-col);
      background: #1e293b; color: #fff; font-weight: 800; font-size: 0.8rem; cursor: pointer;
    }
    select.voice-sel {
      padding: 6px 10px; border-radius: 10px; border: 2px solid var(--border-col);
      background: #1e293b; color: #fff; font-size: 0.8rem; font-weight: 700;
    }

    .progress-track {
      height: 10px; border-radius: 99px; background: rgba(148,163,184,0.28);
      overflow: hidden; margin-bottom: 12px;
    }
    .progress-fill {
      height: 100%; width: 0%; background: linear-gradient(90deg, #10b981, #38bdf8, #ec4899, #f59e0b);
      transition: width 0.2s ease;
    }

    .passage-box {
      background: var(--passage-bg); border: 3px dashed #60a5fa; border-radius: 20px;
      padding: 24px 26px; font-family: 'Comic Sans MS', 'Segoe UI', 'Noto Sans Devanagari', sans-serif;
      font-size: 1.32rem; line-height: 2.05; color: var(--passage-text);
    }
    .passage-para { margin: 0 0 14px; }
    .passage-para:last-child { margin-bottom: 0; }
    .r-word {
      display: inline-block; padding: 2px 5px; border-radius: 8px; cursor: pointer;
      transition: transform 0.12s, background 0.12s, color 0.12s;
    }
    .r-word:hover { background: #bae6fd; color: #0369a1; transform: scale(1.08); }
    .r-word.speaking {
      background: #fde047; color: #0f172a; font-weight: 900;
      transform: scale(1.14); box-shadow: 0 4px 12px rgba(245,158,11,0.45);
    }

    .hindi-box {
      margin-top: 14px; background: rgba(16,185,129,0.14);
      border: 2px solid #10b981; border-radius: 16px; padding: 14px 18px;
      font-size: 1rem; line-height: 1.75;
    }
    .mic-status {
      margin-top: 12px; padding: 12px 16px; border-radius: 14px;
      background: rgba(99, 102, 241, 0.1); border: 2px solid #818cf8; font-size: 0.94rem; font-weight: 700;
    }
    .nav-footer {
      margin-top: 18px; padding-top: 14px; border-top: 2px dashed var(--border-col);
      display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;
    }
    .float-star {
      position: fixed; z-index: 9999; pointer-events: none; font-size: 2rem;
      animation: popStar 1.1s ease-out forwards;
    }

    /* Add Lesson Modal */
    .modal-bg {
      display: none; position: fixed; inset: 0; z-index: 100;
      background: rgba(2,6,23,0.85); align-items: center; justify-content: center; padding: 16px;
    }
    .modal-card {
      background: #0f172a; border: 2px solid #10b981; border-radius: 16px; color: #fff;
      max-width: 560px; width: 100%; padding: 20px; max-height: 90vh; overflow-y: auto;
    }
    .modal-card input, .modal-card textarea {
      width: 100%; padding: 9px 11px; border-radius: 8px; border: 1.5px solid #334155;
      background: #020617; color: #fff; margin: 4px 0 10px; font-family: inherit;
    }
  </style>
</head>
<body>
  <div class="topbar">
    <div class="brand">
      <span class="brand-emoji">🐣</span>
      <div>
        <span>Kids Reading Corner • SCERT UP</span>
        <span class="brand-sub">Listen, Read &amp; Earn Stars! ⭐</span>
      </div>
    </div>
    <div class="top-actions">
      <a href="/" class="pill-btn">🏠 डैशबोर्ड</a>
      <a href="/sound-wall" class="pill-btn sw">🔊 Sound Wall</a>
      <button type="button" class="pill-btn theme" id="themeToggleBtn" onclick="toggleReaderTheme()">🌙 Dark Mode</button>
      <button type="button" class="pill-btn add" onclick="openAddLessonModal()">➕ नया पाठ</button>
    </div>
  </div>

  <div class="hero-banner">
    <div class="hero-inner">
      <div>
        <h1 class="hero-title">🌈 आओ मिलकर मज़े से अंग्रेज़ी पढ़ें! 📚✨</h1>
        <p class="hero-desc">बच्चों के लिए आसान कहानियाँ व सभी पठन टॉपिक — शब्द पर क्लिक करें, आवाज़ सुनें और स्टार जीतें!</p>
      </div>
      <div class="hero-stats">
        <div class="stat-chip"><div class="stat-num" id="statTotalCount">${initialLessons.length}</div><div class="stat-lbl">📚 कुल पाठ</div></div>
        <div class="stat-chip"><div class="stat-num" id="statDoneCount">0 ⭐</div><div class="stat-lbl">🏆 मेरे स्टार्स</div></div>
      </div>
    </div>
  </div>

  <div class="layout">
    <div class="sidebar">
      <div style="font-weight:900; color:#2563eb; font-size:1.02rem;">📚 कहानियाँ व पाठ चुनें</div>
      <input type="text" id="lessonSearch" placeholder="🔍 कहानी या शब्द खोजें..." oninput="renderLessonList()" style="width:100%; padding:9px 12px; border-radius:12px; border:2px solid var(--border-col); background:var(--passage-bg); color:var(--passage-text); margin-top:8px; font-weight:700;">
      <div class="filter-chips">
        <button type="button" class="f-chip active" onclick="setLessonFilter('all', this)">🌈 सभी</button>
        <button type="button" class="f-chip" onclick="setLessonFilter('presound', this)">🔤 Pre-Lessons (Sounds)</button>
        <button type="button" class="f-chip" onclick="setLessonFilter('kids', this)">🐣 Kids Stories</button>
        <button type="button" class="f-chip" onclick="setLessonFilter('elti', this)">📘 Reading Module</button>
        <button type="button" class="f-chip" onclick="setLessonFilter('done', this)">⭐ पूर्ण</button>
      </div>
      <div id="lessonListBox"></div>
    </div>

    <div class="reader-card">
      <div class="reader-top-meta">
        <div>
          <span id="lLevelBadge" class="l-badge">Kids Story</span>
          <span id="lFocusBadge" style="margin-left:8px; font-size:0.84rem; color:#0284c7; font-weight:800;"></span>
          <h2 id="lTitle" style="margin:6px 0 0; color:#db2777; font-size:1.42rem;"></h2>
        </div>
        <button type="button" id="deleteLessonBtn" onclick="deleteCurrentLesson()" style="background:#fee2e2; color:#991b1b; border:1.5px solid #fca5a5; border-radius:10px; padding:5px 10px; font-size:0.76rem; font-weight:800; cursor:pointer;">🗑️ हटाएं</button>
      </div>

      <div class="reader-tools">
        <div class="controls-row">
          <button type="button" class="c-btn" style="background:linear-gradient(135deg,#ec4899,#db2777);" onclick="readLessonAloud(0.95)">🔊 सुनो (Listen!)</button>
          <button type="button" class="c-btn" style="background:linear-gradient(135deg,#0ea5e9,#2563eb);" onclick="readLessonAloud(0.70)">🐢 धीरे सुनो (Slow)</button>
          <button type="button" class="c-btn" style="background:#64748b;" onclick="stopReading()">⏹️ रोकें</button>
          <button type="button" class="c-btn" style="background:linear-gradient(135deg,#10b981,#059669);" onclick="startMicReadingPractice()">🎙️ मैं पढूंगा (Mic)</button>
          <button type="button" class="c-btn" style="background:linear-gradient(135deg,#8b5cf6,#6d28d9);" onclick="toggleHindiMeaning()">📖 हिंदी अर्थ</button>
        </div>
        <div class="mini-ctrl">
          <select id="voiceLangSel" class="voice-sel" title="Voice Accent">
            <option value="en-IN">🇮🇳 Indian English</option>
            <option value="en-GB">🇬🇧 British English</option>
            <option value="en-US">🇺🇸 US English</option>
          </select>
          <button type="button" class="mini-btn" onclick="changeFontSize(-0.1)" title="अक्षर छोटे करें">A-</button>
          <button type="button" class="mini-btn" onclick="changeFontSize(0.1)" title="अक्षर बड़े करें">A+</button>
        </div>
      </div>

      <div class="progress-track"><div class="progress-fill" id="readProgressFill"></div></div>
      <div id="lessonVisualBox" style="display:none; margin-bottom:14px; text-align:center;">
        <img id="lessonVisualImg" src="" alt="Sound Visual" style="max-width:100%; max-height:280px; border-radius:16px; border:3px solid #38bdf8; box-shadow:0 8px 24px rgba(0,0,0,0.3); object-fit:contain; background:#0f172a;">
      </div>
      <div style="font-size:0.84rem; color:var(--muted); margin-bottom:8px; font-weight:700;">💡 किसी भी शब्द पर टैप/क्लिक करें — वह शब्द तुरंत बोलकर सुनाएगा!</div>

      <div class="passage-box" id="passageBox"></div>
      <div class="hindi-box" id="hindiBox"></div>
      <div class="mic-status" id="micStatusBox">🎙️ बच्चों के अभ्यास के लिए "मैं पढूंगा (Mic)" दबाएं और कहानी ज़ोर से पढ़ें!</div>

      <!-- WRITE & READ YOUR OWN WORDS / SENTENCES -->
      <div id="writeAndReadBox" style="margin-top:16px; padding:16px; border-radius:16px; background:rgba(14,165,233,0.1); border:2px solid #0ea5e9;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
          <strong style="color:#38bdf8; font-size:1.02rem;">✍️ अपना शब्द या वाक्य लिखें और पढ़ें (Write &amp; Read Studio)</strong>
          <span style="font-size:0.78rem; color:var(--muted); font-weight:700;">कोई भी English Word / Sentence लिखें</span>
        </div>
        <textarea id="customWriteInput" rows="3" oninput="renderCustomClickableWords()" placeholder="यहाँ कोई भी अंग्रेज़ी शब्द या वाक्य लिखें (जैसे: The sun shines brightly in the morning)..." style="width:100%; padding:10px 12px; border-radius:12px; border:2px solid var(--border-col); background:var(--passage-bg); color:var(--passage-text); font-size:1.05rem; font-family:inherit; resize:vertical;"></textarea>
        <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;">
          <button type="button" class="c-btn" style="background:linear-gradient(135deg,#0284c7,#2563eb);" onclick="readCustomText(1.0)">🔊 लिखकर सुनें (Read Aloud)</button>
          <button type="button" class="c-btn" style="background:linear-gradient(135deg,#0d9488,#059669);" onclick="readCustomText(0.72)">🐢 धीमी गति (0.72x)</button>
          <button type="button" class="c-btn" style="background:linear-gradient(135deg,#db2777,#ec4899);" onclick="checkCustomMicPractice()">🎙️ बोलकर जांचें (Mic)</button>
          <button type="button" class="c-btn" style="background:#475569;" onclick="clearCustomWriteBox()">🗑️ साफ़ करें</button>
        </div>
        <div id="customWordsPreview" style="margin-top:10px; font-size:1.08rem; line-height:1.8;"></div>
        <div id="customMicStatus" style="margin-top:8px; font-size:0.86rem; font-weight:700; color:#6ee7b7;"></div>
      </div>

      <div class="nav-footer">
        <button type="button" class="c-btn" style="background:#475569;" onclick="navigateLesson(-1)">◀ पिछला पाठ</button>
        <button type="button" class="c-btn" id="markDoneBtn" style="background:linear-gradient(135deg,#f59e0b,#ea580c);" onclick="toggleCurrentLessonDone()">⭐ मैंने पढ़ लिया! (+1 Star)</button>
        <button type="button" class="c-btn" style="background:linear-gradient(135deg,#2563eb,#4f46e5);" onclick="navigateLesson(1)">अगला पाठ ▶</button>
      </div>
    </div>
  </div>

  <!-- ADD LESSON MODAL -->
  <div class="modal-bg" id="addLessonModal">
    <div class="modal-card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <h3 style="margin:0; color:#6ee7b7;">➕ नया Reading Lesson जोड़ें</h3>
        <button type="button" onclick="document.getElementById('addLessonModal').style.display='none'" style="background:#dc2626; color:#fff; border:none; border-radius:50%; width:28px; height:28px; cursor:pointer; font-weight:900;">✕</button>
      </div>
      <form onsubmit="submitNewLesson(event)">
        <label>Admin PIN (SCERT2026)</label>
        <input type="password" id="newLessonPin" required placeholder="Admin PIN लिखें">
        <label>Lesson Title</label>
        <input type="text" id="newLessonTitle" required placeholder="जैसे: 🦊 Story 5: The Clever Fox">
        <label>Level / Category</label>
        <input type="text" id="newLessonLevel" placeholder="Kids Story / Reading Module">
        <label>Focus Sounds</label>
        <input type="text" id="newLessonSounds" placeholder="/æ/, /iː/">
        <label>English Reading Passage</label>
        <textarea id="newLessonText" rows="4" required placeholder="यहाँ पढ़ने वाला अंग्रेज़ी पाठ लिखें..."></textarea>
        <label>हिंदी अर्थ (वैकल्पिक)</label>
        <textarea id="newLessonHindi" rows="3" placeholder="यहाँ हिंदी अनुवाद लिखें..."></textarea>
        <button type="submit" class="c-btn" style="width:100%; background:linear-gradient(135deg,#059669,#10b981); padding:11px;">✅ Lesson सेव करें</button>
      </form>
    </div>
  </div>

  <script>
    let lessons = ${safeJson};
    let activeLesson = lessons[0] || null;
    let lessonFilter = 'all';
    let showHindi = true;
    let passageFontRem = 1.32;
    let recog = null;
    let doneIds = [];
    try { doneIds = JSON.parse(localStorage.getItem('scert_rc_done_v1') || '[]'); } catch (e) { doneIds = []; }

    function esc(s) {
      return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function playStarChime() {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        const ctx = new AC();
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + i * 0.08 + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.35);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(ctx.currentTime + i * 0.08);
          osc.stop(ctx.currentTime + i * 0.08 + 0.36);
        });
      } catch (e) {}
    }

    function burstStars() {
      const icons = ['⭐', '🌟', '🎉', '✨', '🏆'];
      for (let i = 0; i < 12; i++) {
        const sp = document.createElement('span');
        sp.className = 'float-star';
        sp.textContent = icons[i % icons.length];
        sp.style.left = (15 + Math.random() * 70) + 'vw';
        sp.style.top = (45 + Math.random() * 30) + 'vh';
        document.body.appendChild(sp);
        setTimeout(() => sp.remove(), 1150);
      }
    }

    function updateDoneStats() {
      document.getElementById('statTotalCount').textContent = lessons.length;
      document.getElementById('statDoneCount').textContent = doneIds.length + ' ⭐';
      const btn = document.getElementById('markDoneBtn');
      if (btn && activeLesson) {
        const isDone = doneIds.includes(activeLesson.id);
        btn.textContent = isDone ? '🌟 शाबाश! स्टार मिल गया (Undo)' : '⭐ मैंने पढ़ लिया! (+1 Star)';
      }
    }

    function toggleCurrentLessonDone() {
      if (!activeLesson) return;
      const idx = doneIds.indexOf(activeLesson.id);
      if (idx === -1) {
        doneIds.push(activeLesson.id);
        playStarChime();
        burstStars();
      } else {
        doneIds.splice(idx, 1);
      }
      try { localStorage.setItem('scert_rc_done_v1', JSON.stringify(doneIds)); } catch (e) {}
      updateDoneStats();
      renderLessonList();
    }

    function setLessonFilter(f, btn) {
      lessonFilter = f;
      document.querySelectorAll('.f-chip').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      renderLessonList();
    }

    function toggleReaderTheme() {
      const isDark = document.body.classList.toggle('dark-theme');
      document.getElementById('themeToggleBtn').textContent = isDark ? '🌈 Kids Fun Mode' : '🌙 Dark Mode';
    }

    function changeFontSize(delta) {
      passageFontRem = Math.max(1.0, Math.min(2.0, +(passageFontRem + delta).toFixed(2)));
      document.getElementById('passageBox').style.fontSize = passageFontRem + 'rem';
    }

    function renderLessonList() {
      const q = (document.getElementById('lessonSearch').value || '').toLowerCase();
      const box = document.getElementById('lessonListBox');
      const filtered = lessons.filter(l => {
        if (lessonFilter === 'presound' && !String(l.id || '').startsWith('pre_sound_')) return false;
        if (lessonFilter === 'kids' && !(String(l.id || '').startsWith('kids_story_') || String(l.id || '').startsWith('lesson_'))) return false;
        if (lessonFilter === 'elti' && !String(l.id || '').startsWith('elti_mod1_')) return false;
        if (lessonFilter === 'done' && !doneIds.includes(l.id)) return false;
        if (q && !(l.title.toLowerCase().includes(q) || l.text.toLowerCase().includes(q))) return false;
        return true;
      });
      box.innerHTML = '';
      filtered.forEach(l => {
        const div = document.createElement('div');
        div.className = 'lesson-item' + (activeLesson && activeLesson.id === l.id ? ' active' : '');
        const tick = doneIds.includes(l.id) ? '<span class="done-tick">⭐</span>' : '';
        div.innerHTML = tick + '<span class="l-badge">' + esc(l.level || 'Lesson') + '</span><div style="font-weight:800; margin-top:4px; font-size:0.9rem; line-height:1.35;">' + esc(l.title) + '</div>';
        div.onclick = () => selectLesson(l);
        box.appendChild(div);
      });
    }

    function selectLesson(l) {
      stopReading();
      activeLesson = l;
      document.getElementById('readProgressFill').style.width = '0%';
      updateDoneStats();
      renderLessonList();
      if (!l) return;
      document.getElementById('lLevelBadge').textContent = l.level || 'Lesson';
      document.getElementById('lFocusBadge').textContent = l.focusSounds ? '🎯 ' + l.focusSounds : '';
      document.getElementById('lTitle').textContent = l.title;

      const visBox = document.getElementById('lessonVisualBox');
      const visImg = document.getElementById('lessonVisualImg');
      if (visBox && visImg) {
        if (l.image) {
          visImg.src = l.image;
          visBox.style.display = 'block';
        } else {
          visBox.style.display = 'none';
          visImg.src = '';
        }
      }

      const paras = String(l.text || '').split(/\\n+/).filter(Boolean);
      let wIdx = 0;
      document.getElementById('passageBox').innerHTML = paras.map(p => {
        const tokens = p.split(/(\\s+)/).map(tok => {
          if (/^\\s+$/.test(tok)) return tok;
          const idx = wIdx++;
          return '<span class="r-word" data-widx="' + idx + '" onclick="speakSingleWord(this)">' + esc(tok) + '</span>';
        }).join('');
        return '<p class="passage-para">' + tokens + '</p>';
      }).join('');

      const hb = document.getElementById('hindiBox');
      hb.innerHTML = l.hindiMeaning ? '<strong>📖 हिंदी अर्थ:</strong> ' + esc(l.hindiMeaning) : '<em>इस पाठ का हिंदी अर्थ अभी जोड़ा नहीं गया है।</em>';
      hb.style.display = showHindi ? 'block' : 'none';
    }

    function navigateLesson(delta) {
      if (!activeLesson || !lessons.length) return;
      const idx = lessons.findIndex(l => l.id === activeLesson.id);
      const next = (idx + delta + lessons.length) % lessons.length;
      selectLesson(lessons[next]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function speakSingleWord(el) {
      if (!window.speechSynthesis) return;
      const clean = el.textContent.replace(/[^a-zA-Z'-]/g, '');
      if (!clean) return;
      window.speechSynthesis.cancel();
      document.querySelectorAll('.r-word.speaking').forEach(x => x.classList.remove('speaking'));
      el.classList.add('speaking');
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = document.getElementById('voiceLangSel').value || 'en-IN';
      u.rate = 0.85;
      u.onend = () => el.classList.remove('speaking');
      window.speechSynthesis.speak(u);
    }

    function readLessonAloud(rate) {
      if (!activeLesson || !window.speechSynthesis) return;
      stopReading();
      const wordEls = Array.from(document.querySelectorAll('.r-word'));
      const text = activeLesson.text;
      const u = new SpeechSynthesisUtterance(text);
      u.lang = document.getElementById('voiceLangSel').value || 'en-IN';
      u.rate = rate || 0.95;

      const wordStarts = [];
      let pos = 0;
      wordEls.forEach((el, wi) => {
        const w = el.textContent;
        const found = text.indexOf(w, pos);
        if (found !== -1) {
          wordStarts.push({ start: found, el, wi });
          pos = found + w.length;
        }
      });

      u.onboundary = (ev) => {
        if (ev.name !== 'word') return;
        let current = null;
        for (let i = 0; i < wordStarts.length; i++) {
          if (wordStarts[i].start <= ev.charIndex + 1) current = wordStarts[i];
          else break;
        }
        document.querySelectorAll('.r-word.speaking').forEach(x => x.classList.remove('speaking'));
        if (current) {
          current.el.classList.add('speaking');
          const pct = wordStarts.length ? Math.round(((current.wi + 1) / wordStarts.length) * 100) : 0;
          document.getElementById('readProgressFill').style.width = pct + '%';
        }
      };
      u.onend = () => {
        document.querySelectorAll('.r-word.speaking').forEach(x => x.classList.remove('speaking'));
        document.getElementById('readProgressFill').style.width = '100%';
        if (activeLesson && !doneIds.includes(activeLesson.id)) toggleCurrentLessonDone();
      };
      window.speechSynthesis.speak(u);
    }

    function stopReading() {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      document.querySelectorAll('.r-word.speaking').forEach(x => x.classList.remove('speaking'));
    }

    function toggleHindiMeaning() {
      showHindi = !showHindi;
      document.getElementById('hindiBox').style.display = showHindi ? 'block' : 'none';
    }

    // Write & Read Studio Functions
    function renderCustomClickableWords() {
      const box = document.getElementById('customWordsPreview');
      const val = (document.getElementById('customWriteInput').value || '').trim();
      if (!box) return;
      if (!val) { box.innerHTML = ''; return; }
      const tokens = val.split(/(\\s+)/);
      box.innerHTML = '<div style="font-size:0.76rem;color:var(--muted);margin-bottom:4px;">शब्द पर क्लिक करके अलग से सुनें:</div>' +
        tokens.map(tok => /^\\s+$/.test(tok) ? tok : '<span class="r-word custom-r-word" onclick="speakSingleWord(this)">' + esc(tok) + '</span>').join('');
    }

    function readCustomText(rate) {
      const val = (document.getElementById('customWriteInput').value || '').trim();
      if (!val) { alert('कृपया पहले कोई शब्द या वाक्य लिखें!'); return; }
      if (!window.speechSynthesis) return;
      stopReading();
      renderCustomClickableWords();
      const u = new SpeechSynthesisUtterance(val);
      u.lang = document.getElementById('voiceLangSel').value || 'en-IN';
      u.rate = rate || 1.0;
      window.speechSynthesis.speak(u);
    }

    function checkCustomMicPractice() {
      const val = (document.getElementById('customWriteInput').value || '').trim();
      if (!val) { alert('कृपया पहले कोई शब्द या वाक्य लिखें!'); return; }
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      const st = document.getElementById('customMicStatus');
      if (!SR) {
        st.textContent = '⚠️ आपका ब्राउज़र वॉइस रिकग्निशन सपोर्ट नहीं करता (Chrome/Edge उपयोग करें)।';
        return;
      }
      if (recog) { try { recog.stop(); } catch (e) {} }
      recog = new SR();
      recog.lang = 'en-IN';
      recog.interimResults = true;
      recog.continuous = false;
      st.textContent = '🎙️ सुन रहा हूँ... जो आपने लिखा है उसे बोलकर पढ़ें।';
      recog.onresult = (ev) => {
        let spoken = '';
        for (let i = 0; i < ev.results.length; i++) spoken += ev.results[i][0].transcript + ' ';
        const targetWords = val.toLowerCase().replace(/[^a-z\\s]/g, '').split(/\\s+/).filter(Boolean);
        const spokenSet = new Set(spoken.toLowerCase().replace(/[^a-z\\s]/g, '').split(/\\s+/).filter(Boolean));
        let hits = 0;
        targetWords.forEach(w => { if (spokenSet.has(w)) hits++; });
        const pct = targetWords.length ? Math.round((hits / targetWords.length) * 100) : 0;
        st.innerHTML = '🗣️ आपने बोला: "' + esc(spoken.trim()) + '" — ✅ सटीकता: ' + pct + '% (' + hits + '/' + targetWords.length + ')';
      };
      recog.onerror = () => { st.textContent = '⚠️ माइक अनुमति दें और दोबारा प्रयास करें।'; };
      recog.start();
    }

    function clearCustomWriteBox() {
      document.getElementById('customWriteInput').value = '';
      document.getElementById('customWordsPreview').innerHTML = '';
      document.getElementById('customMicStatus').textContent = '';
      stopReading();
    }

    function startMicReadingPractice() {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      const st = document.getElementById('micStatusBox');
      if (!SR) {
        st.textContent = '⚠️ आपका ब्राउज़र वॉइस रिकग्निशन सपोर्ट नहीं करता (Chrome/Edge उपयोग करें)।';
        return;
      }
      if (recog) { try { recog.stop(); } catch (e) {} }
      recog = new SR();
      recog.lang = 'en-IN';
      recog.interimResults = true;
      recog.continuous = true;
      st.textContent = '🎙️ शाबाश! अब कहानी को ज़ोर से और साफ़ आवाज़ में पढ़ें...';
      recog.onresult = (ev) => {
        let spoken = '';
        for (let i = 0; i < ev.results.length; i++) spoken += ev.results[i][0].transcript + ' ';
        const targetWords = String(activeLesson.text || '').toLowerCase().replace(/[^a-z\\s]/g, '').split(/\\s+/).filter(Boolean);
        const spokenSet = new Set(spoken.toLowerCase().replace(/[^a-z\\s]/g, '').split(/\\s+/).filter(Boolean));
        let hits = 0;
        targetWords.forEach(w => { if (spokenSet.has(w)) hits++; });
        const pct = targetWords.length ? Math.round((hits / targetWords.length) * 100) : 0;
        st.innerHTML = '🗣️ <strong>आपने पढ़ा:</strong> "' + esc(spoken.trim()) + '"<br><span style="color:#059669; font-weight:900;">🌟 शाबाश! सटीकता: ' + pct + '% (' + hits + '/' + targetWords.length + ' शब्द)</span>';
      };
      recog.onerror = () => { st.textContent = '⚠️ माइक अनुमति दें और दोबारा प्रयास करें।'; };
      recog.start();
    }

    function openAddLessonModal() {
      document.getElementById('addLessonModal').style.display = 'flex';
    }

    function submitNewLesson(e) {
      e.preventDefault();
      fetch('/api/reading-corner/add-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pin: document.getElementById('newLessonPin').value,
          title: document.getElementById('newLessonTitle').value,
          level: document.getElementById('newLessonLevel').value,
          focusSounds: document.getElementById('newLessonSounds').value,
          text: document.getElementById('newLessonText').value,
          hindiMeaning: document.getElementById('newLessonHindi').value
        })
      }).then(r => r.json()).then(res => {
        if (res.ok) {
          lessons = res.lessons;
          document.getElementById('addLessonModal').style.display = 'none';
          e.target.reset();
          selectLesson(res.lesson);
          alert('✅ नया Lesson सफलतापूर्वक जुड़ गया!');
        } else {
          alert(res.error || 'Error');
        }
      });
    }

    function deleteCurrentLesson() {
      if (!activeLesson) return;
      const pin = prompt('इस पाठ को हटाने के लिए Admin PIN (SCERT2026) डालें:');
      if (!pin) return;
      fetch('/api/reading-corner/delete-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin, id: activeLesson.id })
      }).then(r => r.json()).then(res => {
        if (res.ok) {
          lessons = res.lessons;
          selectLesson(lessons[0] || null);
        } else {
          alert(res.error || 'Error');
        }
      });
    }

    updateDoneStats();
    renderLessonList();
    if (activeLesson) selectLesson(activeLesson);
  </script>
</body>
</html>`;
}

module.exports = { handle };
