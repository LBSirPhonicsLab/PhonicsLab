/**
 * ==============================================================================
 * UDGAM Dashboard - Universal Omni-Search System (सर्वव्यापी शिक्षक खोज प्रणाली)
 * राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद (SCERT UP), लखनऊ
 * 
 * विशेषताएँ:
 * 1. नाम (हिंदी व English), जनपद (District), Teacher ID (UDTEC...) व मोबाइल से खोज
 * 2. समस्त 3,303 पंजीकृत शिक्षक एवं 129 नवाचार शिक्षक एक साथ लाइव सर्च
 * 3. कीबोर्ड शॉर्टकट: Ctrl + K या / दबाते ही तुरंत सर्च खुलता है
 * 4. 1-क्लिक एक्शन: डैशबोर्ड प्रोफाइल, प्रोफ़ाइल स्टूडियो एडिट, ID कॉपी, कॉल/व्हाट्सएप
 * ==============================================================================
 */

(function() {
  'use strict';

  let currentCategory = 'all'; // 'all', 'inn', 'district'
  let currentDistrict = '';
  let searchDebounceTimer = null;

  // Build and Inject Modal HTML
  function initOmniSearchModal() {
    if (document.getElementById('omni-search-modal')) return;

    const modalHtml = `
      <div id="omni-search-modal" style="display: none; position: fixed; inset: 0; background: rgba(15, 23, 42, 0.75); backdrop-filter: blur(8px); z-index: 9999999; align-items: flex-start; justify-content: center; padding: 30px 15px; overflow-y: auto;">
        <div style="background: #ffffff; border-radius: 16px; width: 100%; max-width: 900px; box-shadow: 0 25px 60px rgba(0,0,0,0.4); overflow: hidden; border: 2px solid #38bdf8; animation: omniModalFadeIn 0.2s ease-out;">
          
          <!-- Modal Top Header -->
          <div style="background: linear-gradient(135deg, #002244, #0284c7); color: #ffffff; padding: 16px 22px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="width: 44px; height: 44px; border-radius: 10px; background: rgba(255,255,255,0.15); display: flex; align-items: center; justify-content: center; font-size: 1.3rem; border: 1.5px solid rgba(255,255,255,0.3);">
                <i class="fa-solid fa-magnifying-glass" style="color: #fde047;"></i>
              </div>
              <div>
                <h3 style="font-size: 1.15rem; font-weight: 800; margin: 0; letter-spacing: 0.3px;">
                  SCERT UP • सर्वव्यापी शिक्षक खोज (Omni-Search)
                </h3>
                <p style="font-size: 0.75rem; opacity: 0.9; margin: 2px 0 0 0;">
                  नाम (हिंदी/English), जनपद (District), Teacher ID (UDTEC...), या मोबाइल से किसी भी शिक्षक को तुरंत खोजें
                </p>
              </div>
            </div>
            
            <div style="display: flex; align-items: center; gap: 10px;">
              <a href="teacher_search.html" target="_blank" style="background: rgba(255,255,255,0.22); border: 1.5px solid rgba(255,255,255,0.4); color: #ffffff; text-decoration: none; padding: 5px 12px; border-radius: 6px; font-size: 0.75rem; font-weight: 800; display: inline-flex; align-items: center; gap: 5px;" title="विस्तृत शिक्षक खोज प्रणाली नई टैब में खोलें">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> विस्तृत खोज पोर्टल ↗
              </a>
              <span style="font-size: 0.72rem; background: rgba(255,255,255,0.2); padding: 3px 8px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.3);">
                ESC
              </span>
              <button type="button" onclick="window.closeOmniSearchModal()" style="background: rgba(255,255,255,0.2); border: none; color: #ffffff; width: 34px; height: 34px; border-radius: 50%; cursor: pointer; font-size: 1.15rem; font-weight: 800; display: flex; align-items: center; justify-content: center; transition: background 0.15s;" onmouseover="this.style.background='rgba(239,68,68,0.8)'" onmouseout="this.style.background='rgba(255,255,255,0.2)'">✕</button>
            </div>
          </div>

          <!-- Search Input Strip -->
          <div style="padding: 18px 22px 12px 22px; background: #f8fafc; border-bottom: 1.5px solid #e2e8f0;">
            <div style="display: flex; align-items: center; background: #ffffff; border: 2.5px solid #0284c7; border-radius: 10px; padding: 4px 14px; box-shadow: 0 4px 12px rgba(2, 132, 199, 0.12);">
              <i class="fa-solid fa-magnifying-glass" style="color: #0284c7; font-size: 1.25rem; margin-right: 12px;"></i>
              <input type="text" id="omni-search-input" placeholder="शिक्षक का नाम (उदा. नदीम / Ritu), जनपद (उदा. आगरा / Agra), UDTEC ID (उदा. UDTEC4222296), या मोबाइल लिखें..." style="flex: 1; border: none; outline: none; font-size: 1rem; font-weight: 700; color: #0f172a; padding: 8px 0;" oninput="window.onOmniSearchInput(this.value)" autocomplete="off">
              <button type="button" id="omni-clear-btn" onclick="window.clearOmniSearchInput()" style="display: none; background: #e2e8f0; border: none; border-radius: 50%; width: 26px; height: 26px; cursor: pointer; color: #475569; font-weight: 800; font-size: 0.8rem; align-items: center; justify-content: center; margin-right: 8px;" title="खोज साफ़ करें">✕</button>
            </div>

            <!-- Filter Pills Strip -->
            <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-top: 12px;">
              <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                <button type="button" id="omni-tab-all" class="omni-pill active" onclick="window.setOmniFilterCategory('all')" style="padding: 4px 12px; border-radius: 20px; font-size: 0.76rem; font-weight: 800; cursor: pointer; border: 1.5px solid #0284c7; background: #0284c7; color: #ffffff;">
                  👥 सभी 3,303 शिक्षक
                </button>
                <button type="button" id="omni-tab-inn" class="omni-pill" onclick="window.setOmniFilterCategory('inn')" style="padding: 4px 12px; border-radius: 20px; font-size: 0.76rem; font-weight: 800; cursor: pointer; border: 1.5px solid #16a34a; background: #ffffff; color: #16a34a;">
                  🟢 129 नवाचार शिक्षक (Videos/Links)
                </button>
              </div>

              <!-- District Select Dropdown -->
              <div style="display: flex; align-items: center; gap: 6px;">
                <span style="font-size: 0.74rem; font-weight: 700; color: #475569;">📍 जनपद:</span>
                <select id="omni-district-select" onchange="window.onOmniDistrictChange(this.value)" style="padding: 4px 10px; border-radius: 6px; border: 1.5px solid #cbd5e1; font-size: 0.76rem; font-weight: 700; color: #0f172a; outline: none; background: #ffffff;">
                  <option value="">-- सभी 75 जनपद --</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Stats & Quick Status Bar -->
          <div style="padding: 8px 22px; background: #e0f2fe; border-bottom: 1px solid #bae6fd; font-size: 0.74rem; color: #0369a1; font-weight: 700; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px;">
            <div id="omni-results-stats">
              प्रदर्शित: <strong>0</strong> शिक्षक (खोज परिणाम)
            </div>
            <div style="font-size: 0.7rem; color: #0284c7;">
              💡 <em>सुझाव: आप शिक्षक ID का कोई भी अंक (उदा. 4222) या नाम का कोई भी हिस्सा टाइप कर सकते हैं।</em>
            </div>
          </div>

          <!-- Search Results Scrollable Body -->
          <div id="omni-results-container" style="max-height: 58vh; min-height: 240px; overflow-y: auto; padding: 16px 22px; background: #ffffff; display: flex; flex-direction: column; gap: 12px;">
            <!-- Rendered Dynamically -->
          </div>

          <!-- Footer Bar -->
          <div style="padding: 10px 22px; background: #f8fafc; border-top: 1px solid #e2e8f0; display: flex; align-items: center; justify-content: space-between; font-size: 0.74rem; color: #64748b; flex-wrap: wrap; gap: 8px;">
            <div>
              कुल डेटाबेस: <strong>3,303 शिक्षक</strong> | <strong>129 नवाचार</strong> | <strong>75 जनपद</strong>
            </div>
            <div style="display: flex; gap: 12px;">
              <a href="youtube.html" target="_blank" style="color: #dc2626; text-decoration: none; font-weight: 700;">
                <i class="fa-brands fa-youtube"></i> 129 YouTube हब ↗
              </a>
              <a href="excel.html" target="_blank" style="color: #16a34a; text-decoration: none; font-weight: 700;">
                <i class="fa-solid fa-file-excel"></i> लाइव एक्सेल शीट ↗
              </a>
              <a href="teacher_profile_editor.html?mode=new" target="_blank" style="color: #0284c7; text-decoration: none; font-weight: 700;">
                <i class="fa-solid fa-user-plus"></i> + नया शिक्षक जोड़ें ↗
              </a>
            </div>
          </div>

        </div>
      </div>

      <style>
        @keyframes omniModalFadeIn {
          from { opacity: 0; transform: translateY(-16px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .omni-card {
          border: 1.5px solid #e2e8f0;
          border-radius: 10px;
          padding: 12px 16px;
          background: #ffffff;
          transition: all 0.15s ease;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .omni-card:hover {
          border-color: #38bdf8;
          box-shadow: 0 4px 16px rgba(2, 132, 199, 0.1);
          background: #f8fafc;
        }
        .omni-card.has-inn {
          border-left: 5px solid #16a34a;
        }
        .omni-badge-inn {
          background: #dcfce7;
          color: #15803d;
          border: 1px solid #86efac;
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 0.7rem;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .omni-badge-tdb {
          background: #e0f2fe;
          color: #0369a1;
          border: 1px solid #bae6fd;
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 0.7rem;
          font-weight: 800;
        }
        .omni-btn-action {
          padding: 4px 10px;
          border-radius: 5px;
          font-size: 0.72rem;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          text-decoration: none;
          transition: all 0.15s;
        }
        .omni-btn-primary { background: #0284c7; color: #fff; border: 1px solid #0369a1; }
        .omni-btn-primary:hover { background: #0369a1; }
        .omni-btn-yt { background: #fee2e2; color: #dc2626; border: 1px solid #fca5a5; }
        .omni-btn-yt:hover { background: #fecdd3; }
        .omni-btn-portal { background: #002244; color: #38bdf8; border: 1px solid #0284c7; }
        .omni-btn-portal:hover { background: #082f49; }
        .omni-btn-edit { background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; }
        .omni-btn-edit:hover { background: #dbeafe; }
        .omni-btn-copy { background: #f1f5f9; color: #334155; border: 1px solid #cbd5e1; }
        .omni-btn-copy:hover { background: #e2e8f0; }
        mark.omni-hl { background: #fef08a; color: #854d0e; padding: 0 2px; border-radius: 2px; font-weight: 800; }
      </style>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);

    // Populate 75 Districts
    populateOmniDistrictSelect();

    // Listen for ESC to close
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        window.closeOmniSearchModal();
      }
      // Ctrl+K or / to open search
      if ((e.ctrlKey && (e.key === 'k' || e.key === 'K')) || (e.key === '/' && !isEditingInput(e))) {
        e.preventDefault();
        window.openOmniSearchModal();
      }
    });

    // Close on clicking backdrop
    const modal = document.getElementById('omni-search-modal');
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        window.closeOmniSearchModal();
      }
    });
  }

  function isEditingInput(e) {
    const tag = (e.target.tagName || '').toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
  }

  function populateOmniDistrictSelect() {
    const sel = document.getElementById('omni-district-select');
    if (!sel || !window.UDGAM_DATA) return;

    const dists = window.UDGAM_DATA.all_districts || [];
    const cleanDists = dists.map(d => String(d).trim()).filter(d => d && !d.includes('')).sort((a,b) => a.localeCompare(b, 'hi'));

    sel.innerHTML = '<option value="">-- सभी 75 जनपद --</option>';
    cleanDists.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d;
      opt.textContent = d;
      sel.appendChild(opt);
    });
  }

  // Open Modal
  window.openOmniSearchModal = function(initialQuery) {
    initOmniSearchModal();
    const modal = document.getElementById('omni-search-modal');
    const input = document.getElementById('omni-search-input');
    if (!modal || !input) return;

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    if (initialQuery !== undefined && initialQuery !== null) {
      input.value = initialQuery;
    }
    input.focus();
    input.select();

    performOmniSearch();
  };

  // Close Modal
  window.closeOmniSearchModal = function() {
    const modal = document.getElementById('omni-search-modal');
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  };

  window.clearOmniSearchInput = function() {
    const input = document.getElementById('omni-search-input');
    if (input) {
      input.value = '';
      input.focus();
      performOmniSearch();
    }
  };

  window.onOmniSearchInput = function(val) {
    const clearBtn = document.getElementById('omni-clear-btn');
    if (clearBtn) clearBtn.style.display = val ? 'flex' : 'none';

    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(performOmniSearch, 120);
  };

  window.setOmniFilterCategory = function(cat) {
    currentCategory = cat;
    const tabAll = document.getElementById('omni-tab-all');
    const tabInn = document.getElementById('omni-tab-inn');

    if (tabAll && tabInn) {
      if (cat === 'all') {
        tabAll.style.background = '#0284c7';
        tabAll.style.color = '#ffffff';
        tabInn.style.background = '#ffffff';
        tabInn.style.color = '#16a34a';
      } else {
        tabAll.style.background = '#ffffff';
        tabAll.style.color = '#0284c7';
        tabInn.style.background = '#16a34a';
        tabInn.style.color = '#ffffff';
      }
    }
    performOmniSearch();
  };

  window.onOmniDistrictChange = function(dist) {
    currentDistrict = dist || '';
    performOmniSearch();
  };

  // Core Search Engine
  function performOmniSearch() {
    const input = document.getElementById('omni-search-input');
    const container = document.getElementById('omni-results-container');
    const statsEl = document.getElementById('omni-results-stats');
    if (!container || !window.UDGAM_DATA) return;

    const query = (input ? input.value : '').trim().toLowerCase();
    const qClean = query.replace(/[\s\.\-_]+/g, '');
    const qCoreId = query.replace(/\D/g, '');

    const teachers = window.UDGAM_DATA.teacher_db || [];
    const innovations = window.UDGAM_DATA.innovations || [];

    // Build fast lookup of innovations by clean core teacher_id, mobile, and clean name
    const innByCoreId = new Map();
    const innByMob = new Map();
    const innByName = new Map();

    innovations.forEach(inn => {
      const cidMatch = (inn.teacher_id || '').match(/UDTEC\d+/i);
      const cid = cidMatch ? cidMatch[0].toUpperCase() : '';
      if (cid) innByCoreId.set(cid, inn);

      const mob = String(inn.mobile || '').replace(/\D/g, '').slice(-10);
      if (mob.length === 10) innByMob.set(mob, inn);

      const cname = (inn.teacher_name || '').toLowerCase().replace(/[\s\.\-_]+/g, '');
      if (cname) innByName.set(cname, inn);
    });

    let matches = [];

    // Search Teachers
    for (let i = 0; i < teachers.length; i++) {
      const t = teachers[i];
      const tid = (t.teacher_id || '').trim();
      const cidMatch = tid.match(/UDTEC\d+/i);
      const cid = cidMatch ? cidMatch[0].toUpperCase() : tid.toUpperCase();

      const nameHi = (t.name || '').trim();
      const nameEn = (t.name_en || t.teacher_name_en || '').trim();
      const dist = (t.district || '').trim();
      const block = (t.block || '').trim();
      const school = (t.school || '').trim();
      const mob = String(t.mobile || '').replace(/\D/g, '').slice(-10);

      // Check linked innovation
      const inn = innByCoreId.get(cid) || (mob && innByMob.get(mob)) || innByName.get(nameHi.toLowerCase().replace(/[\s\.\-_]+/g, '')) || null;
      const hasInn = Boolean(inn);

      // Filter by category
      if (currentCategory === 'inn' && !hasInn) continue;

      // Filter by district
      if (currentDistrict) {
        if (!dist.toLowerCase().includes(currentDistrict.toLowerCase()) && !currentDistrict.toLowerCase().includes(dist.toLowerCase())) {
          continue;
        }
      }

      // If query is empty, show top results (prioritizing innovations)
      if (!query) {
        matches.push({ t, inn, hasInn, score: hasInn ? 100 : 10, matchType: 'all' });
        continue;
      }

      // Check Match against Query
      let score = 0;
      let matchType = '';

      // 1. Teacher ID exact or partial match
      if (tid.toLowerCase().includes(query) || (qCoreId && tid.includes(qCoreId))) {
        score += 80;
        matchType = 'Teacher ID';
        if (tid.toLowerCase() === query) score += 50;
      }

      // 2. Name Match (Hindi or English)
      const cNameHi = nameHi.toLowerCase().replace(/[\s\.\-_]+/g, '');
      const cNameEn = nameEn.toLowerCase().replace(/[\s\.\-_]+/g, '');
      if (nameHi.toLowerCase().includes(query) || (qClean && cNameHi.includes(qClean))) {
        score += 60;
        matchType = matchType ? `${matchType}, नाम` : 'शिक्षक का नाम';
      }
      if (nameEn && (nameEn.toLowerCase().includes(query) || (qClean && cNameEn.includes(qClean)))) {
        score += 60;
        matchType = matchType ? `${matchType}, English Name` : 'English Name';
      }

      // 3. District Match
      if (dist.toLowerCase().includes(query)) {
        score += 40;
        matchType = matchType ? `${matchType}, जनपद` : 'जनपद';
      }

      // 4. Mobile Match
      if (mob && (mob.includes(query) || (qCoreId && mob.includes(qCoreId)))) {
        score += 70;
        matchType = matchType ? `${matchType}, मोबाइल` : 'मोबाइल नंबर';
      }

      // 5. School / Block Match
      if (school.toLowerCase().includes(query) || block.toLowerCase().includes(query)) {
        score += 30;
        matchType = matchType ? `${matchType}, विद्यालय/ब्लॉक` : 'विद्यालय / ब्लॉक';
      }

      // 6. Innovation Title Match (if innovation exists)
      if (inn && inn.innovation_title && inn.innovation_title.toLowerCase().includes(query)) {
        score += 50;
        matchType = matchType ? `${matchType}, नवाचार शीर्षक` : 'नवाचार शीर्षक';
      }

      if (hasInn) score += 20; // Bonus for innovation upload

      if (score > 0) {
        matches.push({ t, inn, hasInn, score, matchType });
      }
    }

    // Sort: highest score first
    matches.sort((a, b) => b.score - a.score);

    // Update Stats Badge
    if (statsEl) {
      if (!query) {
        statsEl.innerHTML = `प्रदर्शित: <strong>${Math.min(matches.length, 60)}</strong> शिक्षक (लोकप्रिय / नवाचार सूची) • कुल <strong>${teachers.length.toLocaleString('en-IN')}</strong> शिक्षक`;
      } else {
        statsEl.innerHTML = `खोज परिणाम: <strong>${matches.length}</strong> शिक्षक मिले ("${escapeHtml(query)}" के लिए)`;
      }
    }

    if (matches.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 40px 20px; color: #64748b;">
          <div style="font-size: 2.2rem; margin-bottom: 8px;">🔍</div>
          <h4 style="font-size: 1.05rem; font-weight: 800; color: #334155; margin: 0 0 6px 0;">कोई शिक्षक रिकॉर्ड नहीं मिला</h4>
          <p style="font-size: 0.82rem; margin: 0; max-width: 480px; margin: 0 auto;">
            "${escapeHtml(query)}" से मेल खाता कोई शिक्षक नहीं मिला। कृपया वर्तनी (Spelling) जाँचें या केवल नाम का मुख्य हिस्सा या मोबाइल नंबर दर्ज करें।
          </p>
          <div style="margin-top: 14px;">
            <button type="button" onclick="window.clearOmniSearchInput()" style="background: #0284c7; color: #fff; border: none; padding: 6px 14px; border-radius: 6px; font-size: 0.76rem; font-weight: 700; cursor: pointer;">
              खोज रीसेट करें
            </button>
          </div>
        </div>
      `;
      return;
    }

    // Render Top 60 matches
    const displayList = matches.slice(0, 60);
    let html = '';

    displayList.forEach(m => {
      const t = m.t;
      const inn = m.inn;
      const tid = t.teacher_id || 'ID Pending';
      const cleanTid = (tid.match(/UDTEC\d+/i) || [tid])[0];
      const nameHi = t.name || '-';
      const nameEn = (t.name_en || t.teacher_name_en || (inn ? inn.teacher_name_en : '')) || '';
      const dist = t.district || '-';
      const block = t.block || '';
      const school = t.school || '';
      const mob = t.mobile || '';
      const cleanPhone = String(mob).replace(/\D/g, '').slice(-10);

      const ytLink = t.youtube_link || (inn ? inn.youtube_link : '') || '';
      const driveLink = t.drive_link || (inn ? inn.drive_link : '') || '';
      const innTitle = inn ? inn.innovation_title : '';
      const topic = inn ? inn.main_topic : '';

      html += `
        <div class="omni-card ${m.hasInn ? 'has-inn' : ''}">
          <!-- Top Row: Name, Badges, District -->
          <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; flex-wrap: wrap;">
            
            <div style="display: flex; align-items: center; gap: 10px;">
              <div style="width: 38px; height: 38px; border-radius: 50%; background: ${m.hasInn ? 'linear-gradient(135deg, #16a34a, #15803d)' : 'linear-gradient(135deg, #0284c7, #0369a1)'}; color: #ffffff; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1rem; flex-shrink: 0; box-shadow: 0 2px 6px rgba(0,0,0,0.15);">
                ${m.hasInn ? '<i class="fa-solid fa-lightbulb"></i>' : '<i class="fa-solid fa-user"></i>'}
              </div>
              <div>
                <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                  <span style="font-size: 1rem; font-weight: 800; color: #002244;">${highlightText(nameHi, query)}</span>
                  ${nameEn ? `<span style="font-size: 0.78rem; font-weight: 700; color: #0284c7;"><i class="fa-solid fa-signature"></i> ${highlightText(nameEn, query)}</span>` : ''}
                </div>
                <div style="font-size: 0.72rem; color: #64748b; margin-top: 2px;">
                  🏫 ${school || 'विद्यालय विवरण उपलब्ध नहीं'} ${block ? `• ब्लॉक: ${block}` : ''}
                </div>
              </div>
            </div>

            <!-- Badges -->
            <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
              ${m.hasInn ? `
                <span class="omni-badge-inn" title="UDGAM 129 नवाचार सूची में सत्यापित">
                  <i class="fa-solid fa-circle-check"></i> 🟢 129 नवाचार शिक्षक
                </span>
              ` : `
                <span class="omni-badge-tdb">
                  🔵 पंजीकृत शिक्षक (TeacherDB)
                </span>
              `}
              <span style="font-size: 0.74rem; font-weight: 800; color: #0e3860; background: #f1f5f9; padding: 2px 8px; border-radius: 6px; border: 1px solid #cbd5e1;">
                📍 ${highlightText(dist, query)}
              </span>
            </div>
          </div>

          <!-- Mid Row: Teacher ID, Mobile, Innovation Title -->
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; background: #f8fafc; padding: 6px 10px; border-radius: 6px; font-size: 0.76rem;">
            <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
              <span style="color: #0f172a;">
                <strong>ID:</strong> <code style="color: #0284c7; font-weight: 800; font-size: 0.82rem;">${highlightText(tid, query)}</code>
              </span>
              ${cleanPhone ? `
                <span style="color: #334155;">
                  <i class="fa-solid fa-phone" style="color: #0284c7; font-size: 0.7rem;"></i> <strong>मो:</strong> ${highlightText(cleanPhone, query)}
                </span>
              ` : ''}
              ${m.matchType ? `
                <span style="color: #ca8a04; font-size: 0.68rem; font-weight: 700;">
                  (मेच: ${m.matchType})
                </span>
              ` : ''}
            </div>

            <div style="display: flex; align-items: center; gap: 6px;">
              <button type="button" class="omni-btn-action omni-btn-copy" onclick="window.copyOmniTeacherId('${cleanTid}')" title="Teacher ID क्लिपबोर्ड पर कॉपी करें">
                <i class="fa-regular fa-copy"></i> ID कॉपी
              </button>
              ${cleanPhone ? `
                <a href="tel:+91${cleanPhone}" class="omni-btn-action omni-btn-copy" title="सीधे कॉल करें" style="color: #0284c7;">
                  <i class="fa-solid fa-phone"></i> कॉल
                </a>
                <a href="https://wa.me/91${cleanPhone}?text=नमस्ते%20${encodeURIComponent(nameHi)}%20जी,%20UDGAM%20नवाचार%20के%20संबंध%20में" target="_blank" class="omni-btn-action omni-btn-copy" title="व्हाट्सएप संदेश भेजें" style="color: #16a34a;">
                  <i class="fa-brands fa-whatsapp"></i> WhatsApp
                </a>
              ` : ''}
            </div>
          </div>

          <!-- If Innovation Details Exist -->
          ${innTitle ? `
            <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 6px; padding: 6px 10px; font-size: 0.76rem;">
              <div style="color: #166534; font-weight: 800; display: flex; align-items: center; gap: 6px;">
                <i class="fa-solid fa-lightbulb" style="color: #eab308;"></i>
                <span>नवाचार: ${highlightText(innTitle, query)}</span>
                ${topic ? `<span style="background: #dcfce7; color: #15803d; padding: 1px 6px; border-radius: 4px; font-size: 0.65rem; border: 1px solid #86efac;">${topic}</span>` : ''}
              </div>
            </div>
          ` : ''}

          <!-- Bottom Action Buttons Strip -->
          <div style="display: flex; align-items: center; justify-content: flex-end; gap: 6px; flex-wrap: wrap; margin-top: 2px;">
            ${ytLink ? `
              <a href="${ytLink}" target="_blank" class="omni-btn-action omni-btn-yt" title="YouTube पर वीडियो देखें">
                <i class="fa-brands fa-youtube"></i> ▶ YouTube वीडियो
              </a>
            ` : ''}
            
            ${driveLink ? `
              <a href="${driveLink}" target="_blank" class="omni-btn-action omni-btn-portal" title="UDGAM आधिकारिक पोर्टल नवाचार लिंक खोलें">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> 🌐 UDGAM पोर्टल लिंक
              </a>
            ` : `
              <a href="https://udgam.org.in/Home/SearchContent" target="_blank" class="omni-btn-action omni-btn-portal" title="UDGAM पोर्टल पर इस शिक्षक की ID खोजें">
                <i class="fa-solid fa-globe"></i> 🌐 पोर्टल पर खोजें
              </a>
            `}

            <a href="teacher_profile_editor.html?id=${encodeURIComponent(cleanTid)}" target="_blank" class="omni-btn-action omni-btn-edit" title="शिक्षक प्रोफ़ाइल स्टूडियो में संपादित करें">
              <i class="fa-solid fa-user-pen"></i> ✏️ प्रोफ़ाइल एडिट ↗
            </a>

            <button type="button" class="omni-btn-action omni-btn-primary" onclick="window.viewTeacherInDashboard('${cleanTid}')" title="मुख्य डैशबोर्ड में इस शिक्षक की प्रोफ़ाइल खोलें">
              <i class="fa-solid fa-eye"></i> 📍 डैशबोर्ड में देखें
            </button>
          </div>
        </div>
      `;
    });

    if (matches.length > 60) {
      html += `
        <div style="text-align: center; padding: 12px; color: #64748b; font-size: 0.78rem;">
          ...और <strong>${matches.length - 60}</strong> अतिरिक्त परिणाम मौजूद हैं। कृपया खोज शब्द को और सटीक करें।
        </div>
      `;
    }

    container.innerHTML = html;
  }

  // Highlight Matching Words
  function highlightText(text, query) {
    if (!text || !query) return escapeHtml(text || '');
    const cleanQ = escapeRegex(query.trim());
    if (!cleanQ) return escapeHtml(text);
    try {
      const regex = new RegExp(`(${cleanQ})`, 'gi');
      const safe = escapeHtml(text);
      return safe.replace(regex, '<mark class="omni-hl">$1</mark>');
    } catch(e) {
      return escapeHtml(text);
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Copy ID
  window.copyOmniTeacherId = function(tid) {
    if (!tid) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(tid).then(() => {
        showOmniToast(`✓ Teacher ID ${tid} क्लिपबोर्ड पर कॉपी हो गई!`);
      });
    } else {
      prompt("Teacher ID कॉपी करें:", tid);
    }
  };

  // View Teacher in Main Dashboard
  window.viewTeacherInDashboard = function(tid) {
    window.closeOmniSearchModal();
    if (typeof window.selectTeacherById === 'function') {
      window.selectTeacherById(tid);
      // Switch to profile view if not active
      const profMenuItem = document.querySelector('.sidebar-menu-item[data-view="teacher-profile"]');
      if (profMenuItem) profMenuItem.click();
      // Scroll to profile
      const profCard = document.getElementById('teacher-profile-card') || document.querySelector('.teacher-profile-view');
      if (profCard) {
        profCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      window.location.href = `index.html?teacher_id=${encodeURIComponent(tid)}`;
    }
  };

  // Sidebar search input hook
  window.onSidebarSearchInput = function(val) {
    window.openOmniSearchModal(val);
  };

  function showOmniToast(msg) {
    const existing = document.getElementById('omni-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'omni-toast';
    toast.style.cssText = 'position:fixed; bottom:24px; left:50%; transform:translateX(-50%); background:#0f172a; color:#fff; padding:10px 20px; border-radius:8px; font-size:0.82rem; font-weight:700; z-index:10000000; box-shadow:0 8px 24px rgba(0,0,0,0.3); border:1px solid #38bdf8; display:flex; align-items:center; gap:8px;';
    toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color:#4ade80;"></i> ${escapeHtml(msg)}`;
    document.body.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 3000);
  }

  // Auto-init on page load
  window.addEventListener('DOMContentLoaded', function() {
    initOmniSearchModal();
  });

})();
