const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const vm = require('vm');

const BRAIN_DIR = 'C:\\Users\\LB Maurya\\.gemini\\antigravity\\brain\\77a650e2-1d0a-4453-a061-0d524661ebcb';
const USERS_FILE = 'sound-wall-users.json';
const CONFIG_FILE = 'sound-wall-config.json';
const ADMIN_PINS = ['SCERT2026', 'LBSIR2026'];

const activeUserTokens = new Map();  // token -> { loginId, createdAt }
const activeAdminTokens = new Map(); // token -> { createdAt }
let cachedPhonemes = null;

function getPhonemesData(publicDir) {
  if (cachedPhonemes) return cachedPhonemes;
  try {
    const appJs = fs.readFileSync(path.join(publicDir, 'app.js'), 'utf8');
    const start = appJs.indexOf('const PHONEMES_DATA = [');
    const end = appJs.indexOf('];', start);
    if (start !== -1 && end !== -1) {
      const snippet = appJs.slice(start, end + 2).replace('const PHONEMES_DATA', 'var PHONEMES_DATA');
      const ctx = {};
      vm.runInNewContext(snippet, ctx);
      if (Array.isArray(ctx.PHONEMES_DATA)) {
        cachedPhonemes = ctx.PHONEMES_DATA;
        return cachedPhonemes;
      }
    }
  } catch (e) {
    console.error('[SOUND WALL] Failed to load PHONEMES_DATA:', e.message);
  }
  return [];
}

function loadJson(publicDir, filename, fallback) {
  const p = path.join(publicDir, filename);
  if (fs.existsSync(p)) {
    try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) {}
  }
  return fallback;
}

function saveJson(publicDir, filename, data) {
  const str = JSON.stringify(data, null, 2);
  fs.writeFileSync(path.join(publicDir, filename), str, 'utf8');
  if (fs.existsSync(BRAIN_DIR)) {
    try { fs.writeFileSync(path.join(BRAIN_DIR, filename), str, 'utf8'); } catch (e) {}
  }
}

function hashPassword(password, salt) {
  return crypto.createHash('sha256').update(salt + ':' + password).digest('hex');
}

function sendJson(res, statusCode, obj) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=UTF-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(obj));
}

function readBody(req, cb) {
  let body = '';
  req.on('data', c => { body += c; if (body.length > 1e6) req.destroy(); });
  req.on('end', () => {
    try { cb(null, JSON.parse(body || '{}')); } catch (e) { cb(e); }
  });
}

function getApprovedUserFromToken(publicDir, token) {
  if (!token) return null;
  const sess = activeUserTokens.get(token);
  if (!sess) return null;
  const users = loadJson(publicDir, USERS_FILE, []);
  const u = users.find(x => x.loginId === sess.loginId);
  if (!u || u.status !== 'approved') return null;
  return u;
}

