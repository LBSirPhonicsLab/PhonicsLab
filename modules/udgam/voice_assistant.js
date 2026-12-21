/**
 * 🎙️ UDGAM Dashboard – Intelligent Hindi & English AI Voice & Q&A Assistant
 * State-of-the-art Web Speech Recognition & Natural Language Voice Knowledge Engine
 * 
 * Features:
 *   - 🧠 Smart Q&A Knowledge Engine (Can answer questions about 129 innovations, 1522 teachers, 75 districts)
 *   - 🖥️ Instant Visual AI Answer Card on Screen
 *   - 🔊 Dual-Voice TTS Audio Response (Native Hindi with automatic English/Hinglish TTS fallback for Windows)
 *   - 🎯 Robust Speech Recognition & NLP Intent Parser
 *   - 🎛️ Complete ON / OFF Voice Control Toggle with persistent memory.
 */

(function () {
  'use strict';

  // Check Web Speech API Support
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const isSpeechSupported = !!SpeechRecognition;

  // Voice Feature Master ON / OFF State (Saved in localStorage)
  let isVoiceEnabled = localStorage.getItem('udgam_voice_enabled') !== 'false';

  // Audio Context for UI Sound Chimes
  let audioCtx = null;
  function getAudioContext() {
    if (!audioCtx) {
      const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
      if (AudioCtxClass) audioCtx = new AudioCtxClass();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playSoundChime(type) {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'start') {
        // Rising two-tone chime (Listening...)
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === 'success') {
        // Pleasant success chord
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (type === 'error') {
        // Low double-beep
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.setValueAtTime(220, now + 0.1);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (e) {}
  }

  // Preload Available TTS Voices with Female Voice Priority
  let availableVoices = [];
  let preferredVoiceGender = localStorage.getItem('udgam_voice_gender') || 'female';

  function loadVoices() {
    if (!window.speechSynthesis) return;
    try {
      availableVoices = window.speechSynthesis.getVoices() || [];
    } catch (e) {}
  }
  if (window.speechSynthesis) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  // Find Best Available Voice (Prioritizing Natural Female Voice)
  function getBestVoice() {
    loadVoices();
    if (!availableVoices || !availableVoices.length) return null;

    const isFemalePreferred = (preferredVoiceGender === 'female');

    const femaleHindiNames = ['kalpana', 'swara', 'lekha', 'priya', 'kavita', 'shreya', 'ananya', 'aditi', 'female', 'mahila'];
    const femaleEngIndianNames = ['heera', 'neerja', 'veena', 'female', 'woman'];
    const femaleGlobalNames = ['zira', 'jenny', 'aria', 'ava', 'samantha', 'victoria', 'karen', 'moira', 'fiona', 'hazel', 'susan', 'female', 'woman'];
    const maleNames = ['hemant', 'madhur', 'ravi', 'david', 'mark', 'george', 'male', 'man', 'kumar'];

    if (isFemalePreferred) {
      // 1. Genuine Hindi Female Voice (Microsoft Kalpana, Swara, Google हिन्दी)
      let v = availableVoices.find(voice => {
        const lang = voice.lang.toLowerCase();
        const name = voice.name.toLowerCase();
        const isHi = lang.startsWith('hi') || name.includes('hindi') || name.includes('हिन्दी');
        if (!isHi) return false;
        const isExplicitFemale = femaleHindiNames.some(f => name.includes(f));
        const isExplicitMale = maleNames.some(m => name.includes(m));
        return isExplicitFemale || (!isExplicitMale && name.includes('google'));
      });
      if (v) return { voice: v, isHindi: true, isFemale: true };

      // 2. Any other Hindi voice (if only Hemant is installed, we tune pitch up into feminine tone)
      v = availableVoices.find(voice => voice.lang.toLowerCase().startsWith('hi') || voice.name.toLowerCase().includes('hindi'));
      if (v) return { voice: v, isHindi: true, isFemale: true };

      // 3. Indian English Female Voice (en-IN: Microsoft Heera, Neerja)
      v = availableVoices.find(voice => {
        const lang = voice.lang.toLowerCase();
        const name = voice.name.toLowerCase();
        const isEnIn = lang === 'en-in' || lang.includes('en_in');
        if (!isEnIn) return false;
        return femaleEngIndianNames.some(f => name.includes(f)) || !maleNames.some(m => name.includes(m));
      });
      if (v) return { voice: v, isHindi: false, isFemale: true };

      // 4. Global English Female Voice (Microsoft Zira, Jenny, Aria, Samantha)
      v = availableVoices.find(voice => {
        const name = voice.name.toLowerCase();
        return femaleGlobalNames.some(f => name.includes(f));
      });
      if (v) return { voice: v, isHindi: false, isFemale: true };

      // 5. Fallback to default voice
      v = availableVoices.find(voice => voice.default) || availableVoices[0];
      return { voice: v, isHindi: false, isFemale: true };
    } else {
      // Male Voice Preference
      let v = availableVoices.find(voice => {
        const lang = voice.lang.toLowerCase();
        const name = voice.name.toLowerCase();
        return (lang.startsWith('hi') || name.includes('hindi')) && maleNames.some(m => name.includes(m));
      });
      if (v) return { voice: v, isHindi: true, isFemale: false };

      v = availableVoices.find(voice => voice.lang.toLowerCase().startsWith('hi') || voice.name.toLowerCase().includes('hindi'));
      if (v) return { voice: v, isHindi: true, isFemale: false };

      v = availableVoices.find(voice => maleNames.some(m => voice.name.toLowerCase().includes(m)));
      if (v) return { voice: v, isHindi: false, isFemale: false };

      v = availableVoices.find(voice => voice.default) || availableVoices[0];
      return { voice: v, isHindi: false, isFemale: false };
    }
  }

  // Text-To-Speech Output with Female Voice Optimization
  let ttsEnabled = true;
  let activeUtterance = null;

  function speakResponse(hindiText, englishFallback) {
    if (!isVoiceEnabled || !ttsEnabled || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();

      const best = getBestVoice();
      const isHindi = best && best.isHindi;
      const isFemale = best && best.isFemale;
      const voice = best ? best.voice : null;

      // If a native Hindi voice exists, speak Hindi.
      // If only an English voice exists (e.g. Microsoft Zira/Heera), speak English fallback!
      const speechText = isHindi ? hindiText : (englishFallback || hindiText);

      const utterance = new SpeechSynthesisUtterance(speechText);
      activeUtterance = utterance; // Prevent garbage collection bug in Chromium

      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        utterance.lang = isFemale ? 'hi-IN' : 'en-US';
      }

      // Tuned parameters for sweet, natural, friendly female tone:
      if (isFemale) {
        utterance.pitch = 1.18; // Sweet, warm feminine pitch
        utterance.rate = 0.96;  // Clear, natural speaking speed
      } else {
        utterance.pitch = 0.95;
        utterance.rate = 1.0;
      }
      utterance.volume = 1.0;

      utterance.onend = function () {
        activeUtterance = null;
      };
      utterance.onerror = function (e) {
        console.warn("TTS Error:", e);
        activeUtterance = null;
      };

      // Chrome timeout fix after cancel()
      setTimeout(() => {
        try {
          window.speechSynthesis.speak(utterance);
        } catch (err) {}
      }, 70);
    } catch (e) {
      console.warn("TTS Exception:", e);
    }
  }

  // Display Visual AI Answer Card on Screen
  let answerCardTimer = null;
  function showVisualAnswerCard(title, message, details, actionLabel, actionFn) {
    let card = document.getElementById('udgam-voice-answer-card');
    if (!card) {
      card = document.createElement('div');
      card.id = 'udgam-voice-answer-card';
      card.style.cssText = `
        position: fixed;
        top: 24px;
        left: 50%;
        transform: translateX(-50%) translateY(-20px);
        z-index: 100002;
        background: #0f172a;
        color: #ffffff;
        border: 2px solid #38bdf8;
        border-radius: 14px;
        padding: 14px 20px;
        box-shadow: 0 16px 36px rgba(0, 0, 0, 0.45);
        display: none;
        align-items: center;
        gap: 14px;
        max-width: 90vw;
        width: auto;
        min-width: 340px;
        backdrop-filter: blur(10px);
        transition: all 0.28s cubic-bezier(0.16, 1, 0.3, 1);
      `;
      document.body.appendChild(card);
    }

    card.innerHTML = `
      <div style="width:42px; height:42px; border-radius:50%; background:linear-gradient(135deg, #0284c7, #0e3860); color:#38bdf8; display:flex; align-items:center; justify-content:center; font-size:1.3rem; flex-shrink:0; border:2px solid #38bdf8; box-shadow:0 0 12px rgba(56,189,248,0.5);">
        <i class="fa-solid fa-robot fa-bounce"></i>
      </div>
      <div style="flex:1; display:flex; flex-direction:column; gap:2px;">
        <div style="display:flex; align-items:center; gap:8px;">
          <span style="font-size:0.8rem; font-weight:800; color:#38bdf8; text-transform:uppercase; letter-spacing:0.5px;">${title || 'UDGAM AI सहायक'}</span>
          <span style="font-size:0.68rem; background:rgba(34,197,94,0.2); color:#4ade80; border:1px solid #22c55e; padding:1px 6px; border-radius:4px; font-weight:700;">उत्तर उपलब्ध</span>
        </div>
        <div style="font-size:0.92rem; font-weight:800; color:#ffffff; line-height:1.35;">${message}</div>
        ${details ? `<div style="font-size:0.78rem; color:#94a3b8; margin-top:3px; line-height:1.3;">${details}</div>` : ''}
      </div>
      <div style="display:flex; align-items:center; gap:8px; margin-left:6px;">
        ${actionLabel && actionFn ? `
          <button id="voice-answer-card-action" style="background:#0284c7; color:#fff; border:none; padding:7px 14px; border-radius:6px; font-weight:800; font-size:0.75rem; cursor:pointer; white-space:nowrap; box-shadow:0 2px 6px rgba(2,132,199,0.4);">
            ${actionLabel}
          </button>
        ` : ''}
        <button onclick="document.getElementById('udgam-voice-answer-card').style.display='none'" style="background:transparent; border:none; color:#94a3b8; font-size:1.1rem; cursor:pointer; padding:4px;">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    `;

    if (actionLabel && actionFn) {
      const btn = card.querySelector('#voice-answer-card-action');
      if (btn) btn.onclick = actionFn;
    }

    card.style.display = 'flex';
    setTimeout(() => {
      card.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);

    if (answerCardTimer) clearTimeout(answerCardTimer);
    answerCardTimer = setTimeout(() => {
      card.style.transform = 'translateX(-50%) translateY(-20px)';
      setTimeout(() => { card.style.display = 'none'; }, 280);
    }, 6500);
  }

  // =========================================================================
  // 📋 ON-SCREEN VOICE RESULTS & COMPLETE LIST MODAL (उनकी सूची व परिणाम)
  // =========================================================================
  let lastVoiceResultConfig = null;

  function findSchoolForTeacher(teacherName, district) {
    if (!window.UDGAM_DATA || !window.UDGAM_DATA.teacher_db) return '';
    const cleanName = (teacherName || '').toLowerCase().trim();
    const cleanDist = (district || '').toLowerCase().trim();
    const match = window.UDGAM_DATA.teacher_db.find(t => {
      const tn = (t.name || '').toLowerCase().trim();
      const td = (t.district || '').toLowerCase().trim();
      return (tn.includes(cleanName) || cleanName.includes(tn)) && (!cleanDist || td.includes(cleanDist) || cleanDist.includes(td));
    });
    return match ? (match.school || '') : '';
  }

  function findTeacherDetails(teacherName, district) {
    if (!window.UDGAM_DATA || !window.UDGAM_DATA.teacher_db) return null;
    const cleanName = (teacherName || '').toLowerCase().trim();
    const cleanDist = (district || '').toLowerCase().trim();
    return window.UDGAM_DATA.teacher_db.find(t => {
      const tn = (t.name || '').toLowerCase().trim();
      const td = (t.district || '').toLowerCase().trim();
      return (tn.includes(cleanName) || cleanName.includes(tn)) && (!cleanDist || td.includes(cleanDist) || cleanDist.includes(td));
    }) || null;
  }

  function showVoiceResultsModal(config) {
    if (!config) return;
    lastVoiceResultConfig = config;

    let backdrop = document.getElementById('udgam-voice-results-backdrop');
    let modal = document.getElementById('udgam-voice-results-modal');

    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'udgam-voice-results-backdrop';
      backdrop.style.cssText = `
        position: fixed;
        top: 0; left: 0;
        width: 100vw; height: 100vh;
        background: rgba(15, 23, 42, 0.65);
        backdrop-filter: blur(5px);
        z-index: 100004;
        display: none;
        opacity: 0;
        transition: opacity 0.22s ease;
      `;
      backdrop.onclick = closeVoiceResultsModal;
      document.body.appendChild(backdrop);
    }

    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'udgam-voice-results-modal';
      modal.style.cssText = `
        position: fixed;
        top: 50%; left: 50%;
        transform: translate(-50%, -50%) scale(0.95);
        z-index: 100005;
        background: #ffffff;
        border-radius: 16px;
        box-shadow: 0 25px 60px rgba(0, 0, 0, 0.45);
        border: 2px solid #0284c7;
        width: 92vw;
        max-width: 880px;
        height: 86vh;
        max-height: 86vh;
        display: none;
        flex-direction: column;
        overflow: hidden;
        opacity: 0;
        transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        font-family: inherit;
      `;
      document.body.appendChild(modal);
    }

    const queryText = config.query || config.title || 'वॉइस परिणाम';
    const answerHindi = config.hindi || '';
    const answerDetails = config.details || '';
    const listTitle = config.listTitle || config.title || 'परिणाम सूची';
    const listType = config.listType || 'innovations';
    const districtName = config.district || '';

    // Normalize dataset
    let innovations = config.innovations || (listType === 'innovations' ? (config.items || []) : []);
    let teachers = config.teachers || (listType === 'teachers' ? (config.items || []) : []);
    let activeTab = (innovations && innovations.length > 0) ? 'innovations' : (teachers && teachers.length > 0 ? 'teachers' : 'single');

    let totalCount = 0;
    if (listType === 'single_teacher') totalCount = 1;
    else if (activeTab === 'innovations') totalCount = innovations.length;
    else if (activeTab === 'teachers') totalCount = teachers.length;
    else if (config.items) totalCount = config.items.length;

    modal.innerHTML = `
      <!-- 1. Header Bar -->
      <div style="background: linear-gradient(135deg, #0e3860, #0284c7); padding: 13px 20px; color: #ffffff; display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; border-bottom: 2px solid #38bdf8;">
        <div style="display: flex; align-items: center; gap: 12px; min-width: 0;">
          <div style="width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,0.18); border: 2px solid #38bdf8; display: flex; align-items: center; justify-content: center; font-size: 1.25rem; flex-shrink: 0; box-shadow: 0 0 12px rgba(56,189,248,0.5);">
            <i class="fa-solid fa-list-check"></i>
          </div>
          <div style="min-width: 0;">
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <span style="font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.5px; background: rgba(56,189,248,0.25); color: #e0f2fe; border: 1px solid #38bdf8; padding: 2px 8px; border-radius: 12px; font-weight: 800;">
                🎙️ वॉयस परिणाम सूची
              </span>
              <span id="voice-modal-count-pill" style="background: #22c55e; color: #ffffff; font-size: 0.72rem; font-weight: 800; padding: 2px 8px; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.2);">
                ${totalCount} परिणाम मिले
              </span>
            </div>
            <div style="font-size: 1.05rem; font-weight: 800; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 2px;">
              ${listTitle}
            </div>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 8px; flex-shrink: 0;">
          <button id="voice-modal-jump-table" title="मुख्य तालिका में देखें" style="background: rgba(255,255,255,0.18); border: 1px solid rgba(255,255,255,0.35); color: #ffffff; padding: 6px 12px; border-radius: 8px; font-size: 0.78rem; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 6px; transition: background 0.2s;">
            <i class="fa-solid fa-table-list"></i> <span class="hide-mobile">तालिका में देखें</span>
          </button>
          <button id="voice-modal-close-x" style="background: transparent; border: none; color: #ffffff; font-size: 1.4rem; cursor: pointer; opacity: 0.9; padding: 4px 6px; line-height: 1;" title="बंद करें (Esc)">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>

      <!-- 2. AI Spoken Answer Summary Card -->
      <div style="background: #f0f9ff; border-bottom: 1px solid #bae6fd; padding: 12px 20px; display: flex; align-items: flex-start; gap: 12px; flex-shrink: 0;">
        <div style="width: 32px; height: 32px; border-radius: 50%; background: #0284c7; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 1rem; flex-shrink: 0; margin-top: 1px;">
          <i class="fa-solid fa-volume-high"></i>
        </div>
        <div style="flex: 1;">
          <div style="font-size: 0.92rem; font-weight: 800; color: #0e3860; line-height: 1.4;">
            ${answerHindi}
          </div>
          ${answerDetails ? `<div style="font-size: 0.78rem; color: #475569; margin-top: 3px; font-weight: 600;">${answerDetails}</div>` : ''}
        </div>
      </div>

      <!-- 3. Search Bar & Tab Navigation -->
      <div style="padding: 10px 20px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; flex-shrink: 0;">
        <div style="position: relative; flex: 1; min-width: 240px;">
          <i class="fa-solid fa-magnifying-glass" style="position: absolute; left: 10px; top: 50%; transform: translateY(-50%); color: #94a3b8; font-size: 0.82rem;"></i>
          <input type="text" id="voice-results-inner-search" placeholder="इस सूची में खोजें (नाम, विद्यालय, नवाचार शीर्षक)..." style="width: 100%; padding: 7px 12px 7px 32px; border-radius: 6px; border: 1px solid #cbd5e1; font-size: 0.82rem; outline: none; background: #ffffff;">
        </div>
        <div id="voice-results-tabs-wrap" style="display: flex; align-items: center; gap: 6px;">
          ${(listType === 'district_combined' || (innovations && innovations.length > 0 && teachers && teachers.length > 0)) ? `
            <button id="tab-btn-innovations" style="background: ${activeTab === 'innovations' ? '#0284c7' : '#f1f5f9'}; color: ${activeTab === 'innovations' ? '#fff' : '#475569'}; border: 1px solid #cbd5e1; padding: 5px 12px; border-radius: 6px; font-size: 0.76rem; font-weight: 700; cursor: pointer;">
              🟢 अपलोडेड नवाचार (${(innovations || []).length})
            </button>
            <button id="tab-btn-teachers" style="background: ${activeTab === 'teachers' ? '#0284c7' : '#f1f5f9'}; color: ${activeTab === 'teachers' ? '#fff' : '#475569'}; border: 1px solid #cbd5e1; padding: 5px 12px; border-radius: 6px; font-size: 0.76rem; font-weight: 700; cursor: pointer;">
              👥 पंजीकृत शिक्षक (${(teachers || []).length})
            </button>
          ` : ''}
        </div>
      </div>

      <!-- 4. Scrollable List Body -->
      <div id="voice-results-scroll-container" style="flex: 1; overflow-y: auto; padding: 14px 20px; display: flex; flex-direction: column; gap: 10px; background: #f8fafc;">
        <!-- Injected via renderInnerList() -->
      </div>

      <!-- 5. Footer -->
      <div style="padding: 10px 20px; background: #ffffff; border-top: 1px solid #e2e8f0; display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; flex-wrap: wrap; gap: 10px;">
        <div style="font-size: 0.75rem; color: #64748b;">
          💡 किसी भी नवाचार के <strong>"डैशबोर्ड में देखें ↗"</strong> बटन पर क्लिक करके मुख्य तालिका में उस पंक्ति को हाइलाइट देख सकते हैं।
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <button id="voice-modal-close-bottom" style="background: #f1f5f9; color: #475569; border: 1px solid #cbd5e1; padding: 6px 16px; border-radius: 6px; font-size: 0.8rem; font-weight: 700; cursor: pointer;">
            बंद करें
          </button>
        </div>
      </div>
    `;

    // Inner List Rendering Engine
    function renderInnerList(filterText = '') {
      const container = modal.querySelector('#voice-results-scroll-container');
      const countPill = modal.querySelector('#voice-modal-count-pill');
      if (!container) return;

      const q = (filterText || '').toLowerCase().trim();

      // CASE A: SINGLE TEACHER PROFILE
      if (listType === 'single_teacher') {
        const inn = config.innovation;
        const tch = config.teacher || findTeacherDetails(inn ? inn.teacher_name : '', inn ? inn.district : '');
        const name = (inn ? inn.teacher_name : (tch ? tch.name : 'शिक्षक'));
        const dist = (inn ? inn.district : (tch ? tch.district : 'उत्तर प्रदेश'));
        const school = (tch ? tch.school : findSchoolForTeacher(name, dist)) || 'बेसिक शिक्षा परिषद विद्यालय';
        const tid = (inn ? inn.teacher_id : (tch ? tch.teacher_id : 'UDTEC Pending'));
        const topic = (inn ? inn.main_topic : 'Academic');
        const title = (inn ? inn.innovation_title : 'शिक्षण नवाचार');
        const yt = inn ? inn.youtube_link : '';
        const drive = (inn ? inn.drive_link : (tch ? tch.drive_link : ''));

        container.innerHTML = `
          <div style="background: #ffffff; border: 2px solid #0284c7; border-radius: 12px; padding: 20px; box-shadow: 0 4px 16px rgba(2, 132, 199, 0.15); display: flex; flex-direction: column; gap: 14px;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;">
              <div style="display: flex; align-items: center; gap: 14px;">
                <div style="width: 56px; height: 56px; border-radius: 50%; background: linear-gradient(135deg, #0e3860, #0284c7); color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; font-weight: 800; border: 3px solid #38bdf8;">
                  ${name.charAt(0)}
                </div>
                <div>
                  <div style="font-size: 1.25rem; font-weight: 800; color: #0e3860;">${name}</div>
                  <div style="font-size: 0.85rem; color: #475569; display: flex; align-items: center; gap: 8px; margin-top: 2px;">
                    <span><i class="fa-solid fa-location-dot" style="color: #0284c7;"></i> जनपद: <strong>${dist}</strong></span>
                    ${tid ? `<span>| ID: <strong>${tid}</strong></span>` : ''}
                  </div>
                </div>
              </div>
              <span style="background: #f3e8ff; color: #7e22ce; border: 1.5px solid #d8b4fe; font-weight: 800; font-size: 0.78rem; padding: 4px 12px; border-radius: 16px;">
                📚 ${topic}
              </span>
            </div>

            <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 14px; font-size: 0.85rem; color: #334155;">
              <i class="fa-solid fa-school" style="color: #0284c7; margin-right: 6px;"></i>
              <strong>विद्यालय:</strong> ${school}
            </div>

            <div style="background: #f0fdf4; border: 1.5px solid #86efac; border-radius: 10px; padding: 14px; box-shadow: 0 2px 6px rgba(22, 163, 74, 0.08);">
              <div style="font-size: 0.75rem; font-weight: 800; text-transform: uppercase; color: #16a34a; letter-spacing: 0.5px; margin-bottom: 4px;">
                💡 राज्य स्तरीय नवाचार शीर्षक
              </div>
              <div style="font-size: 1.05rem; font-weight: 800; color: #15803d; line-height: 1.4;">
                ${title}
              </div>
            </div>

            <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-top: 6px;">
              <div style="display: flex; align-items: center; gap: 8px;">
                ${yt ? `
                  <a href="${yt}" target="_blank" style="background: #dc2626; color: #ffffff; text-decoration: none; padding: 8px 16px; border-radius: 8px; font-size: 0.82rem; font-weight: 800; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 2px 6px rgba(220, 38, 38, 0.35);">
                    <i class="fa-brands fa-youtube"></i> यूट्यूब वीडियो देखें
                  </a>
                ` : ''}
                ${drive ? `
                  <a href="${drive}" target="_blank" style="background: #0284c7; color: #ffffff; text-decoration: none; padding: 8px 16px; border-radius: 8px; font-size: 0.82rem; font-weight: 800; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 2px 6px rgba(2, 132, 199, 0.35);">
                    <i class="fa-solid fa-folder-open"></i> ड्राइव प्रोजेक्ट
                  </a>
                ` : ''}
              </div>
              <button onclick="window.selectVoiceResultItem('${dist}', '${name}', '${tid}')" style="background: linear-gradient(135deg, #0e3860, #0284c7); color: #ffffff; border: none; padding: 9px 18px; border-radius: 8px; font-size: 0.82rem; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 3px 8px rgba(14, 56, 96, 0.35);">
                <i class="fa-solid fa-crosshairs"></i> डैशबोर्ड तालिका में हाइलाइट करें ↗
              </button>
            </div>
          </div>
        `;
        return;
      }

      // CASE A2: CHART & GRAPH ANALYTICS HUB
      if (listType === 'chart_analytics') {
        const curChartType = config.chartType || 'bar';
        const mandals = config.mandalBreakdown || [
          { name: 'वाराणसी मंडल', inns: 23, tchs: 224, pct: 100, color: '#16a34a' },
          { name: 'गोरखपुर मंडल', inns: 9, tchs: 62, pct: 39, color: '#0284c7' },
          { name: 'लखनऊ मंडल', inns: 9, tchs: 430, pct: 39, color: '#7c3aed' },
          { name: 'अयोध्या मंडल', inns: 8, tchs: 106, pct: 35, color: '#f59e0b' },
          { name: 'आगरा मंडल', inns: 8, tchs: 71, pct: 35, color: '#0ea5e9' },
          { name: 'आजमगढ़ मंडल', inns: 7, tchs: 94, pct: 30, color: '#ef4444' }
        ];

        container.innerHTML = `
          <div style="background: #ffffff; border: 2px solid #f59e0b; border-radius: 12px; padding: 18px; box-shadow: 0 4px 16px rgba(245, 158, 11, 0.15); display: flex; flex-direction: column; gap: 14px;">
            <!-- Header with Quick Chart Switchers -->
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; border-bottom: 1px solid #fed7aa; padding-bottom: 12px;">
              <div style="display: flex; align-items: center; gap: 10px;">
                <div style="width: 44px; height: 44px; border-radius: 10px; background: linear-gradient(135deg, #f59e0b, #d97706); color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 1.4rem; box-shadow: 0 2px 8px rgba(245, 158, 11, 0.4);">
                  <i class="fa-solid fa-chart-pie"></i>
                </div>
                <div>
                  <div style="font-size: 1.05rem; font-weight: 800; color: #9a3412;">📊 लाइव ग्राफ व तुलनात्मक चार्ट्स</div>
                  <div style="font-size: 0.78rem; color: #78350f; font-weight: 600;">18 मण्डलों व 75 जनपदों का शिक्षक व नवाचार विश्लेषण</div>
                </div>
              </div>

              <!-- Quick Switch Pills -->
              <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                <button onclick="window.highlightChartBox('pie'); closeVoiceResultsModal();" style="background: ${curChartType === 'pie' ? '#f59e0b' : '#fff7ed'}; color: ${curChartType === 'pie' ? '#fff' : '#9a3412'}; border: 1px solid #f59e0b; padding: 5px 10px; border-radius: 6px; font-size: 0.76rem; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 4px;">
                  <i class="fa-solid fa-chart-pie"></i> पाई (Pie)
                </button>
                <button onclick="window.highlightChartBox('bar'); closeVoiceResultsModal();" style="background: ${curChartType === 'bar' ? '#f59e0b' : '#fff7ed'}; color: ${curChartType === 'bar' ? '#fff' : '#9a3412'}; border: 1px solid #f59e0b; padding: 5px 10px; border-radius: 6px; font-size: 0.76rem; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 4px;">
                  <i class="fa-solid fa-chart-column"></i> बार (Bar)
                </button>
                <button onclick="window.highlightChartBox('line'); closeVoiceResultsModal();" style="background: ${curChartType === 'line' ? '#f59e0b' : '#fff7ed'}; color: ${curChartType === 'line' ? '#fff' : '#9a3412'}; border: 1px solid #f59e0b; padding: 5px 10px; border-radius: 6px; font-size: 0.76rem; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 4px;">
                  <i class="fa-solid fa-chart-line"></i> लाइन (Line)
                </button>
                <button onclick="if(typeof window.openChartAnalyticsModal==='function') window.openChartAnalyticsModal(); closeVoiceResultsModal();" style="background: #0284c7; color: #fff; border: none; padding: 5px 12px; border-radius: 6px; font-size: 0.76rem; font-weight: 800; cursor: pointer; display: flex; align-items: center; gap: 5px; box-shadow: 0 2px 6px rgba(2, 132, 199, 0.35);">
                  <i class="fa-solid fa-expand"></i> पूर्ण पैनल ↗
                </button>
              </div>
            </div>

            <!-- Visual Comparison Bars -->
            <div style="display: flex; flex-direction: column; gap: 8px;">
              <div style="font-size: 0.82rem; font-weight: 800; color: #1e3a8a; display: flex; align-items: center; justify-content: space-between;">
                <span>🏛️ शीर्ष मण्डल नवाचार व शिक्षक तुलना (Live Breakdown):</span>
                <span style="font-size: 0.72rem; color: #64748b;">*नवाचार / शिक्षक</span>
              </div>
              ${mandals.map((m, idx) => `
                <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px 12px; display: flex; flex-direction: column; gap: 4px;">
                  <div style="display: flex; align-items: center; justify-content: space-between; font-size: 0.82rem;">
                    <strong style="color: #0e3860; display: flex; align-items: center; gap: 6px;">
                      <span style="background: #0e3860; color: #fff; font-size: 0.68rem; padding: 1px 6px; border-radius: 4px;">#${idx + 1}</span>
                      ${m.name}
                    </strong>
                    <div style="display: flex; align-items: center; gap: 10px; font-size: 0.78rem;">
                      <span style="color: #16a34a; font-weight: 800;">🟢 ${m.inns} नवाचार</span>
                      <span style="color: #0284c7; font-weight: 800;">👥 ${m.tchs} शिक्षक</span>
                    </div>
                  </div>
                  <!-- Visual Progress Bar -->
                  <div style="width: 100%; height: 8px; background: #e2e8f0; border-radius: 4px; overflow: hidden; position: relative;">
                    <div style="width: ${m.pct}%; height: 100%; background: ${m.color}; border-radius: 4px; transition: width 0.6s ease;"></div>
                  </div>
                </div>
              `).join('')}
            </div>

            <!-- Actions Row -->
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-top: 4px; border-top: 1px solid #fed7aa; padding-top: 12px;">
              <button onclick="window.highlightChartBox('${curChartType}'); closeVoiceResultsModal();" style="background: linear-gradient(135deg, #f59e0b, #d97706); color: #ffffff; border: none; padding: 9px 18px; border-radius: 8px; font-size: 0.82rem; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 3px 8px rgba(245, 158, 11, 0.4);">
                <i class="fa-solid fa-chart-column"></i> मुख्य डैशबोर्ड पर लाइव ग्राफ देखें ↗
              </button>
              <button onclick="if(typeof window.openChartAnalyticsModal==='function') window.openChartAnalyticsModal(); closeVoiceResultsModal();" style="background: linear-gradient(135deg, #0e3860, #0284c7); color: #ffffff; border: none; padding: 9px 18px; border-radius: 8px; font-size: 0.82rem; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 3px 8px rgba(14, 56, 96, 0.35);">
                <i class="fa-solid fa-expand"></i> 18 मण्डल व 75 जिला ग्राफ पैनल खोलें ↗
              </button>
            </div>
          </div>
        `;
        return;
      }

      // CASE A3: SMART KNOWLEDGE ITEM (बेसिक शिक्षा ज्ञानकोश)
      if (listType === 'knowledge_item') {
        const queryText = (config.query || config.title || '').replace(/[^\w\s\u0900-\u097F]/gi, '').trim();
        container.innerHTML = `
          <div style="background: #ffffff; border: 2px solid #6366f1; border-radius: 12px; padding: 20px; box-shadow: 0 4px 16px rgba(99, 102, 241, 0.15); display: flex; flex-direction: column; gap: 14px;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; border-bottom:1px solid #e0e7ff; padding-bottom:12px; flex-wrap:wrap;">
              <div style="display:flex; align-items:center; gap:12px;">
                <div style="width:48px; height:48px; border-radius:12px; background:linear-gradient(135deg, #6366f1, #4338ca); color:#ffffff; display:flex; align-items:center; justify-content:center; font-size:1.4rem; box-shadow:0 3px 10px rgba(99,102,241,0.35);">
                  <i class="fa-solid fa-graduation-cap"></i>
                </div>
                <div>
                  <div style="font-size:1.15rem; font-weight:800; color:#312e81;">${title}</div>
                  <div style="font-size:0.78rem; color:#4338ca; font-weight:600;">उत्तर प्रदेश बेसिक शिक्षा विभाग आधिकारिक जानकारी व गाइडलाइन</div>
                </div>
              </div>
              <span style="background:#e0e7ff; color:#3730a3; border:1px solid #c7d2fe; padding:4px 12px; border-radius:20px; font-size:0.75rem; font-weight:800;">
                🧠 बेसिक शिक्षा ज्ञानकोश
              </span>
            </div>

            <div style="background:#f5f3ff; border:1px solid #ddd6fe; border-radius:10px; padding:16px; font-size:0.92rem; color:#2e1065; line-height:1.65;">
              ${answerHindi}
            </div>

            ${answerDetails ? `
              <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:12px 14px; font-size:0.84rem; color:#475569;">
                <i class="fa-solid fa-circle-info" style="color:#6366f1; margin-right:6px;"></i>
                <strong>मुख्य बिंदु:</strong> ${answerDetails}
              </div>
            ` : ''}

            <!-- One-Click External Direct Actions -->
            <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px; display:flex; flex-direction:column; gap:8px;">
              <div style="font-size:0.78rem; font-weight:800; color:#475569; text-transform:uppercase;">
                🔗 त्वरित आधिकारिक लिंक्स एवं वेब खोज (1-क्लिक समाधान):
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <a href="https://www.google.com/search?q=${encodeURIComponent(queryText || title)}" target="_blank" style="background:#ffffff; color:#1e293b; border:1px solid #cbd5e1; padding:6px 14px; border-radius:6px; font-size:0.78rem; font-weight:700; text-decoration:none; display:inline-flex; align-items:center; gap:6px;">
                  <i class="fa-brands fa-google" style="color:#ea4335;"></i> गूगल पर खोजें ↗
                </a>
                <a href="https://prernaup.in" target="_blank" style="background:#ffffff; color:#0369a1; border:1px solid #7dd3fc; padding:6px 14px; border-radius:6px; font-size:0.78rem; font-weight:700; text-decoration:none; display:inline-flex; align-items:center; gap:6px;">
                  <i class="fa-solid fa-school"></i> प्रेरणा पोर्टल ↗
                </a>
                <a href="https://ehrms.upsdc.gov.in" target="_blank" style="background:#ffffff; color:#15803d; border:1px solid #86efac; padding:6px 14px; border-radius:6px; font-size:0.78rem; font-weight:700; text-decoration:none; display:inline-flex; align-items:center; gap:6px;">
                  <i class="fa-solid fa-laptop-code"></i> मानव संपदा ↗
                </a>
                <a href="https://diksha.gov.in/explore" target="_blank" style="background:#ffffff; color:#b45309; border:1px solid #fde68a; padding:6px 14px; border-radius:6px; font-size:0.78rem; font-weight:700; text-decoration:none; display:inline-flex; align-items:center; gap:6px;">
                  <i class="fa-solid fa-book-open"></i> दीक्षा पोर्टल ↗
                </a>
                <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(queryText || title)}" target="_blank" style="background:#ffffff; color:#dc2626; border:1px solid #fca5a5; padding:6px 14px; border-radius:6px; font-size:0.78rem; font-weight:700; text-decoration:none; display:inline-flex; align-items:center; gap:6px;">
                  <i class="fa-brands fa-youtube"></i> यूट्यूब वीडियो ↗
                </a>
              </div>
            </div>

            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-top:4px;">
              <button onclick="window.openSmartKnowledgeHubModal('${escapeRegExp(queryText || '')}'); closeVoiceResultsModal();" style="background:linear-gradient(135deg, #4f46e5, #3730a3); color:#ffffff; border:none; padding:8px 18px; border-radius:8px; font-size:0.82rem; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; gap:6px; box-shadow:0 3px 8px rgba(79,70,229,0.35);">
                <i class="fa-solid fa-brain"></i> 🧠 पूर्ण स्मार्ट ज्ञान केंद्र खोलें ↗
              </button>
            </div>
          </div>
        `;
        return;
      }

      // CASE A4: CUSTOM HTML CONTENT (e.g. Intro Video Chapters)
      if (listType === 'custom' && config.customHtml) {
        container.innerHTML = config.customHtml;
        return;
      }
      let rankingHtml = '';
      if (config.topRankings && config.topRankings.length > 0 && !q) {
        rankingHtml = `
          <div style="background: #ffffff; border: 1px solid #bfdbfe; border-radius: 10px; padding: 12px 14px; margin-bottom: 6px;">
            <div style="font-size: 0.82rem; font-weight: 800; color: #1e40af; margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
              <i class="fa-solid fa-trophy" style="color: #eab308;"></i> शीर्ष 5 नवाचार जनपद रैंकिंग (क्लिक करके सूची देखें):
            </div>
            <div style="display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px;">
              ${config.topRankings.slice(0, 5).map((r, idx) => {
                const medal = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : `#${idx + 1}`));
                return `
                  <div onclick="window.selectDistrictByVoice('${r[0]}')" style="background: ${idx === 0 ? '#fef3c7' : '#f8fafc'}; border: 1px solid ${idx === 0 ? '#f59e0b' : '#cbd5e1'}; border-radius: 8px; padding: 6px 12px; cursor: pointer; flex-shrink: 0; display: flex; align-items: center; gap: 6px;">
                    <span style="font-size: 0.9rem;">${medal}</span>
                    <strong style="font-size: 0.8rem; color: #0e3860;">${r[0]}</strong>
                    <span style="background: #0284c7; color: #fff; font-size: 0.68rem; font-weight: 800; padding: 1px 6px; border-radius: 10px;">${r[1]}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }

      // CASE C: LIST OF INNOVATIONS OR TEACHERS
      let itemsToRender = activeTab === 'teachers' ? teachers : innovations;
      if (!itemsToRender || itemsToRender.length === 0) {
        itemsToRender = config.items || [];
      }

      // Apply Search Filter
      if (q) {
        itemsToRender = itemsToRender.filter(item => {
          const tName = (item.teacher_name || item.name || '').toLowerCase();
          const tSchool = (item.school || findSchoolForTeacher(tName, item.district) || '').toLowerCase();
          const tTitle = (item.innovation_title || '').toLowerCase();
          const tDist = (item.district || '').toLowerCase();
          const tTopic = (item.main_topic || '').toLowerCase();
          return tName.includes(q) || tSchool.includes(q) || tTitle.includes(q) || tDist.includes(q) || tTopic.includes(q);
        });
      }

      if (countPill) {
        countPill.textContent = `${itemsToRender.length} परिणाम`;
      }

      if (itemsToRender.length === 0) {
        container.innerHTML = `
          ${rankingHtml}
          <div style="text-align: center; padding: 3rem 1rem; color: #64748b;">
            <i class="fa-solid fa-folder-open" style="font-size: 2.2rem; color: #cbd5e1; margin-bottom: 8px;"></i>
            <div style="font-weight: 700; font-size: 0.95rem;">कोई रिकॉर्ड नहीं मिला</div>
            <div style="font-size: 0.78rem; margin-top: 4px;">कृपया सर्च में अलग शब्द टाइप करके देखें।</div>
          </div>
        `;
        return;
      }

      let cardsHtml = itemsToRender.map((item, idx) => {
        const tName = item.teacher_name || item.name || 'शिक्षक';
        const tDist = item.district || districtName || 'उत्तर प्रदेश';
        const tSchool = item.school || findSchoolForTeacher(tName, tDist) || 'बेसिक शिक्षा परिषद विद्यालय';
        const tTitle = item.innovation_title || '<span style="color:#94a3b8; font-style:italic;">पंजीकृत शिक्षक</span>';
        const tTopic = item.main_topic || 'Academic';
        const tid = item.teacher_id || 'UDTEC';
        const yt = item.youtube_link || '';
        const drive = item.drive_link || '';

        return `
          <div class="voice-item-card" style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px 16px; box-shadow: 0 2px 4px rgba(0,0,0,0.02); display: flex; flex-direction: column; gap: 8px; transition: transform 0.15s, border-color 0.15s;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <span style="background: #0e3860; color: #ffffff; font-weight: 800; font-size: 0.72rem; padding: 2px 7px; border-radius: 4px;">#${idx + 1}</span>
                <strong style="font-size: 0.98rem; color: #0e3860;">${tName}</strong>
                <span style="background: #e0f2fe; color: #0369a1; font-weight: 700; font-size: 0.7rem; padding: 2px 7px; border-radius: 4px; display: inline-flex; align-items: center; gap: 3px;">
                  <i class="fa-solid fa-location-dot"></i> ${tDist}
                </span>
              </div>
              <span style="background: #f3e8ff; color: #7e22ce; border: 1px solid #d8b4fe; font-weight: 700; font-size: 0.68rem; padding: 2px 8px; border-radius: 10px;">
                ${tTopic}
              </span>
            </div>

            <div style="font-size: 0.8rem; color: #475569; display: flex; align-items: center; gap: 6px;">
              <i class="fa-solid fa-school" style="color: #0284c7; font-size: 0.75rem;"></i>
              <span>${tSchool}</span>
              ${tid ? `<span style="color: #94a3b8;">| ID: ${tid}</span>` : ''}
            </div>

            ${item.innovation_title ? `
              <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 6px; padding: 8px 12px; color: #15803d; font-size: 0.86rem; font-weight: 700; line-height: 1.35;">
                💡 ${tTitle}
              </div>
            ` : ''}

            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 2px; flex-wrap: wrap;">
              <div style="display: flex; align-items: center; gap: 6px;">
                ${yt ? `
                  <a href="${yt}" target="_blank" style="background: #ef4444; color: #fff; text-decoration: none; padding: 5px 11px; border-radius: 6px; font-size: 0.74rem; font-weight: 800; display: inline-flex; align-items: center; gap: 5px; box-shadow: 0 1px 3px rgba(239,68,68,0.3);">
                    <i class="fa-brands fa-youtube"></i> वीडियो
                  </a>
                ` : ''}
                ${drive ? `
                  <a href="${drive}" target="_blank" style="background: #0284c7; color: #fff; text-decoration: none; padding: 5px 11px; border-radius: 6px; font-size: 0.74rem; font-weight: 800; display: inline-flex; align-items: center; gap: 5px; box-shadow: 0 1px 3px rgba(2,132,199,0.3);">
                    <i class="fa-solid fa-folder-open"></i> ड्राइव
                  </a>
                ` : ''}
              </div>
              <div style="display: flex; gap: 6px; align-items: center;">
                <a href="map.html?district=${encodeURIComponent(tDist)}&teacher=${encodeURIComponent(tName)}" target="_blank" style="background: #16a34a; color: #fff; text-decoration: none; padding: 6px 11px; border-radius: 6px; font-size: 0.74rem; font-weight: 800; display: inline-flex; align-items: center; gap: 4px; box-shadow: 0 1px 3px rgba(22,163,74,0.3);">
                  <i class="fa-solid fa-map-location-dot"></i> मैप पर देखें ↗
                </a>
                <button onclick="window.selectVoiceResultItem('${tDist}', '${tName}', '${tid}')" style="background: linear-gradient(135deg, #0e3860, #0284c7); color: #fff; border: none; padding: 6px 13px; border-radius: 6px; font-size: 0.75rem; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; box-shadow: 0 2px 5px rgba(14,56,96,0.25);">
                  <i class="fa-solid fa-location-crosshairs"></i> डैशबोर्ड ↗
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');

      container.innerHTML = rankingHtml + cardsHtml;
    }

    // Bind event handlers
    const closeX = modal.querySelector('#voice-modal-close-x');
    const closeBottom = modal.querySelector('#voice-modal-close-bottom');
    if (closeX) closeX.onclick = closeVoiceResultsModal;
    if (closeBottom) closeBottom.onclick = closeVoiceResultsModal;

    const jumpTableBtn = modal.querySelector('#voice-modal-jump-table');
    if (jumpTableBtn) {
      jumpTableBtn.onclick = () => {
        closeVoiceResultsModal();
        const tbl = document.getElementById('innovations-table-container') || document.getElementById('yt-table-container');
        if (tbl) tbl.scrollIntoView({ behavior: 'smooth' });
      };
    }

    const searchInput = modal.querySelector('#voice-results-inner-search');
    if (searchInput) {
      searchInput.oninput = (e) => renderInnerList(e.target.value);
    }

    const tabInns = modal.querySelector('#tab-btn-innovations');
    const tabTchs = modal.querySelector('#tab-btn-teachers');
    if (tabInns && tabTchs) {
      tabInns.onclick = () => {
        activeTab = 'innovations';
        tabInns.style.background = '#0284c7';
        tabInns.style.color = '#fff';
        tabTchs.style.background = '#f1f5f9';
        tabTchs.style.color = '#475569';
        renderInnerList(searchInput ? searchInput.value : '');
      };
      tabTchs.onclick = () => {
        activeTab = 'teachers';
        tabTchs.style.background = '#0284c7';
        tabTchs.style.color = '#fff';
        tabInns.style.background = '#f1f5f9';
        tabInns.style.color = '#475569';
        renderInnerList(searchInput ? searchInput.value : '');
      };
    }

    // Initial render
    renderInnerList();

    // Show with animation
    backdrop.style.display = 'block';
    modal.style.display = 'flex';
    const rAF = (typeof window !== 'undefined' && window.requestAnimationFrame) ? window.requestAnimationFrame : ((cb) => setTimeout(cb, 16));
    rAF(() => {
      backdrop.style.opacity = '1';
      modal.style.opacity = '1';
      modal.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  }

  function closeVoiceResultsModal() {
    const backdrop = document.getElementById('udgam-voice-results-backdrop');
    const modal = document.getElementById('udgam-voice-results-modal');
    if (backdrop) {
      backdrop.style.opacity = '0';
      setTimeout(() => { backdrop.style.display = 'none'; }, 220);
    }
    if (modal) {
      modal.style.opacity = '0';
      modal.style.transform = 'translate(-50%, -50%) scale(0.95)';
      setTimeout(() => { modal.style.display = 'none'; }, 220);
    }
  }

  function reopenLastVoiceResults() {
    if (lastVoiceResultConfig) {
      showVoiceResultsModal(lastVoiceResultConfig);
      return true;
    }
    return false;
  }

  // Global handler for selecting an item from the voice results list
  window.selectVoiceResultItem = function (dist, teacherName, tid) {
    closeVoiceResultsModal();
    if (typeof window.highlightNewEntryInTable === 'function') {
      window.highlightNewEntryInTable(dist, teacherName, tid);
    } else {
      if (dist && typeof window.selectDistrict === 'function') {
        window.selectDistrict(dist);
      }
      const sBox = document.getElementById('table-filter-search') || document.getElementById('search-teacher-input') || document.getElementById('yt-search-input');
      if (sBox) {
        sBox.value = teacherName;
        sBox.dispatchEvent(new Event('input', { bubbles: true }));
      }
      const tbl = document.getElementById('innovations-table-container') || document.getElementById('yt-table-container');
      if (tbl) tbl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  window.showVoiceResultsModal = showVoiceResultsModal;
  window.closeVoiceResultsModal = closeVoiceResultsModal;
  window.reopenLastVoiceResults = reopenLastVoiceResults;
  window.selectDistrictByVoice = selectDistrictByVoice;


  // 75 Districts & Aliases Mapping (Comprehensive Hindi & English Variants)
  const UP_DISTRICT_MAP = {
    "वाराणसी": "वाराणसी", "बनारस": "वाराणसी", "काशी": "वाराणसी", "varanasi": "वाराणसी", "banaras": "वाराणसी", "kashi": "वाराणसी",
    "गोरखपुर": "गोरखपुर", "gorakhpur": "गोरखपुर",
    "लखनऊ": "लखनऊ", "lucknow": "लखनऊ",
    "प्रयागराज": "प्रयागराज", "इलाहाबाद": "प्रयागराज", "allahabad": "प्रयागराज", "prayagraj": "प्रयागराज", "prayagraaj": "प्रयागराज", "prayagraaj (allahabad)": "प्रयागराज",
    "कानपुर": "कानपुर नगर", "कानपुर नगर": "कानपुर नगर", "kanpur": "कानपुर नगर", "kanpur nagar": "कानपुर नगर",
    "कानपुर देहात": "कानपुर देहात", "kanpur dehat": "कानपुर देहात", "ramabai nagar": "कानपुर देहात",
    "मेरठ": "मेरठ", "meerut": "मेरठ",
    "आगरा": "आगरा", "agra": "आगरा",
    "अलीगढ़": "अलीगढ़", "aligarh": "अलीगढ़",
    "बरेली": "बरेली", "bareilly": "बरेली",
    "मुरादाबाद": "मुरादाबाद", "moradabad": "मुरादाबाद",
    "सहारनपुर": "सहारनपुर", "saharanpur": "सहारनपुर",
    "झांसी": "झांसी", "jhansi": "झांसी",
    "अयोध्या": "अयोध्या", "फैजाबाद": "अयोध्या", "ayodhya": "अयोध्या", "faizabad": "अयोध्या",
    "आजमगढ़": "आजमगढ़", "azamgarh": "आजमगढ़",
    "गाजीपुर": "गाजीपुर", "ghazipur": "गाजीपुर",
    "जौनपुर": "जौनपुर", "jaunpur": "जौनपुर",
    "बलिया": "बलिया", "ballia": "बलिया",
    "देवरिया": "देवरिया", "deoria": "देवरिया",
    "कुशीनगर": "कुशीनगर", "kushinagar": "कुशीनगर", "padrauna": "कुशीनगर",
    "बस्ती": "बस्ती", "basti": "बस्ती",
    "संत कबीर नगर": "संत कबीर नगर", "sant kabir nagar": "संत कबीर नगर", "खलीलाबाद": "संत कबीर नगर", "सन्त कबीर नगर": "संत कबीर नगर",
    "सिद्धार्थनगर": "सिद्धार्थनगर", "siddharthnagar": "सिद्धार्थनगर", "siddharth nagar": "सिद्धार्थनगर", "sidharthnagar": "सिद्धार्थनगर",
    "महाराजगंज": "महाराजगंज", "महराजगंज": "महाराजगंज", "maharajganj": "महाराजगंज",
    "शाहजहाँपुर": "शाहजहाँपुर", "शाहजहांपुर": "शाहजहाँपुर", "shahjahanpur": "शाहजहाँपुर",
    "पीलीभीत": "पीलीभीत", "pilibhit": "पीलीभीत",
    "लखीमपुर": "लखीमपुर खीरी", "लखीमपुर खीरी": "लखीमपुर खीरी", "खीरी": "लखीमपुर खीरी", "kheri": "लखीमपुर खीरी", "lakhimpur": "लखीमपुर खीरी", "lakhimpur - kheri": "लखीमपुर खीरी", "lakhimpur-kheri": "लखीमपुर खीरी", "lakhimpur kheri": "लखीमपुर खीरी",
    "सीतापुर": "सीतापुर", "sitapur": "सीतापुर",
    "हरदोई": "हरदोई", "hardoi": "हरदोई",
    "उन्नाव": "उन्नाव", "unnao": "उन्नाव",
    "रायबरेली": "रायबरेली", "raebareli": "रायबरेली", "rae bareli": "रायबरेली",
    "अमेठी": "अमेठी", "amethi": "अमेठी", "chatrapati sahuji mahraj nagar": "अमेठी", "chhatrapati shahuji maharaj nagar": "अमेठी", "amethi (chatrapati sahuji mahraj nagar)": "अमेठी",
    "सुल्तानपुर": "सुल्तानपुर", "sultanpur": "सुल्तानपुर",
    "प्रतापगढ़": "प्रतापगढ़", "pratapgarh": "प्रतापगढ़",
    "फतेहपुर": "फतेहपुर", "fatehpur": "फतेहपुर",
    "कौशाम्बी": "कौशाम्बी", "कौशांबी": "कौशाम्बी", "kaushambi": "कौशाम्बी",
    "चित्रकूट": "चित्रकूट", "chitrakoot": "चित्रकूट",
    "बांदा": "बांदा", "बाँदा": "बांदा", "banda": "बांदा",
    "हमीरपुर": "हमीरपुर", "hamirpur": "हमीरपुर",
    "महोबा": "महोबा", "mahoba": "महोबा",
    "जालौन": "जालौन", "उरई": "जालौन", "jalaun": "जालौन",
    "ललितपुर": "ललितपुर", "lalitpur": "ललितपुर",
    "मिर्जापुर": "मिर्जापुर", "mirzapur": "मिर्जापुर",
    "सोनभद्र": "सोनभद्र", "sonbhadra": "सोनभद्र",
    "भदोही": "भदोही", "संत रविदास नगर": "भदोही", "sant ravidas nagar": "भदोही", "bhadohi": "भदोही",
    "चंदौली": "चंदौली", "चन्दौली": "चंदौली", "chandauli": "चंदौली",
    "मऊ": "मऊ", "mau": "मऊ",
    "गोंडा": "गोंडा", "gonda": "गोंडा",
    "बहराइच": "बहराइच", "bahraich": "बहराइच",
    "श्रावस्ती": "श्रावस्ती", "shravasti": "श्रावस्ती", "shrawasti": "श्रावस्ती",
    "बलरामपुर": "बलरामपुर", "balrampur": "बलरामपुर",
    "बाराबंकी": "बाराबंकी", "barabanki": "बाराबंकी",
    "अम्बेडकर नगर": "अम्बेडकर नगर", "अंबेडकर नगर": "अम्बेडकर नगर", "अम्बेडकरनगर": "अम्बेडकर नगर", "अंबेडकरनगर": "अम्बेडकर नगर", "ambedkar nagar": "अम्बेडकर नगर",
    "मथुरा": "मथुरा", "mathura": "मथुरा",
    "मैनपुरी": "मैनपुरी", "mainpuri": "मैनपुरी",
    "फिरोजाबाद": "फिरोजाबाद", "firozabad": "फिरोजाबाद",
    "एटा": "एटा", "etah": "एटा",
    "कासगंज": "कासगंज", "kasganj": "कासगंज", "kanshiram nagar": "कासगंज",
    "हाथरस": "हाथरस", "hathras": "हाथरस", "mahamaya nagar": "हाथरस",
    "बदायूं": "बदायूं", "बदायूँ": "बदायूं", "budaun": "बदायूं", "badaun": "बदायूं",
    "संभल": "संभल", "सम्भल": "संभल", "sambhal": "संभल", "bhim nagar": "संभल",
    "अमरोहा": "अमरोहा", "amroha": "अमरोहा", "jyotiba phule nagar": "अमरोहा", "j.p. nagar": "अमरोहा", "jp nagar": "अमरोहा",
    "बिजनौर": "बिजनौर", "bijnor": "बिजनौर",
    "रामपुर": "रामपुर", "rampur": "रामपुर",
    "मुजफ्फरनगर": "मुजफ्फरनगर", "muzaffarnagar": "मुजफ्फरनगर",
    "शामली": "शामली", "shamli": "शामली", "shamali": "शामली", "prabuddh nagar": "शामली",
    "बागपत": "बागपत", "baghpat": "बागपत",
    "गाजियाबाद": "गाजियाबाद", "ghaziabad": "गाजियाबाद",
    "हापुड़": "हापुड़", "hapur": "हापुड़", "panchsheel nagar": "हापुड़",
    "गौतम बुद्ध नगर": "गौतम बुद्ध नगर", "गौतमबुद्ध नगर": "गौतम बुद्ध नगर", "नोएडा": "गौतम बुद्ध नगर", "noida": "गौतम बुद्ध नगर", "gautam buddha nagar": "गौतम बुद्ध नगर", "gautam budh nagar": "गौतम बुद्ध नगर",
    "बुलंदशहर": "बुलंदशहर", "बुलन्दशहर": "बुलंदशहर", "bulandshahr": "बुलंदशहर", "bulandshahar": "बुलंदशहर",
    "इटावा": "इटावा", "etawah": "इटावा",
    "औरैया": "औरैया", "auraiya": "औरैया",
    "फर्रुखाबाद": "फर्रुखाबाद", "farrukhabad": "फर्रुखाबाद",
    "कन्नौज": "कन्नौज", "kannauj": "कन्नौज"
  };

  const MANDAL_DATA = {
    "लखनऊ": ["लखनऊ", "हरदोई", "लखीमपुर खीरी", "रायबरेली", "सीतापुर", "उन्नाव"],
    "कानपुर": ["कानपुर नगर", "कानपुर देहात", "औरैया", "इटावा", "फर्रुखाबाद", "कन्नौज"],
    "वाराणसी": ["वाराणसी", "चंदौली", "गाजीपुर", "जौनपुर"],
    "प्रयागराज": ["प्रयागराज", "कौशाम्बी", "फतेहपुर", "प्रतापगढ़"],
    "गोरखपुर": ["गोरखपुर", "देवरिया", "कुशीनगर", "महाराजगंज"],
    "आगरा": ["आगरा", "फिरोजाबाद", "मैनपुरी", "मथुरा"],
    "मेरठ": ["मेरठ", "बागपत", "बुलंदशहर", "गौतम बुद्ध नगर", "गाजियाबाद", "हापुड़"],
    "झांसी": ["झांसी", "जालौन", "ललितपुर"],
    "बरेली": ["बरेली", "बदायूं", "पीलीभीत", "शाहजहाँपुर"],
    "सहारनपुर": ["सहारनपुर", "मुजफ्फरनगर", "शामली"],
    "मुरादाबाद": ["मुरादाबाद", "बिजनौर", "अमरोहा", "रामपुर", "संभल"],
    "अलीगढ़": ["अलीगढ़", "एटा", "हाथरस", "कासगंज"],
    "आजमगढ़": ["आजमगढ़", "बलिया", "मऊ"],
    "देवीपाटन": ["गोंडा", "बलरामपुर", "बहराइच", "श्रावस्ती"],
    "चित्रकूट": ["बांदा", "चित्रकूट", "हमीरपुर", "महोबा"],
    "बस्ती": ["बस्ती", "संत कबीर नगर", "सिद्धार्थनगर"],
    "अयोध्या": ["अयोध्या", "अंबेडकर नगर", "बाराबंकी", "सुल्तानपुर", "अमेठी"],
    "मिर्जापुर": ["मिर्जापुर", "भदोही", "सोनभद्र"]
  };

  const UP_MANDALS = Object.keys(MANDAL_DATA);

  const MANDAL_ALIASES = {
    "वाराणसी": ["वाराणसी", "बनारस", "काशी", "varanasi", "kashi", "banaras"],
    "गोरखपुर": ["गोरखपुर", "gorakhpur"],
    "लखनऊ": ["लखनऊ", "lucknow"],
    "कानपुर": ["कानपुर", "kanpur"],
    "प्रयागराज": ["प्रयागराज", "इलाहाबाद", "prayagraj", "allahabad"],
    "आगरा": ["आगरा", "agra"],
    "मेरठ": ["मेरठ", "meerut"],
    "झांसी": ["झांसी", "jhansi"],
    "बरेली": ["बरेली", "bareilly"],
    "सहारनपुर": ["सहारनपुर", "saharanpur"],
    "मुरादाबाद": ["मुरादाबाद", "moradabad"],
    "अलीगढ़": ["अलीगढ़", "aligarh"],
    "आजमगढ़": ["आजमगढ़", "azamgarh"],
    "देवीपाटन": ["देवीपाटन", "devipatan", "गोंडा मंडल"],
    "चित्रकूट": ["चित्रकूट", "chitrakoot", "बांदा मंडल"],
    "बस्ती": ["बस्ती", "basti"],
    "अयोध्या": ["अयोध्या", "फैजाबाद", "ayodhya", "faizabad"],
    "मिर्जापुर": ["मिर्जापुर", "mirzapur"]
  };

  // Helper: Find Mandal Mentioned in Text
  function findMandalInText(text) {
    if (!text) return null;
    const clean = text.toLowerCase();
    const hasMandalWord = /मंडल|mandal|प्रभाग|डिवीजन|division/.test(clean);
    for (const [canonical, aliases] of Object.entries(MANDAL_ALIASES)) {
      for (const alias of aliases) {
        if (hasMandalWord && clean.includes(alias.toLowerCase())) {
          return canonical;
        }
      }
    }
    if (clean.includes("देवीपाटन") || clean.includes("devipatan")) return "देवीपाटन";
    return null;
  }

  // Helper: Escape string for RegExp
  function escapeRegExp(string) {
    return String(string || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Helper: Find District Mentioned in Text
  function findDistrictInText(text) {
    if (!text) return null;
    const clean = text.toLowerCase();
    for (const [key, canonical] of Object.entries(UP_DISTRICT_MAP)) {
      const escapedKey = escapeRegExp(key);
      const regex = new RegExp(`(^|\\s|[.,!?])${escapedKey}($|\\s|[.,!?])`, 'i');
      if (regex.test(clean) || clean.includes(key.toLowerCase())) {
        return canonical;
      }
    }
    return null;
  }

  // Comprehensive Normalization of District Name (English or Hindi to Standard Hindi District)
  function normalizeDistrictName(dist) {
    if (!dist) return '';
    let raw = String(dist).trim();
    if (UP_DISTRICT_MAP[raw]) return UP_DISTRICT_MAP[raw];
    let lower = raw.toLowerCase().replace(/^(district|dist|जनपद|ज़िला|जिला)\s*[-:]?\s*/i, '').trim();
    if (UP_DISTRICT_MAP[lower]) return UP_DISTRICT_MAP[lower];

    // Remove text inside parenthesis: "Prayagraaj (Allahabad)" -> "prayagraaj"
    const noParen = lower.replace(/\(.*?\)/g, '').trim();
    if (UP_DISTRICT_MAP[noParen]) return UP_DISTRICT_MAP[noParen];

    // Remove spaces, hyphens, underscores: "Lakhimpur - Kheri" -> "lakhimpurkheri"
    const noSpace = lower.replace(/[\s\-_]/g, '');
    if (UP_DISTRICT_MAP[noSpace]) return UP_DISTRICT_MAP[noSpace];

    // Check inside parenthesis: "Kasganj (Kanshiram Nagar)" -> "kanshiram nagar"
    const parenMatch = lower.match(/\((.*?)\)/);
    if (parenMatch && parenMatch[1]) {
      const inside = parenMatch[1].trim();
      if (UP_DISTRICT_MAP[inside]) return UP_DISTRICT_MAP[inside];
    }

    // Match against Mandal Data
    for (const m in MANDAL_DATA) {
      for (const d of MANDAL_DATA[m]) {
        if (d === raw || d === noParen || d.toLowerCase() === lower) return d;
      }
    }
    return raw;
  }

  // Get all registered teachers (from TeacherDB 1,522) for a given district
  function getRegisteredTeachersForDistrict(dist) {
    const tchs = (window.UDGAM_DATA && window.UDGAM_DATA.teacher_db) || [];
    const norm = normalizeDistrictName(dist);
    return tchs.filter(t => normalizeDistrictName(t.district) === norm);
  }

  // Get all uploaded innovations (from Innovations 129) for a given district
  function getInnovationsForDistrict(dist) {
    const inns = (window.UDGAM_DATA && window.UDGAM_DATA.innovations) || [];
    const norm = normalizeDistrictName(dist);
    return inns.filter(i => normalizeDistrictName(i.district) === norm);
  }

  // Helper: Highlight Chart Box with scroll and visual glow
  function highlightChartBox(chartType) {
    if (chartType && typeof window.switchChartType === 'function') {
      window.switchChartType(chartType);
    }
    const box = document.getElementById('chart-card-box') || document.getElementById('chart-canvas-wrap');
    if (box) {
      if (typeof box.scrollIntoView === 'function') {
        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      box.style.transition = 'box-shadow 0.4s ease, border-color 0.4s ease, transform 0.4s ease';
      box.style.boxShadow = '0 0 35px rgba(245, 158, 11, 0.95)';
      box.style.borderColor = '#f59e0b';
      box.style.transform = 'scale(1.02)';
      setTimeout(() => {
        box.style.boxShadow = '';
        box.style.transform = '';
        box.style.borderColor = '';
      }, 3000);
    }
  }

  // Helper: Escape string for RegExp
  function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Helper: Word match with boundaries
  function matchWord(text, word) {
    if (!word || word.length < 3) return false;
    const regex = new RegExp('(?:^|[\\s.,!?])' + escapeRegExp(word) + '(?:$|[\\s.,!?])', 'i');
    return regex.test(text);
  }

  // Helper: Transliterate Hindi to English phonetics for dual-language lookup
  function transliterateHindiToEnglish(hindiStr) {
    if (!hindiStr) return '';
    const wordMap = {
      "अभिमन्यु": "abhimanyu", "यादव": "yadav", "यादव": "yadaw",
      "लाल": "lal", "बहादुर": "bahadur", "मौर्य": "maurya", "मौर्या": "maurya",
      "आलोक": "alok", "कुमार": "kumar", "किमार": "kimar", "नीलम": "neelam", "राय": "rai",
      "नदीम": "nadeem", "अख्तर": "akhtar", "रेशमी": "reshmi", "मिश्रा": "mishra",
      "मनोज": "manoj", "पूजा": "pooja", "राजेश": "rajesh",
      "वर्मा": "verma", "पंकज": "pankaj", "संगीता": "sangeeta", "भास्कर": "bhaskar",
      "राम": "ram", "नारायण": "narayan", "माला": "mala", "सिंह": "singh",
      "संत": "sant", "दिवाकर": "diwakar", "कृष्ण": "krishna", "कन्हैया": "kanhaiya",
      "प्रजापति": "prajapati", "अलिशा": "alisha", "निवेदिता": "nivedita", "पारूल": "parul",
      "सुरेश": "suresh", "सुनील": "sunil", "अमित": "amit", "अजय": "ajay",
      "विकास": "vikas", "संजय": "sanjay", "सुमन": "suman", "आशा": "asha",
      "प्रिया": "priya", "कमलेश": "kamlesh", "रवींद्र": "ravindra", "नाथ": "nath",
      "अभिषेक": "abhishek", "चंपा": "champa", "शर्मा": "sharma",
      "कटियार": "katiyar", "राखाराम": "rakharam", "राखा": "rakha",
      "तायल": "tayal", "स्वीटी": "sweety", "मथुरिया": "mathuriya", "सुंदर": "sunder",
      "लल्लन": "lallan", "छेदी": "chhedi", "लालती": "lalti", "देवी": "devi",
      "शिखा": "shikha", "लालजी": "lal jee", "मोहम्मद": "mohammad", "अभय": "abhai",
      "पासी": "pasi", "छोटे": "chhote", "ललित": "lalit", "अवधेश": "awadhesh",
      "श्याम": "shayam", "मोहन": "mohan", "पंचम": "pancham", "ललिता": "lalita",
      "हरिता": "haritha", "राफेल": "raphael", "आशीष": "ashish", "प्रताप": "pratap"
    };
    let res = hindiStr.toLowerCase();
    for (const [h, e] of Object.entries(wordMap)) {
      res = res.split(h).join(e);
    }
    return res;
  }

  // Helper: Find Teacher Mentioned in Text
  function findTeacherInText(text) {
    if (!text || !window.UDGAM_DATA) return null;
    const clean = text.toLowerCase().replace(/जी|सर|मैम|श्री|श्रीमती|डॉ|डॉक्टर|mr|mrs|dr/g, '').trim();
    const inns = window.UDGAM_DATA.innovations || [];
    const tchs = window.UDGAM_DATA.teacher_db || [];
    const englishClean = transliterateHindiToEnglish(clean);

    // 1. Search innovations first
    for (const inn of inns) {
      const name = (inn.teacher_name || '').toLowerCase().trim();
      if (!name) continue;
      const parts = name.split(/\s+/);
      const isMatch = clean.includes(name) || (parts[0].length >= 3 && matchWord(clean, parts[0]) && parts[1] && matchWord(clean, parts[1]));
      if (isMatch) {
        let matchTch = tchs.find(t => 
          (inn.teacher_id && t.teacher_id && (inn.teacher_id === t.teacher_id || inn.teacher_id.includes(t.teacher_id) || t.teacher_id.includes(inn.teacher_id))) || 
          (inn.mobile && t.mobile && String(inn.mobile).replace(/\.0$/, '').slice(-10) === String(t.mobile).replace(/\.0$/, '').slice(-10))
        ) || null;
        if (!matchTch) {
          const engName = transliterateHindiToEnglish(name);
          matchTch = tchs.find(t => {
            const tn = (t.name || '').toLowerCase();
            return tn.includes(engName) || engName.includes(tn);
          }) || null;
        }
        return { innovation: inn, teacher: matchTch, name: inn.teacher_name, district: inn.district };
      }
    }

    // 2. Search teacher_db by direct clean & transliterated English
    for (const t of tchs) {
      const name = (t.name || '').toLowerCase().trim();
      if (!name) continue;
      const parts = name.split(/\s+/);
      let isMatch = false;

      if (clean.includes(name) || (name.length > 5 && englishClean.includes(name))) {
        isMatch = true;
      } else if (parts.length >= 2 && parts[0].length >= 3 && parts[1].length >= 3) {
        if (matchWord(englishClean, parts[0]) && matchWord(englishClean, parts[1])) {
          isMatch = true;
        }
      }

      if (isMatch) {
        const matchInn = inns.find(i => 
          (i.teacher_id && t.teacher_id && (i.teacher_id === t.teacher_id || i.teacher_id.includes(t.teacher_id) || t.teacher_id.includes(i.teacher_id))) || 
          (i.mobile && t.mobile && String(i.mobile).replace(/\.0$/, '').slice(-10) === String(t.mobile).replace(/\.0$/, '').slice(-10))
        ) || null;
        return { innovation: matchInn, teacher: t, name: t.name, district: t.district };
      }
    }
    return null;
  }

  // Helper: Display & Highlight Teacher Profile on live dashboard
  function displayTeacherProfileByVoice(matchedTeacher) {
    if (!matchedTeacher) return;
    const inn = matchedTeacher.innovation;
    const tch = matchedTeacher.teacher;
    const tName = matchedTeacher.name || (tch ? tch.name : (inn ? inn.teacher_name : 'शिक्षक'));
    const tDist = matchedTeacher.district || (tch ? tch.district : (inn ? inn.district : ''));
    const tSchool = (tch && tch.school) || (inn && inn.school) || findSchoolForTeacher(tName, tDist) || 'बेसिक शिक्षा परिषद विद्यालय';
    const tid = (tch && tch.teacher_id) || (inn && inn.teacher_id) || 'UDTEC';
    const cleanTid = tid.replace(/\s*-\s*.*$/, '').trim();
    const title = inn ? inn.innovation_title : 'पंजीकृत शिक्षक (नवाचार प्रक्रियाधीन)';
    const topic = inn ? (inn.main_topic || 'Academic') : 'Academic';
    const subtopic = inn ? (inn.sub_topic || inn.category || 'नवाचार विवरण') : 'पंजीकृत विवरण';
    const rawMob = (tch && tch.mobile) || (inn && inn.mobile) || '';
    const cleanMob = String(rawMob).replace(/\.0$/, '').replace(/[^0-9]/g, '');
    const email = (tch && tch.email) || 'उपलब्ध नहीं';
    const block = (tch && tch.block) || '-';
    const city = (tch && tch.city) || '-';
    const regDate = (tch && tch.reg_date) || '2024-11-20';

    // 1. Ensure Dashboard View is Active
    const dashBtn = document.querySelector('[data-view="dashboard"]');
    if (dashBtn && !dashBtn.classList.contains('active')) {
      dashBtn.click();
    }

    // 2. Select in app.js if functions exist
    if (typeof window.selectTeacherById === 'function') {
      try {
        window.selectTeacherById(cleanTid || tid || tName);
      } catch (e) {
        console.warn("selectTeacherById voice error:", e);
      }
    }
    if (typeof window.renderTeacherProfileCard === 'function' && tch) {
      try {
        window.renderTeacherProfileCard(tch);
      } catch (e) {
        console.warn("renderTeacherProfileCard voice error:", e);
      }
    }

    // 3. Update District & Teacher Dropdowns
    const distSelect = document.getElementById('profile-district-select');
    if (distSelect && tDist) {
      const dOpts = Array.from(distSelect.options);
      const matchedDOpt = dOpts.find(o => o.value === tDist || o.textContent.includes(tDist) || tDist.includes(o.value));
      if (matchedDOpt) {
        distSelect.value = matchedDOpt.value;
        distSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }

    const qSelect = document.getElementById('profile-teacher-quick-select');
    if (qSelect) {
      const qOpts = Array.from(qSelect.options);
      const matchedQOpt = qOpts.find(o => 
        (cleanTid && o.value.includes(cleanTid)) || 
        (tName && (o.textContent.toLowerCase().includes(tName.toLowerCase()) || o.value.toLowerCase().includes(tName.toLowerCase())))
      );
      if (matchedQOpt) {
        qSelect.value = matchedQOpt.value;
        qSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }

    // 4. Directly update DOM elements on the teacher profile card for 100% guarantee
    const elName = document.getElementById('prof-name');
    const elId = document.getElementById('prof-id');
    const elMob = document.getElementById('prof-mob');
    const elEmail = document.getElementById('prof-email');
    const elSchool = document.getElementById('prof-school');
    const elDist = document.getElementById('prof-dist');
    const elBlock = document.getElementById('prof-block');
    const elCity = document.getElementById('prof-city');
    const elDate = document.getElementById('prof-date');
    const elTitle = document.getElementById('prof-title');
    const elTopic = document.getElementById('prof-topic');
    const elSubtopic = document.getElementById('prof-subtopic');
    const elStatusBadge = document.getElementById('prof-upload-status-badge');
    const elWaLink = document.getElementById('prof-social-wa-link');
    const elFbLink = document.getElementById('prof-social-fb-link');

    if (elName) elName.textContent = tName;
    if (elId) elId.textContent = cleanTid || tid;
    if (elMob) elMob.textContent = cleanMob || '-';
    if (elEmail) elEmail.textContent = email;
    if (elSchool) elSchool.textContent = tSchool;
    if (elDist) elDist.textContent = tDist;
    if (elBlock) elBlock.textContent = block;
    if (elCity) elCity.textContent = city;
    if (elDate) elDate.textContent = regDate;
    if (elTitle) elTitle.textContent = title;
    if (elTopic) elTopic.textContent = topic;
    if (elSubtopic) elSubtopic.textContent = subtopic;
    if (elStatusBadge) {
      if (inn) {
        elStatusBadge.innerHTML = '<span style="background: #dcfce7; color: #15803d; border: 1px solid #86efac; font-weight: 800; font-size: 0.72rem; padding: 2px 8px; border-radius: 12px; display: inline-flex; align-items: center; gap: 4px;">🟢 नवाचार अपलोडेड</span>';
      } else {
        elStatusBadge.innerHTML = '<span style="background: #fef3c7; color: #b45309; border: 1px solid #fde68a; font-weight: 800; font-size: 0.72rem; padding: 2px 8px; border-radius: 12px; display: inline-flex; align-items: center; gap: 4px;">🟡 पंजीकृत शिक्षक</span>';
      }
    }

    if (elWaLink && cleanMob.length >= 10) {
      const mob10 = cleanMob.slice(-10);
      elWaLink.href = `https://wa.me/91${mob10}?text=${encodeURIComponent(`नमस्ते ${tName} जी, UDGAM पोर्टल पर आपके नवाचार/प्रोफ़ाइल के संबंध में संपर्क किया गया है।`)}`;
    }
    if (elFbLink) {
      elFbLink.href = `https://www.facebook.com/search/top?q=${encodeURIComponent(`${tName} ${tDist} Basic Shiksha`)}`;
    }

    // 5. Scroll directly to Teacher Profile Card with smooth animation & radiant golden glow
    const card = document.getElementById('teacher-profile-card');
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.style.transition = 'box-shadow 0.4s ease, transform 0.4s ease, border-color 0.4s ease';
      card.style.boxShadow = '0 0 35px rgba(234, 179, 8, 0.95)';
      card.style.borderColor = '#eab308';
      card.style.transform = 'scale(1.02)';
      setTimeout(() => {
        card.style.boxShadow = '';
        card.style.transform = '';
        card.style.borderColor = '';
      }, 4000);
    }
  }

  window.displayTeacherProfileByVoice = displayTeacherProfileByVoice;

  // 🧠 SMART Q&A KNOWLEDGE ENGINE FOR UDGAM DATA
  function answerKnowledgeQuestion(text) {
    const data = window.UDGAM_DATA || {};
    const inns = data.innovations || [];
    const tchs = data.teacher_db || [];
    const summary = data.summary || {};
    const dataCheck = data.data_check || {};
    const totalInnovations = inns.length || summary.total_innovations || 129;
    const totalTeachers = tchs.length || summary.total_portal_teachers || 1522;
    const totalDistricts = 75;

    // ----------------------------------------------------
    // 0.5 GOOGLE MAP & TEACHERS ON MAP (गूगल मैप व शिक्षक मैपिंग)
    // "गूगल मैप पर शिक्षक दिखाओ", "मैप पर शिक्षक दिखाओ", "गूगल मैप के द्वारा शिक्षक दिखाओ",
    // "गूगल मैप के द्वारा आप टीचर को नहीं शो कर पा रहे हैं", "आजमगढ़ के शिक्षक मैप पर दिखाओ"
    // ----------------------------------------------------
    if (/(गूगल\s*मैप|google\s*map|नक्शा|नक्शे|मैप|map)/.test(text) &&
        /(शिक्षक|टीचर|teacher|दिखा|शो|show|पिन|लोकेट|locate|खोल|open|जाओ|view|के द्वारा|नहीं|नही)/.test(text)) {
      
      // Check if a specific teacher was mentioned in query
      let matchedTeacher = null;
      let matchedInn = null;

      const cleanSearch = text
        .replace(/(गूगल|मैप|google|map|नक्शा|नक्शे|पर|पे|में|के|की|का|द्वारा|से|को|शिक्षक|टीचर|teacher|दिखाओ|दिखा|शो|show|पिन|लोकेट|locate|खोल|open|खोलो|जाओ|view|नहीं|नही|पा|रहे|हैं|है)/g, '')
        .trim();

      if (cleanSearch && cleanSearch.length >= 3) {
        matchedTeacher = tchs.find(t => 
          (t.name && t.name.toLowerCase().includes(cleanSearch)) ||
          (t.teacher_id && t.teacher_id.toLowerCase().includes(cleanSearch))
        );
        matchedInn = inns.find(i => 
          (i.teacher_name && i.teacher_name.toLowerCase().includes(cleanSearch)) ||
          (i.teacher_id && i.teacher_id.toLowerCase().includes(cleanSearch))
        );
      }

      // Check if a specific district was mentioned
      const matchedDistrict = findDistrictInText(text);

      // CASE A: SPECIFIC TEACHER ON MAP
      if (matchedTeacher || matchedInn) {
        const tObj = matchedTeacher || { name: matchedInn.teacher_name, district: matchedInn.district, school: "बेसिक विद्यालय", teacher_id: matchedInn.teacher_id };
        const innObj = matchedInn || inns.find(i => i.teacher_id === tObj.teacher_id || i.teacher_name === tObj.name);
        const distName = tObj.district || innObj?.district || 'उत्तर प्रदेश';

        return {
          type: 'teacher_on_map',
          title: `🗺️ Google Map: ${tObj.name}`,
          hindi: `${tObj.name} जी (${distName}) को Google Map पर पिन कर दिया गया है।`,
          english: `Teacher ${tObj.name} from ${distName} has been located on Google Map.`,
          details: `विद्यालय: ${tObj.school || 'बेसिक शिक्षा विद्यालय'} | जनपद: ${distName} | नवाचार: ${innObj ? innObj.innovation_title : 'पंजीकृत'}`,
          actionLabel: "🗺️ Google Map पर देखें ↗",
          actionFn: () => {
            if (typeof window !== 'undefined') {
              if (window.location && window.location.pathname.includes('map.html') && typeof window.focusTeacherByNameOrId === 'function') {
                window.focusTeacherByNameOrId(tObj.name);
              } else if (typeof window.openGoogleMapModal === 'function') {
                window.openGoogleMapModal(distName);
              } else if (window.location) {
                window.location.href = `map.html?district=${encodeURIComponent(distName)}&teacher=${encodeURIComponent(tObj.name)}`;
              }
            }
          },
          listTitle: `📍 Google Map: ${tObj.name} (${distName})`,
          listType: 'teachers',
          teachers: [tObj],
          teacher: tObj,
          innovation: innObj
        };
      }

      // CASE B: SPECIFIC DISTRICT TEACHERS ON MAP
      if (matchedDistrict) {
        const normDist = normalizeDistrictName(matchedDistrict);
        const distTchs = tchs.filter(t => normalizeDistrictName(t.district) === normDist);
        const distInns = inns.filter(i => normalizeDistrictName(i.district) === normDist);

        return {
          type: 'district_teachers_on_map',
          title: `🗺️ Google Map: ${normDist} के शिक्षक`,
          hindi: `${normDist} जनपद के सभी ${distTchs.length} पंजीकृत शिक्षक और ${distInns.length} नवाचार Google Map पर प्रदर्शित किए जा रहे हैं।`,
          english: `Displaying all ${distTchs.length} teachers and ${distInns.length} innovations of ${normDist} on Google Map.`,
          details: `${normDist} जनपद के प्रत्येक शिक्षक की स्कूल लोकेशन व नवाचार स्थिति Google Map पर उपलब्ध है।`,
          actionLabel: `🗺️ ${normDist} Google Map खोलें ↗`,
          actionFn: () => {
            if (typeof window !== 'undefined') {
              if (window.location && window.location.pathname.includes('map.html') && typeof window.focusDistrict === 'function') {
                window.focusDistrict(normDist);
              } else if (typeof window.openGoogleMapModal === 'function') {
                window.openGoogleMapModal(normDist);
              } else if (window.location) {
                window.location.href = `map.html?district=${encodeURIComponent(normDist)}`;
              }
            }
          },
          listTitle: `📍 ${normDist} के शिक्षक (${distTchs.length} शिक्षक | 🟢 ${distInns.length} नवाचार)`,
          listType: 'teachers',
          teachers: distTchs,
          innovations: distInns,
          district: normDist
        };
      }

      // CASE C: GENERAL GOOGLE MAP ALL 75 DISTRICTS & TEACHERS
      return {
        type: 'all_teachers_on_map',
        title: "🗺️ Google Map लाइव शिक्षक मैपिंग (समस्त 75 जनपद)",
        hindi: `Google Map पर उत्तर प्रदेश के समस्त 75 जनपदों के कुल ${totalTeachers.toLocaleString('en-IN')} पंजीकृत शिक्षक एवं ${totalInnovations} नवाचार लाइव लोड कर दिए गए हैं।`,
        english: `All ${totalTeachers} registered teachers and ${totalInnovations} innovations across 75 districts are live on Google Map.`,
        details: "मानचित्र में प्रत्येक जनपद के पिल पर शिक्षक संख्या अंकित है। किसी भी जनपद पर क्लिक कर वहाँ के सभी शिक्षकों की व्यक्तिगत प्रोफ़ाइल और नवाचार देख सकते हैं।",
        actionLabel: "🗺️ संपूर्ण Google Map खोलें ↗",
        actionFn: () => {
          if (typeof window !== 'undefined') {
            if (window.location && window.location.pathname.includes('map.html') && typeof window.resetToWholeUP === 'function') {
              window.resetToWholeUP();
            } else if (typeof window.openGoogleMapModal === 'function') {
              window.openGoogleMapModal("Uttar Pradesh");
            } else if (window.location) {
              window.location.href = 'map.html';
            }
          }
        },
        listTitle: `🗺️ उत्तर प्रदेश 75 जनपद शिक्षक मानचित्र (${totalTeachers} शिक्षक | ${totalInnovations} नवाचार)`,
        listType: 'teachers',
        teachers: tchs.slice(0, 50),
        innovations: inns
      };
    }

    // ----------------------------------------------------
    // 0.8 DASHBOARD INTRO VIDEO & COMPLETE WALKTHROUGH TOUR
    // "डैशबोर्ड का वीडियो बना दीजिए", "डैशबोर्ड का इंट्रो वीडियो", "डैशबोर्ड में क्या क्या कहाँ से देख सकते हैं"
    // "डैशबोर्ड कैसे इस्तेमाल करें", "video tour", "intro video"
    // ----------------------------------------------------
    if (/(वीडियो|video|इंट्रो|intro|टूर|tour|वॉकथ्रू|walkthrough|गाइड|guide)/.test(text) &&
        /(डैशबोर्ड|dashboard|बना|दिखा|चला|खोलो|play|show|देख|कहाँ|क्या|सकते|बता|समझ|हेल्प)/.test(text) ||
        /(डैशबोर्ड\s*(में\s*क्या|कहाँ\s*से|कैसे\s*देख|कैसे\s*इस्तेमाल|का\s*परिचय))/.test(text)) {
      return {
        type: 'intro_video_tour',
        title: "🎬 UDGAM डैशबोर्ड वीडियो परिचय एवं संपूर्ण उपयोग गाइड",
        hindi: "UDGAM डैशबोर्ड का आधिकारिक वीडियो परिचय व सम्पूर्ण उपयोग गाइड उपलब्ध है। इसमें 1,522 शिक्षक, 129 नवाचार, Google Map, शिक्षक प्रोफ़ाइल व WhatsApp, डेटा ऑडिट, एनालिटिक्स व वॉइस असिस्टेंट की संपूर्ण जानकारी इमेज व लाइव वॉइसओवर के साथ उपलब्ध है।",
        english: "Official UDGAM Dashboard Video Tour and Guide with complete walkthrough of all features, maps, profiles, charts, and voice tools.",
        details: "वीडियो में कुल 9 अध्याय हैं — आप प्ले करके पूरा वीडियो देख सकते हैं या किसी भी अध्याय पर सीधे जम्प कर सकते हैं।",
        actionLabel: "🎬 वीडियो गाइड चलाएँ ↗",
        actionFn: () => {
          if (typeof window !== 'undefined') {
            if (typeof window.openIntroVideoModal === 'function') {
              window.openIntroVideoModal();
            } else if (window.location) {
              window.location.href = 'intro_video.html';
            }
          }
        },
        listTitle: "🎬 वीडियो अध्याय सूची (Chapters)",
        listType: 'custom',
        customHtml: `
          <div style="background:#0f172a; border-radius:10px; padding:12px; border:1px solid #334155;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <strong style="color:#38bdf8; font-size:0.85rem;"><i class="fa-solid fa-list-ol"></i> 9 प्रमुख वीडियो अध्याय</strong>
              <button onclick="if(window.openIntroVideoModal) window.openIntroVideoModal();" style="background:#e11d48; color:#fff; border:none; padding:4px 10px; border-radius:6px; font-weight:800; font-size:0.75rem; cursor:pointer;"><i class="fa-solid fa-play"></i> पूरा वीडियो देखें</button>
            </div>
            <ol style="margin:0; padding-left:18px; color:#cbd5e1; font-size:0.78rem; line-height:1.7;">
              <li><strong>परिचय व स्वागत:</strong> SCERT UP राज्य स्तरीय नवाचार पोर्टल</li>
              <li><strong>शीर्ष सांख्यिकी कार्ड्स:</strong> 1,522 शिक्षक, 129 नवाचार, मंडल व जिले</li>
              <li><strong>75 जनपद Google Map:</strong> शिक्षक पिन, संख्या व सैटेलाइट व्यू</li>
              <li><strong>शिक्षक प्रोफ़ाइल व WhatsApp:</strong> UDTEC आईडी व 1-क्लिक WhatsApp</li>
              <li><strong>डेटा ऑडिट व सत्यापन:</strong> डुप्लीकेट मोबाइल व पेंडिंग आईडी जाँच</li>
              <li><strong>एनालिटिक्स व ग्राफ़ हब:</strong> 18 मंडलवार बार चार्ट्स व विषयवार पाई चार्ट</li>
              <li><strong>रिपोर्ट व प्रिंट सेंटर:</strong> 1-क्लिक PDF व Word (DOC) एक्सपोर्ट</li>
              <li><strong>129 शिक्षक यूट्यूब वीडियो:</strong> नवाचार वीडियो व सीधे प्ले</li>
              <li><strong>स्मार्ट AI वॉइस असिस्टेंट:</strong> माइक से बोलकर डैशबोर्ड कंट्रोल</li>
            </ol>
          </div>
        `
      };
    }

    // ----------------------------------------------------
    // 1. ALL MANDALS SUMMARY QUESTION / LIST
    // "कुल कितने मंडल हैं?", "सभी मंडल", "मंडलों की सूची", "how many mandals"
    // ----------------------------------------------------
    if (/कुल कितने मंडल|कितने मंडल|मंडलों की संख्या|सभी मंडल|मंडलों की सूची|how many mandals|total mandals/.test(text)) {
      const mandalCards = Object.entries(MANDAL_DATA).map(([mName, dList]) => {
        const normDists = dList.map(d => normalizeDistrictName(d));
        const mInns = inns.filter(i => normDists.includes(normalizeDistrictName(i.district)));
        const mTchs = tchs.filter(t => normDists.includes(normalizeDistrictName(t.district)));
        return {
          teacher_name: `${mName} मंडल`,
          district: `${dList.length} जिले (${dList.slice(0, 3).join(', ')}...)`,
          school: `शामिल जनपद: ${dList.join(', ')}`,
          innovation_title: `${mInns.length} शिक्षण नवाचार | ${mTchs.length} पंजीकृत शिक्षक`,
          main_topic: "Mandal Division",
          mandal_name: mName
        };
      });

      return {
        type: 'mandals_summary',
        title: "🏛️ उत्तर प्रदेश समस्त 18 मंडल",
        hindi: "उत्तर प्रदेश में कुल 18 प्रशासनिक मंडल और 75 जनपद हैं। सभी 18 मंडलों का विवरण स्क्रीन पर लोड कर दिया गया है।",
        english: "Uttar Pradesh comprises 18 administrative divisions (mandals) across 75 districts. Complete mandal list is displayed on screen.",
        details: "आप किसी भी मंडल का नाम बोलकर (जैसे 'वाराणसी मंडल', 'गोरखपुर मंडल') उसके सभी जिलों का विवरण देख सकते हैं।",
        actionLabel: "मंडल रिपोर्ट देखें ↗",
        actionFn: () => {
          const menuReport = document.querySelector('[data-view="report"]');
          if (menuReport) menuReport.click();
        },
        listTitle: "🏛️ उत्तर प्रदेश के समस्त 18 मंडल विवरण",
        listType: 'innovations',
        items: mandalCards
      };
    }

    // ----------------------------------------------------
    // 2. SPECIFIC MANDAL Q&A QUESTION (18 Mandals)
    // "वाराणसी मंडल में कितने नवाचार हैं?", "मेरठ मंडल का डेटा", "गोरखपुर मंडल", etc.
    // ----------------------------------------------------
    const matchedMandal = findMandalInText(text);
    if (matchedMandal) {
      const dists = MANDAL_DATA[matchedMandal] || [];
      const normDists = dists.map(d => normalizeDistrictName(d));
      const mandalInns = inns.filter(i => normDists.includes(normalizeDistrictName(i.district)));
      const mandalTchs = tchs.filter(t => normDists.includes(normalizeDistrictName(t.district)));

      return {
        type: 'district_combined',
        title: `🏛️ ${matchedMandal} मंडल विवरण`,
        hindi: `${matchedMandal} मंडल में ${dists.length} जिले (${dists.join(', ')}) आते हैं। इसमें बेसिक शिक्षा के कुल ${mandalTchs.length} शिक्षक पंजीकृत हैं, जिनमें से ${mandalInns.length} शिक्षकों के नवाचार पोर्टल पर अपलोडेड हैं। संपूर्ण सूची स्क्रीन पर लोड कर दी गई है।`,
        english: `${matchedMandal} division comprises ${dists.length} districts (${dists.join(', ')}), with ${mandalTchs.length} registered teachers and ${mandalInns.length} uploaded innovations. Complete list is displayed on screen.`,
        details: `शामिल जनपद: ${dists.join(', ')} | पंजीकृत शिक्षक: ${mandalTchs.length} | अपलोडेड नवाचार: ${mandalInns.length}`,
        actionLabel: `${matchedMandal} मंडल तालिका देखें ↗`,
        actionFn: () => {
          if (typeof window.onMandalClick === 'function') window.onMandalClick(matchedMandal);
          const tbl = document.getElementById('innovations-table-container');
          if (tbl) tbl.scrollIntoView({ behavior: 'smooth' });
        },
        listTitle: `🏛️ ${matchedMandal} मंडल (${mandalTchs.length} पंजीकृत शिक्षक | ${mandalInns.length} अपलोडेड नवाचार)`,
        listType: 'district_combined',
        district: `${matchedMandal} मंडल`,
        innovations: mandalInns,
        teachers: mandalTchs,
        items: mandalInns.length > 0 ? mandalInns : mandalTchs
      };
    }

    // ----------------------------------------------------
    // 3. DATA AUDIT: OUTSIDE UP TEACHERS (10 Teachers)
    // "बाहरी राज्य", "outside up", "अन्य राज्य", "गैर यूपी", "दूसरे राज्य"
    // ----------------------------------------------------
    if (/बाहरी राज्य|outside up|अन्य राज्य|गैर यूपी|दूसरे राज्य|बाहर के शिक्षक|other state/.test(text)) {
      const outsideList = (dataCheck.outside_up || []).map(o => ({
        teacher_id: o.teacher_id,
        teacher_name: o.name,
        name: o.name,
        district: o.district || o.city || 'Other State',
        school: `${o.school || 'School'} (ब्लॉक: ${o.block || ''}, जिला: ${o.district || ''})`,
        innovation_title: `बाहरी राज्य प्रविष्टि (मोबाइल: ${o.mobile || 'N/A'})`,
        main_topic: "Outside UP"
      }));

      return {
        type: 'data_check_outside',
        title: "⚠️ बाहरी राज्य (Outside UP) शिक्षक ऑडिट",
        hindi: `UDGAM डेटा ऑडिट में कुल ${outsideList.length} शिक्षक उत्तर प्रदेश से बाहर (अन्य राज्यों जैसे केरल, मध्य प्रदेश आदि) के चिन्हित किए गए हैं। इनकी पूर्ण सूची स्क्रीन पर प्रदर्शित है।`,
        english: `Data audit identified ${outsideList.length} teachers registered from outside Uttar Pradesh. Full list is displayed on screen.`,
        details: "यह प्रविष्टियां समीक्षा हेतु डेटा चेक ऑडिट सूची में दर्ज हैं।",
        actionLabel: "डेटा चेक दृश्य देखें ↗",
        actionFn: () => {
          const menuDc = document.querySelector('[data-view="data-check"]');
          if (menuDc) menuDc.click();
        },
        listTitle: `⚠️ बाहरी राज्य शिक्षक सूची (कुल ${outsideList.length} शिक्षक चिन्हित)`,
        listType: 'teachers',
        teachers: outsideList,
        items: outsideList
      };
    }

    // ----------------------------------------------------
    // 4. DATA AUDIT: MISMATCH / DISCREPANCIES (36 Teachers)
    // "बेमेल डेटा", "mismatch", "डेटा विसंगति", "गलत प्रविष्टि", "डेटा त्रुटि"
    // ----------------------------------------------------
    if (/बेमेल डेटा|mismatch|डेटा विसंगति|गलत प्रविष्टि|डेटा त्रुटि|mismatched/.test(text)) {
      const mismatchList = (dataCheck.mismatches || []).map(m => ({
        teacher_id: m.teacher_id,
        teacher_name: m.name,
        name: m.name,
        district: m.portal_district,
        school: `${m.school || 'School'} | पोर्टल जिला: ${m.portal_district} vs वास्तविक: ${m.actual_district}`,
        innovation_title: `${m.location_flag || 'विसंगति'} -> वास्तविक जिला: ${m.actual_district}`,
        main_topic: "Data Mismatch"
      }));

      return {
        type: 'data_check_mismatch',
        title: "⚠️ बेमेल डेटा (Mismatch) ऑडिट रिपोर्ट",
        hindi: `डेटा ऑडिट सत्यापन में कुल ${mismatchList.length} बेमेल (Mismatch) प्रविष्टियां पाई गई हैं, जिनमें ब्लॉक व जनपद में अंतर है। इनकी सूची स्क्रीन पर लोड कर दी गई है।`,
        english: `Data audit verified ${mismatchList.length} mismatch entries with block-district discrepancies. Complete list is displayed on screen.`,
        details: "इन शिक्षकों के पोर्टल जनपद व वास्तविक ब्लॉक/विद्यालय में विसंगति पाई गई है।",
        actionLabel: "डेटा चेक ऑडिट देखें ↗",
        actionFn: () => {
          const menuDc = document.querySelector('[data-view="data-check"]');
          if (menuDc) menuDc.click();
        },
        listTitle: `⚠️ बेमेल डेटा प्रविष्टियां (कुल ${mismatchList.length} Mismatches)`,
        listType: 'teachers',
        teachers: mismatchList,
        items: mismatchList
      };
    }

    // ----------------------------------------------------
    // 5. DATA AUDIT ENTIRE VIEW
    // "डेटा चेक", "ऑडिट रिपोर्ट", "data check", "डेटा सत्यापन"
    // ----------------------------------------------------
    if (/डेटा चेक|ऑडिट रिपोर्ट|data check|डेटा सत्यापन|वेरिफिकेशन|verification/.test(text)) {
      return {
        type: 'data_check_overview',
        title: "🔍 डेटा जाँच एवं सत्यापन ऑडिट",
        hindi: "डेटा ऑडिट में कुल 10 बाहरी राज्य और 36 बेमेल प्रविष्टियां चिन्हित हैं। सत्यापन तालिका स्क्रीन पर खोल दी गई है।",
        english: "Data check audit flagged 10 outside-UP and 36 mismatch entries. Audit view is opened on screen.",
        details: "10 Outside UP + 36 Discrepancies = कुल 46 ऑडिट रिकॉर्ड्स।",
        actionLabel: "डेटा चेक तालिका देखें ↗",
        actionFn: () => {
          const menuDc = document.querySelector('[data-view="data-check"]');
          if (menuDc) menuDc.click();
        }
      };
    }

    // ----------------------------------------------------
    // 6. SCHOOL TYPES QUESTIONS (विद्यालय प्रकार)
    // ----------------------------------------------------
    // A. Composite School ("कम्पोजिट विद्यालय", "कंपोजिट")
    if (/कम्पोजिट|कंपोजिट|composite/.test(text)) {
      const compTchs = tchs.filter(t => /composite|कम्पोजिट|composit/i.test(t.school || ''));
      const compInns = inns.filter(i => /composite|कम्पोजिट|composit/i.test((i.school || '') + (i.innovation_title || '')));
      return {
        type: 'school_composite',
        title: "🏫 कम्पोजिट विद्यालय शिक्षक एवं नवाचार",
        hindi: `UDGAM पोर्टल पर कम्पोजिट विद्यालयों से कुल ${compTchs.length} शिक्षक एवं ${compInns.length} नवाचार पंजीकृत हैं। इनकी सूची स्क्रीन पर प्रस्तुत है।`,
        english: `A total of ${compTchs.length} teachers and ${compInns.length} innovations from Composite Schools are registered. List is displayed on screen.`,
        details: `कम्पोजिट विद्यालयों के कुल ${compTchs.length} शिक्षक बेसिक शिक्षा परिषद में सक्रिय हैं।`,
        listTitle: `🏫 कम्पोजिट विद्यालय सूची (${compTchs.length} शिक्षक | ${compInns.length} नवाचार)`,
        listType: compInns.length > 0 ? 'innovations' : 'teachers',
        innovations: compInns,
        teachers: compTchs,
        items: compInns.length > 0 ? compInns : compTchs
      };
    }

    // B. Upper Primary / UPS / JHS ("उच्च प्राथमिक विद्यालय", "ups", "jhs")
    // NOTE: Must check BEFORE Primary (PS) because 'प्राथमिक' is a substring of 'उच्च प्राथमिक'!
    if (/उच्च प्राथमिक|upper primary|\bups\b|\bjhs\b|जूनियर हाई|उच्च प्राथमिक विद्यालय/.test(text)) {
      const upsTchs = tchs.filter(t => /\bups\b|\bjhs\b|उच्च प्राथमिक|upper primary/i.test(t.school || ''));
      const upsInns = inns.filter(i => /\bups\b|\bjhs\b|उच्च प्राथमिक|upper primary/i.test((i.school || '') + (i.innovation_title || '')));
      return {
        type: 'school_ups',
        title: "🏫 उच्च प्राथमिक विद्यालय (UPS / JHS) शिक्षक",
        hindi: `उच्च प्राथमिक विद्यालयों (UPS/JHS) से कुल ${upsTchs.length} शिक्षक पंजीकृत हैं। इनकी सूची स्क्रीन पर लोड कर दी गई है।`,
        english: `A total of ${upsTchs.length} teachers from Upper Primary Schools (UPS/JHS) are registered. Complete list is displayed on screen.`,
        details: `उच्च प्राथमिक स्तर के कुल ${upsTchs.length} शिक्षक एवं नवाचार।`,
        listTitle: `🏫 उच्च प्राथमिक विद्यालय (UPS/JHS) सूची (कुल ${upsTchs.length} शिक्षक)`,
        listType: 'teachers',
        teachers: upsTchs,
        innovations: upsInns,
        items: upsTchs
      };
    }

    // C. Primary School / PS ("प्राथमिक विद्यालय", "प्राइमरी स्कूल", "ps")
    if (/प्राथमिक विद्यालय|प्राइमरी स्कूल|primary school|\bps\b|पीएस|प्राथमिक/.test(text)) {
      const psTchs = tchs.filter(t => /\bps\b|प्राथमिक|primary/i.test(t.school || ''));
      const psInns = inns.filter(i => /\bps\b|प्राथमिक|primary/i.test((i.school || '') + (i.innovation_title || '')));
      return {
        type: 'school_ps',
        title: "🏫 प्राथमिक विद्यालय (PS) शिक्षक",
        hindi: `प्राथमिक विद्यालयों (PS) से कुल ${psTchs.length} शिक्षक पंजीकृत हैं। इनकी सूची स्क्रीन पर प्रदर्शित है।`,
        english: `A total of ${psTchs.length} teachers from Primary Schools (PS) are registered. List is shown on screen.`,
        details: `प्राथमिक स्तर के कुल ${psTchs.length} शिक्षक पोर्टल पर पंजीकृत हैं।`,
        listTitle: `🏫 प्राथमिक विद्यालय (PS) शिक्षक सूची (कुल ${psTchs.length} शिक्षक)`,
        listType: 'teachers',
        teachers: psTchs,
        innovations: psInns,
        items: psTchs
      };
    }

    // D. PM SHRI Schools ("पीएम श्री विद्यालय", "pm shri")
    if (/पीएम श्री|pm shri|pmshri|pm-shri/.test(text)) {
      const pmTchs = tchs.filter(t => /pm shri|पीएम श्री|pmshri/i.test(t.school || ''));
      const pmInns = inns.filter(i => /pm shri|पीएम श्री|pmshri/i.test((i.school || '') + (i.innovation_title || '')));
      return {
        type: 'school_pmshri',
        title: "🌟 PM SHRI विद्यालय शिक्षक एवं नवाचार",
        hindi: `PM SHRI योजना के अंतर्गत कुल ${pmTchs.length} उत्कृष्ट विद्यालयों के शिक्षक व नवाचार पंजीकृत हैं। विवरण स्क्रीन पर उपलब्ध है।`,
        english: `Registered ${pmTchs.length} teachers and innovations under the PM SHRI scheme. Details displayed on screen.`,
        details: "भारत सरकार की PM SHRI योजना के तहत चयनित आदर्श विद्यालय।",
        listTitle: `🌟 PM SHRI विद्यालय सूची (कुल ${pmTchs.length} शिक्षक)`,
        listType: 'teachers',
        teachers: pmTchs,
        innovations: pmInns,
        items: pmTchs
      };
    }

    // E. KGBV / Kasturba ("कस्तूरबा विद्यालय", "kgbv")
    if (/कस्तूरबा|kgbv|kasturba/.test(text)) {
      const kgbvTchs = tchs.filter(t => /kgbv|कस्तूरबा/i.test(t.school || ''));
      return {
        type: 'school_kgbv',
        title: "🌸 कस्तूरबा गांधी बालिका विद्यालय (KGBV)",
        hindi: `कस्तूरबा गांधी बालिका विद्यालयों (KGBV) से कुल ${kgbvTchs.length} शिक्षिकाओं का विवरण स्क्रीन पर लोड कर दिया गया है।`,
        english: `Details for ${kgbvTchs.length} teachers from Kasturba Gandhi Balika Vidyalayas (KGBV) displayed on screen.`,
        details: "बालिका शिक्षा को समर्पित आवासीय कस्तूरबा विद्यालयों का डेटा।",
        listTitle: `🌸 कस्तूरबा गांधी बालिका विद्यालय (KGBV) सूची (कुल ${kgbvTchs.length} शिक्षक)`,
        listType: 'teachers',
        teachers: kgbvTchs,
        items: kgbvTchs
      };
    }

    // ----------------------------------------------------
    // 7. SPECIFIC PEDAGOGICAL SUBJECTS & TOPICS
    // ----------------------------------------------------
    // Math ("गणित", "math", "संख्या ज्ञान", "मैथ्स")
    if (/गणित|math|गणित किट|संख्या ज्ञान|मैथ्स/.test(text)) {
      const mathInns = inns.filter(i => /गणित|math|अंकगणित|संख्या/i.test((i.innovation_title || '') + (i.main_topic || '') + (i.sub_topic || '')));
      return {
        type: 'subject_math',
        title: "🔢 गणित नवाचार सूची",
        hindi: `UDGAM पोर्टल पर गणित विषय और गणितीय कौशलों पर कुल ${mathInns.length} नवाचार उपलब्ध हैं। सूची स्क्रीन पर प्रदर्शित है।`,
        english: `A total of ${mathInns.length} mathematical innovations are registered. List is displayed on screen.`,
        details: "गणित किट, संख्या ज्ञान व टीएलएम आधारित नवाचार।",
        listTitle: `🔢 गणित विषयक नवाचार सूची (कुल ${mathInns.length} नवाचार)`,
        listType: 'innovations',
        items: mathInns
      };
    }

    // Science ("विज्ञान", "science", "प्रयोगशाला", "साइंस", "लैब")
    if (/विज्ञान|science|प्रयोगशाला|साइंस|लैब/.test(text)) {
      const sciInns = inns.filter(i => /विज्ञान|science|प्रयोगशाला|लैब/i.test((i.innovation_title || '') + (i.main_topic || '') + (i.sub_topic || '')));
      return {
        type: 'subject_science',
        title: "🔬 विज्ञान नवाचार सूची",
        hindi: `विज्ञान विषय एवं प्रयोगशाला आधारित कुल ${sciInns.length} नवाचार UDGAM पोर्टल पर उपलब्ध हैं। विवरण स्क्रीन पर लोड कर दिया गया है।`,
        english: `There are ${sciInns.length} science and laboratory innovations registered. Displayed on screen.`,
        details: "वर्चुअल लैब, विज्ञान किट एवं प्रयोगात्मक शिक्षण नवाचार।",
        listTitle: `🔬 विज्ञान नवाचार सूची (कुल ${sciInns.length} नवाचार)`,
        listType: 'innovations',
        items: sciInns
      };
    }

    // Language / Hindi / English ("भाषा", "हिंदी", "अंग्रेजी", "english", "reading")
    if (/भाषा|हिंदी भाषा|अंग्रेजी|language|english|reading|भाषा विकास/.test(text)) {
      const langInns = inns.filter(i => /भाषा|हिंदी|अंग्रेजी|english|reading|अक्षर/i.test((i.innovation_title || '') + (i.main_topic || '') + (i.sub_topic || '')));
      return {
        type: 'subject_language',
        title: "📖 भाषा शिक्षण नवाचार",
        hindi: `भाषा (हिंदी एवं अंग्रेजी) शिक्षण पर कुल ${langInns.length} नवाचार स्क्रीन पर लोड कर दिए गए हैं।`,
        english: `Language education innovations (${langInns.length}) are displayed on screen.`,
        details: "पठन कौशल, वर्तनी सुधार व भाषा अधिगम नवाचार।",
        listTitle: `📖 भाषा शिक्षण नवाचार सूची (कुल ${langInns.length} नवाचार)`,
        listType: 'innovations',
        items: langInns
      };
    }

    // NIPUN Bharat / FLN ("निपुण", "nipun", "fln", "बुनियादी साक्षरता")
    if (/निपुण|nipun|fln|बुनियादी साक्षरता|निपुण भारत|निपुण लक्ष्य/.test(text)) {
      const nipunInns = inns.filter(i => /निपुण|nipun|fln|बुनियादी/i.test((i.innovation_title || '') + (i.main_topic || '') + (i.sub_topic || '')));
      return {
        type: 'subject_nipun',
        title: "🎯 निपुण भारत / FLN नवाचार",
        hindi: `निपुण भारत मिशन और बुनियादी साक्षरता (FLN) पर कुल ${nipunInns.length} नवाचार स्क्रीन पर प्रदर्शित हैं।`,
        english: `Found ${nipunInns.length} innovations focused on NIPUN Bharat Mission and Foundational Literacy & Numeracy.`,
        details: "कक्षा 1 से 3 के बुनियादी अधिगम लक्ष्यों की प्राप्ति हेतु नवाचार।",
        listTitle: `🎯 निपुण भारत / FLN नवाचार सूची (कुल ${nipunInns.length} नवाचार)`,
        listType: 'innovations',
        items: nipunInns
      };
    }

    // Digital / ICT / Smart Class ("डिजिटल", "ict", "कंप्यूटर", "स्मार्ट क्लास", "digital", "ai")
    if (/डिजिटल|ict|आईसीटी|कंप्यूटर|स्मार्ट क्लास|computer|digital|एआई/.test(text)) {
      const ictInns = inns.filter(i => /डिजिटल|ict|कंप्यूटर|स्मार्ट|digital|app|ऑनलाइन/i.test((i.innovation_title || '') + (i.main_topic || '') + (i.sub_topic || '')));
      return {
        type: 'subject_ict',
        title: "💻 डिजिटल एवं ICT नवाचार",
        hindi: `डिजिटल व आईसीटी आधारित कुल ${ictInns.length} शिक्षण नवाचार स्क्रीन पर लोड कर दिए गए हैं।`,
        english: `Loaded ${ictInns.length} Digital & ICT-based educational innovations on screen.`,
        details: "स्मार्ट क्लास, ऐप्स, वर्चुअल टूल्स व कंप्यूटर आधारित शिक्षण।",
        listTitle: `💻 डिजिटल एवं ICT नवाचार सूची (कुल ${ictInns.length} नवाचार)`,
        listType: 'innovations',
        items: ictInns
      };
    }

    // Bal Sansad / Child Leadership ("बाल संसद", "मीना मंच", "बाल अधिकार")
    if (/बाल संसद|मीना मंच|बाल अधिकार|बाल नेतृत्व/.test(text)) {
      const balInns = inns.filter(i => /बाल संसद|मीना मंच|बाल अधिकार|बाल नेतृत्व|child leadership/i.test((i.innovation_title || '') + (i.main_topic || '') + (i.sub_topic || '')));
      return {
        type: 'subject_bal_sansad',
        title: "🧒 बाल संसद एवं बाल नेतृत्व नवाचार",
        hindi: `बाल संसद, मीना मंच व बाल नेतृत्व पर कुल ${balInns.length} नवाचार पोर्टल पर उपलब्ध हैं। सूची स्क्रीन पर प्रस्तुत है।`,
        english: `Found ${balInns.length} innovations for Bal Sansad, Meena Manch, and child leadership development.`,
        details: "छात्रों में लोकतांत्रिक मूल्यों व नेतृत्व विकास के नवाचार।",
        listTitle: `🧒 बाल संसद एवं बाल नेतृत्व सूची (कुल ${balInns.length} नवाचार)`,
        listType: 'innovations',
        items: balInns
      };
    }

    // Co-Curricular / Sports / Cultural ("को-करिकुलर", "co-curricular", "खेलकूद", "sports", "गतिविधि")
    if (/को-करिकुलर|co-curricular|खेलकूद|sports|गतिविधि|सांस्कृतिक|cultural/.test(text)) {
      const coInns = inns.filter(i => /co-curricular|गतिविधि|खेलकूद|sports|सांस्कृतिक/i.test((i.main_topic || '') + (i.sub_topic || '') + (i.innovation_title || '')));
      return {
        type: 'subject_cocurricular',
        title: "🏅 को-करिकुलर व खेलकूद नवाचार",
        hindi: `को-करिकुलर गतिविधियों और खेलकूद पर कुल ${coInns.length} नवाचार स्क्रीन पर प्रदर्शित हैं।`,
        english: `Displayed ${coInns.length} co-curricular and sports innovations on screen.`,
        details: "सर्वांगीण बाल विकास हेतु पाठ्यसहगामी क्रियाएं व खेल गतिविधियां।",
        listTitle: `🏅 को-करिकुलर व खेलकूद नवाचार सूची (कुल ${coInns.length} नवाचार)`,
        listType: 'innovations',
        items: coInns
      };
    }

    // Community Engagement / SMC ("कम्युनिटी", "समुदाय", "community", "smc", "अभिभावक")
    if (/कम्युनिटी|समुदाय|community|smc|अभिभावक/.test(text)) {
      const commInns = inns.filter(i => /community|समुदाय|smc|अभिभावक|सहभागिता/i.test((i.main_topic || '') + (i.sub_topic || '') + (i.innovation_title || '')));
      return {
        type: 'subject_community',
        title: "🤝 समुदाय सहभागिता एवं SMC नवाचार",
        hindi: `समुदाय सहभागिता व विद्यालय प्रबंध समिति (SMC) पर कुल ${commInns.length} नवाचार पोर्टल पर दर्ज हैं। सूची स्क्रीन पर प्रस्तुत है।`,
        english: `Found ${commInns.length} community engagement and SMC innovations on screen.`,
        details: "समुदाय जुड़ाव, अभिभावक संपर्क व जनसहयोग आधारित नवाचार।",
        listTitle: `🤝 समुदाय सहभागिता नवाचार सूची (कुल ${commInns.length} नवाचार)`,
        listType: 'innovations',
        items: commInns
      };
    }

    // Leadership ("नेतृत्व", "leadership", "प्रबंधन")
    if (/नेतृत्व|leadership|प्रबंधन|शाला प्रबंधन/.test(text)) {
      const leadInns = inns.filter(i => /leadership|नेतृत्व|प्रबंधन/i.test((i.main_topic || '') + (i.sub_topic || '') + (i.innovation_title || '')));
      return {
        type: 'subject_leadership',
        title: "👔 शाला नेतृत्व एवं प्रबंधन नवाचार",
        hindi: `शाला नेतृत्व एवं संस्थागत प्रबंधन पर कुल ${leadInns.length} नवाचार स्क्रीन पर लोड किए गए हैं।`,
        english: `Found ${leadInns.length} school leadership and management innovations on screen.`,
        details: "प्रधानाध्यापक नेतृत्व, नवाचारी प्रबंधन व कार्य संस्कृति।",
        listTitle: `👔 शाला नेतृत्व नवाचार सूची (कुल ${leadInns.length} नवाचार)`,
        listType: 'innovations',
        items: leadInns
      };
    }

    // Green School / Eco Club ("ग्रीन स्कूल", "इको क्लब", "पर्यावरण", "हरित विद्यालय")
    if (/ग्रीन स्कूल|इको क्लब|पर्यावरण|eco club|हरित विद्यालय|स्कूल परिवेश/.test(text)) {
      const ecoInns = inns.filter(i => /green|eco|पर्यावरण|परिवेश|हरित/i.test((i.main_topic || '') + (i.sub_topic || '') + (i.innovation_title || '')));
      return {
        type: 'subject_eco',
        title: "🌱 पर्यावरण एवं ग्रीन स्कूल नवाचार",
        hindi: "पर्यावरण संरक्षण, इको क्लब एवं हरित विद्यालय परिवेश पर नवाचार स्क्रीन पर लोड कर दिए गए हैं।",
        english: "Displaying environmental education and green school innovations on screen.",
        details: "पर्यावरण संवर्धन, पौधरोपण व स्वच्छ हरित विद्यालय परिसर।",
        listTitle: `🌱 पर्यावरण एवं हरित विद्यालय नवाचार सूची (कुल ${ecoInns.length} नवाचार)`,
        listType: 'innovations',
        items: ecoInns
      };
    }

    // ----------------------------------------------------
    // 8. GOOGLE DRIVE DOCUMENTS QUESTION
    // "गूगल ड्राइव लिंक", "दस्तावेज़", "drive links", "pdf"
    // ----------------------------------------------------
    if (/गूगल ड्राइव|drive link|दस्तावेज़|डॉक्यूमेंट|pdf/.test(text)) {
      const driveInns = inns.filter(i => i.drive_link);
      return {
        type: 'drive_list',
        title: "📄 गूगल ड्राइव दस्तावेज़ वाले नवाचार",
        hindi: `UDGAM पोर्टल पर कुल ${driveInns.length} नवाचारों के आधिकारिक गूगल ड्राइव दस्तावेज़ उपलब्ध हैं। सूची स्क्रीन पर प्रदर्शित है।`,
        english: `A total of ${driveInns.length} innovations have official Google Drive documents linked. Displayed on screen.`,
        details: "आप किसी भी नवाचार के ड्राइव बटन पर क्लिक करके उसकी विस्तृत पीडीएफ या फाइल देख सकते हैं।",
        listTitle: `📄 गूगल ड्राइव दस्तावेज़ वाले नवाचार (कुल ${driveInns.length} दस्तावेज़)`,
        listType: 'innovations',
        items: driveInns
      };
    }

    // ----------------------------------------------------
    // 9. TOTAL TEACHERS COUNT QUESTION
    // "कुल कितने शिक्षक हैं?", "शिक्षकों की संख्या बताओ", "how many teachers"
    // ----------------------------------------------------
    if (/कुल कितने शिक्षक|कितने टीचर|शिक्षकों की संख्या|कुल शिक्षक|how many teachers|total teachers|number of teachers|शिक्षकों की सूची|टीचर लिस्ट/.test(text) && !findDistrictInText(text) && !findMandalInText(text)) {
      const counts = {};
      tchs.forEach(t => {
        const d = normalizeDistrictName(t.district);
        if (d) counts[d] = (counts[d] || 0) + 1;
      });
      const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
      return {
        type: 'teachers_summary',
        title: "👥 शिक्षक आंकड़े व सूची",
        hindi: `UDGAM पोर्टल पर वर्तमान में उत्तर प्रदेश बेसिक शिक्षा के कुल ${totalTeachers.toLocaleString('en-IN')} शिक्षक पंजीकृत हैं। इनकी सूची स्क्रीन पर खोल दी गई है।`,
        english: `Currently, a total of ${totalTeachers.toLocaleString('en-IN')} teachers are registered on the UDGAM portal. Complete list is displayed on screen.`,
        details: "शीर्ष जिले: हरदोई (229), जौनपुर (152), आजमगढ़ (66), सीतापुर (65)।",
        actionLabel: "शिक्षक डेटा देखें ↗",
        actionFn: () => {
          const card = document.getElementById('teacher-profile-card');
          if (card) card.scrollIntoView({ behavior: 'smooth' });
        },
        listTitle: `👥 उत्तर प्रदेश पंजीकृत शिक्षक सूची (कुल ${totalTeachers.toLocaleString('en-IN')} शिक्षक)`,
        listType: 'teachers',
        topDistricts: sorted.slice(0, 8),
        items: tchs.slice(0, 100)
      };
    }

    // ----------------------------------------------------
    // 10. TOTAL INNOVATIONS COUNT QUESTION / LIST
    // "कुल कितने नवाचार हैं?", "नवाचारों की संख्या कितनी है?", "how many innovations"
    // ----------------------------------------------------
    if (/कुल कितने नवाचार|नवाचारों की संख्या|कितने नवाचार|कुल नवाचार|how many innovations|total innovations|number of innovations|नवाचारों की सूची|सभी नवाचार|नवाचार सूची/.test(text) && !findDistrictInText(text) && !findMandalInText(text)) {
      return {
        type: 'innovations_list',
        title: "💡 राज्य स्तरीय नवाचार सूची",
        hindi: `UDGAM पोर्टल पर कुल ${totalInnovations} राज्य स्तरीय शिक्षण नवाचार दर्ज हैं। इनकी संपूर्ण सूची स्क्रीन पर लोड कर दी गई है।`,
        english: `There are a total of ${totalInnovations} educational innovations registered on the UDGAM portal. The full list is now shown on your screen.`,
        details: "इनमें शिक्षा शास्त्र, टीएलएम, को-करिकुलर व समुदाय सहभागिता के नवाचार शामिल हैं।",
        actionLabel: "मुख्य तालिका देखें ↗",
        actionFn: () => {
          if (typeof window.clearDistrictFilter === 'function') window.clearDistrictFilter();
          const tbl = document.getElementById('innovations-table-container');
          if (tbl) tbl.scrollIntoView({ behavior: 'smooth' });
        },
        listTitle: `💡 राज्य स्तरीय नवाचार संपूर्ण सूची (कुल ${totalInnovations} नवाचार)`,
        listType: 'innovations',
        items: inns
      };
    }

    // ----------------------------------------------------
    // 11. TOTAL DISTRICTS QUESTION
    // "कुल कितने जिले हैं?", "कितने जनपद शामिल हैं?", "how many districts"
    // ----------------------------------------------------
    if (/कुल कितने जिले|कितने जनपद|जिलों की संख्या|how many districts|total districts/.test(text)) {
      return {
        title: "📍 जनपद आंकड़े",
        hindi: `डैशबोर्ड में उत्तर प्रदेश के सभी ${totalDistricts} जनपदों का संपूर्ण डेटा शामिल है।`,
        english: `The dashboard covers complete data for all ${totalDistricts} districts of Uttar Pradesh.`,
        details: "सभी 18 मंडलों के शिक्षक एवं नवाचार इस पोर्टल से जुड़े हैं।",
        actionLabel: "नक्शा देखें ↗",
        actionFn: () => { if (typeof window !== 'undefined' && window.location) window.location.href = 'map.html'; }
      };
    }

    // ----------------------------------------------------
    // 12. TOP / MAXIMUM INNOVATIONS DISTRICT QUESTION
    // "सबसे ज्यादा नवाचार किस जिले में हैं?", "सर्वाधिक नवाचार कहाँ हैं?", "top district"
    // ----------------------------------------------------
    if (/सबसे ज्यादा नवाचार|सर्वाधिक नवाचार|सबसे अधिक नवाचार|टॉप जिला|किस जिले में सबसे ज्यादा|most innovations|top district|रैंकिंग/.test(text)) {
      const counts = {};
      inns.forEach(i => {
        const d = normalizeDistrictName(i.district);
        if (d) counts[d] = (counts[d] || 0) + 1;
      });
      const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
      const top1 = sorted[0] || ['वाराणसी', 14];
      const top2 = sorted[1] || ['आगरा', 7];
      const topDistInns = getInnovationsForDistrict(top1[0]);

      return {
        type: 'top_district',
        title: `🏆 शीर्ष नवाचार जनपद: ${top1[0]}`,
        hindi: `सबसे अधिक ${top1[1]} नवाचार ${top1[0]} जनपद में दर्ज हैं! इसके बाद ${top2[0]} ${top2[1]} नवाचारों के साथ दूसरे स्थान पर है। ${top1[0]} के सभी ${top1[1]} नवाचारों की सूची स्क्रीन पर आ गई है।`,
        english: `${top1[0]} district leads with ${top1[1]} innovations, followed by ${top2[0]} with ${top2[1]} innovations.`,
        details: `${top1[0]} जनपद के सभी ${top1[1]} नवाचारों की सूची प्रदर्शित है।`,
        actionLabel: `${top1[0]} तालिका देखें ↗`,
        actionFn: () => {
          if (typeof window.selectDistrict === 'function') window.selectDistrict(top1[0]);
          const tbl = document.getElementById('innovations-table-container');
          if (tbl) tbl.scrollIntoView({ behavior: 'smooth' });
        },
        listTitle: `🏆 शीर्ष जनपद: ${top1[0]} के नवाचार (कुल ${topDistInns.length} नवाचार)`,
        listType: 'innovations',
        items: topDistInns,
        district: top1[0],
        topRankings: sorted.slice(0, 10)
      };
    }

    // ----------------------------------------------------
    // 13. TOP TEACHERS REGISTRATION DISTRICT QUESTION
    // "सबसे ज्यादा शिक्षक किस जिले में हैं?", "सर्वाधिक शिक्षक"
    // ----------------------------------------------------
    if (/सबसे ज्यादा शिक्षक|सर्वाधिक शिक्षक|सबसे अधिक शिक्षक|most teachers|top teachers district/.test(text)) {
      const counts = {};
      tchs.forEach(t => {
        const d = normalizeDistrictName(t.district);
        if (d) counts[d] = (counts[d] || 0) + 1;
      });
      const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
      const top1 = sorted[0] || ['हरदोई', 229];
      const top2 = sorted[1] || ['जौनपुर', 152];
      const distNameOnly = top1[0];
      const hardoiTeachers = getRegisteredTeachersForDistrict(distNameOnly);
      const hardoiInnovations = getInnovationsForDistrict(distNameOnly);

      return {
        type: 'district_combined',
        title: `👥 सर्वाधिक पंजीकृत शिक्षक जनपद: ${distNameOnly}`,
        hindi: `पंजीकृत शिक्षकों में ${top1[0]} कुल ${top1[1]} शिक्षकों के साथ प्रदेश में शीर्ष पर है, इसके बाद ${top2[0]} में ${top2[1]} शिक्षक पंजीकृत हैं। ${distNameOnly} के पंजीकृत शिक्षकों की सूची स्क्रीन पर लोड कर दी गई है।`,
        english: `${top1[0]} leads with ${top1[1]} registered teachers, followed by ${top2[0]} with ${top2[1]} teachers.`,
        details: `${distNameOnly} जनपद: कुल ${hardoiTeachers.length} पंजीकृत शिक्षक एवं ${hardoiInnovations.length} अपलोडेड नवाचार।`,
        actionLabel: `${distNameOnly} तालिका देखें ↗`,
        actionFn: () => {
          if (typeof window.selectDistrict === 'function') window.selectDistrict(distNameOnly);
          const tbl = document.getElementById('innovations-table-container');
          if (tbl) tbl.scrollIntoView({ behavior: 'smooth' });
        },
        listTitle: `👥 ${distNameOnly} (${hardoiTeachers.length} पंजीकृत शिक्षक | ${hardoiInnovations.length} अपलोडेड नवाचार)`,
        listType: 'district_combined',
        district: distNameOnly,
        innovations: hardoiInnovations,
        teachers: hardoiTeachers,
        items: hardoiInnovations.length ? hardoiInnovations : hardoiTeachers
      };
    }

    // ----------------------------------------------------
    // 14. TOPICS / SUBJECTS BREAKDOWN QUESTION
    // "किस विषय पर सबसे ज्यादा काम हुआ है?", "विषय क्या हैं?", "academic में कितने हैं?"
    // ----------------------------------------------------
    if (/किस विषय|विषय क्या|कितने विषय|टॉपिक|topics|subjects|academic|pedagogy|tlm/.test(text)) {
      let targetTopic = 'Academic';
      const matchedInns = inns.filter(i => (i.main_topic || '').toLowerCase().includes(targetTopic.toLowerCase()));
      return {
        type: 'topic_list',
        title: `📚 ${targetTopic} नवाचार सूची`,
        hindi: `सर्वाधिक 90 नवाचार 'Academic' पर हैं। ${targetTopic} के कुल ${matchedInns.length} नवाचारों की सूची स्क्रीन पर प्रदर्शित कर दी गई है।`,
        english: `${matchedInns.length} innovations found in ${targetTopic}. List is displayed on screen.`,
        details: "शिक्षा शास्त्र, टीएलएम व शिक्षण अधिगम सामग्री आधारित नवाचार।",
        actionLabel: "तालिका में देखें ↗",
        actionFn: () => {
          const sBox = document.getElementById('table-filter-search');
          if (sBox) {
            sBox.value = targetTopic;
            sBox.dispatchEvent(new Event('input', { bubbles: true }));
          }
          const tbl = document.getElementById('innovations-table-container');
          if (tbl) tbl.scrollIntoView({ behavior: 'smooth' });
        },
        listTitle: `📚 ${targetTopic} नवाचार सूची (कुल ${matchedInns.length} नवाचार)`,
        listType: 'innovations',
        items: matchedInns
      };
    }

    // ----------------------------------------------------
    // 15. YOUTUBE VIDEO QUESTION
    // "कितने नवाचारों के वीडियो हैं?", "यूट्यूब वीडियो कितने हैं?"
    // ----------------------------------------------------
    if (/यूट्यूब वीडियो|कितने वीडियो|वीडियो कितने|youtube links|how many videos|वीडियो वाले नवाचार/.test(text)) {
      const ytInns = inns.filter(i => i.youtube_link);
      return {
        type: 'youtube_list',
        title: "🎬 यूट्यूब वीडियो नवाचार सूची",
        hindi: `UDGAM पोर्टल पर कुल ${ytInns.length} शिक्षण नवाचारों के लाइव यूट्यूब वीडियो उपलब्ध हैं। इनकी सूची स्क्रीन पर प्रदर्शित है।`,
        english: `A total of ${ytInns.length} innovations have live YouTube demonstration videos available on the screen.`,
        details: "आप किसी भी नवाचार के वीडियो बटन पर क्लिक करके सीधे देख सकते हैं।",
        actionLabel: "यूट्यूब हब खोलें ↗",
        actionFn: () => { window.location.href = 'youtube.html'; },
        listTitle: `🎬 यूट्यूब वीडियो वाले नवाचार (कुल ${ytInns.length} वीडियो उपलब्ध)`,
        listType: 'innovations',
        items: ytInns
      };
    }

    // ----------------------------------------------------
    // 16. ABOUT UDGAM PORTAL QUESTION
    // "UDGAM क्या है?", "उद्गम का मतलब क्या है?", "यह पोर्टल किसलिए है?"
    // ----------------------------------------------------
    if (/udgam क्या है|उद्गम क्या है|यह पोर्टल क्या|डैशबोर्ड क्या है|about udgam|what is udgam/.test(text)) {
      return {
        title: "ℹ️ UDGAM परिचय",
        hindi: "UDGAM (उद्गम) राज्य शैक्षिक अनुसंधान और प्रशिक्षण परिषद (SCERT UP) का राज्य स्तरीय शिक्षण नवाचार डैशबोर्ड है।",
        english: "UDGAM is SCERT UP's State-Level Educational Innovation Dashboard showcasing exemplary classroom practices.",
        details: "यह 75 जनपदों के बेसिक शिक्षकों के नवाचारों की लाइव मॉनिटरिंग और दस्तावेजीकरण करता है।"
      };
    }

    // ----------------------------------------------------
    // 17. LAST SYNCED / UPDATED DATE QUESTION
    // "डेटा कब सिंक हुआ था?", "लास्ट सिंक कब हुआ?", "अंतिम अपडेट कब का है?"
    // ----------------------------------------------------
    if (/कब सिंक|कब अपडेट|लास्ट सिंक|अंतिम सिंक|when was it synced|last sync date/.test(text)) {
      const lastSynced = summary.last_synced || "23-10-2026";
      return {
        title: "🔄 सिंक स्थिति",
        hindi: `गूगल शीट से लाइव डेटा का अंतिम सफल सिंक ${lastSynced} को हुआ था।`,
        english: `Live data was last synced from Google Sheet on ${lastSynced}.`,
        details: "डैशबोर्ड गूगल शीट से 2-वे लाइव ऑटो-सिंक पर काम करता है।"
      };
    }

    // ----------------------------------------------------
    // 18. SPECIFIC TEACHER PROFILE & INNOVATION Q&A
    // "आजमगढ़ जनपद के अभिमन्यु यादव का टीचर प्रोफाइल दिखाएं", "अभिमन्यु यादव की प्रोफाइल", "नीलम राय का नवाचार क्या है"
    // ----------------------------------------------------
    const matchedTeacher = findTeacherInText(text);
    if (matchedTeacher) {
      const inn = matchedTeacher.innovation;
      const tch = matchedTeacher.teacher;
      const tName = matchedTeacher.name || (tch ? tch.name : (inn ? inn.teacher_name : 'शिक्षक'));
      const tDist = matchedTeacher.district || (tch ? tch.district : (inn ? inn.district : 'उत्तर प्रदेश'));
      const tSchool = (tch && tch.school) || (inn && inn.school) || findSchoolForTeacher(tName, tDist) || 'बेसिक शिक्षा परिषद विद्यालय';
      const tid = (tch && tch.teacher_id) || (inn && inn.teacher_id) || 'UDTEC';
      const title = inn ? inn.innovation_title : 'पंजीकृत शिक्षक (नवाचार प्रक्रियाधीन)';
      const topic = inn ? (inn.main_topic || 'Academic') : 'Academic';

      let hindiSpeech = '';
      if (inn && inn.innovation_title) {
        hindiSpeech = `${tDist} जनपद के शिक्षक ${tName} जी का टीचर प्रोफाइल कार्ड खोल दिया गया है। इनका नवाचार "${title}" है, जो विद्यालय ${tSchool} से संबंधित है।`;
      } else {
        hindiSpeech = `${tDist} जनपद के शिक्षक ${tName} जी का प्रोफाइल कार्ड प्रदर्शित कर दिया गया है। यह विद्यालय ${tSchool} के पंजीकृत शिक्षक हैं।`;
      }

      return {
        type: 'single_teacher',
        title: `👤 ${tName} (${tDist}) - शिक्षक प्रोफाइल`,
        hindi: hindiSpeech,
        english: `Opened profile for teacher ${tName} from ${tDist} (${tSchool}). Innovation: "${title}".`,
        details: `जनपद: ${tDist} | विद्यालय: ${tSchool} | विषय: ${topic} | ID: ${tid}`,
        actionLabel: "शिक्षक प्रोफाइल देखें ↗",
        actionFn: () => {
          if (typeof window.displayTeacherProfileByVoice === 'function') {
            window.displayTeacherProfileByVoice(matchedTeacher);
          } else if (typeof window.highlightNewEntryInTable === 'function') {
            window.highlightNewEntryInTable(tDist, tName, (inn && inn.teacher_id) || (tch && tch.teacher_id) || '');
          }
        },
        listTitle: `👤 ${tName} (${tDist}) - शिक्षक प्रोफाइल व नवाचार विवरण`,
        listType: 'single_teacher',
        teacher: tch,
        innovation: inn,
        district: tDist
      };
    }

    // ----------------------------------------------------
    // 19. SPECIFIC DISTRICT Q&A QUESTION (All 75 Districts)
    // "वाराणसी में कितने नवाचार हैं?", "गोरखपुर का हाल बताओ", "लखनऊ में कितने शिक्षक हैं?"
    // ----------------------------------------------------
    const matchedDistrict = findDistrictInText(text);
    if (matchedDistrict && /कितने|संख्या|क्या स्थिति|डेटा|बारे में|how many|count|tell me|details|हाल|सूची|दिखाओ|दिखाइए|दिखाएं|खोलो|खोलें|बताओ|बताएं|बताइए/.test(text)) {
      const distInns = getInnovationsForDistrict(matchedDistrict);
      const distTchs = getRegisteredTeachersForDistrict(matchedDistrict);
      const innoTitles = distInns.slice(0, 2).map(i => `"${i.innovation_title}"`).join(' एवं ');

      return {
        type: 'district_combined',
        title: `📍 ${matchedDistrict} विवरण`,
        hindi: `${matchedDistrict} जनपद में बेसिक शिक्षा के कुल ${distTchs.length} शिक्षक पंजीकृत हैं, जिनमें से ${distInns.length} शिक्षकों के नवाचार पोर्टल पर अपलोडेड हैं। इनकी संपूर्ण सूची स्क्रीन पर लोड कर दी गई है।`,
        english: `In ${matchedDistrict} district, there are ${distTchs.length} registered teachers, and ${distInns.length} uploaded innovations. Complete list is displayed on screen.`,
        details: innoTitles ? `पंजीकृत शिक्षक: ${distTchs.length} | अपलोडेड नवाचार: ${distInns.length} | प्रमुख नवाचार: ${innoTitles}` : `पंजीकृत शिक्षक: ${distTchs.length} | अपलोडेड नवाचार: ${distInns.length} | जनपद ${matchedDistrict} का डेटा लोड कर दिया गया है।`,
        actionLabel: `${matchedDistrict} की तालिका देखें ↗`,
        actionFn: () => {
          if (typeof window.selectDistrict === 'function') window.selectDistrict(matchedDistrict);
          const tbl = document.getElementById('innovations-table-container');
          if (tbl) tbl.scrollIntoView({ behavior: 'smooth' });
        },
        listTitle: `📍 ${matchedDistrict} (${distTchs.length} पंजीकृत शिक्षक | ${distInns.length} अपलोडेड नवाचार)`,
        listType: 'district_combined',
        district: matchedDistrict,
        innovations: distInns,
        teachers: distTchs,
        items: distInns.length > 0 ? distInns : distTchs
      };
    }

    // ----------------------------------------------------
    // 20. GRAPHS & CHARTS ANALYTICS Q&A QUESTION
    // "ग्राफ दिखाओ", "ग्राफ बताओ", "graps", "चार्ट दिखाओ", "पाई चार्ट", "बार चार्ट", "ग्राफ क्या कहता है"
    // ----------------------------------------------------
    if (/ग्राफ|ग्राफ़|ग्रेफ|graps|graph|graphs|चार्ट|chart|charts|पाई चार्ट|बार चार्ट|लाइन चार्ट|डोनट चार्ट|एनालिटिक्स चार्ट|डेटा चार्ट/.test(text)) {
      let chartType = 'bar';
      let chartTypeNameHindi = 'बार चार्ट (Bar Chart)';
      if (/पाई|pie/.test(text)) {
        chartType = 'pie';
        chartTypeNameHindi = 'पाई चार्ट (Pie Chart)';
      } else if (/डोनट|doughnut/.test(text)) {
        chartType = 'doughnut';
        chartTypeNameHindi = 'डोनट चार्ट (Doughnut Chart)';
      } else if (/लाइन|line/.test(text)) {
        chartType = 'line';
        chartTypeNameHindi = 'लाइन चार्ट (Line Chart)';
      }

      const wantsFullModal = /पूरा|फुल|full|बड़ा|पैनल|panel|गहराई|deep|विस्तृत/.test(text);

      const mandalBreakdown = [
        { name: 'वाराणसी मंडल', inns: 23, tchs: 224, pct: 100, color: '#16a34a' },
        { name: 'गोरखपुर मंडल', inns: 9, tchs: 62, pct: 39, color: '#0284c7' },
        { name: 'लखनऊ मंडल', inns: 9, tchs: 430, pct: 39, color: '#7c3aed' },
        { name: 'अयोध्या मंडल', inns: 8, tchs: 106, pct: 35, color: '#f59e0b' },
        { name: 'आगरा मंडल', inns: 8, tchs: 71, pct: 35, color: '#0ea5e9' },
        { name: 'आजमगढ़ मंडल', inns: 7, tchs: 94, pct: 30, color: '#ef4444' }
      ];

      return {
        type: 'chart_analytics',
        title: `📊 ${chartTypeNameHindi} एवं एनालिटिक्स विश्लेषण`,
        hindi: `उत्तर प्रदेश के 18 मंडलों और 75 जनपदों का लाइव ${chartTypeNameHindi} स्क्रीन पर प्रदर्शित कर दिया गया है। ग्राफ के अनुसार, शिक्षण नवाचारों में वाराणसी मंडल 23 नवाचारों के साथ प्रदेश में शीर्ष पर है, जबकि शिक्षक पंजीकरण में लखनऊ मंडल 430 शिक्षकों के साथ पहले स्थान पर है।`,
        english: `Live ${chartTypeNameHindi} for 18 mandals and 75 districts is now displayed on your screen. Varanasi division leads in innovation uploads with 23 innovations, while Lucknow division leads in teacher registrations with 430 teachers.`,
        details: "शीर्ष नवाचार मंडल: वाराणसी (23), गोरखपुर (9), लखनऊ (9)। शीर्ष शिक्षक मंडल: लखनऊ (430), वाराणसी (224), अयोध्या (106)।",
        actionLabel: wantsFullModal ? "पूर्ण एनालिटिक्स पैनल देखें ↗" : "मुख्य डैशबोर्ड पर ग्राफ देखें ↗",
        actionFn: () => {
          if (wantsFullModal && typeof window.openChartAnalyticsModal === 'function') {
            window.openChartAnalyticsModal();
          } else {
            highlightChartBox(chartType);
          }
        },
        listTitle: `📊 UDGAM 18 मंडल एवं 75 जनपद ग्राफिकल विश्लेषण (${chartTypeNameHindi})`,
        listType: 'chart_analytics',
        chartType: chartType,
        mandalBreakdown: mandalBreakdown
      };
    }

    // ----------------------------------------------------
    // 21. BASIC EDUCATION & DEPARTMENTAL SCHEMES ENCYCLOPEDIA (बेसिक शिक्षा ज्ञानकोश)
    // निपुण भारत, मानव संपदा, दीक्षा, प्रेरणा, कायाकल्प, डीबीटी, शिक्षक संकुल/ARP, KGBV, PM-SHRI, UDISE+, बाल वाटिका
    // ----------------------------------------------------
    // A. निपुण भारत मिशन / FLN / निपुण लक्ष्य
    if (/निपुण भारत|nipun bharat|निपुण मिशन|fln|बुनियादी साक्षरता|निपुण लक्ष्य/.test(text)) {
      return {
        type: 'smart_knowledge_topic',
        title: "🎯 निपुण भारत मिशन (NIPUN Bharat & FLN)",
        hindi: "निपुण भारत मिशन का उद्देश्य कक्षा 1 से 3 तक के सभी बच्चों को बुनियादी साक्षरता और संख्या ज्ञान (FLN) में दक्ष बनाना है। इसके अंतर्गत कक्षा 1 में 20 शब्द, कक्षा 2 में 45 शब्द और कक्षा 3 में 60 शब्द प्रति मिनट प्रवाह से पढ़ने तथा गणित में 75% दक्षता का लक्ष्य है।",
        english: "NIPUN Bharat Mission aims for foundational literacy and numeracy for grades 1-3 with defined fluency and numeracy benchmarks.",
        details: "लक्ष्य: कक्षा 1 (20 शब्द/मिनट), कक्षा 2 (45 शब्द/मिनट), कक्षा 3 (60 शब्द/मिनट) व 75% गणितीय संक्रियाएं।",
        actionLabel: "निपुण मिशन पोर्टल ↗",
        actionFn: () => { window.open('https://prernaup.in', '_blank'); },
        listTitle: "🎯 निपुण भारत मिशन (NIPUN Bharat & FLN Guidelines)",
        listType: 'knowledge_item',
        query: text
      };
    }

    // B. मानव संपदा पोर्टल (ehrms.upsdc.gov.in)
    if (/मानव संपदा|मानव सम्पदा|ehrms|अवकाश कैसे लें|leave कैसे|छुट्टी कैसे|सर्विस बुक|service book/.test(text)) {
      return {
        type: 'smart_knowledge_topic',
        title: "💻 मानव संपदा पोर्टल (eHRMS - Basic Education UP)",
        hindi: "मानव संपदा पोर्टल (ehrms.upsdc.gov.in) उत्तर प्रदेश के सभी बेसिक शिक्षकों हेतु ऑनलाइन अवकाश (सीएल, मेडिकल, सीसीएल, मातृत्व अवकाश), ई-सर्विस बुक, ऑनलाइन ट्रांसफर और संपत्ति घोषणा का आधिकारिक पोर्टल है।",
        english: "Manav Sampada portal manages teacher online leaves, e-Service Book, transfers, and annual property returns.",
        details: "ऑनलाइन अवकाश, ई-सर्विस बुक व वार्षिक संपत्ति विवरणी हेतु आधिकारिक पोर्टल।",
        actionLabel: "मानव संपदा पोर्टल खोलें ↗",
        actionFn: () => { window.open('https://ehrms.upsdc.gov.in', '_blank'); },
        listTitle: "💻 मानव संपदा पोर्टल (eHRMS Guidelines)",
        listType: 'knowledge_item',
        query: text
      };
    }

    // C. दीक्षा ऐप व पोर्टल (DIKSHA App)
    if (/दीक्षा|diksha|निष्ठा प्रशिक्षण|nishtha|क्यूआर कोड|qr code/.test(text)) {
      return {
        type: 'smart_knowledge_topic',
        title: "📱 दीक्षा पोर्टल एवं ऐप (DIKSHA Platform)",
        hindi: "दीक्षा (DIKSHA) राष्ट्रीय डिजिटल शिक्षा मंच है, जहाँ कक्षा 1 से 8 तक की पाठ्यपुस्तकों के क्यूआर कोड स्कैन करके डिजिटल पाठ्य सामग्री, शिक्षण वीडियो, और निष्ठा (NISHTHA) शिक्षक ऑनलाइन प्रशिक्षण प्राप्त किए जाते हैं।",
        english: "DIKSHA platform provides digital textbook learning via QR codes and NISHTHA teacher training modules.",
        details: "कक्षा 1 से 8 की डिजिटल पुस्तकें, टीएलएम और ऑनलाइन शिक्षक प्रशिक्षण मॉड्यूल्स।",
        actionLabel: "दीक्षा पोर्टल खोलें ↗",
        actionFn: () => { window.open('https://diksha.gov.in/explore', '_blank'); },
        listTitle: "📱 दीक्षा पोर्टल एवं ऐप (DIKSHA Resources)",
        listType: 'knowledge_item',
        query: text
      };
    }

    // D. प्रेरणा पोर्टल एवं प्रेरणा डीबीटी (Prerna Portal)
    if (/प्रेरणा पोर्टल|prerna portal|प्रेरणा dbt|प्रेरणा ऐप|prerna up/.test(text)) {
      return {
        type: 'smart_knowledge_topic',
        title: "📲 प्रेरणा पोर्टल एवं ऐप (Mission Prerna UP)",
        hindi: "मिशन प्रेरणा पोर्टल (prernaup.in) उत्तर प्रदेश बेसिक शिक्षा में छात्र-छात्राओं के ऑनलाइन नामांकन, आधार प्रमाणीकरण, मध्याह्न भोजन (MDM) ट्रैकिंग, और अभिभावकों के खातों में डीबीटी धनराशि के सत्यापन का केंद्रीय पोर्टल है।",
        english: "Prerna Portal manages student registration, Aadhaar verification, MDM reporting, and DBT transfers.",
        details: "छा छात्र आधार प्रमाणीकरण, डीबीटी सत्यापन और विद्यालय मॉनिटरिंग सिस्टम।",
        actionLabel: "प्रेरणा पोर्टल खोलें ↗",
        actionFn: () => { window.open('https://prernaup.in', '_blank'); },
        listTitle: "📲 प्रेरणा पोर्टल (Mission Prerna UP)",
        listType: 'knowledge_item',
        query: text
      };
    }

    // E. ऑपरेशन कायाकल्प (Operation Kayakalp)
    if (/कायाकल्प|kayakalp|ऑपरेशन कायाकल्प|19 पैरामीटर/.test(text)) {
      return {
        type: 'smart_knowledge_topic',
        title: "🏫 ऑपरेशन कायाकल्प (Operation Kayakalp - 19 Parameters)",
        hindi: "ऑपरेशन कायाकल्प के अंतर्गत उत्तर प्रदेश के परिषदीय विद्यालयों में 19 मूलभूत अवस्थापना सुविधाओं का संतृप्तीकरण किया जा रहा है, जिसमें शुद्ध पेयजल, बालक-बालिका हेतु अलग स्वच्छ शौचालय, टाइलीकरण, विद्युतीकरण, दिव्यांग सुलभ रैम्प और स्मार्ट क्लास शामिल हैं।",
        english: "Operation Kayakalp saturates UP basic schools with 19 fundamental infrastructure parameters.",
        details: "19 पैरामीटर: शुद्ध पेयजल, बालक/बालिका शौचालय, टाइलिंग, मल्टीपल हैंडवाशिंग, स्मार्ट क्लास, ब्लैकबोर्ड, रैम्प आदि।",
        actionLabel: "कायाकल्प विवरण ↗",
        actionFn: () => { window.open('https://prernaup.in', '_blank'); },
        listTitle: "🏫 ऑपरेशन कायाकल्प (19 आधारभूत सुविधाएं)",
        listType: 'knowledge_item',
        query: text
      };
    }

    // F. डीबीटी योजना (DBT ₹1200 Scheme)
    if (/डीबीटी|dbt|1200|यूनिफॉर्म के पैसे|ड्रेस का पैसा|जूता मोजा|स्वेटर/.test(text)) {
      return {
        type: 'smart_knowledge_topic',
        title: "💰 प्रत्यक्ष लाभ अंतरण (DBT ₹1200 Scheme)",
        hindi: "उत्तर प्रदेश बेसिक शिक्षा में प्रत्येक छात्र-छात्रा के माता-पिता के बैंक खाते में प्रत्यक्ष लाभ अंतरण (DBT) के माध्यम से कुल ₹1200 अंतरित किए जाते हैं: 2 जोड़ी यूनिफॉर्म (₹600), स्कूल बैग (₹175), स्वेटर (₹200), जूता-मोजा (₹125), और स्टेशनरी (₹100)।",
        english: "DBT transfers ₹1200 per student directly to parent bank accounts for uniform, sweater, bag, shoes, and stationery.",
        details: "₹1200 वितरण: 2 यूनिफॉर्म (₹600), स्वेटर (₹200), स्कूल बैग (₹175), जूता-मोजा (₹125), स्टेशनरी (₹100)।",
        actionLabel: "डीबीटी रिपोर्ट पोर्टल ↗",
        actionFn: () => { window.open('https://prernaup.in', '_blank'); },
        listTitle: "💰 डीबीटी योजना (₹1200 प्रति छात्र)",
        listType: 'knowledge_item',
        query: text
      };
    }

    // G. शिक्षक संकुल एवं एआरपी (Shikshak Sankul & ARP)
    if (/शिक्षक संकुल|संकुल शिक्षक|arp|एआरपी|सपोर्टिव सुपरविजन|मेंटरिंग/.test(text)) {
      return {
        type: 'smart_knowledge_topic',
        title: "🤝 शिक्षक संकुल एवं एकेडमिक रिसोर्स पर्सन (ARP)",
        hindi: "ब्लॉक स्तर पर 5 एकेडमिक रिसोर्स पर्सन (ARP - भाषा, गणित, विज्ञान, सामाजिक विषय) विद्यालयों में सपोर्टिव सुपरविजन व मेंटरिंग प्रदान करते हैं, जबकि न्याय पंचायत स्तर पर 5 शिक्षक संकुल मासिक बैठकों में शिक्षण नवाचारों और टीएलएम का आदान-प्रदान करते हैं।",
        english: "ARPs provide supportive supervision and mentoring while Shikshak Sankuls lead cluster-level learning exchanges.",
        details: "प्रत्येक ब्लॉक में 5 ARP एवं न्याय पंचायत स्तर पर 5 शिक्षक संकुल मासिक समीक्षा व ऑन-साइट मेंटरिंग करते हैं।",
        actionLabel: "मेंटरिंग गाइडलाइन्स ↗",
        actionFn: () => { window.open('https://prernaup.in', '_blank'); },
        listTitle: "🤝 शिक्षक संकुल एवं ARP मेंटरिंग प्रणाली",
        listType: 'knowledge_item',
        query: text
      };
    }

    // H. कस्तूरबा गांधी बालिका विद्यालय (KGBV)
    if (/केजीबीवी|kgbv|कस्तूरबा|कस्तूरबा गांधी/.test(text)) {
      return {
        type: 'smart_knowledge_topic',
        title: "🌸 कस्तूरबा गांधी बालिका विद्यालय (KGBV)",
        hindi: "कस्तूरबा गांधी बालिका विद्यालय (KGBV) शैक्षिक रूप से पिछड़े ब्लॉकों में वंचित वर्गों (अनुसूचित जाति, जनजाति, पिछड़ा वर्ग, अल्पसंख्यक व बीपीएल) की बालिकाओं हेतु कक्षा 6 से 12 तक निःशुल्क आवासीय गुणवत्तापूर्ण शिक्षा प्रदान करता है।",
        english: "KGBV provides free residential quality education for underprivileged girls in grades 6 through 12.",
        details: "75% सीटें SC/ST/OBC/अल्पसंख्यक एवं 25% सीटें BPL बालिकाओं हेतु आरक्षित हैं।",
        actionLabel: "KGBV विवरण ↗",
        actionFn: () => { window.open('https://samagrashiksha.education.gov.in', '_blank'); },
        listTitle: "🌸 कस्तूरबा गांधी बालिका विद्यालय (KGBV)",
        listType: 'knowledge_item',
        query: text
      };
    }

    // I. पीएम श्री विद्यालय (PM SHRI Schools)
    if (/पीएम श्री|pm shri|pm-shri/.test(text)) {
      return {
        type: 'smart_knowledge_topic',
        title: "🌟 पीएम श्री विद्यालय योजना (PM SHRI Schools)",
        hindi: "पीएम श्री (PM SHRI) योजना के अंतर्गत राष्ट्रीय शिक्षा नीति (NEP 2020) के अनुरूप चयनित विद्यालयों को अत्याधुनिक मॉडल स्कूलों में विकसित किया जा रहा है, जिसमें डिजिटल क्लासरूम, साइंस लैब्स, खेल सुविधाएं और हरित परिसर शामिल हैं।",
        english: "PM SHRI Schools are developed as exemplary model institutions aligned with NEP 2020.",
        details: "आधुनिक शिक्षण विधा, स्मार्ट क्लास, रोबोटिक्स/साइंस लैब व पर्यावरण अनुकूल ग्रीन स्कूल परिसर।",
        actionLabel: "PM SHRI पोर्टल ↗",
        actionFn: () => { window.open('https://pmshrischools.education.gov.in', '_blank'); },
        listTitle: "🌟 पीएम श्री विद्यालय योजना (PM SHRI Schools)",
        listType: 'knowledge_item',
        query: text
      };
    }

    // J. बाल वाटिका एवं विद्या प्रवेश (Balvatika)
    if (/बाल वाटिका|balvatika|विद्या प्रवेश|प्री-प्राइमरी/.test(text)) {
      return {
        type: 'smart_knowledge_topic',
        title: "👶 बाल वाटिका एवं विद्या प्रवेश (Pre-Primary Balvatika)",
        hindi: "बाल वाटिका 5 से 6 वर्ष की आयु के बच्चों हेतु कक्षा 1 से पूर्व का एक वर्षीय औपचारिक बुनियादी शिक्षा कार्यक्रम है, जिसमें खेल-आधारित गतिविधियों और 3 महीने के 'विद्या प्रवेश' मॉड्यूल द्वारा बच्चों को स्कूली शिक्षा के लिए तैयार किया जाता है।",
        english: "Balvatika prepares 5-6 year old children for grade 1 through play-based Vidya Pravesh modules.",
        details: "आंगनवाड़ी व प्राथमिक विद्यालयों के समन्वय से खेलकूद, चित्र-कहानी व बुनियादी भाषाई तैयारी।",
        actionLabel: "बाल वाटिका गाइड ↗",
        actionFn: () => { window.open('https://prernaup.in', '_blank'); },
        listTitle: "👶 बाल वाटिका एवं विद्या प्रवेश (Balvatika Guidelines)",
        listType: 'knowledge_item',
        query: text
      };
    }

    // K. राज्य शिक्षक पुरस्कार (State Teacher Award)
    if (/राज्य शिक्षक पुरस्कार|राज्य स्तरीय पुरस्कार|teacher award|पुरस्कार नियम/.test(text)) {
      return {
        type: 'smart_knowledge_topic',
        title: "🏆 राज्य स्तरीय शिक्षक पुरस्कार (State Teacher Awards UP)",
        hindi: "राज्य शिक्षक पुरस्कार बेसिक शिक्षा में असाधारण शिक्षण नवाचार, विद्यालय कायाकल्प, टीएलएम निर्माण और समुदाय सहभागिता हेतु शिक्षकों को शिक्षक दिवस (5 सितंबर) पर प्रदान किया जाता है। इसमें प्रशस्ति पत्र, स्मृति चिन्ह और सेवा विस्तार लाभ शामिल हैं।",
        english: "State Teacher Awards recognize exceptional teacher innovations, TLM creations, and community mobilization.",
        details: "वार्षिक राज्य स्तरीय पुरस्कार जो नवाचारी व समर्पित बेसिक शिक्षकों को सम्मानित करता है।",
        actionLabel: "शिक्षक पुरस्कार विवरण ↗",
        actionFn: () => { window.open('https://scertup.gov.in', '_blank'); },
        listTitle: "🏆 राज्य स्तरीय शिक्षक पुरस्कार (State Teacher Awards)",
        listType: 'knowledge_item',
        query: text
      };
    }

    // L. यू-डायस प्लस (UDISE+)
    if (/यूडायस|udise|यू-डायस/.test(text)) {
      return {
        type: 'smart_knowledge_topic',
        title: "📊 यू-डायस प्लस पोर्टल (UDISE+ Data System)",
        hindi: "UDISE+ (Unified District Information System for Education Plus) भारत सरकार का राष्ट्रीय शैक्षिक डेटाबेस है, जिसमें सभी विद्यालयों के छात्र, शिक्षक, आधारभूत सुविधाएं और परीक्षा परिणामों का वार्षिक प्रमाणीकरण किया जाता है।",
        english: "UDISE+ captures comprehensive annual data on students, teachers, and school infrastructure nationwide.",
        details: "छात्र प्रोफाइल (SDMS), शिक्षक प्रोफाइल (Teacher Module) और स्कूल प्रोफाइल (DCF) का प्रमाणीकरण।",
        actionLabel: "UDISE+ पोर्टल खोलें ↗",
        actionFn: () => { window.open('https://udiseplus.gov.in', '_blank'); },
        listTitle: "📊 यू-डायस प्लस (UDISE+ Guidelines)",
        listType: 'knowledge_item',
        query: text
      };
    }

    // M. हेल्पलाइन एवं टोल-फ्री सहायता
    if (/हेल्पलाइन|टोल फ्री|टोल-फ्री|helpline|कस्टमर केयर|सपोर्ट नंबर/.test(text)) {
      return {
        type: 'smart_knowledge_topic',
        title: "📞 बेसिक शिक्षा आधिकारिक हेल्पलाइन व टोल-फ्री नंबर",
        hindi: "उत्तर प्रदेश बेसिक शिक्षा से संबंधित किसी भी शिकायत, जिज्ञासा या तकनीकी सहायता हेतु राज्य स्तरीय टोल-फ्री हेल्पलाइन नंबर 1800-1800-666 और मानव संपदा हेल्पडेस्क 0522-2788500 उपलब्ध है।",
        english: "Basic Education state toll-free helpline is 1800-1800-666 and Manav Sampada helpdesk is 0522-2788500.",
        details: "टोल-फ्री हेल्पलाइन: 1800-1800-666 | मानव संपदा हेल्पडेस्क: 0522-2788500 (कार्यालय समय प्रातः 10 से सायं 5 बजे तक)।",
        actionLabel: "कॉल करें: 1800-1800-666 ↗",
        actionFn: () => { window.location.href = 'tel:18001800666'; },
        listTitle: "📞 बेसिक शिक्षा आधिकारिक हेल्पलाइन एवं संपर्क सूत्र",
        listType: 'knowledge_item',
        query: text
      };
    }

    // No Q&A match
    return null;
  }

  // Voice Assistant State
  let recognition = null;
  let isListening = false;
  let lastSpokenText = '';
  let commandAlreadyProcessed = false;

  // Initialize Speech Recognition
  function initSpeechEngine() {
    if (!isSpeechSupported) return null;
    try {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = true;
      rec.lang = 'hi-IN';

      rec.onstart = function () {
        isListening = true;
        commandAlreadyProcessed = false;
        lastSpokenText = '';
        updateHudState('listening', '🎙️ सुन रहा हूँ... बोलिए!');
        playSoundChime('start');
      };

      rec.onresult = function (event) {
        let fullTranscript = '';
        let isFinal = false;

        for (let i = 0; i < event.results.length; ++i) {
          fullTranscript += event.results[i][0].transcript + ' ';
          if (event.results[i].isFinal) isFinal = true;
        }
        fullTranscript = fullTranscript.trim();
        lastSpokenText = fullTranscript;
        updateHudTranscript(fullTranscript);

        // Process immediately when recognized as final
        if (isFinal && fullTranscript && !commandAlreadyProcessed) {
          commandAlreadyProcessed = true;
          processVoiceCommand(fullTranscript);
        }
      };

      rec.onerror = function (event) {
        console.warn("Speech recognition error:", event.error);
        if (event.error === 'not-allowed') {
          updateHudState('error', '⚠️ माइक्रोफ़ोन अनुमति नहीं मिली। कृपया ब्राउज़र में Allow करें।');
          showVisualAnswerCard('माइक्रोफ़ोन त्रुटि', 'ब्राउज़र में माइक्रोफ़ोन की अनुमति (Permission) दें।');
        } else if (event.error === 'no-speech') {
          updateHudState('idle', 'कोई आवाज़ सुनाई नहीं दी। पुनः माइक दबाएं।');
        } else {
          updateHudState('idle', 'त्रुटि: ' + event.error);
        }
        stopListening();
      };

      rec.onend = function () {
        isListening = false;
        // Fallback: If utterance ended but isFinal didn't trigger
        if (!commandAlreadyProcessed && lastSpokenText && lastSpokenText.length > 1) {
          commandAlreadyProcessed = true;
          processVoiceCommand(lastSpokenText);
        }

        const hud = document.getElementById('voice-hud-container');
        if (hud && hud.dataset.state === 'listening') {
          setTimeout(() => {
            if (!isListening) updateHudState('idle', 'माइक स्टैंडबाय पर है');
          }, 1500);
        }
      };

      return rec;
    } catch (e) {
      console.error("Speech init error:", e);
      return null;
    }
  }

  // Voice Command & Q&A NLP Master Processor
  function processVoiceCommand(rawText) {
    if (!rawText) return;
    const text = rawText.toLowerCase().trim();
    console.log("Voice Command / Question Detected:", text);

    // 0. TURN OFF VOICE COMMAND BY VOICE
    if (/वॉइस बंद करो|माइक बंद करो|वॉइस ऑफ|टर्न ऑफ|turn off voice|disable voice/.test(text)) {
      window.toggleVoiceFeature(false);
      return;
    }

    // 1. FIRST: CHECK IF IT IS A QUESTION ABOUT THE DATA (Q&A ENGINE)
    const qaResult = answerKnowledgeQuestion(text);
    if (qaResult) {
      playSoundChime('success');
      updateHudState('success', `✅ ${qaResult.hindi}`);
      showVisualAnswerCard(qaResult.title, qaResult.hindi, qaResult.details, qaResult.actionLabel, qaResult.actionFn);
      speakResponse(qaResult.hindi, qaResult.english);
      if (typeof qaResult.actionFn === 'function') {
        try { qaResult.actionFn(); } catch (e) {}
      }

      // 📋 AUTOMATICALLY DISPLAY COMPLETE RESULT LIST ON SCREEN
      showVoiceResultsModal({
        query: rawText,
        title: qaResult.title,
        hindi: qaResult.hindi,
        details: qaResult.details,
        listTitle: qaResult.listTitle,
        listType: qaResult.listType,
        chartType: qaResult.chartType,
        mandalBreakdown: qaResult.mandalBreakdown,
        items: qaResult.items,
        innovations: qaResult.innovations,
        teachers: qaResult.teachers,
        teacher: qaResult.teacher,
        innovation: qaResult.innovation,
        topRankings: qaResult.topRankings,
        topDistricts: qaResult.topDistricts,
        district: qaResult.district,
        actionFn: qaResult.actionFn
      });

      setTimeout(() => {
        if (!isListening) updateHudState('idle', 'माइक स्टैंडबाय पर है');
      }, 4000);
      return;
    }

    // 1.5 CLOSE OR REOPEN VOICE RESULTS LIST COMMANDS
    if (/सूची बंद करो|बंद करो|हटाओ|क्लोज|close list|close modal|close result/.test(text)) {
      closeVoiceResultsModal();
      speakResponse("परिणाम सूची बंद कर दी गई है।", "Results list is closed.");
      updateHudState('idle', 'परिणाम सूची बंद कर दी गई');
      return;
    }
    if (/सूची दिखाओ|परिणाम दिखाओ|रिजल्ट दिखाओ|शो लिस्ट|show list|show results/.test(text)) {
      const opened = reopenLastVoiceResults();
      if (opened) {
        speakResponse("परिणाम सूची स्क्रीन पर खोल दी गई है।", "Displaying recent results list.");
      } else {
        const inns = (window.UDGAM_DATA && window.UDGAM_DATA.innovations) || [];
        showVoiceResultsModal({
          query: "सभी नवाचार सूची",
          title: "💡 राज्य स्तरीय नवाचार सूची",
          hindi: "UDGAM पोर्टल पर कुल 129 राज्य स्तरीय नवाचार उपलब्ध हैं।",
          listTitle: "💡 राज्य स्तरीय नवाचार सूची (कुल 129 नवाचार)",
          listType: "innovations",
          items: inns
        });
        speakResponse("राज्य स्तरीय नवाचार सूची स्क्रीन पर लोड कर दी गई है।", "Loaded innovations list.");
      }
      return;
    }

    // 2. PROCESS AS UI / DASHBOARD / TOOL COMMAND
    let executed = false;
    let feedbackHindi = '';
    let feedbackEnglish = '';
    let detailText = '';
    let actionLabel = '';
    let actionFn = null;

    // HELP / COMMAND LIST
    if (/मदद|हेल्प|help|कमांड|क्या बोल सकते|commands/.test(text)) {
      window.openVoiceHelpModal();
      executed = true;
      feedbackHindi = "वॉइस कमांड गाइड खोल दी गई है।";
      feedbackEnglish = "Opened voice command guide.";
      detailText = "यहाँ आप समर्थित कमांड्स और पूछे जाने वाले प्रश्नों की सूची देख सकते हैं।";
    }

    // GOOGLE SHEET SYNC
    else if (/सिंक|sync|रिफ्रेश|अपडेट करो|डेटा लाओ/.test(text) && /शीट|sheet|गूगल|डेटा|data/.test(text)) {
      if (typeof window.triggerGoogleSheetSync === 'function') {
        window.triggerGoogleSheetSync();
      } else {
        fetch('/api/sync-google-sheet', { method: 'POST' });
      }
      executed = true;
      feedbackHindi = "गूगल शीट से लाइव डेटा सिंक किया जा रहा है...";
      feedbackEnglish = "Syncing live data from Google Sheet...";
      detailText = "बैकएंड से मास्टर डेटा अपडेट हो रहा है।";
    }

    // SHOW SMS ALERT MODAL
    else if (/एसएमएस|sms|मैसेज|नोटिफिकेशन|alert|अलर्ट/.test(text)) {
      if (typeof window.showLatestSyncAlertModal === 'function') {
        window.showLatestSyncAlertModal();
        executed = true;
      } else if (typeof window.showYoutubeSyncAlertModal === 'function') {
        window.showYoutubeSyncAlertModal();
        executed = true;
      }
      feedbackHindi = "लाइव सिंक अलर्ट प्रदर्शित किया गया है।";
      feedbackEnglish = "Displaying live sync SMS alert.";
    }

    // RESET / CLEAR FILTERS
    else if (/रीसेट|reset|क्लियर|clear|हटाओ|सभी जिले|सब दिखाओ|पूरा यूपी|all districts/.test(text)) {
      if (typeof window.clearDistrictFilter === 'function') {
        window.clearDistrictFilter();
      }
      const sTeacher = document.getElementById('search-teacher-input');
      if (sTeacher) { sTeacher.value = ''; sTeacher.dispatchEvent(new Event('input')); }
      const sTable = document.getElementById('table-filter-search');
      if (sTable) { sTable.value = ''; sTable.dispatchEvent(new Event('input')); }
      const ytSearch = document.getElementById('yt-search-input');
      if (ytSearch) { ytSearch.value = ''; ytSearch.dispatchEvent(new Event('input')); }
      executed = true;
      feedbackHindi = "सभी फ़िल्टर रीसेट कर दिए गए हैं। 75 जनपदों का पूरा डेटा दिख रहा है।";
      feedbackEnglish = "All filters reset. Showing complete data for all 75 districts.";
      detailText = "समस्त नवाचार व शिक्षक पुनः लोड हो गए हैं।";
    }

    // ----------------------------------------------------
    // SIDEBAR DASHBOARD VIEWS (MASTER DATA, 75 DISTRICTS, TEACHER DB, DATA CHECK, ETC.)
    // ----------------------------------------------------
    // A. Master Data View ("मास्टर डेटा", "मास्टर तालिका", "master data")
    else if (/मास्टर डेटा|मास्टर डाटा|मास्टर तालिका|master data|मास्टर व्यू/.test(text)) {
      const btn = document.querySelector('[data-view="master-data"]');
      if (btn) btn.click();
      executed = true;
      feedbackHindi = "शिक्षक नवाचार मास्टर डेटा तालिका खोल दी गई है।";
      feedbackEnglish = "Opening Teacher Innovations Master Data view.";
      detailText = "129 राज्य स्तरीय नवाचारों का विस्तृत मास्टर रिकॉर्ड।";
      const inns = (window.UDGAM_DATA && window.UDGAM_DATA.innovations) || [];
      showVoiceResultsModal({
        query: rawText,
        title: "💡 शिक्षक नवाचार मास्टर डेटा (129 नवाचार)",
        hindi: feedbackHindi,
        details: detailText,
        listTitle: "💡 शिक्षक नवाचार मास्टर डेटा (129 नवाचार)",
        listType: 'innovations',
        items: inns
      });
    }

    // B. 75 Districts Grid ("75 जिले ग्रिड", "75 जनपद", "जिले की ग्रिड", "75 districts")
    else if (/75 जिले|75 जनपद|जिले की ग्रिड|जनपद ग्रिड|75 districts|district grid/.test(text)) {
      const btn = document.querySelector('[data-view="75-districts"]') || document.querySelector('[data-view="district-teacher-lists"]');
      if (btn) btn.click();
      executed = true;
      feedbackHindi = "उत्तर प्रदेश के 75 जनपदों की ग्रिड खोल दी गई है।";
      feedbackEnglish = "Opening 75 Districts Grid view.";
      detailText = "75 जनपदों के नवाचार एवं शिक्षक आंकड़े।";
    }

    // C. District Teacher Lists View ("जिला वार शिक्षक सूची", "जनपद शिक्षक सूची")
    else if (/जिला वार|जनपद वार|जिलावार शिक्षक|district teacher/.test(text)) {
      const btn = document.querySelector('[data-view="district-teacher-lists"]') || document.querySelector('[data-view="75-districts"]');
      if (btn) btn.click();
      executed = true;
      feedbackHindi = "जिला वार शिक्षक एवं नवाचार सूची खोल दी गई है।";
      feedbackEnglish = "Opening District Teacher Lists.";
      detailText = "प्रत्येक जनपद के शिक्षकों का विस्तृत विवरण।";
    }

    // D. Data Check & Audit View ("डेटा चेक", "डेटा ऑडिट", "data check", "डेटा सत्यापन")
    else if (/डेटा चेक|डेटा चेकिंग|data check|डेटा ऑडिट|डेटा सत्यापन/.test(text)) {
      const btn = document.querySelector('[data-view="data-check"]');
      if (btn) btn.click();
      executed = true;
      feedbackHindi = "डेटा जाँच एवं सत्यापन ऑडिट रिपोर्ट खोल दी गई है।";
      feedbackEnglish = "Opening Data Check Audit view.";
      detailText = "बाहरी राज्य (10) एवं बेमेल डेटा (36) की सत्यापन रिपोर्ट।";
    }

    // E. Teacher Database Report ("शिक्षक डेटाबेस", "शिक्षक डायरेक्टरी", "teacher db", "1522 शिक्षक")
    else if (/शिक्षक डेटाबेस|शिक्षक डाटाबेस|teacher db|शिक्षक डायरेक्टरी|teacher directory|समस्त शिक्षक/.test(text)) {
      const btn = document.querySelector('[data-view="teacherdb-report"]') || document.querySelector('[data-view="teacher-list"]');
      if (btn) btn.click();
      executed = true;
      feedbackHindi = "पोर्टल पंजीकृत समस्त 1,522 शिक्षकों की डायरेक्टरी खोल दी गई है।";
      feedbackEnglish = "Opening Teacher Database Directory.";
      detailText = "उत्तर प्रदेश बेसिक शिक्षा के समस्त पंजीकृत शिक्षक।";
      const tchs = (window.UDGAM_DATA && window.UDGAM_DATA.teacher_db) || [];
      showVoiceResultsModal({
        query: rawText,
        title: "👥 शिक्षक डेटाबेस डायरेक्टरी (1,522 शिक्षक)",
        hindi: feedbackHindi,
        details: detailText,
        listTitle: "👥 शिक्षक डेटाबेस डायरेक्टरी (1,522 शिक्षक)",
        listType: 'teachers',
        teachers: tchs,
        items: tchs.slice(0, 100)
      });
    }

    // F. Teacher Profile Card ("शिक्षक प्रोफाइल", "शिक्षक कार्ड", "teacher profile")
    else if (/शिक्षक प्रोफाइल|शिक्षक कार्ड|टीचर प्रोफाइल|teacher profile|कार्ड दिखाओ|प्रोफाइल कार्ड/.test(text)) {
      const teacherMatch = findTeacherInText(text);
      if (teacherMatch) {
        if (typeof window.displayTeacherProfileByVoice === 'function') {
          window.displayTeacherProfileByVoice(teacherMatch);
        }
        const inn = teacherMatch.innovation;
        const tch = teacherMatch.teacher;
        const tName = teacherMatch.name || (tch ? tch.name : (inn ? inn.teacher_name : 'शिक्षक'));
        const tDist = teacherMatch.district || (tch ? tch.district : (inn ? inn.district : ''));
        const tSchool = (tch && tch.school) || (inn && inn.school) || findSchoolForTeacher(tName, tDist) || 'बेसिक शिक्षा परिषद विद्यालय';
        executed = true;
        feedbackHindi = `${tDist} जनपद के शिक्षक ${tName} जी का प्रोफाइल कार्ड प्रदर्शित कर दिया गया है।`;
        feedbackEnglish = `Displaying profile card for teacher ${tName} from ${tDist}.`;
        detailText = `विद्यालय: ${tSchool}`;
        showVoiceResultsModal({
          query: rawText,
          title: `👤 ${tName} (${tDist}) - शिक्षक प्रोफाइल`,
          hindi: feedbackHindi,
          details: detailText,
          listTitle: `👤 ${tName} (${tDist}) - शिक्षक प्रोफाइल विवरण`,
          listType: 'single_teacher',
          teacher: tch,
          innovation: inn,
          district: tDist
        });
      } else {
        // If no teacher specified, make sure card is not blank
        const profNameEl = document.getElementById('prof-name');
        if (profNameEl && (profNameEl.textContent === 'चयन करें' || profNameEl.textContent.trim() === '')) {
          const firstTch = (window.UDGAM_DATA && window.UDGAM_DATA.teacher_db && window.UDGAM_DATA.teacher_db[0]) || null;
          if (firstTch && typeof window.selectTeacherById === 'function') {
            window.selectTeacherById(firstTch.teacher_id || firstTch.name);
          }
        }
        const card = document.getElementById('teacher-profile-card');
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          card.style.transition = 'box-shadow 0.4s, transform 0.4s, border-color 0.4s';
          card.style.boxShadow = '0 0 35px rgba(234, 179, 8, 0.95)';
          card.style.borderColor = '#eab308';
          card.style.transform = 'scale(1.02)';
          setTimeout(() => {
            card.style.boxShadow = '';
            card.style.transform = '';
            card.style.borderColor = '';
          }, 3500);
        }
        executed = true;
        feedbackHindi = "शिक्षक प्रोफाइल कार्ड स्क्रीन पर प्रदर्शित किया गया है।";
        feedbackEnglish = "Showing teacher profile card.";
        detailText = "शिक्षक का नाम, विद्यालय, नवाचार एवं वीडियो विवरण।";
      }
    }

    // G. Main Dashboard / Home ("मुख्य डैशबोर्ड", "डैशबोर्ड दिखाओ", "होम पेज")
    else if (/मुख्य डैशबोर्ड|डैशबोर्ड दिखाओ|मेन डैशबोर्ड|होम पेज|home view|dashboard/.test(text)) {
      const btn = document.querySelector('[data-view="dashboard"]');
      if (btn) btn.click();
      else window.location.href = 'index.html';
      executed = true;
      feedbackHindi = "मुख्य UDGAM डैशबोर्ड पर पहुँचा दिया गया है।";
      feedbackEnglish = "Navigating to Main Dashboard.";
      detailText = "समग्र अवलोकन, चार्ट्स एवं नवाचार तालिका।";
    }

    // ----------------------------------------------------
    // TOOL MODALS & BUTTONS
    // ----------------------------------------------------
    // Admin Control Panel
    else if (/एडमिन|सेटिंग|settings|admin/.test(text)) {
      if (typeof window.openAdminControlPanel === 'function') {
        window.openAdminControlPanel();
        executed = true;
        feedbackHindi = "बैकएंड एडमिन कंट्रोल पैनल खोला गया है।";
        feedbackEnglish = "Opening backend admin control panel.";
      }
    }

    // Export Excel
    else if (/एक्सेल डाउनलोड|एक्सेल एक्सपोर्ट|डाउनलोड एक्सेल|export excel|download excel/.test(text)) {
      const btn = document.getElementById('export-excel-btn') || document.getElementById('sidebar-excel-export');
      if (btn) btn.click();
      executed = true;
      feedbackHindi = "एक्सेल स्प्रेडशीट फ़ाइल डाउनलोड की जा रही है...";
      feedbackEnglish = "Downloading Excel spreadsheet...";
      detailText = "समस्त डेटा एक्सेल फॉर्मेट में सेव हो रहा है।";
    }

    // Print Official Report
    else if (/प्रिंट रिपोर्ट|प्रिंट निकालो|print report|आधिकारिक रिपोर्ट/.test(text)) {
      const btn = document.getElementById('open-print-report-modal-btn');
      if (btn) btn.click();
      executed = true;
      feedbackHindi = "आधिकारिक UDGAM रिपोर्ट विंडो खोली जा रही है...";
      feedbackEnglish = "Opening official print report dialog...";
    }

    // Add New Data Modal
    else if (/नया डेटा|नया नवाचार जोड़ें|डेटा जोड़ो|add data|add new/.test(text)) {
      const btn = document.getElementById('open-add-data-modal-btn');
      if (btn) btn.click();
      executed = true;
      feedbackHindi = "नया नवाचार डेटा जोड़ने का फॉर्म खोला गया है।";
      feedbackEnglish = "Opening add innovation data form.";
    }

    // Chart Types Switch (Pie / Doughnut / Bar / Line / Graph)
    else if (/पाई चार्ट|pie chart/.test(text)) {
      highlightChartBox('pie');
      executed = true;
      feedbackHindi = "18 मण्डलों के नवाचार वितरण का पाई चार्ट (Pie Chart) सक्रिय किया गया है।";
      feedbackEnglish = "Switched to Pie Chart view.";
      detailText = "वाराणसी मंडल 17.8% हिस्सेदारी के साथ सबसे बड़ा खंड प्रदर्शित कर रहा है।";
      actionLabel = "ग्राफ देखें ↗";
      actionFn = () => { highlightChartBox('pie'); };
    }
    else if (/डोनट चार्ट|doughnut chart/.test(text)) {
      highlightChartBox('doughnut');
      executed = true;
      feedbackHindi = "डोनट चार्ट (Doughnut Chart) दृश्य सक्रिय किया गया है।";
      feedbackEnglish = "Switched to Doughnut Chart view.";
      detailText = "डोनट चार्ट में मण्डलवार नवाचार व शिक्षक वितरण प्रदर्शित है।";
      actionLabel = "ग्राफ देखें ↗";
      actionFn = () => { highlightChartBox('doughnut'); };
    }
    else if (/बार चार्ट|बार ग्राफ|bar chart|bar graph/.test(text)) {
      highlightChartBox('bar');
      executed = true;
      feedbackHindi = "मण्डलों का तुलनात्मक बार चार्ट (Bar Chart) सक्रिय किया गया है।";
      feedbackEnglish = "Switched to Bar Chart view.";
      detailText = "वाराणसी, गोरखपुर और लखनऊ मंडल के बार सबसे ऊँचे हैं।";
      actionLabel = "ग्राफ देखें ↗";
      actionFn = () => { highlightChartBox('bar'); };
    }
    else if (/लाइन चार्ट|line chart|ट्रेंड/.test(text)) {
      highlightChartBox('line');
      executed = true;
      feedbackHindi = "मण्डलों का ट्रेंड लाइन चार्ट (Line Chart) सक्रिय किया गया है।";
      feedbackEnglish = "Switched to Line Chart view.";
      detailText = "मण्डलवार नवाचार ट्रेंड प्रदर्शित है।";
      actionLabel = "ग्राफ देखें ↗";
      actionFn = () => { highlightChartBox('line'); };
    }
    else if (/ग्राफ|ग्राफ़|ग्रेफ|graps|graph|graphs|चार्ट|chart/.test(text)) {
      highlightChartBox('bar');
      executed = true;
      feedbackHindi = "समस्त 18 मण्डलों और 75 जनपदों का ग्राफ स्क्रीन पर प्रदर्शित कर दिया गया है।";
      feedbackEnglish = "Displaying interactive charts for all 18 divisions and 75 districts.";
      detailText = "नवाचारों में वाराणसी मंडल और शिक्षक पंजीकरण में लखनऊ मंडल शीर्ष पर है।";
      actionLabel = "पूर्ण एनालिटिक्स पैनल खोलें ↗";
      actionFn = () => {
        if (typeof window.openChartAnalyticsModal === 'function') window.openChartAnalyticsModal();
        else highlightChartBox('bar');
      };
      showVoiceResultsModal({
        query: rawText,
        title: "📊 UDGAM ग्राफ एवं चार्ट्स",
        hindi: feedbackHindi,
        details: detailText,
        listTitle: "📊 18 मण्डल व 75 जनपद ग्राफिकल विश्लेषण",
        listType: 'chart_analytics',
        chartType: 'bar',
        mandalBreakdown: [
          { name: 'वाराणसी मंडल', inns: 23, tchs: 224, pct: 100, color: '#16a34a' },
          { name: 'गोरखपुर मंडल', inns: 9, tchs: 62, pct: 39, color: '#0284c7' },
          { name: 'लखनऊ मंडल', inns: 9, tchs: 430, pct: 39, color: '#7c3aed' },
          { name: 'अयोध्या मंडल', inns: 8, tchs: 106, pct: 35, color: '#f59e0b' },
          { name: 'आगरा मंडल', inns: 8, tchs: 71, pct: 35, color: '#0ea5e9' },
          { name: 'आजमगढ़ मंडल', inns: 7, tchs: 94, pct: 30, color: '#ef4444' }
        ]
      });
    }

    // Chart Scope Switch (Mandal Scope / District Scope)
    else if (/मंडल स्कोप|mandal scope/.test(text)) {
      const btn = document.getElementById('btn-scope-mandal');
      if (btn) btn.click();
      executed = true;
      feedbackHindi = "चार्ट में 18 मंडल स्कोप सक्रिय किया गया है।";
      feedbackEnglish = "Switched chart to Mandal scope.";
    }
    else if (/जिला स्कोप|district scope/.test(text)) {
      const btn = document.getElementById('btn-scope-district');
      if (btn) btn.click();
      executed = true;
      feedbackHindi = "चार्ट में जिला स्कोप सक्रिय किया गया है।";
      feedbackEnglish = "Switched chart to District scope.";
    }

    // ----------------------------------------------------
    // PAGE NAVIGATION & INTRO VIDEO GUIDE
    // ----------------------------------------------------
    else if (/(वीडियो|video|इंट्रो|intro|टूर|tour|वॉकथ्रू|walkthrough|गाइड|guide|कहाँ से देख|कहाँ क्या|कैसे देखें|कैसे इस्तेमाल)/.test(text) &&
             /(दिखा|चला|खोलो|open|play|show|देख|बता|सुन|run|शुरू|start)/.test(text)) {
      executed = true;
      feedbackHindi = "UDGAM डैशबोर्ड का आधिकारिक वीडियो परिचय एवं संपूर्ण उपयोग गाइड चलाया जा रहा है...";
      feedbackEnglish = "Launching Official Dashboard Intro Video and Walkthrough Tour...";
      actionLabel = "🎬 वीडियो गाइड खोलें ↗";
      actionFn = () => {
        if (typeof window.openIntroVideoModal === 'function') {
          window.openIntroVideoModal();
        } else {
          window.open('intro_video.html', '_blank');
        }
      };
      setTimeout(() => {
        if (typeof window.openIntroVideoModal === 'function') {
          window.openIntroVideoModal();
        } else {
          window.location.href = 'intro_video.html';
        }
      }, 700);
    }
    else if (/यूट्यूब|youtube/.test(text) && /हब|पेज|खोलो|जाओ|open|hub/.test(text)) {
      executed = true;
      feedbackHindi = "यूट्यूब वीडियो हब खोला जा रहा है...";
      feedbackEnglish = "Opening YouTube Hub now...";
      setTimeout(() => { window.location.href = 'youtube.html'; }, 800);
    }
    else if (/एनालिटिक्स|analytics|ग्राफ|चार्ट|chart/.test(text) && /पेज|खोलो|जाओ|open/.test(text)) {
      executed = true;
      feedbackHindi = "एनालिटिक्स डैशबोर्ड खोला जा रहा है...";
      feedbackEnglish = "Opening Analytics Dashboard...";
      setTimeout(() => { window.location.href = 'analytics.html'; }, 800);
    }
    else if (/नक्शा|मैप|map/.test(text) && /पेज|खोलो|जाओ|open|view|दिखाओ|दिखा|देखें/.test(text)) {
      executed = true;
      feedbackHindi = "उत्तर प्रदेश का 75 जनपद शिक्षक लाइव गूगल नक्शा खोला जा रहा है...";
      feedbackEnglish = "Opening Live UP 75-District Teacher Google Map...";
      actionLabel = "🗺️ गूगल मैप खोलें ↗";
      actionFn = () => { window.location.href = 'map.html'; };
      setTimeout(() => { window.location.href = 'map.html'; }, 800);
    }
    else if (/रिपोर्ट|reports|डाउनलोड/.test(text) && /पेज|खोलो|जाओ|open/.test(text)) {
      executed = true;
      feedbackHindi = "आधिकारिक रिपोर्ट केंद्र खोला जा रहा है...";
      feedbackEnglish = "Opening Official Reports Center...";
      setTimeout(() => { window.location.href = 'reports.html'; }, 800);
    }
    else if (/एक्सेल|excel|डेटा शीट/.test(text) && /पेज|खोलो|जाओ|open/.test(text)) {
      executed = true;
      feedbackHindi = "एक्सेल डेटा ग्रिड खोला जा रहा है...";
      feedbackEnglish = "Opening Excel Data Grid...";
      setTimeout(() => { window.location.href = 'excel.html'; }, 800);
    }
    else if (/होम|मुख्य पृष्ठ|home/.test(text) && /पेज|खोलो|जाओ|open/.test(text)) {
      executed = true;
      feedbackHindi = "मुख्य UDGAM डैशबोर्ड पर जाया जा रहा है...";
      feedbackEnglish = "Navigating to Main Dashboard...";
      setTimeout(() => { window.location.href = 'index.html'; }, 800);
    }

    // SCROLL COMMANDS
    else if (/ऊपर जाओ|स्क्रॉल अप|top|ऊपर/.test(text)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      executed = true;
      feedbackHindi = "पेज के शीर्ष पर पहुँचा दिया गया है।";
      feedbackEnglish = "Scrolled to top of the page.";
    }
    else if (/नीचे जाओ|तालिका दिखाओ|टेबल दिखाओ|table/.test(text)) {
      const tbl = document.getElementById('innovations-table-container') || document.getElementById('yt-table-container');
      if (tbl) tbl.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: document.body.scrollHeight / 2, behavior: 'smooth' });
      executed = true;
      feedbackHindi = "नवाचार तालिका पर ले जाया गया है।";
      feedbackEnglish = "Showing innovations table.";
    }

    // SEARCH TEACHER / INNOVATION (सर्च / खोजो)
    else if (/सर्च|खोजो|ढूंढो|search|find/.test(text)) {
      const query = text.replace(/सर्च|खोजो|ढूंढो|search|find|करो|को|की|का|पे|पर/g, '').trim();
      if (query) {
        executed = searchTeacherOrKeyword(query);
        const inns = (window.UDGAM_DATA && window.UDGAM_DATA.innovations) || [];
        const tchs = (window.UDGAM_DATA && window.UDGAM_DATA.teacher_db) || [];
        const cleanQ = query.toLowerCase();
        const matchedInns = inns.filter(i => 
          (i.teacher_name || '').toLowerCase().includes(cleanQ) ||
          (i.innovation_title || '').toLowerCase().includes(cleanQ) ||
          (i.district || '').toLowerCase().includes(cleanQ)
        );
        const matchedTchs = tchs.filter(t => 
          (t.name || '').toLowerCase().includes(cleanQ) ||
          (t.school || '').toLowerCase().includes(cleanQ) ||
          (t.district || '').toLowerCase().includes(cleanQ)
        );

        feedbackHindi = `"${query}" को खोजा गया है। कुल ${matchedInns.length} नवाचार मिले हैं।`;
        feedbackEnglish = `Searched for ${query}.`;
        detailText = `स्क्रीन पर "${query}" के परिणाम प्रदर्शित हैं।`;
        actionLabel = "तालिका देखें ↗";
        actionFn = () => {
          const tbl = document.getElementById('innovations-table-container') || document.getElementById('yt-table-container');
          if (tbl) tbl.scrollIntoView({ behavior: 'smooth' });
        };

        // 📋 AUTOMATICALLY SHOW SEARCH RESULTS MODAL
        showVoiceResultsModal({
          query: rawText,
          title: `🔍 "${query}" खोज परिणाम`,
          hindi: feedbackHindi,
          details: detailText,
          listTitle: `🔍 "${query}" खोज परिणाम (${matchedInns.length} नवाचार | ${matchedTchs.length} शिक्षक)`,
          listType: 'innovations',
          innovations: matchedInns,
          teachers: matchedTchs,
          items: matchedInns.length > 0 ? matchedInns : matchedTchs
        });
      }
    }

    // MANDAL FILTER (18 Mandals Direct Command)
    if (!executed) {
      const mMatch = findMandalInText(text);
      if (mMatch) {
        const dists = MANDAL_DATA[mMatch] || [];
        const normDists = dists.map(d => normalizeDistrictName(d));
        const inns = (window.UDGAM_DATA && window.UDGAM_DATA.innovations) || [];
        const tchs = (window.UDGAM_DATA && window.UDGAM_DATA.teacher_db) || [];
        const mandalInns = inns.filter(i => normDists.includes(normalizeDistrictName(i.district)));
        const mandalTchs = tchs.filter(t => normDists.includes(normalizeDistrictName(t.district)));

        if (typeof window.onMandalClick === 'function') {
          window.onMandalClick(mMatch);
        }
        executed = true;
        feedbackHindi = `${mMatch} मंडल के सभी ${dists.length} जिलों का डेटा लोड किया गया है। इसमें बेसिक शिक्षा के कुल ${mandalTchs.length} शिक्षक पंजीकृत हैं, जिनमें से ${mandalInns.length} शिक्षकों के नवाचार पोर्टल पर अपलोडेड हैं।`;
        feedbackEnglish = `Loaded data for ${mMatch} division: ${mandalTchs.length} registered teachers and ${mandalInns.length} uploaded innovations.`;
        detailText = `शामिल जनपद: ${dists.join(', ')} | पंजीकृत शिक्षक: ${mandalTchs.length} | अपलोडेड नवाचार: ${mandalInns.length}`;
        actionLabel = `${mMatch} मंडल तालिका देखें ↗`;
        actionFn = () => {
          const tbl = document.getElementById('innovations-table-container');
          if (tbl) tbl.scrollIntoView({ behavior: 'smooth' });
        };

        showVoiceResultsModal({
          query: rawText,
          title: `🏛️ ${mMatch} मंडल सूची`,
          hindi: feedbackHindi,
          details: detailText,
          listTitle: `🏛️ ${mMatch} मंडल (${mandalTchs.length} पंजीकृत शिक्षक | ${mandalInns.length} अपलोडेड नवाचार)`,
          listType: 'district_combined',
          district: `${mMatch} मंडल`,
          innovations: mandalInns,
          teachers: mandalTchs,
          items: mandalInns.length > 0 ? mandalInns : mandalTchs
        });
      }
    }

    // DISTRICT FILTER (All 75 Districts Direct Command)
    if (!executed) {
      const canonicalDist = findDistrictInText(text);
      if (canonicalDist) {
        executed = selectDistrictByVoice(canonicalDist);
        let innoCount = 0;
        let tchCount = 0;
        let distInns = [];
        let distTchs = [];
        if (window.UDGAM_DATA) {
          distInns = getInnovationsForDistrict(canonicalDist);
          distTchs = getRegisteredTeachersForDistrict(canonicalDist);
          innoCount = distInns.length;
          tchCount = distTchs.length;
        }

        feedbackHindi = `${canonicalDist} जनपद का डेटा प्रदर्शित किया गया है। इसमें बेसिक शिक्षा के कुल ${tchCount} शिक्षक पंजीकृत हैं, जिनमें से ${innoCount} शिक्षकों के नवाचार पोर्टल पर अपलोडेड हैं।`;
        feedbackEnglish = `Displaying data for ${canonicalDist} district: ${tchCount} registered teachers and ${innoCount} uploaded innovations.`;
        detailText = `पंजीकृत शिक्षक: ${tchCount} | अपलोडेड नवाचार: ${innoCount}`;
        actionLabel = "तालिका देखें ↗";
        actionFn = () => {
          const tbl = document.getElementById('innovations-table-container');
          if (tbl) tbl.scrollIntoView({ behavior: 'smooth' });
        };

        // 📋 AUTOMATICALLY SHOW ON-SCREEN COMPLETE RESULT LIST FOR THIS DISTRICT
        showVoiceResultsModal({
          query: rawText,
          title: `📍 ${canonicalDist} नवाचार एवं शिक्षक सूची`,
          hindi: feedbackHindi,
          details: detailText,
          listTitle: `📍 ${canonicalDist} जनपद (${tchCount} पंजीकृत शिक्षक | ${innoCount} अपलोडेड नवाचार)`,
          listType: 'district_combined',
          district: canonicalDist,
          innovations: distInns,
          teachers: distTchs,
          items: distInns.length > 0 ? distInns : distTchs
        });
      }
    }

    // TEACHER NAME FALLBACK
    if (!executed) {
      const teacherMatch = findTeacherInText(text);
      if (teacherMatch) {
        executed = searchTeacherOrKeyword(teacherMatch.name);
        feedbackHindi = `${teacherMatch.name} (${teacherMatch.district}) का विवरण खोजा गया है।`;
        feedbackEnglish = `Found details for ${teacherMatch.name} from ${teacherMatch.district}.`;
        detailText = `सर्च बॉक्स में ${teacherMatch.name} फिल्टर कर दिया गया है।`;
        actionLabel = "प्रोफाइल देखें ↗";
        actionFn = () => {
          if (typeof window.highlightNewEntryInTable === 'function') {
            window.highlightNewEntryInTable(teacherMatch.district, teacherMatch.name, '');
          } else {
            const tbl = document.getElementById('innovations-table-container');
            if (tbl) tbl.scrollIntoView({ behavior: 'smooth' });
          }
        };

        // 📋 AUTOMATICALLY SHOW ON-SCREEN SINGLE TEACHER RESULT
        showVoiceResultsModal({
          query: rawText,
          title: `👤 ${teacherMatch.name} विवरण`,
          hindi: feedbackHindi,
          details: detailText,
          listTitle: `👤 ${teacherMatch.name} (${teacherMatch.district})`,
          listType: 'single_teacher',
          teacher: teacherMatch.teacher,
          innovation: teacherMatch.innovation
        });
      }
    }

    // GENERAL SEARCH FALLBACK (Check if keyword exists in local dataset)
    if (!executed && text.length > 2) {
      const inns = (window.UDGAM_DATA && window.UDGAM_DATA.innovations) || [];
      const tchs = (window.UDGAM_DATA && window.UDGAM_DATA.teacher_db) || [];
      const cleanQ = text.toLowerCase();
      const hasLocalMatch = inns.some(i => (i.teacher_name && i.teacher_name.toLowerCase().includes(cleanQ)) || (i.innovation_title && i.innovation_title.toLowerCase().includes(cleanQ)) || (i.school && i.school.toLowerCase().includes(cleanQ))) ||
                            tchs.some(t => (t.name && t.name.toLowerCase().includes(cleanQ)) || (t.school && t.school.toLowerCase().includes(cleanQ)));

      if (hasLocalMatch) {
        const searchBox = document.getElementById('table-filter-search') || document.getElementById('search-teacher-input') || document.getElementById('yt-search-input');
        if (searchBox) {
          searchBox.value = text;
          searchBox.dispatchEvent(new Event('input', { bubbles: true }));
          executed = true;
          feedbackHindi = `"${text}" के लिए परिणाम तालिका में दिखाए जा रहे हैं।`;
          feedbackEnglish = `Showing results for ${text}.`;
          detailText = `सर्च बॉक्स में "${text}" लिखकर फिल्टर किया गया है।`;
        }
      }
    }

    // EXECUTE & RESPOND
    if (executed) {
      playSoundChime('success');
      updateHudState('success', `✅ ${feedbackHindi}`);
      showVisualAnswerCard("🎯 UDGAM AI उत्तर", feedbackHindi, detailText, actionLabel, actionFn);
      speakResponse(feedbackHindi, feedbackEnglish);

      setTimeout(() => {
        if (!isListening) updateHudState('idle', 'माइक स्टैंडबाय पर है');
      }, 4000);
    } else {
      // 🧠 SMART KNOWLEDGE HUB FALLBACK (अलग खोज प्रणाली)
      // When information is not found in the local dashboard, activate the dedicated Smart Knowledge Hub!
      playSoundChime('success');
      const hubMsgHindi = `यह जानकारी UDGAM के स्थानीय डैशबोर्ड में उपलब्ध नहीं है। आपकी सहायता के लिए स्मार्ट ज्ञान केंद्र खोल दिया गया है, जहाँ से आप सीधे 1-क्लिक में गूगल, बेसिक शिक्षा पोर्टल, या यूट्यूब पर इसका पूरा उत्तर प्राप्त कर सकते हैं।`;
      const hubMsgEng = `This information is not in the local UDGAM dashboard. Opening the Smart Knowledge Hub for one-click external search and resources.`;
      
      updateHudState('success', `🧠 स्मार्ट ज्ञान केंद्र खोला गया`);
      showVisualAnswerCard("🧠 UDGAM स्मार्ट ज्ञान केंद्र", `आपने पूछा: "${rawText}"`, "डैशबोर्ड से बाहर की जानकारी हेतु स्मार्ट सर्च व आधिकारिक पोर्टल 1-क्लिक समाधान खोल दिया गया है।", "स्मार्ट ज्ञान केंद्र खोलें ↗", () => { 
        if (typeof window.openSmartKnowledgeHubModal === 'function') window.openSmartKnowledgeHubModal(rawText);
      });
      
      speakResponse(hubMsgHindi, hubMsgEng);

      if (typeof window.openSmartKnowledgeHubModal === 'function') {
        window.openSmartKnowledgeHubModal(rawText);
      }

      setTimeout(() => {
        if (!isListening) updateHudState('idle', 'माइक स्टैंडबाय पर है');
      }, 4500);
    }
  }

  // Helper: Select District across different pages
  function selectDistrictByVoice(distName) {
    if (typeof window.selectDistrict === 'function') {
      window.selectDistrict(distName);
      const tbl = document.getElementById('innovations-table-container');
      if (tbl && typeof tbl.scrollIntoView === 'function') tbl.scrollIntoView({ behavior: 'smooth' });
      return true;
    }

    const distSelect = document.getElementById('yt-district-select') || document.getElementById('filter-district') || document.getElementById('select-district');
    if (distSelect && distSelect.options) {
      for (let i = 0; i < distSelect.options.length; i++) {
        const opt = distSelect.options[i];
        if (opt && ((opt.text && opt.text.includes(distName)) || (opt.value && opt.value.includes(distName)))) {
          distSelect.selectedIndex = i;
          distSelect.dispatchEvent(new Event('change', { bubbles: true }));
          return true;
        }
      }
    }
    return false;
  }

  // Helper: Search across search inputs
  function searchTeacherOrKeyword(query) {
    let done = false;
    const tableSearch = document.getElementById('table-filter-search');
    if (tableSearch) {
      tableSearch.value = query;
      tableSearch.dispatchEvent(new Event('input', { bubbles: true }));
      done = true;
    }
    const teacherInput = document.getElementById('search-teacher-input');
    if (teacherInput) {
      teacherInput.value = query;
      teacherInput.dispatchEvent(new Event('input', { bubbles: true }));
      done = true;
    }
    const ytSearch = document.getElementById('yt-search-input');
    if (ytSearch) {
      ytSearch.value = query;
      ytSearch.dispatchEvent(new Event('input', { bubbles: true }));
      done = true;
    }
    return done;
  }

  // Master Toggle for Voice Feature (ON / OFF)
  window.toggleVoiceFeature = function (explicitState) {
    if (typeof explicitState === 'boolean') {
      isVoiceEnabled = explicitState;
    } else {
      isVoiceEnabled = !isVoiceEnabled;
    }
    localStorage.setItem('udgam_voice_enabled', isVoiceEnabled ? 'true' : 'false');

    if (!isVoiceEnabled) {
      stopListening();
      const hud = document.getElementById('voice-hud-container');
      if (hud) hud.style.display = 'none';
      playSoundChime('error');
      showVisualAnswerCard("🔇 वॉइस कमांड बंद", "वॉइस कमांड को बंद (OFF) कर दिया गया है।", "हेडर में 'ON' बटन दबाकर इसे कभी भी चालू कर सकते हैं।");
      speakResponse("वॉइस कमांड बंद कर दिया गया है।", "Voice command is now turned off.");
    } else {
      playSoundChime('success');
      showVisualAnswerCard("🎙️ वॉइस कमांड चालू", "वॉइस कमांड अब सक्रिय (ON) है!", "माइक बटन दबाकर कोई भी सवाल पूछें या जिला, शिक्षक, पेज का नाम बोलें।");
      speakResponse("वॉइस कमांड चालू हो गया है।", "Voice command is now turned on.");
    }
    updateVoiceFeatureUI();
  };

  // Toggle Voice Listening (Mic Button)
  function toggleListening() {
    if (!isVoiceEnabled) {
      const ask = confirm("वॉइस कमांड अभी बंद (OFF) है। क्या आप इसे चालू (ON) करना चाहते हैं?");
      if (ask) {
        window.toggleVoiceFeature(true);
        setTimeout(toggleListening, 200);
      }
      return;
    }

    if (!isSpeechSupported) {
      alert("⚠️ आपके ब्राउज़र में वेब स्पीच रिकॉग्निशन सपोर्ट नहीं है। कृपया Google Chrome या Microsoft Edge का उपयोग करें।");
      return;
    }
    if (!recognition) {
      recognition = initSpeechEngine();
    }
    if (!recognition) return;

    if (isListening) {
      stopListening();
    } else {
      try {
        recognition.start();
      } catch (err) {
        console.warn("Speech start issue:", err);
      }
    }
  }

  function stopListening() {
    if (recognition && isListening) {
      try {
        recognition.stop();
      } catch (e) {}
    }
    isListening = false;
  }

  // Update Visual Indicators for ON / OFF state
  function updateVoiceFeatureUI() {
    const pBtn = document.getElementById('btn-voice-power');
    const pText = document.getElementById('voice-power-text');
    const pDot = document.getElementById('voice-power-dot');
    const wrapper = document.querySelector('.voice-header-wrapper');
    const headerBtn = document.getElementById('btn-voice-header');

    if (pBtn && pText) {
      if (isVoiceEnabled) {
        pBtn.style.background = '#22c55e';
        pBtn.style.borderColor = '#ffffff';
        pText.textContent = 'ON';
        if (pDot) pDot.style.background = '#ffffff';
        if (wrapper) wrapper.style.background = 'linear-gradient(135deg, #0284c7, #0369a1)';
        if (headerBtn) {
          headerBtn.style.opacity = '1';
          headerBtn.title = 'बोलकर डैशबोर्ड चलाएं (क्लिक करके बोलें)';
        }
      } else {
        pBtn.style.background = '#64748b';
        pBtn.style.borderColor = '#94a3b8';
        pText.textContent = 'OFF';
        if (pDot) pDot.style.background = '#cbd5e1';
        if (wrapper) wrapper.style.background = 'linear-gradient(135deg, #475569, #334155)';
        if (headerBtn) {
          headerBtn.style.opacity = '0.75';
          headerBtn.title = 'वॉइस कमांड अभी बंद (OFF) है। चालू करने के लिए ON पर क्लिक करें।';
        }
      }
    }

    const floatBtn = document.getElementById('udgam-voice-float-btn');
    if (floatBtn) {
      floatBtn.style.display = isVoiceEnabled ? 'flex' : 'none';
    }

    const modalCheckbox = document.getElementById('voice-feature-toggle-checkbox');
    const modalStatusLabel = document.getElementById('voice-modal-status-label');
    if (modalCheckbox) modalCheckbox.checked = isVoiceEnabled;
    if (modalStatusLabel) {
      modalStatusLabel.textContent = isVoiceEnabled ? 'चालू (ON)' : 'बंद (OFF)';
      modalStatusLabel.style.color = isVoiceEnabled ? '#16a34a' : '#64748b';
    }

    const hudPowerBtn = document.getElementById('voice-hud-power-btn');
    if (hudPowerBtn) {
      hudPowerBtn.style.color = isVoiceEnabled ? '#22c55e' : '#ef4444';
      hudPowerBtn.title = isVoiceEnabled ? 'वॉइस असिस्टेंट बंद करें (Turn OFF)' : 'वॉइस असिस्टेंट चालू करें (Turn ON)';
    }
  }

  // Update HUD UI Elements
  function updateHudState(state, message) {
    const hud = document.getElementById('voice-hud-container');
    const statusText = document.getElementById('voice-hud-status');
    const micBtn = document.getElementById('voice-hud-mic-btn');
    const floatBtn = document.getElementById('udgam-voice-float-btn');
    const headerBtn = document.getElementById('btn-voice-header');

    if (!hud) return;
    hud.dataset.state = state;

    if (statusText) statusText.textContent = message;

    if (state === 'listening') {
      hud.style.display = 'flex';
      hud.style.borderColor = '#38bdf8';
      hud.style.boxShadow = '0 10px 30px rgba(14, 165, 233, 0.45)';
      if (micBtn) {
        micBtn.style.background = '#ef4444';
        micBtn.innerHTML = '<i class="fa-solid fa-microphone-slash"></i>';
      }
      if (floatBtn) {
        floatBtn.classList.add('voice-pulse-active');
        floatBtn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
      }
      if (headerBtn) {
        headerBtn.innerHTML = '<i class="fa-solid fa-microphone-lines fa-bounce"></i> सुन रहा हूँ...';
      }
    } else if (state === 'success') {
      hud.style.borderColor = '#22c55e';
      hud.style.boxShadow = '0 10px 30px rgba(34, 197, 94, 0.45)';
      if (micBtn) {
        micBtn.style.background = '#0284c7';
        micBtn.innerHTML = '<i class="fa-solid fa-microphone"></i>';
      }
      if (floatBtn) {
        floatBtn.classList.remove('voice-pulse-active');
        floatBtn.style.background = 'linear-gradient(135deg, #0284c7, #0369a1)';
      }
      if (headerBtn) {
        headerBtn.innerHTML = '<i class="fa-solid fa-microphone"></i> 🎙️ वॉइस कमांड';
      }
    } else {
      if (micBtn) {
        micBtn.style.background = '#0284c7';
        micBtn.innerHTML = '<i class="fa-solid fa-microphone"></i>';
      }
      if (floatBtn) {
        floatBtn.classList.remove('voice-pulse-active');
        floatBtn.style.background = 'linear-gradient(135deg, #0284c7, #0369a1)';
      }
      if (headerBtn) {
        headerBtn.innerHTML = '<i class="fa-solid fa-microphone"></i> 🎙️ वॉइस कमांड';
      }
    }
  }

  function updateHudTranscript(transcript) {
    const tEl = document.getElementById('voice-hud-transcript');
    if (tEl) {
      tEl.textContent = transcript ? `"${transcript}"` : '';
    }
  }

  // Build and Inject UI Elements
  function injectVoiceUI() {
    if (document.getElementById('udgam-voice-assistant-root')) return;

    // 1. Inject Styles
    const style = document.createElement('style');
    style.id = 'udgam-voice-style';
    style.textContent = `
      @keyframes voiceWavePulse {
        0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
        70% { box-shadow: 0 0 0 16px rgba(239, 68, 68, 0); }
        100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
      }
      .voice-pulse-active {
        animation: voiceWavePulse 1.4s infinite !important;
      }
      .voice-hud-wave-bar {
        width: 3px;
        height: 14px;
        background: #38bdf8;
        border-radius: 2px;
        animation: voiceBars 0.8s ease-in-out infinite alternate;
      }
      .voice-hud-wave-bar:nth-child(2) { animation-delay: 0.15s; height: 20px; }
      .voice-hud-wave-bar:nth-child(3) { animation-delay: 0.3s; height: 12px; }
      .voice-hud-wave-bar:nth-child(4) { animation-delay: 0.45s; height: 18px; }
      @keyframes voiceBars {
        0% { transform: scaleY(0.4); }
        100% { transform: scaleY(1.3); }
      }
      .voice-cmd-chip {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        background: #f1f5f9;
        border: 1px solid #cbd5e1;
        padding: 5px 10px;
        border-radius: 20px;
        font-size: 0.76rem;
        font-weight: 700;
        color: #0f172a;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      .voice-cmd-chip:hover {
        background: #e0f2fe;
        border-color: #38bdf8;
        color: #0369a1;
        transform: translateY(-1px);
      }
      /* Custom Toggle Switch */
      .voice-switch-wrap {
        position: relative;
        display: inline-block;
        width: 46px;
        height: 24px;
      }
      .voice-switch-wrap input {
        opacity: 0;
        width: 0;
        height: 0;
      }
      .voice-slider {
        position: absolute;
        cursor: pointer;
        top: 0; left: 0; right: 0; bottom: 0;
        background-color: #cbd5e1;
        transition: .3s;
        border-radius: 24px;
      }
      .voice-slider:before {
        position: absolute;
        content: "";
        height: 18px;
        width: 18px;
        left: 3px;
        bottom: 3px;
        background-color: white;
        transition: .3s;
        border-radius: 50%;
        box-shadow: 0 1px 3px rgba(0,0,0,0.3);
      }
      .voice-switch-wrap input:checked + .voice-slider {
        background-color: #22c55e;
      }
      .voice-switch-wrap input:checked + .voice-slider:before {
        transform: translateX(22px);
      }
    `;
    document.head.appendChild(style);

    const root = document.createElement('div');
    root.id = 'udgam-voice-assistant-root';

    // 2. Floating Action Mic Button (Bottom-Right)
    const floatBtn = document.createElement('button');
    floatBtn.id = 'udgam-voice-float-btn';
    floatBtn.title = '🎙️ UDGAM AI वॉइस असिस्टेंट (क्लिक करके बोलें या सवाल पूछें)';
    floatBtn.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 99999;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: linear-gradient(135deg, #0284c7, #0369a1);
      color: #ffffff;
      border: 3px solid #ffffff;
      box-shadow: 0 6px 20px rgba(2, 132, 199, 0.45);
      cursor: pointer;
      display: ${isVoiceEnabled ? 'flex' : 'none'};
      align-items: center;
      justify-content: center;
      font-size: 1.4rem;
      transition: all 0.25s ease;
    `;
    floatBtn.innerHTML = '<i class="fa-solid fa-microphone"></i>';
    floatBtn.onclick = toggleListening;
    root.appendChild(floatBtn);

    // 3. Floating Voice HUD Bar (Bottom-Center)
    const hud = document.createElement('div');
    hud.id = 'voice-hud-container';
    hud.dataset.state = 'idle';
    hud.style.cssText = `
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 99998;
      background: #0f172a;
      color: #ffffff;
      border-radius: 30px;
      padding: 8px 18px;
      display: none;
      align-items: center;
      gap: 14px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
      border: 2px solid #38bdf8;
      font-family: inherit;
      max-width: 90vw;
      backdrop-filter: blur(8px);
      transition: all 0.3s ease;
    `;

    hud.innerHTML = `
      <div style="display:flex; align-items:center; gap:4px; height:20px;">
        <div class="voice-hud-wave-bar"></div>
        <div class="voice-hud-wave-bar"></div>
        <div class="voice-hud-wave-bar"></div>
        <div class="voice-hud-wave-bar"></div>
      </div>
      <div style="display:flex; flex-direction:column;">
        <span id="voice-hud-status" style="font-size:0.82rem; font-weight:800; color:#38bdf8; white-space:nowrap;">🎙️ सुन रहा हूँ... सवाल पूछें!</span>
        <span id="voice-hud-transcript" style="font-size:0.75rem; color:#cbd5e1; max-width:320px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;"></span>
      </div>
      <div style="display:flex; align-items:center; gap:8px;">
        <button id="voice-hud-mic-btn" style="width:34px; height:34px; border-radius:50%; background:#ef4444; color:#fff; border:none; cursor:pointer; font-size:0.9rem; display:flex; align-items:center; justify-content:center;" title="माइक बंद करें">
          <i class="fa-solid fa-microphone-slash"></i>
        </button>
        <button id="voice-hud-gender-btn" onclick="window.toggleVoiceGender()" style="background:transparent; color:#f472b6; border:none; cursor:pointer; font-size:1.1rem; padding:2px;" title="वॉइस आवाज़: ${preferredVoiceGender === 'female' ? 'महिला (Female)' : 'पुरुष (Male)'} - क्लिक करके बदलें">
          ${preferredVoiceGender === 'female' ? '👩' : '👨'}
        </button>
        <button id="voice-hud-tts-toggle" style="background:transparent; color:#94a3b8; border:none; cursor:pointer; font-size:0.9rem; padding:4px;" title="ऑडियो आवाज़ चालू/बंद करें">
          <i class="fa-solid fa-volume-high"></i>
        </button>
        <button onclick="window.openSmartKnowledgeHubModal()" style="background:transparent; color:#818cf8; border:none; cursor:pointer; font-size:1.05rem; padding:4px;" title="🧠 स्मार्ट ज्ञान केंद्र (अगर डैशबोर्ड में जानकारी न मिले तो अलग सिस्टम)">
          <i class="fa-solid fa-brain"></i>
        </button>
        <button id="voice-hud-power-btn" onclick="window.toggleVoiceFeature()" style="background:transparent; color:#22c55e; border:none; cursor:pointer; font-size:0.95rem; padding:4px;" title="वॉइस असिस्टेंट चालू/बंद करें">
          <i class="fa-solid fa-power-off"></i>
        </button>
        <button onclick="window.openVoiceHelpModal()" style="background:transparent; color:#94a3b8; border:none; cursor:pointer; font-size:0.9rem; padding:4px;" title="कमांड सूची देखें">
          <i class="fa-solid fa-circle-question"></i>
        </button>
        <button id="voice-hud-close-btn" style="background:transparent; color:#94a3b8; border:none; cursor:pointer; font-size:0.9rem; padding:4px;" title="छुपाएं">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    `;
    root.appendChild(hud);

    // 4. Help & Command Guide Modal with ON / OFF Switch & Sample Questions
    const helpModal = document.createElement('div');
    helpModal.id = 'voice-help-modal';
    helpModal.style.cssText = `
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(15, 23, 42, 0.7);
      backdrop-filter: blur(4px);
      z-index: 100000;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 15px;
    `;

    helpModal.innerHTML = `
      <div style="background:#ffffff; width:100%; max-width:640px; border-radius:14px; box-shadow:0 20px 40px rgba(0,0,0,0.3); overflow:hidden; display:flex; flex-direction:column; border:1.5px solid #0284c7;">
        <div style="background: linear-gradient(135deg, #0284c7, #0e3860); padding:14px 20px; display:flex; align-items:center; justify-content:space-between; color:#ffffff;">
          <div style="display:flex; align-items:center; gap:10px;">
            <div style="width:34px; height:34px; border-radius:50%; background:rgba(255,255,255,0.2); display:flex; align-items:center; justify-content:center; font-size:1.1rem;">
              <i class="fa-solid fa-brain"></i>
            </div>
            <div>
              <div style="font-weight:800; font-size:1.05rem;">UDGAM AI वॉइस नॉलेज व सवाल-जवाब गाइड</div>
              <div style="font-size:0.75rem; color:#bae6fd;">डैशबोर्ड से बोलकर कोई भी प्रश्न पूछें और सटीक उत्तर पाएं</div>
            </div>
          </div>
          <button onclick="window.closeVoiceHelpModal()" style="background:none; border:none; color:#ffffff; font-size:1.2rem; cursor:pointer; opacity:0.85;">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div style="padding:18px 20px; overflow-y:auto; max-height:70vh; display:flex; flex-direction:column; gap:14px;">
          
          <!-- Master ON / OFF Toggle Card -->
          <div style="background:#f8fafc; border:1.5px solid #cbd5e1; border-radius:10px; padding:12px 16px; display:flex; align-items:center; justify-content:space-between; gap:12px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <div style="width:36px; height:36px; border-radius:50%; background:#e0f2fe; color:#0284c7; display:flex; align-items:center; justify-content:center; font-size:1.1rem;">
                <i class="fa-solid fa-sliders"></i>
              </div>
              <div>
                <div style="font-weight:800; font-size:0.92rem; color:#0f172a;">वॉइस असिस्टेंट चालू / बंद (ON / OFF)</div>
                <div style="font-size:0.74rem; color:#64748b;">वर्तमान स्थिति: <strong id="voice-modal-status-label" style="color:${isVoiceEnabled ? '#16a34a' : '#64748b'};">${isVoiceEnabled ? 'चालू (ON)' : 'बंद (OFF)'}</strong></div>
              </div>
            </div>
            <label class="voice-switch-wrap">
              <input type="checkbox" id="voice-feature-toggle-checkbox" ${isVoiceEnabled ? 'checked' : ''} onchange="window.toggleVoiceFeature(this.checked)">
              <span class="voice-slider"></span>
            </label>
          </div>

          <!-- Voice Gender Selection Card -->
          <div style="background:#fdf2f8; border:1.5px solid #fbcfe8; border-radius:10px; padding:12px 16px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
            <div style="display:flex; align-items:center; gap:10px;">
              <div style="width:36px; height:36px; border-radius:50%; background:#fce7f3; color:#db2777; display:flex; align-items:center; justify-content:center; font-size:1.2rem;">
                <i class="fa-solid fa-venus"></i>
              </div>
              <div>
                <div style="font-weight:800; font-size:0.92rem; color:#831843;">सिस्टम आवाज़ चयन (Female / Male Voice)</div>
                <div style="font-size:0.74rem; color:#9d174d;">सक्रिय आवाज़: <strong id="voice-gender-setting-label" style="color:${preferredVoiceGender === 'female' ? '#db2777' : '#0284c7'};">${preferredVoiceGender === 'female' ? 'महिला आवाज़ (Female - Default)' : 'पुरुष आवाज़ (Male)'}</strong></div>
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:6px;">
              <button onclick="window.setVoiceGender('female')" style="background:${preferredVoiceGender === 'female' ? '#db2777' : '#ffffff'}; color:${preferredVoiceGender === 'female' ? '#ffffff' : '#831843'}; border:1px solid #f472b6; border-radius:6px; padding:5px 12px; font-size:0.78rem; font-weight:800; cursor:pointer; display:flex; align-items:center; gap:4px;">
                👩 महिला (Female)
              </button>
              <button onclick="window.setVoiceGender('male')" style="background:${preferredVoiceGender === 'male' ? '#0284c7' : '#ffffff'}; color:${preferredVoiceGender === 'male' ? '#ffffff' : '#0369a1'}; border:1px solid #7dd3fc; border-radius:6px; padding:5px 12px; font-size:0.78rem; font-weight:800; cursor:pointer; display:flex; align-items:center; gap:4px;">
                👨 पुरुष (Male)
              </button>
              <button onclick="speakResponse('नमस्ते, मैं UDGAM डिजिटल असिस्टेंट हूँ। आपकी क्या सहायता कर सकती हूँ?', 'Hello, I am UDGAM digital assistant.')" style="background:#f1f5f9; color:#334155; border:1px solid #cbd5e1; border-radius:6px; padding:5px 10px; font-size:0.75rem; font-weight:700; cursor:pointer;" title="सैंपल ऑडियो सुनें">
                🔊 टेस्ट सुनें
              </button>
            </div>
          </div>

          <!-- Dedicated Smart Knowledge Hub Banner -->
          <div style="background:linear-gradient(135deg, #eef2ff, #e0e7ff); border:1.5px solid #c7d2fe; border-radius:10px; padding:12px 16px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
            <div style="display:flex; align-items:center; gap:10px;">
              <div style="width:36px; height:36px; border-radius:50%; background:#c7d2fe; color:#4338ca; display:flex; align-items:center; justify-content:center; font-size:1.1rem;">
                <i class="fa-solid fa-brain"></i>
              </div>
              <div>
                <div style="font-weight:800; font-size:0.92rem; color:#312e81;">🧠 UDGAM स्मार्ट ज्ञान केंद्र (अलग खोज प्रणाली)</div>
                <div style="font-size:0.74rem; color:#4338ca;">जो जानकारी डैशबोर्ड में न मिले, उसे 1-क्लिक में गूगल, दीक्षा या पोर्टल पर खोजें</div>
              </div>
            </div>
            <button onclick="window.closeVoiceHelpModal(); window.openSmartKnowledgeHubModal();" style="background:linear-gradient(135deg, #4f46e5, #3730a3); color:#ffffff; border:none; padding:6px 14px; border-radius:6px; font-size:0.78rem; font-weight:800; cursor:pointer; display:flex; align-items:center; gap:6px;">
              ज्ञान केंद्र खोलें ↗
            </button>
          </div>

          <!-- Section: AI Q&A Questions You Can Ask -->
          <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:12px 14px;">
            <div style="font-size:0.88rem; font-weight:800; color:#1d4ed8; margin-bottom:8px; display:flex; align-items:center; gap:6px;">
              <i class="fa-solid fa-circle-question"></i> आप क्या-क्या सवाल पूछ सकते हैं? (Click to Test):
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#93c5fd; color:#1e40af;" onclick="window.testVoiceCommand('कुल कितने शिक्षक हैं?')">❓ "कुल कितने शिक्षक हैं?"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#93c5fd; color:#1e40af;" onclick="window.testVoiceCommand('कुल कितने नवाचार हैं?')">❓ "कुल कितने नवाचार हैं?"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#93c5fd; color:#1e40af;" onclick="window.testVoiceCommand('सबसे ज्यादा नवाचार किस जिले में हैं?')">❓ "सबसे ज्यादा नवाचार कहाँ हैं?"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#93c5fd; color:#1e40af;" onclick="window.testVoiceCommand('वाराणसी में कितने नवाचार हैं?')">❓ "वाराणसी में कितने नवाचार हैं?"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#93c5fd; color:#1e40af;" onclick="window.testVoiceCommand('लाल बहादुर मौर्य का नवाचार क्या है?')">❓ "लाल बहादुर मौर्य का नवाचार क्या है?"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#93c5fd; color:#1e40af;" onclick="window.testVoiceCommand('UDGAM क्या है?')">❓ "UDGAM क्या है?"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#93c5fd; color:#1e40af;" onclick="window.testVoiceCommand('डेटा कब सिंक हुआ था?')">❓ "डेटा कब सिंक हुआ था?"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#93c5fd; color:#1e40af;" onclick="window.testVoiceCommand('वाराणसी की सूची दिखाओ')">📋 "वाराणसी की सूची दिखाओ"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#93c5fd; color:#1e40af;" onclick="window.testVoiceCommand('नवाचारों की सूची')">📋 "नवाचारों की सूची"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#93c5fd; color:#1e40af;" onclick="window.testVoiceCommand('शिक्षकों की सूची')">👥 "शिक्षकों की सूची"</span>
              <span class="voice-cmd-chip" style="background:#fee2e2; border-color:#fca5a5; color:#991b1b;" onclick="window.testVoiceCommand('सूची बंद करो')">❌ "सूची बंद करो"</span>
            </div>
          </div>

          <!-- Section: 18 Mandals & Districts -->
          <div>
            <div style="font-size:0.86rem; font-weight:800; color:#0e3860; margin-bottom:8px; display:flex; align-items:center; gap:6px;">
              <i class="fa-solid fa-landmark" style="color:#0284c7;"></i> 🏛️ 18 मंडल व 75 जनपद कमांड्स:
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('कुल कितने मंडल हैं?')">🏛️ "कुल कितने मंडल हैं?"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('वाराणसी मंडल')">🏛️ "वाराणसी मंडल"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('गोरखपुर मंडल')">🏛️ "गोरखपुर मंडल"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('लखनऊ मंडल का डेटा')">🏛️ "लखनऊ मंडल का डेटा"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('मेरठ मंडल')">🏛️ "मेरठ मंडल"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('देवीपाटन मंडल')">🏛️ "देवीपाटन मंडल"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('हरदोई')">📍 "हरदोई"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('वाराणसी')">📍 "वाराणसी"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('आगरा में कितने नवाचार हैं?')">📍 "आगरा में कितने नवाचार हैं?"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('जौनपुर के शिक्षक')">📍 "जौनपुर के शिक्षक"</span>
            </div>
          </div>

          <!-- Section: Data Check & Audit -->
          <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:12px 14px;">
            <div style="font-size:0.86rem; font-weight:800; color:#b91c1c; margin-bottom:8px; display:flex; align-items:center; gap:6px;">
              <i class="fa-solid fa-triangle-exclamation"></i> 🔍 डेटा जाँच एवं सत्यापन ऑडिट (Data Audit):
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#fca5a5; color:#991b1b;" onclick="window.testVoiceCommand('बाहरी राज्य के शिक्षक दिखाओ')">⚠️ "बाहरी राज्य के शिक्षक दिखाओ" (10 Outside UP)</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#fca5a5; color:#991b1b;" onclick="window.testVoiceCommand('बेमेल डेटा दिखाओ')">⚠️ "बेमेल डेटा दिखाओ" (36 Mismatches)</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#fca5a5; color:#991b1b;" onclick="window.testVoiceCommand('डेटा चेक ऑडिट खोलो')">📋 "डेटा चेक ऑडिट खोलो"</span>
            </div>
          </div>

          <!-- Section: School Types -->
          <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; padding:12px 14px;">
            <div style="font-size:0.86rem; font-weight:800; color:#15803d; margin-bottom:8px; display:flex; align-items:center; gap:6px;">
              <i class="fa-solid fa-school"></i> 🏫 विद्यालय प्रकार (School Types):
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#86efac; color:#166534;" onclick="window.testVoiceCommand('कम्पोजिट विद्यालय')">🏫 "कम्पोजिट विद्यालय"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#86efac; color:#166534;" onclick="window.testVoiceCommand('प्राथमिक विद्यालय')">🏫 "प्राथमिक विद्यालय (PS)"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#86efac; color:#166534;" onclick="window.testVoiceCommand('उच्च प्राथमिक विद्यालय')">🏫 "उच्च प्राथमिक विद्यालय (UPS/JHS)"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#86efac; color:#166534;" onclick="window.testVoiceCommand('पीएम श्री विद्यालय')">🌟 "पीएम श्री विद्यालय"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#86efac; color:#166534;" onclick="window.testVoiceCommand('कस्तूरबा विद्यालय')">🌸 "कस्तूरबा विद्यालय (KGBV)"</span>
            </div>
          </div>

          <!-- Section: Subjects & Pedagogy -->
          <div style="background:#faf5ff; border:1px solid #e9d5ff; border-radius:10px; padding:12px 14px;">
            <div style="font-size:0.86rem; font-weight:800; color:#7e22ce; margin-bottom:8px; display:flex; align-items:center; gap:6px;">
              <i class="fa-solid fa-book-open"></i> 📚 विषय एवं शिक्षण विधा (Subjects & Pedagogy):
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#d8b4fe; color:#6b21a8;" onclick="window.testVoiceCommand('गणित के नवाचार दिखाओ')">🔢 "गणित के नवाचार"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#d8b4fe; color:#6b21a8;" onclick="window.testVoiceCommand('विज्ञान के नवाचार')">🔬 "विज्ञान के नवाचार"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#d8b4fe; color:#6b21a8;" onclick="window.testVoiceCommand('निपुण भारत के नवाचार')">🎯 "निपुण भारत / FLN"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#d8b4fe; color:#6b21a8;" onclick="window.testVoiceCommand('डिजिटल और आईसीटी')">💻 "डिजिटल / ICT"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#d8b4fe; color:#6b21a8;" onclick="window.testVoiceCommand('बाल संसद के नवाचार')">🧒 "बाल संसद"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#d8b4fe; color:#6b21a8;" onclick="window.testVoiceCommand('को-करिकुलर गतिविधि')">🏅 "को-करिकुलर व खेलकूद"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#d8b4fe; color:#6b21a8;" onclick="window.testVoiceCommand('समुदाय सहभागिता')">🤝 "समुदाय सहभागिता (SMC)"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#d8b4fe; color:#6b21a8;" onclick="window.testVoiceCommand('हरित विद्यालय और पर्यावरण')">🌱 "हरित विद्यालय / इको क्लब"</span>
              <span class="voice-cmd-chip" style="background:#ffffff; border-color:#d8b4fe; color:#6b21a8;" onclick="window.testVoiceCommand('गूगल ड्राइव लिंक')">📄 "गूगल ड्राइव दस्तावेज़"</span>
            </div>
          </div>

          <!-- Section: Sidebar Views & Navigation -->
          <div>
            <div style="font-size:0.86rem; font-weight:800; color:#0e3860; margin-bottom:8px; display:flex; align-items:center; gap:6px;">
              <i class="fa-solid fa-table-columns" style="color:#0ea5e9;"></i> 📑 डैशबोर्ड दृश्य व टूल्स (Sidebar Views):
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('मास्टर डेटा दिखाओ')">📑 "मास्टर डेटा दिखाओ"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('75 जिले ग्रिड खोलो')">📑 "75 जिले ग्रिड खोलो"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('जिला वार शिक्षक सूची')">📑 "जिला वार शिक्षक सूची"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('शिक्षक डेटाबेस रिपोर्ट')">📑 "शिक्षक डेटाबेस रिपोर्ट"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('शिक्षक प्रोफाइल कार्ड दिखाओ')">👤 "शिक्षक प्रोफाइल कार्ड"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('मुख्य डैशबोर्ड पर जाओ')">🏠 "मुख्य डैशबोर्ड पर जाओ"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('एक्सेल डाउनलोड करो')">📥 "एक्सेल डाउनलोड करो"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('प्रिंट रिपोर्ट निकालो')">🖨️ "प्रिंट रिपोर्ट"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('ग्राफ दिखाओ')">📊 "ग्राफ दिखाओ"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('बार चार्ट दिखाओ')">📊 "बार चार्ट दिखाओ"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('पाई चार्ट दिखाओ')">🥧 "पाई चार्ट दिखाओ"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('लाइन चार्ट दिखाओ')">📈 "लाइन चार्ट दिखाओ"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('डोनट चार्ट दिखाओ')">🍩 "डोनट चार्ट दिखाओ"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('एनालिटिक्स चार्ट खोलो')">🔍 "एनालिटिक्स चार्ट"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('एडमिन पैनल खोलो')">⚙️ "एडमिन पैनल"</span>
            </div>
          </div>

          <!-- Section: Search Teacher -->
          <div>
            <div style="font-size:0.86rem; font-weight:800; color:#0e3860; margin-bottom:8px; display:flex; align-items:center; gap:6px;">
              <i class="fa-solid fa-magnifying-glass" style="color:#16a34a;"></i> शिक्षक व नवाचार खोजें:
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('लाल बहादुर खोजो')">🗣️ "लाल बहादुर खोजो"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('माला सिंह ढूंढो')">🗣️ "माला सिंह ढूंढो"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('नदीम अख्तर सर्च करो')">🗣️ "नदीम अख्तर सर्च करो"</span>
            </div>
          </div>

          <!-- Section: Navigation -->
          <div>
            <div style="font-size:0.86rem; font-weight:800; color:#0e3860; margin-bottom:8px; display:flex; align-items:center; gap:6px;">
              <i class="fa-solid fa-compass" style="color:#ea580c;"></i> पेज नेविगेशन व टूल्स:
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('यूट्यूब हब खोलो')">🗣️ "यूट्यूब हब खोलो"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('एनालिटिक्स खोलो')">🗣️ "एनालिटिक्स खोलो"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('नक्शा खोलो')">🗣️ "नक्शा खोलो"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('गूगल शीट सिंक करो')">🗣️ "गूगल शीट सिंक करो"</span>
              <span class="voice-cmd-chip" onclick="window.testVoiceCommand('फिल्टर रीसेट करो')">🗣️ "फिल्टर रीसेट करो"</span>
            </div>
          </div>
        </div>

        <div style="padding:12px 20px; background:#f8fafc; border-top:1px solid #e2e8f0; display:flex; justify-content:space-between; align-items:center;">
          <div style="font-size:0.75rem; color:#64748b;">
            🎤 समर्थित भाषाएं: <strong>हिंदी (hi-IN)</strong> एवं <strong>English (en-IN)</strong>
          </div>
          <button onclick="window.closeVoiceHelpModal(); window.toggleVoiceAssistant();" style="background:#0284c7; color:#fff; border:none; padding:7px 16px; border-radius:6px; font-weight:800; font-size:0.82rem; cursor:pointer;">
            🎙️ अभी सवाल पूछकर देखें
          </button>
        </div>
      </div>
    `;
    root.appendChild(helpModal);

    // 5. Smart Knowledge & Universal Education Search Hub Modal (अलग खोज प्रणाली)
    const smartModal = document.createElement('div');
    smartModal.id = 'smart-knowledge-modal';
    smartModal.style.cssText = `
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(15, 23, 42, 0.75);
      backdrop-filter: blur(5px);
      z-index: 100005;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 15px;
    `;

    smartModal.innerHTML = `
      <div style="background:#ffffff; width:100%; max-width:780px; border-radius:16px; box-shadow:0 25px 50px rgba(0,0,0,0.35); overflow:hidden; display:flex; flex-direction:column; border:2px solid #6366f1; max-height:90vh;">
        <!-- Modal Header -->
        <div style="background: linear-gradient(135deg, #4f46e5, #312e81); padding:16px 20px; display:flex; align-items:center; justify-content:space-between; color:#ffffff;">
          <div style="display:flex; align-items:center; gap:12px;">
            <div style="width:42px; height:42px; border-radius:12px; background:rgba(255,255,255,0.2); display:flex; align-items:center; justify-content:center; font-size:1.3rem;">
              <i class="fa-solid fa-brain"></i>
            </div>
            <div>
              <div style="font-weight:800; font-size:1.15rem; letter-spacing:0.3px;">UDGAM स्मार्ट ज्ञान केंद्र (Universal Knowledge Hub)</div>
              <div style="font-size:0.76rem; color:#c7d2fe;">डैशबोर्ड से बाहर की जानकारी, बेसिक शिक्षा नियम व 1-क्लिक वेब/पोर्टल समाधान</div>
            </div>
          </div>
          <button onclick="window.closeSmartKnowledgeHubModal()" style="background:rgba(255,255,255,0.15); border:none; color:#ffffff; width:34px; height:34px; border-radius:50%; font-size:1.1rem; cursor:pointer; display:flex; align-items:center; justify-content:center;">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <!-- Modal Body -->
        <div style="padding:18px 22px; overflow-y:auto; display:flex; flex-direction:column; gap:16px; background:#f8fafc;">
          
          <!-- Search Input Section -->
          <div style="background:#ffffff; border:1.5px solid #cbd5e1; border-radius:12px; padding:14px; box-shadow:0 2px 8px rgba(0,0,0,0.04);">
            <div style="font-size:0.82rem; font-weight:800; color:#3730a3; margin-bottom:8px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px;">
              <span><i class="fa-solid fa-magnifying-glass"></i> पूछें कोई भी सवाल या खोजें:</span>
              <span style="font-size:0.72rem; color:#64748b; font-weight:600;">(गूगल, दीक्षा, मानव संपदा व प्रेरणा से 1-क्लिक समाधान)</span>
            </div>
            <div style="display:flex; gap:8px;">
              <input type="text" id="smart-hub-query-input" placeholder="यहाँ कोई भी प्रश्न लिखें (जैसे: निपुण भारत मिशन, अवकाश नियम, दीक्षा ऐप, या कोई भी नया विषय)..." style="flex:1; padding:10px 14px; border:1.5px solid #a5b4fc; border-radius:8px; font-size:0.9rem; outline:none;" onkeyup="if(event.key==='Enter') window.executeSmartHubSearch()">
              <button onclick="window.executeSmartHubSearch()" style="background:linear-gradient(135deg, #4f46e5, #3730a3); color:#fff; border:none; padding:10px 18px; border-radius:8px; font-weight:800; font-size:0.85rem; cursor:pointer; display:flex; align-items:center; gap:6px;">
                <i class="fa-solid fa-magnifying-glass"></i> खोजें
              </button>
              <button onclick="window.startSmartHubVoiceSearch()" style="background:#f43f5e; color:#fff; border:none; width:44px; border-radius:8px; font-size:1rem; cursor:pointer; display:flex; align-items:center; justify-content:center;" title="बोलकर पूछें">
                <i class="fa-solid fa-microphone"></i>
              </button>
            </div>
          </div>

          <!-- Live Search Target Action Buttons (1-Click External Portals) -->
          <div style="background:#ffffff; border:1.5px solid #e0e7ff; border-radius:12px; padding:14px;">
            <div style="font-size:0.82rem; font-weight:800; color:#1e1b4b; margin-bottom:10px; display:flex; align-items:center; gap:6px;">
              <i class="fa-solid fa-rocket" style="color:#4f46e5;"></i> 1-क्लिक सीधे विभागीय पोर्टल व वेब पर उत्तर प्राप्त करें:
            </div>
            <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap:10px;" id="smart-hub-launchers-grid">
              <!-- Dynamically populated -->
            </div>
          </div>

          <!-- Basic Education Encyclopedia (त्वरित ज्ञानकोश) -->
          <div style="background:#ffffff; border:1.5px solid #e2e8f0; border-radius:12px; padding:14px;">
            <div style="font-size:0.82rem; font-weight:800; color:#0f172a; margin-bottom:10px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px;">
              <span style="display:flex; align-items:center; gap:6px;">
                <i class="fa-solid fa-book-bookmark" style="color:#0284c7;"></i> बेसिक शिक्षा त्वरित ज्ञानकोश (क्लिक करके उत्तर देखें व सुनें):
              </span>
              <span style="font-size:0.72rem; color:#64748b; font-weight:600;">(ऑडियो व्याख्या सहित)</span>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;" id="smart-hub-knowledge-chips">
              <!-- Rendered via JS -->
            </div>
            <div id="smart-hub-knowledge-display" style="display:none; margin-top:12px; background:#f5f3ff; border:1px solid #c7d2fe; border-radius:10px; padding:14px; font-size:0.86rem; color:#1e1b4b; line-height:1.6;">
            </div>
          </div>

        </div>

        <!-- Modal Footer -->
        <div style="padding:12px 20px; background:#ffffff; border-top:1px solid #e2e8f0; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div style="font-size:0.75rem; color:#64748b;">
            👩 सिस्टम वॉइस: <strong id="smart-hub-voice-gender-label" style="color:#db2777;">${preferredVoiceGender === 'female' ? 'महिला (Female Active)' : 'पुरुष (Male Active)'}</strong> | SCERT UDGAM स्मार्ट ज्ञान प्रणाली
          </div>
          <button onclick="window.closeSmartKnowledgeHubModal()" style="background:#f1f5f9; color:#475569; border:1px solid #cbd5e1; padding:7px 18px; border-radius:6px; font-weight:800; font-size:0.82rem; cursor:pointer;">
            ✕ बंद करें
          </button>
        </div>
      </div>
    `;
    root.appendChild(smartModal);

    document.body.appendChild(root);

    // Event listeners
    document.getElementById('voice-hud-mic-btn').onclick = toggleListening;
    document.getElementById('voice-hud-close-btn').onclick = () => {
      stopListening();
      hud.style.display = 'none';
    };
    const ttsToggle = document.getElementById('voice-hud-tts-toggle');
    if (ttsToggle) {
      ttsToggle.onclick = () => {
        ttsEnabled = !ttsEnabled;
        ttsToggle.innerHTML = ttsEnabled ? '<i class="fa-solid fa-volume-high"></i>' : '<i class="fa-solid fa-volume-xmark"></i>';
        ttsToggle.title = ttsEnabled ? 'ऑडियो आवाज़ चालू है' : 'ऑडियो आवाज़ म्यूट है';
        showVisualAnswerCard("ऑडियो आवाज़ सेटिंग", ttsEnabled ? "🔊 ऑडियो आवाज़ चालू (ON) है।" : "🔇 ऑडियो आवाज़ म्यूट (Muted) है।");
      };
    }

    // Initialize UI states
    updateVoiceFeatureUI();
  }

  // Smart Knowledge Hub Pre-Loaded Encyclopedia
  const SMART_HUB_TOPICS = {
    'nipun': {
      title: '🎯 निपुण भारत मिशन (NIPUN Bharat & FLN)',
      text: 'कक्षा 1 से 3 के बच्चों के लिए बुनियादी साक्षरता और संख्या ज्ञान। लक्ष्य: कक्षा 1 (20 शब्द/मिनट), कक्षा 2 (45 शब्द/मिनट), कक्षा 3 (60 शब्द/मिनट) व 75% गणितीय दक्षता।',
      link: 'https://prernaup.in',
      linkLabel: 'प्रेरणा मिशन पोर्टल ↗'
    },
    'manav_sampada': {
      title: '💻 मानव संपदा पोर्टल (ehrms.upsdc.gov.in)',
      text: 'बेसिक शिक्षा शिक्षकों हेतु ऑनलाइन अवकाश (सीएल, मेडिकल, सीसीएल, मातृत्व अवकाश), ई-सर्विस बुक, ऑनलाइन ट्रांसफर और संपत्ति घोषणा का आधिकारिक पोर्टल।',
      link: 'https://ehrms.upsdc.gov.in',
      linkLabel: 'मानव संपदा पोर्टल ↗'
    },
    'diksha': {
      title: '📱 दीक्षा पोर्टल एवं ऐप (DIKSHA)',
      text: 'कक्षा 1 से 8 की पाठ्यपुस्तकों के क्यूआर कोड डिजिटल पाठ, शिक्षण वीडियो, और निष्ठा (NISHTHA) ऑनलाइन शिक्षक प्रशिक्षण का राष्ट्रीय मंच।',
      link: 'https://diksha.gov.in/explore',
      linkLabel: 'दीक्षा पोर्टल खोलें ↗'
    },
    'prerna': {
      title: '📲 प्रेरणा पोर्टल एवं डीबीटी (Prerna UP)',
      text: 'छात्र-छात्राओं के ऑनलाइन नामांकन, आधार प्रमाणीकरण, मध्याह्न भोजन (MDM) ट्रैकिंग, और अभिभावकों के खातों में डीबीटी धनराशि के सत्यापन का केंद्रीय पोर्टल।',
      link: 'https://prernaup.in',
      linkLabel: 'प्रेरणा पोर्टल ↗'
    },
    'kayakalp': {
      title: '🏫 ऑपरेशन कायाकल्प (19 पैरामीटर)',
      text: 'परिषदीय विद्यालयों में 19 मूलभूत अवस्थापना सुविधाओं का संतृप्तीकरण: शुद्ध पेयजल, बालक/बालिका शौचालय, टाइलिंग, विद्युतीकरण, स्मार्ट क्लास व दिव्यांग रैम्प।',
      link: 'https://prernaup.in',
      linkLabel: 'कायाकल्प रिपोर्ट ↗'
    },
    'dbt': {
      title: '💰 प्रत्यक्ष लाभ अंतरण (DBT ₹1200)',
      text: 'प्रत्येक छात्र-छात्रा के अभिभावक के बैंक खाते में ₹1200: 2 जोड़ी यूनिफॉर्म (₹600), स्कूल बैग (₹175), स्वेटर (₹200), जूता-मोजा (₹125), और स्टेशनरी (₹100)।',
      link: 'https://prernaup.in',
      linkLabel: 'डीबीटी रिपोर्ट ↗'
    },
    'arp_sankul': {
      title: '🤝 शिक्षक संकुल एवं एआरपी मेंटरिंग',
      text: 'ब्लॉक स्तर पर 5 ARP (भाषा, गणित, विज्ञान, सामाजिक) द्वारा सपोर्टिव सुपरविजन व मेंटरिंग तथा न्याय पंचायत स्तर पर 5 शिक्षक संकुल द्वारा मासिक बैठकें।',
      link: 'https://prernaup.in',
      linkLabel: 'मेंटरिंग पोर्टल ↗'
    },
    'kgbv': {
      title: '🌸 कस्तूरबा गांधी बालिका विद्यालय (KGBV)',
      text: 'शैक्षिक रूप से पिछड़े ब्लॉकों में वंचित वर्गों (SC, ST, OBC, अल्पसंख्यक, BPL) की बालिकाओं हेतु कक्षा 6 से 12 तक निःशुल्क आवासीय गुणवत्तापूर्ण शिक्षा।',
      link: 'https://samagrashiksha.education.gov.in',
      linkLabel: 'KGBV पोर्टल ↗'
    },
    'pm_shri': {
      title: '🌟 पीएम श्री विद्यालय (PM SHRI Schools)',
      text: 'NEP 2020 के अनुरूप अत्याधुनिक मॉडल स्कूल, डिजिटल क्लासरूम, साइंस लैब्स, रोबोटिक्स और पर्यावरण अनुकूल ग्रीन स्कूल परिसर।',
      link: 'https://pmshrischools.education.gov.in',
      linkLabel: 'PM SHRI पोर्टल ↗'
    },
    'udise': {
      title: '📊 यू-डायस प्लस पोर्टल (UDISE+)',
      text: 'भारत सरकार का राष्ट्रीय शैक्षिक डेटाबेस जिसमें छात्र प्रोफाइल (SDMS), शिक्षक प्रोफाइल और स्कूल इंफ्रास्ट्रक्चर का वार्षिक प्रमाणीकरण होता है।',
      link: 'https://udiseplus.gov.in',
      linkLabel: 'UDISE+ पोर्टल ↗'
    },
    'award': {
      title: '🏆 राज्य शिक्षक पुरस्कार (State Teacher Awards)',
      text: 'बेसिक शिक्षा में उत्कृष्ट नवाचार, शिक्षण पद्धति, टीएलएम और समुदाय सहभागिता हेतु शिक्षक दिवस (5 सितंबर) पर दिया जाने वाला सर्वोच्च सम्मान।',
      link: 'https://scertup.gov.in',
      linkLabel: 'SCERT UP पोर्टल ↗'
    },
    'helpline': {
      title: '📞 टोल-फ्री हेल्पलाइन (1800-1800-666)',
      text: 'राज्य स्तरीय टोल-फ्री हेल्पलाइन नंबर 1800-1800-666 एवं मानव संपदा हेल्पडेस्क 0522-2788500 प्रातः 10 से सायं 5 बजे तक सक्रिय है।',
      link: 'tel:18001800666',
      linkLabel: 'टोल-फ्री कॉल करें ↗'
    }
  };

  function renderSmartHubLaunchers(query = '') {
    const grid = document.getElementById('smart-hub-launchers-grid');
    if (!grid) return;
    const q = (query || document.getElementById('smart-hub-query-input')?.value || '').trim();
    const encoded = encodeURIComponent(q || 'उत्तर प्रदेश बेसिक शिक्षा परिषद');

    grid.innerHTML = `
      <a href="https://www.google.com/search?q=${encoded}" target="_blank" style="background:#ffffff; border:1.5px solid #cbd5e1; border-radius:10px; padding:10px 12px; text-decoration:none; display:flex; align-items:center; gap:10px; box-shadow:0 2px 4px rgba(0,0,0,0.03); transition:all 0.2s;" onmouseover="this.style.borderColor='#4f46e5'" onmouseout="this.style.borderColor='#cbd5e1'">
        <div style="width:36px; height:36px; border-radius:8px; background:#fef2f2; color:#ea4335; display:flex; align-items:center; justify-content:center; font-size:1.2rem;">
          <i class="fa-brands fa-google"></i>
        </div>
        <div style="flex:1;">
          <div style="font-size:0.84rem; font-weight:800; color:#0f172a;">गूगल पर खोजें</div>
          <div style="font-size:0.7rem; color:#64748b;">${q ? `"${q.substring(0, 16)}..."` : 'वेब खोज'} ↗</div>
        </div>
      </a>

      <a href="https://prernaup.in" target="_blank" style="background:#ffffff; border:1.5px solid #cbd5e1; border-radius:10px; padding:10px 12px; text-decoration:none; display:flex; align-items:center; gap:10px; box-shadow:0 2px 4px rgba(0,0,0,0.03);" onmouseover="this.style.borderColor='#0284c7'" onmouseout="this.style.borderColor='#cbd5e1'">
        <div style="width:36px; height:36px; border-radius:8px; background:#e0f2fe; color:#0284c7; display:flex; align-items:center; justify-content:center; font-size:1.2rem;">
          <i class="fa-solid fa-school"></i>
        </div>
        <div style="flex:1;">
          <div style="font-size:0.84rem; font-weight:800; color:#0f172a;">प्रेरणा पोर्टल UP</div>
          <div style="font-size:0.7rem; color:#64748b;">डीबीटी, कायाकल्प, छात्र ↗</div>
        </div>
      </a>

      <a href="https://ehrms.upsdc.gov.in" target="_blank" style="background:#ffffff; border:1.5px solid #cbd5e1; border-radius:10px; padding:10px 12px; text-decoration:none; display:flex; align-items:center; gap:10px; box-shadow:0 2px 4px rgba(0,0,0,0.03);" onmouseover="this.style.borderColor='#16a34a'" onmouseout="this.style.borderColor='#cbd5e1'">
        <div style="width:36px; height:36px; border-radius:8px; background:#f0fdf4; color:#16a34a; display:flex; align-items:center; justify-content:center; font-size:1.2rem;">
          <i class="fa-solid fa-laptop-code"></i>
        </div>
        <div style="flex:1;">
          <div style="font-size:0.84rem; font-weight:800; color:#0f172a;">मानव संपदा eHRMS</div>
          <div style="font-size:0.7rem; color:#64748b;">छुट्टी, सर्विस बुक, ट्रांसफर ↗</div>
        </div>
      </a>

      <a href="https://diksha.gov.in/explore" target="_blank" style="background:#ffffff; border:1.5px solid #cbd5e1; border-radius:10px; padding:10px 12px; text-decoration:none; display:flex; align-items:center; gap:10px; box-shadow:0 2px 4px rgba(0,0,0,0.03);" onmouseover="this.style.borderColor='#f59e0b'" onmouseout="this.style.borderColor='#cbd5e1'">
        <div style="width:36px; height:36px; border-radius:8px; background:#fef3c7; color:#d97706; display:flex; align-items:center; justify-content:center; font-size:1.2rem;">
          <i class="fa-solid fa-book-open"></i>
        </div>
        <div style="flex:1;">
          <div style="font-size:0.84rem; font-weight:800; color:#0f172a;">दीक्षा पोर्टल (DIKSHA)</div>
          <div style="font-size:0.7rem; color:#64748b;">QR डिजिटल पुस्तकें, निष्ठा ↗</div>
        </div>
      </a>

      <a href="https://www.youtube.com/results?search_query=${encoded}" target="_blank" style="background:#ffffff; border:1.5px solid #cbd5e1; border-radius:10px; padding:10px 12px; text-decoration:none; display:flex; align-items:center; gap:10px; box-shadow:0 2px 4px rgba(0,0,0,0.03);" onmouseover="this.style.borderColor='#dc2626'" onmouseout="this.style.borderColor='#cbd5e1'">
        <div style="width:36px; height:36px; border-radius:8px; background:#fee2e2; color:#dc2626; display:flex; align-items:center; justify-content:center; font-size:1.2rem;">
          <i class="fa-brands fa-youtube"></i>
        </div>
        <div style="flex:1;">
          <div style="font-size:0.84rem; font-weight:800; color:#0f172a;">YouTube वीडियो सर्च</div>
          <div style="font-size:0.7rem; color:#64748b;">वीडियो ट्यूटोरियल देखें ↗</div>
        </div>
      </a>

      <a href="http://shasanadesh.up.gov.in" target="_blank" style="background:#ffffff; border:1.5px solid #cbd5e1; border-radius:10px; padding:10px 12px; text-decoration:none; display:flex; align-items:center; gap:10px; box-shadow:0 2px 4px rgba(0,0,0,0.03);" onmouseover="this.style.borderColor='#7c3aed'" onmouseout="this.style.borderColor='#cbd5e1'">
        <div style="width:36px; height:36px; border-radius:8px; background:#f3e8ff; color:#7c3aed; display:flex; align-items:center; justify-content:center; font-size:1.2rem;">
          <i class="fa-solid fa-file-shield"></i>
        </div>
        <div style="flex:1;">
          <div style="font-size:0.84rem; font-weight:800; color:#0f172a;">शासनादेश पोर्टल UP</div>
          <div style="font-size:0.7rem; color:#64748b;">सरकारी आदेश व नियम ↗</div>
        </div>
      </a>

      <a href="tel:18001800666" style="background:#ffffff; border:1.5px solid #cbd5e1; border-radius:10px; padding:10px 12px; text-decoration:none; display:flex; align-items:center; gap:10px; box-shadow:0 2px 4px rgba(0,0,0,0.03);" onmouseover="this.style.borderColor='#059669'" onmouseout="this.style.borderColor='#cbd5e1'">
        <div style="width:36px; height:36px; border-radius:8px; background:#ecfdf5; color:#059669; display:flex; align-items:center; justify-content:center; font-size:1.2rem;">
          <i class="fa-solid fa-phone-volume"></i>
        </div>
        <div style="flex:1;">
          <div style="font-size:0.84rem; font-weight:800; color:#0f172a;">टोल-फ्री हेल्पलाइन</div>
          <div style="font-size:0.7rem; color:#64748b;">1800-1800-666 (कॉल करें) ↗</div>
        </div>
      </a>
    `;
  }

  function renderSmartHubKnowledgeChips() {
    const wrap = document.getElementById('smart-hub-knowledge-chips');
    if (!wrap) return;
    wrap.innerHTML = Object.entries(SMART_HUB_TOPICS).map(([key, item]) => `
      <span onclick="window.showSmartHubTopic('${key}')" style="background:#f1f5f9; border:1px solid #cbd5e1; color:#334155; font-size:0.76rem; font-weight:700; padding:5px 12px; border-radius:16px; cursor:pointer; display:inline-flex; align-items:center; gap:4px; transition:all 0.15s;" onmouseover="this.style.background='#e0e7ff'; this.style.borderColor='#818cf8';" onmouseout="this.style.background='#f1f5f9'; this.style.borderColor='#cbd5e1';">
        ${item.title.split(' ')[0]} ${item.title.split(' ')[1]}
      </span>
    `).join('');
  }

  window.showSmartHubTopic = function(topicKey) {
    const item = SMART_HUB_TOPICS[topicKey];
    if (!item) return;
    const disp = document.getElementById('smart-hub-knowledge-display');
    if (!disp) return;
    disp.style.display = 'block';
    disp.innerHTML = `
      <div style="font-size:0.95rem; font-weight:800; color:#312e81; margin-bottom:6px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px;">
        <span>${item.title}</span>
        <a href="${item.link}" target="_blank" style="background:#4f46e5; color:#fff; text-decoration:none; font-size:0.74rem; font-weight:700; padding:4px 10px; border-radius:6px;">${item.linkLabel}</a>
      </div>
      <div style="color:#1e1b4b; font-size:0.86rem; line-height:1.55;">${item.text}</div>
    `;
    speakResponse(item.text, item.title);
  };

  window.openSmartKnowledgeHubModal = function(initialQuery = '') {
    const modal = document.getElementById('smart-knowledge-modal');
    if (!modal) return;
    modal.style.display = 'flex';
    const input = document.getElementById('smart-hub-query-input');
    if (input) {
      input.value = initialQuery || '';
    }
    renderSmartHubLaunchers(initialQuery);
    renderSmartHubKnowledgeChips();
  };

  window.closeSmartKnowledgeHubModal = function() {
    const modal = document.getElementById('smart-knowledge-modal');
    if (!modal) return;
    modal.style.display = 'none';
  };

  window.executeSmartHubSearch = function() {
    const input = document.getElementById('smart-hub-query-input');
    const q = input ? input.value.trim() : '';
    renderSmartHubLaunchers(q);
    if (!q) return;

    const lower = q.toLowerCase();
    for (const [key, item] of Object.entries(SMART_HUB_TOPICS)) {
      if (lower.includes(key) || item.title.toLowerCase().includes(lower) || item.text.toLowerCase().includes(lower)) {
        window.showSmartHubTopic(key);
        return;
      }
    }

    speakResponse(`"${q}" के लिए 1-क्लिक समाधान लिंक्स तैयार हैं। आप सीधे गूगल, प्रेरणा या यूट्यूब पर खोज सकते हैं।`, `Showing search links for ${q}.`);
  };

  window.startSmartHubVoiceSearch = function() {
    if (!isSpeechSupported) return;
    stopListening();
    const input = document.getElementById('smart-hub-query-input');
    if (input) input.placeholder = '🎙️ बोलिए... सुन रहा हूँ...';
    try {
      const rec = new SpeechRecognition();
      rec.lang = 'hi-IN';
      rec.continuous = false;
      rec.interimResults = false;
      rec.onresult = (e) => {
        const text = e.results[0][0].transcript;
        if (input) {
          input.value = text;
          window.executeSmartHubSearch();
        }
      };
      rec.start();
    } catch (e) {}
  };

  window.setVoiceGender = function(gender) {
    preferredVoiceGender = (gender === 'male') ? 'male' : 'female';
    try {
      localStorage.setItem('udgam_voice_gender', preferredVoiceGender);
    } catch (e) {}

    const btn = document.getElementById('voice-hud-gender-btn');
    if (btn) {
      btn.innerHTML = (preferredVoiceGender === 'female') ? '👩' : '👨';
      btn.title = `वॉइस: ${preferredVoiceGender === 'female' ? 'महिला (Female)' : 'पुरुष (Male)'} - क्लिक करके बदलें`;
    }
    const modalLabel = document.getElementById('voice-gender-setting-label');
    if (modalLabel) {
      modalLabel.innerText = (preferredVoiceGender === 'female') ? 'महिला आवाज़ (Female - Default)' : 'पुरुष आवाज़ (Male)';
      modalLabel.style.color = (preferredVoiceGender === 'female') ? '#db2777' : '#0284c7';
    }
    const hubLabel = document.getElementById('smart-hub-voice-gender-label');
    if (hubLabel) {
      hubLabel.innerText = (preferredVoiceGender === 'female') ? 'महिला (Female Active)' : 'पुरुष (Male Active)';
    }

    const testMsg = (preferredVoiceGender === 'female')
      ? "नमस्ते, मैंने महिला आवाज़ सेट कर दी है। आप डैशबोर्ड से कोई भी प्रश्न पूछ सकते हैं।"
      : "नमस्ते, पुरुष आवाज़ सेट कर दी गई है। आप डैशबोर्ड से कोई भी प्रश्न पूछ सकते हैं।";
    speakResponse(testMsg, "Voice gender changed successfully.");
  };

  window.toggleVoiceGender = function() {
    const next = (preferredVoiceGender === 'female') ? 'male' : 'female';
    window.setVoiceGender(next);
  };

  // Global Helpers for UI hooks
  window.toggleVoiceAssistant = toggleListening;
  window.answerKnowledgeQuestion = answerKnowledgeQuestion;
  window.processVoiceCommand = processVoiceCommand;
  window.normalizeDistrictName = normalizeDistrictName;
  window.getRegisteredTeachersForDistrict = getRegisteredTeachersForDistrict;
  window.getInnovationsForDistrict = getInnovationsForDistrict;
  window.highlightChartBox = highlightChartBox;
  window.openVoiceHelpModal = function () {
    const m = document.getElementById('voice-help-modal');
    if (m) m.style.display = 'flex';
    updateVoiceFeatureUI();
  };
  window.closeVoiceHelpModal = function () {
    const m = document.getElementById('voice-help-modal');
    if (m) m.style.display = 'none';
  };
  window.testVoiceCommand = function (cmd) {
    if (!isVoiceEnabled) {
      window.toggleVoiceFeature(true);
    }
    window.closeVoiceHelpModal();
    const hud = document.getElementById('voice-hud-container');
    if (hud) hud.style.display = 'flex';
    updateHudTranscript(cmd);
    processVoiceCommand(cmd);
  };

  // Auto-inject when DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectVoiceUI);
  } else {
    injectVoiceUI();
  }

})();