function handle(req, res, reqPath, q, publicDir) {
  // 1. Standalone Sound Wall Portal Page (/sound-wall = always open, /sound-wall-login = separate login panel)
  if (req.method === 'GET' && (reqPath === '/sound-wall' || reqPath === '/sound-wall-login')) {
    const cfg = loadJson(publicDir, CONFIG_FILE, { enabled: true });
    const isAdminMode = q && q.query && q.query.mode === 'admin';
    const isLoginPanelMode = reqPath === '/sound-wall-login' || (q && q.query && q.query.mode === 'login');
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=UTF-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate'
    });
    res.end(buildPortalHtml(cfg.enabled !== false, isAdminMode, isLoginPanelMode));
    return true;
  }

  // 2. Register New Account (Pending Admin Approval)
  if (req.method === 'POST' && reqPath === '/api/soundwall/register') {
    readBody(req, (err, payload) => {
      if (err) return sendJson(res, 400, { ok: false, error: 'Invalid JSON' });
      const name = String(payload.name || '').trim();
      const mobile = String(payload.mobile || '').replace(/[^0-9]/g, '').slice(-10);
      const district = String(payload.district || '').trim();
      const loginId = String(payload.loginId || '').trim().toLowerCase().replace(/[^a-z0-9_.-]/g, '');
      const password = String(payload.password || '');

      if (!name || name.length < 2) return sendJson(res, 400, { ok: false, error: 'कृपया अपना पूरा नाम लिखें।' });
      if (mobile.length !== 10) return sendJson(res, 400, { ok: false, error: 'कृपया 10 अंकों का सही मोबाइल नंबर लिखें।' });
      if (!loginId || loginId.length < 3) return sendJson(res, 400, { ok: false, error: 'Login ID कम से कम 3 अक्षर/अंक की होनी चाहिए (a-z, 0-9)।' });
      if (password.length < 4) return sendJson(res, 400, { ok: false, error: 'पासवर्ड कम से कम 4 अक्षर का रखें।' });

      const users = loadJson(publicDir, USERS_FILE, []);
      if (users.some(u => u.loginId === loginId)) {
        return sendJson(res, 400, { ok: false, error: 'यह Login ID पहले से मौजूद है। कृपया दूसरी ID चुनें।' });
      }

      const salt = crypto.randomBytes(12).toString('hex');
      const newUser = {
        id: 'SW_' + Date.now(),
        name,
        mobile,
        district: district || '-',
        loginId,
        salt,
        passwordHash: hashPassword(password, salt),
        status: 'pending', // 'pending' | 'approved' | 'rejected'
        createdAt: new Date().toISOString(),
        approvedAt: null
      };
      users.unshift(newUser);
      saveJson(publicDir, USERS_FILE, users);

      sendJson(res, 200, {
        ok: true,
        status: 'pending',
        message: '✅ आपका अकाउंट बन गया है! अब Admin (श्री एल. बी. मौर्य) के Approval के बाद ही आप Sound Wall देख सकेंगे।'
      });
    });
    return true;
  }

  // 3. User Login
  if (req.method === 'POST' && reqPath === '/api/soundwall/login') {
    readBody(req, (err, payload) => {
      if (err) return sendJson(res, 400, { ok: false, error: 'Invalid JSON' });
      const cfg = loadJson(publicDir, CONFIG_FILE, { enabled: true });
      if (cfg.enabled === false) {
        return sendJson(res, 403, { ok: false, error: '🔒 Sound Wall पोर्टल अभी Admin द्वारा अस्थायी रूप से बंद (OFF) किया गया है।' });
      }

      const loginId = String(payload.loginId || '').trim().toLowerCase();
      const password = String(payload.password || '');
      const users = loadJson(publicDir, USERS_FILE, []);
      const user = users.find(u => u.loginId === loginId);

      if (!user || hashPassword(password, user.salt) !== user.passwordHash) {
        return sendJson(res, 401, { ok: false, error: '❌ गलत Login ID या Password।' });
      }
      if (user.status === 'pending') {
        return sendJson(res, 403, {
          ok: false,
          status: 'pending',
          error: '⏳ आपका अकाउंट अभी Pending है। Admin के Approve करने के बाद ही आप Sound Wall देख और पढ़ सकेंगे।'
        });
      }
      if (user.status === 'rejected') {
        return sendJson(res, 403, {
          ok: false,
          status: 'rejected',
          error: '❌ आपका अकाउंट Admin द्वारा अस्वीकृत (Rejected) कर दिया गया है।'
        });
      }

      const token = crypto.randomBytes(24).toString('hex');
      activeUserTokens.set(token, { loginId: user.loginId, createdAt: Date.now() });
      sendJson(res, 200, {
        ok: true,
        token,
        user: { name: user.name, loginId: user.loginId, mobile: user.mobile, district: user.district }
      });
    });
    return true;
  }

  // 4. Public Login-Free Sound Wall Data (respects ON/OFF toggle)
  if (req.method === 'GET' && reqPath === '/api/soundwall/public-data') {
    const cfg = loadJson(publicDir, CONFIG_FILE, { enabled: true });
    if (cfg.enabled === false) {
      return sendJson(res, 403, { ok: false, error: 'Portal is currently OFF.' });
    }
    const phonemes = getPhonemesData(publicDir);
    sendJson(res, 200, { ok: true, phonemes });
    return true;
  }

  // 4b. Verify Session & Return Approved Sound Wall Data
  if (req.method === 'GET' && reqPath === '/api/soundwall/data') {
    const cfg = loadJson(publicDir, CONFIG_FILE, { enabled: true });
    if (cfg.enabled === false) {
      return sendJson(res, 403, { ok: false, error: 'Portal is currently OFF.' });
    }
    const token = req.headers['x-soundwall-token'] || (q && q.query && q.query.token);
    const user = getApprovedUserFromToken(publicDir, token);
    if (!user) {
      return sendJson(res, 401, { ok: false, error: 'Session expired or not approved.' });
    }
    const phonemes = getPhonemesData(publicDir);
    sendJson(res, 200, {
      ok: true,
      user: { name: user.name, loginId: user.loginId, mobile: user.mobile, district: user.district },
      phonemes
    });
    return true;
  }

  // 5. Admin Auth
  if (req.method === 'POST' && reqPath === '/api/soundwall/admin-auth') {
    readBody(req, (err, payload) => {
      if (err) return sendJson(res, 400, { ok: false, error: 'Invalid JSON' });
      const pin = String(payload.pin || '').trim().toUpperCase();
      if (!ADMIN_PINS.includes(pin)) {
        return sendJson(res, 401, { ok: false, error: '❌ गलत Admin PIN।' });
      }
      const adminToken = crypto.randomBytes(24).toString('hex');
      activeAdminTokens.set(adminToken, { createdAt: Date.now() });
      sendJson(res, 200, { ok: true, adminToken });
    });
    return true;
  }

  // 6. Admin: List Users + Portal Status
  if (req.method === 'GET' && reqPath === '/api/soundwall/admin/users') {
    const adminToken = req.headers['x-admin-token'] || (q && q.query && q.query.adminToken);
    if (!adminToken || !activeAdminTokens.has(adminToken)) {
      return sendJson(res, 401, { ok: false, error: 'Unauthorized Admin' });
    }
    const users = loadJson(publicDir, USERS_FILE, []).map(u => ({
      id: u.id,
      name: u.name,
      mobile: u.mobile,
      district: u.district,
      loginId: u.loginId,
      status: u.status,
      createdAt: u.createdAt,
      approvedAt: u.approvedAt
    }));
    const cfg = loadJson(publicDir, CONFIG_FILE, { enabled: true });
    sendJson(res, 200, { ok: true, enabled: cfg.enabled !== false, users });
    return true;
  }

  // 7. Admin: Approve / Reject / Revoke / Delete User
  if (req.method === 'POST' && reqPath === '/api/soundwall/admin/update-user') {
    readBody(req, (err, payload) => {
      if (err) return sendJson(res, 400, { ok: false, error: 'Invalid JSON' });
      const adminToken = req.headers['x-admin-token'] || payload.adminToken;
      if (!adminToken || !activeAdminTokens.has(adminToken)) {
        return sendJson(res, 401, { ok: false, error: 'Unauthorized Admin' });
      }
      const loginId = String(payload.loginId || '').trim().toLowerCase();
      const action = String(payload.action || '');
      let users = loadJson(publicDir, USERS_FILE, []);
      const idx = users.findIndex(u => u.loginId === loginId);
      if (idx === -1) return sendJson(res, 404, { ok: false, error: 'User not found' });

      if (action === 'delete') {
        users.splice(idx, 1);
      } else if (['approved', 'rejected', 'pending'].includes(action)) {
        users[idx].status = action;
        users[idx].approvedAt = action === 'approved' ? new Date().toISOString() : null;
      } else {
        return sendJson(res, 400, { ok: false, error: 'Invalid action' });
      }
      saveJson(publicDir, USERS_FILE, users);
      sendJson(res, 200, { ok: true });
    });
    return true;
  }

  // 8. Admin: Toggle Sound Wall Portal ON/OFF
  if (req.method === 'POST' && reqPath === '/api/soundwall/admin/toggle-portal') {
    readBody(req, (err, payload) => {
      if (err) return sendJson(res, 400, { ok: false, error: 'Invalid JSON' });
      const adminToken = req.headers['x-admin-token'] || payload.adminToken;
      if (!adminToken || !activeAdminTokens.has(adminToken)) {
        return sendJson(res, 401, { ok: false, error: 'Unauthorized Admin' });
      }
      const enabled = !!payload.enabled;
      saveJson(publicDir, CONFIG_FILE, { enabled, updatedAt: new Date().toISOString() });
      sendJson(res, 200, { ok: true, enabled });
    });
    return true;
  }

  return false;
}

function buildPortalHtml(isEnabled, isAdminMode, isLoginPanelMode) {
  return `<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>🔒 Protected 44-Sound Wall Portal — SCERT UP & ELTI Prayagraj</title>
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      min-height: 100vh;
      font-family: 'Segoe UI', Arial, 'Noto Sans Devanagari', sans-serif;
      background: linear-gradient(135deg, #060d20 0%, #0f172a 55%, #1e1b4b 100%);
      color: #f8fafc;
      user-select: none;
      -webkit-user-select: none;
      -webkit-touch-callout: none;
    }
    @media print {
      html, body { display: none !important; visibility: hidden !important; }
    }
    .topbar {
      position: sticky;
      top: 0;
      z-index: 50;
      background: rgba(15, 23, 42, 0.94);
      backdrop-filter: blur(10px);
      border-bottom: 2px solid #38bdf8;
      padding: 10px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
    }
    .brand { font-weight: 900; font-size: 1.05rem; color: #fde047; display: flex; align-items: center; gap: 8px; }
    .top-btns { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
    .pill-btn {
      padding: 7px 14px;
      border-radius: 999px;
      border: 1.5px solid rgba(255,255,255,0.25);
      background: #1e293b;
      color: #fff;
      font-weight: 800;
      font-size: 0.82rem;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .pill-btn.primary { background: linear-gradient(135deg, #0284c7, #2563eb); border-color: #7dd3fc; }
    .pill-btn.admin { background: linear-gradient(135deg, #b45309, #d97706); border-color: #fde68a; }
    .pill-btn.danger { background: linear-gradient(135deg, #dc2626, #be123c); border-color: #fda4af; }

    .container { max-width: 1180px; margin: 20px auto; padding: 0 16px 40px; position: relative; }
    .auth-card {
      max-width: 470px;
      margin: 34px auto;
      background: rgba(15, 23, 42, 0.92);
      border: 2px solid #38bdf8;
      border-radius: 18px;
      padding: 24px;
      box-shadow: 0 20px 50px rgba(0,0,0,0.6);
    }
    .tabs { display: flex; gap: 8px; margin-bottom: 18px; }
    .tab-btn {
      flex: 1; padding: 10px; border-radius: 10px; border: 1.5px solid #334155;
      background: #1e293b; color: #cbd5e1; font-weight: 800; cursor: pointer;
    }
    .tab-btn.active { background: linear-gradient(135deg, #4f46e5, #0284c7); color: #fff; border-color: #7dd3fc; }
    .field { margin-bottom: 12px; }
    .field label { display: block; font-size: 0.82rem; font-weight: 700; color: #94a3b8; margin-bottom: 4px; }
    .field input {
      width: 100%; padding: 10px 12px; border-radius: 10px; border: 1.5px solid #334155;
      background: #020617; color: #fff; font-size: 0.95rem; outline: none;
    }
    .field input:focus { border-color: #38bdf8; }
    .submit-btn {
      width: 100%; padding: 11px; border: none; border-radius: 10px;
      background: linear-gradient(135deg, #10b981, #059669); color: #fff;
      font-weight: 900; font-size: 0.98rem; cursor: pointer; margin-top: 6px;
    }
    .msg-box {
      margin-top: 12px; padding: 10px 12px; border-radius: 10px; font-size: 0.88rem;
      font-weight: 700; display: none; line-height: 1.45;
    }
    .msg-box.ok { display: block; background: rgba(16,185,129,0.18); border: 1.5px solid #10b981; color: #6ee7b7; }
    .msg-box.err { display: block; background: rgba(239,68,68,0.18); border: 1.5px solid #ef4444; color: #fca5a5; }
    .msg-box.warn { display: block; background: rgba(245,158,11,0.18); border: 1.5px solid #f59e0b; color: #fde68a; }

    /* Protected Sound Wall Layout */
    .protected-area { position: relative; transition: filter 0.15s ease; }
    .protected-area.blurred { filter: blur(26px) !important; pointer-events: none; }
    #blurShield {
      display: none;
      position: fixed; inset: 0; z-index: 99999;
      background: rgba(2, 6, 23, 0.92);
      color: #fde047;
      align-items: center; justify-content: center; flex-direction: column; text-align: center;
      padding: 24px;
    }
    #blurShield.active { display: flex; }
    #watermarkOverlay {
      position: fixed; inset: 0; z-index: 40; pointer-events: none; overflow: hidden;
      opacity: 0.13; display: none;
    }
    .wm-grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 48px;
      transform: rotate(-24deg) scale(1.25); width: 120%; margin-left: -10%;
    }
    .wm-item { font-size: 0.85rem; font-weight: 900; color: #ffffff; white-space: nowrap; }

    .wall-controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between; margin-bottom: 16px; }
    .filter-row { display: flex; flex-wrap: wrap; gap: 6px; }
    .f-btn {
      padding: 6px 13px; border-radius: 999px; border: 1.5px solid #334155;
      background: #1e293b; color: #cbd5e1; font-weight: 800; font-size: 0.8rem; cursor: pointer;
    }
    .f-btn.active { background: #4f46e5; color: #fff; border-color: #a5b4fc; }
    .search-box {
      padding: 7px 12px; border-radius: 10px; border: 1.5px solid #334155;
      background: #020617; color: #fff; min-width: 210px;
    }

    .wall-split { display: grid; grid-template-columns: 1.25fr 1fr; gap: 16px; align-items: start; }
    @media (max-width: 900px) { .wall-split { grid-template-columns: 1fr; } }
    .sound-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); gap: 10px; }
    .s-tile {
      background: linear-gradient(145deg, #0f172a, #1e293b);
      border: 2px solid #334155; border-radius: 14px; padding: 10px 8px;
      text-align: center; cursor: pointer; transition: transform 0.15s, border-color 0.15s;
    }
    .s-tile:hover { transform: translateY(-3px); border-color: #38bdf8; }
    .s-tile.selected { border-color: #fde047; box-shadow: 0 0 18px rgba(250,204,21,0.4); background: linear-gradient(145deg, #1e1b4b, #312e81); }
    .s-ipa { font-size: 1.7rem; font-weight: 900; color: #ffffff; }
    .s-word { font-size: 0.88rem; font-weight: 700; color: #38bdf8; margin-top: 3px; }
    .s-type { font-size: 0.65rem; text-transform: uppercase; color: #94a3b8; font-weight: 800; }

    .detail-panel {
      background: rgba(15, 23, 42, 0.94); border: 2px solid #4f46e5;
      border-radius: 16px; padding: 18px; position: sticky; top: 72px;
    }
    .detail-hero {
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.12);
    }
    .detail-ipa { font-size: 3rem; font-weight: 900; color: #fde047; }
    .listen-btn {
      padding: 10px 18px; border-radius: 12px; border: none;
      background: linear-gradient(135deg, #ec4899, #db2777); color: #fff;
      font-weight: 900; cursor: pointer; font-size: 0.92rem;
    }
    .guide-line {
      padding: 7px 10px; margin-top: 6px; border-radius: 8px;
      background: rgba(255,255,255,0.05); border-left: 3px solid #10b981; font-size: 0.86rem; line-height: 1.45;
    }
    .eng-line {
      padding: 6px 10px; margin-top: 6px; border-radius: 8px;
      background: rgba(56,189,248,0.08); border-left: 3px solid #38bdf8; font-size: 0.83rem;
    }

    /* Admin Table */
    .admin-table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 0.86rem; }
    .admin-table th, .admin-table td { border: 1px solid #334155; padding: 8px 10px; text-align: left; }
    .admin-table th { background: #1e293b; color: #fde047; }
    .badge { padding: 3px 9px; border-radius: 999px; font-weight: 800; font-size: 0.74rem; }
    .b-pending { background: #78350f; color: #fde68a; }
    .b-approved { background: #065f46; color: #a7f3d0; }
    .b-rejected { background: #7f1d1d; color: #fecaca; }
    .act-btn { padding: 4px 9px; border: none; border-radius: 6px; font-weight: 800; font-size: 0.75rem; cursor: pointer; margin-right: 4px; }
  </style>
</head>
<body oncontextmenu="return false;" ondragstart="return false;" oncopy="return false;" oncut="return false;">
  <div id="blurShield" onclick="restoreFromShield()">
    <div style="font-size:2.4rem;">🛡️</div>
    <h2 style="margin:8px 0;">सुरक्षा शील्ड सक्रिय (Screen Protected)</h2>
    <p style="color:#cbd5e1; max-width:440px;">स्क्रीनशॉट, प्रिंट और डाउनलोड सुरक्षा के कारण टैब या विंडो बदलने पर Sound Wall को धुंधला कर दिया गया है। वापस देखने के लिए यहाँ क्लिक करें।</p>
  </div>

  <div id="watermarkOverlay"><div class="wm-grid" id="wmGrid"></div></div>

  <div class="topbar">
    <div class="brand">🔒 SCERT UP • 44-Sound Wall Portal <span id="userWelcomeChip" style="font-size:0.78rem; color:#6ee7b7;"></span></div>
    <div class="top-btns">
      <a href="/" class="pill-btn">🏠 मुख्य डैशबोर्ड</a>
      <a href="/sound-wall" class="pill-btn primary">🔊 Sound Wall (Open)</a>
      <a href="/sound-wall-login" class="pill-btn" style="background:linear-gradient(135deg,#4f46e5,#7c3aed);border-color:#c4b5fd;">🔑 Login Panel</a>
      <button type="button" class="pill-btn admin" onclick="openAdminGate()">🛡️ Admin Approval</button>
      <button type="button" id="logoutBtn" class="pill-btn danger" style="display:none;" onclick="logoutUser()">🚪 Logout</button>
    </div>
  </div>

  <div class="container">
    <!-- PORTAL OFF BANNER -->
    <div id="portalOffView" class="auth-card" style="display:${isEnabled ? 'none' : 'block'}; text-align:center;">
      <div style="font-size:2.5rem;">🔴</div>
      <h2>Sound Wall पोर्टल अभी बंद है</h2>
      <p style="color:#cbd5e1;">Admin द्वारा इसे चालू (ON) करने के बाद ही उपयोगकर्ता लॉगिन कर सकेंगे।</p>
    </div>

    <!-- LOGIN / REGISTER VIEW (Optional / Hidden in Login-Free Mode) -->
    <div id="authView" class="auth-card" style="display:none;">
      <div style="text-align:center; margin-bottom:14px;">
        <div style="font-size:1.15rem; font-weight:900; color:#fde047;">🔊 44-Sound Wall लॉगिन एवं नया अकाउंट</div>
        <div style="font-size:0.8rem; color:#94a3b8; margin-top:4px;">अकाउंट बनाने के बाद Admin Approval मिलने पर ही Sound Wall खुलेगा।</div>
      </div>
      <div class="tabs">
        <button type="button" class="tab-btn active" id="tabLoginBtn" onclick="switchAuthTab('login')">🔑 Login करें</button>
        <button type="button" class="tab-btn" id="tabRegBtn" onclick="switchAuthTab('register')">📝 नया अकाउंट बनाएं</button>
      </div>

      <form id="loginForm" onsubmit="submitLogin(event)">
        <div class="field"><label>Login ID</label><input type="text" id="loginIdInput" required placeholder="अपनी Login ID लिखें"></div>
        <div class="field"><label>Password</label><input type="password" id="loginPassInput" required placeholder="अपना Password लिखें"></div>
        <button type="submit" class="submit-btn">🔓 Login करके Sound Wall खोलें</button>
      </form>

      <form id="registerForm" style="display:none;" onsubmit="submitRegister(event)">
        <div class="field"><label>पूरा नाम (Full Name)</label><input type="text" id="regNameInput" required placeholder="जैसे: रमेश कुमार"></div>
        <div class="field"><label>मोबाइल नंबर (10 अंक)</label><input type="tel" id="regMobileInput" required maxlength="10" placeholder="10 अंकों का मोबाइल नंबर"></div>
        <div class="field"><label>जनपद (District)</label><input type="text" id="regDistrictInput" placeholder="जैसे: Lucknow"></div>
        <div class="field"><label>नई Login ID चुनें (अंग्रेजी अक्षर/अंक)</label><input type="text" id="regLoginIdInput" required placeholder="जैसे: ramesh123"></div>
        <div class="field"><label>पासवर्ड बनाएं (कम से कम 4 अक्षर)</label><input type="password" id="regPassInput" required minlength="4" placeholder="अपना पासवर्ड लिखें"></div>
        <button type="submit" class="submit-btn" style="background:linear-gradient(135deg,#0284c7,#4f46e5);">📝 अकाउंट बनाएं (Approval के लिए भेजें)</button>
      </form>

      <div id="authMsg" class="msg-box"></div>
    </div>

    <!-- ADMIN PANEL VIEW -->
    <div id="adminView" class="auth-card" style="display:${isAdminMode ? 'block' : 'none'}; max-width:960px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <h2 style="margin:0; color:#fde047;">🛡️ Admin Approval Panel — Sound Wall</h2>
        <button type="button" class="pill-btn primary" onclick="exitAdminView()">⬅️ Sound Wall पर वापस जाएं</button>
      </div>
      <div id="adminPinBox" style="margin-top:16px;">
        <div class="field"><label>Admin PIN डालें (जैसे: SCERT2026)</label><input type="password" id="adminPinInput" placeholder="Admin PIN लिखें"></div>
        <button type="button" class="submit-btn" onclick="verifyAdminPin()">🔓 Admin Panel खोलें</button>
        <div id="adminMsg" class="msg-box"></div>
      </div>
      <div id="adminDashboardBox" style="display:none; margin-top:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding:10px 14px; background:#1e293b; border-radius:12px;">
          <div>
            <strong>पोर्टल स्थिति:</strong> <span id="portalStateLabel" style="font-weight:900;">ON</span>
          </div>
          <div style="display:flex; gap:8px;">
            <button type="button" id="togglePortalBtn" class="pill-btn primary" onclick="togglePortalState()">🔄 ON / OFF बदलें</button>
            <button type="button" class="pill-btn" onclick="loadAdminUsers()">♻️ Refresh लिस्ट</button>
          </div>
        </div>
        <div style="overflow-x:auto;">
          <table class="admin-table">
            <thead>
              <tr><th>नाम</th><th>Login ID</th><th>मोबाइल</th><th>जनपद</th><th>स्थिति</th><th>कार्रवाई (Action)</th></tr>
            </thead>
            <tbody id="adminUsersTbody"></tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- PROTECTED SOUND WALL VIEW (ONLY AFTER APPROVAL) -->
    <div id="soundWallView" class="protected-area" style="display:none;">
      <div style="background:rgba(16,185,129,0.14); border:1.5px solid #10b981; border-radius:12px; padding:8px 14px; margin-bottom:14px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; font-size:0.84rem;">
        <span>🛡️ <strong>View-Only Protected Mode:</strong> डाउनलोड, प्रिंट व स्क्रीनशॉट सुरक्षा सक्रिय है।</span>
        <span style="color:#fde047; font-weight:800;">44 IPA English Sounds</span>
      </div>

      <div class="wall-controls">
        <div class="filter-row">
          <button type="button" class="f-btn active" onclick="setWallFilter('all', this)">All (44)</button>
          <button type="button" class="f-btn" onclick="setWallFilter('short-vowel', this)">Short Vowels (7)</button>
          <button type="button" class="f-btn" onclick="setWallFilter('long-vowel', this)">Long Vowels (5)</button>
          <button type="button" class="f-btn" onclick="setWallFilter('diphthong', this)">Diphthongs (8)</button>
          <button type="button" class="f-btn" onclick="setWallFilter('consonant', this)">Consonants (24)</button>
        </div>
        <input type="text" class="search-box" id="wallSearchInput" placeholder="🔍 शब्द या IPA खोजें..." oninput="renderWallGrid()">
      </div>

      <div class="wall-split">
        <div class="sound-grid" id="wallSoundGrid"></div>
        <div class="detail-panel" id="wallDetailPanel">
          <div class="detail-hero">
            <div>
              <div class="detail-ipa" id="dIpa">/æ/</div>
              <div id="dName" style="font-weight:800; color:#e2e8f0;"></div>
              <div id="dWord" style="color:#38bdf8; font-weight:800; margin-top:4px;"></div>
            </div>
            <button type="button" class="listen-btn" onclick="speakCurrentPhoneme()">🔊 सुनें (Listen)</button>
          </div>
          <div style="margin-top:10px; font-weight:900; color:#6ee7b7; font-size:0.9rem;">📖 उच्चारण विधि (Hindi)</div>
          <div id="dHindiSteps"></div>
          <div style="margin-top:12px; font-weight:900; color:#38bdf8; font-size:0.9rem;">🇬🇧 Pronunciation Guide (English)</div>
          <div id="dEngSteps"></div>
        </div>
      </div>
    </div>
  </div>

  <script>
    let wallPhonemes = [];
    let wallFilter = 'all';
    let selectedPhoneme = null;
    let currentUser = null;
    let adminToken = sessionStorage.getItem('sw_admin_token') || '';
    let portalEnabled = ${isEnabled ? 'true' : 'false'};

    // Anti-screenshot & anti-download keyboard & focus guards
    function triggerBlurShield() {
      const sw = document.getElementById('soundWallView');
      if (sw && sw.style.display !== 'none') {
        sw.classList.add('blurred');
        document.getElementById('blurShield').classList.add('active');
      }
    }
    function restoreFromShield() {
      const sw = document.getElementById('soundWallView');
      if (sw) sw.classList.remove('blurred');
      document.getElementById('blurShield').classList.remove('active');
    }
    window.addEventListener('blur', triggerBlurShield);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) triggerBlurShield();
    });
    document.addEventListener('keydown', (e) => {
      const k = (e.key || '').toLowerCase();
      if (e.key === 'PrintScreen' || k === 'printscreen') {
        e.preventDefault();
        triggerBlurShield();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText('Protected SCERT UP Sound Wall').catch(() => {});
        }
        return false;
      }
      if ((e.ctrlKey || e.metaKey) && ['s', 'p', 'u', 'c', 'x'].includes(k)) {
        e.preventDefault();
        return false;
      }
      if (e.key === 'F12' || ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i', 'j', 'c', 's'].includes(k))) {
        e.preventDefault();
        return false;
      }
    });
    document.addEventListener('keyup', (e) => {
      if (e.key === 'PrintScreen') {
        triggerBlurShield();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText('Protected SCERT UP Sound Wall').catch(() => {});
        }
      }
    });

    function switchAuthTab(tab) {
      document.getElementById('loginForm').style.display = tab === 'login' ? 'block' : 'none';
      document.getElementById('registerForm').style.display = tab === 'register' ? 'block' : 'none';
      document.getElementById('tabLoginBtn').classList.toggle('active', tab === 'login');
      document.getElementById('tabRegBtn').classList.toggle('active', tab === 'register');
      setAuthMsg('', '');
    }

    function setAuthMsg(cls, text) {
      const el = document.getElementById('authMsg');
      el.className = 'msg-box' + (cls ? ' ' + cls : '');
      el.textContent = text;
    }

    function submitRegister(e) {
      e.preventDefault();
      setAuthMsg('warn', '⏳ अकाउंट बनाया जा रहा है...');
      fetch('/api/soundwall/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: document.getElementById('regNameInput').value,
          mobile: document.getElementById('regMobileInput').value,
          district: document.getElementById('regDistrictInput').value,
          loginId: document.getElementById('regLoginIdInput').value,
          password: document.getElementById('regPassInput').value
        })
      }).then(r => r.json()).then(res => {
        if (res.ok) {
          setAuthMsg('ok', res.message);
          document.getElementById('registerForm').reset();
        } else {
          setAuthMsg('err', res.error || 'Registration failed');
        }
      }).catch(() => setAuthMsg('err', 'सर्वर से संपर्क नहीं हो पाया।'));
    }

    function submitLogin(e) {
      e.preventDefault();
      setAuthMsg('warn', '⏳ लॉगिन जाँच हो रही है...');
      fetch('/api/soundwall/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          loginId: document.getElementById('loginIdInput').value,
          password: document.getElementById('loginPassInput').value
        })
      }).then(r => r.json()).then(res => {
        if (res.ok && res.token) {
          sessionStorage.setItem('sw_user_token', res.token);
          loadProtectedSoundWall(res.token);
        } else {
          setAuthMsg(res.status === 'pending' ? 'warn' : 'err', res.error || 'Login failed');
        }
      }).catch(() => setAuthMsg('err', 'सर्वर से संपर्क नहीं हो पाया।'));
    }

    function loadPublicSoundWall() {
      fetch('/api/soundwall/public-data')
        .then(r => r.json())
        .then(res => {
          if (!res.ok) {
            document.getElementById('portalOffView').style.display = 'block';
            return;
          }
          currentUser = { name: 'SCERT UP', loginId: 'Guest', mobile: 'View-Only' };
          wallPhonemes = res.phonemes || [];
          document.getElementById('authView').style.display = 'none';
          document.getElementById('adminView').style.display = 'none';
          document.getElementById('portalOffView').style.display = 'none';
          document.getElementById('soundWallView').style.display = 'block';
          document.getElementById('logoutBtn').style.display = 'none';
          document.getElementById('userWelcomeChip').textContent = '• Direct Open (Login-Free)';
          applyWatermark();
          renderWallGrid();
          if (wallPhonemes.length) selectWallPhoneme(wallPhonemes[0]);
        });
    }

    function loadProtectedSoundWall(token) {
      fetch('/api/soundwall/data?token=' + encodeURIComponent(token))
        .then(r => r.json())
        .then(res => {
          if (!res.ok) {
            sessionStorage.removeItem('sw_user_token');
            return;
          }
          currentUser = res.user;
          wallPhonemes = res.phonemes || [];
          document.getElementById('authView').style.display = 'none';
          document.getElementById('adminView').style.display = 'none';
          document.getElementById('portalOffView').style.display = 'none';
          document.getElementById('soundWallView').style.display = 'block';
          document.getElementById('logoutBtn').style.display = 'inline-flex';
          document.getElementById('userWelcomeChip').textContent = '• ' + currentUser.name + ' (' + currentUser.loginId + ')';
          applyWatermark();
          renderWallGrid();
          if (wallPhonemes.length) selectWallPhoneme(wallPhonemes[0]);
        });
    }

    function applyWatermark() {
      if (!currentUser) return;
      const overlay = document.getElementById('watermarkOverlay');
      const grid = document.getElementById('wmGrid');
      const stamp = currentUser.name + ' • ID:' + currentUser.loginId + ' • ' + currentUser.mobile;
      grid.innerHTML = Array(18).fill('<div class="wm-item">' + escHtml(stamp) + '</div>').join('');
      overlay.style.display = 'block';
    }

    function logoutUser() {
      sessionStorage.removeItem('sw_user_token');
      currentUser = null;
      document.getElementById('soundWallView').style.display = 'none';
      document.getElementById('watermarkOverlay').style.display = 'none';
      document.getElementById('logoutBtn').style.display = 'none';
      document.getElementById('userWelcomeChip').textContent = '';
      document.getElementById('authView').style.display = portalEnabled ? 'block' : 'none';
      document.getElementById('portalOffView').style.display = portalEnabled ? 'none' : 'block';
    }

    function escHtml(s) {
      return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function setWallFilter(type, btn) {
      wallFilter = type;
      document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      renderWallGrid();
    }

    function renderWallGrid() {
      const q = (document.getElementById('wallSearchInput').value || '').trim().toLowerCase();
      const filtered = wallPhonemes.filter(p => {
        if (wallFilter !== 'all' && p.type !== wallFilter) return false;
        if (q && !(p.word.toLowerCase().includes(q) || p.ipa.toLowerCase().includes(q) || (p.hindiName || '').toLowerCase().includes(q))) return false;
        return true;
      });
      const grid = document.getElementById('wallSoundGrid');
      grid.innerHTML = '';
      filtered.forEach(p => {
        const div = document.createElement('div');
        div.className = 's-tile' + (selectedPhoneme && selectedPhoneme.id === p.id ? ' selected' : '');
        div.innerHTML = '<div class="s-type">' + escHtml(p.type.replace('-', ' ')) + '</div><div class="s-ipa">' + escHtml(p.ipa) + '</div><div class="s-word">' + escHtml(p.word) + '</div>';
        div.onclick = () => {
          selectWallPhoneme(p);
          speakCurrentPhoneme();
        };
        grid.appendChild(div);
      });
    }

    function selectWallPhoneme(p) {
      selectedPhoneme = p;
      renderWallGrid();
      document.getElementById('dIpa').textContent = p.ipa;
      document.getElementById('dName').textContent = p.hindiName || '';
      document.getElementById('dWord').textContent = 'Key Word: ' + p.word + '  |  Examples: ' + (p.hindiExample || '');
      const hLines = String(p.hindiGuide || '').split('\\n').map(s => s.trim()).filter(Boolean);
      document.getElementById('dHindiSteps').innerHTML = hLines.map(l => '<div class="guide-line">' + escHtml(l) + '</div>').join('');
      const engRows = [
        ['Sound Type', p.manner],
        ['Lips', p.lips],
        ['Tongue', p.tongue],
        ['Vocal Cords', p.voiced ? 'Voiced (vocal cords vibrate)' : 'Unvoiced (air stream only)'],
        ['Tip', p.tip]
      ].filter(r => r[1]);
      document.getElementById('dEngSteps').innerHTML = engRows.map(r => '<div class="eng-line"><strong>' + r[0] + ':</strong> ' + escHtml(r[1]) + '</div>').join('');
    }

    function speakCurrentPhoneme() {
      if (!selectedPhoneme || !window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(selectedPhoneme.word);
      u.lang = 'en-GB';
      u.rate = 0.82;
      window.speechSynthesis.speak(u);
    }

    // Admin Panel Functions
    function openAdminGate() {
      document.getElementById('authView').style.display = 'none';
      document.getElementById('portalOffView').style.display = 'none';
      document.getElementById('soundWallView').style.display = 'none';
      document.getElementById('adminView').style.display = 'block';
      if (adminToken) {
        document.getElementById('adminPinBox').style.display = 'none';
        document.getElementById('adminDashboardBox').style.display = 'block';
        loadAdminUsers();
      }
    }

    function exitAdminView() {
      document.getElementById('adminView').style.display = 'none';
      if (portalEnabled) {
        loadPublicSoundWall();
      } else {
        document.getElementById('portalOffView').style.display = 'block';
      }
    }

    function verifyAdminPin() {
      const pin = document.getElementById('adminPinInput').value;
      const msg = document.getElementById('adminMsg');
      fetch('/api/soundwall/admin-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin })
      }).then(r => r.json()).then(res => {
        if (res.ok && res.adminToken) {
          adminToken = res.adminToken;
          sessionStorage.setItem('sw_admin_token', adminToken);
          document.getElementById('adminPinBox').style.display = 'none';
          document.getElementById('adminDashboardBox').style.display = 'block';
          loadAdminUsers();
        } else {
          msg.className = 'msg-box err';
          msg.textContent = res.error || 'Wrong PIN';
        }
      });
    }

    function loadAdminUsers() {
      fetch('/api/soundwall/admin/users?adminToken=' + encodeURIComponent(adminToken))
        .then(r => r.json())
        .then(res => {
          if (!res.ok) {
            adminToken = '';
            sessionStorage.removeItem('sw_admin_token');
            document.getElementById('adminPinBox').style.display = 'block';
            document.getElementById('adminDashboardBox').style.display = 'none';
            return;
          }
          portalEnabled = res.enabled;
          document.getElementById('portalStateLabel').textContent = res.enabled ? '🟢 ON (चालू)' : '🔴 OFF (बंद)';
          const tbody = document.getElementById('adminUsersTbody');
          if (!res.users.length) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:#94a3b8;">अभी कोई यूज़र रजिस्टर्ड नहीं है।</td></tr>';
            return;
          }
          tbody.innerHTML = res.users.map(u => {
            const bClass = u.status === 'approved' ? 'b-approved' : (u.status === 'rejected' ? 'b-rejected' : 'b-pending');
            return '<tr>' +
              '<td>' + escHtml(u.name) + '</td>' +
              '<td><strong>' + escHtml(u.loginId) + '</strong></td>' +
              '<td>' + escHtml(u.mobile) + '</td>' +
              '<td>' + escHtml(u.district) + '</td>' +
              '<td><span class="badge ' + bClass + '">' + escHtml(u.status.toUpperCase()) + '</span></td>' +
              '<td>' +
                '<button type="button" class="act-btn" style="background:#16a34a;color:#fff;" onclick="adminUserAction(\\'' + escHtml(u.loginId) + '\\',\\'approved\\')">✅ Approve</button>' +
                '<button type="button" class="act-btn" style="background:#d97706;color:#fff;" onclick="adminUserAction(\\'' + escHtml(u.loginId) + '\\',\\'rejected\\')">❌ Reject</button>' +
                '<button type="button" class="act-btn" style="background:#dc2626;color:#fff;" onclick="adminUserAction(\\'' + escHtml(u.loginId) + '\\',\\'delete\\')">🗑️ Delete</button>' +
              '</td>' +
            '</tr>';
          }).join('');
        });
    }

    function adminUserAction(loginId, action) {
      fetch('/api/soundwall/admin/update-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminToken, loginId, action })
      }).then(r => r.json()).then(res => {
        if (res.ok) loadAdminUsers();
      });
    }

    function togglePortalState() {
      fetch('/api/soundwall/admin/toggle-portal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminToken, enabled: !portalEnabled })
      }).then(r => r.json()).then(res => {
        if (res.ok) loadAdminUsers();
      });
    }

    // Auto-open Sound Wall directly (unless ?mode=admin or /sound-wall-login)
    const isLoginPanelMode = ${isLoginPanelMode ? 'true' : 'false'};
    (function init() {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('mode') === 'admin') {
        openAdminGate();
        return;
      }
      if (isLoginPanelMode) {
        const savedToken = sessionStorage.getItem('sw_user_token');
        if (savedToken && portalEnabled) {
          loadProtectedSoundWall(savedToken);
        } else if (portalEnabled) {
          document.getElementById('authView').style.display = 'block';
        } else {
          document.getElementById('portalOffView').style.display = 'block';
        }
        return;
      }
      if (portalEnabled) {
        loadPublicSoundWall();
      } else {
        document.getElementById('portalOffView').style.display = 'block';
      }
    })();
  </script>
</body>
</html>`;
}

module.exports = { handle };
