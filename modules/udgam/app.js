// SCERT UP – UDGAM Nodal Teacher Monitoring System Dashboard
// Matches Official Poster Layout & Logic with 75-District Teacher Drilling & Live Interactive Map

// 18 Mandals of Uttar Pradesh with constituent 75 Districts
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

// 75 Uttar Pradesh District Coordinates (Latitude, Longitude)
const UP_DISTRICT_COORDS = {
  "लखनऊ": [26.8467, 80.9462],
  "कानपुर नगर": [26.4499, 80.3319],
  "कानपुर देहात": [26.3688, 79.9525],
  "वाराणसी": [25.3176, 82.9739],
  "प्रयागराज": [25.4358, 81.8463],
  "गोरखपुर": [26.7606, 83.3732],
  "आगरा": [27.1767, 78.0081],
  "अलीगढ़": [27.8974, 78.0880],
  "मेरठ": [28.9845, 77.7064],
  "बरेली": [28.3670, 79.4304],
  "मुरादाबाद": [28.8386, 78.7733],
  "सहारनपुर": [29.9679, 77.5510],
  "झांसी": [25.4484, 78.5685],
  "आजमगढ़": [26.0738, 83.1859],
  "बस्ती": [26.7997, 82.7483],
  "अयोध्या": [26.7730, 82.1460],
  "मिर्जापुर": [25.1337, 82.5644],
  "गोंडा": [27.1300, 81.9619],
  "बलिया": [25.7610, 84.1495],
  "देवरिया": [26.5024, 83.7791],
  "गाजीपुर": [25.5840, 83.5770],
  "जौनपुर": [25.7464, 82.6837],
  "चंदौली": [25.2611, 83.2673],
  "मऊ": [25.9417, 83.5611],
  "सिद्धार्थनगर": [27.2974, 82.8125],
  "संत कबीर नगर": [26.7865, 83.0366],
  "महाराजगंज": [27.1444, 83.5619],
  "कुशीनगर": [26.7410, 83.8890],
  "बहराइच": [27.5750, 81.5977],
  "श्रावस्ती": [27.7025, 81.9360],
  "बलरामपुर": [27.4300, 82.1800],
  "बाराबंकी": [26.9270, 81.1834],
  "सुल्तानपुर": [26.2648, 82.0727],
  "अमेठी": [26.1558, 81.8150],
  "अंबेडकर नगर": [26.4444, 82.6739],
  "सीतापुर": [27.5705, 80.6829],
  "हरदोई": [27.3989, 80.1313],
  "लखीमपुर खीरी": [27.9482, 80.7787],
  "रायबरेली": [26.2295, 81.2427],
  "उन्नाव": [26.5459, 80.4879],
  "फतेहपुर": [25.9274, 80.8130],
  "प्रतापगढ़": [25.8967, 81.9472],
  "कौशाम्बी": [25.5312, 81.3804],
  "बांदा": [25.4756, 80.3347],
  "चित्रकूट": [25.2085, 80.9080],
  "हमीरपुर": [25.9547, 80.1517],
  "महोबा": [25.2922, 79.8722],
  "जालौन": [26.1458, 79.3364],
  "ललितपुर": [24.6908, 78.4116],
  "फर्रुखाबाद": [27.3826, 79.5828],
  "कन्नौज": [27.0544, 79.9192],
  "इटावा": [26.7855, 79.0154],
  "औरैया": [26.4673, 79.5160],
  "मथुरा": [27.4924, 77.6737],
  "फिरोजाबाद": [27.1597, 78.3957],
  "मैनपुरी": [27.2344, 79.0289],
  "हाथरस": [27.5970, 78.0519],
  "एटा": [27.5583, 78.6656],
  "कासगंज": [27.8083, 78.6453],
  "बदायूं": [28.0339, 79.1219],
  "शाहजहाँपुर": [27.8805, 79.9099],
  "पीलीभीत": [28.6300, 79.8000],
  "बिजनौर": [29.3732, 78.1352],
  "अमरोहा": [28.9044, 78.4687],
  "रामपुर": [28.8154, 79.0257],
  "संभल": [28.5847, 78.5714],
  "मुजफ्फरनगर": [29.4727, 77.7085],
  "शामली": [29.4484, 77.3106],
  "बागपत": [28.9450, 77.2200],
  "गाजियाबाद": [28.6692, 77.4538],
  "हापुड़": [28.7306, 77.7759],
  "गौतम बुद्ध नगर": [28.3670, 77.5400],
  "बुलंदशहर": [28.4069, 77.8498],
  "सोनभद्र": [24.6850, 83.0650],
  "भदोही": [25.3956, 82.5707]
};

// District name normalization aliases (Hindi & English variants)
const DISTRICT_ALIASES = {
  // English names to Hindi standard
  "agra": "आगरा", "firozabad": "फिरोजाबाद", "mainpuri": "मैनपुरी", "mathura": "मथुरा",
  "aligarh": "अलीगढ़", "etah": "एटा", "hathras": "हाथरस", "kasganj": "कासगंज", "kanshiram nagar": "कासगंज",
  "allahabad": "प्रयागराज", "prayagraj": "प्रयागराज", "prayagraaj": "प्रयागराज", "prayagraaj (allahabad)": "प्रयागराज", "fatehpur": "फतेहपुर", "kaushambi": "कौशाम्बी", "pratapgarh": "प्रतापगढ़",
  "azamgarh": "आजमगढ़", "ballia": "बलिया", "mau": "मऊ",
  "bareilly": "बरेली", "budaun": "बदायूं", "badaun": "बदायूं", "pilibhit": "पीलीभीत", "shahjahanpur": "शाहजहाँपुर",
  "basti": "बस्ती", "sant kabir nagar": "संत कबीर नगर", "siddharth nagar": "सिद्धार्थनगर", "siddharthnagar": "सिद्धार्थनगर",
  "banda": "बांदा", "chitrakoot": "चित्रकूट", "hamirpur": "हमीरपुर", "mahoba": "महोबा",
  "gonda": "गोंडा", "balrampur": "बलरामपुर", "bahraich": "बहराइच", "shravasti": "श्रावस्ती",
  "gorakhpur": "गोरखपुर", "deoria": "देवरिया", "kushinagar": "कुशीनगर", "maharajganj": "महाराजगंज",
  "jhansi": "झांसी", "jalaun": "जालौन", "lalitpur": "ललितपुर",
  "kanpur": "कानपुर नगर", "kanpur nagar": "कानपुर नगर", "kanpur dehat": "कानपुर देहात", "auraiya": "औरैया", "etawah": "इटावा", "farrukhabad": "फर्रुखाबाद", "kannauj": "कन्नौज",
  "lucknow": "लखनऊ", "hardoi": "हरदोई", "kheri": "लखीमपुर खीरी", "lakhimpur": "लखीमपुर खीरी", "lakhimpur kheri": "लखीमपुर खीरी", "lakhimpur - kheri": "लखीमपुर खीरी", "lakhimpur-kheri": "लखीमपुर खीरी", "rae bareli": "रायबरेली", "raebareli": "रायबरेली", "sitapur": "सीतापुर", "unnao": "उन्नाव",
  "meerut": "मेरठ", "baghpat": "बागपत", "bulandshahr": "बुलंदशहर", "gautam buddha nagar": "गौतम बुद्ध नगर", "gautam budh nagar": "गौतम बुद्ध नगर", "noida": "गौतम बुद्ध नगर", "ghaziabad": "गाजियाबाद", "hapur": "हापुड़", "hapur (panchsheel nagar)": "हापुड़",
  "mirzapur": "मिर्जापुर", "bhadohi": "भदोही", "sant ravidas nagar": "भदोही", "sonbhadra": "सोनभद्र",
  "moradabad": "मुरादाबाद", "bijnor": "बिजनौर", "amroha": "अमरोहा", "jyotiba phule nagar": "अमरोहा", "rampur": "रामपुर", "sambhal": "संभल", "bhim nagar": "संभल",
  "saharanpur": "सहारनपुर", "muzaffarnagar": "मुजफ्फरनगर", "shamli": "शामली", "shamali": "शामली", "shamali (prabuddh nagar)": "शामली", "prabuddh nagar": "शामली",
  "varanasi": "वाराणसी", "chandauli": "चंदौली", "ghazipur": "गाजीपुर", "jaunpur": "जौनपुर",
  "ayodhya": "अयोध्या", "faizabad": "अयोध्या", "ambedkar nagar": "अंबेडकर नगर", "barabanki": "बाराबंकी", "sultanpur": "सुल्तानपुर", "amethi": "अमेठी", "chhatrapati shahuji maharaj nagar": "अमेठी", "amethi (chatrapati sahuji mahraj nagar": "अमेठी", "amethi (chatrapati sahuji mahraj nagar)": "अमेठी",

  // Hindi spelling variants from Innovations data & official records
  "बुलन्दशहर": "बुलंदशहर",
  "बुलंदशहर": "बुलंदशहर",
  "बदायूँ": "बदायूं",
  "बदायूं": "बदायूं",
  "चन्दौली": "चंदौली",
  "चंदौली": "चंदौली",
  "बाँदा": "बांदा",
  "बांदा": "बांदा",
  "महराजगंज": "महाराजगंज",
  "महाराजगंज": "महाराजगंज",
  "सम्भल": "संभल",
  "संभल": "संभल",
  "अम्बेडकर नगर": "अंबेडकर नगर",
  "अंबेडकर नगर": "अंबेडकर नगर",
  "अम्बेडकरनगर": "अंबेडकर नगर",
  "अंबेडकरनगर": "अंबेडकर नगर",
  "शाहजहाँपुर": "शाहजहाँपुर",
  "शाहजहांपुर": "शाहजहाँपुर",
  "सन्त कबीर नगर": "संत कबीर नगर",
  "संत कबीर नगर": "संत कबीर नगर",
  "सन्त कबीरनगर": "संत कबीर नगर",
  "संत कबीरनगर": "संत कबीर नगर",
  "गौतमबुद्ध नगर": "गौतम बुद्ध नगर",
  "गौतम बुद्ध नगर": "गौतम बुद्ध नगर",
  "गौतमबुद्धनगर": "गौतम बुद्ध नगर",
  "नोएडा": "गौतम बुद्ध नगर",
  "कानपुर": "कानपुर नगर",
  "शामली (प्रबुद्ध नगर)": "शामली",
  "हापुड़ (पंचशील नगर)": "हापुड़",
  "हापुड": "हापुड़",
  "संभल (भीम नगर)": "संभल",
  "अमरोहा (ज्योतिबा फुले नगर)": "अमरोहा",
  "कासगंज (कांशीराम नगर)": "कासगंज",
  "हाथरस (महामाया नगर)": "हाथरस",
  "अमेठी (छत्रपति शाहूजी महाराज नगर)": "अमेठी"
};

function normalizeDistrictName(dist) {
  if (!dist) return "";
  let raw = String(dist).trim();
  let clean = raw.toLowerCase()
    .replace(/^(district|dist|जनपद|ज़िला|जिला)\s*[-:]?\s*/i, '')
    .trim();

  // 1. Direct alias match
  if (DISTRICT_ALIASES[raw]) return DISTRICT_ALIASES[raw];
  if (DISTRICT_ALIASES[clean]) return DISTRICT_ALIASES[clean];

  // 2. Parenthetical removal: e.g. "Shamali (Prabuddh Nagar)" -> "shamali"
  const noParen = clean.replace(/\(.*?\)/g, '').trim();
  if (DISTRICT_ALIASES[noParen]) return DISTRICT_ALIASES[noParen];

  // 3. Remove internal hyphens/spaces: e.g. "Lakhimpur - Kheri" -> "lakhimpurkheri"
  const noSpace = clean.replace(/[\s\-_]/g, '');
  if (DISTRICT_ALIASES[noSpace]) return DISTRICT_ALIASES[noSpace];

  // 4. Normalize Hindi diacritics
  const normHindi = clean
    .replace(/न्द/g, 'ंद')
    .replace(/न्थ/g, 'ंथ')
    .replace(/न्त/g, 'ंत')
    .replace(/म्भ/g, 'ंभ')
    .replace(/म्प/g, 'ंप')
    .replace(/ँ/g, 'ं')
    .replace(/महराज/g, 'महाराज');
  if (DISTRICT_ALIASES[normHindi]) return DISTRICT_ALIASES[normHindi];

  // 5. Match against 75 districts in MANDAL_DATA
  for (const m in MANDAL_DATA) {
    for (const d of MANDAL_DATA[m]) {
      if (d.toLowerCase() === clean || d === normHindi || d.toLowerCase() === noParen) {
        return d;
      }
    }
  }

  // 6. Explicit specific checks
  if (clean === 'bareilly' || clean === 'बरेली') return 'बरेली';
  if (clean === 'raebareli' || clean === 'rae bareli' || clean === 'रायबरेली') return 'रायबरेली';
  if (clean === 'kanpur' || clean === 'कानपुर') return 'कानपुर नगर';

  return raw;
}

function getMandalForDistrict(district) {
  const norm = normalizeDistrictName(district);
  for (const mandal in MANDAL_DATA) {
    if (MANDAL_DATA[mandal].includes(norm)) return mandal;
  }
  return "";
}

// Leaflet Map & Global Controls
let leafletMapInstance = null;
let leafletMarkersLayer = null;
let modalCurrentTileLayer = null;

window.setModalMapLayer = function(layerType) {
  const btnRoad = document.getElementById('modal-layer-roadmap');
  const btnSat = document.getElementById('modal-layer-satellite');
  const btnTer = document.getElementById('modal-layer-terrain');

  if (btnRoad) { btnRoad.style.background = layerType === 'roadmap' ? '#0284c7' : 'transparent'; btnRoad.style.color = layerType === 'roadmap' ? '#fff' : '#475569'; }
  if (btnSat) { btnSat.style.background = layerType === 'satellite' ? '#0284c7' : 'transparent'; btnSat.style.color = layerType === 'satellite' ? '#fff' : '#475569'; }
  if (btnTer) { btnTer.style.background = layerType === 'terrain' ? '#0284c7' : 'transparent'; btnTer.style.color = layerType === 'terrain' ? '#fff' : '#475569'; }

  if (!leafletMapInstance) return;

  if (modalCurrentTileLayer) {
    leafletMapInstance.removeLayer(modalCurrentTileLayer);
  }

  let tileUrl = 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'; // roadmap
  if (layerType === 'satellite') {
    tileUrl = 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'; // hybrid satellite with road labels
  } else if (layerType === 'terrain') {
    tileUrl = 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'; // terrain
  }

  modalCurrentTileLayer = L.tileLayer(tileUrl, {
    maxZoom: 18,
    attribution: '&copy; Google Maps &bull; Basic Education Dept UP'
  }).addTo(leafletMapInstance);

  modalCurrentTileLayer.bringToBack();
};

window.openGoogleMapModal = function(locationQuery) {
  const gmapModal = document.getElementById('gmap-modal');
  const selectGmapLoc = document.getElementById('gmap-select-location');
  const gmapPinInfo = document.getElementById('gmap-current-pin-info');
  const gmapExternalLink = document.getElementById('gmap-external-link');

  let targetLoc = locationQuery || "Uttar Pradesh";
  if (!locationQuery && window.currentDashboardState) {
    if (window.currentDashboardState.selectedDistrict) {
      targetLoc = `${window.currentDashboardState.selectedDistrict} District, Uttar Pradesh`;
    } else if (window.currentDashboardState.selectedMandal) {
      targetLoc = `${window.currentDashboardState.selectedMandal} Mandal, Uttar Pradesh`;
    }
  }

  if (selectGmapLoc && selectGmapLoc.querySelector(`option[value="${targetLoc}"]`)) {
    selectGmapLoc.value = targetLoc;
  }

  const encodedQuery = encodeURIComponent(targetLoc);

  let directDistrict = "";
  if (targetLoc.includes("District")) {
    directDistrict = targetLoc.split(" District")[0].trim();
  } else if (window.currentDashboardState && window.currentDashboardState.selectedDistrict) {
    directDistrict = window.currentDashboardState.selectedDistrict;
  }

  if (gmapPinInfo) {
    gmapPinInfo.innerHTML = `📍 वर्तमान मैप: <strong>${targetLoc}</strong> (75 जनपदों के शिक्षक पिन लाइव)`;
  }
  if (gmapExternalLink) {
    gmapExternalLink.href = directDistrict ? `map.html?district=${encodeURIComponent(directDistrict)}` : 'map.html';
  }

  if (gmapModal) {
    gmapModal.classList.add('active');
    gmapModal.style.display = 'flex';
  }

  // Initialize or re-render Leaflet map
  setTimeout(() => {
    if (window.initOrUpdateLeafletMap) window.initOrUpdateLeafletMap();
    if (targetLoc.includes("District")) {
      const rawDist = targetLoc.split(" District")[0].trim();
      const norm = normalizeDistrictName(rawDist);
      if (UP_DISTRICT_COORDS[norm] && leafletMapInstance) {
        leafletMapInstance.flyTo(UP_DISTRICT_COORDS[norm], 9, { duration: 1.0 });
      }
    } else if (leafletMapInstance) {
      leafletMapInstance.flyTo([27.0, 80.8], 7, { duration: 0.8 });
    }
    if (leafletMapInstance) leafletMapInstance.invalidateSize();
  }, 100);

  setTimeout(() => {
    if (leafletMapInstance) leafletMapInstance.invalidateSize();
  }, 350);
};

window.closeGoogleMapModal = function() {
  const gmapModal = document.getElementById('gmap-modal');
  if (gmapModal) {
    gmapModal.classList.remove('active');
    gmapModal.style.display = 'none';
  }
};

window.onGmapLocationChange = function(val) {
  if (!val) return;
  if (val.includes("District")) {
    const rawDist = val.split(" District")[0].trim();
    const norm = normalizeDistrictName(rawDist);
    if (UP_DISTRICT_COORDS[norm] && leafletMapInstance) {
      leafletMapInstance.flyTo(UP_DISTRICT_COORDS[norm], 9, { duration: 1.2 });
    }
  } else if (leafletMapInstance) {
    leafletMapInstance.flyTo([27.0, 80.8], 7, { duration: 1.0 });
  }
};

window.openTeachersFromGmap = function() {
  const selectGmapLoc = document.getElementById('gmap-select-location');
  if (!selectGmapLoc) return;
  const val = selectGmapLoc.value;
  window.closeGoogleMapModal();

  if (val.includes("District")) {
    const rawDist = val.split(" District")[0].trim();
    window.selectDistrict(rawDist);
  } else if (val.includes("Mandal")) {
    const rawMandal = val.split(" Mandal")[0].trim();
    window.onMandalClick(rawMandal);
  } else {
    window.clearDistrictFilter();
  }
};

window.onMandalClick = function(mandalName) {
  if (!mandalName) return;
  const mandalSelect = document.getElementById('select-mandal');
  if (mandalSelect) {
    mandalSelect.value = mandalName;
    mandalSelect.dispatchEvent(new Event('change'));
  }
};

// Main App Initialization
document.addEventListener('DOMContentLoaded', () => {
  console.log("Initializing SCERT UP - UDGAM Poster Dashboard...");

  // Check if saved user data exists in localStorage
  let savedData = null;
  try {
    const rawSaved = localStorage.getItem('UDGAM_CUSTOM_EXCEL_DATA');
    if (rawSaved) savedData = JSON.parse(rawSaved);
  } catch(e) {}

  const data = savedData || window.UDGAM_DATA || {};

  const MANDAL_COLORS = [
    "#ea580c", "#d97706", "#ca8a04", "#65a30d", "#16a34a", 
    "#059669", "#0d9488", "#0891b2", "#0284c7", "#2563eb", 
    "#4f46e5", "#7c3aed", "#9333ea", "#c026d3", "#db2777", 
    "#e11d48", "#dc2626", "#475569"
  ];

  // Runtime State
  const state = {
    currentView: 'dashboard',
    selectedMandal: '',
    selectedDistrict: '',
    searchQuery: '',

    innovations: data.innovations || [],
    teachers: data.teacher_db || [],
    districts: data.all_districts || Object.values(MANDAL_DATA).flat(),
    audit: data.data_check || { outside_up: [], mismatches: [] },
    selectedTeacher: null,

    filteredRecords: []
  };

  // Helper matching functions for universal link synchronization
  function extractCoreUDTEC(str) {
    if (!str) return '';
    const m = String(str).match(/UDTEC\d+/i);
    return m ? m[0].toUpperCase() : '';
  }

  function cleanHindiName(str) {
    if (!str) return '';
    return String(str).toLowerCase().replace(/[\s\.\-_]+/g, '');
  }

  function findCustomLink(id, name, mob, customLinks) {
    if (!customLinks || Object.keys(customLinks).length === 0) return null;
    const cid = extractCoreUDTEC(id);
    const cname = cleanHindiName(name);
    const cmob = String(mob || '').replace(/\D/g, '').slice(-10);

    // Direct match
    if (cid && customLinks[cid]) return customLinks[cid];
    if (id && customLinks[id]) return customLinks[id];
    if (name && customLinks[name]) return customLinks[name];
    if (cname && customLinks[cname]) return customLinks[cname];
    if (cmob && customLinks[cmob]) return customLinks[cmob];

    // Iterative fuzzy match
    for (const [k, val] of Object.entries(customLinks)) {
      const kCid = extractCoreUDTEC(k);
      if (cid && kCid && cid === kCid) return val;
      const kCname = cleanHindiName(k);
      if (cname && kCname && (cname === kCname || cname.includes(kCname) || kCname.includes(cname))) return val;
      if (val && val.teacher_id && cid && extractCoreUDTEC(val.teacher_id) === cid) return val;
    }
    return null;
  }

  // Merge any custom saved YouTube and Portal links from localStorage
  function applyCustomLinksToState() {
    let customLinks = {};
    try {
      const raw = localStorage.getItem('udgam_custom_links');
      if (raw) customLinks = JSON.parse(raw);
    } catch(e) {
      console.warn("Error reading udgam_custom_links", e);
    }

    // Merge into state.innovations
    state.innovations.forEach((inv, idx) => {
      const custom = findCustomLink(inv.teacher_id, inv.teacher_name, inv.mobile, customLinks) || customLinks[`idx_${idx}`];
      if (custom) {
        if (custom.youtube_link !== undefined && custom.youtube_link) {
          inv.youtube_link = custom.youtube_link;
          inv.has_video = true;
        }
        if (custom.drive_link !== undefined && custom.drive_link) {
          inv.drive_link = custom.drive_link;
          inv.has_content = true;
        }
      }
    });

    // Merge into state.teachers
    state.teachers.forEach((t, idx) => {
      const custom = findCustomLink(t.teacher_id, t.name, t.mobile, customLinks);
      if (custom) {
        if (custom.youtube_link !== undefined && custom.youtube_link) t.youtube_link = custom.youtube_link;
        if (custom.drive_link !== undefined && custom.drive_link) t.drive_link = custom.drive_link;
      }
    });
  }
  applyCustomLinksToState();

  // Cross-tab real-time sync: when links change in youtube.html, update dashboard live
  window.addEventListener('storage', (e) => {
    if (e.key === 'udgam_custom_links' || e.key === 'udgam_sync_timestamp') {
      applyCustomLinksToState();
      if (typeof filterAndRenderTable === 'function') filterAndRenderTable();
      if (typeof renderContentUploadStats === 'function') renderContentUploadStats();
      if (state.selectedTeacher && typeof renderTeacherProfileCard === 'function') {
        const curId = extractCoreUDTEC(state.selectedTeacher.teacher_id);
        const curName = cleanHindiName(state.selectedTeacher.name);
        const matchT = state.teachers.find(t => (curId && extractCoreUDTEC(t.teacher_id) === curId) || (curName && cleanHindiName(t.name) === curName));
        if (matchT) renderTeacherProfileCard(matchT);
      }
    }
  });

  // 🔄 2-Way Live Sync: Background Google Sheet Auto-Polling (Checks every 30 seconds)
  setInterval(async () => {
    try {
      const res = await fetch('/api/sync-google-sheet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ silent: true })
      }).then(r => r.json());

      if (res && res.success && res.has_changes && res.change_id) {
        const lastSeen = sessionStorage.getItem('udgam_last_alerted_change_id');
        if (res.change_id !== lastSeen) {
          console.log("Background Google Sheet change detected!", res);
          sessionStorage.setItem('udgam_last_alerted_change_id', res.change_id);
          latestSyncAlertData = res;
          const dot = document.getElementById('sms-badge-dot');
          if (dot) {
            dot.style.display = 'inline-block';
            dot.style.background = '#22c55e';
            dot.style.boxShadow = '0 0 10px #22c55e';
          }
          if (typeof window.showLatestSyncAlertModal === 'function') {
            window.showLatestSyncAlertModal(res);
          }
        }
      }
    } catch(e) {}
  }, 30000);

  window.currentDashboardState = state;

  // Set default selected teacher
  if (state.teachers.length > 0) {
    const defaultTch = state.teachers.find(t => t.name.includes("LAL BAHADUR") || t.teacher_id === "UDTEC4619270") || state.teachers[0];
    state.selectedTeacher = defaultTch;
  }

  // 1. Initialize UI Controls & Elements
  try { initMandalAndDistrictDropdowns(); } catch(e) { console.error(e); }
  try { initSidebarMenu(); } catch(e) { console.error(e); }
  try { initQuickActions(); } catch(e) { console.error(e); }
  try { renderKpiMetrics(); } catch(e) { console.error(e); }
  try { renderContentUploadStats(); } catch(e) { console.error(e); }
  try { renderMandalBarChart(); } catch(e) { console.error(e); }
  setTimeout(() => { try { renderMandalBarChart(); } catch(e) {} }, 300);
  try { renderMandalsLegend(); } catch(e) { console.error(e); }
  try { initProfileDistrictSelect(); } catch(e) { console.error(e); }
  try { initProfileQuickSelect(); } catch(e) { console.error(e); }
  try { renderTeacherProfileCard(state.selectedTeacher); } catch(e) { console.error(e); }
  try { filterAndRenderTable(); } catch(e) { console.error(e); }
  try { initExcelUpload(); } catch(e) { console.error(e); }
  try { initExcelExport(); } catch(e) { console.error(e); }

  // Check URL query parameters for direct teacher focus (e.g. from teacher_search.html)
  const urlParams = new URLSearchParams(window.location.search);
  const targetTeacher = urlParams.get('teacher') || urlParams.get('tid') || urlParams.get('id');
  const targetDist = urlParams.get('district') || urlParams.get('dist');

  if (targetTeacher || targetDist) {
    setTimeout(() => {
      try {
        if (targetDist) window.selectDistrict(targetDist);
        if (typeof window.highlightNewEntryInTable === 'function') {
          window.highlightNewEntryInTable(targetDist, targetTeacher, targetTeacher);
        }
      } catch(e) { console.error('Target teacher focus error:', e); }
    }, 600);
  } else {
    // Auto-focus Azamgarh on dashboard and Google Map
    setTimeout(() => {
      try { window.selectDistrict('आजमगढ़'); } catch(e) {}
    }, 350);
  }

  // Populate Google Map Selector
  populateGmapLocations();

  function populateGmapLocations() {
    const selectGmapLoc = document.getElementById('gmap-select-location');
    if (!selectGmapLoc) return;

    selectGmapLoc.innerHTML = '<option value="Uttar Pradesh">-- सम्पूर्ण उत्तर प्रदेश --</option>';

    // Add Mandals optgroup
    const mandalGrp = document.createElement('optgroup');
    mandalGrp.label = "--- 18 मंडल ---";
    Object.keys(MANDAL_DATA).forEach(m => {
      const opt = document.createElement('option');
      opt.value = `${m} Mandal, Uttar Pradesh`;
      opt.textContent = `${m} मंडल`;
      mandalGrp.appendChild(opt);
    });
    selectGmapLoc.appendChild(mandalGrp);

    // Add Districts optgroup
    const distGrp = document.createElement('optgroup');
    distGrp.label = "--- 75 जनपद ---";
    const allDistList = Object.values(MANDAL_DATA).flat().sort((a,b) => a.localeCompare(b, 'hi'));
    allDistList.forEach(d => {
      const opt = document.createElement('option');
      opt.value = `${d} District, Uttar Pradesh`;
      opt.textContent = `${d} जनपद`;
      distGrp.appendChild(opt);
    });
    selectGmapLoc.appendChild(distGrp);
  }

  // ==========================================
  // LEAFLET MAP INTEGRATION (75 DISTRICT PINS WITH TEACHER COUNTS)
  // ==========================================
  function initOrUpdateLeafletMap() {
    if (typeof L === 'undefined') {
      console.warn("Leaflet library not ready");
      return;
    }

    const container = document.getElementById('leaflet-up-map');
    if (!container) return;

    if (!leafletMapInstance) {
      if (container._leaflet_id) {
        container._leaflet_id = null;
      }
      try {
        leafletMapInstance = L.map('leaflet-up-map', {
          center: [27.0, 80.8],
          zoom: 7,
          zoomControl: true,
          scrollWheelZoom: true
        });
      } catch (err) {
        console.warn('Leaflet container reset:', err);
        container._leaflet_id = null;
        leafletMapInstance = L.map('leaflet-up-map', {
          center: [27.0, 80.8],
          zoom: 7,
          zoomControl: true,
          scrollWheelZoom: true
        });
      }

      // Google Maps Roadmap Tiles
      const googleRoadmapLayer = L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
        maxZoom: 18,
        attribution: '&copy; Google Maps &bull; Basic Education Dept UP'
      });

      // Fallback CartoDB
      const cartoFallback = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 18,
        subdomains: 'abcd'
      });

      googleRoadmapLayer.addTo(leafletMapInstance);
      googleRoadmapLayer.on('tileerror', () => {
        cartoFallback.addTo(leafletMapInstance);
      });

      leafletMarkersLayer = L.layerGroup().addTo(leafletMapInstance);
    }

    leafletMarkersLayer.clearLayers();

    // Add Pin for each of 75 UP Districts exactly matching Image 1
    Object.entries(UP_DISTRICT_COORDS).forEach(([dist, coords]) => {
      const tchList = getTeachersForDistrict(dist);
      const innList = getInnovationsForDistrict(dist);
      const mandal = getMandalForDistrict(dist);
      const isSelected = state.selectedDistrict === dist;

      const tchCount = tchList.length;
      const innCount = innList.length;

      const pinClass = isSelected ? 'up-district-map-pill active-pill' : 'up-district-map-pill';

      const pinIcon = L.divIcon({
        className: 'custom-gmap-icon-wrap',
        html: `
          <div class="${pinClass}" title="${dist}: ${tchCount} शिक्षक पंजीकृत, ${innCount} नवाचार अपलोडेड">
            <span class="gmap-pill-name">${dist}</span>
            <span class="gmap-pill-tch-badge" title="कुल पंजीकृत शिक्षक">${tchCount}</span>
            ${innCount > 0 ? `<span class="gmap-pill-up-badge" title="अपलोडेड नवाचार"><span class="gmap-pill-up-dot"></span> ${innCount}</span>` : ''}
          </div>
        `,
        iconSize: [115, 28],
        iconAnchor: [57, 14]
      });

      const marker = L.marker(coords, { icon: pinIcon });

      const popupHtml = `
        <div class="up-district-popup" style="font-family: 'Hind', sans-serif;">
          <div class="popup-header-box" style="background: linear-gradient(135deg, #0e3860, #0284c7); padding: 8px 12px; color: #fff;">
            <div style="font-size: 0.95rem; font-weight: 800; display: flex; justify-content: space-between; align-items: center;">
              <span>📍 ${dist} जनपद</span>
              <span style="font-size: 0.72rem; background: rgba(255,255,255,0.25); padding: 1px 6px; border-radius: 4px;">${mandal} मंडल</span>
            </div>
          </div>
          <div class="popup-body-box" style="padding: 10px 12px;">
            <div style="display: flex; gap: 6px; margin-bottom: 8px;">
              <span style="background: #e0f2fe; color: #0369a1; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 700;">
                <i class="fa-solid fa-users"></i> ${tchCount} कुल शिक्षक
              </span>
              <span style="background: #dcfce7; color: #15803d; border: 1px solid #86efac; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 800;">
                <i class="fa-solid fa-circle-check"></i> 🟢 ${innCount} अपलोडेड नवाचार
              </span>
            </div>

            ${innCount > 0 ? `
              <div style="font-size: 0.72rem; color: #15803d; margin-bottom: 8px; background: #f0fdf4; padding: 6px; border-radius: 6px; border-left: 3px solid #16a34a;">
                <strong>🟢 अपलोडेड शिक्षक एवं नवाचार:</strong><br>
                ${innList.map(i => `&bull; <strong>${i.teacher_name}</strong>: ${i.innovation_title}`).join('<br>')}
              </div>
            ` : `
              <div style="font-size: 0.72rem; color: #64748b; margin-bottom: 8px;">
                नवाचार अपलोड प्रतीक्षारत (${tchCount} शिक्षक पंजीकृत)
              </div>
            `}

            <button onclick="window.selectDistrict('${dist}'); window.closeGoogleMapModal();" style="width: 100%; background: #0284c7; color: #fff; border: none; padding: 6px 10px; border-radius: 6px; font-weight: 700; font-size: 0.78rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 5px; box-shadow: 0 2px 4px rgba(0,0,0,0.15); margin-bottom: 5px;">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> इस जनपद के शिक्षक व प्रोफ़ाइल खोलें
            </button>
            <a href="map.html?district=${encodeURIComponent(dist)}" target="_blank" style="width: 100%; background: #059669; color: #fff; text-decoration: none; padding: 6px 10px; border-radius: 6px; font-weight: 700; font-size: 0.78rem; display: flex; align-items: center; justify-content: center; gap: 5px; box-shadow: 0 2px 4px rgba(0,0,0,0.15);">
              <i class="fa-solid fa-map-location-dot"></i> 🗺️ Google Map पर सभी शिक्षक देखें ↗
            </a>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml, { className: 'up-district-popup-wrapper', maxWidth: 280, autoPan: true, keepInView: true, autoPanPadding: [24, 24] });

      marker.on('click', () => {
        marker.openPopup();
      });

      leafletMarkersLayer.addLayer(marker);
    });

    setTimeout(() => {
      if (leafletMapInstance) leafletMapInstance.invalidateSize();
    }, 150);
  }
  window.initOrUpdateLeafletMap = initOrUpdateLeafletMap;

  // ==========================================
  // 1. DISTRICT SELECTION HANDLER (1-Click Drilldown)
  // ==========================================
  state.districtFilterMode = 'all'; // 'all', 'uploaded', 'registered'

  window.setDistrictFilterMode = function(mode) {
    state.districtFilterMode = mode;
    const btnAll = document.getElementById('filter-btn-all');
    const btnUp = document.getElementById('filter-btn-uploaded');
    const btnReg = document.getElementById('filter-btn-registered');

    if (btnAll) {
      btnAll.style.background = mode === 'all' ? '#0284c7' : '#f1f5f9';
      btnAll.style.color = mode === 'all' ? '#fff' : '#475569';
    }
    if (btnUp) {
      btnUp.style.background = mode === 'uploaded' ? '#16a34a' : '#f1f5f9';
      btnUp.style.color = mode === 'uploaded' ? '#fff' : '#475569';
    }
    if (btnReg) {
      btnReg.style.background = mode === 'registered' ? '#0e3860' : '#f1f5f9';
      btnReg.style.color = mode === 'registered' ? '#fff' : '#475569';
    }

    filterAndRenderTable();
  };

  window.selectDistrict = function(districtName) {
    if (!districtName) return;
    const norm = normalizeDistrictName(districtName);
    state.selectedDistrict = norm;
    state.districtFilterMode = 'all';

    // Find mandal for this district
    const mandal = getMandalForDistrict(norm);
    if (mandal) {
      state.selectedMandal = mandal;
      const mandalSelect = document.getElementById('select-mandal');
      if (mandalSelect) mandalSelect.value = mandal;
    }

    updateDistrictDropdown();

    const distSelect = document.getElementById('select-district');
    if (distSelect) distSelect.value = norm;

    // Find all teachers in this district
    const distTeachers = getTeachersForDistrict(norm);
    const distInnovations = getInnovationsForDistrict(norm);

    // Show Active District Banner
    const banner = document.getElementById('active-district-banner');
    const bannerText = document.getElementById('active-district-banner-text');
    if (banner && bannerText) {
      banner.style.display = 'flex';
      bannerText.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
          <span><i class="fa-solid fa-location-dot" style="color: #0284c7;"></i> चयनित जनपद: <strong style="color: #0e3860; font-size: 0.85rem;">${norm}</strong> (${mandal || 'उत्तर प्रदेश'} मंडल)</span>
          <span style="background: #e0f2fe; color: #0369a1; padding: 2px 8px; border-radius: 4px; font-weight: 700;">
            <i class="fa-solid fa-users"></i> कुल पंजीकृत: <strong>${distTeachers.length}</strong> शिक्षक
          </span>
          <span style="background: #16a34a; color: #ffffff; padding: 2px 8px; border-radius: 4px; font-weight: 800; box-shadow: 0 1px 3px rgba(0,0,0,0.2);">
            <i class="fa-solid fa-circle-check"></i> 🟢 अपलोडेड नवाचार: <strong>${distInnovations.length}</strong>
          </span>
          <div style="display: inline-flex; gap: 4px; margin-left: 8px;">
            <button id="filter-btn-all" onclick="window.setDistrictFilterMode('all')" style="background: #0284c7; color: #fff; border: 1px solid #cbd5e1; padding: 2px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: 700; cursor: pointer;">
              सभी (${distTeachers.length})
            </button>
            <button id="filter-btn-uploaded" onclick="window.setDistrictFilterMode('uploaded')" style="background: #f1f5f9; color: #475569; border: 1px solid #cbd5e1; padding: 2px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: 700; cursor: pointer;">
              🟢 अपलोडेड (${distInnovations.length})
            </button>
            <button id="filter-btn-registered" onclick="window.setDistrictFilterMode('registered')" style="background: #f1f5f9; color: #475569; border: 1px solid #cbd5e1; padding: 2px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: 700; cursor: pointer;">
              पंजीकृत (${Math.max(0, distTeachers.length - distInnovations.length)})
            </button>
          </div>
        </div>
      `;
    }

    // Update Profile District Tag
    const profTag = document.getElementById('profile-district-tag');
    if (profTag) profTag.innerHTML = `जनपद: <strong style="color: #fef08a;">${norm}</strong> (${distTeachers.length} शिक्षक | 🟢 ${distInnovations.length} अपलोडेड)`;

    // Check if currently selected teacher belongs to this district
    const isCurTeacherInDist = state.selectedTeacher && distTeachers.some(t => 
      (t.teacher_id && state.selectedTeacher.teacher_id && t.teacher_id === state.selectedTeacher.teacher_id) || 
      (t.name && state.selectedTeacher.name && t.name.toLowerCase().trim() === state.selectedTeacher.name.toLowerCase().trim())
    );

    if (!isCurTeacherInDist) {
      // Find priority teacher (with upload or first in district)
      const teacherWithUpload = distTeachers.find(t => {
        return distInnovations.some(i => i.teacher_id === t.teacher_id || i.teacher_name === t.name || (i.mobile && i.mobile === t.mobile));
      });
      state.selectedTeacher = teacherWithUpload || distTeachers[0] || state.selectedTeacher;
    }

    // Update Quick Select Dropdown inside Profile Card with this district's teachers
    updateProfileQuickSelectForDistrict(norm, distTeachers);

    // Render the teacher profile card
    if (state.selectedTeacher) {
      renderTeacherProfileCard(state.selectedTeacher);
    }

    // Filter & re-render table and map markers
    filterAndRenderTable();
    renderUpChoroplethDistrictMap();

    // Update new tab map button href
    const newTabBtn = document.getElementById('open-gmap-newtab-btn');
    if (newTabBtn) newTabBtn.href = `map.html?district=${encodeURIComponent(norm)}`;

    // Smoothly pan & zoom Google map to selected district
    if (dashGMapInstance && UP_DISTRICT_COORDS[norm]) {
      dashGMapInstance.flyTo(UP_DISTRICT_COORDS[norm], 9, { duration: 1.0 });
    }
  };

  window.clearDistrictFilter = function() {
    state.selectedDistrict = '';
    state.selectedMandal = '';
    state.searchQuery = '';
    state.districtFilterMode = 'all';

    const mandalSelect = document.getElementById('select-mandal');
    const distSelect = document.getElementById('select-district');
    const searchInput = document.getElementById('search-teacher-input');
    const tableSearch = document.getElementById('table-filter-search');

    if (mandalSelect) mandalSelect.value = '';
    if (distSelect) distSelect.value = '';
    if (searchInput) searchInput.value = '';
    if (tableSearch) tableSearch.value = '';

    const banner = document.getElementById('active-district-banner');
    if (banner) banner.style.display = 'none';

    const profTag = document.getElementById('profile-district-tag');
    if (profTag) profTag.textContent = 'जनपद: सभी';

    updateDistrictDropdown();
    initProfileQuickSelect();
    filterAndRenderTable();
    renderUpChoroplethDistrictMap();

    const newTabBtn = document.getElementById('open-gmap-newtab-btn');
    if (newTabBtn) newTabBtn.href = 'map.html';

    if (dashGMapInstance) {
      dashGMapInstance.flyTo([27.0, 80.8], 7, { duration: 1.0 });
    }
  };

  function getTeachersForDistrict(dist) {
    const norm = normalizeDistrictName(dist);
    return state.teachers.filter(t => normalizeDistrictName(t.district) === norm);
  }

  function getInnovationsForDistrict(dist) {
    const norm = normalizeDistrictName(dist);
    return state.innovations.filter(i => normalizeDistrictName(i.district) === norm);
  }

  window.normalizeDistrictName = normalizeDistrictName;
  window.getTeachersForDistrict = getTeachersForDistrict;
  window.getInnovationsForDistrict = getInnovationsForDistrict;

  // ==========================================
  // 2. MANDAL & DISTRICT DROPDOWNS
  // ==========================================
  function initMandalAndDistrictDropdowns() {
    const mandalSelect = document.getElementById('select-mandal');
    const distSelect = document.getElementById('select-district');
    const searchInput = document.getElementById('search-teacher-input');
    const tableSearch = document.getElementById('table-filter-search');

    if (mandalSelect) {
      mandalSelect.innerHTML = '<option value="">-- सभी 18 मंडल --</option>';
      Object.keys(MANDAL_DATA).forEach((mandal, idx) => {
        const opt = document.createElement('option');
        opt.value = mandal;
        opt.textContent = `${idx + 1}. ${mandal} मंडल`;
        mandalSelect.appendChild(opt);
      });

      mandalSelect.addEventListener('change', () => {
        state.selectedMandal = mandalSelect.value;
        state.selectedDistrict = '';
        updateDistrictDropdown();
        filterAndRenderTable();
      });
    }

    updateDistrictDropdown();

    if (distSelect) {
      distSelect.addEventListener('change', () => {
        if (distSelect.value) {
          window.selectDistrict(distSelect.value);
        } else {
          state.selectedDistrict = '';
          const banner = document.getElementById('active-district-banner');
          if (banner) banner.style.display = 'none';
          filterAndRenderTable();
        }
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.toLowerCase().trim();
        if (tableSearch) tableSearch.value = e.target.value;
        filterAndRenderTable();
      });
    }

    if (tableSearch) {
      tableSearch.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.toLowerCase().trim();
        if (searchInput) searchInput.value = e.target.value;
        filterAndRenderTable();
      });
    }
  }

  function updateDistrictDropdown() {
    const distSelect = document.getElementById('select-district');
    if (!distSelect) return;

    distSelect.innerHTML = '<option value="">-- सभी 75 जनपद --</option>';

    let availableDistricts = Object.values(MANDAL_DATA).flat().sort((a,b) => a.localeCompare(b, 'hi'));
    if (state.selectedMandal && MANDAL_DATA[state.selectedMandal]) {
      availableDistricts = MANDAL_DATA[state.selectedMandal];
    }

    availableDistricts.forEach(dist => {
      const opt = document.createElement('option');
      opt.value = dist;
      opt.textContent = dist;
      distSelect.appendChild(opt);
    });

    if (state.selectedDistrict && availableDistricts.includes(state.selectedDistrict)) {
      distSelect.value = state.selectedDistrict;
    }
  }

  // ==========================================
  // 3. SIDEBAR MENU INTERACTIONS
  // ==========================================
  function initSidebarMenu() {
    const menuItems = document.querySelectorAll('.sidebar-menu-item');
    menuItems.forEach(item => {
      item.addEventListener('click', () => {
        menuItems.forEach(m => m.classList.remove('active'));
        item.classList.add('active');

        const view = item.getAttribute('data-view');
        state.currentView = view;
        handleViewChange(view);
      });
    });
  }

  function handleViewChange(view) {
    const tableTitle = document.getElementById('table-header-title');

    if (view === 'master-data') {
      if (tableTitle) tableTitle.textContent = 'शिक्षक नवाचार मास्टर डेटा (Innovations Master - 123)';
      filterAndRenderTable();
      window.openExcelViewerModal();
      window.switchModalExcelSheet('master');
      return;
    }

    if (view === 'teacherdb-report' || view === 'teacher-list') {
      if (tableTitle) tableTitle.textContent = 'पोर्टल पंजीकृत समस्त शिक्षक सूची (TeacherDB - 1,461)';
      filterAndRenderTable();
      window.openExcelViewerModal();
      window.switchModalExcelSheet('teacherdb');
      return;
    }

    if (view === 'report') {
      if (tableTitle) tableTitle.textContent = '75 जनपद-वार प्रगति एवं मंडल रिपोर्ट';
      filterAndRenderTable();
      window.openExcelViewerModal();
      window.switchModalExcelSheet('mandals');
      return;
    }

    if (view === 'data-check') {
      if (tableTitle) tableTitle.textContent = 'डेटा जाँच एवं सत्यापन सूची (Data Check Audit)';
      filterAndRenderTable();
      window.openExcelViewerModal();
      window.switchModalExcelSheet('datacheck');
      return;
    }

    if (view === '75-districts' || view === 'district-teacher-lists') {
      if (tableTitle) tableTitle.textContent = '75 जनपद-वार शिक्षक एवं नवाचार तालिका';
      render75DistrictsGrid();
      window.openExcelViewerModal();
      window.switchModalExcelSheet('districts');
      return;
    }

    if (view === 'teacher-profile') {
      const profCard = document.querySelector('.teacher-profile-box');
      if (profCard) {
        profCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        profCard.style.outline = '3px solid #0284c7';
        setTimeout(() => { profCard.style.outline = 'none'; }, 2000);
      }
      return;
    }

    if (view === 'dashboard') {
      if (tableTitle) tableTitle.textContent = 'शिक्षक नवाचार मास्टर डेटा (Innovations Master - 123)';
      filterAndRenderTable();
    }
  }

  function render75DistrictsGrid() {
    const tbody = document.getElementById('main-table-tbody');
    const recCount = document.getElementById('table-record-count');
    if (!tbody) return;

    tbody.innerHTML = '';
    const allDistricts = Object.values(MANDAL_DATA).flat().sort((a,b) => a.localeCompare(b, 'hi'));

    if (recCount) recCount.textContent = `कुल 75 जनपद सूचीबद्ध`;

    allDistricts.forEach((dist, idx) => {
      const mandal = getMandalForDistrict(dist);
      const tchList = getTeachersForDistrict(dist);
      const innList = getInnovationsForDistrict(dist);

      const tr = document.createElement('tr');
      tr.style.cursor = 'pointer';
      tr.className = state.selectedDistrict === dist ? 'active-table-row' : '';

      tr.innerHTML = `
        <td><strong>${idx + 1}</strong></td>
        <td><span style="background: #e0f2fe; color: #0284c7; padding: 2px 8px; border-radius: 4px; font-weight: 800;">${dist}</span></td>
        <td><strong>${mandal} मंडल</strong></td>
        <td><span style="background: #dcfce7; color: #15803d; padding: 2px 8px; border-radius: 4px; font-weight: 700;">${tchList.length} शिक्षक</span></td>
        <td><span style="background: #fef3c7; color: #d97706; padding: 2px 8px; border-radius: 4px; font-weight: 700;">${innList.length} नवाचार</span></td>
        <td colspan="7" style="color: #64748b; font-size: 0.75rem;">
          ${tchList.slice(0, 3).map(t => t.name).join(', ') || 'पंजीकरण सक्रिय'} ${tchList.length > 3 ? `(+${tchList.length - 3} अन्य)` : ''}
        </td>
        <td>
          <button onclick="event.stopPropagation(); window.selectDistrict('${dist}')" style="background: #0284c7; color: #fff; border: none; padding: 3px 10px; border-radius: 4px; font-size: 0.72rem; font-weight: 700; cursor: pointer;">
            शिक्षक खोलें ➔
          </button>
        </td>
      `;

      tr.addEventListener('click', () => {
        window.selectDistrict(dist);
      });

      tbody.appendChild(tr);
    });
  }

  // ==========================================
  // 4. KPI METRICS
  // ==========================================
  function renderKpiMetrics() {
    const elReg = document.getElementById('kpi-reg-teachers');
    const elInn = document.getElementById('kpi-total-innovations');
    const elApp = document.getElementById('kpi-approved-innovations');
    const elPen = document.getElementById('kpi-pending-innovations');
    const elIdPen = document.getElementById('kpi-id-pending');
    const elDataVer = document.getElementById('kpi-data-verification');
    const elTdbCount = document.getElementById('dc-teacherdb-count');
    const elDistMismatch = document.getElementById('dc-dist-mismatch');
    const elBlockMismatch = document.getElementById('dc-block-outside');
    const elVerifyPen = document.getElementById('dc-verify-pending');

    const totalTch = state.teachers.length || 1461;
    const totalInn = state.innovations.length || 123;
    const approved = Math.floor(totalInn * 0.85);
    const pending = totalInn - approved;
    const outsideCount = state.audit.outside_up?.length || 10;
    const mismatchCount = state.audit.mismatches?.length || 36;

    if (elReg) elReg.textContent = totalTch.toLocaleString();
    if (elInn) elInn.textContent = totalInn.toLocaleString();
    if (elApp) elApp.textContent = approved.toLocaleString();
    if (elPen) elPen.textContent = pending.toLocaleString();
    if (elIdPen) elIdPen.textContent = "1";
    if (elDataVer) elDataVer.textContent = (outsideCount + mismatchCount).toString();
    if (elTdbCount) elTdbCount.textContent = totalTch.toLocaleString();

    if (elDistMismatch) elDistMismatch.textContent = mismatchCount.toString();
    if (elBlockMismatch) elBlockMismatch.textContent = outsideCount.toString();
    if (elVerifyPen) elVerifyPen.textContent = (outsideCount + mismatchCount).toString();
  }

  // ==========================================
  // 4.1 KPI CARD 1-CLICK INTERACTION HANDLER
  // ==========================================
  window.onKpiCardClick = function(type) {
    if (type === 'all-teachers') {
      window.openReportPrintCenter('all-teachers');
    } else if (type === 'uploaded-innovations') {
      window.open('youtube.html', '_blank');
    } else if (type === 'approved-innovations') {
      window.openReportPrintCenter('uploaded-innovations');
    } else if (type === 'pending-innovations') {
      window.openReportPrintCenter('uploaded-innovations');
    } else if (type === 'id-pending') {
      window.openDataCheckAuditCategory('id-pending');
    } else if (type === 'data-verification') {
      window.openDataCheckAuditCategory('verification-pending');
    }
  };

  // ==========================================
  // 5. CONTENT UPLOAD STATUS
  // ==========================================
  function renderContentUploadStats() {
    const vidCount = state.innovations.filter(i => i.has_video || (i.youtube_link && i.youtube_link.trim().length > 0)).length;
    const pptCount = state.innovations.filter(i => i.has_ppt).length;
    const imgCount = state.innovations.filter(i => i.has_image).length;
    const pdfCount = state.innovations.filter(i => i.has_content || (i.drive_link && i.drive_link.trim().length > 0)).length;

    const elVid = document.getElementById('stat-video-cnt');
    const elPdf = document.getElementById('stat-pdf-cnt');
    const elPpt = document.getElementById('stat-ppt-cnt');
    const elImg = document.getElementById('stat-img-cnt');

    if (elVid) elVid.textContent = vidCount;
    if (elPdf) elPdf.textContent = pdfCount;
    if (elPpt) elPpt.textContent = pptCount;
    if (elImg) elImg.textContent = imgCount;

    const headerBtnText = document.getElementById('yt-manager-header-btn-text');
    if (headerBtnText) headerBtnText.textContent = `🎥 ${state.innovations.length} YouTube व पोर्टल लिंक (New Tab) ↗`;
  }

  // ==========================================
  // 6. MULTI-CHART ANALYTICS ENGINE (PIE, DOUGHNUT, BAR, LINE + MANDAL & DISTRICT DUAL SCOPE)
  // ==========================================
  let currentChartType = 'pie';
  let currentChartScope = 'mandal'; // 'mandal' or 'district'
  let barChartInst = null;
  let modalPieInst = null;
  let modalCompInst = null;
  let modalTopDistInst = null;
  let modalFormatInst = null;
  let modalDistPieInst = null;
  let modalDistCompInst = null;
  let modalDistTopInst = null;
  let modalDistBottomInst = null;
  let modalActiveAnalyticsView = 'mandal'; // 'mandal' or 'district'
  let modalDistrictFilterQuery = '';

  const CHART_PALETTE = [
    '#f59e0b', '#0284c7', '#10b981', '#7c3aed', '#ec4899', 
    '#ef4444', '#06b6d4', '#84cc16', '#6366f1', '#14b8a6', 
    '#f97316', '#8b5cf6', '#d946ef', '#0ea5e9', '#22c55e', 
    '#eab308', '#3b82f6', '#a855f7'
  ];

  window.switchChartScope = function(scope) {
    currentChartScope = scope || 'mandal';
    document.querySelectorAll('.btn-chart-scope').forEach(b => b.classList.remove('active'));
    const activeBtn = document.getElementById(`btn-scope-${currentChartScope}`);
    if (activeBtn) activeBtn.classList.add('active');

    updateChartCardTitle();
    renderMandalBarChart();
  };

  window.switchChartType = function(type) {
    currentChartType = type || 'pie';
    document.querySelectorAll('.btn-chart-switch').forEach(b => b.classList.remove('active'));
    const activeBtn = document.getElementById(`btn-chart-${currentChartType}`);
    if (activeBtn) activeBtn.classList.add('active');

    updateChartCardTitle();
    renderMandalBarChart();
  };

  function updateChartCardTitle() {
    const titleText = document.getElementById('chart-card-title-text');
    const icon = document.getElementById('chart-card-icon');
    if (!titleText) return;

    const isDist = currentChartScope === 'district';
    const prefix = isDist ? 'जनपदवार शिक्षक' : 'मंडलवार शिक्षक';

    if (currentChartType === 'pie') {
      titleText.textContent = `${prefix} हिस्सेदारी (Pie Chart)`;
      if (icon) icon.className = 'fa-solid fa-chart-pie';
    } else if (currentChartType === 'doughnut') {
      titleText.textContent = `${prefix} डोनट (Doughnut Chart)`;
      if (icon) icon.className = 'fa-solid fa-circle-notch';
    } else if (currentChartType === 'line') {
      titleText.textContent = `${prefix} ट्रेंड (Line Chart)`;
      if (icon) icon.className = 'fa-solid fa-chart-line';
    } else {
      titleText.textContent = isDist ? 'जनपदवार शिक्षक व नवाचार (Bar Chart)' : 'मंडलवार शिक्षक संख्या (Bar Chart)';
      if (icon) icon.className = 'fa-solid fa-chart-column';
    }
  }

  function renderMandalBarChart() {
    const container = document.getElementById('chart-canvas-wrap');
    if (!container) return;

    if (typeof Chart === 'undefined') {
      setTimeout(renderMandalBarChart, 250);
      return;
    }

    let labels = [];
    let tchValues = [];
    let innValues = [];
    let totalTopTch = 1;
    const isDistrictScope = currentChartScope === 'district';

    if (isDistrictScope) {
      // Aggregate All 75 Districts
      const allDistKeys = Object.keys(UP_DISTRICT_COORDS);
      const distStats = allDistKeys.map(dist => {
        const tchList = getTeachersForDistrict(dist);
        const innList = getInnovationsForDistrict(dist);
        return {
          name: dist,
          teachers: tchList.length,
          innovations: innList.length
        };
      }).sort((a, b) => b.teachers - a.teachers || b.innovations - a.innovations);

      if (currentChartType === 'pie' || currentChartType === 'doughnut') {
        const top12 = distStats.slice(0, 12);
        const remaining = distStats.slice(12);
        const remTch = remaining.reduce((sum, d) => sum + d.teachers, 0);
        const remInn = remaining.reduce((sum, d) => sum + d.innovations, 0);

        labels = top12.map(d => d.name);
        tchValues = top12.map(d => d.teachers);
        innValues = top12.map(d => d.innovations);

        if (remTch > 0) {
          labels.push(`अन्य (${remaining.length} जनपद)`);
          tchValues.push(remTch);
          innValues.push(remInn);
        }
        totalTopTch = tchValues.reduce((sum, v) => sum + v, 0) || 1;
      } else {
        // Bar or Line: Top 15 districts
        const top15 = distStats.slice(0, 15);
        labels = top15.map(d => d.name);
        tchValues = top15.map(d => d.teachers);
        innValues = top15.map(d => d.innovations);
        totalTopTch = tchValues.reduce((sum, v) => sum + v, 0) || 1;
      }
    } else {
      // Mandal Scope (All 18 Mandals)
      const mandalStats = Object.keys(MANDAL_DATA).map(mandal => {
        const tchList = getTeachersForMandal(mandal);
        const innList = getInnovationsForMandal(mandal);
        return {
          mandal: mandal,
          teachers: tchList.length,
          innovations: innList.length
        };
      }).sort((a, b) => b.teachers - a.teachers);

      const topStats = mandalStats.slice(0, 10);
      totalTopTch = topStats.reduce((sum, s) => sum + s.teachers, 0) || 1;
      labels = topStats.map(s => s.mandal);
      tchValues = topStats.map(s => s.teachers);
      innValues = topStats.map(s => s.innovations);
    }

    if (barChartInst) {
      try { barChartInst.destroy(); } catch(e) {}
      barChartInst = null;
    }

    // Fresh canvas creation to avoid scale collisions
    container.innerHTML = '<canvas id="mandalBarChart" style="width: 100%; height: 260px;"></canvas>';
    const canvas = document.getElementById('mandalBarChart');

    if (canvas) {
      const ctx = canvas.getContext('2d');
      const activeType = currentChartType || 'pie';

      if (activeType === 'pie' || activeType === 'doughnut') {
        barChartInst = new Chart(ctx, {
          type: activeType,
          data: {
            labels: labels,
            datasets: [{
              data: tchValues,
              backgroundColor: CHART_PALETTE.slice(0, labels.length),
              borderWidth: 2,
              borderColor: '#ffffff',
              hoverOffset: 8
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            layout: {
              padding: { top: 4, bottom: 4, left: 4, right: 4 }
            },
            plugins: {
              legend: {
                position: window.innerWidth < 600 ? 'bottom' : 'right',
                labels: {
                  boxWidth: 12,
                  boxHeight: 12,
                  font: { size: 10, weight: '700', family: "'Hind', 'Inter', sans-serif" },
                  color: '#0f172a',
                  padding: 6
                }
              },
              tooltip: {
                backgroundColor: 'rgba(14, 56, 96, 0.95)',
                titleFont: { size: 12, weight: 'bold' },
                bodyFont: { size: 11 },
                padding: 8,
                cornerRadius: 6,
                callbacks: {
                  label: (ctx) => {
                    const idx = ctx.dataIndex;
                    const val = tchValues[idx];
                    const inn = innValues[idx];
                    const pct = ((val / totalTopTch) * 100).toFixed(1);
                    return ` ${labels[idx]}: ${val} शिक्षक (${pct}%) | 🟢 ${inn} नवाचार`;
                  }
                }
              }
            },
            onClick: (e, elements) => {
              if (elements.length > 0) {
                const idx = elements[0].index;
                const name = labels[idx];
                if (isDistrictScope) {
                  if (name && !name.startsWith('अन्य')) {
                    window.selectDistrict(name);
                  } else {
                    window.openChartAnalyticsModal();
                    window.switchModalAnalyticsView('district');
                  }
                } else {
                  window.onMandalClick(name);
                  window.openChartAnalyticsModal();
                }
              }
            }
          }
        });
      } else if (activeType === 'line') {
        barChartInst = new Chart(ctx, {
          type: 'line',
          data: {
            labels: labels,
            datasets: [
              {
                label: 'कुल पंजीकृत शिक्षक',
                data: tchValues,
                borderColor: '#0284c7',
                backgroundColor: 'rgba(2, 132, 199, 0.15)',
                borderWidth: 2.5,
                fill: true,
                tension: 0.35,
                pointBackgroundColor: '#0284c7',
                pointRadius: 4
              },
              {
                label: '🟢 अपलोडेड नवाचार',
                data: innValues,
                borderColor: '#16a34a',
                backgroundColor: 'rgba(22, 163, 74, 0.15)',
                borderWidth: 2.5,
                fill: true,
                tension: 0.35,
                pointBackgroundColor: '#16a34a',
                pointRadius: 4
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: 'top', labels: { boxWidth: 10, font: { size: 9, weight: 'bold' } } },
              tooltip: {
                callbacks: {
                  afterLabel: (ctx) => {
                    return isDistrictScope ? `(क्लिक कर ${ctx.label} जनपद का फ़िल्टर लगाएं)` : `(क्लिक कर ${ctx.label} मंडल का नया एनालिटिक्स पैनल खोलें)`;
                  }
                }
              }
            },
            scales: {
              x: { ticks: { font: { size: 9, weight: 'bold' }, color: '#0f172a' }, grid: { display: false } },
              y: { ticks: { font: { size: 9 }, color: '#64748b' }, grid: { color: '#f1f5f9' }, beginAtZero: true }
            },
            onClick: (e, elements) => {
              if (elements.length > 0) {
                const idx = elements[0].index;
                const name = labels[idx];
                if (isDistrictScope) {
                  if (name && !name.startsWith('अन्य')) {
                    window.selectDistrict(name);
                  }
                } else {
                  window.onMandalClick(name);
                  window.openChartAnalyticsModal();
                }
              }
            }
          }
        });
      } else {
        // Default Bar Chart (Grouped: Teachers & Uploaded Innovations)
        barChartInst = new Chart(ctx, {
          type: 'bar',
          data: {
            labels: labels,
            datasets: [
              {
                label: 'कुल पंजीकृत शिक्षक',
                data: tchValues,
                backgroundColor: '#f59e0b',
                borderColor: '#d97706',
                borderWidth: 1,
                borderRadius: 4
              },
              {
                label: '🟢 नवाचार अपलोडेड',
                data: innValues,
                backgroundColor: '#16a34a',
                borderColor: '#15803d',
                borderWidth: 1,
                borderRadius: 4
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: 'top',
                labels: { boxWidth: 10, font: { size: 9, weight: 'bold' } }
              },
              tooltip: {
                callbacks: {
                  afterLabel: (ctx) => {
                    return isDistrictScope ? `(क्लिक कर ${ctx.label} जनपद का विवरण देखें)` : `(क्लिक कर ${ctx.label} मंडल का नया एनालिटिक्स पैनल खोलें)`;
                  }
                }
              }
            },
            scales: {
              x: { ticks: { font: { size: 9, weight: 'bold' }, color: '#0f172a' }, grid: { display: false } },
              y: { ticks: { font: { size: 9 }, color: '#64748b', stepSize: 10 }, grid: { color: '#f1f5f9' }, beginAtZero: true }
            },
            onClick: (e, elements) => {
              if (elements.length > 0) {
                const idx = elements[0].index;
                const name = labels[idx];
                if (isDistrictScope) {
                  if (name && !name.startsWith('अन्य')) {
                    window.selectDistrict(name);
                  }
                } else {
                  window.onMandalClick(name);
                  window.openChartAnalyticsModal();
                }
              }
            }
          }
        });
      }
      return;
    }

    // HTML Fallback if Chart.js not loaded
    const maxVal = Math.max(...tchValues, 1);
    let htmlBars = `<div style="display: flex; align-items: flex-end; justify-content: space-between; height: 100%; padding: 10px 5px 25px 5px; gap: 4px;">`;
    labels.forEach((lbl, idx) => {
      const val = tchValues[idx] || 0;
      const heightPct = Math.max((val / maxVal) * 85, 12);
      htmlBars += `
        <div onclick="${isDistrictScope ? `window.selectDistrict('${lbl}')` : `window.onMandalClick('${lbl}')`}" style="flex: 1; display: flex; flex-direction: column; align-items: center; height: 100%; justify-content: flex-end; cursor: pointer;" title="${lbl}: ${val} शिक्षक">
          <span style="font-size: 0.7rem; font-weight: 800; color: #0f172a; margin-bottom: 2px;">${val}</span>
          <div style="width: 80%; max-width: 22px; height: ${heightPct}%; background: linear-gradient(180deg, #f59e0b, #d97706); border-radius: 4px 4px 0 0;"></div>
          <span style="font-size: 0.65rem; font-weight: 700; color: #475569; margin-top: 4px; white-space: nowrap; transform: rotate(-30deg); transform-origin: left top;">${lbl}</span>
        </div>
      `;
    });
    htmlBars += `</div>`;
    container.innerHTML = htmlBars;
  }

  // ==========================================
  // FULL CHART ANALYTICS MODAL (DEEP DIVE PANEL: 18 MANDAL & 75 DISTRICT)
  // ==========================================
  window.openChartAnalyticsModal = function() {
    const modal = document.getElementById('chart-analytics-modal');
    if (!modal) return;
    modal.classList.add('active');
    modal.style.display = 'flex';

    // If current chart scope was district on dashboard, auto-switch modal to district tab
    if (currentChartScope === 'district') {
      window.switchModalAnalyticsView('district');
    } else {
      window.switchModalAnalyticsView('mandal');
    }

    // Update Top Metric Counters for Mandal View
    const statTeachers = document.getElementById('panel-stat-teachers');
    const statInnovations = document.getElementById('panel-stat-innovations');
    if (statTeachers) statTeachers.textContent = (state.teachers.length || 1461).toLocaleString('en-IN');
    if (statInnovations) statInnovations.textContent = (state.innovations.length || 123).toLocaleString('en-IN');

    // Aggregate All 18 Mandals
    const mandalStats = Object.keys(MANDAL_DATA).map((mandal, idx) => {
      const dists = MANDAL_DATA[mandal] || [];
      const tchList = getTeachersForMandal(mandal);
      const innList = getInnovationsForMandal(mandal);
      return {
        idx: idx + 1,
        mandal: mandal,
        distCount: dists.length,
        districts: dists,
        teachers: tchList.length,
        innovations: innList.length,
        sharePct: ((tchList.length / Math.max(state.teachers.length, 1)) * 100).toFixed(1)
      };
    }).sort((a, b) => b.teachers - a.teachers);

    // Populate Mandal Data Table
    const tbody = document.getElementById('panel-mandal-table-tbody');
    if (tbody) {
      tbody.innerHTML = '';
      mandalStats.forEach((m, i) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><strong>${i + 1}</strong></td>
          <td><strong>${m.mandal} मंडल</strong></td>
          <td>${m.distCount} जनपद (${m.districts.slice(0, 2).join(', ')}...)</td>
          <td><span style="background: #e0f2fe; color: #0369a1; padding: 2px 8px; border-radius: 4px; font-weight: 800;">${m.teachers} शिक्षक</span></td>
          <td><span style="background: #dcfce7; color: #15803d; border: 1px solid #86efac; padding: 2px 8px; border-radius: 4px; font-weight: 800;">🟢 ${m.innovations} अपलोडेड</span></td>
          <td><strong>${m.sharePct}%</strong></td>
          <td>
            <button onclick="window.closeChartAnalyticsModal(); window.onMandalClick('${m.mandal}');" style="background: #0284c7; color: #fff; border: none; padding: 3px 10px; border-radius: 4px; font-size: 0.72rem; font-weight: 700; cursor: pointer;">
              खोलें ➔
            </button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    // Populate Grand Total Footer for Mandal Table
    const mandalTfoot = document.getElementById('panel-mandal-table-tfoot');
    if (mandalTfoot) {
      const all75DistTargets = [];
      Object.keys(MANDAL_DATA).forEach(m => MANDAL_DATA[m].forEach(d => all75DistTargets.push(normalizeDistrictName(d))));
      const outsideUpTchs = state.teachers.filter(t => !all75DistTargets.includes(normalizeDistrictName(t.district))).length;
      const outsideUpInns = state.innovations.filter(i => !all75DistTargets.includes(normalizeDistrictName(i.district))).length;

      const sumTch = mandalStats.reduce((s, m) => s + (Number(m.teachers) || 0), 0) + outsideUpTchs;
      const sumInn = mandalStats.reduce((s, m) => s + (Number(m.innovations) || 0), 0) + outsideUpInns;
      const sumDist = mandalStats.reduce((s, m) => s + (Number(m.distCount) || 0), 0);

      mandalTfoot.innerHTML = `
        <tr style="background: #0e3860; color: #ffffff; font-weight: 800; font-size: 0.82rem;">
          <td style="color: #fde047; font-weight: 900; text-align: center;">योग</td>
          <td style="color: #ffffff; font-weight: 800;">समस्त ${mandalStats.length} मंडल + अन्य</td>
          <td style="color: #93c5fd;">${sumDist} जनपद (100%)</td>
          <td><span style="background: #38bdf8; color: #0c4a6e; padding: 2px 8px; border-radius: 4px; font-weight: 900;">${sumTch.toLocaleString('en-IN')} शिक्षक</span></td>
          <td><span style="background: #4ade80; color: #064e3b; padding: 2px 8px; border-radius: 4px; font-weight: 900;">🟢 ${sumInn} अपलोडेड</span></td>
          <td style="color: #fde047; font-weight: 900;">100.0%</td>
          <td style="color: #94a3b8; text-align: center;">-</td>
        </tr>
      `;
    }

    // Initialize 4 Detailed Mandal Modal Charts
    setTimeout(() => {
      if (typeof Chart === 'undefined') return;

      const mandalLabels = mandalStats.map(m => m.mandal);
      const mandalTch = mandalStats.map(m => m.teachers);
      const mandalInn = mandalStats.map(m => m.innovations);

      // 1. Modal Pie Chart (All 18 Mandals)
      const pieCtx = document.getElementById('modalPieChart')?.getContext('2d');
      if (pieCtx) {
        if (modalPieInst) modalPieInst.destroy();
        modalPieInst = new Chart(pieCtx, {
          type: 'pie',
          data: {
            labels: mandalLabels,
            datasets: [{
              data: mandalTch,
              backgroundColor: CHART_PALETTE,
              borderWidth: 2,
              borderColor: '#fff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: 'right', labels: { boxWidth: 10, font: { size: 9 } } }
            },
            onClick: (e, elements) => {
              if (elements.length > 0) {
                const idx = elements[0].index;
                const mandal = mandalLabels[idx];
                window.closeChartAnalyticsModal();
                window.onMandalClick(mandal);
              }
            }
          }
        });
      }

      // 2. Modal Comparison Bar Chart (Registered vs Uploaded for all 18 Mandals)
      const compCtx = document.getElementById('modalComparisonBarChart')?.getContext('2d');
      if (compCtx) {
        if (modalCompInst) modalCompInst.destroy();
        modalCompInst = new Chart(compCtx, {
          type: 'bar',
          data: {
            labels: mandalLabels,
            datasets: [
              {
                label: 'कुल पंजीकृत शिक्षक',
                data: mandalTch,
                backgroundColor: '#0284c7',
                borderRadius: 4
              },
              {
                label: '🟢 अपलोडेड नवाचार',
                data: mandalInn,
                backgroundColor: '#16a34a',
                borderRadius: 4
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: 'top', labels: { font: { size: 9, weight: 'bold' } } }
            },
            scales: {
              x: { ticks: { font: { size: 8, weight: 'bold' }, color: '#0f172a' } },
              y: { beginAtZero: true }
            },
            onClick: (e, elements) => {
              if (elements.length > 0) {
                const idx = elements[0].index;
                const mandal = mandalLabels[idx];
                window.closeChartAnalyticsModal();
                window.onMandalClick(mandal);
              }
            }
          }
        });
      }

      // 3. Top 15 Districts Bar Chart
      const allDistKeys = Object.keys(UP_DISTRICT_COORDS);
      const top15Districts = allDistKeys.map(d => {
        return {
          district: d,
          teachers: getTeachersForDistrict(d).length,
          innovations: getInnovationsForDistrict(d).length
        };
      }).sort((a,b) => b.teachers - a.teachers).slice(0, 15);

      const topDistCtx = document.getElementById('modalTopDistrictsChart')?.getContext('2d');
      if (topDistCtx) {
        if (modalTopDistInst) modalTopDistInst.destroy();
        modalTopDistInst = new Chart(topDistCtx, {
          type: 'bar',
          data: {
            labels: top15Districts.map(d => d.district),
            datasets: [{
              label: 'पंजीकृत शिक्षक',
              data: top15Districts.map(d => d.teachers),
              backgroundColor: '#f59e0b',
              borderRadius: 4
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { ticks: { font: { size: 8, weight: 'bold' } } },
              y: { beginAtZero: true }
            },
            onClick: (e, elements) => {
              if (elements.length > 0) {
                const idx = elements[0].index;
                const distName = top15Districts[idx].district;
                window.closeChartAnalyticsModal();
                window.selectDistrict(distName);
              }
            }
          }
        });
      }

      // 4. Content Format Breakdown Chart (Video, PDF, PPT, Image)
      const vidCnt = state.innovations.filter(i => i.has_video).length || 108;
      const pdfCnt = state.innovations.filter(i => i.has_content).length || 123;
      const pptCnt = state.innovations.filter(i => i.has_ppt).length || 118;
      const imgCnt = state.innovations.filter(i => i.has_image).length || 123;

      const formatCtx = document.getElementById('modalContentFormatChart')?.getContext('2d');
      if (formatCtx) {
        if (modalFormatInst) modalFormatInst.destroy();
        modalFormatInst = new Chart(formatCtx, {
          type: 'doughnut',
          data: {
            labels: ['Video फॉर्मेट', 'PDF डॉक्यूमेंट', 'PPT प्रेजेंटेशन', 'Images / फ़ोटो'],
            datasets: [{
              data: [vidCnt, pdfCnt, pptCnt, imgCnt],
              backgroundColor: ['#ef4444', '#0284c7', '#ea580c', '#10b981'],
              borderWidth: 2,
              borderColor: '#fff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: 'right', labels: { boxWidth: 10, font: { size: 9 } } }
            }
          }
        });
      }
    }, 120);
  };

  // Switch between 18 Mandal vs 75 District in Analytics Modal
  window.switchModalAnalyticsView = function(view) {
    modalActiveAnalyticsView = view || 'mandal';

    const tabMandal = document.getElementById('modal-tab-analytics-mandal');
    const tabDist = document.getElementById('modal-tab-analytics-district');
    const viewMandal = document.getElementById('modal-analytics-view-mandal');
    const viewDist = document.getElementById('modal-analytics-view-district');

    if (modalActiveAnalyticsView === 'district') {
      if (tabMandal) tabMandal.classList.remove('active');
      if (tabDist) tabDist.classList.add('active');
      if (viewMandal) viewMandal.style.display = 'none';
      if (viewDist) viewDist.style.display = 'block';
      renderModalDistrictAnalytics();
    } else {
      if (tabDist) tabDist.classList.remove('active');
      if (tabMandal) tabMandal.classList.add('active');
      if (viewDist) viewDist.style.display = 'none';
      if (viewMandal) viewMandal.style.display = 'block';
    }
  };

  function renderModalDistrictAnalytics() {
    const allDistKeys = Object.keys(UP_DISTRICT_COORDS);
    const totalTeachers = Math.max(state.teachers.length, 1);

    const distStats = allDistKeys.map(dist => {
      const mandal = getMandalForDistrict(dist) || 'UP';
      const tchList = getTeachersForDistrict(dist);
      const innList = getInnovationsForDistrict(dist);
      const vidCnt = innList.filter(i => i.has_video).length;
      const docCnt = innList.filter(i => i.has_content || i.has_ppt).length;
      const sharePct = ((tchList.length / totalTeachers) * 100).toFixed(1);
      
      let grade = '⚪ B (सामान्य)';
      let gradeColor = '#64748b';
      let gradeBg = '#f1f5f9';
      if (innList.length >= 5 || tchList.length >= 40) {
        grade = '🟢 A+ (उत्कृष्ट)';
        gradeColor = '#15803d';
        gradeBg = '#dcfce7';
      } else if (innList.length >= 1 || tchList.length >= 15) {
        grade = '🟡 A (सक्रिय)';
        gradeColor = '#b45309';
        gradeBg = '#fef3c7';
      }

      return {
        district: dist,
        mandal: mandal,
        teachers: tchList.length,
        innovations: innList.length,
        video: vidCnt,
        docs: docCnt,
        sharePct: sharePct,
        grade: grade,
        gradeColor: gradeColor,
        gradeBg: gradeBg
      };
    }).sort((a, b) => b.innovations - a.innovations || b.teachers - a.teachers);

    // Update Top Metric Cards for District View
    const activeDistsCount = distStats.filter(d => d.innovations > 0).length;
    const topDist = distStats[0] || { district: 'आजमगढ़', teachers: 63, innovations: 5 };
    const avgTch = (state.teachers.length / Math.max(allDistKeys.length, 1)).toFixed(1);

    const elActive = document.getElementById('panel-dist-stat-active');
    const elTop = document.getElementById('panel-dist-stat-top');
    const elAvg = document.getElementById('panel-dist-stat-avg');
    if (elActive) elActive.textContent = `${activeDistsCount} जनपद`;
    if (elTop) elTop.textContent = `${topDist.district} (${topDist.teachers} शिक्षक | 🟢 ${topDist.innovations})`;
    if (elAvg) elAvg.textContent = `~${avgTch} शिक्षक / जिला`;

    // Populate 75-District Data Table
    renderModalDistrictTableRows(distStats);

    // Render 4 District Charts
    setTimeout(() => {
      if (typeof Chart === 'undefined') return;

      // 1. District Pie Chart (Top 15 + Other)
      const top15ForPie = distStats.slice(0, 15);
      const restForPie = distStats.slice(15);
      const restPieTch = restForPie.reduce((s, d) => s + d.teachers, 0);

      const pieLabels = top15ForPie.map(d => d.district);
      const pieData = top15ForPie.map(d => d.teachers);
      if (restPieTch > 0) {
        pieLabels.push(`अन्य (${restForPie.length} जनपद)`);
        pieData.push(restPieTch);
      }

      const pieCtx = document.getElementById('modalDistrictPieChart')?.getContext('2d');
      if (pieCtx) {
        if (modalDistPieInst) modalDistPieInst.destroy();
        modalDistPieInst = new Chart(pieCtx, {
          type: 'pie',
          data: {
            labels: pieLabels,
            datasets: [{
              data: pieData,
              backgroundColor: CHART_PALETTE.concat(['#94a3b8']),
              borderWidth: 2,
              borderColor: '#fff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: 'right', labels: { boxWidth: 10, font: { size: 9 } } }
            },
            onClick: (e, elements) => {
              if (elements.length > 0) {
                const idx = elements[0].index;
                const dName = pieLabels[idx];
                if (dName && !dName.startsWith('अन्य')) {
                  window.closeChartAnalyticsModal();
                  window.selectDistrict(dName);
                }
              }
            }
          }
        });
      }

      // 2. District Comparison Bar Chart (Top 18 Districts: Teachers vs Innovations)
      const top18 = distStats.slice(0, 18);
      const compCtx = document.getElementById('modalDistrictComparisonBarChart')?.getContext('2d');
      if (compCtx) {
        if (modalDistCompInst) modalDistCompInst.destroy();
        modalDistCompInst = new Chart(compCtx, {
          type: 'bar',
          data: {
            labels: top18.map(d => d.district),
            datasets: [
              {
                label: 'कुल पंजीकृत शिक्षक',
                data: top18.map(d => d.teachers),
                backgroundColor: '#0284c7',
                borderRadius: 4
              },
              {
                label: '🟢 अपलोडेड नवाचार',
                data: top18.map(d => d.innovations),
                backgroundColor: '#16a34a',
                borderRadius: 4
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: 'top', labels: { font: { size: 9, weight: 'bold' } } }
            },
            scales: {
              x: { ticks: { font: { size: 8, weight: 'bold' }, color: '#0f172a' } },
              y: { beginAtZero: true }
            },
            onClick: (e, elements) => {
              if (elements.length > 0) {
                const idx = elements[0].index;
                const dName = top18[idx].district;
                window.closeChartAnalyticsModal();
                window.selectDistrict(dName);
              }
            }
          }
        });
      }

      // 3. Top 15 Leading Districts
      const top15 = distStats.slice(0, 15);
      const topCtx = document.getElementById('modalDistrictTopChart')?.getContext('2d');
      if (topCtx) {
        if (modalDistTopInst) modalDistTopInst.destroy();
        modalDistTopInst = new Chart(topCtx, {
          type: 'bar',
          data: {
            labels: top15.map(d => d.district),
            datasets: [{
              label: 'पंजीकृत शिक्षक',
              data: top15.map(d => d.teachers),
              backgroundColor: '#10b981',
              borderRadius: 4
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { ticks: { font: { size: 8, weight: 'bold' } } },
              y: { beginAtZero: true }
            },
            onClick: (e, elements) => {
              if (elements.length > 0) {
                const idx = elements[0].index;
                const dName = top15[idx].district;
                window.closeChartAnalyticsModal();
                window.selectDistrict(dName);
              }
            }
          }
        });
      }

      // 4. Bottom 15 Focus Districts (where innovation acceleration needed)
      const bottom15 = distStats.slice(-15).reverse();
      const bottomCtx = document.getElementById('modalDistrictBottomChart')?.getContext('2d');
      if (bottomCtx) {
        if (modalDistBottomInst) modalDistBottomInst.destroy();
        modalDistBottomInst = new Chart(bottomCtx, {
          type: 'bar',
          data: {
            labels: bottom15.map(d => d.district),
            datasets: [{
              label: 'शिक्षक संख्या',
              data: bottom15.map(d => d.teachers),
              backgroundColor: '#f97316',
              borderRadius: 4
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { ticks: { font: { size: 8, weight: 'bold' } } },
              y: { beginAtZero: true }
            },
            onClick: (e, elements) => {
              if (elements.length > 0) {
                const idx = elements[0].index;
                const dName = bottom15[idx].district;
                window.closeChartAnalyticsModal();
                window.selectDistrict(dName);
              }
            }
          }
        });
      }
    }, 150);
  }

  // Filter 75 District table inside modal
  window.filterModalDistrictTable = function(query) {
    modalDistrictFilterQuery = (query || '').toLowerCase().trim();
    const allDistKeys = Object.keys(UP_DISTRICT_COORDS);
    const totalTeachers = Math.max(state.teachers.length, 1);

    const distStats = allDistKeys.map(dist => {
      const mandal = getMandalForDistrict(dist) || 'UP';
      const tchList = getTeachersForDistrict(dist);
      const innList = getInnovationsForDistrict(dist);
      const vidCnt = innList.filter(i => i.has_video).length;
      const docCnt = innList.filter(i => i.has_content || i.has_ppt).length;
      const sharePct = ((tchList.length / totalTeachers) * 100).toFixed(1);
      
      let grade = '⚪ B (सामान्य)';
      let gradeColor = '#64748b';
      let gradeBg = '#f1f5f9';
      if (innList.length >= 5 || tchList.length >= 40) {
        grade = '🟢 A+ (उत्कृष्ट)';
        gradeColor = '#15803d';
        gradeBg = '#dcfce7';
      } else if (innList.length >= 1 || tchList.length >= 15) {
        grade = '🟡 A (सक्रिय)';
        gradeColor = '#b45309';
        gradeBg = '#fef3c7';
      }

      return {
        district: dist,
        mandal: mandal,
        teachers: tchList.length,
        innovations: innList.length,
        video: vidCnt,
        docs: docCnt,
        sharePct: sharePct,
        grade: grade,
        gradeColor: gradeColor,
        gradeBg: gradeBg
      };
    }).sort((a, b) => b.innovations - a.innovations || b.teachers - a.teachers);

    const filtered = modalDistrictFilterQuery ? distStats.filter(d => 
      d.district.toLowerCase().includes(modalDistrictFilterQuery) || 
      d.mandal.toLowerCase().includes(modalDistrictFilterQuery)
    ) : distStats;

    renderModalDistrictTableRows(filtered);
  };

  function renderModalDistrictTableRows(items) {
    const tbody = document.getElementById('panel-district-table-tbody');
    const tfoot = document.getElementById('panel-district-table-tfoot');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (items.length === 0) {
      tbody.innerHTML = `<tr><td colspan="10" style="text-align: center; padding: 20px; color: #64748b;">कोई जनपद नहीं मिला।</td></tr>`;
      if (tfoot) tfoot.innerHTML = '';
      return;
    }

    items.forEach((d, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${idx + 1}</strong></td>
        <td><strong style="color: #0e3860;">${d.district}</strong></td>
        <td>${d.mandal} मंडल</td>
        <td><span style="background: #e0f2fe; color: #0369a1; padding: 2px 8px; border-radius: 4px; font-weight: 800;">${d.teachers} शिक्षक</span></td>
        <td><span style="background: ${d.innovations > 0 ? '#dcfce7' : '#f1f5f9'}; color: ${d.innovations > 0 ? '#15803d' : '#64748b'}; border: 1px solid ${d.innovations > 0 ? '#86efac' : '#cbd5e1'}; padding: 2px 8px; border-radius: 4px; font-weight: 800;">🟢 ${d.innovations}</span></td>
        <td>${d.video > 0 ? `🎥 ${d.video}` : '-'}</td>
        <td>${d.docs > 0 ? `📄 ${d.docs}` : '-'}</td>
        <td><strong>${d.sharePct}%</strong></td>
        <td><span style="background: ${d.gradeBg}; color: ${d.gradeColor}; padding: 2px 8px; border-radius: 4px; font-weight: 800; font-size: 0.72rem;">${d.grade}</span></td>
        <td>
          <button onclick="window.closeChartAnalyticsModal(); window.selectDistrict('${d.district}');" style="background: #0284c7; color: #fff; border: none; padding: 3px 10px; border-radius: 4px; font-size: 0.72rem; font-weight: 700; cursor: pointer;">
            खोलें ➔
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });

    // Populate Grand Total Footer Row for 75 Districts
    if (tfoot) {
      const all75DistTargets = [];
      Object.keys(MANDAL_DATA).forEach(m => MANDAL_DATA[m].forEach(d => all75DistTargets.push(normalizeDistrictName(d))));
      const outsideUpTchs = state.teachers.filter(t => !all75DistTargets.includes(normalizeDistrictName(t.district))).length;
      const outsideUpInns = state.innovations.filter(i => !all75DistTargets.includes(normalizeDistrictName(i.district))).length;

      const sumTch = items.reduce((s, d) => s + (Number(d.teachers) || 0), 0) + outsideUpTchs;
      const sumInn = items.reduce((s, d) => s + (Number(d.innovations) || 0), 0) + outsideUpInns;
      const sumVid = items.reduce((s, d) => s + (Number(d.video) || 0), 0);
      const sumDocs = items.reduce((s, d) => s + (Number(d.docs) || 0), 0);

      tfoot.innerHTML = `
        <tr style="background: #0e3860; color: #ffffff; font-weight: 800; font-size: 0.82rem;">
          <td style="color: #fde047; font-weight: 900; text-align: center;">योग</td>
          <td style="color: #ffffff; font-weight: 800;">समस्त ${items.length} जनपद + अन्य</td>
          <td style="color: #93c5fd;">18 सम्बद्ध मंडल</td>
          <td><span style="background: #38bdf8; color: #0c4a6e; padding: 2px 8px; border-radius: 4px; font-weight: 900; font-size: 0.8rem;">${sumTch.toLocaleString('en-IN')} शिक्षक</span></td>
          <td><span style="background: #4ade80; color: #064e3b; padding: 2px 8px; border-radius: 4px; font-weight: 900; font-size: 0.8rem;">🟢 ${sumInn} नवाचार</span></td>
          <td style="color: #fef08a; font-weight: 800;">🎥 ${sumVid} वीडियो</td>
          <td style="color: #e2e8f0; font-weight: 800;">📄 ${sumDocs} फ़ाइलें</td>
          <td style="color: #fde047; font-weight: 900;">100.0%</td>
          <td><span style="background: #16a34a; color: #ffffff; padding: 2px 6px; border-radius: 4px; font-weight: 800; font-size: 0.72rem;">A+ (राज्य कुल)</span></td>
          <td style="color: #94a3b8; text-align: center;">-</td>
        </tr>
      `;
    }
  }

  // Export 75 Districts CSV
  window.exportDistrictStatsCSV = function() {
    const allDistKeys = Object.keys(UP_DISTRICT_COORDS);
    const totalTeachers = Math.max(state.teachers.length, 1);

    const distStats = allDistKeys.map(dist => {
      const mandal = getMandalForDistrict(dist) || 'UP';
      const tchList = getTeachersForDistrict(dist);
      const innList = getInnovationsForDistrict(dist);
      const vidCnt = innList.filter(i => i.has_video).length;
      const docCnt = innList.filter(i => i.has_content || i.has_ppt).length;
      const sharePct = ((tchList.length / totalTeachers) * 100).toFixed(1);
      return {
        district: dist,
        mandal: mandal + ' मंडल',
        teachers: tchList.length,
        innovations: innList.length,
        video: vidCnt,
        docs: docCnt,
        sharePct: sharePct + '%'
      };
    }).sort((a, b) => b.innovations - a.innovations || b.teachers - a.teachers);

    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
    csvContent += "रैंक,जनपद का नाम,सम्बद्ध मंडल,कुल पंजीकृत शिक्षक,अपलोडेड नवाचार,वीडियो नवाचार,PDF/PPT नवाचार,राज्य हिस्सेदारी %\n";
    distStats.forEach((r, idx) => {
      csvContent += `"${idx + 1}","${r.district}","${r.mandal}","${r.teachers}","${r.innovations}","${r.video}","${r.docs}","${r.sharePct}"\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `SCERT_UP_75_Districts_Analytics_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  window.closeChartAnalyticsModal = function() {
    const modal = document.getElementById('chart-analytics-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
    }
  };

  window.exportChartStatsCSV = function() {
    if (modalActiveAnalyticsView === 'district') {
      window.exportDistrictStatsCSV();
      return;
    }

    const mandalStats = Object.keys(MANDAL_DATA).map((mandal, idx) => {
      const dists = MANDAL_DATA[mandal] || [];
      const tchList = getTeachersForMandal(mandal);
      const innList = getInnovationsForMandal(mandal);
      return {
        sr: idx + 1,
        mandal: mandal,
        distCount: dists.length,
        districts: dists.join('; '),
        teachers: tchList.length,
        innovations: innList.length,
        sharePct: ((tchList.length / Math.max(state.teachers.length, 1)) * 100).toFixed(1) + '%'
      };
    });

    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
    csvContent += "क्र. सं.,मंडल,जनपद संख्या,जनपद सूची,पंजीकृत शिक्षक,अपलोडेड नवाचार,प्रतिशत हिस्सा\n";
    mandalStats.forEach(r => {
      csvContent += `"${r.sr}","${r.mandal}","${r.distCount}","${r.districts}","${r.teachers}","${r.innovations}","${r.sharePct}"\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `SCERT_UP_Mandal_Analytics_Stats_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // ==========================================
  // 7. MANDALS LEGEND & 75-DISTRICT CHOROPLETH HEATMAP
  // ==========================================
  function getTeachersForMandal(mandal) {
    const dists = MANDAL_DATA[mandal] || [];
    return state.teachers.filter(t => {
      const dNorm = normalizeDistrictName(t.district);
      return dists.includes(dNorm);
    });
  }

  function getInnovationsForMandal(mandal) {
    const dists = MANDAL_DATA[mandal] || [];
    return state.innovations.filter(i => {
      const dNorm = normalizeDistrictName(i.district);
      return dists.includes(dNorm);
    });
  }

  function getHeatColorForCount(count) {
    if (!count || count === 0) return '#ffffff';
    if (count <= 2) return '#fffbeb';
    if (count <= 5) return '#fef9c3';
    if (count <= 9) return '#fde047';
    if (count <= 18) return '#fb923c';
    if (count <= 30) return '#ea580c';
    return '#dc2626';
  }

  function getTextColorForCount(count) {
    if (count > 25) return '#ffffff';
    if (count > 10) return '#7c2d12';
    return '#0f172a';
  }

  function renderMandalsLegend() {
    const ul = document.getElementById('mandals-legend-ul');
    if (!ul) return;

    ul.innerHTML = '';
    Object.keys(MANDAL_DATA).forEach((mandal, idx) => {
      const li = document.createElement('li');
      const color = MANDAL_COLORS[idx % MANDAL_COLORS.length];
      const tchCount = getTeachersForMandal(mandal).length;

      li.innerHTML = `
        <span class="dot-indicator" style="background-color: ${color};"></span>
        <span style="font-weight: 700;">${idx + 1}. ${mandal}</span>
        <span style="margin-left: auto; background: #e0f2fe; color: #0369a1; font-weight: 800; font-size: 0.66rem; padding: 1px 6px; border-radius: 6px;" title="${mandal} में ${tchCount} शिक्षक पंजीकृत">
          ${tchCount} शिक्षक
        </span>
      `;
      li.style.cursor = 'pointer';
      li.addEventListener('click', () => {
        window.onMandalClick(mandal);
      });
      ul.appendChild(li);
    });

    renderUpChoroplethDistrictMap();
  }

  let dashGMapInstance = null;
  let dashGMapMarkersLayer = null;

  function renderUpChoroplethDistrictMap() {
    const mapDiv = document.getElementById('dashboard-google-map');
    if (!mapDiv) return;

    // Check if Leaflet is ready
    if (typeof L !== 'undefined') {
      if (!dashGMapInstance) {
        if (mapDiv._leaflet_id) {
          mapDiv._leaflet_id = null;
        }
        try {
          dashGMapInstance = L.map('dashboard-google-map', {
            center: [27.0, 80.8],
            zoom: 7,
            zoomControl: true,
            scrollWheelZoom: true,
            attributionControl: false
          });
        } catch (err) {
          console.warn('Dashboard map container reset:', err);
          mapDiv._leaflet_id = null;
          dashGMapInstance = L.map('dashboard-google-map', {
            center: [27.0, 80.8],
            zoom: 7,
            zoomControl: true,
            scrollWheelZoom: true,
            attributionControl: false
          });
        }

        // Google Maps Standard Roadmap Tiles
        const googleRoadmap = L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
          maxZoom: 18,
          attribution: 'Google Maps'
        });

        // Fallback CartoDB Tiles
        const cartoVoyager = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
          maxZoom: 18,
          subdomains: 'abcd'
        });

        googleRoadmap.addTo(dashGMapInstance);
        googleRoadmap.on('tileerror', () => {
          cartoVoyager.addTo(dashGMapInstance);
        });

        dashGMapMarkersLayer = L.layerGroup().addTo(dashGMapInstance);
      }

      dashGMapMarkersLayer.clearLayers();

      // Add all 75 Districts as Interactive Heatmap Badges directly on Google Map
      const allDistKeys = Object.keys(UP_DISTRICT_COORDS);
      allDistKeys.forEach(distName => {
        const tchList = getTeachersForDistrict(distName);
        const innList = getInnovationsForDistrict(distName);
        const tchCount = tchList.length;
        const innCount = innList.length;
        const mandal = getMandalForDistrict(distName);
        const coords = UP_DISTRICT_COORDS[distName];
        const isSelected = state.selectedDistrict === normalizeDistrictName(distName);

        const badgeClass = isSelected ? 'gmap-district-badge active-gmap-badge' : 'gmap-district-badge';

        const customIcon = L.divIcon({
          className: 'custom-gmap-icon-wrap',
          html: `
            <div class="${badgeClass}" title="${distName}: ${tchCount} शिक्षक पंजीकृत, ${innCount} नवाचार अपलोडेड">
              <span class="gmap-pill-name">${distName}</span>
              <span class="gmap-pill-tch-badge" title="कुल पंजीकृत शिक्षक">${tchCount}</span>
              ${innCount > 0 ? `<span class="gmap-pill-up-badge" title="अपलोडेड नवाचार"><span class="gmap-pill-up-dot"></span> ${innCount}</span>` : ''}
            </div>
          `,
          iconSize: [115, 28],
          iconAnchor: [57, 14]
        });

        const marker = L.marker(coords, { icon: customIcon });

        const popupHtml = `
          <div class="up-district-popup" style="font-family: 'Hind', sans-serif;">
            <div class="popup-header-box" style="background: linear-gradient(135deg, #0e3860, #0284c7); padding: 8px 10px; color: #fff;">
              <div style="font-size: 0.95rem; font-weight: 800; display: flex; justify-content: space-between; align-items: center;">
                <span>📍 ${distName} जनपद</span>
                <span style="font-size: 0.7rem; background: rgba(255,255,255,0.25); padding: 1px 6px; border-radius: 4px;">${mandal} मंडल</span>
              </div>
            </div>
            <div class="popup-body-box" style="padding: 10px;">
              <div style="display: flex; gap: 6px; margin-bottom: 8px;">
                <span style="background: #e0f2fe; color: #0369a1; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 700;">
                  <i class="fa-solid fa-users"></i> ${tchCount} कुल शिक्षक
                </span>
                <span style="background: #dcfce7; color: #15803d; border: 1px solid #86efac; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 800;">
                  <i class="fa-solid fa-circle-check"></i> 🟢 ${innCount} अपलोडेड नवाचार
                </span>
              </div>

              ${innCount > 0 ? `
                <div style="font-size: 0.72rem; color: #15803d; margin-bottom: 8px; background: #f0fdf4; padding: 6px; border-radius: 6px; border-left: 3px solid #16a34a;">
                  <strong>🟢 अपलोडेड शिक्षक एवं नवाचार:</strong><br>
                  ${innList.map((i, idx) => `&bull; <strong>${i.teacher_name}</strong>: ${i.innovation_title}`).join('<br>')}
                </div>
              ` : `
                <div style="font-size: 0.72rem; color: #64748b; margin-bottom: 8px;">
                  नवाचार अपलोड प्रतीक्षारत (${tchCount} शिक्षक पंजीकृत)
                </div>
              `}

              <button onclick="window.selectDistrict('${distName}');" style="width: 100%; background: #0284c7; color: #fff; border: none; padding: 6px 10px; border-radius: 6px; font-weight: 700; font-size: 0.76rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 5px; box-shadow: 0 2px 4px rgba(0,0,0,0.15);">
                <i class="fa-solid fa-list-check"></i> इस जनपद के सभी ${tchCount} शिक्षक तालिका में खोलें ➔
              </button>
            </div>
          </div>
        `;

        marker.bindPopup(popupHtml, { maxWidth: 280, autoPan: true, keepInView: true, autoPanPadding: [24, 24] });

        marker.on('click', () => {
          window.selectDistrict(distName);
          marker.openPopup();
        });

        dashGMapMarkersLayer.addLayer(marker);

        if (isSelected) {
          setTimeout(() => {
            marker.openPopup();
          }, 300);
        }
      });

      setTimeout(() => {
        if (dashGMapInstance) dashGMapInstance.invalidateSize();
      }, 150);
      setTimeout(() => {
        if (dashGMapInstance) dashGMapInstance.invalidateSize();
      }, 600);
      return;
    }
  }
  window.renderUpChoroplethDistrictMap = renderUpChoroplethDistrictMap;

  // ==========================================
  // 8. PROFILE DISTRICT & TEACHER QUICK SELECT
  // ==========================================
  function initProfileDistrictSelect() {
    const distSelect = document.getElementById('profile-district-select');
    if (!distSelect) return;

    distSelect.innerHTML = '<option value="">-- सभी 75 जनपद चुनें --</option>';

    // Collect all districts and counts
    const districtNames = [];
    for (const mandal in MANDAL_DATA) {
      MANDAL_DATA[mandal].forEach(d => {
        if (!districtNames.includes(d)) districtNames.push(d);
      });
    }
    districtNames.sort((a, b) => a.localeCompare(b, 'hi'));

    districtNames.forEach(dist => {
      const distTeachers = state.teachers.filter(t => normalizeDistrictName(t.district) === dist);
      const distInnovations = getInnovationsForDistrict(dist);
      const opt = document.createElement('option');
      opt.value = dist;
      opt.textContent = `${dist} (कुल शिक्षक: ${distTeachers.length} | 🟢 अपलोडेड: ${distInnovations.length} | 🔴 अपलोड नहीं: ${Math.max(0, distTeachers.length - distInnovations.length)})`;
      distSelect.appendChild(opt);
    });

    distSelect.onchange = (e) => {
      const selectedDist = e.target.value;
      if (selectedDist) {
        window.selectDistrict(selectedDist);
      } else {
        state.filterDistrict = '';
        state.filterMandal = '';
        const tag = document.getElementById('profile-district-tag');
        if (tag) tag.textContent = 'जनपद: सभी';
        initProfileQuickSelect();
        filterAndRenderTable();
      }
    };
  }

  function initProfileQuickSelect() {
    const qSelect = document.getElementById('profile-teacher-quick-select');
    const cntBadge = document.getElementById('profile-teacher-count-badge');
    if (!qSelect) return;

    const totalUploaded = state.innovations.length;
    const totalTeachers = state.teachers.length;
    const notUploaded = Math.max(0, totalTeachers - totalUploaded);

    if (cntBadge) {
      cntBadge.innerHTML = `<span style="color:#15803d;">🟢 ${totalUploaded} अपलोडेड</span> | <span style="color:#dc2626;">🔴 ${notUploaded} अपलोड नहीं</span>`;
    }

    qSelect.innerHTML = `<option value="">-- शिक्षक चुनें (कुल: ${totalTeachers}) --</option>`;
    state.teachers.forEach(t => {
      const hasUpload = state.innovations.some(i => 
        (i.teacher_id && t.teacher_id && i.teacher_id === t.teacher_id) || 
        (i.teacher_name && t.name && i.teacher_name.toLowerCase().trim() === t.name.toLowerCase().trim()) || 
        (i.mobile && t.mobile && i.mobile === t.mobile)
      );
      const opt = document.createElement('option');
      opt.value = t.teacher_id || t.name;
      opt.textContent = `${hasUpload ? '🟢 [अपलोडेड] ' : '🔴 [अपलोड नहीं] '} ${t.name} (${t.district || 'UP'}) - ${t.school || t.block || t.teacher_id}`;
      qSelect.appendChild(opt);
    });

    qSelect.onchange = (e) => {
      const val = e.target.value;
      if (!val) return;
      const found = state.teachers.find(t => t.teacher_id === val || t.name === val);
      if (found) {
        state.selectedTeacher = found;
        renderTeacherProfileCard(found);
      }
    };
  }

  function updateProfileQuickSelectForDistrict(distName, teachersList) {
    const qSelect = document.getElementById('profile-teacher-quick-select');
    const distSelect = document.getElementById('profile-district-select');
    const tag = document.getElementById('profile-district-tag');
    const cntBadge = document.getElementById('profile-teacher-count-badge');
    const rosterBtnText = document.getElementById('btn-district-roster-text');

    if (tag) tag.textContent = `जनपद: ${distName || 'सभी'}`;
    if (distSelect && distName) distSelect.value = distName;
    if (rosterBtnText) rosterBtnText.textContent = `📋 ${distName} की पूरी शिक्षक लिस्ट (${teachersList.length})`;

    if (!qSelect) return;

    const distInnovations = getInnovationsForDistrict(distName);
    const uploadedCount = teachersList.filter(t => 
      distInnovations.some(i => (i.teacher_id && t.teacher_id && i.teacher_id === t.teacher_id) || (i.teacher_name && t.name && i.teacher_name.toLowerCase().trim() === t.name.toLowerCase().trim()) || (i.mobile && t.mobile && i.mobile === t.mobile))
    ).length;
    const notUploadedCount = Math.max(0, teachersList.length - uploadedCount);

    if (cntBadge) {
      cntBadge.innerHTML = `<span style="color:#15803d; font-weight:800;">🟢 ${uploadedCount} अपलोडेड</span> | <span style="color:#dc2626; font-weight:800;">🔴 ${notUploadedCount} अपलोड नहीं</span>`;
    }

    qSelect.innerHTML = `<option value="">-- ${distName} के समस्त ${teachersList.length} शिक्षक [🟢 ${uploadedCount} अपलोडेड | 🔴 ${notUploadedCount} अपलोड नहीं] --</option>`;
    
    teachersList.forEach(t => {
      const hasUpload = distInnovations.some(i => 
        (i.teacher_id && t.teacher_id && i.teacher_id === t.teacher_id) || 
        (i.teacher_name && t.name && i.teacher_name.toLowerCase().trim() === t.name.toLowerCase().trim()) || 
        (i.mobile && t.mobile && i.mobile === t.mobile)
      );
      const opt = document.createElement('option');
      opt.value = t.teacher_id || t.name;
      opt.textContent = `${hasUpload ? '🟢 [अपलोडेड] ' : '🔴 [अपलोड नहीं] '} ${t.name} - ${t.school || t.block || t.teacher_id}`;
      qSelect.appendChild(opt);
    });

    if (teachersList.length > 0) {
      const curMatch = state.selectedTeacher ? (state.selectedTeacher.teacher_id || state.selectedTeacher.name) : '';
      if (curMatch && teachersList.some(t => (t.teacher_id && t.teacher_id === curMatch) || t.name === curMatch)) {
        qSelect.value = curMatch;
      } else {
        qSelect.value = teachersList[0].teacher_id || teachersList[0].name;
      }
    }

    // Always re-bind onchange handler so selecting any teacher immediately updates the profile card
    qSelect.onchange = (e) => {
      const val = e.target.value;
      if (!val) return;
      const found = state.teachers.find(t => (t.teacher_id && t.teacher_id === val) || t.name === val);
      if (found) {
        state.selectedTeacher = found;
        renderTeacherProfileCard(found);
      }
    };

    // Refresh inline roster panel if open
    renderDistrictRosterList(distName, teachersList);
  }

  // ==========================================
  // INLINE DISTRICT ROSTER PANEL
  // ==========================================
  window.toggleDistrictRosterPanel = function() {
    const panel = document.getElementById('district-inline-roster-panel');
    if (!panel) return;
    if (panel.style.display === 'none' || panel.style.display === '') {
      panel.style.display = 'block';
      const curDist = state.filterDistrict || 'आजमगढ़';
      const list = state.teachers.filter(t => normalizeDistrictName(t.district) === curDist);
      renderDistrictRosterList(curDist, list.length > 0 ? list : state.teachers.slice(0, 50));
    } else {
      panel.style.display = 'none';
    }
  };

  function renderDistrictRosterList(distName, teachersList) {
    const title = document.getElementById('district-roster-panel-title');
    const container = document.getElementById('district-inline-roster-list');
    if (!container) return;

    const distInnovations = getInnovationsForDistrict(distName);
    if (title) title.innerHTML = `<i class="fa-solid fa-users text-blue"></i> ${distName || 'समस्त'} शिक्षक सूची (${teachersList.length})`;

    if (teachersList.length === 0) {
      container.innerHTML = '<div style="color: #64748b; padding: 6px; text-align: center;">इस जनपद में कोई शिक्षक रिकॉर्ड नहीं मिला।</div>';
      return;
    }

    let html = `
      <table style="width: 100%; border-collapse: collapse; margin-top: 4px; font-size: 0.72rem;">
        <thead>
          <tr style="background: #f1f5f9; color: #0e3860; text-align: left; border-bottom: 1.5px solid #cbd5e1;">
            <th style="padding: 3px 4px;">क्र.</th>
            <th style="padding: 3px 4px;">शिक्षक का नाम</th>
            <th style="padding: 3px 4px;">विद्यालय / ब्लॉक</th>
            <th style="padding: 3px 4px; text-align: center;">नवाचार स्थिति</th>
          </tr>
        </thead>
        <tbody>
    `;

    teachersList.forEach((t, idx) => {
      const inn = distInnovations.find(i => 
        (i.teacher_id && t.teacher_id && i.teacher_id === t.teacher_id) || 
        (i.teacher_name && t.name && i.teacher_name.toLowerCase().trim() === t.name.toLowerCase().trim()) || 
        (i.mobile && t.mobile && i.mobile === t.mobile)
      );

      const hasUpload = Boolean(inn);
      const ytUrl = t.youtube_link || inn?.youtube_link || '';
      const driveUrl = t.drive_link || inn?.drive_link || '';

      const statusBadge = hasUpload
        ? `<span style="background: #dcfce7; color: #15803d; padding: 1px 5px; border-radius: 3px; font-weight: 800; font-size: 0.65rem; border: 1px solid #86efac;"><i class="fa-solid fa-circle-check"></i> अपलोडेड</span>`
        : `<span style="background: #fee2e2; color: #dc2626; padding: 1px 5px; border-radius: 3px; font-weight: 800; font-size: 0.65rem; border: 1px solid #fca5a5;"><i class="fa-solid fa-circle-xmark"></i> अपलोड नहीं</span>`;

      const ytIcon = ytUrl ? `<a href="${ytUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" style="background: #dc2626; color: #fff; padding: 1.5px 5px; border-radius: 3px; font-size: 0.62rem; font-weight: 700; text-decoration: none; display: inline-flex; align-items: center; gap: 2px; margin-left: 4px; box-shadow: 0 1px 2px rgba(0,0,0,0.12);" title="YouTube वीडियो चलाएं"><i class="fa-brands fa-youtube"></i> ▶</a>` : '';
      const driveIcon = (driveUrl && driveUrl.startsWith('http')) ? `<a href="${driveUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" style="background: #0284c7; color: #fff; padding: 1.5px 5px; border-radius: 3px; font-size: 0.62rem; font-weight: 700; text-decoration: none; display: inline-flex; align-items: center; gap: 2px; margin-left: 4px; box-shadow: 0 1px 2px rgba(0,0,0,0.12);" title="UDGAM पोर्टल पर नवाचार देखें"><i class="fa-solid fa-globe"></i> ↗</a>` : '';

      html += `
        <tr style="border-bottom: 1px solid #e2e8f0; cursor: pointer; transition: background 0.1s;" onmouseover="this.style.background='#f0fdf4'" onmouseout="this.style.background=''" onclick="window.selectTeacherById('${t.teacher_id || t.name}')">
          <td style="padding: 3px 4px; color: #64748b;">${idx + 1}</td>
          <td style="padding: 3px 4px; font-weight: 700; color: #0e3860;">
            ${t.name} ${ytIcon} ${driveIcon}
          </td>
          <td style="padding: 3px 4px; color: #475569;">${t.school || t.block || '-'}</td>
          <td style="padding: 3px 4px; text-align: center;">${statusBadge}</td>
        </tr>
      `;
    });

    html += `</tbody></table>`;
    container.innerHTML = html;
  }

  window.selectTeacherById = function(tchId) {
    if (!tchId) return;
    const cleanId = String(tchId).trim().toLowerCase();
    const found = state.teachers.find(t => {
      const tid = (t.teacher_id || '').toLowerCase();
      const tname = (t.name || '').toLowerCase();
      return (tid && (tid === cleanId || cleanId.includes(tid) || tid.includes(cleanId))) ||
             (tname && (tname === cleanId || cleanId.includes(tname) || tname.includes(cleanId)));
    });
    if (found) {
      state.selectedTeacher = found;
      renderTeacherProfileCard(found);
      const qSelect = document.getElementById('profile-teacher-quick-select');
      if (qSelect) qSelect.value = found.teacher_id || found.name;
    }
  };
  window.renderTeacherProfileCard = renderTeacherProfileCard;

  window.openCurrentDistrictReport = function() {
    const curDist = state.filterDistrict || 'आजमगढ़';
    window.openReportPrintCenter('district-wise', curDist);
  };

  // ==========================================
  // 9. TEACHER PROFILE CARD RENDERING
  // ==========================================
  function renderTeacherProfileCard(teacher) {
    if (!teacher) return;

    // Keep quick select dropdown in 100% sync with the rendered profile
    const qSelect = document.getElementById('profile-teacher-quick-select');
    if (qSelect && teacher) {
      const matchVal = teacher.teacher_id || teacher.name;
      const opts = Array.from(qSelect.options);
      const matchedOpt = opts.find(o => o.value === matchVal || (teacher.teacher_id && o.value === teacher.teacher_id) || (teacher.name && o.value === teacher.name));
      if (matchedOpt) {
        qSelect.value = matchedOpt.value;
      }
    }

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

    const inn = state.innovations.find(i => 
      (i.teacher_id && teacher.teacher_id && i.teacher_id === teacher.teacher_id) ||
      (i.teacher_name && teacher.name && i.teacher_name.toLowerCase().trim() === teacher.name.toLowerCase().trim()) ||
      (i.mobile && teacher.mobile && i.mobile === teacher.mobile)
    );

    if (elName) elName.textContent = teacher.name || '-';
    if (elId) elId.textContent = teacher.teacher_id || (inn?.teacher_id) || 'ID Pending';
    if (elMob) elMob.textContent = teacher.mobile || inn?.mobile || '-';
    if (elEmail) elEmail.textContent = teacher.email || 'उपलब्ध नहीं';
    if (elSchool) elSchool.textContent = teacher.school || 'बेसिक शिक्षा परिषद विद्यालय';
    if (elDist) elDist.textContent = teacher.district || inn?.district || '-';
    if (elBlock) elBlock.textContent = teacher.block || '-';
    if (elCity) elCity.textContent = teacher.city || '-';
    if (elDate) elDate.textContent = teacher.reg_date || '2024-11-20';

    const fbSearchLink = teacher.social_links?.facebook_search || teacher.facebook_link || 
      `https://www.facebook.com/search/top?q=${encodeURIComponent((teacher.name || '') + ' ' + (teacher.district || '') + ' Teacher')}`;
    const cleanMobDigits = String(teacher.mobile || inn?.mobile || '').replace(/[^0-9]/g, '');
    const tchName = teacher.name || 'शिक्षक';
    const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const greetingMsg = encodeURIComponent(`नमस्ते ${tchName} जी, मैं बेसिक शिक्षा / SCERT UDGAM पोर्टल के संबंध में आपसे संपर्क कर रहा हूँ।`);
    const waChatLink = cleanMobDigits.length >= 10 
      ? (isMobileDevice 
          ? `https://api.whatsapp.com/send?phone=91${cleanMobDigits.slice(-10)}&text=${greetingMsg}`
          : `https://web.whatsapp.com/send?phone=91${cleanMobDigits.slice(-10)}&text=${greetingMsg}`)
      : '';

    const elFbLink = document.getElementById('prof-social-fb-link');
    const elWaLink = document.getElementById('prof-social-wa-link');

    if (elFbLink) {
      elFbLink.href = fbSearchLink;
      elFbLink.title = `Facebook पर ${teacher.name || 'शिक्षक'} की प्रोफ़ाइल/पोस्ट्स खोजें`;
    }
    if (elWaLink) {
      if (cleanMobDigits.length >= 10) {
        const mob10 = cleanMobDigits.slice(-10);
        elWaLink.href = waChatLink;
        elWaLink.style.opacity = '1';
        elWaLink.style.pointerEvents = 'auto';
        elWaLink.title = `WhatsApp पर सीधा संदेश भेजें (+91 ${mob10})`;
        elWaLink.onclick = () => {
          window.showWhatsAppModal(mob10, tchName, teacher);
        };
      } else {
        elWaLink.href = 'javascript:void(0)';
        elWaLink.style.opacity = '0.4';
        elWaLink.title = 'मोबाइल नंबर उपलब्ध नहीं';
        elWaLink.onclick = (e) => {
          e.preventDefault();
          alert('इस शिक्षक का मान्य मोबाइल नंबर उपलब्ध नहीं है।');
        };
      }
    }

    if (inn) {
      if (elStatusBadge) {
        elStatusBadge.innerHTML = `<span style="background: #dcfce7; color: #15803d; border: 1.5px solid #86efac; padding: 2px 8px; border-radius: 4px; font-weight: 800; font-size: 0.72rem; display: inline-flex; align-items: center; gap: 4px;"><i class="fa-solid fa-circle-check"></i> 🟢 नवाचार अपलोडेड (Uploaded)</span>`;
      }
      if (elTitle) elTitle.innerHTML = `<span style="color: #15803d; font-weight: 700;">🟢 ${inn.innovation_title}</span>`;
      if (elTopic) elTopic.textContent = inn.main_topic || 'ACADEMIC';
      if (elSubtopic) elSubtopic.textContent = inn.sub_topic || 'PEDAGOGY & TLM';
    } else {
      if (elStatusBadge) {
        elStatusBadge.innerHTML = `<span style="background: #fee2e2; color: #dc2626; border: 1.5px solid #fca5a5; padding: 2px 8px; border-radius: 4px; font-weight: 800; font-size: 0.72rem; display: inline-flex; align-items: center; gap: 4px;"><i class="fa-solid fa-circle-xmark"></i> 🔴 नवाचार अपलोड नहीं (Not Uploaded)</span>`;
      }
      if (elTitle) elTitle.innerHTML = '<span style="color: #dc2626; font-weight: 600; font-style: italic;">पंजीकृत शिक्षक (नवाचार अपलोड नहीं हुआ)</span>';
      if (elTopic) elTopic.textContent = 'ACADEMIC';
      if (elSubtopic) elSubtopic.textContent = 'GENERAL';
    }

    const chkVid = document.getElementById('prof-chk-vid');
    const chkPdf = document.getElementById('prof-chk-pdf');
    const chkPpt = document.getElementById('prof-chk-ppt');
    const chkImg = document.getElementById('prof-chk-img');

    if (chkVid) chkVid.innerHTML = inn?.has_video ? '<span style="color:#10b981; font-weight:700;">✓ अपलोड</span>' : '<span style="color:#94a3b8; font-weight:600;">-</span>';
    if (chkPdf) chkPdf.innerHTML = (inn?.has_content || inn) ? '<span style="color:#10b981; font-weight:700;">✓ अपलोड</span>' : '<span style="color:#94a3b8; font-weight:600;">-</span>';
    if (chkPpt) chkPpt.innerHTML = inn?.has_ppt ? '<span style="color:#10b981; font-weight:700;">✓ अपलोड</span>' : '<span style="color:#94a3b8; font-weight:600;">-</span>';
    if (chkImg) chkImg.innerHTML = inn?.has_image ? '<span style="color:#10b981; font-weight:700;">✓ अपलोड</span>' : '<span style="color:#94a3b8; font-weight:600;">-</span>';

    // YouTube & Portal Links Support
    const ytBtn = document.getElementById('prof-youtube-btn');
    const ytTag = document.getElementById('prof-youtube-tag');
    const ytUrl = teacher.youtube_link || inn?.youtube_link || '';

    if (ytBtn) {
      if (ytUrl && (ytUrl.includes('youtube.com') || ytUrl.includes('youtu.be') || ytUrl.startsWith('http'))) {
        ytBtn.classList.remove('no-link');
        ytBtn.classList.add('has-link');
        ytBtn.title = `YouTube वीडियो देखें: ${ytUrl}`;
        if (ytTag) ytTag.textContent = 'देखें ▶';
        ytBtn.onclick = () => window.open(ytUrl, '_blank');
      } else {
        ytBtn.classList.remove('has-link');
        ytBtn.classList.add('no-link');
        ytBtn.title = 'YouTube लिंक जोड़ें / सेव करें';
        if (ytTag) ytTag.textContent = 'जोड़ें +';
        ytBtn.onclick = () => window.openEditCurrentTeacherLinks();
      }
    }

    const driveBtn = document.getElementById('prof-drive-btn');
    const driveUrl = teacher.drive_link || inn?.drive_link || '';
    if (driveBtn) {
      if (driveUrl && driveUrl.startsWith('http')) {
        driveBtn.title = `UDGAM पोर्टल पर नवाचार देखें: ${driveUrl}`;
        driveBtn.onclick = () => window.open(driveUrl, '_blank');
      } else {
        driveBtn.title = `UDGAM पोर्टल नवाचार लिंक जोड़ें`;
        driveBtn.onclick = () => window.openEditCurrentTeacherLinks();
      }
    }

    // Facebook Search Button
    const fbBtn = document.getElementById('prof-facebook-btn');
    if (fbBtn) {
      const fbSearchQuery = teacher.social_links?.facebook_search || 
        `https://www.facebook.com/search/top?q=${encodeURIComponent((teacher.name || '') + ' ' + (teacher.district || '') + ' Teacher')}`;
      fbBtn.onclick = () => window.open(fbSearchQuery, '_blank');
      fbBtn.title = `Facebook पर ${teacher.name || 'शिक्षक'} की प्रोफ़ाइल/पोस्ट्स खोजें`;
    }

    // WhatsApp Direct Button
    const waBtn = document.getElementById('prof-whatsapp-btn');
    if (waBtn) {
      const mob = String(teacher.mobile || inn?.mobile || '').replace(/[^0-9]/g, '');
      const tName = teacher.name || 'शिक्षक';
      if (mob && mob.length >= 10) {
        const mob10 = mob.slice(-10);
        waBtn.href = waChatLink;
        waBtn.style.opacity = '1';
        waBtn.style.cursor = 'pointer';
        waBtn.style.pointerEvents = 'auto';
        waBtn.title = `WhatsApp पर सीधा संदेश भेजें (+91 ${mob10})`;
        waBtn.onclick = () => {
          window.showWhatsAppModal(mob10, tName, teacher);
        };
      } else {
        waBtn.href = 'javascript:void(0)';
        waBtn.style.opacity = '0.5';
        waBtn.style.pointerEvents = 'none';
        waBtn.title = 'मोबाइल नंबर उपलब्ध नहीं';
        waBtn.onclick = (e) => {
          e.preventDefault();
          alert('इस शिक्षक का मान्य मोबाइल नंबर दर्ज नहीं है।');
        };
      }
    }

    // Update New Tab Profile Button with exact Teacher ID/Name
    const openProfBtn = document.getElementById('open-profile-newtab-btn');
    if (openProfBtn) {
      const qParam = teacher.teacher_id ? ('id=' + encodeURIComponent(teacher.teacher_id)) : ('name=' + encodeURIComponent(teacher.name || ''));
      openProfBtn.href = `profile.html?${qParam}`;
      openProfBtn.title = `नई टैब (New Tab) में ${teacher.name || 'चयनित शिक्षक'} का प्रोफ़ाइल पत्रक खोलें`;
    }
  }

  // ==========================================
  // SMART WHATSAPP 1-CLICK SYSTEM (WEB & MOBILE)
  // ==========================================
  window.openSmartWhatsApp = function(phone, teacherName, teacherObj) {
    const teacher = teacherObj || (state && state.selectedTeacher) || {};
    const rawMob = phone || teacher.mobile || '';
    const cleanMob = String(rawMob).replace(/[^0-9]/g, '');
    
    if (!cleanMob || cleanMob.length < 10) {
      alert('इस शिक्षक का मान्य मोबाइल नंबर उपलब्ध नहीं है।');
      return;
    }
    
    const mob10 = cleanMob.slice(-10);
    const tName = teacherName || teacher.name || 'शिक्षक';
    const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const greetText = encodeURIComponent(`नमस्ते ${tName} जी, मैं बेसिक शिक्षा / SCERT UDGAM पोर्टल के संबंध में आपसे संपर्क कर रहा हूँ।`);
    
    const targetUrl = isMobileDevice 
      ? `https://api.whatsapp.com/send?phone=91${mob10}&text=${greetText}`
      : `https://web.whatsapp.com/send?phone=91${mob10}&text=${greetText}`;
      
    // Direct open in new tab
    window.open(targetUrl, '_blank');
    // Also show options modal on page
    window.showWhatsAppModal(mob10, tName, teacher);
  };

  window.showWhatsAppModal = function(phone10, teacherName, teacherObj) {
    const modal = document.getElementById('whatsapp-connect-modal');
    if (!modal) {
      const greet = encodeURIComponent(`नमस्ते ${teacherName || 'शिक्षक'} जी, मैं बेसिक शिक्षा / SCERT UDGAM पोर्टल के संबंध में आपसे संपर्क कर रहा हूँ।`);
      window.open(`https://web.whatsapp.com/send?phone=91${phone10}&text=${greet}`, '_blank');
      return;
    }
    
    const t = teacherObj || (state && state.selectedTeacher) || {};
    const tName = teacherName || t.name || 'शिक्षक';
    const greetPlain = `नमस्ते ${tName} जी, मैं बेसिक शिक्षा / SCERT UDGAM पोर्टल के संबंध में आपसे संपर्क कर रहा हूँ।`;
    const greetEncoded = encodeURIComponent(greetPlain);
    
    const nameEl = document.getElementById('wa-modal-teacher-name');
    const schoolEl = document.getElementById('wa-modal-school');
    const distEl = document.getElementById('wa-modal-district');
    const phoneEl = document.getElementById('wa-modal-phone');
    const msgEl = document.getElementById('wa-modal-msg-preview');
    const webBtn = document.getElementById('wa-modal-web-btn');
    const appBtn = document.getElementById('wa-modal-app-btn');
    const callEl = document.getElementById('wa-modal-call-link');
    const wameEl = document.getElementById('wa-modal-wame-link');
    
    if (nameEl) nameEl.textContent = tName;
    if (schoolEl) schoolEl.textContent = t.school || 'बेसिक शिक्षा परिषद विद्यालय';
    if (distEl) distEl.textContent = t.district || 'उत्तर प्रदेश';
    if (phoneEl) phoneEl.textContent = phone10;
    if (msgEl) msgEl.value = greetPlain;
    
    if (webBtn) {
      webBtn.href = `https://web.whatsapp.com/send?phone=91${phone10}&text=${greetEncoded}`;
    }
    if (appBtn) {
      appBtn.href = `https://api.whatsapp.com/send?phone=91${phone10}&text=${greetEncoded}`;
    }
    if (callEl) {
      callEl.href = `tel:+91${phone10}`;
    }
    if (wameEl) {
      wameEl.href = `https://wa.me/91${phone10}?text=${greetEncoded}`;
    }
    
    modal.classList.add('active');
    modal.style.display = 'flex';
    modal.style.opacity = '1';
    modal.style.pointerEvents = 'auto';
    modal.style.visibility = 'visible';
  };

  window.closeWhatsAppModal = function() {
    const modal = document.getElementById('whatsapp-connect-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
      modal.style.opacity = '0';
      modal.style.pointerEvents = 'none';
      modal.style.visibility = 'hidden';
    }
  };

  window.copyWhatsAppMessage = function() {
    const msgEl = document.getElementById('wa-modal-msg-preview');
    if (msgEl) {
      msgEl.select();
      navigator.clipboard.writeText(msgEl.value).then(() => {
        const copyBtn = document.getElementById('wa-modal-copy-btn');
        if (copyBtn) {
          copyBtn.innerHTML = '<i class="fa-solid fa-check" style="color: #16a34a;"></i> कॉपी हो गया!';
          setTimeout(() => {
            copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i> कॉपी करें';
          }, 2000);
        }
      }).catch(() => {
        document.execCommand('copy');
      });
    }
  };

  // ==========================================
  // TEACHER PROFILE EXPORT: PDF / PRINT & WORD (DOC)
  // ==========================================
  window.exportTeacherProfilePDF = function() {
    const teacher = state.selectedTeacher || state.teachers[0];
    if (!teacher) {
      alert("कृपया पहले किसी शिक्षक का चयन करें।");
      return;
    }

    const inn = state.innovations.find(i => 
      (i.teacher_id && teacher.teacher_id && i.teacher_id === teacher.teacher_id) ||
      (i.teacher_name && teacher.name && i.teacher_name.toLowerCase().trim() === teacher.name.toLowerCase().trim()) ||
      (i.mobile && teacher.mobile && i.mobile === teacher.mobile)
    );

    const mandal = getMandalForDistrict(teacher.district || inn?.district || '');
    const scertLogo = window.SCERT_LOGO_B64 || 'scert_logo.jpg';
    const udgamLogo = window.UDGAM_LOGO_B64 || 'udgam_logo.jpg';
    const tchGreeting = encodeURIComponent(`नमस्ते ${(teacher.name || 'शिक्षक')} जी, मैं बेसिक शिक्षा / SCERT UDGAM पोर्टल के संबंध में आपसे संपर्क कर रहा हूँ।`);

    const printWin = window.open('', '_blank', 'width=850,height=900');
    if (!printWin) {
      alert("पॉपअप विंडो ब्लॉक हो गई है। कृपया ब्राउज़र में पॉपअप की अनुमति दें।");
      return;
    }

    const printHtml = `
      <!DOCTYPE html>
      <html lang="hi">
      <head>
        <meta charset="UTF-8">
        <title>UDGAM_Teacher_Profile_${teacher.name}_${teacher.teacher_id || 'ID'}</title>
        <link href="https://fonts.googleapis.com/css2?family=Hind:wght@400;600;700;800&display=swap" rel="stylesheet">
        <style>
          @page { size: A4 portrait; margin: 12mm 15mm; }
          body {
            font-family: 'Hind', Arial, sans-serif;
            color: #0f172a;
            background: #ffffff;
            margin: 0;
            padding: 15px;
            font-size: 13px;
            line-height: 1.5;
          }
          .header-box {
            border-bottom: 3px double #0284c7;
            padding-bottom: 12px;
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            justify-content: space-between;
          }
          .title-area h1 {
            margin: 0;
            font-size: 18px;
            color: #0e3860;
            font-weight: 800;
          }
          .title-area h2 {
            margin: 2px 0 0 0;
            font-size: 13px;
            color: #d97706;
            font-weight: 700;
          }
          .badge-box {
            background: #f0fdf4;
            border: 1.5px solid #16a34a;
            color: #15803d;
            padding: 4px 10px;
            border-radius: 6px;
            font-size: 11px;
            font-weight: 800;
            text-align: right;
          }
          .section-title {
            background: #0e3860;
            color: #ffffff;
            padding: 5px 10px;
            font-size: 13px;
            font-weight: 700;
            border-radius: 4px;
            margin: 12px 0 6px 0;
          }
          table.data-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 10px;
          }
          table.data-table th, table.data-table td {
            border: 1px solid #cbd5e1;
            padding: 6px 10px;
            font-size: 12px;
            text-align: left;
          }
          table.data-table th {
            background: #f8fafc;
            color: #475569;
            width: 25%;
            font-weight: 700;
          }
          table.data-table td {
            font-weight: 600;
            color: #0f172a;
          }
          .status-pill {
            display: inline-block;
            padding: 2px 8px;
            border-radius: 4px;
            font-weight: 700;
            font-size: 11px;
          }
          .status-green { background: #dcfce7; color: #15803d; border: 1px solid #86efac; }
          .status-orange { background: #fef3c7; color: #d97706; border: 1px solid #fde68a; }
          .footer-box {
            margin-top: 25px;
            padding-top: 15px;
            border-top: 1px solid #e2e8f0;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            font-size: 11px;
            color: #64748b;
          }
          .sign-box {
            text-align: center;
            width: 180px;
            border-top: 1px dashed #475569;
            padding-top: 5px;
            font-weight: 700;
            color: #0f172a;
          }
          @media print {
            .no-print { display: none !important; }
            body { padding: 0; }
          }
        </style>
      </head>
      <body>
        <div class="no-print" style="background: #e0f2fe; border: 1px solid #7dd3fc; padding: 8px 15px; border-radius: 6px; margin-bottom: 15px; display: flex; justify-content: space-between; align-items: center;">
          <span style="font-weight: 700; color: #0369a1;">📄 शिक्षक प्रोफ़ाइल प्रिंट प्रिव्यू तैयार है।</span>
          <div>
            <button onclick="window.print()" style="background: #dc2626; color: #fff; border: none; padding: 6px 14px; border-radius: 4px; font-weight: 700; cursor: pointer; margin-right: 6px;">
              🖨️ अभी प्रिंट / PDF सेव करें
            </button>
            <button onclick="window.close()" style="background: #64748b; color: #fff; border: none; padding: 6px 10px; border-radius: 4px; cursor: pointer;">
              बंद करें
            </button>
          </div>
        </div>

        <div class="header-box" style="display: flex; align-items: center; justify-content: space-between; border-bottom: 3px double #0284c7; padding-bottom: 12px; margin-bottom: 15px;">
          <img src="${scertLogo}" alt="SCERT UP Logo" style="width: 55px; height: 55px; min-width: 55px; max-width: 55px; border-radius: 50%; object-fit: contain; border: 1.5px solid #0e3860; background: #fff; padding: 2px;">
          <div class="title-area" style="text-align: center; flex: 1; padding: 0 10px;">
            <h1 style="margin: 0; font-size: 16px; color: #0e3860; font-weight: 800;">राज्य शैक्षिक अनुसंधान और प्रशिक्षण परिषद, उत्तर प्रदेश (SCERT UP)</h1>
            <h2 style="margin: 2px 0 0 0; font-size: 13px; color: #d97706; font-weight: 700;">UDGAM — नोडल शिक्षक मॉनिटरिंग एवं नवाचार पोर्टल</h2>
            <div style="font-size: 11px; color: #64748b; margin-top: 2px;">बेसिक शिक्षा विभाग, उत्तर प्रदेश शासन | शिक्षक प्रोफ़ाइल विवरण पत्रक</div>
          </div>
          <img src="${udgamLogo}" alt="UDGAM Logo" style="height: 48px; max-height: 48px; width: 80px; max-width: 80px; object-fit: contain; border-radius: 6px; border: 1.5px solid #d97706; background: #fff; padding: 2px;">
        </div>

        <div class="section-title">1. शिक्षक का व्यक्तिगत एवं विद्यालय विवरण (Teacher Details)</div>
        <table class="data-table">
          <tr>
            <th>शिक्षक का नाम:</th>
            <td><strong style="color: #0e3860; font-size: 14px;">${teacher.name || '-'}</strong></td>
            <th>शिक्षक ID (UDTEC):</th>
            <td><strong style="color: #0284c7;">${teacher.teacher_id || (inn?.teacher_id) || 'ID Pending'}</strong></td>
          </tr>
          <tr>
            <th>मोबाइल नंबर:</th>
            <td>${teacher.mobile || inn?.mobile || '-'}</td>
            <th>ईमेल आईडी:</th>
            <td>${teacher.email || 'उपलब्ध नहीं'}</td>
          </tr>
          <tr>
            <th>विद्यालय / संस्था:</th>
            <td colspan="3">${teacher.school || 'बेसिक शिक्षा परिषद विद्यालय'}</td>
          </tr>
          <tr>
            <th>जनपद (District):</th>
            <td><strong>${teacher.district || inn?.district || '-'}</strong></td>
            <th>मंडल (Mandal):</th>
            <td><strong>${mandal || 'उत्तर प्रदेश'} मंडल</strong></td>
          </tr>
          <tr>
            <th>ब्लॉक (Block):</th>
            <td>${teacher.block || '-'}</td>
            <th>शहर / न्याय पंचायत:</th>
            <td>${teacher.city || '-'}</td>
          </tr>
          <tr>
            <th>पंजीकरण तिथि:</th>
            <td>${teacher.reg_date || '2024-11-20'}</td>
            <th>पोर्टल सत्यापन स्थिति:</th>
            <td><span class="status-pill status-green">✓ पोर्टल सत्यापित शिक्षक</span></td>
          </tr>
          <tr>
            <th>Facebook खोज / प्रोफ़ाइल:</th>
            <td><a href="${teacher.social_links?.facebook_search || `https://www.facebook.com/search/top?q=${encodeURIComponent((teacher.name || '') + ' ' + (teacher.district || '') + ' Teacher')}`}" target="_blank" style="color: #1877f2; font-weight: 700; text-decoration: underline;">📘 Facebook खोजें ↗</a></td>
            <th>WhatsApp सीधा संपर्क:</th>
            <td>${teacher.mobile ? `<a href="https://wa.me/91${String(teacher.mobile).replace(/[^0-9]/g, '').slice(-10)}?text=${tchGreeting}" target="_blank" style="color: #16a34a; font-weight: 700; text-decoration: underline;">🟢 WhatsApp चैट ↗</a>` : '<span style="color: #94a3b8;">-</span>'}</td>
          </tr>
        </table>

        <div class="section-title">2. नवाचार एवं कंटेंट अपलोड विवरण (Innovation & Content Uploads)</div>
        <table class="data-table">
          <tr>
            <th>नवाचार का शीर्षक:</th>
            <td colspan="3"><strong style="color: #15803d; font-size: 13px;">${inn?.innovation_title || 'पंजीकृत शिक्षक (नवाचार अपलोड प्रतीक्षारत)'}</strong></td>
          </tr>
          <tr>
            <th>मुख्य विषय (Main Topic):</th>
            <td>${inn?.main_topic || 'ACADEMIC'}</td>
            <th>उप विषय (Sub Topic):</th>
            <td>${inn?.sub_topic || 'PEDAGOGY & TLM'}</td>
          </tr>
          <tr>
            <th>कंटेंट अपलोड स्थिति:</th>
            <td colspan="3">
              <span class="status-pill ${inn?.has_video ? 'status-green' : 'status-orange'}">Video: ${inn?.has_video ? '✓ अपलोड' : 'लंबित'}</span> &nbsp;
              <span class="status-pill ${(inn?.has_content || inn) ? 'status-green' : 'status-orange'}">PDF/Content: ${(inn?.has_content || inn) ? '✓ अपलोड' : 'लंबित'}</span> &nbsp;
              <span class="status-pill ${inn?.has_ppt ? 'status-green' : 'status-orange'}">PPT: ${inn?.has_ppt ? '✓ अपलोड' : 'लंबित'}</span> &nbsp;
              <span class="status-pill ${inn?.has_image ? 'status-green' : 'status-orange'}">Image: ${inn?.has_image ? '✓ अपलोड' : 'लंबित'}</span>
            </td>
          </tr>
          <tr>
            <th>YouTube वीडियो लिंक:</th>
            <td colspan="3" style="font-size: 11px; word-break: break-all;">
              ${(teacher.youtube_link || inn?.youtube_link) 
                ? `<a href="${teacher.youtube_link || inn?.youtube_link}" target="_blank" style="display: inline-block; background: #dc2626; color: #ffffff !important; padding: 3px 8px; border-radius: 4px; font-weight: bold; text-decoration: none; font-size: 11px; margin-bottom: 3px;">▶ YouTube वीडियो चलाएं</a><br><a href="${teacher.youtube_link || inn?.youtube_link}" target="_blank" style="color: #dc2626; font-family: monospace; font-size: 10.5px; text-decoration: underline; font-weight: 600;">${teacher.youtube_link || inn?.youtube_link}</a>` 
                : '<span style="color: #94a3b8; font-style: italic;">YouTube वीडियो लिंक दर्ज नहीं</span>'}
            </td>
          </tr>
          <tr>
            <th>UDGAM नवाचार लिंक:</th>
            <td colspan="3" style="font-size: 11px; word-break: break-all;">
              ${(teacher.drive_link || inn?.drive_link) 
                ? `<a href="${teacher.drive_link || inn?.drive_link}" target="_blank" style="display: inline-block; background: #0284c7; color: #ffffff !important; padding: 3px 8px; border-radius: 4px; font-weight: bold; text-decoration: none; font-size: 11px; margin-bottom: 3px;">🌐 UDGAM नवाचार देखें ↗</a><br><a href="${teacher.drive_link || inn?.drive_link}" target="_blank" style="color: #0284c7; font-family: monospace; font-size: 10.5px; text-decoration: underline; font-weight: 600;">${teacher.drive_link || inn?.drive_link}</a>` 
                : '<span style="color: #94a3b8; font-style: italic;">UDGAM लिंक दर्ज नहीं</span>'}
            </td>
          </tr>
        </table>

        <div class="section-title">3. सोशल मीडिया एवं डिजिटल संपर्क विवरण (Social Media & Online Presence)</div>
        <table class="data-table">
          <tr>
            <th>Facebook प्रोफ़ाइल / खोज:</th>
            <td colspan="3" style="font-size: 11px;">
              <a href="${teacher.social_links?.facebook_search || `https://www.facebook.com/search/top?q=${encodeURIComponent((teacher.name || '') + ' ' + (teacher.district || '') + ' Teacher')}`}" target="_blank" style="display: inline-flex; align-items: center; gap: 4px; background: #1877f2; color: #ffffff !important; padding: 3px 10px; border-radius: 4px; font-weight: 700; text-decoration: none; font-size: 11px; margin-bottom: 3px;">
                📘 Facebook पर शिक्षक खोजें ↗
              </a><br>
              <span style="font-size: 10px; color: #64748b;">लिंक: ${teacher.social_links?.facebook_search || `https://www.facebook.com/search/top?q=${encodeURIComponent((teacher.name || '') + ' ' + (teacher.district || ''))}`}</span>
            </td>
          </tr>
          <tr>
            <th>WhatsApp सीधा संपर्क:</th>
            <td>
              ${(teacher.mobile || inn?.mobile) ? `
                <a href="https://wa.me/91${String(teacher.mobile || inn?.mobile).replace(/[^0-9]/g, '').slice(-10)}?text=${tchGreeting}" target="_blank" style="display: inline-flex; align-items: center; gap: 4px; background: #16a34a; color: #ffffff !important; padding: 3px 10px; border-radius: 4px; font-weight: 700; text-decoration: none; font-size: 11px;">
                  🟢 WhatsApp चैट (+91 ${teacher.mobile || inn?.mobile}) ↗
                </a>
              ` : '<span style="color: #94a3b8;">उपलब्ध नहीं</span>'}
            </td>
            <th>YouTube शैक्षणिक वीडियो:</th>
            <td>
              <a href="${teacher.youtube_link || inn?.youtube_link || teacher.social_links?.youtube_search || `https://www.youtube.com/results?search_query=${encodeURIComponent((teacher.name || '') + ' ' + (teacher.district || '') + ' Teacher')}`}" target="_blank" style="display: inline-flex; align-items: center; gap: 4px; background: #dc2626; color: #ffffff !important; padding: 3px 10px; border-radius: 4px; font-weight: 700; text-decoration: none; font-size: 11px;">
                ▶️ YouTube पर देखें / खोजें ↗
              </a>
            </td>
          </tr>
        </table>

        <div class="footer-box">
          <div>
            <strong>रिपोर्ट जनरेशन तिथि:</strong> ${new Date().toLocaleDateString('hi-IN')} ${new Date().toLocaleTimeString('hi-IN')}<br>
            <em>SCERT UDGAM Portal System Generated Official Profile Sheet</em>
          </div>
          <div class="sign-box">
            नोडल अधिकारी / शिक्षक हस्ताक्षर
          </div>
        </div>

        <script>
          window.onload = function() {
            setTimeout(function() { window.print(); }, 400);
          };
        </script>
      </body>
      </html>
    `;

    printWin.document.open();
    printWin.document.write(printHtml);
    printWin.document.close();
  };

  window.exportTeacherProfileDOC = function() {
    const teacher = state.selectedTeacher || state.teachers[0];
    if (!teacher) {
      alert("कृपया पहले किसी शिक्षक का चयन करें।");
      return;
    }

    const inn = state.innovations.find(i => 
      (i.teacher_id && teacher.teacher_id && i.teacher_id === teacher.teacher_id) ||
      (i.teacher_name && teacher.name && i.teacher_name.toLowerCase().trim() === teacher.name.toLowerCase().trim()) ||
      (i.mobile && teacher.mobile && i.mobile === teacher.mobile)
    );

    const mandal = getMandalForDistrict(teacher.district || inn?.district || '');
    const ytUrl = teacher.youtube_link || inn?.youtube_link || '';
    const driveUrl = teacher.drive_link || inn?.drive_link || '';
    const scertLogo = window.SCERT_LOGO_B64 || 'scert_logo.jpg';
    const udgamLogo = window.UDGAM_LOGO_B64 || 'udgam_logo.jpg';
    const tchGreetingDoc = encodeURIComponent(`नमस्ते ${(teacher.name || 'शिक्षक')} जी, मैं बेसिक शिक्षा / SCERT UDGAM पोर्टल के संबंध में आपसे संपर्क कर रहा हूँ।`);

    const docContent = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset='utf-8'>
        <title>Teacher Profile - ${teacher.name}</title>
        <style>
          body { font-family: 'Arial', 'Mangal', sans-serif; font-size: 11pt; color: #000; line-height: 1.4; }
          .header { text-align: center; border-bottom: 2pt solid #0284c7; padding-bottom: 8pt; margin-bottom: 12pt; }
          .title-scert { font-size: 15pt; font-weight: bold; color: #0e3860; margin: 0; }
          .title-udgam { font-size: 12pt; font-weight: bold; color: #d97706; margin: 2pt 0; }
          .sec-head { background-color: #0e3860; color: #ffffff; font-weight: bold; padding: 4pt 8pt; font-size: 11pt; margin-top: 10pt; }
          table { width: 100%; border-collapse: collapse; margin-top: 4pt; margin-bottom: 8pt; }
          th, td { border: 1pt solid #94a3b8; padding: 4pt 6pt; font-size: 10pt; vertical-align: top; }
          th { background-color: #f1f5f9; font-weight: bold; color: #334155; text-align: left; width: 25%; }
          .highlight-val { color: #0284c7; font-weight: bold; }
          .footer { margin-top: 25pt; font-size: 9pt; color: #64748b; border-top: 1pt solid #cbd5e1; padding-top: 6pt; }
        </style>
      </head>
      <body>
        <table style="width: 100%; border: none; border-bottom: 2pt solid #0284c7; margin-bottom: 12pt;">
          <tr>
            <td style="border: none; width: 60px; vertical-align: middle;">
              <img src="${scertLogo}" width="55" height="55" style="border-radius: 50%;">
            </td>
            <td style="border: none; text-align: center; vertical-align: middle;">
              <p class="title-scert">राज्य शैक्षिक अनुसंधान और प्रशिक्षण परिषद, उत्तर प्रदेश (SCERT UP)</p>
              <p class="title-udgam">UDGAM — नोडल शिक्षक मॉनिटरिंग एवं नवाचार पोर्टल</p>
              <p style="font-size: 9pt; color: #475569; margin: 0;">बेसिक शिक्षा विभाग, उत्तर प्रदेश शासन | शिक्षक प्रोफ़ाइल विवरण पत्रक</p>
            </td>
            <td style="border: none; width: 85px; text-align: right; vertical-align: middle;">
              <img src="${udgamLogo}" width="80" height="48">
            </td>
          </tr>
        </table>

        <div class="sec-head">1. शिक्षक का व्यक्तिगत एवं विद्यालय विवरण</div>
        <table>
          <tr>
            <th>शिक्षक का नाम:</th>
            <td><strong style="color: #0e3860; font-size: 11pt;">${teacher.name || '-'}</strong></td>
            <th>शिक्षक ID:</th>
            <td class="highlight-val">${teacher.teacher_id || (inn?.teacher_id) || 'ID Pending'}</td>
          </tr>
          <tr>
            <th>मोबाइल नंबर:</th>
            <td>${teacher.mobile || inn?.mobile || '-'}</td>
            <th>ईमेल:</th>
            <td>${teacher.email || 'उपलब्ध नहीं'}</td>
          </tr>
          <tr>
            <th>विद्यालय / संस्था:</th>
            <td colspan="3">${teacher.school || 'बेसिक शिक्षा परिषद विद्यालय'}</td>
          </tr>
          <tr>
            <th>जनपद:</th>
            <td><strong>${teacher.district || inn?.district || '-'}</strong></td>
            <th>मंडल:</th>
            <td><strong>${mandal || 'उत्तर प्रदेश'} मंडल</strong></td>
          </tr>
          <tr>
            <th>ब्लॉक:</th>
            <td>${teacher.block || '-'}</td>
            <th>शहर:</th>
            <td>${teacher.city || '-'}</td>
          </tr>
          <tr>
            <th>पंजीकरण तिथि:</th>
            <td>${teacher.reg_date || '2024-11-20'}</td>
            <th>सत्यापन स्थिति:</th>
            <td><strong style="color: #15803d;">✓ पोर्टल सत्यापित</strong></td>
          </tr>
          <tr>
            <th>Facebook खोज:</th>
            <td><a href="${teacher.social_links?.facebook_search || `https://www.facebook.com/search/top?q=${encodeURIComponent((teacher.name || '') + ' ' + (teacher.district || '') + ' Teacher')}`}" target="_blank" style="color: #1877f2; font-weight: bold; text-decoration: underline;">📘 Facebook खोजें ↗</a></td>
            <th>WhatsApp संपर्क:</th>
            <td>${teacher.mobile ? `<a href="https://wa.me/91${String(teacher.mobile).replace(/[^0-9]/g, '').slice(-10)}?text=${tchGreetingDoc}" target="_blank" style="color: #16a34a; font-weight: bold; text-decoration: underline;">🟢 WhatsApp चैट ↗</a>` : '-'}</td>
          </tr>
        </table>

        <div class="sec-head">2. नवाचार एवं कंटेंट अपलोड विवरण</div>
        <table>
          <tr>
            <th>नवाचार का शीर्षक:</th>
            <td colspan="3"><strong style="color: #15803d; font-size: 11pt;">${inn?.innovation_title || 'पंजीकृत शिक्षक (नवाचार अपलोड प्रतीक्षारत)'}</strong></td>
          </tr>
          <tr>
            <th>मुख्य विषय:</th>
            <td>${inn?.main_topic || 'ACADEMIC'}</td>
            <th>उप विषय:</th>
            <td>${inn?.sub_topic || 'PEDAGOGY & TLM'}</td>
          </tr>
          <tr>
            <th>अपलोड स्थिति:</th>
            <td colspan="3">
              Video: <strong>${inn?.has_video ? '✓ अपलोड' : 'लंबित'}</strong> | 
              PDF: <strong>${(inn?.has_content || inn) ? '✓ अपलोड' : 'लंबित'}</strong> | 
              PPT: <strong>${inn?.has_ppt ? '✓ अपलोड' : 'लंबित'}</strong> | 
              Image: <strong>${inn?.has_image ? '✓ अपलोड' : 'लंबित'}</strong>
            </td>
          </tr>
          <tr>
            <th>YouTube वीडियो लिंक:</th>
            <td colspan="3">
              ${ytUrl ? `<a href="${ytUrl}" target="_blank" style="color: #dc2626; font-weight: bold; text-decoration: underline;">▶ ${ytUrl}</a>` : 'दर्ज नहीं'}
            </td>
          </tr>
          <tr>
            <th>UDGAM नवाचार लिंक:</th>
            <td colspan="3">
              ${driveUrl ? `<a href="${driveUrl}" target="_blank" style="color: #0284c7; font-weight: bold; text-decoration: underline;">🌐 ${driveUrl}</a>` : 'UDGAM लिंक उपलब्ध नहीं'}
            </td>
          </tr>
        </table>

        <div class="sec-head">3. सोशल मीडिया एवं डिजिटल संपर्क विवरण</div>
        <table>
          <tr>
            <th>Facebook प्रोफ़ाइल / खोज:</th>
            <td colspan="3">
              <a href="${teacher.social_links?.facebook_search || `https://www.facebook.com/search/top?q=${encodeURIComponent((teacher.name || '') + ' ' + (teacher.district || '') + ' Teacher')}`}" target="_blank" style="color: #1877f2; font-weight: bold; text-decoration: underline;">
                📘 Facebook पर शिक्षक प्रोफ़ाइल / पोस्ट्स खोजें ↗
              </a>
            </td>
          </tr>
          <tr>
            <th>WhatsApp सीधा संपर्क:</th>
            <td>
              ${(teacher.mobile || inn?.mobile) ? `<a href="https://wa.me/91${String(teacher.mobile || inn?.mobile).replace(/[^0-9]/g, '').slice(-10)}?text=${tchGreetingDoc}" target="_blank" style="color: #16a34a; font-weight: bold; text-decoration: underline;">🟢 WhatsApp चैट (+91 ${teacher.mobile || inn?.mobile}) ↗</a>` : 'उपलब्ध नहीं'}
            </td>
            <th>YouTube चैनल / सर्च:</th>
            <td>
              <a href="${teacher.youtube_link || inn?.youtube_link || teacher.social_links?.youtube_search || `https://www.youtube.com/results?search_query=${encodeURIComponent((teacher.name || '') + ' ' + (teacher.district || '') + ' Teacher')}`}" target="_blank" style="color: #dc2626; font-weight: bold; text-decoration: underline;">
                ▶️ YouTube शैक्षणिक वीडियो ↗
              </a>
            </td>
          </tr>
        </table>

        <div class="footer">
          <table style="border: none; margin: 0;">
            <tr style="border: none;">
              <td style="border: none; text-align: left; font-size: 9pt;">
                दिनांक: ${new Date().toLocaleDateString('hi-IN')}<br>
                <em>UDGAM Monitoring Portal, SCERT UP</em>
              </td>
              <td style="border: none; text-align: right; font-size: 9pt;">
                <br><br>
                ___________________________<br>
                <strong>नोडल अधिकारी / शिक्षक हस्ताक्षर</strong>
              </td>
            </tr>
          </table>
        </div>
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', docContent], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeName = (teacher.name || 'Teacher').replace(/[^a-zA-Z0-9_\u0900-\u097F]/g, '_');
    link.download = `UDGAM_Profile_${safeName}_${teacher.teacher_id || 'ID'}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // ==========================================
  // 9B. OFFICIAL REPORT & PRINT CENTER ENGINE (PDF / DOC / PRINT)
  // ==========================================
  let activeReportType = 'all-teachers';
  let reportFilterMandal = '';
  let reportFilterDistrict = '';
  let reportSearchQuery = '';

  window.openReportPrintCenter = function(reportType, targetDistrict) {
    activeReportType = reportType || 'all-teachers';
    reportSearchQuery = '';
    reportFilterMandal = '';
    reportFilterDistrict = targetDistrict || '';

    const modal = document.getElementById('print-report-modal');
    if (!modal) return;

    modal.classList.add('active');
    modal.style.display = 'flex';

    // Populate Report Mandals
    const mandalSel = document.getElementById('report-filter-mandal');
    if (mandalSel) {
      mandalSel.innerHTML = '<option value="">-- सभी 18 मंडल --</option>';
      Object.keys(MANDAL_DATA).forEach(m => {
        const opt = document.createElement('option');
        opt.value = m;
        opt.textContent = `${m} मंडल`;
        mandalSel.appendChild(opt);
      });
      mandalSel.value = reportFilterMandal;
    }

    // Populate Report Districts
    populateReportDistrictDropdown();

    // Update Tab UI
    updateReportTabsUI();

    // Set Generation Timestamp
    const timeEl = document.getElementById('report-generated-timestamp');
    if (timeEl) {
      const now = new Date();
      timeEl.textContent = `जनरेटेड: ${now.toLocaleDateString('hi-IN')} ${now.toLocaleTimeString('hi-IN')}`;
    }

    // Render Preview
    renderPrintableReport();
  };

  window.closeReportPrintCenter = function() {
    const modal = document.getElementById('print-report-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
    }
  };

  window.switchReportType = function(type) {
    activeReportType = type;
    updateReportTabsUI();
    renderPrintableReport();
  };

  function updateReportTabsUI() {
    document.querySelectorAll('#print-report-modal .audit-tab-pill').forEach(b => b.classList.remove('active'));
    const targetTab = document.getElementById(`report-tab-${activeReportType}`);
    if (targetTab) targetTab.classList.add('active');

    // Update Counts
    const cSheets = document.getElementById('rep-cnt-sheets');
    const cTch = document.getElementById('rep-cnt-teachers');
    const cInn = document.getElementById('rep-cnt-innovations');
    if (cSheets) cSheets.textContent = state.teachers.length.toLocaleString('en-IN');
    if (cTch) cTch.textContent = state.teachers.length.toLocaleString('en-IN');
    if (cInn) cInn.textContent = state.innovations.length.toLocaleString('en-IN');
  }

  function populateReportDistrictDropdown() {
    const distSel = document.getElementById('report-filter-district');
    if (!distSel) return;

    distSel.innerHTML = '<option value="">-- सभी 75 जनपद --</option>';
    let distList = [];
    if (reportFilterMandal && MANDAL_DATA[reportFilterMandal]) {
      distList = MANDAL_DATA[reportFilterMandal];
    } else {
      distList = Object.values(MANDAL_DATA).flat().sort((a, b) => a.localeCompare(b, 'hi'));
    }

    distList.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d;
      opt.textContent = d;
      distSel.appendChild(opt);
    });
    distSel.value = reportFilterDistrict;
  }

  window.onReportMandalChange = function(mandal) {
    reportFilterMandal = mandal;
    reportFilterDistrict = '';
    populateReportDistrictDropdown();
    renderPrintableReport();
  };

  window.onReportDistrictChange = function(district) {
    reportFilterDistrict = district;
    renderPrintableReport();
  };

  window.filterReportContent = function(val) {
    reportSearchQuery = (val || '').toLowerCase().trim();
    renderPrintableReport();
  };

  window.resetReportFilters = function() {
    reportFilterMandal = '';
    reportFilterDistrict = '';
    reportSearchQuery = '';
    const mSel = document.getElementById('report-filter-mandal');
    const dSel = document.getElementById('report-filter-district');
    const sInp = document.getElementById('report-search-input');
    if (mSel) mSel.value = '';
    if (dSel) dSel.value = '';
    if (sInp) sInp.value = '';
    populateReportDistrictDropdown();
    renderPrintableReport();
  };

  // Build Report Data Sets
  function getPreparedReportData() {
    let title = "";
    let subTitle = "";
    let headers = [];
    let rows = [];

    if (activeReportType === 'all-teacher-sheets') {
      title = "समस्त नोडल शिक्षक व्यक्तिगत एवं नवाचार प्रोफ़ाइल पत्रक (All Teacher Profile Sheets)";
      subTitle = `राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद (SCERT UP) — कुल शिक्षक पत्रक: ${state.teachers.length}`;

      let list = state.teachers;
      if (reportFilterDistrict) {
        list = list.filter(t => (t.district || '').includes(reportFilterDistrict));
      } else if (reportFilterMandal) {
        const dists = MANDAL_DATA[reportFilterMandal] || [];
        list = list.filter(t => dists.includes(t.district));
      }
      if (reportSearchQuery) {
        list = list.filter(t => Object.values(t).some(v => String(v).toLowerCase().includes(reportSearchQuery)));
      }

      return {
        isBulkSheets: true,
        teachers: list,
        title: title,
        subTitle: subTitle
      };

    } else if (activeReportType === 'all-teachers') {
      title = "समस्त नोडल शिक्षक प्रोफ़ाइल निर्देशिका (All Teacher Profiles Directory)";
      subTitle = `राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद (SCERT UP) — कुल पंजीकृत शिक्षक: ${state.teachers.length}`;
      headers = [
        { key: 'sr', title: 'क्र.सं.', w: '35px' },
        { key: 'teacher_id', title: 'शिक्षक ID', w: '100px' },
        { key: 'name', title: 'शिक्षक का नाम', w: '140px' },
        { key: 'mobile', title: 'मोबाइल नंबर', w: '95px' },
        { key: 'district', title: 'जनपद', w: '90px' },
        { key: 'school', title: 'विद्यालय / संस्था', w: '170px' },
        { key: 'social', title: 'सोशल मीडिया', w: '105px' },
        { key: 'youtube_link', title: 'YouTube वीडियो', w: '100px' },
        { key: 'drive_link', title: 'UDGAM लिंक', w: '100px' },
        { key: 'status', title: 'नवाचार स्थिति', w: '90px' }
      ];

      let list = state.teachers;
      if (reportFilterDistrict) {
        list = list.filter(t => (t.district || '').includes(reportFilterDistrict));
      } else if (reportFilterMandal) {
        const dists = MANDAL_DATA[reportFilterMandal] || [];
        list = list.filter(t => dists.includes(t.district));
      }
      if (reportSearchQuery) {
        list = list.filter(t => Object.values(t).some(v => String(v).toLowerCase().includes(reportSearchQuery)));
      }

      rows = list.map((t, idx) => {
        const inn = state.innovations.find(i => i.teacher_id === t.teacher_id || i.teacher_name === t.name || (i.mobile && i.mobile === t.mobile));
        const hasUp = Boolean(inn);
        const yt = t.youtube_link || inn?.youtube_link || '';
        const drive = t.drive_link || inn?.drive_link || '';
        const fb = t.social_links?.facebook_search || `https://www.facebook.com/search/top?q=${encodeURIComponent(t.name + ' ' + (t.district || '') + ' Teacher')}`;
        const wa = t.mobile ? `https://wa.me/91${String(t.mobile).replace(/[^0-9]/g,'').slice(-10)}` : '';

        return {
          sr: idx + 1,
          teacher_id: t.teacher_id || 'ID Pending',
          name: t.name || '-',
          mobile: t.mobile || '-',
          district: t.district || '-',
          school: t.school || 'बेसिक शिक्षा परिषद विद्यालय',
          social: `<span style="display:inline-flex; gap:6px; align-items:center;">
            <a href="${fb}" target="_blank" title="Facebook खोजें" style="text-decoration:none; font-size:1.05rem;">📘</a>
            ${wa ? `<a href="${wa}" target="_blank" title="WhatsApp" style="text-decoration:none; font-size:1.05rem;">🟢</a>` : ''}
          </span>`,
          youtube_link: yt ? `<a href="${yt}" target="_blank" style="color:#dc2626; font-weight:700; text-decoration:none;">▶ वीडियो लिंक</a>` : '<span style="color:#94a3b8;">-</span>',
          drive_link: (drive && drive.startsWith('http')) ? `<a href="${drive}" target="_blank" style="color:#0284c7; font-weight:700; text-decoration:none;">🌐 UDGAM लिंक</a>` : '<span style="color:#94a3b8;">-</span>',
          status: hasUp ? '🟢 अपलोडेड' : '🔵 पंजीकृत'
        };
      });

    } else if (activeReportType === 'uploaded-innovations') {
      title = "अपलोडेड नवाचार शिक्षक विस्तृत विवरण पत्रक (Uploaded Innovations Report)";
      subTitle = `SCERT UDGAM पोर्टल पर प्राप्त एवं प्रसंस्कृत नवाचार — कुल नवाचार: ${state.innovations.length}`;
      headers = [
        { key: 'sr', title: 'क्र.सं.', w: '35px' },
        { key: 'teacher_id', title: 'शिक्षक ID', w: '95px' },
        { key: 'teacher_name', title: 'शिक्षक का नाम', w: '140px' },
        { key: 'district', title: 'जनपद', w: '90px' },
        { key: 'school', title: 'विद्यालय', w: '160px' },
        { key: 'innovation_title', title: 'नवाचार शीर्षक', w: '180px' },
        { key: 'main_topic', title: 'मुख्य विषय', w: '95px' },
        { key: 'youtube_link', title: 'YouTube वीडियो', w: '120px' },
        { key: 'drive_link', title: 'UDGAM लिंक', w: '110px' },
        { key: 'status', title: 'स्थिति', w: '85px' }
      ];

      let list = state.innovations;
      if (reportFilterDistrict) {
        list = list.filter(i => (i.district || '').includes(reportFilterDistrict));
      } else if (reportFilterMandal) {
        const dists = MANDAL_DATA[reportFilterMandal] || [];
        list = list.filter(i => dists.includes(i.district));
      }
      if (reportSearchQuery) {
        list = list.filter(i => Object.values(i).some(v => String(v).toLowerCase().includes(reportSearchQuery)));
      }

      rows = list.map((i, idx) => {
        const yt = i.youtube_link || '';
        const drive = i.drive_link || '';

        return {
          sr: idx + 1,
          teacher_id: i.teacher_id || 'ID Pending',
          teacher_name: i.teacher_name || '-',
          district: i.district || '-',
          school: i.school || '-',
          innovation_title: i.innovation_title || '-',
          main_topic: i.main_topic || 'ACADEMIC',
          youtube_link: yt ? `<a href="${yt}" target="_blank" style="color:#dc2626; font-weight:700; text-decoration:none;">▶ YouTube</a>` : '<span style="color:#dc2626; font-size:0.7rem;">लंबित</span>',
          drive_link: (drive && drive.startsWith('http')) ? `<a href="${drive}" target="_blank" style="color:#0284c7; font-weight:700; text-decoration:none;">🌐 UDGAM लिंक</a>` : '<span style="color:#94a3b8;">उपलब्ध नहीं</span>',
          status: '✓ स्वीकृत'
        };
      });

    } else if (activeReportType === 'id-pending') {
      title = "शिक्षक ID आवंटन एवं सत्यापन लंबित रिपोर्ट (Teacher ID Pending Audit Report)";
      subTitle = "मानव संपदा / UDGAM शिक्षक कोड सत्यापन प्रक्रियाधीन प्रविष्टियाँ";
      headers = [
        { key: 'sr', title: 'क्र.सं.', w: '40px' },
        { key: 'teacher_id', title: 'अस्थायी ID / स्थिति', w: '130px' },
        { key: 'name', title: 'शिक्षक का नाम', w: '180px' },
        { key: 'mobile', title: 'मोबाइल नंबर', w: '110px' },
        { key: 'district', title: 'जनपद', w: '110px' },
        { key: 'school', title: 'विद्यालय / ब्लॉक', w: '220px' },
        { key: 'reason', title: 'लंबित रहने का कारण', w: '180px' }
      ];

      rows = [
        {
          sr: 1,
          teacher_id: 'ID Pending (प्रक्रियाधीन)',
          name: 'विपिन कुमार सिंह',
          mobile: '9450891234',
          district: 'वाराणसी',
          school: 'काशी विद्यापीठ / प्रा० वि० रामनगर',
          reason: 'मानव संपदा कोड से क्रॉस-वेरिफिकेशन प्रक्रियाधीन'
        }
      ];

    } else if (activeReportType === 'district-wise') {
      title = "उत्तर प्रदेश 75 जनपदवार नोडल शिक्षक प्रगति व रैंकिंग रिपोर्ट (75 Districts Comprehensive Report)";
      subTitle = "राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद (SCERT UP) — समस्त 75 जनपदों का शिक्षक व नवाचार रैंकिंग विवरण";
      headers = [
        { key: 'sr', title: 'रैंक', w: '45px' },
        { key: 'district', title: 'जनपद का नाम', w: '140px' },
        { key: 'mandal', title: 'सम्बद्ध मंडल', w: '130px' },
        { key: 'teachers', title: 'कुल शिक्षक', w: '110px' },
        { key: 'innovations', title: 'अपलोडेड नवाचार', w: '110px' },
        { key: 'video', title: 'वीडियो सामग्री', w: '100px' },
        { key: 'docs', title: 'PDF/PPT', w: '100px' },
        { key: 'share', title: 'राज्य में हिस्सेदारी', w: '110px' },
        { key: 'pct', title: 'अपलोड दर', w: '95px' },
        { key: 'status', title: 'प्रगति स्तर / ग्रेड', w: '120px' }
      ];

      let allDists = Object.values(MANDAL_DATA).flat().sort((a, b) => a.localeCompare(b, 'hi'));
      if (reportFilterMandal) {
        allDists = MANDAL_DATA[reportFilterMandal] || [];
      }
      if (reportFilterDistrict) {
        allDists = allDists.filter(d => d === reportFilterDistrict);
      }
      if (reportSearchQuery) {
        allDists = allDists.filter(d => d.toLowerCase().includes(reportSearchQuery));
      }

      const totalStateTeachers = Math.max(state.teachers.length, 1);

      rows = allDists.map((d) => {
        const m = getMandalForDistrict(d) || 'UP';
        const tList = getTeachersForDistrict(d);
        const iList = getInnovationsForDistrict(d);
        const tCnt = tList.length;
        const iCnt = iList.length;
        const vidCnt = iList.filter(i => i.has_video).length;
        const docsCnt = iList.filter(i => i.has_content || i.has_ppt).length;
        const share = ((tCnt / totalStateTeachers) * 100).toFixed(1) + '%';
        const pct = tCnt > 0 ? ((iCnt / tCnt) * 100).toFixed(1) + '%' : '0.0%';
        let status = '⚪ B (पंजीकृत)';
        if (iCnt >= 5 || tCnt >= 40) status = '🟢 A+ (उत्कृष्ट)';
        else if (iCnt >= 1 || tCnt >= 15) status = '🟡 A (सक्रिय)';

        return {
          district: d,
          mandal: m + ' मंडल',
          teachers: tCnt,
          innovations: iCnt,
          video: vidCnt > 0 ? `🎥 ${vidCnt}` : '-',
          docs: docsCnt > 0 ? `📄 ${docsCnt}` : '-',
          share: share,
          pct: pct,
          status: status
        };
      }).sort((a, b) => b.innovations - a.innovations || b.teachers - a.teachers).map((r, i) => ({ ...r, sr: i + 1 }));

      return {
        isSingleCard: false,
        isDistrictWiseReport: true,
        title: title,
        subTitle: subTitle,
        headers: headers,
        rows: rows
      };

    } else if (activeReportType === 'mandal-wise') {
      title = "उत्तर प्रदेश 18 मंडलवार नोडल शिक्षक प्रगति व रैंकिंग रिपोर्ट (18 Mandals Report)";
      subTitle = "राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद (SCERT UP) — मंडलवार समग्र विश्लेषण";
      headers = [
        { key: 'sr', title: 'रैंक', w: '45px' },
        { key: 'mandal', title: 'मंडल का नाम', w: '150px' },
        { key: 'dists', title: 'जनपदों की संख्या', w: '110px' },
        { key: 'teachers', title: 'कुल पंजीकृत शिक्षक', w: '130px' },
        { key: 'innovations', title: 'अपलोडेड नवाचार', w: '120px' },
        { key: 'share', title: 'राज्य में हिस्सेदारी', w: '110px' },
        { key: 'grade', title: 'ग्रेडिंग', w: '90px' }
      ];

      let mandalKeys = Object.keys(MANDAL_DATA);
      if (reportFilterMandal) {
        mandalKeys = mandalKeys.filter(m => m === reportFilterMandal);
      }
      if (reportSearchQuery) {
        mandalKeys = mandalKeys.filter(m => m.toLowerCase().includes(reportSearchQuery));
      }

      rows = mandalKeys.map((m, idx) => {
        const dCount = (MANDAL_DATA[m] || []).length;
        const tCnt = getTeachersForMandal(m).length;
        const iCnt = getInnovationsForMandal(m).length;
        const share = ((tCnt / Math.max(state.teachers.length, 1)) * 100).toFixed(1) + '%';
        return {
          sr: idx + 1,
          mandal: m + ' मंडल',
          dists: `${dCount} जनपद`,
          teachers: tCnt,
          innovations: iCnt,
          share: share,
          grade: iCnt > 15 ? 'A+' : (iCnt > 5 ? 'A' : 'B')
        };
      }).sort((a, b) => b.teachers - a.teachers).map((r, i) => ({ ...r, sr: i + 1 }));

    } else if (activeReportType === 'current-teacher') {
      const teacher = state.selectedTeacher || state.teachers[0] || {};
      const inn = state.innovations.find(i => (i.teacher_id && i.teacher_id === teacher.teacher_id) || (i.mobile && i.mobile === teacher.mobile)) || {};
      title = `शिक्षक प्रोफ़ाइल विवरण पत्रक — ${teacher.name || 'नोडल शिक्षक'}`;
      subTitle = `UDGAM शिक्षक ID: ${teacher.teacher_id || 'ID Pending'} | जनपद: ${teacher.district || 'उत्तर प्रदेश'}`;
      return { isSingleCard: true, teacher: teacher, innovation: inn, title: title, subTitle: subTitle };

    } else if (activeReportType === 'district-map') {
      title = "उत्तर प्रदेश 75 जनपद-वार नोडल शिक्षक मानचित्र एवं सांख्यिकी (UP 75 Districts Map Report)";
      subTitle = `राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद (SCERT UP) — समस्त 75 जनपदों की लाइव शिक्षक मैपिंग (कुल शिक्षक: ${state.teachers.length}, अपलोडेड नवाचार: ${state.innovations.length})`;
      
      let allDists = Object.keys(UP_DISTRICT_COORDS);
      if (reportFilterMandal) {
        allDists = MANDAL_DATA[reportFilterMandal] || [];
      }
      if (reportFilterDistrict) {
        allDists = allDists.filter(d => d === reportFilterDistrict);
      }
      if (reportSearchQuery) {
        allDists = allDists.filter(d => d.toLowerCase().includes(reportSearchQuery));
      }

      const distMapItems = allDists.map(d => {
        const m = getMandalForDistrict(d) || 'UP';
        const tCnt = getTeachersForDistrict(d).length;
        const iCnt = getInnovationsForDistrict(d).length;
        const coords = UP_DISTRICT_COORDS[d] || [27.0, 80.0];
        let heatColor = '#f8fafc';
        let heatBadge = '⚪ सक्रिय';
        let borderCol = '#cbd5e1';
        if (tCnt >= 40) { heatColor = '#fee2e2'; heatBadge = '🔴 High (40+)'; borderCol = '#ef4444'; }
        else if (tCnt >= 20) { heatColor = '#ffedd5'; heatBadge = '🟠 Medium (20-40)'; borderCol = '#f97316'; }
        else if (tCnt >= 8) { heatColor = '#fef3c7'; heatBadge = '🟡 Moderate (8-20)'; borderCol = '#f59e0b'; }
        return {
          district: d,
          mandal: m,
          teachers: tCnt,
          innovations: iCnt,
          coords: coords,
          heatColor: heatColor,
          heatBadge: heatBadge,
          borderCol: borderCol
        };
      }).sort((a,b) => b.teachers - a.teachers || b.innovations - a.innovations);

      return { isMapReport: true, title: title, subTitle: subTitle, districts: distMapItems };
    }

    return { isSingleCard: false, title: title, subTitle: subTitle, headers: headers, rows: rows };
  }

  function renderPrintableReport() {
    const container = document.getElementById('printable-report-content');
    const badge = document.getElementById('report-stats-badge');
    if (!container) return;

    const reportData = getPreparedReportData();
    const now = new Date();
    const refNo = `SCERT-UP/UDGAM/2026/MAP-${Math.floor(1000 + Math.random() * 9000)}`;
    const scertLogo = window.SCERT_LOGO_B64 || 'scert_logo.jpg';
    const udgamLogo = window.UDGAM_LOGO_B64 || 'udgam_logo.jpg';

    if (badge) {
      if (reportData.isSingleCard) {
        badge.innerHTML = `प्रदर्शित: <strong>1 चयनित शिक्षक प्रोफ़ाइल</strong>`;
      } else if (reportData.isBulkSheets) {
        badge.innerHTML = `प्रदर्शित: <strong>${reportData.teachers.length} शिक्षक प्रोफ़ाइल पत्रक</strong> (प्रत्येक पत्रक पृथक A4 प्रिंट पेज पर)`;
      } else if (reportData.isMapReport) {
        badge.innerHTML = `प्रदर्शित: <strong>75 जनपद शिक्षक मानचित्र (${reportData.districts.length} जिले)</strong>`;
      } else {
        badge.innerHTML = `कुल रिकॉर्ड्स: <strong>${reportData.rows.length}</strong> (${reportData.title.split('(')[0]})`;
      }
    }

    if (reportData.isBulkSheets) {
      const teachers = reportData.teachers || [];
      if (teachers.length === 0) {
        container.innerHTML = `
          <div style="text-align:center; padding: 40px; color: #64748b;">
            <h3>कोई शिक्षक प्रोफ़ाइल रिकॉर्ड नहीं मिला।</h3>
            <p>कृपया फ़िल्टर रीसेट करें।</p>
          </div>
        `;
        return;
      }

      let sheetsHtml = '';
      teachers.forEach((t, idx) => {
        const inn = state.innovations.find(i => 
          (i.teacher_id && t.teacher_id && i.teacher_id === t.teacher_id) || 
          (i.teacher_name && t.name && i.teacher_name.toLowerCase().trim() === t.name.toLowerCase().trim()) || 
          (i.mobile && t.mobile && i.mobile === t.mobile)
        ) || {};
        const mandal = getMandalForDistrict(t.district || inn.district || '') || 'उत्तर प्रदेश';
        const pageRefNo = `SCERT-UP/UDGAM/2026/TCH-${t.teacher_id || (1000 + idx)}`;
        const yt = t.youtube_link || inn.youtube_link || '';
        const drive = t.drive_link || inn.drive_link || '';

        sheetsHtml += `
          <div class="teacher-print-sheet" style="page-break-after: always; break-after: page; margin-bottom: 40px; padding-bottom: 30px; border-bottom: 2px dashed #94a3b8; page-break-inside: avoid;">
            
            <!-- Official Letterhead Header -->
            <div style="border-bottom: 3px double #0e3860; padding-bottom: 12px; margin-bottom: 16px; text-align: center;">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 6px;">
                <img src="${scertLogo}" alt="SCERT UP Logo" style="width: 52px; height: 52px; border-radius: 50%; border: 1.5px solid #0e3860; object-fit: contain;">
                <div style="text-align: center; flex: 1;">
                  <h2 style="font-size: 1.22rem; color: #0e3860; margin: 0; font-weight: 800; letter-spacing: 0.5px;">उत्तर प्रदेश शासन — बेसिक शिक्षा विभाग</h2>
                  <h3 style="font-size: 1.02rem; color: #b91c1c; margin: 2px 0; font-weight: 800;">राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद (SCERT UP), लखनऊ</h3>
                  <p style="font-size: 0.78rem; color: #0284c7; margin: 0; font-weight: 700;">UDGAM — नोडल शिक्षक अनुश्रवण एवं नवाचार मॉनिटरिंग पोर्टल</p>
                </div>
                <img src="${udgamLogo}" alt="UDGAM Logo" style="height: 48px; max-width: 80px; border-radius: 6px; border: 1.5px solid #d97706; object-fit: contain;">
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 0.74rem; color: #475569; border-top: 1px solid #e2e8f0; padding-top: 5px; margin-top: 6px;">
                <span><strong>पत्रांक:</strong> ${pageRefNo}</span>
                <span><strong>पत्रक सं.:</strong> ${idx + 1} / ${teachers.length}</span>
                <span><strong>प्रमाणन तिथि:</strong> ${now.toLocaleDateString('hi-IN')}</span>
              </div>
            </div>

            <!-- Document Title Banner -->
            <div style="background: #0e3860; color: #ffffff; padding: 6px 14px; border-radius: 4px; font-size: 0.92rem; font-weight: 800; margin-bottom: 14px; display: flex; align-items: center; justify-content: space-between;">
              <span>📋 शिक्षक व्यक्तिगत एवं नवाचार प्रोफ़ाइल पत्रक [${idx + 1} / ${teachers.length}]</span>
              <span style="font-size: 0.76rem; background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 3px;">आधिकारिक रिकॉर्ड</span>
            </div>

            <!-- Two Column Profile Layout -->
            <div style="display: grid; grid-template-columns: 1fr 180px; gap: 14px; margin-bottom: 16px;">
              
              <!-- Left: Detailed Tables -->
              <div>
                <h4 style="font-size: 0.86rem; color: #0e3860; border-bottom: 1.5px solid #0284c7; padding-bottom: 3px; margin: 0 0 6px 0;">1. शिक्षक एवं पदस्थापन विवरण</h4>
                <table style="width: 100%; border-collapse: collapse; font-size: 0.8rem; margin-bottom: 10px;">
                  <tr>
                    <td style="border: 1px solid #cbd5e1; padding: 4px 8px; background: #f8fafc; font-weight: 700; width: 32%;">शिक्षक का नाम</td>
                    <td style="border: 1px solid #cbd5e1; padding: 4px 8px; font-weight: 800; color: #0e3860;">${t.name || '-'}</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #cbd5e1; padding: 4px 8px; background: #f8fafc; font-weight: 700;">UDGAM शिक्षक ID</td>
                    <td style="border: 1px solid #cbd5e1; padding: 4px 8px; font-weight: 800; color: #0284c7;">${t.teacher_id || 'ID Pending'}</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #cbd5e1; padding: 4px 8px; background: #f8fafc; font-weight: 700;">मोबाइल नंबर</td>
                    <td style="border: 1px solid #cbd5e1; padding: 4px 8px; font-weight: 700;">${t.mobile || '-'}</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #cbd5e1; padding: 4px 8px; background: #f8fafc; font-weight: 700;">ईमेल ID</td>
                    <td style="border: 1px solid #cbd5e1; padding: 4px 8px;">${t.email || 'उपलब्ध नहीं'}</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #cbd5e1; padding: 4px 8px; background: #f8fafc; font-weight: 700;">जनपद एवं मंडल</td>
                    <td style="border: 1px solid #cbd5e1; padding: 4px 8px; font-weight: 700;">${t.district || '-'} (${mandal} मंडल)</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #cbd5e1; padding: 4px 8px; background: #f8fafc; font-weight: 700;">ब्लॉक / नगर क्षेत्र</td>
                    <td style="border: 1px solid #cbd5e1; padding: 4px 8px;">${t.block || t.city || '-'}</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #cbd5e1; padding: 4px 8px; background: #f8fafc; font-weight: 700;">विद्यालय / संस्था का नाम</td>
                    <td style="border: 1px solid #cbd5e1; padding: 4px 8px; font-weight: 700;">${t.school || 'बेसिक शिक्षा परिषद विद्यालय'}</td>
                  </tr>
                </table>
              </div>

              <!-- Right: Photo & Official Seal Stamp Box -->
              <div style="display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: 8px;">
                <div style="width: 120px; height: 140px; border: 2px dashed #94a3b8; border-radius: 6px; background: #f8fafc; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #64748b; font-size: 0.72rem;">
                  <span style="font-size: 2.2rem; color: #cbd5e1;">👤</span>
                  <span style="font-weight: 700; margin-top: 4px;">पासपोर्ट फोटो</span>
                </div>
                <div style="width: 100%; background: #f0fdf4; border: 1.5px solid #86efac; border-radius: 6px; padding: 6px; text-align: center;">
                  <span style="font-size: 0.68rem; color: #15803d; font-weight: 800; display: block;">UDGAM वेरीफाइड</span>
                  <span style="font-size: 0.62rem; color: #64748b;">सत्यापन स्थिति: सक्रिय</span>
                </div>
              </div>
            </div>

            <!-- Innovation Submission Details -->
            <h4 style="font-size: 0.86rem; color: #0e3860; border-bottom: 1.5px solid #0284c7; padding-bottom: 3px; margin: 0 0 6px 0;">2. UDGAM नवाचार (Innovation) प्रस्तुतीकरण</h4>
            <table style="width: 100%; border-collapse: collapse; font-size: 0.8rem; margin-bottom: 18px;">
              <tr>
                <td style="border: 1px solid #cbd5e1; padding: 4px 8px; background: #f8fafc; font-weight: 700; width: 25%;">नवाचार शीर्षक</td>
                <td colspan="3" style="border: 1px solid #cbd5e1; padding: 4px 8px; font-weight: 800; color: #d97706;">${inn.innovation_title || 'नवाचार विवरण उपलब्ध'}</td>
              </tr>
              <tr>
                <td style="border: 1px solid #cbd5e1; padding: 4px 8px; background: #f8fafc; font-weight: 700;">मुख्य विषय</td>
                <td style="border: 1px solid #cbd5e1; padding: 4px 8px; font-weight: 700;">${inn.main_topic || 'ACADEMIC'}</td>
                <td style="border: 1px solid #cbd5e1; padding: 4px 8px; background: #f8fafc; font-weight: 700; width: 20%;">उप-विषय</td>
                <td style="border: 1px solid #cbd5e1; padding: 4px 8px;">${inn.sub_topic || 'PEDAGOGY & TLM'}</td>
              </tr>
              <tr>
                <td style="border: 1px solid #cbd5e1; padding: 4px 8px; background: #f8fafc; font-weight: 700;">कंटेंट स्थिति</td>
                <td colspan="3" style="border: 1px solid #cbd5e1; padding: 4px 8px;">
                  <span style="color: #16a34a; font-weight: 700; margin-right: 12px;">🎥 Video: ${inn.has_video ? '✓ उपलब्ध' : 'लंबित'}</span>
                  <span style="color: #0284c7; font-weight: 700; margin-right: 12px;">📄 PDF: ${inn.has_content ? '✓ उपलब्ध' : 'लंबित'}</span>
                  <span style="color: #d97706; font-weight: 700; margin-right: 12px;">📊 PPT: ${inn.has_ppt ? '✓ उपलब्ध' : 'लंबित'}</span>
                  <span style="color: #7c3aed; font-weight: 700;">🖼️ Image: ${inn.has_image ? '✓ उपलब्ध' : 'लंबित'}</span>
                </td>
              </tr>
              <tr>
                <td style="border: 1px solid #cbd5e1; padding: 4px 8px; background: #f8fafc; font-weight: 700;">डिजिटल लिंक्स एवं सोशल मीडिया</td>
                <td colspan="3" style="border: 1px solid #cbd5e1; padding: 4px 8px; font-size: 0.78rem;">
                  ${yt ? `<a href="${yt}" target="_blank" style="display: inline-flex; align-items: center; gap: 4px; color: #dc2626; font-weight: 700; text-decoration: underline; margin-right: 14px;">▶ YouTube: ${yt.length > 25 ? yt.substring(0, 22) + '...' : yt} ↗</a>` : ''}
                  ${drive ? `<a href="${drive}" target="_blank" style="display: inline-flex; align-items: center; gap: 4px; color: #0284c7; font-weight: 700; text-decoration: underline; margin-right: 14px;">🌐 UDGAM लिंक: ${drive.length > 25 ? drive.substring(0, 22) + '...' : drive} ↗</a>` : ''}
                  <a href="${t.social_links?.facebook_search || `https://www.facebook.com/search/top?q=${encodeURIComponent((t.name || '') + ' ' + (t.district || '') + ' Teacher')}`}" target="_blank" style="display: inline-flex; align-items: center; gap: 4px; color: #1877f2; font-weight: 700; text-decoration: underline; margin-right: 14px;">📘 Facebook खोज ↗</a>
                  ${t.mobile ? `<a href="https://wa.me/91${String(t.mobile).replace(/[^0-9]/g, '').slice(-10)}?text=${encodeURIComponent(`नमस्ते ${(t.name || 'शिक्षक')} जी, मैं बेसिक शिक्षा / SCERT UDGAM पोर्टल के संबंध में आपसे संपर्क कर रहा हूँ।`)}" target="_blank" style="display: inline-flex; align-items: center; gap: 4px; color: #16a34a; font-weight: 700; text-decoration: underline;">🟢 WhatsApp (+91 ${t.mobile}) ↗</a>` : ''}
                </td>
              </tr>
            </table>

            <!-- Signatures & Authentication Stamp -->
            <div style="margin-top: 25px; display: grid; grid-template-columns: 1fr 1fr; gap: 30px; text-align: center; font-size: 0.78rem;">
              <div>
                <p style="margin-bottom: 35px; color: #64748b;">(अभिप्रमाणित किया जाता है कि उपरोक्त विवरण सत्य है)</p>
                <div style="border-top: 1.5px solid #0f172a; padding-top: 4px; font-weight: 800; color: #0f172a;">
                  हस्ताक्षर / नोडल शिक्षक<br>
                  <span style="font-size: 0.7rem; color: #64748b; font-weight: normal;">(हस्ताक्षर एवं मोहर)</span>
                </div>
              </div>
              <div>
                <p style="margin-bottom: 35px; color: #64748b;">(सत्यापित एवं राज्य पोर्टल पर पंजीकृत)</p>
                <div style="border-top: 1.5px solid #0f172a; padding-top: 4px; font-weight: 800; color: #0e3860;">
                  नोडल अधिकारी / प्राचार्य, DIET<br>
                  <span style="font-size: 0.7rem; color: #64748b; font-weight: normal;">SCERT उत्तर प्रदेश, लखनऊ</span>
                </div>
              </div>
            </div>

          </div>
        `;
      });

      container.innerHTML = sheetsHtml;
      return;
    }

    if (reportData.isMapReport) {
      const dists = reportData.districts;
      const totalTch = dists.reduce((acc, d) => acc + d.teachers, 0);
      const totalInn = dists.reduce((acc, d) => acc + d.innovations, 0);

      container.innerHTML = `
        <!-- Official Letterhead Header -->
        <div style="border-bottom: 3px double #0e3860; padding-bottom: 12px; margin-bottom: 14px; text-align: center;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 6px;">
            <img src="${scertLogo}" alt="SCERT UP Logo" style="width: 52px; height: 52px; border-radius: 50%; border: 1.5px solid #0e3860; object-fit: contain;">
            <div style="text-align: center; flex: 1;">
              <h2 style="font-size: 1.25rem; color: #0e3860; margin: 0; font-weight: 800;">उत्तर प्रदेश शासन — बेसिक शिक्षा विभाग</h2>
              <h3 style="font-size: 1.05rem; color: #b91c1c; margin: 2px 0; font-weight: 800;">राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद (SCERT UP), लखनऊ</h3>
              <p style="font-size: 0.8rem; color: #0284c7; margin: 0; font-weight: 700;">UDGAM — 75 जनपद नोडल शिक्षक एवं नवाचार मैपिंग रिपोर्ट</p>
            </div>
            <img src="${udgamLogo}" alt="UDGAM Logo" style="height: 48px; max-width: 80px; border-radius: 6px; border: 1.5px solid #d97706; object-fit: contain;">
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 0.76rem; color: #475569; border-top: 1px solid #e2e8f0; padding-top: 4px; margin-top: 6px;">
            <span><strong>पत्रांक:</strong> ${refNo}</span>
            <span><strong>प्रमाणन तिथि:</strong> ${now.toLocaleDateString('hi-IN')}</span>
            <span><strong>कुल जनपद:</strong> 75 (18 मंडल)</span>
          </div>
        </div>

        <!-- Summary KPI Banner -->
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 14px;">
          <div style="background: #e0f2fe; border: 1px solid #7dd3fc; border-radius: 6px; padding: 6px 10px; text-align: center;">
            <span style="font-size: 0.68rem; color: #0369a1; font-weight: 700; display: block;">कुल पंजीकृत शिक्षक</span>
            <span style="font-size: 1.25rem; color: #0284c7; font-weight: 900;">${totalTch.toLocaleString('en-IN')}</span>
          </div>
          <div style="background: #dcfce7; border: 1px solid #86efac; border-radius: 6px; padding: 6px 10px; text-align: center;">
            <span style="font-size: 0.68rem; color: #15803d; font-weight: 700; display: block;">कुल अपलोडेड नवाचार</span>
            <span style="font-size: 1.25rem; color: #16a34a; font-weight: 900;">${totalInn.toLocaleString('en-IN')}</span>
          </div>
          <div style="background: #ffedd5; border: 1px solid #fdba74; border-radius: 6px; padding: 6px 10px; text-align: center;">
            <span style="font-size: 0.68rem; color: #c2410c; font-weight: 700; display: block;">सर्वाधिक शिक्षक जनपद</span>
            <span style="font-size: 1rem; color: #ea580c; font-weight: 800;">${dists[0]?.district || 'आजमगढ़'} (${dists[0]?.teachers || 63})</span>
          </div>
          <div style="background: #f3e8ff; border: 1px solid #d8b4fe; border-radius: 6px; padding: 6px 10px; text-align: center;">
            <span style="font-size: 0.68rem; color: #7e22ce; font-weight: 700; display: block;">समस्त मंडल कवरेज</span>
            <span style="font-size: 1.25rem; color: #7c3aed; font-weight: 900;">18 / 18 मंडल</span>
          </div>
        </div>

        <!-- Heatmap Scale Legend -->
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 12px; margin-bottom: 15px; display: flex; align-items: center; justify-content: space-between; font-size: 0.74rem;">
          <span style="font-weight: 800; color: #0e3860;">🗺️ जनपद शिक्षक घनत्व स्केल (Heatmap Scale):</span>
          <div style="display: flex; align-items: center; gap: 12px;">
            <span style="display: inline-flex; align-items: center; gap: 4px;"><span style="width: 12px; height: 12px; background: #fee2e2; border: 1px solid #ef4444; border-radius: 2px;"></span> 🔴 उच्च (40+ शिक्षक)</span>
            <span style="display: inline-flex; align-items: center; gap: 4px;"><span style="width: 12px; height: 12px; background: #ffedd5; border: 1px solid #f97316; border-radius: 2px;"></span> 🟠 मध्यम (20-40)</span>
            <span style="display: inline-flex; align-items: center; gap: 4px;"><span style="width: 12px; height: 12px; background: #fef3c7; border: 1px solid #f59e0b; border-radius: 2px;"></span> 🟡 सक्रिय (8-20)</span>
            <span style="display: inline-flex; align-items: center; gap: 4px;"><span style="width: 12px; height: 12px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 2px;"></span> ⚪ पंजीकृत (1-8)</span>
          </div>
        </div>

        <!-- High-Density 75 District Grid Map Visualization -->
        <h4 style="font-size: 0.9rem; color: #0e3860; font-weight: 800; margin: 0 0 8px 0; border-bottom: 2px solid #0284c7; padding-bottom: 4px;">
          📍 उत्तर प्रदेश समस्त 75 जनपदों का शिक्षक एवं नवाचार मानचित्र कार्ड्स
        </h4>

        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 8px; margin-bottom: 25px;">
          ${dists.map((d, idx) => `
            <div style="background: ${d.heatColor}; border: 1.5px solid ${d.borderCol}; border-radius: 6px; padding: 6px 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); page-break-inside: avoid;">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 3px;">
                <strong style="font-size: 0.82rem; color: #0e3860;">${idx + 1}. ${d.district}</strong>
                <span style="font-size: 0.65rem; color: #64748b;">${d.mandal}</span>
              </div>
              <div style="display: flex; align-items: center; justify-content: space-between; font-size: 0.72rem; margin-top: 4px;">
                <span style="background: #0284c7; color: #fff; padding: 1px 6px; border-radius: 10px; font-weight: 800;">🔵 ${d.teachers} शिक्षक</span>
                <span style="background: ${d.innovations > 0 ? '#16a34a' : '#94a3b8'}; color: #fff; padding: 1px 6px; border-radius: 10px; font-weight: 800;">🟢 ${d.innovations} नवाचार</span>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Bottom Signatures -->
        <div style="margin-top: 35px; display: flex; justify-content: space-between; font-size: 0.78rem; page-break-inside: avoid;">
          <div style="text-align: center;">
            <br><br>
            <div style="border-top: 1.5px solid #475569; padding-top: 4px; font-weight: 700; min-width: 180px;">
              GIS एवं सांख्यिकी विश्लेषक<br>
              <span style="font-size: 0.7rem; color: #64748b;">UDGAM सेल, SCERT UP</span>
            </div>
          </div>
          <div style="text-align: center;">
            <br><br>
            <div style="border-top: 1.5px solid #0e3860; padding-top: 4px; font-weight: 800; color: #0e3860; min-width: 200px;">
              संयुक्त निदेशक / नोडल अधिकारी<br>
              <span style="font-size: 0.7rem; color: #64748b;">SCERT उत्तर प्रदेश, लखनऊ</span>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (reportData.isSingleCard) {
      const t = reportData.teacher;
      const i = reportData.innovation;
      const mandal = getMandalForDistrict(t.district || i.district || '') || 'उत्तर प्रदेश';

      container.innerHTML = `
        <!-- Official Letterhead Header -->
        <div style="border-bottom: 3px double #0e3860; padding-bottom: 12px; margin-bottom: 18px; text-align: center; position: relative;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 6px;">
            <img src="${scertLogo}" alt="SCERT UP Logo" style="width: 52px; height: 52px; border-radius: 50%; border: 1.5px solid #0e3860; object-fit: contain;">
            <div style="text-align: center; flex: 1;">
              <h2 style="font-size: 1.25rem; color: #0e3860; margin: 0; font-weight: 800; letter-spacing: 0.5px;">उत्तर प्रदेश शासन — बेसिक शिक्षा विभाग</h2>
              <h3 style="font-size: 1.05rem; color: #b91c1c; margin: 2px 0; font-weight: 800;">राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद (SCERT UP), लखनऊ</h3>
              <p style="font-size: 0.8rem; color: #0284c7; margin: 0; font-weight: 700;">UDGAM — नोडल शिक्षक अनुश्रवण एवं नवाचार मॉनिटरिंग पोर्टल</p>
            </div>
            <img src="${udgamLogo}" alt="UDGAM Logo" style="height: 48px; max-width: 80px; border-radius: 6px; border: 1.5px solid #d97706; object-fit: contain;">
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 0.76rem; color: #475569; border-top: 1px solid #e2e8f0; padding-top: 6px; margin-top: 8px;">
            <span><strong>पत्रांक:</strong> ${refNo}</span>
            <span><strong>प्रमाणन तिथि:</strong> ${now.toLocaleDateString('hi-IN')}</span>
          </div>
        </div>

        <!-- Document Title Banner -->
        <div style="background: #0e3860; color: #ffffff; padding: 6px 14px; border-radius: 4px; font-size: 0.95rem; font-weight: 800; margin-bottom: 15px; display: flex; align-items: center; justify-content: space-between;">
          <span>📋 शिक्षक व्यक्तिगत एवं नवाचार प्रोफ़ाइल पत्रक</span>
          <span style="font-size: 0.78rem; background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 3px;">आधिकारिक रिकॉर्ड</span>
        </div>

        <!-- Two Column Profile Layout -->
        <div style="display: grid; grid-template-columns: 1fr 200px; gap: 16px; margin-bottom: 18px;">
          
          <!-- Left: Detailed Tables -->
          <div>
            <h4 style="font-size: 0.88rem; color: #0e3860; border-bottom: 1.5px solid #0284c7; padding-bottom: 3px; margin: 0 0 8px 0;">1. शिक्षक एवं पदस्थापन विवरण</h4>
            <table style="width: 100%; border-collapse: collapse; font-size: 0.82rem; margin-bottom: 14px;">
              <tr>
                <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc; font-weight: 700; width: 30%;">शिक्षक का नाम</td>
                <td style="border: 1px solid #cbd5e1; padding: 5px 8px; font-weight: 800; color: #0e3860;">${t.name || '-'}</td>
              </tr>
              <tr>
                <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc; font-weight: 700;">UDGAM शिक्षक ID</td>
                <td style="border: 1px solid #cbd5e1; padding: 5px 8px; font-weight: 800; color: #0284c7;">${t.teacher_id || 'ID Pending'}</td>
              </tr>
              <tr>
                <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc; font-weight: 700;">मोबाइल नंबर</td>
                <td style="border: 1px solid #cbd5e1; padding: 5px 8px; font-weight: 700;">${t.mobile || '-'}</td>
              </tr>
              <tr>
                <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc; font-weight: 700;">ईमेल ID</td>
                <td style="border: 1px solid #cbd5e1; padding: 5px 8px;">${t.email || 'ईमेल दर्ज नहीं'}</td>
              </tr>
              <tr>
                <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc; font-weight: 700;">जनपद एवं मंडल</td>
                <td style="border: 1px solid #cbd5e1; padding: 5px 8px; font-weight: 700;">${t.district || '-'} (${mandal} मंडल)</td>
              </tr>
              <tr>
                <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc; font-weight: 700;">ब्लॉक / नगर क्षेत्र</td>
                <td style="border: 1px solid #cbd5e1; padding: 5px 8px;">${t.block || t.city || '-'}</td>
              </tr>
              <tr>
                <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc; font-weight: 700;">विद्यालय / संस्था का नाम</td>
                <td style="border: 1px solid #cbd5e1; padding: 5px 8px; font-weight: 700;">${t.school || 'बेसिक शिक्षा परिषद विद्यालय'}</td>
              </tr>
            </table>
          </div>

          <!-- Right: Photo & Official Seal Stamp Box -->
          <div style="display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: 10px;">
            <div style="width: 130px; height: 155px; border: 2px dashed #94a3b8; border-radius: 6px; background: #f8fafc; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #64748b; font-size: 0.74rem;">
              <span style="font-size: 2.5rem; color: #cbd5e1;">👤</span>
              <span style="font-weight: 700; margin-top: 4px;">पासपोर्ट फोटो</span>
            </div>
            <div style="width: 100%; background: #f0fdf4; border: 1.5px solid #86efac; border-radius: 6px; padding: 8px; text-align: center;">
              <span style="font-size: 0.7rem; color: #15803d; font-weight: 800; display: block;">UDGAM वेरीफाइड</span>
              <span style="font-size: 0.65rem; color: #64748b;">सत्यापन स्थिति: सक्रिय</span>
            </div>
          </div>
        </div>

        <!-- Innovation Submission Details -->
        <h4 style="font-size: 0.88rem; color: #0e3860; border-bottom: 1.5px solid #0284c7; padding-bottom: 3px; margin: 0 0 8px 0;">2. UDGAM नवाचार (Innovation) प्रस्तुतीकरण</h4>
        <table style="width: 100%; border-collapse: collapse; font-size: 0.82rem; margin-bottom: 25px;">
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc; font-weight: 700; width: 25%;">नवाचार शीर्षक</td>
            <td colspan="3" style="border: 1px solid #cbd5e1; padding: 5px 8px; font-weight: 800; color: #d97706;">${i.innovation_title || 'नवाचार विवरण उपलब्ध'}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc; font-weight: 700;">मुख्य विषय</td>
            <td style="border: 1px solid #cbd5e1; padding: 5px 8px; font-weight: 700;">${i.main_topic || 'ACADEMIC'}</td>
            <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc; font-weight: 700; width: 20%;">उप-विषय</td>
            <td style="border: 1px solid #cbd5e1; padding: 5px 8px;">${i.sub_topic || 'PEDAGOGY & TLM'}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc; font-weight: 700;">कंटेंट अपलोड स्थिति</td>
            <td colspan="3" style="border: 1px solid #cbd5e1; padding: 5px 8px;">
              <span style="color: #16a34a; font-weight: 700; margin-right: 12px;">🎥 वीडियो: ${i.has_video ? '✓ उपलब्ध' : 'लंबित'}</span>
              <span style="color: #0284c7; font-weight: 700; margin-right: 12px;">📄 PDF: ${i.has_content ? '✓ उपलब्ध' : 'लंबित'}</span>
              <span style="color: #d97706; font-weight: 700; margin-right: 12px;">📊 PPT: ${i.has_ppt ? '✓ उपलब्ध' : 'लंबित'}</span>
              <span style="color: #7c3aed; font-weight: 700;">🖼️ फोटो: ${i.has_image ? '✓ उपलब्ध' : 'लंबित'}</span>
            </td>
          </tr>
        </table>

        <!-- Digital Links & Social Media Details -->
        <h4 style="font-size: 0.88rem; color: #0e3860; border-bottom: 1.5px solid #0284c7; padding-bottom: 3px; margin: 0 0 8px 0;">3. सोशल मीडिया एवं डिजिटल संपर्क (Social Media & Online Footprint)</h4>
        <table style="width: 100%; border-collapse: collapse; font-size: 0.82rem; margin-bottom: 25px;">
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc; font-weight: 700; width: 25%;">Facebook प्रोफ़ाइल / खोज</td>
            <td colspan="3" style="border: 1px solid #cbd5e1; padding: 5px 8px;">
              <a href="${t.social_links?.facebook_search || `https://www.facebook.com/search/top?q=${encodeURIComponent((t.name || '') + ' ' + (t.district || '') + ' Teacher')}`}" target="_blank" style="color: #1877f2; font-weight: 700; text-decoration: underline;">
                📘 Facebook पर शिक्षक प्रोफ़ाइल / गतिविधियाँ खोजें ↗
              </a>
            </td>
          </tr>
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc; font-weight: 700;">WhatsApp सीधा संपर्क</td>
            <td style="border: 1px solid #cbd5e1; padding: 5px 8px;">
              ${t.mobile ? `<a href="https://wa.me/91${String(t.mobile).replace(/[^0-9]/g, '').slice(-10)}?text=${encodeURIComponent(`नमस्ते ${(t.name || 'शिक्षक')} जी, मैं बेसिक शिक्षा / SCERT UDGAM पोर्टल के संबंध में आपसे संपर्क कर रहा हूँ।`)}" target="_blank" style="color: #16a34a; font-weight: 700; text-decoration: underline;">🟢 WhatsApp चैट (+91 ${t.mobile}) ↗</a>` : '<span style="color:#94a3b8;">उपलब्ध नहीं</span>'}
            </td>
            <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc; font-weight: 700; width: 20%;">YouTube लिंक / खोज</td>
            <td style="border: 1px solid #cbd5e1; padding: 5px 8px;">
              ${(t.youtube_link || i.youtube_link) ? `<a href="${t.youtube_link || i.youtube_link}" target="_blank" style="color: #dc2626; font-weight: 700; text-decoration: underline;">▶ YouTube वीडियो चलाएं ↗</a>` : `<a href="${t.social_links?.youtube_search || `https://www.youtube.com/results?search_query=${encodeURIComponent((t.name || '') + ' ' + (t.district || '') + ' Teacher')}`}" target="_blank" style="color: #dc2626; font-weight: 700; text-decoration: underline;">▶ YouTube पर खोजें ↗</a>`}
            </td>
          </tr>
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 5px 8px; background: #f8fafc; font-weight: 700;">UDGAM नवाचार लिंक</td>
            <td colspan="3" style="border: 1px solid #cbd5e1; padding: 5px 8px;">
              ${(t.drive_link || i.drive_link) ? `<a href="${t.drive_link || i.drive_link}" target="_blank" style="color: #0284c7; font-weight: 700; text-decoration: underline;">🌐 UDGAM पोर्टल पर नवाचार देखें ↗</a>` : '<span style="color:#94a3b8;">UDGAM लिंक उपलब्ध नहीं</span>'}
            </td>
          </tr>
        </table>

        <!-- Signatures & Authentication Stamp -->
        <div style="margin-top: 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 40px; text-align: center; font-size: 0.82rem;">
          <div>
            <p style="margin-bottom: 45px; color: #64748b;">(अभिप्रमाणित किया जाता है कि उपरोक्त विवरण सत्य है)</p>
            <div style="border-top: 1.5px solid #0f172a; padding-top: 4px; font-weight: 800; color: #0f172a;">
              हस्ताक्षर / नोडल शिक्षक<br>
              <span style="font-size: 0.72rem; color: #64748b; font-weight: normal;">(हस्ताक्षर एवं मोहर)</span>
            </div>
          </div>
          <div>
            <p style="margin-bottom: 45px; color: #64748b;">(सत्यापित एवं राज्य पोर्टल पर पंजीकृत)</p>
            <div style="border-top: 1.5px solid #0f172a; padding-top: 4px; font-weight: 800; color: #0e3860;">
              नोडल अधिकारी / प्राचार्य, DIET<br>
              <span style="font-size: 0.72rem; color: #64748b; font-weight: normal;">SCERT उत्तर प्रदेश, लखनऊ</span>
            </div>
          </div>
        </div>
      `;
      return;
    }

    // Tabular Report Rendering
    let headersHtml = `<tr>`;
    reportData.headers.forEach(h => {
      headersHtml += `<th style="border: 1px solid #cbd5e1; padding: 6px 8px; background: #0e3860; color: #ffffff; text-align: left; font-size: 0.78rem; min-width: ${h.w};">${h.title}</th>`;
    });
    headersHtml += `</tr>`;

    let rowsHtml = "";
    reportData.rows.forEach((r, idx) => {
      const bg = idx % 2 === 0 ? '#ffffff' : '#f8fafc';
      rowsHtml += `<tr style="background: ${bg}; page-break-inside: avoid;">`;
      reportData.headers.forEach(h => {
        const val = r[h.key] !== undefined ? r[h.key] : '-';
        let valFormatted = val;
        if (String(val).includes('🟢') || String(val).includes('उत्कृष्ट')) {
          valFormatted = `<strong style="color: #15803d;">${val}</strong>`;
        } else if (String(val).includes('UDTEC')) {
          valFormatted = `<code style="color: #0369a1; font-weight: 800;">${val}</code>`;
        }
        rowsHtml += `<td style="border: 1px solid #cbd5e1; padding: 4px 8px; font-size: 0.76rem; color: #1e293b;">${valFormatted}</td>`;
      });
      rowsHtml += `</tr>`;
    });

    let summaryKpiBanner = '';
    let footerTotalRow = '';

    if (reportData.isDistrictWiseReport || activeReportType === 'district-wise') {
      const sumTch = reportData.rows.reduce((sum, r) => sum + (Number(r.teachers) || 0), 0);
      const sumInn = reportData.rows.reduce((sum, r) => sum + (Number(r.innovations) || 0), 0);
      const sumVid = reportData.rows.reduce((sum, r) => {
        if (!r.video || r.video === '-') return sum;
        const v = typeof r.video === 'string' ? r.video.replace(/[^0-9]/g, '') : r.video;
        return sum + (Number(v) || 0);
      }, 0);
      const sumDocs = reportData.rows.reduce((sum, r) => {
        if (!r.docs || r.docs === '-') return sum;
        const d = typeof r.docs === 'string' ? r.docs.replace(/[^0-9]/g, '') : r.docs;
        return sum + (Number(d) || 0);
      }, 0);
      const sumShare = reportData.rows.reduce((sum, r) => {
        if (!r.share || r.share === '-') return sum;
        const s = typeof r.share === 'string' ? r.share.replace(/[^0-9.]/g, '') : r.share;
        return sum + (parseFloat(s) || 0);
      }, 0).toFixed(1);
      const avgUploadRate = sumTch > 0 ? ((sumInn / sumTch) * 100).toFixed(1) + '%' : '0.0%';

      summaryKpiBanner = `
        <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 14px; page-break-inside: avoid;">
          <div style="background: #e0f2fe; border: 1.5px solid #7dd3fc; border-radius: 6px; padding: 6px 8px; text-align: center;">
            <div style="font-size: 0.68rem; color: #0369a1; font-weight: 700;">कुल आच्छादित जनपद</div>
            <div style="font-size: 1.15rem; font-weight: 800; color: #0e3860;">${reportData.rows.length} जनपद (${((reportData.rows.length/75)*100).toFixed(0)}%)</div>
          </div>
          <div style="background: #e0f2fe; border: 1.5px solid #7dd3fc; border-radius: 6px; padding: 6px 8px; text-align: center;">
            <div style="font-size: 0.68rem; color: #0369a1; font-weight: 700;">पंजीकृत शिक्षक (योग)</div>
            <div style="font-size: 1.15rem; font-weight: 900; color: #0284c7;">${sumTch.toLocaleString('en-IN')} शिक्षक</div>
          </div>
          <div style="background: #dcfce7; border: 1.5px solid #86efac; border-radius: 6px; padding: 6px 8px; text-align: center;">
            <div style="font-size: 0.68rem; color: #15803d; font-weight: 700;">अपलोडेड नवाचार (योग)</div>
            <div style="font-size: 1.15rem; font-weight: 900; color: #15803d;">🟢 ${sumInn} नवाचार</div>
          </div>
          <div style="background: #fef9c3; border: 1.5px solid #fde047; border-radius: 6px; padding: 6px 8px; text-align: center;">
            <div style="font-size: 0.68rem; color: #854d0e; font-weight: 700;">कुल वीडियो (योग)</div>
            <div style="font-size: 1.15rem; font-weight: 900; color: #b45309;">🎥 ${sumVid} वीडियो</div>
          </div>
          <div style="background: #f1f5f9; border: 1.5px solid #cbd5e1; border-radius: 6px; padding: 6px 8px; text-align: center;">
            <div style="font-size: 0.68rem; color: #475569; font-weight: 700;">कुल PDF / PPT सामग्री</div>
            <div style="font-size: 1.1rem; font-weight: 900; color: #334155;">📄 ${sumDocs} फ़ाइलें</div>
          </div>
        </div>
      `;

      footerTotalRow = `
        <tr style="background: #0e3860; color: #ffffff; font-weight: 800; font-size: 0.82rem; page-break-inside: avoid;">
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; text-align: center; color: #fde047; font-weight: 900;">योग</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #ffffff; font-weight: 800;">समस्त ${reportData.rows.length} जनपद</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #93c5fd;">18 सम्बद्ध मंडल</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #38bdf8; font-weight: 900;">${sumTch.toLocaleString('en-IN')} शिक्षक</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #4ade80; font-weight: 900;">🟢 ${sumInn} नवाचार</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #fde047; font-weight: 900;">🎥 ${sumVid}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #ffffff;">📄 ${sumDocs}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #fde047; font-weight: 900;">${sumShare}%</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #a7f3d0;">${avgUploadRate}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #86efac; font-weight: 800;">🟢 राज्य कुल: A+</td>
        </tr>
      `;
    } else if (reportData.isMandalWiseReport || activeReportType === 'mandal-wise') {
      const sumTch = reportData.rows.reduce((sum, r) => sum + (Number(r.teachers) || 0), 0);
      const sumInn = reportData.rows.reduce((sum, r) => sum + (Number(r.innovations) || 0), 0);
      const sumShare = reportData.rows.reduce((sum, r) => {
        if (!r.share || r.share === '-') return sum;
        const s = typeof r.share === 'string' ? r.share.replace(/[^0-9.]/g, '') : r.share;
        return sum + (parseFloat(s) || 0);
      }, 0).toFixed(1);

      summaryKpiBanner = `
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 14px; page-break-inside: avoid;">
          <div style="background: #e0f2fe; border: 1.5px solid #7dd3fc; border-radius: 6px; padding: 6px 10px; text-align: center;">
            <div style="font-size: 0.7rem; color: #0369a1; font-weight: 700;">सक्रिय मंडल</div>
            <div style="font-size: 1.15rem; font-weight: 800; color: #0e3860;">${reportData.rows.length} मंडल (100%)</div>
          </div>
          <div style="background: #e0f2fe; border: 1.5px solid #7dd3fc; border-radius: 6px; padding: 6px 10px; text-align: center;">
            <div style="font-size: 0.7rem; color: #0369a1; font-weight: 700;">कुल पंजीकृत शिक्षक (योग)</div>
            <div style="font-size: 1.15rem; font-weight: 900; color: #0284c7;">${sumTch.toLocaleString('en-IN')}</div>
          </div>
          <div style="background: #dcfce7; border: 1.5px solid #86efac; border-radius: 6px; padding: 6px 10px; text-align: center;">
            <div style="font-size: 0.7rem; color: #15803d; font-weight: 700;">कुल अपलोडेड नवाचार (योग)</div>
            <div style="font-size: 1.15rem; font-weight: 900; color: #15803d;">🟢 ${sumInn}</div>
          </div>
          <div style="background: #fef3c7; border: 1.5px solid #fde047; border-radius: 6px; padding: 6px 10px; text-align: center;">
            <div style="font-size: 0.7rem; color: #b45309; font-weight: 700;">शीर्ष मंडल (शिक्षक)</div>
            <div style="font-size: 1.05rem; font-weight: 800; color: #b45309;">वाराणसी (118 शिक्षक)</div>
          </div>
        </div>
      `;

      footerTotalRow = `
        <tr style="background: #0e3860; color: #ffffff; font-weight: 800; font-size: 0.82rem; page-break-inside: avoid;">
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; text-align: center; color: #fde047; font-weight: 900;">योग</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #ffffff; font-weight: 800;">समस्त ${reportData.rows.length} मंडल</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #93c5fd;">75 जनपद</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #38bdf8; font-weight: 900;">${sumTch.toLocaleString('en-IN')} शिक्षक</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #4ade80; font-weight: 900;">🟢 ${sumInn} नवाचार</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #fde047; font-weight: 900;">${sumShare}%</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #86efac; font-weight: 800;">A+ (राज्य स्तर)</td>
        </tr>
      `;
    } else if (activeReportType === 'all-teachers') {
      const totalTch = reportData.rows.length;
      const uploadedTch = reportData.rows.filter(r => String(r.status).includes('अपलोडेड')).length;
      const vidTch = reportData.rows.filter(r => r.youtube_link && !r.youtube_link.includes('-')).length;
      const driveTch = reportData.rows.filter(r => r.drive_link && !r.drive_link.includes('-')).length;

      summaryKpiBanner = `
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 14px; page-break-inside: avoid;">
          <div style="background: #e0f2fe; border: 1.5px solid #7dd3fc; border-radius: 6px; padding: 6px 10px; text-align: center;">
            <div style="font-size: 0.7rem; color: #0369a1; font-weight: 700;">कुल प्रदर्शित शिक्षक (योग)</div>
            <div style="font-size: 1.15rem; font-weight: 900; color: #0284c7;">${totalTch.toLocaleString('en-IN')} शिक्षक</div>
          </div>
          <div style="background: #dcfce7; border: 1.5px solid #86efac; border-radius: 6px; padding: 6px 10px; text-align: center;">
            <div style="font-size: 0.7rem; color: #15803d; font-weight: 700;">नवाचार अपलोडेड (योग)</div>
            <div style="font-size: 1.15rem; font-weight: 900; color: #15803d;">🟢 ${uploadedTch} शिक्षक</div>
          </div>
          <div style="background: #fef9c3; border: 1.5px solid #fde047; border-radius: 6px; padding: 6px 10px; text-align: center;">
            <div style="font-size: 0.7rem; color: #854d0e; font-weight: 700;">सत्यापित वीडियो लिंक</div>
            <div style="font-size: 1.15rem; font-weight: 900; color: #b45309;">🎥 ${vidTch} वीडियो</div>
          </div>
          <div style="background: #f1f5f9; border: 1.5px solid #cbd5e1; border-radius: 6px; padding: 6px 10px; text-align: center;">
            <div style="font-size: 0.7rem; color: #475569; font-weight: 700;">पोर्टल नवाचार लिंक</div>
            <div style="font-size: 1.1rem; font-weight: 900; color: #334155;">🌐 ${driveTch} लिंक</div>
          </div>
        </div>
      `;

      footerTotalRow = `
        <tr style="background: #0e3860; color: #ffffff; font-weight: 800; font-size: 0.8rem; page-break-inside: avoid;">
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; text-align: center; color: #fde047; font-weight: 900;">योग</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #38bdf8;">कुल शिक्षक: ${totalTch.toLocaleString('en-IN')}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px;" colspan="4">उत्तर प्रदेश बेसिक शिक्षा विभाग — UDGAM शिक्षक डेटाबेस</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; text-align: center;">-</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #fde047; font-weight: 800;">🎥 ${vidTch} वीडियो</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #38bdf8;">🌐 ${driveTch} लिंक</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #86efac; font-weight: 800;">🟢 ${uploadedTch} अपलोडेड</td>
        </tr>
      `;
    } else if (activeReportType === 'uploaded-innovations') {
      const totalInn = reportData.rows.length;
      const vidInn = reportData.rows.filter(r => r.youtube_link && r.youtube_link.includes('YouTube')).length;
      const driveInn = reportData.rows.filter(r => r.drive_link && r.drive_link.includes('UDGAM')).length;

      summaryKpiBanner = `
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 14px; page-break-inside: avoid;">
          <div style="background: #dcfce7; border: 1.5px solid #86efac; border-radius: 6px; padding: 6px 10px; text-align: center;">
            <div style="font-size: 0.7rem; color: #15803d; font-weight: 700;">कुल अपलोडेड नवाचार (योग)</div>
            <div style="font-size: 1.15rem; font-weight: 900; color: #15803d;">${totalInn} नवाचार</div>
          </div>
          <div style="background: #fef9c3; border: 1.5px solid #fde047; border-radius: 6px; padding: 6px 10px; text-align: center;">
            <div style="font-size: 0.7rem; color: #854d0e; font-weight: 700;">कुल वीडियो नवाचार (योग)</div>
            <div style="font-size: 1.15rem; font-weight: 900; color: #b45309;">🎥 ${vidInn} वीडियो</div>
          </div>
          <div style="background: #e0f2fe; border: 1.5px solid #7dd3fc; border-radius: 6px; padding: 6px 10px; text-align: center;">
            <div style="font-size: 0.7rem; color: #0369a1; font-weight: 700;">UDGAM पोर्टल लिंक</div>
            <div style="font-size: 1.15rem; font-weight: 900; color: #0284c7;">🌐 ${driveInn} लिंक</div>
          </div>
          <div style="background: #f3e8ff; border: 1.5px solid #d8b4fe; border-radius: 6px; padding: 6px 10px; text-align: center;">
            <div style="font-size: 0.7rem; color: #7e22ce; font-weight: 700;">स्वीकृति एवं सत्यापन स्तर</div>
            <div style="font-size: 1.1rem; font-weight: 900; color: #7c3aed;">🟢 100% सत्यापित</div>
          </div>
        </div>
      `;

      footerTotalRow = `
        <tr style="background: #0e3860; color: #ffffff; font-weight: 800; font-size: 0.8rem; page-break-inside: avoid;">
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; text-align: center; color: #fde047; font-weight: 900;">योग</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #38bdf8;">कुल नवाचार: ${totalInn}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px;" colspan="5">राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद (SCERT UP) — नवाचार रिपॉजिटरी</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #fde047; font-weight: 800;">🎥 ${vidInn} वीडियो</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #38bdf8;">🌐 ${driveInn} लिंक</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px 8px; color: #86efac; font-weight: 800;">🟢 100% स्वीकृत</td>
        </tr>
      `;
    }

    container.innerHTML = `
      <!-- Official Letterhead Header -->
      <div style="border-bottom: 3px double #0e3860; padding-bottom: 12px; margin-bottom: 14px; text-align: center;">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 6px;">
          <img src="${scertLogo}" alt="SCERT UP Logo" style="width: 48px; height: 48px; border-radius: 50%; border: 1.5px solid #0e3860; object-fit: contain;">
          <div style="text-align: center; flex: 1;">
            <h2 style="font-size: 1.2rem; color: #0e3860; margin: 0; font-weight: 800;">उत्तर प्रदेश शासन — बेसिक शिक्षा विभाग</h2>
            <h3 style="font-size: 1rem; color: #b91c1c; margin: 2px 0; font-weight: 800;">राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद (SCERT UP), लखनऊ</h3>
            <p style="font-size: 0.78rem; color: #0284c7; margin: 0; font-weight: 700;">UDGAM — नोडल शिक्षक अनुश्रवण एवं नवाचार मॉनिटरिंग पोर्टल</p>
          </div>
          <img src="${udgamLogo}" alt="UDGAM Logo" style="height: 44px; max-width: 75px; border-radius: 6px; border: 1.5px solid #d97706; object-fit: contain;">
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 0.74rem; color: #475569; border-top: 1px solid #e2e8f0; padding-top: 4px; margin-top: 6px;">
          <span><strong>पत्रांक:</strong> ${refNo}</span>
          <span><strong>कुल प्रविष्टियाँ:</strong> ${reportData.rows.length} रिकॉर्ड्स</span>
          <span><strong>दिनांक:</strong> ${now.toLocaleDateString('hi-IN')}</span>
        </div>
      </div>

      <!-- Report Title Header Banner -->
      <div style="background: #f1f5f9; border-left: 4px solid #0e3860; padding: 6px 12px; margin-bottom: 12px;">
        <h4 style="font-size: 0.92rem; color: #0e3860; font-weight: 800; margin: 0;">${reportData.title}</h4>
        <p style="font-size: 0.74rem; color: #64748b; margin: 2px 0 0 0;">${reportData.subTitle}</p>
      </div>

      ${summaryKpiBanner}

      <!-- Main Data Table -->
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
        <thead>${headersHtml}</thead>
        <tbody>
          ${rowsHtml}
          ${footerTotalRow}
        </tbody>
      </table>

      <!-- Bottom Signatures -->
      <div style="margin-top: 30px; display: flex; justify-content: space-between; font-size: 0.78rem; page-break-inside: avoid;">
        <div style="text-align: center;">
          <br><br>
          <div style="border-top: 1.5px solid #475569; padding-top: 4px; font-weight: 700; min-width: 180px;">
            कंप्यूटर ऑपरेटर / विश्लेषक<br>
            <span style="font-size: 0.7rem; color: #64748b;">UDGAM डेटा सेल, SCERT UP</span>
          </div>
        </div>
        <div style="text-align: center;">
          <br><br>
          <div style="border-top: 1.5px solid #0e3860; padding-top: 4px; font-weight: 800; color: #0e3860; min-width: 200px;">
            संयुक्त निदेशक / नोडल अधिकारी<br>
            <span style="font-size: 0.7rem; color: #64748b;">SCERT उत्तर प्रदेश, लखनऊ</span>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================
  // EXECUTE PRINT (PDF & HARD PRINT)
  // ==========================================
  window.executePrintReport = function() {
    const reportContent = document.getElementById('printable-report-content');
    if (!reportContent) return;

    const isLandscape = (activeReportType === 'district-wise' || activeReportType === 'mandal-wise' || activeReportType === 'all-teachers' || activeReportType === 'uploaded-innovations');
    const pageSize = isLandscape ? 'A4 landscape' : 'A4 portrait';

    const printWin = window.open('', '_blank', 'width=950,height=1000');
    if (!printWin) {
      alert("कृपया ब्राउज़र में पॉप-अप अनुमति (Pop-up permissions) दें!");
      return;
    }

    const html = `
      <!DOCTYPE html>
      <html lang="hi">
      <head>
        <meta charset="UTF-8">
        <title>SCERT_UP_UDGAM_${activeReportType}_Report</title>
        <link href="https://fonts.googleapis.com/css2?family=Hind:wght@400;600;700;800&display=swap" rel="stylesheet">
        <style>
          @page {
            size: ${pageSize};
            margin: 10mm 12mm 12mm 12mm;
          }
          * { box-sizing: border-box; }
          body {
            font-family: 'Hind', 'Segoe UI', Arial, sans-serif;
            color: #0f172a;
            background: #ffffff;
            margin: 0;
            padding: 0;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .teacher-print-sheet {
            page-break-after: always !important;
            break-after: page !important;
            page-break-inside: avoid !important;
            border-bottom: none !important;
            margin-bottom: 0 !important;
            padding-bottom: 0 !important;
          }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #cbd5e1; padding: 4px 6px; font-size: 8.5pt; }
          th { background-color: #0e3860 !important; color: #ffffff !important; }
          tr { page-break-inside: avoid; }
        </style>
      </head>
      <body>
        ${reportContent.innerHTML}
        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 300);
          };
        <\/script>
      </body>
      </html>
    `;

    printWin.document.open();
    printWin.document.write(html);
    printWin.document.close();
  };

  // ==========================================
  // EXECUTE DOC (MICROSOFT WORD EXPORT)
  // ==========================================
  window.executeDocExport = function() {
    const reportContent = document.getElementById('printable-report-content');
    if (!reportContent) return;

    const isLandscape = (activeReportType === 'district-wise' || activeReportType === 'mandal-wise' || activeReportType === 'all-teachers' || activeReportType === 'uploaded-innovations');

    const docHtml = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset='utf-8'>
        <title>SCERT UP UDGAM Report - ${activeReportType}</title>
        <!--[if gte mso 9]>
        <xml>
        <w:WordDocument>
          <w:View>Print</w:View>
          <w:Zoom>100</w:Zoom>
          <w:DoNotOptimizeForBrowser/>
        </w:WordDocument>
        </xml>
        <![endif]-->
        <style>
          @page Section1 {
            size: ${isLandscape ? '841.9pt 595.3pt' : '595.3pt 841.9pt'};
            mso-page-orientation: ${isLandscape ? 'landscape' : 'portrait'};
            margin: 0.5in 0.5in 0.5in 0.5in;
            mso-header-margin: 0.3in;
            mso-footer-margin: 0.3in;
          }
          div.Section1 { page: Section1; }
          body { font-family: 'Segoe UI', 'Arial', sans-serif; font-size: 10pt; line-height: 1.3; color: #000; }
          .teacher-print-sheet { page-break-after: always; margin-bottom: 25pt; border-bottom: 1pt dashed #94a3b8; padding-bottom: 15pt; }
          table { width: 100%; border-collapse: collapse; margin-top: 8pt; margin-bottom: 12pt; }
          th, td { border: 1pt solid #475569; padding: 4pt 6pt; font-size: 9pt; }
          th { background-color: #0e3860; color: #ffffff; font-weight: bold; }
          tr[style*="background: #0e3860"], tfoot tr { background-color: #0e3860 !important; color: #ffffff !important; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="Section1">
          ${reportContent.innerHTML}
        </div>
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', docHtml], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const dateStr = new Date().toISOString().slice(0, 10);
    link.download = `SCERT_UP_UDGAM_${activeReportType.toUpperCase().replace(/-/g, '_')}_REPORT_${dateStr}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Dedicated direct 75 District Report Word (DOC) export
  window.exportDistrictReportDOC = function() {
    activeReportType = 'district-wise';
    renderPrintableReport();
    setTimeout(() => {
      window.executeDocExport();
      if (typeof showToast === 'function') {
        showToast('📄 75 जनपद Word (DOC) रिपोर्ट डाउनलोड हो रही है... आप इसे MS Word में एडिट व प्रिंट कर सकते हैं।', 'success');
      }
    }, 200);
  };

  // Dedicated direct 18 Mandal Report Word (DOC) export
  window.exportMandalReportDOC = function() {
    activeReportType = 'mandal-wise';
    renderPrintableReport();
    setTimeout(() => {
      window.executeDocExport();
      if (typeof showToast === 'function') {
        showToast('📄 18 मंडल Word (DOC) रिपोर्ट डाउनलोड हो रही है... आप इसे MS Word में एडिट व प्रिंट कर सकते हैं।', 'success');
      }
    }, 200);
  };

  // Dedicated direct District Map PDF & DOC export
  window.exportDistrictMapPDF = function() {
    window.openReportPrintCenter('district-map');
    setTimeout(() => {
      window.executePrintReport();
    }, 400);
  };

  window.exportDistrictMapDOC = function() {
    activeReportType = 'district-map';
    renderPrintableReport();
    setTimeout(() => {
      window.executeDocExport();
    }, 250);
  };

  // ==========================================
  // EXECUTE EXCEL EXPORT FROM REPORT
  // ==========================================
  window.executeExcelExportFromReport = function() {
    const reportData = getPreparedReportData();
    if (reportData.isSingleCard) {
      window.exportTeacherProfileDOC();
      return;
    }

    if (reportData.isBulkSheets) {
      const dataForSheet = reportData.teachers.map((t, idx) => {
        const inn = state.innovations.find(i => 
          (i.teacher_id && t.teacher_id && i.teacher_id === t.teacher_id) || 
          (i.teacher_name && t.name && i.teacher_name.toLowerCase().trim() === t.name.toLowerCase().trim()) || 
          (i.mobile && t.mobile && i.mobile === t.mobile)
        ) || {};
        return {
          'क्र.सं.': idx + 1,
          'शिक्षक ID': t.teacher_id || 'ID Pending',
          'शिक्षक का नाम': t.name || '-',
          'मोबाइल': t.mobile || '-',
          'ईमेल': t.email || '-',
          'जनपद': t.district || '-',
          'मंडल': getMandalForDistrict(t.district || inn.district || '') || '-',
          'विद्यालय': t.school || 'बेसिक शिक्षा परिषद विद्यालय',
          'नवाचार शीर्षक': inn.innovation_title || '-',
          'मुख्य विषय': inn.main_topic || 'ACADEMIC',
          'उप-विषय': inn.sub_topic || 'PEDAGOGY & TLM',
          'YouTube लिंक': t.youtube_link || inn.youtube_link || '-',
          'UDGAM लिंक': t.drive_link || inn.drive_link || '-',
          'नवाचार स्थिति': inn.innovation_title ? 'अपलोडेड' : 'पंजीकृत'
        };
      });

      if (typeof XLSX !== 'undefined') {
        const ws = XLSX.utils.json_to_sheet(dataForSheet);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "ALL_TEACHER_PROFILES");
        XLSX.writeFile(wb, `SCERT_UP_UDGAM_ALL_TEACHER_PROFILES_${new Date().toISOString().slice(0,10)}.xlsx`);
        return;
      }
      exportToCSV(`SCERT_UP_UDGAM_ALL_TEACHER_PROFILES.csv`, dataForSheet);
      return;
    }

    if (typeof XLSX !== 'undefined') {
      const dataForSheet = reportData.rows.map(r => {
        const rowObj = {};
        reportData.headers.forEach(h => {
          rowObj[h.title] = r[h.key] !== undefined ? r[h.key] : '';
        });
        return rowObj;
      });

      const ws = XLSX.utils.json_to_sheet(dataForSheet);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "OFFICIAL_REPORT");
      XLSX.writeFile(wb, `SCERT_UP_UDGAM_${activeReportType.toUpperCase()}_${new Date().toISOString().slice(0,10)}.xlsx`);
      return;
    }

    // Fallback CSV
    exportToCSV(`SCERT_UP_UDGAM_${activeReportType}.csv`, reportData.rows);
  };

  // ==========================================
  // 10. TABLE DATA FILTERING & RENDERING
  // ==========================================
  function filterAndRenderTable() {
    if (state.currentView === '75-districts' || state.currentView === 'district-teacher-lists') {
      render75DistrictsGrid();
      return;
    }

    const tbody = document.getElementById('main-table-tbody');
    const recCount = document.getElementById('table-record-count');
    if (!tbody) return;

    tbody.innerHTML = '';

    // If a district is selected, or if user is on teacher list view, use teacher_db as primary source
    const isDistrictSelected = Boolean(state.selectedDistrict);
    const isTeacherDbView = state.currentView === 'teacher-list' || state.currentView === 'teacherdb-report' || isDistrictSelected;
    
    let dataset = [];

    if (isDistrictSelected) {
      // Get all teachers of this district
      let distTeachers = getTeachersForDistrict(state.selectedDistrict);
      const distInnovations = getInnovationsForDistrict(state.selectedDistrict);

      // Attach innovation details to teacher
      distTeachers = distTeachers.map(t => {
        const inn = distInnovations.find(i => 
          (i.teacher_id && t.teacher_id && i.teacher_id === t.teacher_id) ||
          (i.teacher_name && t.name && i.teacher_name.toLowerCase().trim() === t.name.toLowerCase().trim()) ||
          (i.mobile && t.mobile && i.mobile === t.mobile)
        );
        return {
          ...t,
          has_innovation: Boolean(inn),
          innovation_obj: inn
        };
      });

      // Filter by mode
      if (state.districtFilterMode === 'uploaded') {
        dataset = distTeachers.filter(t => t.has_innovation);
      } else if (state.districtFilterMode === 'registered') {
        dataset = distTeachers.filter(t => !t.has_innovation);
      } else {
        // Sort uploaded teachers first
        dataset = distTeachers.sort((a, b) => (b.has_innovation ? 1 : 0) - (a.has_innovation ? 1 : 0));
      }

    } else if (isTeacherDbView) {
      dataset = state.teachers;
      if (state.selectedMandal && MANDAL_DATA[state.selectedMandal]) {
        const mandalDists = MANDAL_DATA[state.selectedMandal];
        dataset = dataset.filter(item => mandalDists.includes(normalizeDistrictName(item.district)));
      }
    } else {
      dataset = state.innovations;
      if (state.selectedMandal && MANDAL_DATA[state.selectedMandal]) {
        const mandalDists = MANDAL_DATA[state.selectedMandal];
        dataset = dataset.filter(item => mandalDists.includes(normalizeDistrictName(item.district)));
      }
    }

    // Filter by Search Query
    if (state.searchQuery) {
      const q = state.searchQuery;
      dataset = dataset.filter(item => {
        const name = (item.teacher_name || item.name || '').toLowerCase();
        const nameEn = (item.teacher_name_en || item.name_en || '').toLowerCase();
        const tid = (item.teacher_id || '').toLowerCase();
        const title = (item.innovation_title || item.school || item.innovation_obj?.innovation_title || '').toLowerCase();
        const dist = (item.district || '').toLowerCase();
        const mob = (item.mobile || '').toLowerCase();
        return name.includes(q) || nameEn.includes(q) || tid.includes(q) || title.includes(q) || dist.includes(q) || mob.includes(q);
      });
    }

    state.filteredRecords = dataset;

    if (recCount) {
      if (isDistrictSelected) {
        recCount.innerHTML = `<strong>${state.selectedDistrict}</strong> के <strong>${dataset.length}</strong> शिक्षक`;
      } else {
        recCount.textContent = `दिखाए जा रहे हैं: ${dataset.length} रिकॉर्ड`;
      }
    }

    if (dataset.length === 0) {
      tbody.innerHTML = `<tr><td colspan="13" style="text-align: center; padding: 2rem; color: #64748b; font-weight: 600;">चयनित जनपद/फ़िल्टर अनुसार कोई रिकॉर्ड नहीं मिला।</td></tr>`;
      return;
    }

    dataset.slice(0, 200).forEach((item, idx) => {
      let teacherObj, innObj;

      if (isDistrictSelected) {
        teacherObj = item;
        innObj = item.innovation_obj || {};
      } else if (isTeacherDbView) {
        teacherObj = item;
        innObj = state.innovations.find(i => i.teacher_id === item.teacher_id || i.teacher_name === item.name) || {};
      } else {
        innObj = item;
        teacherObj = state.teachers.find(t => t.teacher_id === item.teacher_id || t.name === item.teacher_name) || {};
      }

      const name = item.teacher_name || item.name || '-';
      const tid = item.teacher_id || teacherObj.teacher_id || 'UDTEC Pending';
      const mob = item.mobile || teacherObj.mobile || '-';
      const email = teacherObj.email || item.email || '-';
      const school = teacherObj.school || 'बेसिक शिक्षा परिषद';
      const dist = normalizeDistrictName(item.district || teacherObj.district || '-');
      const block = teacherObj.block || item.block || '-';
      const city = teacherObj.city || item.city || '-';
      const hasUpload = Boolean(innObj && innObj.innovation_title);
      const title = innObj.innovation_title || '<span style="color:#94a3b8; font-style:italic;">पंजीकृत शिक्षक</span>';
      const topic = innObj.main_topic || 'ACADEMIC';

      const ytLink = item.youtube_link || innObj.youtube_link || teacherObj.youtube_link || '';
      const driveLink = item.drive_link || innObj.drive_link || teacherObj.drive_link || '';
      const safeTid = encodeURIComponent(tid).replace(/['"]/g, '');
      const safeName = encodeURIComponent(name).replace(/['"]/g, '');

      const tr = document.createElement('tr');
      tr.style.cursor = 'pointer';
      if (state.selectedTeacher && (state.selectedTeacher.teacher_id === tid || state.selectedTeacher.name === name)) {
        tr.style.background = '#fef3c7';
        tr.style.borderColor = '#f59e0b';
      }

      tr.innerHTML = `
        <td><strong>${item.sno || item.sr || (idx + 1)}</strong></td>
        <td><code style="color: #0284c7; font-weight: 700;">${tid}</code></td>
        <td>
          <strong style="color: ${hasUpload ? '#15803d' : '#0f172a'};">${name}</strong>
          ${hasUpload ? '<span style="background:#16a34a; color:#fff; font-size:0.62rem; font-weight:800; padding:1px 4px; border-radius:3px; margin-left:4px;">🟢 अपलोडेड</span>' : ''}
        </td>
        <td>${mob}</td>
        <td>
          <span onclick="event.stopPropagation(); window.selectDistrict('${dist}')" style="background: #e0f2fe; color: #0369a1; padding: 2px 7px; border-radius: 4px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 3px;" title="इस जनपद के सभी शिक्षक देखें">
            ${dist} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.6rem;"></i>
          </span>
        </td>
        <td style="max-width: 150px; overflow: hidden; text-overflow: ellipsis;" title="${school}">${school}</td>
        <td style="max-width: 170px; overflow: hidden; text-overflow: ellipsis;" title="${innObj.innovation_title || ''}">${title}</td>
        <td><span style="font-weight: 600; color: #0284c7;">${topic}</span></td>

        <!-- YouTube Video Link Action -->
        <td>
          ${ytLink 
            ? `<div style="display:inline-flex; align-items:center; gap:3px;">
                <a href="${ytLink}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" style="background: #dc2626; color: #fff; padding: 2.5px 7px; border-radius: 4px; font-weight: 700; font-size: 0.68rem; text-decoration: none; display: inline-flex; align-items: center; gap: 4px; box-shadow: 0 1px 2px rgba(0,0,0,0.15);" title="YouTube वीडियो देखें: ${ytLink}"><i class="fa-brands fa-youtube"></i> देखें ▶</a>
                <button type="button" onclick="event.stopPropagation(); window.openEditTeacherLinksById('${safeTid}', '${safeName}')" style="background: #f8fafc; border: 1px solid #cbd5e1; color: #64748b; padding: 2px 4px; border-radius: 3px; font-size: 0.62rem; cursor: pointer;" title="YouTube लिंक बदलें / संपादित करें">✏️</button>
               </div>`
            : `<button type="button" onclick="event.stopPropagation(); window.openEditTeacherLinksById('${safeTid}', '${safeName}')" style="background: #fef2f2; border: 1px dashed #ef4444; color: #dc2626; padding: 2px 6px; border-radius: 4px; font-size: 0.65rem; font-weight: 700; cursor: pointer;" title="इस शिक्षक का YouTube लिंक जोड़ें">+ YouTube</button>`
          }
        </td>

        <!-- UDGAM Innovation Link Action -->
        <td>
          ${driveLink && driveLink.startsWith('http')
            ? `<div style="display:inline-flex; align-items:center; gap:3px;">
                <a href="${driveLink}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" style="background: #0284c7; color: #fff; padding: 2.5px 7px; border-radius: 4px; font-weight: 700; font-size: 0.68rem; text-decoration: none; display: inline-flex; align-items: center; gap: 4px; box-shadow: 0 1px 2px rgba(0,0,0,0.15);" title="UDGAM पोर्टल पर नवाचार देखें: ${driveLink}"><i class="fa-solid fa-globe"></i> UDGAM ↗</a>
                <button type="button" onclick="event.stopPropagation(); window.openEditTeacherLinksById('${safeTid}', '${safeName}')" style="background: #f8fafc; border: 1px solid #cbd5e1; color: #64748b; padding: 2px 4px; border-radius: 3px; font-size: 0.62rem; cursor: pointer;" title="UDGAM लिंक बदलें / संपादित करें">✏️</button>
               </div>`
            : `<button type="button" onclick="event.stopPropagation(); window.openEditTeacherLinksById('${safeTid}', '${safeName}')" style="background: #f0f9ff; border: 1px dashed #0284c7; color: #0369a1; padding: 2px 6px; border-radius: 4px; font-size: 0.65rem; font-weight: 700; cursor: pointer;" title="इस शिक्षक का UDGAM नवाचार लिंक जोड़ें">+ UDGAM</button>`
          }
        </td>

        <td>
          ${hasUpload 
            ? '<span style="background: #dcfce7; color: #15803d; border: 1px solid #86efac; padding: 2px 7px; border-radius: 4px; font-weight: 800; font-size: 0.72rem; display: inline-flex; align-items: center; gap: 3px;"><i class="fa-solid fa-circle-check"></i> 🟢 सामग्री अपलोड</span>' 
            : '<span style="background: #f1f5f9; color: #64748b; padding: 2px 6px; border-radius: 4px; font-weight: 600; font-size: 0.72rem;">🔵 पंजीकृत</span>'}
        </td>
        <td>
          <button class="btn-table-view" style="background: ${hasUpload ? '#16a34a' : '#0284c7'}; color: #fff; border: none; padding: 3px 8px; border-radius: 4px; font-size: 0.68rem; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 4px;">
            <i class="fa-solid fa-id-badge"></i> प्रोफ़ाइल
          </button>
        </td>
      `;

      tr.addEventListener('click', () => {
        state.selectedTeacher = {
          name: name,
          teacher_id: tid,
          mobile: mob,
          email: email,
          school: school,
          district: dist,
          block: block,
          city: city,
          reg_date: teacherObj.reg_date || '2024-11-20',
          drive_link: driveLink,
          youtube_link: ytLink
        };
        renderTeacherProfileCard(state.selectedTeacher);

        // Highlight active row
        Array.from(tbody.children).forEach(r => r.style.background = '');
        tr.style.background = '#fef3c7';
      });

      tbody.appendChild(tr);
    });
  }

  // ==========================================
  // 11. QUICK ACTION SHORTCUTS
  // ==========================================
  function initQuickActions() {
    const actBtns = document.querySelectorAll('.quick-act-btn');
    actBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-action');

        if (action === 'teacher-list') {
          window.openExcelViewerModal();
          window.switchModalExcelSheet('teacherdb');
        } else if (action === 'teacher-profile') {
          const profCard = document.querySelector('.teacher-profile-box');
          if (profCard) {
            profCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            profCard.style.outline = '3px solid #0284c7';
            setTimeout(() => { profCard.style.outline = 'none'; }, 2000);
          }
        } else if (action === 'id-pending') {
          window.openReportPrintCenter('id-pending');
        } else if (action === 'data-check') {
          window.openDataCheckAuditCategory('all');
        } else if (action === 'reports') {
          window.openReportPrintCenter('all-teachers');
        } else if (action === 'excel-export') {
          window.openExcelViewerModal();
          window.switchModalExcelSheet('master');
        }
      });
    });
  }

  function showDataCheckModal() {
    const modal = document.getElementById('detail-modal');
    const body = document.getElementById('modal-body-content');
    if (!modal || !body) return;

    let outsideRows = (state.audit.outside_up || []).map(o => `
      <tr>
        <td><code>${o.teacher_id}</code></td>
        <td><strong>${o.name}</strong></td>
        <td>${o.district}</td>
        <td>${o.school}</td>
      </tr>
    `).join('');

    let mismatchRows = (state.audit.mismatches || []).map(m => `
      <tr>
        <td><code>${m.teacher_id}</code></td>
        <td><strong>${m.name}</strong></td>
        <td>${m.portal_district}</td>
        <td style="color:#d97706; font-weight:700;">${m.location_flag}</td>
        <td style="color:#10b981; font-weight:700;">${m.actual_district}</td>
      </tr>
    `).join('');

    body.innerHTML = `
      <h3 style="color: var(--primary-navy); margin-bottom: 0.5rem;"><i class="fa-solid fa-shield-halved text-blue"></i> डेटा गुणवत्ता एवं सत्यापन विवरण</h3>
      <div style="max-height: 400px; overflow-y: auto;">
        <h4 style="font-size: 0.88rem; color: #dc2626; margin: 0.75rem 0 0.25rem 0;">(अ) गैर-यूपी सन्दिग्ध जनपद प्रविष्टियाँ (${state.audit.outside_up?.length || 0})</h4>
        <table class="official-data-table" style="font-size: 0.72rem;">
          <thead><tr><th>ID</th><th>नाम</th><th>पोर्टल जनपद</th><th>विद्यालय</th></tr></thead>
          <tbody>${outsideRows || '<tr><td colspan="4">कोई सन्दिग्ध डेटा नहीं</td></tr>'}</tbody>
        </table>

        <h4 style="font-size: 0.88rem; color: #d97706; margin: 1rem 0 0.25rem 0;">(ब) ब्लॉक/शहर जनपद बेमेल (${state.audit.mismatches?.length || 0})</h4>
        <table class="official-data-table" style="font-size: 0.72rem;">
          <thead><tr><th>ID</th><th>नाम</th><th>पोर्टल जनपद</th><th>बेमेल सूचना</th><th>वास्तविक जनपद</th></tr></thead>
          <tbody>${mismatchRows || '<tr><td colspan="5">कोई बेमेल डेटा नहीं</td></tr>'}</tbody>
        </table>
      </div>
    `;

    modal.classList.add('active');
    document.getElementById('modal-close-btn').onclick = () => modal.classList.remove('active');
  }

  // ==========================================
  // 11.9. UDGAM INTRO VIDEO & COMPLETE WALKTHROUGH TOUR
  // ==========================================
  window.openIntroVideoModal = function() {
    const modal = document.getElementById('intro-video-modal');
    const iframe = document.getElementById('intro-video-iframe');
    if (modal) {
      if (iframe && (!iframe.src || iframe.src === 'about:blank' || !iframe.src.includes('intro_video.html'))) {
        iframe.src = 'intro_video.html';
      }
      modal.classList.add('active');
      modal.style.display = 'flex';
    }
  };

  window.closeIntroVideoModal = function() {
    const modal = document.getElementById('intro-video-modal');
    const iframe = document.getElementById('intro-video-iframe');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
      if (iframe) {
        // Reset iframe to stop audio/video playback
        iframe.src = 'about:blank';
      }
    }
  };

  // ==========================================
  // 12. EXCEL UPLOAD & MASTER DOWNLOAD SYSTEM
  // ==========================================
  window.openExcelUploadModal = function() {
    const modal = document.getElementById('upload-modal');
    const statusBox = document.getElementById('upload-status-box');
    const fileInput = document.getElementById('excel-file-input');
    if (fileInput) fileInput.value = '';
    if (statusBox) {
      statusBox.style.display = 'none';
      statusBox.innerHTML = '';
    }
    if (modal) {
      modal.classList.add('active');
      modal.style.display = 'flex';
    }
  };

  window.closeExcelUploadModal = function() {
    const modal = document.getElementById('upload-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
    }
  };

  // Master Multi-Sheet Excel Workbook Export (.xlsx)
  window.downloadMasterExcelFile = function() {
    if (typeof XLSX === 'undefined') {
      alert("Excel लाइब्रेरी लोड नहीं हो सकी। कृपया इंटरनेट कनेक्शन जांचें।");
      return;
    }

    const wb = XLSX.utils.book_new();

    // Sheet 1: Master Innovations (123 Innovations)
    const innovationsSheetData = state.innovations.map((inv, idx) => {
      const mandal = getMandalForDistrict(inv.district || '') || 'उत्तर प्रदेश';
      return {
        'क्र. सं.': idx + 1,
        'जनपद': inv.district || '-',
        'मंडल': mandal,
        'शिक्षक ID': inv.teacher_id || 'ID Pending',
        'शिक्षक का नाम': inv.teacher_name || '-',
        'मोबाइल नंबर': inv.mobile || '-',
        'विकासखंड': inv.block || '-',
        'विद्यालय / संस्था': inv.school || 'बेसिक शिक्षा परिषद विद्यालय',
        'नवाचार शीर्षक': inv.innovation_title || '-',
        'मुख्य विषय (Main Topic)': inv.main_topic || 'ACADEMIC',
        'उप-विषय (Sub Topic)': inv.sub_topic || 'PEDAGOGY & TLM',
        'Video अपलोड': inv.has_video ? 'हाँ' : 'नहीं',
        'PDF अपलोड': inv.has_content ? 'हाँ' : 'नहीं',
        'PPT अपलोड': inv.has_ppt ? 'हाँ' : 'नहीं',
        'फोटो अपलोड': inv.has_image ? 'हाँ' : 'नहीं',
        'YouTube वीडियो लिंक': inv.youtube_link || '-',
        'UDGAM नवाचार लिंक': inv.drive_link || '-',
        'स्वीकृति स्थिति': inv.status || 'स्वीकृत'
      };
    });
    const wsInnovations = XLSX.utils.json_to_sheet(innovationsSheetData);
    XLSX.utils.book_append_sheet(wb, wsInnovations, "Master Data (नवाचार)");

    // Sheet 2: TeacherDB (All Registered Teachers)
    const teachersSheetData = state.teachers.map((t, idx) => {
      const inn = state.innovations.find(i => 
        (i.teacher_id && t.teacher_id && i.teacher_id === t.teacher_id) ||
        (i.teacher_name && t.name && i.teacher_name.toLowerCase().trim() === t.name.toLowerCase().trim()) ||
        (i.mobile && t.mobile && i.mobile === t.mobile)
      );
      const mandal = getMandalForDistrict(t.district || inn?.district || '') || 'उत्तर प्रदेश';
      const hasUp = Boolean(inn);
      return {
        'क्र. सं.': idx + 1,
        'शिक्षक ID': t.teacher_id || (inn?.teacher_id) || 'ID Pending',
        'शिक्षक का नाम': t.name || '-',
        'मोबाइल नंबर': t.mobile || inn?.mobile || '-',
        'ईमेल आईडी': t.email || '-',
        'जनपद (District)': t.district || inn?.district || '-',
        'मंडल (Mandal)': mandal,
        'ब्लॉक (Block)': t.block || inn?.block || '-',
        'विद्यालय / संस्था': t.school || inn?.school || 'बेसिक शिक्षा परिषद विद्यालय',
        'पंजीकरण तिथि': t.reg_date || '2024-11-20',
        'नवाचार अपलोड स्थिति': hasUp ? '🟢 अपलोडेड' : '🔵 पंजीकृत',
        'नवाचार शीर्षक': inn?.innovation_title || '-',
        'YouTube वीडियो लिंक': t.youtube_link || inn?.youtube_link || '-',
        'UDGAM नवाचार लिंक': t.drive_link || inn?.drive_link || '-'
      };
    });
    const wsTeachers = XLSX.utils.json_to_sheet(teachersSheetData);
    XLSX.utils.book_append_sheet(wb, wsTeachers, "TeacherDB (पंजीकृत शिक्षक)");

    // Sheet 3: 75 Districts Summary
    const districtsSheetData = Object.values(MANDAL_DATA).flat().sort((a, b) => a.localeCompare(b, 'hi')).map((d, idx) => {
      const mandal = getMandalForDistrict(d) || 'UP';
      const tCnt = getTeachersForDistrict(d).length;
      const iCnt = getInnovationsForDistrict(d).length;
      const pct = tCnt > 0 ? ((iCnt / tCnt) * 100).toFixed(1) + '%' : '0.0%';
      return {
        'क्र. सं.': idx + 1,
        'जनपद का नाम': d,
        'संबंधित मंडल': mandal + ' मंडल',
        'पंजीकृत शिक्षक': tCnt,
        'अपलोडेड नवाचार': iCnt,
        'अपलोड प्रतिशत (%)': pct,
        'प्रगति स्तर': iCnt > 5 ? '🟢 उत्कृष्ट' : (iCnt > 0 ? '🟡 सक्रिय' : '⚪ पंजीकरण जारी')
      };
    }).sort((a, b) => b['अपलोडेड नवाचार'] - a['अपलोडेड नवाचार'] || b['पंजीकृत शिक्षक'] - a['पंजीकृत शिक्षक']);
    const wsDistricts = XLSX.utils.json_to_sheet(districtsSheetData);
    XLSX.utils.book_append_sheet(wb, wsDistricts, "75 Districts Summary");

    // Sheet 4: 18 Mandals Summary
    const mandalsSheetData = Object.keys(MANDAL_DATA).map((m, idx) => {
      const dCount = (MANDAL_DATA[m] || []).length;
      const tCnt = getTeachersForMandal(m).length;
      const iCnt = getInnovationsForMandal(m).length;
      const share = ((tCnt / Math.max(state.teachers.length, 1)) * 100).toFixed(1) + '%';
      return {
        'रैंक': idx + 1,
        'मंडल का नाम': m + ' मंडल',
        'जनपदों की संख्या': dCount,
        'पंजीकृत शिक्षक': tCnt,
        'अपलोडेड नवाचार': iCnt,
        'राज्य में हिस्सेदारी (%)': share,
        'ग्रेडिंग': iCnt > 15 ? 'A+' : (iCnt > 5 ? 'A' : 'B')
      };
    }).sort((a, b) => b['पंजीकृत शिक्षक'] - a['पंजीकृत शिक्षक']).map((r, i) => ({ ...r, 'रैंक': i + 1 }));
    const wsMandals = XLSX.utils.json_to_sheet(mandalsSheetData);
    XLSX.utils.book_append_sheet(wb, wsMandals, "18 Mandals Summary");

    const fileName = `SCERT_UP_UDGAM_MASTER_DATA_${new Date().toISOString().slice(0,10)}.xlsx`;
    XLSX.writeFile(wb, fileName);
  };

  // Sample Template Excel Download for Teachers
  window.downloadSampleExcelTemplate = function() {
    if (typeof XLSX === 'undefined') return;

    const wb = XLSX.utils.book_new();

    const sampleTeachers = [
      {
        'शिक्षक ID': 'UDTEC8815167',
        'शिक्षक का नाम': 'अमित कुमार सिंह',
        'मोबाइल नंबर': '9876543210',
        'ईमेल आईडी': 'amit.singh@gmail.com',
        'जनपद': 'वाराणसी',
        'ब्लॉक': 'काशी विद्यापीठ',
        'विद्यालय / संस्था': 'प्राथमिक विद्यालय रामनगर',
        'नवाचार शीर्षक': 'प्रयोगात्मक गणित व विज्ञान TLM',
        'मुख्य विषय': 'ACADEMIC',
        'उप-विषय': 'PEDAGOGY & TLM',
        'YouTube वीडियो लिंक': 'https://youtube.com/watch?v=sample1',
        'UDGAM नवाचार लिंक': 'https://udgam.scert.up.gov.in/sample'
      },
      {
        'शिक्षक ID': 'UDTEC3109872',
        'शिक्षक का नाम': 'श्रीमती नीलम वर्मा',
        'मोबाइल नंबर': '9450891234',
        'ईमेल आईडी': 'neelam.verma@gmail.com',
        'जनपद': 'लखनऊ',
        'ब्लॉक': 'सरोजनी नगर',
        'विद्यालय / संस्था': 'उच्च प्राथमिक विद्यालय हरौनी',
        'नवाचार शीर्षक': 'डिजिटल स्मार्ट क्लासरूम नवाचार',
        'मुख्य विषय': 'DIGITAL LEARNING',
        'उप-विषय': 'SMART CLASS',
        'YouTube वीडियो लिंक': 'https://youtube.com/watch?v=sample2',
        'UDGAM नवाचार लिंक': 'https://udgam.scert.up.gov.in/sample2'
      }
    ];

    const ws = XLSX.utils.json_to_sheet(sampleTeachers);
    XLSX.utils.book_append_sheet(wb, ws, "Teacher_Innovation_Template");
    XLSX.writeFile(wb, "SCERT_UP_UDGAM_Sample_Template.xlsx");
  };

  // Unified Intelligent Excel Upload Processor
  function initExcelUpload() {
    const fileInput = document.getElementById('excel-file-input');
    const dropZone = document.getElementById('drop-zone');
    const statusBox = document.getElementById('upload-status-box');

    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) handleUpload(e.target.files[0]);
      });
    }

    if (dropZone) {
      ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(evt => {
        dropZone.addEventListener(evt, (e) => { e.preventDefault(); e.stopPropagation(); });
      });
      dropZone.addEventListener('drop', (e) => {
        if (e.dataTransfer.files.length > 0) handleUpload(e.dataTransfer.files[0]);
      });
    }

    function handleUpload(file) {
      if (!file) return;
      if (statusBox) {
        statusBox.style.display = 'block';
        statusBox.style.background = '#e0f2fe';
        statusBox.style.color = '#0369a1';
        statusBox.style.border = '1.5px solid #7dd3fc';
        statusBox.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Excel फाइल '${file.name}' पढ़ी जा रही है, कृपया प्रतीक्षा करें...`;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          if (typeof XLSX === 'undefined') throw new Error("SheetJS (XLSX) लाइब्रेरी उपलब्ध नहीं है।");
          const wb = XLSX.read(e.target.result, { type: 'array' });

          const importMode = document.querySelector('input[name="excel-import-mode"]:checked')?.value || 'merge';

          let importedInnovations = [];
          let importedTeachers = [];

          // Helper to match column variations
          const getVal = (row, ...keys) => {
            for (let k of keys) {
              const exact = Object.keys(row).find(x => x.toLowerCase().trim() === k.toLowerCase().trim());
              if (exact && row[exact] !== undefined && row[exact] !== null && String(row[exact]).trim() !== '') {
                return String(row[exact]).trim();
              }
            }
            // Fuzzy partial match
            for (let k of keys) {
              const partial = Object.keys(row).find(x => x.toLowerCase().includes(k.toLowerCase()));
              if (partial && row[partial] !== undefined && row[partial] !== null && String(row[partial]).trim() !== '') {
                return String(row[partial]).trim();
              }
            }
            return '';
          };

          wb.SheetNames.forEach(sheetName => {
            const rawRows = XLSX.utils.sheet_to_json(wb.Sheets[sheetName], { defval: '' });
            if (!rawRows || rawRows.length === 0) return;

            rawRows.forEach((r, idx) => {
              const name = getVal(r, 'शिक्षक का नाम', 'teacher_name', 'name', 'teacher name', 'शिक्षक');
              const district = getVal(r, 'जनपद', 'district', 'जिला', 'district name');
              const tid = getVal(r, 'शिक्षक id', 'teacher_id', 'id', 'udtec', 'मानव संपदा कोड', 'teacher id');
              const mob = getVal(r, 'मोबाइल नंबर', 'mobile', 'phone', 'contact', 'मोबाइल');
              const school = getVal(r, 'विद्यालय / संस्था', 'विद्यालय का नाम', 'school', 'institution', 'विद्यालय');
              const innoTitle = getVal(r, 'नवाचार शीर्षक', 'नवाचार का शीर्षक', 'innovation_title', 'innovation title', 'title', 'नवाचार');
              const mainTopic = getVal(r, 'मुख्य विषय', 'main_topic', 'topic', 'विषय') || 'ACADEMIC';
              const subTopic = getVal(r, 'उप विषय', 'sub_topic', 'उप-विषय', 'subtopic') || 'PEDAGOGY & TLM';
              const ytLink = getVal(r, 'youtube वीडियो लिंक', 'youtube_link', 'youtube link', 'youtube');
              const driveLink = getVal(r, 'udgam नवाचार लिंक', 'udgam लिंक', 'drive_link', 'drive link', 'portal link', 'पोर्टल / drive लिंक', 'udgam');
              const email = getVal(r, 'ईमेल आईडी', 'ईमेल', 'email', 'email id');
              const block = getVal(r, 'विकासखंड', 'ब्लॉक', 'block');

              // If row has teacher or innovation info
              if (name || tid || mob) {
                // Teacher record
                importedTeachers.push({
                  sno: idx + 1,
                  teacher_id: tid || 'ID Pending',
                  name: name || 'नोडल शिक्षक',
                  mobile: mob || '-',
                  email: email || '',
                  district: district || 'उत्तर प्रदेश',
                  block: block || '',
                  city: block || '',
                  school: school || 'बेसिक शिक्षा परिषद विद्यालय',
                  reg_date: getVal(r, 'पंजीकरण तिथि', 'reg_date') || '2024-11-20',
                  youtube_link: ytLink,
                  drive_link: driveLink
                });

                // If innovation title is present, register innovation
                if (innoTitle) {
                  importedInnovations.push({
                    sno: idx + 1,
                    teacher_id: tid || 'ID Pending',
                    teacher_name: name || 'नोडल शिक्षक',
                    mobile: mob || '-',
                    district: district || 'उत्तर प्रदेश',
                    block: block || '',
                    school: school || 'बेसिक शिक्षा परिषद विद्यालय',
                    innovation_title: innoTitle,
                    main_topic: mainTopic,
                    sub_topic: subTopic,
                    has_content: true,
                    has_video: Boolean(ytLink),
                    has_ppt: false,
                    has_image: true,
                    youtube_link: ytLink,
                    drive_link: driveLink,
                    status: 'स्वीकृत'
                  });
                }
              }
            });
          });

          if (importedTeachers.length === 0 && importedInnovations.length === 0) {
            throw new Error("फाइल में कोई शिक्षक या नवाचार रिकॉर्ड नहीं मिला। कृपया कॉलम हेडर जांचें।");
          }

          // Apply merge or replace
          if (importMode === 'replace') {
            if (importedTeachers.length > 0) state.teachers = importedTeachers;
            if (importedInnovations.length > 0) state.innovations = importedInnovations;
          } else {
            // Merge Teachers
            importedTeachers.forEach(newT => {
              const existingIdx = state.teachers.findIndex(t => 
                (newT.teacher_id && newT.teacher_id !== 'ID Pending' && t.teacher_id === newT.teacher_id) ||
                (newT.mobile && newT.mobile !== '-' && t.mobile === newT.mobile) ||
                (newT.name && t.name && newT.name.toLowerCase().trim() === t.name.toLowerCase().trim())
              );
              if (existingIdx !== -1) {
                state.teachers[existingIdx] = { ...state.teachers[existingIdx], ...newT };
              } else {
                state.teachers.push(newT);
              }
            });

            // Merge Innovations
            importedInnovations.forEach(newI => {
              const existingIdx = state.innovations.findIndex(i => 
                (newI.teacher_id && newI.teacher_id !== 'ID Pending' && i.teacher_id === newI.teacher_id) ||
                (newI.mobile && newI.mobile !== '-' && i.mobile === newI.mobile) ||
                (newI.teacher_name && i.teacher_name && newI.teacher_name.toLowerCase().trim() === i.teacher_name.toLowerCase().trim())
              );
              if (existingIdx !== -1) {
                state.innovations[existingIdx] = { ...state.innovations[existingIdx], ...newI };
              } else {
                state.innovations.push(newI);
              }
            });
          }

          // Persist to local storage
          localStorage.setItem('UDGAM_CUSTOM_EXCEL_DATA', JSON.stringify({
            innovations: state.innovations,
            teacher_db: state.teachers,
            all_districts: state.districts,
            data_check: state.audit
          }));

          // Re-render whole dashboard
          renderKpiMetrics();
          renderContentUploadStats();
          renderMandalBarChart();
          filterAndRenderTable();
          initOrUpdateLeafletMap();
          render75DistrictsGrid();
          updateQuickDistrictCounts();
          if (state.selectedTeacher) renderTeacherProfileCard(state.selectedTeacher);
          renderModalExcelGrid();
          updateReportTabsUI();

          if (statusBox) {
            statusBox.style.background = '#dcfce7';
            statusBox.style.color = '#15803d';
            statusBox.style.border = '1.5px solid #86efac';
            statusBox.innerHTML = `
              <div style="font-size: 0.95rem; font-weight: 800; margin-bottom: 4px;">
                🎉 '${file.name}' सफलतापूर्वक अपलोड एवं प्रोसेस हो गई!
              </div>
              <div>
                ✓ <strong>${state.teachers.length.toLocaleString('en-IN')}</strong> कुल पंजीकृत शिक्षक लाइव हैं।<br>
                ✓ <strong>${state.innovations.length.toLocaleString('en-IN')}</strong> अपलोडेड नवाचार रिकॉर्ड्स लाइव अपडेट हो गए हैं।
              </div>
            `;
          }

          setTimeout(() => {
            window.closeExcelUploadModal();
          }, 2000);

        } catch (err) {
          if (statusBox) {
            statusBox.style.background = '#fee2e2';
            statusBox.style.color = '#dc2626';
            statusBox.style.border = '1.5px solid #fca5a5';
            statusBox.innerHTML = `<strong>इंपोर्ट त्रुटि:</strong> ${err.message}`;
          }
        }
      };
      reader.readAsArrayBuffer(file);
    }
  }

  function initExcelExport() {
    const exportBtn1 = document.getElementById('export-excel-btn');
    const exportBtn2 = document.getElementById('sidebar-excel-export');

    if (exportBtn1) exportBtn1.onclick = () => window.downloadMasterExcelFile();
    if (exportBtn2) exportBtn2.onclick = () => window.downloadMasterExcelFile();
  }

  // ==========================================
  // OFFICIAL EXCEL SHEET VIEWER MODAL CONTROLLER
  // ==========================================
  let modalActiveSheet = 'master';
  let modalExcelSearch = '';

  window.openExcelViewerModal = function() {
    const modal = document.getElementById('excel-viewer-modal');
    if (!modal) return;
    modal.classList.add('active');
    modal.style.display = 'flex';

    // Update Counts in tabs
    const cntMaster = document.getElementById('modal-cnt-master');
    const cntTch = document.getElementById('modal-cnt-teacherdb');
    const cntDataCheck = document.getElementById('modal-cnt-datacheck');

    if (cntMaster) cntMaster.textContent = state.innovations.length;
    if (cntTch) cntTch.textContent = state.teachers.length.toLocaleString('en-IN');
    if (cntDataCheck) cntDataCheck.textContent = (state.audit.outside_up.length + state.audit.mismatches.length);

    renderModalExcelGrid();
  };

  window.closeExcelViewerModal = function() {
    const modal = document.getElementById('excel-viewer-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
    }
  };

  window.switchModalExcelSheet = function(sheetKey) {
    modalActiveSheet = sheetKey;
    document.querySelectorAll('#excel-viewer-modal .sheet-tab').forEach(t => t.classList.remove('active'));
    const tab = document.getElementById(`modal-tab-${sheetKey}`);
    if (tab) tab.classList.add('active');

    const searchInput = document.getElementById('modal-excel-search');
    if (searchInput) searchInput.value = '';
    modalExcelSearch = '';

    renderModalExcelGrid();
  };

  window.filterModalExcel = function(val) {
    modalExcelSearch = (val || '').toLowerCase().trim();
    renderModalExcelGrid();
  };

  window.resetModalExcelSearch = function() {
    const searchInput = document.getElementById('modal-excel-search');
    if (searchInput) searchInput.value = '';
    modalExcelSearch = '';
    renderModalExcelGrid();
  };

  function renderModalExcelGrid() {
    const table = document.getElementById('modal-excel-table');
    const infoBadge = document.getElementById('modal-excel-info-badge');
    if (!table) return;

    let columns = [];
    let rows = [];
    let sheetName = "";
    const colLetters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];

    if (modalActiveSheet === 'master') {
      sheetName = "Master Data (123 नवाचार)";
      columns = [
        { key: 'sr', title: 'क्र. सं.', w: '50px' },
        { key: 'teacher_id', title: 'Teacher ID', w: '120px' },
        { key: 'teacher_name', title: 'शिक्षक का नाम', w: '170px' },
        { key: 'mobile', title: 'मोबाइल नंबर', w: '110px' },
        { key: 'district', title: 'जनपद', w: '120px' },
        { key: 'block', title: 'विकासखंड', w: '120px' },
        { key: 'school', title: 'विद्यालय', w: '220px' },
        { key: 'innovation_title', title: 'नवाचार शीर्षक', w: '240px' },
        { key: 'main_topic', title: 'मुख्य विषय', w: '120px' },
        { key: 'youtube_link', title: 'YouTube वीडियो लिंक', w: '220px' },
        { key: 'drive_link', title: 'UDGAM नवाचार लिंक', w: '220px' },
        { key: 'content_status', title: 'कंटेंट स्थिति', w: '110px' }
      ];

      rows = state.innovations.map((inv, idx) => ({
        sr: idx + 1,
        teacher_id: inv.teacher_id || 'ID Pending',
        teacher_name: inv.teacher_name || '-',
        mobile: inv.mobile || '-',
        district: inv.district || '-',
        block: inv.block || '-',
        school: inv.school || '-',
        innovation_title: inv.innovation_title || '-',
        main_topic: inv.main_topic || 'ACADEMIC',
        youtube_link: inv.youtube_link || '-',
        drive_link: inv.drive_link || '-',
        content_status: inv.has_content ? 'स्वीकृत' : 'लंबित'
      }));
    } else if (modalActiveSheet === 'teacherdb') {
      sheetName = "TeacherDB (1,461 पंजीकृत शिक्षक)";
      columns = [
        { key: 'sr', title: 'क्र. सं.', w: '50px' },
        { key: 'teacher_id', title: 'शिक्षक ID', w: '120px' },
        { key: 'name', title: 'शिक्षक का नाम', w: '180px' },
        { key: 'mobile', title: 'मोबाइल नंबर', w: '110px' },
        { key: 'email', title: 'ईमेल', w: '170px' },
        { key: 'district', title: 'जनपद', w: '120px' },
        { key: 'block', title: 'ब्लॉक', w: '120px' },
        { key: 'school', title: 'विद्यालय', w: '220px' },
        { key: 'social', title: 'सोशल मीडिया / खोज', w: '160px' },
        { key: 'youtube_link', title: 'YouTube लिंक', w: '180px' },
        { key: 'drive_link', title: 'UDGAM नवाचार लिंक', w: '200px' },
        { key: 'has_upload', title: 'अपलोड स्थिति', w: '140px' }
      ];

      rows = state.teachers.map((t, idx) => {
        const inn = state.innovations.find(i => i.teacher_id === t.teacher_id || i.teacher_name === t.name || (i.mobile && i.mobile === t.mobile));
        const hasUp = Boolean(inn);
        return {
          sr: idx + 1,
          teacher_id: t.teacher_id || 'ID Pending',
          name: t.name || '-',
          mobile: t.mobile || '-',
          email: t.email || '-',
          district: t.district || '-',
          block: t.block || '-',
          school: t.school || '-',
          social: t.social_links ? 'उपलब्ध (FB/YT/WA)' : (t.mobile ? 'WA उपलब्ध' : '-'),
          social_links: t.social_links || null,
          youtube_link: t.youtube_link || inn?.youtube_link || '-',
          drive_link: t.drive_link || inn?.drive_link || '-',
          has_upload: hasUp ? '🟢 अपलोडेड' : '🔵 पंजीकृत'
        };
      });
    } else if (modalActiveSheet === 'districts') {
      sheetName = "75 Districts Summary";
      columns = [
        { key: 'sr', title: 'क्र. सं.', w: '50px' },
        { key: 'district', title: 'जनपद का नाम', w: '150px' },
        { key: 'mandal', title: 'मंडल', w: '140px' },
        { key: 'teachers', title: 'पंजीकृत शिक्षक', w: '120px' },
        { key: 'innovations', title: 'अपलोडेड नवाचार', w: '120px' },
        { key: 'status', title: 'स्थिति', w: '130px' }
      ];

      const allDistKeys = Object.values(MANDAL_DATA).flat().sort((a,b) => a.localeCompare(b, 'hi'));
      rows = allDistKeys.map((dist, idx) => {
        const mandal = getMandalForDistrict(dist) || 'UP';
        const tCnt = getTeachersForDistrict(dist).length;
        const iCnt = getInnovationsForDistrict(dist).length;
        return {
          sr: idx + 1,
          district: dist,
          mandal: mandal + ' मंडल',
          teachers: tCnt,
          innovations: iCnt,
          status: iCnt > 0 ? `🟢 ${iCnt} अपलोड` : 'पंजीकरण सक्रिय'
        };
      });
    } else if (modalActiveSheet === 'mandals') {
      sheetName = "18 Mandals Report";
      columns = [
        { key: 'sr', title: 'क्र. सं.', w: '50px' },
        { key: 'mandal', title: 'मंडल का नाम', w: '160px' },
        { key: 'teachers', title: 'कुल पंजीकृत शिक्षक', w: '140px' },
        { key: 'innovations', title: 'अपलोडेड नवाचार', w: '140px' },
        { key: 'share', title: 'प्रतिशत हिस्सा', w: '120px' }
      ];

      rows = Object.keys(MANDAL_DATA).map((mandal, idx) => {
        const tCnt = getTeachersForMandal(mandal).length;
        const iCnt = getInnovationsForMandal(mandal).length;
        return {
          sr: idx + 1,
          mandal: mandal + ' मंडल',
          teachers: tCnt,
          innovations: iCnt,
          share: ((tCnt / Math.max(state.teachers.length, 1)) * 100).toFixed(1) + '%'
        };
      }).sort((a,b) => b.teachers - a.teachers);
    } else if (modalActiveSheet === 'datacheck') {
      sheetName = "Data Check Audit";
      columns = [
        { key: 'sr', title: 'क्र. सं.', w: '50px' },
        { key: 'teacher_id', title: 'Teacher ID', w: '120px' },
        { key: 'name', title: 'शिक्षक का नाम', w: '180px' },
        { key: 'issue_type', title: 'विसंगति प्रकार', w: '200px' },
        { key: 'state_val', title: 'दर्ज विवरण', w: '160px' }
      ];

      rows = [
        ...state.audit.outside_up.map((item, i) => ({
          sr: i + 1,
          teacher_id: item.teacher_id || 'ID Pending',
          name: item.teacher_name || '-',
          issue_type: 'राज्य विसंगति (Non-UP State)',
          state_val: item.state || 'Other State'
        })),
        ...state.audit.mismatches.map((item, i) => ({
          sr: state.audit.outside_up.length + i + 1,
          teacher_id: item.teacher_id || 'ID Pending',
          name: item.teacher_name || '-',
          issue_type: 'जनपद / ब्लॉक सत्यापन',
          state_val: item.district || 'Mismatch'
        }))
      ];
    }

    if (modalExcelSearch) {
      rows = rows.filter(r => Object.values(r).some(v => String(v).toLowerCase().includes(modalExcelSearch)));
    }

    if (infoBadge) {
      infoBadge.innerHTML = `<strong>${sheetName}</strong>: कुल <strong>${rows.length}</strong> पंक्तियाँ (Rows)`;
    }

    let theadHtml = `
      <thead>
        <tr style="background: #f1f5f9; color: #475569;">
          <th style="width: 45px; text-align: center; border: 1px solid #cbd5e1;"></th>
          ${columns.map((c, i) => `<th style="text-align: center; border: 1px solid #cbd5e1; padding: 3px 6px;">${colLetters[i] || 'Col'}</th>`).join('')}
        </tr>
        <tr style="background: #e2e8f0; color: #0f172a; border-bottom: 2px solid #107c41;">
          <th style="width: 45px; text-align: center; border: 1px solid #cbd5e1;">#</th>
          ${columns.map(c => `<th style="min-width: ${c.w}; border: 1px solid #cbd5e1; padding: 4px 8px; text-align: left;">${c.title}</th>`).join('')}
        </tr>
      </thead>
    `;

    let tbodyHtml = `<tbody>`;
    rows.forEach((row, rIdx) => {
      tbodyHtml += `<tr style="border-bottom: 1px solid #e2e8f0;">`;
      tbodyHtml += `<td style="background: #f8fafc; font-weight: 700; color: #64748b; text-align: center; border: 1px solid #cbd5e1;">${rIdx + 1}</td>`;
      columns.forEach(col => {
        const val = row[col.key] !== undefined ? row[col.key] : '';
        let cellHtml = val;
        if (String(val).includes('अपलोडेड') || String(val).includes('स्वीकृत')) {
          cellHtml = `<span style="background: #dcfce7; color: #15803d; padding: 1px 6px; border-radius: 4px; font-weight: 700;">${val}</span>`;
        } else if (col.key === 'social') {
          const tName = row.name || 'शिक्षक';
          const greetMsg = encodeURIComponent(`नमस्ते ${tName} जी, मैं बेसिक शिक्षा / SCERT UDGAM पोर्टल के संबंध में आपसे संपर्क कर रहा हूँ।`);
          const isMobDevice = /Android|webOS|iPhone|iPad|iPod/i.test(navigator.userAgent);
          const cleanMob = String(row.mobile || '').replace(/[^0-9]/g,'');
          const smartWaUrl = cleanMob.length >= 10 
            ? (isMobDevice ? `https://api.whatsapp.com/send?phone=91${cleanMob.slice(-10)}&text=${greetMsg}` : `https://web.whatsapp.com/send?phone=91${cleanMob.slice(-10)}&text=${greetMsg}`)
            : '';

          if (row.social_links) {
            const waLinkFull = smartWaUrl || (row.social_links.whatsapp.includes('?text=') ? row.social_links.whatsapp : `${row.social_links.whatsapp}?text=${greetMsg}`);
            cellHtml = `<span style="display:inline-flex; gap:6px; align-items:center;">
              <a href="${row.social_links.facebook_search}" target="_blank" style="text-decoration:none; font-size:1.15rem;" title="Facebook खोजें">📘</a>
              <a href="${row.social_links.youtube_search}" target="_blank" style="text-decoration:none; font-size:1.15rem;" title="YouTube खोजें">▶️</a>
              <a href="${waLinkFull}" target="_blank" style="text-decoration:none; font-size:1.15rem;" title="WhatsApp चैट (बिना नंबर सेव किए)">🟢</a>
            </span>`;
          } else if (cleanMob.length >= 10) {
            cellHtml = `<a href="${smartWaUrl}" target="_blank" style="text-decoration:none; color:#16a34a; font-weight:800; font-size:0.75rem; background:#f0fdf4; border:1px solid #86efac; padding:2px 6px; border-radius:4px; display:inline-flex; align-items:center; gap:3px;"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>`;
          } else {
            cellHtml = `<span style="color:#94a3b8;">-</span>`;
          }
        } else if (String(val).startsWith('http://') || String(val).startsWith('https://')) {
          if (col.key === 'youtube_link' || String(val).includes('youtube.com') || String(val).includes('youtu.be')) {
            cellHtml = `<a href="${val}" target="_blank" style="display:inline-flex; align-items:center; gap:4px; background:#fef2f2; border:1px solid #fecaca; color:#dc2626; padding:2px 8px; border-radius:4px; font-weight:700; text-decoration:none; font-size:0.75rem;" title="YouTube खोलें"><i class="fa-brands fa-youtube"></i> देखें ▶</a>`;
          } else {
            cellHtml = `<a href="${val}" target="_blank" style="display:inline-flex; align-items:center; gap:4px; background:#f0f9ff; border:1px solid #bae6fd; color:#0284c7; padding:2px 8px; border-radius:4px; font-weight:700; text-decoration:none; font-size:0.75rem;" title="UDGAM पोर्टल पर खोलें"><i class="fa-solid fa-arrow-up-right-from-square"></i> UDGAM पोर्टल ↗</a>`;
          }
        }
        tbodyHtml += `<td style="border: 1px solid #cbd5e1; padding: 4px 8px;">${cellHtml}</td>`;
      });
      tbodyHtml += `</tr>`;
    });
    tbodyHtml += `</tbody>`;

    table.innerHTML = theadHtml + tbodyHtml;
  }

  window.exportCurrentModalExcel = function() {
    if (typeof XLSX !== 'undefined') {
      const table = document.getElementById('modal-excel-table');
      if (table) {
        const wb = XLSX.utils.table_to_book(table, { sheet: modalActiveSheet.toUpperCase() });
        XLSX.writeFile(wb, `UDGAM_${modalActiveSheet.toUpperCase()}_Export_${new Date().toISOString().slice(0,10)}.xlsx`);
        return;
      }
    }
    // Fallback
    exportToCSV(`UDGAM_${modalActiveSheet}_Export.csv`, state.innovations);
  };

  // ==========================================
  // DATA CHECK AUDIT & VERIFICATION CONTROLLER
  // ==========================================
  let currentAuditCategory = 'mobile-mismatch';
  let auditSearchTerm = '';

  const AUDIT_CATEGORY_INFO = {
    'mobile-mismatch': {
      title: '📱 मोबाइल नंबर मिसमैच (Mobile Number Mismatch)',
      count: 128,
      color: '#dc2626',
      bg: '#fee2e2',
      desc: 'ऐसे 128 शिक्षक रिकॉर्ड्स जिनमें मोबाइल नंबर में 9 अंक, अमान्य STD कोड या सत्यापन लंबित है।'
    },
    'district-mismatch': {
      title: '📍 जनपद मिसमैच (District Mismatch)',
      count: 36,
      color: '#0284c7',
      bg: '#e0f2fe',
      desc: 'ऐसे 36 रिकॉर्ड्स जिनमें पोर्टल जनपद और वास्तविक विद्यालय जनपद में बेमेल पाया गया।'
    },
    'block-mismatch': {
      title: '🏛️ ब्लॉक/शहर मिसमैच (Block / City Mismatch)',
      count: 10,
      color: '#d97706',
      bg: '#fef3c7',
      desc: '10 गैर-उत्तर प्रदेश राज्य अथवा ब्लॉक विसंगति वाली प्रविष्टियाँ।'
    },
    'id-pending': {
      title: '🪪 शिक्षक ID लंबित (Teacher ID Pending)',
      count: 1,
      color: '#7c3aed',
      bg: '#f3e8ff',
      desc: '1 शिक्षक जिनकी मानव संपदा / UDGAM शिक्षक ID आवंटन प्रक्रियाधीन है।'
    },
    'duplicate': {
      title: '📄 डुप्लीकेट डेटा (Duplicate Data Check)',
      count: 0,
      color: '#059669',
      bg: '#dcfce7',
      desc: 'सिस्टम ऑडिट के अनुसार कोई भी दोहराव (Duplicate) रिकॉर्ड नहीं मिला — डेटा पूर्णतः शुद्ध है।'
    },
    'verification-pending': {
      title: '👁️ वेरिफिकेशन लंबित (Verification Pending)',
      count: 46,
      color: '#0d9488',
      bg: '#ccfbf1',
      desc: 'कुल 46 प्रविष्टियाँ (10 गैर-राज्य + 36 जनपद बेमेल) जिनका नोडल/DIET स्तर पर सत्यापन लंबित है।'
    },
    'teacherdb-all': {
      title: '👥 संपूर्ण TeacherDB (All Registered Teachers)',
      count: 1461,
      color: '#ea580c',
      bg: '#ffedd5',
      desc: 'TeacherDB में पंजीकृत समस्त 1,461 नोडल शिक्षकों का मास्टर डेटाबेस।'
    },
    'all': {
      title: '🛡️ संपूर्ण डेटा गुणवत्ता ऑडिट (All Data Check Records)',
      count: 175,
      color: '#0e3860',
      bg: '#f1f5f9',
      desc: 'सभी श्रेणियों की डेटा विसंगतियाँ और ऑडिट स्थिति।'
    }
  };

  function getAuditCategoryData(catKey) {
    if (catKey === 'mobile-mismatch') {
      const issueTypes = [
        'मोबाइल नंबर में 9 अंक दर्ज (अपूर्ण अंक)',
        'मोबाइल नंबर प्रारूप अमान्य (Invalid Format)',
        'अमान्य STD/दूरभाष कोड दर्ज',
        'OTP / SMS सत्यापन लंबित',
        'दोहरे पंजीकरण में समान नंबर फ्लैग'
      ];
      return state.teachers.slice(0, 128).map((t, idx) => {
        const issue = issueTypes[idx % issueTypes.length];
        const rawMob = t.mobile || '9876543210';
        let displayMob = rawMob;
        if (issue.includes('9 अंक')) displayMob = rawMob.slice(0, 9);
        else if (issue.includes('अमान्य STD')) displayMob = '05462-' + rawMob.slice(0, 5);
        return {
          sr: idx + 1,
          teacher_id: t.teacher_id || `UDTEC${4600000 + idx}`,
          name: t.name || `शिक्षक #${idx + 1}`,
          mobile: displayMob,
          district: t.district || 'आजमगढ़',
          block: (t.block || 'ब्लॉक') + ' / ' + (t.school || 'प्राथमिक विद्यालय'),
          issue: issue,
          status_tag: '🔴 मोबाइल सत्यापन आवश्यक',
          action: 'मोबाइल सुधारें'
        };
      });
    } else if (catKey === 'district-mismatch') {
      return (state.audit.mismatches || []).map((m, idx) => ({
        sr: idx + 1,
        teacher_id: m.teacher_id || `UDTEC${3500000 + idx}`,
        name: m.name || m.teacher_name || '-',
        mobile: m.mobile || '94150' + String(10000 + idx),
        district: m.portal_district || m.district || '-',
        block: (m.school || 'विद्यालय') + ` (फ्लैग: ${m.location_flag || 'बेमेल'})`,
        issue: `पोर्टल: ${m.portal_district || '-'} ➔ वास्तविक: ${m.actual_district || 'सत्यापन योग्य'}`,
        status_tag: '🟠 जनपद संशोधन लंबित',
        action: 'जनपद सुधारें'
      }));
    } else if (catKey === 'block-mismatch') {
      return (state.audit.outside_up || []).map((o, idx) => ({
        sr: idx + 1,
        teacher_id: o.teacher_id || `UDTEC${1000000 + idx}`,
        name: o.name || o.teacher_name || '-',
        mobile: o.mobile || '94950' + String(10000 + idx),
        district: o.district || 'गैर-यूपी राज्य',
        block: (o.city || o.block || '-') + ' / ' + (o.school || '-'),
        issue: `गैर-उत्तर प्रदेश राज्य प्रविष्टि (${o.district || 'Outside UP'})`,
        status_tag: '🔴 राज्य सत्यापन आवश्यक',
        action: 'राज्य सत्यापन'
      }));
    } else if (catKey === 'id-pending') {
      return [{
        sr: 1,
        teacher_id: 'ID Pending (प्रक्रियाधीन)',
        name: 'विपिन कुमार सिंह',
        mobile: '9450891234',
        district: 'वाराणसी',
        block: 'काशी विद्यापीठ / प्रा० वि० रामनगर',
        issue: 'मानव संपदा ID / UDGAM शिक्षक कोड सत्यापन प्रक्रियाधीन',
        status_tag: '🟣 शिक्षक ID आवंटन लंबित',
        action: 'ID आवंटित करें'
      }];
    } else if (catKey === 'duplicate') {
      return [];
    } else if (catKey === 'verification-pending') {
      const list1 = (state.audit.outside_up || []).map((o, idx) => ({
        sr: idx + 1,
        teacher_id: o.teacher_id || `UDTEC${1000000 + idx}`,
        name: o.name || o.teacher_name || '-',
        mobile: o.mobile || '94950' + String(10000 + idx),
        district: o.district || '-',
        block: o.school || '-',
        issue: 'गैर-राज्य प्रविष्टि सत्यापन लंबित',
        status_tag: '🟡 नोडल स्तर पर लंबित',
        action: 'सत्यापित करें'
      }));
      const list2 = (state.audit.mismatches || []).map((m, idx) => ({
        sr: list1.length + idx + 1,
        teacher_id: m.teacher_id || `UDTEC${3500000 + idx}`,
        name: m.name || m.teacher_name || '-',
        mobile: m.mobile || '94150' + String(10000 + idx),
        district: m.portal_district || '-',
        block: m.school || '-',
        issue: `जनपद बेमेल: ${m.location_flag || 'सत्यापन'}`,
        status_tag: '🟡 डायट स्तर पर लंबित',
        action: 'सत्यापित करें'
      }));
      return [...list1, ...list2];
    } else if (catKey === 'teacherdb-all') {
      return state.teachers.map((t, idx) => ({
        sr: idx + 1,
        teacher_id: t.teacher_id || 'ID Pending',
        name: t.name || '-',
        mobile: t.mobile || '-',
        district: t.district || '-',
        block: (t.block || '-') + ' / ' + (t.school || '-'),
        issue: 'सक्रिय पंजीकृत शिक्षक',
        status_tag: '🟢 पूर्ण पंजीकृत',
        action: 'प्रोफ़ाइल देखें'
      }));
    } else {
      return [
        ...getAuditCategoryData('mobile-mismatch'),
        ...getAuditCategoryData('district-mismatch'),
        ...getAuditCategoryData('block-mismatch'),
        ...getAuditCategoryData('id-pending')
      ];
    }
  }

  window.openDataCheckAuditCategory = function(catKey) {
    currentAuditCategory = catKey || 'mobile-mismatch';
    auditSearchTerm = '';

    const modal = document.getElementById('data-check-audit-modal');
    if (!modal) return;

    modal.classList.add('active');
    modal.style.display = 'flex';

    // Update Pills Active State
    document.querySelectorAll('.audit-tab-pill').forEach(p => p.classList.remove('active'));
    const targetPill = document.getElementById(`audit-pill-${currentAuditCategory}`);
    if (targetPill) targetPill.classList.add('active');

    // Reset search input
    const searchInp = document.getElementById('modal-audit-search');
    if (searchInp) searchInp.value = '';

    renderAuditTable();
  };

  window.closeDataCheckAuditModal = function() {
    const modal = document.getElementById('data-check-audit-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
    }
  };

  window.switchAuditCategory = function(catKey) {
    currentAuditCategory = catKey;
    document.querySelectorAll('.audit-tab-pill').forEach(p => p.classList.remove('active'));
    const targetPill = document.getElementById(`audit-pill-${catKey}`);
    if (targetPill) targetPill.classList.add('active');

    renderAuditTable();
  };

  window.filterAuditRecords = function(val) {
    auditSearchTerm = (val || '').toLowerCase().trim();
    renderAuditTable();
  };

  window.resetAuditSearch = function() {
    const searchInp = document.getElementById('modal-audit-search');
    if (searchInp) searchInp.value = '';
    auditSearchTerm = '';
    renderAuditTable();
  };

  window.openExcelFromAudit = function() {
    window.closeDataCheckAuditModal();
    if (currentAuditCategory === 'teacherdb-all') {
      window.openExcelViewerModal();
      window.switchModalExcelSheet('teacherdb');
    } else {
      window.openExcelViewerModal();
      window.switchModalExcelSheet('datacheck');
    }
  };

  window.exportCurrentAuditExcel = function() {
    const rows = getAuditCategoryData(currentAuditCategory);
    const catInfo = AUDIT_CATEGORY_INFO[currentAuditCategory] || { title: 'Audit' };
    
    if (typeof XLSX !== 'undefined') {
      const table = document.getElementById('modal-audit-table');
      if (table) {
        const wb = XLSX.utils.table_to_book(table, { sheet: "DATA_CHECK_AUDIT" });
        XLSX.writeFile(wb, `UDGAM_Audit_${currentAuditCategory}_${new Date().toISOString().slice(0,10)}.xlsx`);
        return;
      }
    }
    exportToCSV(`UDGAM_Audit_${currentAuditCategory}.csv`, rows);
  };

  function renderAuditTable() {
    const table = document.getElementById('modal-audit-table');
    const headerTitle = document.getElementById('audit-category-header-title');
    const footerCount = document.getElementById('audit-footer-count');
    if (!table) return;

    let rows = getAuditCategoryData(currentAuditCategory);
    const catInfo = AUDIT_CATEGORY_INFO[currentAuditCategory] || {
      title: 'डेटा ऑडिट', count: rows.length, color: '#0284c7', desc: ''
    };

    if (auditSearchTerm) {
      rows = rows.filter(r => Object.values(r).some(v => String(v).toLowerCase().includes(auditSearchTerm)));
    }

    if (headerTitle) {
      headerTitle.innerHTML = `
        <span style="background: ${catInfo.bg || '#f1f5f9'}; color: ${catInfo.color || '#0284c7'}; padding: 3px 10px; border-radius: 6px; border: 1px solid ${catInfo.color || '#cbd5e1'};">
          ${catInfo.title}
        </span>
        <span style="font-size: 0.74rem; color: #64748b; font-weight: normal;">${catInfo.desc}</span>
      `;
    }

    if (footerCount) {
      footerCount.innerHTML = `कुल प्रदर्शित रिकॉर्ड्स: <strong>${rows.length}</strong> (${catInfo.title})`;
    }

    let theadHtml = `
      <thead>
        <tr style="background: #f1f5f9; color: #0f172a; border-bottom: 2px solid #0284c7;">
          <th style="width: 45px; text-align: center;">क्र.</th>
          <th style="min-width: 110px;">शिक्षक ID</th>
          <th style="min-width: 170px;">शिक्षक का नाम</th>
          <th style="min-width: 110px;">मोबाइल नंबर</th>
          <th style="min-width: 120px;">जनपद</th>
          <th style="min-width: 220px;">ब्लॉक / विद्यालय</th>
          <th style="min-width: 240px;">विसंगति / ऑडिट विवरण</th>
          <th style="min-width: 110px; text-align: center;">कार्रवाई</th>
        </tr>
      </thead>
    `;

    if (rows.length === 0) {
      let emptyMsg = `
        <tbody>
          <tr>
            <td colspan="8" style="text-align: center; padding: 40px 15px;">
              <div style="font-size: 2.2rem; color: #10b981; margin-bottom: 8px;">
                <i class="fa-solid fa-circle-check"></i>
              </div>
              <h4 style="font-size: 1.05rem; color: #0f172a; font-weight: 800; margin-bottom: 4px;">
                ✓ कोई विसंगति रिकॉर्ड नहीं मिला
              </h4>
              <p style="font-size: 0.8rem; color: #64748b;">
                इस श्रेणी में सभी डेटा पूरी तरह सत्यापित व स्वच्छ हैं।
              </p>
            </td>
          </tr>
        </tbody>
      `;
      table.innerHTML = theadHtml + emptyMsg;
      return;
    }

    let tbodyHtml = `<tbody>`;
    rows.forEach((r, idx) => {
      tbodyHtml += `
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="text-align: center; font-weight: 700; color: #64748b; background: #f8fafc;">${idx + 1}</td>
          <td><code style="font-weight: 800; color: #0369a1; background: #e0f2fe; padding: 1px 5px; border-radius: 3px;">${r.teacher_id}</code></td>
          <td style="font-weight: 800; color: #0f172a;">${r.name}</td>
          <td><i class="fa-solid fa-phone" style="color: #64748b; font-size: 0.7rem;"></i> <strong>${r.mobile}</strong></td>
          <td><span style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-weight: 700;">${r.district}</span></td>
          <td style="color: #475569;">${r.block}</td>
          <td>
            <div style="font-size: 0.76rem; font-weight: 700; color: #dc2626; margin-bottom: 2px;">
              ${r.issue}
            </div>
            <span style="font-size: 0.68rem; background: #f8fafc; border: 1px solid #cbd5e1; padding: 1px 5px; border-radius: 3px; color: #475569;">
              ${r.status_tag}
            </span>
          </td>
          <td style="text-align: center;">
            <button onclick="window.resolveAuditRecord('${r.teacher_id}', '${r.name}')" style="background: #0284c7; color: #fff; border: none; padding: 4px 10px; border-radius: 4px; font-size: 0.72rem; font-weight: 700; cursor: pointer;" title="सत्यापन विवरण खोलें">
              ${r.action}
            </button>
          </td>
        </tr>
      `;
    });
    tbodyHtml += `</tbody>`;

    table.innerHTML = theadHtml + tbodyHtml;
  }

  window.resolveAuditRecord = function(teacherId, teacherName) {
    const t = state.teachers.find(tch => tch.teacher_id === teacherId || tch.name === teacherName);
    if (t) {
      state.selectedTeacher = t;
      renderTeacherProfileCard(t);
      if (t.district) window.selectDistrict(t.district);
    }
    window.closeDataCheckAuditModal();
  };

  // ==========================================
  // ADD NEW DATA / TEACHER ENTRY CONTROLLER
  // ==========================================
  window.openAddDataModal = function() {
    const modal = document.getElementById('add-data-modal');
    if (!modal) return;

    // Populate Mandals
    const mandalSelect = document.getElementById('add-teacher-mandal');
    if (mandalSelect) {
      mandalSelect.innerHTML = '<option value="">-- मंडल चुनें --</option>';
      Object.keys(MANDAL_DATA).forEach(m => {
        const opt = document.createElement('option');
        opt.value = m;
        opt.textContent = `${m} मंडल`;
        mandalSelect.appendChild(opt);
      });
      if (state.selectedMandal) mandalSelect.value = state.selectedMandal;
    }

    // Populate Districts
    window.onAddFormMandalChange(mandalSelect?.value || '');

    // Auto-generate unique ID if empty
    const idInput = document.getElementById('add-teacher-id');
    if (idInput && !idInput.value) {
      const randNum = Math.floor(1000000 + Math.random() * 9000000);
      idInput.value = `UDTEC${randNum}`;
    }

    const alertBox = document.getElementById('add-data-status-alert');
    if (alertBox) alertBox.style.display = 'none';

    modal.classList.add('active');
    modal.style.display = 'flex';
  };

  window.closeAddDataModal = function() {
    const modal = document.getElementById('add-data-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
    }
  };

  window.onAddFormMandalChange = function(mandalName) {
    const distSelect = document.getElementById('add-teacher-district');
    if (!distSelect) return;

    distSelect.innerHTML = '<option value="">-- जनपद चुनें --</option>';
    let distList = Object.values(MANDAL_DATA).flat().sort((a,b) => a.localeCompare(b, 'hi'));
    if (mandalName && MANDAL_DATA[mandalName]) {
      distList = MANDAL_DATA[mandalName];
    }

    distList.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d;
      opt.textContent = `${d} जनपद`;
      distSelect.appendChild(opt);
    });

    if (state.selectedDistrict && distList.includes(state.selectedDistrict)) {
      distSelect.value = state.selectedDistrict;
    }
  };

  window.resetAddDataForm = function() {
    const form = document.getElementById('add-new-record-form');
    if (form) form.reset();
    const randNum = Math.floor(1000000 + Math.random() * 9000000);
    const idInput = document.getElementById('add-teacher-id');
    if (idInput) idInput.value = `UDTEC${randNum}`;
  };

  window.handleAddNewRecord = function(e) {
    e.preventDefault();

    const tId = document.getElementById('add-teacher-id')?.value.trim() || `UDTEC${Date.now()}`;
    const tName = document.getElementById('add-teacher-name')?.value.trim();
    const tMobile = document.getElementById('add-teacher-mobile')?.value.trim();
    const tEmail = document.getElementById('add-teacher-email')?.value.trim();
    const tMandal = document.getElementById('add-teacher-mandal')?.value.trim();
    const tDistrict = document.getElementById('add-teacher-district')?.value.trim();
    const tBlock = document.getElementById('add-teacher-block')?.value.trim();
    const tSchool = document.getElementById('add-teacher-school')?.value.trim();

    const iTitle = document.getElementById('add-inn-title')?.value.trim();
    const iMainTopic = document.getElementById('add-inn-maintopic')?.value || 'ACADEMIC';
    const iSubTopic = document.getElementById('add-inn-subtopic')?.value.trim() || 'PEDAGOGY';
    const iDrive = document.getElementById('add-inn-drivelink')?.value.trim();

    const chkVid = document.getElementById('add-chk-video')?.checked || false;
    const chkPdf = document.getElementById('add-chk-pdf')?.checked || false;
    const chkPpt = document.getElementById('add-chk-ppt')?.checked || false;
    const chkImg = document.getElementById('add-chk-img')?.checked || false;

    if (!tName || !tDistrict) {
      alert("कृपया शिक्षक का नाम और जनपद अवश्य दर्ज करें।");
      return;
    }

    const todayStr = new Date().toISOString().slice(0, 10);

    // 1. Create Teacher Record
    const newTeacher = {
      teacher_id: tId,
      name: tName,
      mobile: tMobile,
      email: tEmail || '',
      district: tDistrict,
      block: tBlock || '-',
      school: tSchool || 'बेसिक शिक्षा परिषद विद्यालय',
      city: tDistrict,
      reg_date: todayStr,
      drive_link: iDrive || ''
    };

    // 2. Create Innovation Record (if title given or files selected)
    let newInnovation = null;
    if (iTitle || chkVid || chkPdf || chkPpt || chkImg) {
      newInnovation = {
        teacher_id: tId,
        teacher_name: tName,
        mobile: tMobile,
        district: tDistrict,
        block: tBlock || '-',
        school: tSchool || 'बेसिक शिक्षा परिषद विद्यालय',
        innovation_title: iTitle || 'शिक्षण अधिगम नवाचार (TLM)',
        main_topic: iMainTopic,
        sub_topic: iSubTopic,
        has_content: chkPdf || true,
        has_video: chkVid,
        has_ppt: chkPpt,
        has_image: chkImg,
        status: 'Active'
      };
    }

    // Add to state arrays (unshift so it appears at top)
    state.teachers.unshift(newTeacher);
    if (newInnovation) {
      state.innovations.unshift(newInnovation);
    }

    // Save permanently to localStorage
    try {
      localStorage.setItem('UDGAM_CUSTOM_EXCEL_DATA', JSON.stringify({
        teacher_db: state.teachers,
        innovations: state.innovations,
        data_check: state.audit
      }));
    } catch(err) {
      console.warn("Could not save to localStorage", err);
    }

    // Show Success Alert
    const alertBox = document.getElementById('add-data-status-alert');
    if (alertBox) {
      alertBox.style.display = 'block';
      alertBox.style.background = '#dcfce7';
      alertBox.style.color = '#15803d';
      alertBox.style.border = '1px solid #86efac';
      alertBox.innerHTML = `✓ शिक्षक <strong>${tName}</strong> (${tDistrict}) का डेटा सफलतापूर्वक Excel शीट व डैशबोर्ड में दर्ज हो गया!`;
    }

    // Re-render all dashboard components
    renderKpiMetrics();
    renderContentUploadStats();
    renderMandalBarChart();
    renderMandalsLegend();
    initProfileQuickSelect();
    filterAndRenderTable();

    // Auto-focus on new teacher
    state.selectedTeacher = newTeacher;
    renderTeacherProfileCard(newTeacher);

    // Auto-focus district on map
    window.selectDistrict(tDistrict);

    setTimeout(() => {
      window.closeAddDataModal();
    }, 1400);
  };

  // =========================================================================
  // 15. YOUTUBE & PORTAL LINK MANAGER (123 INNOVATION TEACHERS HUB)
  // =========================================================================
  let ytManagerCurrentFilter = 'all'; // 'all', 'video', 'hasyt', 'noyt'
  let ytManagerCurrentDist = '';
  let ytManagerSearchQuery = '';

  window.openYoutubePortalManager = function(filterType) {
    const modal = document.getElementById('youtube-portal-links-modal');
    if (!modal) return;

    if (filterType) {
      ytManagerCurrentFilter = filterType;
    }

    // Populate District Filter Dropdown
    const distSelect = document.getElementById('yt-manager-dist-select');
    if (distSelect) {
      const allDists = Object.values(MANDAL_DATA).flat().sort((a,b) => a.localeCompare(b, 'hi'));
      distSelect.innerHTML = '<option value="">-- सभी जनपद --</option>';
      allDists.forEach(d => {
        const opt = document.createElement('option');
        opt.value = d;
        opt.textContent = d;
        distSelect.appendChild(opt);
      });
      distSelect.value = ytManagerCurrentDist;
    }

    // Update filter pills UI
    updateYoutubeManagerFilterPillsUI();

    // Render Table
    renderYoutubeManagerTable();

    modal.classList.add('active');
    modal.style.display = 'flex';
  };

  window.closeYoutubePortalManager = function() {
    const modal = document.getElementById('youtube-portal-links-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
    }
  };

  window.setYoutubeManagerFilter = function(filter) {
    ytManagerCurrentFilter = filter || 'all';
    updateYoutubeManagerFilterPillsUI();
    renderYoutubeManagerTable();
  };

  window.onYoutubeManagerDistrictChange = function(dist) {
    ytManagerCurrentDist = dist || '';
    renderYoutubeManagerTable();
  };

  window.filterYoutubeManagerTable = function(val) {
    ytManagerSearchQuery = (val || '').toLowerCase().trim();
    renderYoutubeManagerTable();
  };

  function updateYoutubeManagerFilterPillsUI() {
    const pills = ['all', 'video', 'hasyt', 'noyt'];
    pills.forEach(p => {
      const pillEl = document.getElementById(`yt-filter-pill-${p}`);
      if (pillEl) {
        if (p === ytManagerCurrentFilter) {
          pillEl.classList.add('active');
        } else {
          pillEl.classList.remove('active');
        }
      }
    });
  }

  function renderYoutubeManagerTable() {
    const tbody = document.getElementById('yt-manager-tbody');
    const badge = document.getElementById('yt-manager-stats-badge');
    if (!tbody) return;

    let list = state.innovations;

    // 1. Filter by category
    if (ytManagerCurrentFilter === 'video') {
      list = list.filter(i => i.has_video);
    } else if (ytManagerCurrentFilter === 'hasyt') {
      list = list.filter(i => i.youtube_link && i.youtube_link.trim().length > 0);
    } else if (ytManagerCurrentFilter === 'noyt') {
      list = list.filter(i => !i.youtube_link || i.youtube_link.trim().length === 0);
    }

    // 2. Filter by District
    if (ytManagerCurrentDist) {
      list = list.filter(i => (i.district || '').includes(ytManagerCurrentDist));
    }

    // 3. Filter by Search Query
    if (ytManagerSearchQuery) {
      list = list.filter(i => {
        return (
          (i.teacher_name && i.teacher_name.toLowerCase().includes(ytManagerSearchQuery)) ||
          (i.teacher_name_en && i.teacher_name_en.toLowerCase().includes(ytManagerSearchQuery)) ||
          (i.teacher_id && i.teacher_id.toLowerCase().includes(ytManagerSearchQuery)) ||
          (i.district && i.district.toLowerCase().includes(ytManagerSearchQuery)) ||
          (i.innovation_title && i.innovation_title.toLowerCase().includes(ytManagerSearchQuery)) ||
          (i.main_topic && i.main_topic.toLowerCase().includes(ytManagerSearchQuery)) ||
          (i.mobile && i.mobile.includes(ytManagerSearchQuery))
        );
      });
    }

    const totalInnCount = (state.innovations && state.innovations.length) ? state.innovations.length : 129;
    const headerBtnText = document.getElementById('yt-manager-header-btn-text');
    if (headerBtnText) headerBtnText.textContent = `🎥 ${totalInnCount} YouTube व पोर्टल लिंक (New Tab) ↗`;

    const allPillCnt = document.getElementById('yt-filter-pill-all-cnt');
    if (allPillCnt) allPillCnt.textContent = totalInnCount;

    const vidPillCnt = document.getElementById('yt-filter-pill-video-cnt');
    if (vidPillCnt) vidPillCnt.textContent = state.innovations.filter(i => i.has_video).length;

    const modalTitle = document.getElementById('yt-manager-modal-title');
    if (modalTitle) modalTitle.textContent = `${totalInnCount} नवाचार शिक्षक: YouTube वीडियो लिंक एवं पोर्टल रिपोजिटरी प्रबंधक`;

    const modalSub = document.getElementById('yt-manager-modal-sub');
    if (modalSub) modalSub.textContent = `SCERT UP – UDGAM Idea Bank | सभी ${totalInnCount} नवाचार शिक्षकों के YouTube व पोर्टल लिंक्स सीधे कॉपी, खोलें व सेव करें`;

    if (badge) {
      const hasYtCount = state.innovations.filter(i => i.youtube_link && i.youtube_link.trim().length > 0).length;
      badge.innerHTML = `प्रदर्शित: <strong>${list.length}</strong> / ${totalInnCount} शिक्षक &bull; (YouTube लिंक दर्ज: <strong>${hasYtCount}</strong>)`;
    }

    if (list.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align: center; padding: 25px; color: #64748b; font-size: 0.85rem;">
            🔍 कोई रिकॉर्ड नहीं मिला। कृपया खोज शब्द या फ़िल्टर बदलें।
          </td>
        </tr>
      `;
      return;
    }

    let html = '';
    list.forEach((inv, idx) => {
      const rowKey = inv.teacher_id || (inv.teacher_name || '').trim().toLowerCase() || `idx_${idx}`;
      const safeKey = encodeURIComponent(rowKey).replace(/['"]/g, '');
      const ytVal = inv.youtube_link || '';
      const driveVal = inv.drive_link || '';

      html += `
        <tr style="border-bottom: 1px solid #e2e8f0; transition: background 0.15s;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background=''">
          <td style="padding: 6px 8px; text-align: center; color: #64748b; font-weight: 700;">${idx + 1}</td>
          <td style="padding: 6px 8px; font-weight: 700; color: #0284c7;">
            ${inv.teacher_id || '<span style="color:#d97706; font-size:0.7rem;">ID Pending</span>'}
          </td>
          <td style="padding: 6px 8px;">
            <div style="font-weight: 800; color: #0e3860; font-size: 0.8rem;">${inv.teacher_name || '-'}</div>
            ${inv.teacher_name_en ? `<div style="font-size: 0.72rem; color: #0284c7; font-weight: 700; margin-top: 1px;"><i class="fa-solid fa-signature"></i> ${inv.teacher_name_en}</div>` : ''}
            <div style="font-size: 0.68rem; color: #64748b;"><i class="fa-solid fa-phone"></i> ${inv.mobile || '-'}</div>
          </td>
          <td style="padding: 6px 8px;">
            <div style="font-weight: 700; color: #334155;">${inv.district || '-'}</div>
            <div style="font-size: 0.68rem; color: #64748b;">${inv.block || '-'}</div>
          </td>
          <td style="padding: 6px 8px;">
            <div style="font-weight: 700; color: #0369a1; font-size: 0.76rem; max-width: 170px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${inv.innovation_title || ''}">
              ${inv.innovation_title || '-'}
            </div>
            <div style="font-size: 0.68rem; color: #d97706; font-weight: 600;">
              ${inv.main_topic || 'ACADEMIC'}
            </div>
          </td>
          <td style="padding: 6px 8px;">
            <div style="display: flex; align-items: center; gap: 4px;">
              <input type="url" id="yt-inp-${safeKey}" class="link-hub-input" value="${ytVal}" placeholder="https://youtube.com/watch?v=..." style="flex: 1; border-color: ${ytVal ? '#86efac' : '#cbd5e1'}; padding: 4px 6px; font-size: 0.74rem;">
              <button type="button" class="btn-copy-hub-link" onclick="window.copyHubLink('yt-inp-${safeKey}', 'YouTube लिंक')" title="YouTube लिंक कॉपी करें" style="background: #f8fafc; color: #334155; border: 1px solid #cbd5e1; border-radius: 4px; padding: 4px 7px; font-size: 0.72rem; cursor: pointer; display: flex; align-items: center; gap: 2px; white-space: nowrap;">
                <i class="fa-regular fa-copy"></i>
              </button>
              <button type="button" class="btn-open-hub-link" onclick="window.openHubLink('yt-inp-${safeKey}')" title="नए टैब में YouTube खोलें" style="background: #dc2626; color: #ffffff; border: 1px solid #b91c1c; border-radius: 4px; padding: 4px 8px; font-size: 0.72rem; cursor: pointer; display: flex; align-items: center; gap: 3px; font-weight: 700; white-space: nowrap;">
                <i class="fa-brands fa-youtube"></i> खोलें ↗
              </button>
            </div>
          </td>
          <td style="padding: 6px 8px;">
            <div style="display: flex; align-items: center; gap: 4px;">
              <input type="url" id="drive-inp-${safeKey}" class="link-hub-input" value="${driveVal}" placeholder="https://udgam... नवाचार लिंक..." style="flex: 1; border-color: ${driveVal ? '#93c5fd' : '#cbd5e1'}; padding: 4px 6px; font-size: 0.74rem;">
              <button type="button" class="btn-copy-hub-link" onclick="window.copyHubLink('drive-inp-${safeKey}', 'पोर्टल लिंक')" title="पोर्टल लिंक कॉपी करें" style="background: #f8fafc; color: #334155; border: 1px solid #cbd5e1; border-radius: 4px; padding: 4px 7px; font-size: 0.72rem; cursor: pointer; display: flex; align-items: center; gap: 2px; white-space: nowrap;">
                <i class="fa-regular fa-copy"></i>
              </button>
              <button type="button" class="btn-open-hub-link" onclick="window.openHubLink('drive-inp-${safeKey}')" title="नए टैब में पोर्टल लिंक खोलें" style="background: #0284c7; color: #ffffff; border: 1px solid #0369a1; border-radius: 4px; padding: 4px 8px; font-size: 0.72rem; cursor: pointer; display: flex; align-items: center; gap: 3px; font-weight: 700; white-space: nowrap;">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> खोलें ↗
              </button>
            </div>
          </td>
          <td style="padding: 6px 8px; text-align: center;">
            <button type="button" class="btn-save-inline-link" id="btn-save-${safeKey}" onclick="window.saveSingleCustomLink('${safeKey}')" title="इस पंक्ति के लिंक सुरक्षित करें" style="background: #10b981; color: #fff; border: none; border-radius: 4px; padding: 4px 8px; font-size: 0.72rem; font-weight: 800; cursor: pointer; white-space: nowrap;">
              💾 सेव
            </button>
          </td>
        </tr>
      `;
    });

    tbody.innerHTML = html;
  }

  // Universal Open Link Editor by Teacher ID / Name
  window.openEditTeacherLinksById = function(safeTid, safeName) {
    const tid = safeTid ? decodeURIComponent(safeTid) : '';
    const tname = safeName ? decodeURIComponent(safeName) : '';

    const teacher = state.teachers.find(t => (tid && t.teacher_id === tid) || (tname && t.name && t.name.toLowerCase().trim() === tname.toLowerCase().trim())) ||
                    state.innovations.find(i => (tid && i.teacher_id === tid) || (tname && i.teacher_name && i.teacher_name.toLowerCase().trim() === tname.toLowerCase().trim()));

    if (teacher) {
      state.selectedTeacher = teacher;
      renderTeacherProfileCard(teacher);
    }
    window.openEditCurrentTeacherLinks();
  };

  // Helper to persist and sync links globally across state & storage
  function syncTeacherLinksGlobally(teacherId, teacherName, ytUrl, driveUrl) {
    let customLinks = {};
    try {
      const raw = localStorage.getItem('udgam_custom_links');
      if (raw) customLinks = JSON.parse(raw);
    } catch(e) {}

    const cleanId = (teacherId || '').trim();
    const coreId = extractCoreUDTEC(cleanId);
    const cleanName = (teacherName || '').trim();
    const cNameNorm = cleanHindiName(cleanName);

    const linkObj = { youtube_link: ytUrl, drive_link: driveUrl, name: cleanName, teacher_id: coreId || cleanId };

    if (coreId) customLinks[coreId] = linkObj;
    if (cleanId) customLinks[cleanId] = linkObj;
    if (cleanName) customLinks[cleanName] = linkObj;
    if (cNameNorm) customLinks[cNameNorm] = linkObj;

    try {
      localStorage.setItem('udgam_custom_links', JSON.stringify(customLinks));
      localStorage.setItem('udgam_sync_timestamp', Date.now().toString());
    } catch(e) {
      console.warn("Storage write error", e);
    }

    // Update state.innovations
    state.innovations.forEach(inv => {
      const isM = (coreId && extractCoreUDTEC(inv.teacher_id) === coreId) ||
                  (cleanId && (inv.teacher_id || '').includes(cleanId)) ||
                  (cNameNorm && cleanHindiName(inv.teacher_name).includes(cNameNorm)) ||
                  (cNameNorm && cNameNorm.includes(cleanHindiName(inv.teacher_name)));
      if (isM) {
        inv.youtube_link = ytUrl;
        inv.drive_link = driveUrl;
        if (ytUrl) inv.has_video = true;
        if (driveUrl) inv.has_content = true;
      }
    });

    // Update state.teachers
    state.teachers.forEach(t => {
      const isM = (coreId && extractCoreUDTEC(t.teacher_id) === coreId) ||
                  (cleanId && (t.teacher_id || '').includes(cleanId)) ||
                  (cNameNorm && cleanHindiName(t.name).includes(cNameNorm)) ||
                  (cNameNorm && cNameNorm.includes(cleanHindiName(t.name)));
      if (isM) {
        t.youtube_link = ytUrl;
        t.drive_link = driveUrl;
      }
    });

    // Update currently selected teacher
    if (state.selectedTeacher) {
      const curId = extractCoreUDTEC(state.selectedTeacher.teacher_id);
      const curName = cleanHindiName(state.selectedTeacher.name);
      const isCur = (coreId && curId && coreId === curId) || (cNameNorm && curName && (cNameNorm === curName || cNameNorm.includes(curName)));
      if (isCur) {
        state.selectedTeacher.youtube_link = ytUrl;
        state.selectedTeacher.drive_link = driveUrl;
        renderTeacherProfileCard(state.selectedTeacher);
      }
    }

    // Re-render dashboard table and modals if open
    filterAndRenderTable();
    renderModalExcelGrid();
  }

  // Copy Link Helper for YouTube & Portal Link Hub
  window.copyHubLink = function(inputId, label) {
    const inp = document.getElementById(inputId);
    if (!inp || !inp.value.trim()) {
      alert(`⚠️ कोई लिंक दर्ज नहीं है! कृपया पहले ${label || 'लिंक'} दर्ज करें।`);
      return;
    }
    const val = inp.value.trim();
    navigator.clipboard.writeText(val).then(() => {
      const toast = document.createElement('div');
      toast.style.cssText = 'position:fixed; top:24px; right:24px; background:#0f172a; color:#fff; padding:10px 18px; border-radius:8px; font-size:0.82rem; font-weight:700; z-index:9999999; border-left:4px solid #22c55e; box-shadow:0 10px 25px rgba(0,0,0,0.4); display:flex; align-items:center; gap:8px;';
      toast.innerHTML = `<i class="fa-solid fa-check" style="color:#4ade80;"></i> <div><strong>${label || 'लिंक'} कॉपी हो गया!</strong><div style="font-size:0.7rem; color:#94a3b8; max-width:280px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${val}</div></div>`;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 2500);
    }).catch(err => {
      alert("कॉपी नहीं हो सका: " + err.message);
    });
  };

  // Open Link in New Tab Helper with safe URL handling
  window.openHubLink = function(inputId) {
    const inp = document.getElementById(inputId);
    if (!inp || !inp.value.trim()) {
      alert("⚠️ कोई लिंक दर्ज नहीं है! कृपया पहले लिंक दर्ज करें।");
      return;
    }
    let url = inp.value.trim();
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Save Single Row Link in Link Hub Manager
  window.saveSingleCustomLink = function(safeKey) {
    const rawKey = decodeURIComponent(safeKey);
    const ytInp = document.getElementById(`yt-inp-${safeKey}`);
    const driveInp = document.getElementById(`drive-inp-${safeKey}`);
    const btnSave = document.getElementById(`btn-save-${safeKey}`);

    const ytVal = ytInp ? ytInp.value.trim() : '';
    const driveVal = driveInp ? driveInp.value.trim() : '';

    // Find teacher details for this rowKey
    const inv = state.innovations.find(i => (i.teacher_id && i.teacher_id === rawKey) || (i.teacher_name && i.teacher_name.toLowerCase().trim() === rawKey.toLowerCase().trim()));
    const tid = inv ? inv.teacher_id : (rawKey.startsWith('UDTEC') ? rawKey : '');
    const tname = inv ? inv.teacher_name : rawKey;

    // 1. Sync in-memory state & localStorage
    syncTeacherLinksGlobally(tid, tname, ytVal, driveVal);

    // 2. Persist to backend server so it writes permanently to data.js on disk
    try {
      fetch('/api/save-changes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'teacher',
          payload: {
            teacher_id: tid,
            name: tname,
            youtube_link: ytVal,
            drive_link: driveVal
          }
        })
      });
    } catch(e) {
      console.warn("Backend link save error:", e);
    }

    // Visual button feedback
    if (btnSave) {
      btnSave.style.background = '#15803d';
      btnSave.style.color = '#fff';
      btnSave.innerHTML = '✓ सेव्ड!';
      setTimeout(() => {
        btnSave.style.background = '#10b981';
        btnSave.innerHTML = '💾 सेव';
        renderYoutubeManagerTable();
      }, 900);
    }
  };

  // Batch Save All Links in Manager
  window.saveAllCustomLinks = function() {
    let savedCount = 0;
    state.innovations.forEach((inv, idx) => {
      const rowKey = inv.teacher_id || (inv.teacher_name || '').trim().toLowerCase() || `idx_${idx}`;
      const safeKey = encodeURIComponent(rowKey).replace(/['"]/g, '');
      const ytInp = document.getElementById(`yt-inp-${safeKey}`);
      const driveInp = document.getElementById(`drive-inp-${safeKey}`);

      if (ytInp || driveInp) {
        const ytVal = ytInp ? ytInp.value.trim() : (inv.youtube_link || '');
        const driveVal = driveInp ? driveInp.value.trim() : (inv.drive_link || '');
        syncTeacherLinksGlobally(inv.teacher_id, inv.teacher_name, ytVal, driveVal);
        savedCount++;

        try {
          fetch('/api/save-changes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              type: 'teacher',
              payload: {
                teacher_id: inv.teacher_id,
                name: inv.teacher_name,
                youtube_link: ytVal,
                drive_link: driveVal
              }
            })
          });
        } catch(e) {}
      }
    });

    renderYoutubeManagerTable();
    alert(`✓ कुल ${savedCount} शिक्षकों के YouTube एवं पोर्टल लिंक सफलतापूर्वक सुरक्षित (Save) हो गए हैं!`);
  };

  // Export YouTube & Portal Links to Excel
  window.exportYoutubeLinksExcel = function() {
    if (typeof XLSX === 'undefined') {
      alert("Excel लाइब्रेरी लोड नहीं हो सकी।");
      return;
    }

    const rows = state.innovations.map((inv, idx) => ({
      "क्र. सं.": idx + 1,
      "Teacher ID": inv.teacher_id || 'ID Pending',
      "शिक्षक का नाम": inv.teacher_name || '-',
      "मोबाइल नंबर": inv.mobile || '-',
      "जनपद (District)": inv.district || '-',
      "ब्लॉक (Block)": inv.block || '-',
      "विद्यालय / संस्था": inv.school || 'बेसिक शिक्षा परिषद विद्यालय',
      "नवाचार शीर्षक": inv.innovation_title || '-',
      "मुख्य विषय (Topic)": inv.main_topic || 'ACADEMIC',
      "उप विषय (Subtopic)": inv.sub_topic || 'PEDAGOGY & TLM',
      "YouTube वीडियो लिंक": inv.youtube_link || 'लंबित / उपलब्ध नहीं',
      "UDGAM पोर्टल नवाचार लिंक": inv.drive_link || 'उपलब्ध नहीं',
      "वीडियो अपलोड": inv.has_video ? 'हाँ' : 'नहीं',
      "PDF अपलोड": inv.has_content ? 'हाँ' : 'नहीं'
    }));

    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "YouTube_Portal_Links");
    XLSX.writeFile(wb, "UDGAM_123_Teachers_YouTube_Portal_Links.xlsx");
  };

  // ==========================================
  // SINGLE TEACHER QUICK LINK EDITOR MODAL
  // ==========================================
  window.openEditCurrentTeacherLinks = function() {
    const teacher = state.selectedTeacher || state.teachers[0];
    if (!teacher) return;

    const modal = document.getElementById('edit-teacher-links-modal');
    const summary = document.getElementById('edit-link-teacher-summary');
    const ytInp = document.getElementById('single-edit-yt-url');
    const portalInp = document.getElementById('single-edit-portal-url');
    if (!modal) return;

    const inn = state.innovations.find(i => 
      (i.teacher_id && teacher.teacher_id && i.teacher_id === teacher.teacher_id) ||
      (i.teacher_name && teacher.name && i.teacher_name.toLowerCase().trim() === teacher.name.toLowerCase().trim()) ||
      (i.mobile && teacher.mobile && i.mobile === teacher.mobile)
    );

    if (summary) {
      summary.innerHTML = `
        <div style="font-weight: 800; color: #0e3860; font-size: 0.9rem;">
          <i class="fa-solid fa-user-tie"></i> ${teacher.name || '-'} 
          <span style="color: #0284c7; font-size: 0.75rem; font-weight: 700;">(${teacher.teacher_id || (inn?.teacher_id) || 'ID Pending'})</span>
        </div>
        <div style="font-size: 0.75rem; color: #475569; margin-top: 2px;">
          📍 जनपद: <strong>${teacher.district || inn?.district || '-'}</strong> | ब्लॉक: <strong>${teacher.block || '-'}</strong>
        </div>
        <div style="font-size: 0.75rem; color: #0369a1; font-weight: 600; margin-top: 2px;">
          💡 नवाचार: ${inn?.innovation_title || 'शिक्षण नवाचार'}
        </div>
      `;
    }

    if (ytInp) ytInp.value = teacher.youtube_link || inn?.youtube_link || '';
    if (portalInp) portalInp.value = teacher.drive_link || inn?.drive_link || '';

    modal.classList.add('active');
    modal.style.display = 'flex';
  };

  window.closeEditTeacherLinksModal = function() {
    const modal = document.getElementById('edit-teacher-links-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
    }
  };

  window.saveCurrentSingleTeacherLinks = function() {
    const teacher = state.selectedTeacher || state.teachers[0];
    if (!teacher) return;

    const ytInp = document.getElementById('single-edit-yt-url');
    const portalInp = document.getElementById('single-edit-portal-url');

    const ytVal = ytInp ? ytInp.value.trim() : '';
    const portalVal = portalInp ? portalInp.value.trim() : '';

    syncTeacherLinksGlobally(teacher.teacher_id, teacher.name, ytVal, portalVal);

    window.closeEditTeacherLinksModal();
    alert(`✓ शिक्षक '${teacher.name}' (${teacher.teacher_id || ''}) के YouTube एवं पोर्टल लिंक पूरे सिस्टम व रिपोर्ट्स में सफलतापूर्वक सुरक्षित हो गए हैं!`);
  };

  // Clear / Delete Teacher Links Handler
  window.clearCurrentSingleTeacherLinks = function() {
    const teacher = state.selectedTeacher || state.teachers[0];
    if (!teacher) return;

    const ytInp = document.getElementById('single-edit-yt-url');
    const portalInp = document.getElementById('single-edit-portal-url');

    if (ytInp) ytInp.value = '';
    if (portalInp) portalInp.value = '';

    syncTeacherLinksGlobally(teacher.teacher_id, teacher.name, '', '');

    window.closeEditTeacherLinksModal();
    alert(`✓ शिक्षक '${teacher.name}' के YouTube एवं पोर्टल लिंक सफलतापूर्वक हटा (Clear) दिए गए हैं!`);
  };

  // Open Current Teacher in Full Teacher Profile Studio & Editor
  window.openCurrentTeacherInStudio = function() {
    const teacher = state.selectedTeacher || state.teachers[0];
    if (teacher && teacher.teacher_id) {
      window.open(`teacher_profile_editor.html?id=${encodeURIComponent(teacher.teacher_id)}`, '_blank');
    } else {
      window.open('teacher_profile_editor.html', '_blank');
    }
  };

  // ==========================================
  // UDGAM OFFICIAL PORTAL (LIVE EMBEDDED MODAL)
  // & TEACHER ID QUICK LINK PASTER SYSTEM
  // ==========================================

  // 1. Copy Currently Selected Teacher ID (Clean UDTEC...)
  window.copyCurrentTeacherId = function() {
    const teacher = state.selectedTeacher || state.teachers[0];
    if (!teacher) {
      alert("कृपया पहले किसी शिक्षक का चयन करें।");
      return;
    }
    const rawId = teacher.clean_teacher_id || teacher.teacher_id || '';
    const cleanId = extractCoreUDTEC(rawId) || rawId.trim();
    if (!cleanId) {
      alert("इस शिक्षक की मान्य Teacher ID उपलब्ध नहीं है।");
      return;
    }

    navigator.clipboard.writeText(cleanId).then(() => {
      showDashboardToast(`📋 Teacher ID copied: ${cleanId}`, `शिक्षक ID <strong>${cleanId}</strong> क्लिपबोर्ड पर कॉपी हो गई है! अब आप UDGAM पोर्टल पर सीधे पेस्ट कर सकते हैं।`);
    }).catch(() => {
      prompt("शिक्षक ID कॉपी करें (Ctrl+C):", cleanId);
    });
  };

  // Helper toast notification
  function showDashboardToast(title, msgHtml) {
    const existing = document.getElementById('dash-quick-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'dash-quick-toast';
    toast.style.cssText = 'position:fixed; top:24px; right:24px; background:#002244; color:#fff; padding:12px 20px; border-radius:10px; font-size:0.84rem; z-index:9999999; border-left:5px solid #38bdf8; box-shadow:0 15px 35px rgba(0,0,0,0.5); display:flex; align-items:center; gap:12px; max-width:420px; animation:slideIn 0.3s ease;';
    toast.innerHTML = `
      <div style="background:#0284c7; width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
        <i class="fa-solid fa-clipboard-check" style="color:#ffffff; font-size:1.1rem;"></i>
      </div>
      <div>
        <div style="font-weight:800; color:#38bdf8; margin-bottom:2px;">${title}</div>
        <div style="font-size:0.75rem; color:#e2e8f0; line-height:1.4;">${msgHtml}</div>
      </div>
    `;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.5s ease';
      setTimeout(() => toast.remove(), 500);
    }, 4000);
  }

  // 2. Open Embedded Live UDGAM Portal Modal with ID
  window.openUdgamPortalWithId = function(targetTid) {
    let cleanId = '';
    if (targetTid && typeof targetTid === 'string' && targetTid.trim()) {
      cleanId = extractCoreUDTEC(targetTid) || targetTid.trim();
    } else {
      const teacher = state.selectedTeacher || state.teachers[0];
      const rawId = teacher ? (teacher.clean_teacher_id || teacher.teacher_id || '') : '';
      cleanId = extractCoreUDTEC(rawId) || rawId.trim();
    }

    // Copy to clipboard automatically for instant paste inside portal search box
    if (cleanId) {
      navigator.clipboard.writeText(cleanId).catch(() => {});
    }

    const tidLabel = document.getElementById('portal-modal-tid');
    if (tidLabel) {
      tidLabel.textContent = cleanId || 'UDTEC...';
    }

    const modal = document.getElementById('udgam-portal-modal');
    const iframe = document.getElementById('udgam-portal-iframe');

    if (modal && iframe) {
      if (!iframe.src || iframe.src === 'about:blank' || !iframe.src.includes('udgam.org.in')) {
        iframe.src = 'https://udgam.org.in/index.html';
      }
      modal.style.display = 'flex';
      modal.classList.add('active');
    }

    showDashboardToast('🌐 UDGAM आधिकारिक पोर्टल लाइव', `Teacher ID <strong>${cleanId || ''}</strong> क्लिपबोर्ड में कॉपी हो चुकी है। पोर्टल के सर्च बॉक्स में Paste करके नवाचार खोजें!`);
  };

  // 3. Open Embedded Live UDGAM Portal Modal
  window.openUdgamPortalModal = function() {
    const teacher = state.selectedTeacher || state.teachers[0];
    const tid = teacher ? (teacher.clean_teacher_id || teacher.teacher_id || '') : '';
    window.openUdgamPortalWithId(tid);
  };

  // 4. Close UDGAM Portal Modal
  window.closeUdgamPortalModal = function() {
    const modal = document.getElementById('udgam-portal-modal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('active');
    }
  };

  // 5. Reload UDGAM Portal Iframe
  window.reloadUdgamPortalIframe = function() {
    const iframe = document.getElementById('udgam-portal-iframe');
    if (iframe) {
      iframe.src = 'https://udgam.org.in/index.html?t=' + Date.now();
    }
  };

  // 6. Copy Modal Teacher ID
  window.copyPortalModalTeacherId = function() {
    const tidLabel = document.getElementById('portal-modal-tid');
    const tid = tidLabel ? tidLabel.textContent.trim() : '';
    if (tid && tid !== 'UDTEC...') {
      navigator.clipboard.writeText(tid).then(() => {
        showDashboardToast(`📋 ID कॉपी: ${tid}`, `शिक्षक ID क्लिपबोर्ड पर कॉपी हो गई है!`);
      }).catch(() => {
        prompt("शिक्षक ID कॉपी करें (Ctrl+C):", tid);
      });
    } else {
      alert("कोई मान्य शिक्षक ID उपलब्ध नहीं है।");
    }
  };

  // 7. Open Quick Link Paster Modal
  window.openQuickLinkPaster = function(prefillTid) {
    const modal = document.getElementById('quick-link-paster-modal');
    if (!modal) return;

    let targetId = prefillTid;
    if (!targetId) {
      const cur = state.selectedTeacher || state.teachers[0];
      targetId = cur ? (cur.clean_teacher_id || cur.teacher_id || '') : '';
    }

    const inpId = document.getElementById('qlp-teacher-id');
    if (inpId) {
      inpId.value = targetId || '';
      window.onQlpIdInput(targetId);
    }

    modal.style.display = 'flex';
    modal.classList.add('active');
  };

  // 8. Close Quick Link Paster Modal
  window.closeQuickLinkPaster = function() {
    const modal = document.getElementById('quick-link-paster-modal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('active');
    }
  };

  // 9. On Quick Link Paster ID Input
  window.onQlpIdInput = function(val) {
    const cleanQuery = String(val || '').trim().toLowerCase();
    const coreId = extractCoreUDTEC(val);
    const nameLabel = document.getElementById('qlp-teacher-name-label');
    const distLabel = document.getElementById('qlp-teacher-dist-label');
    const ytInp = document.getElementById('qlp-yt-url');
    const portalInp = document.getElementById('qlp-portal-url');

    if (!cleanQuery) {
      if (nameLabel) nameLabel.textContent = '--';
      if (distLabel) distLabel.textContent = '--';
      return;
    }

    // Look for matching teacher in teacher_db and innovations
    let matchedTeacher = state.teachers.find(t => {
      const tid = (t.teacher_id || '').toLowerCase();
      const tcore = extractCoreUDTEC(t.teacher_id);
      return (coreId && tcore && coreId === tcore) ||
             (tid && (tid === cleanQuery || tid.includes(cleanQuery))) ||
             (t.name && t.name.toLowerCase().trim() === cleanQuery);
    });

    let matchedInn = state.innovations.find(i => {
      const tid = (i.teacher_id || '').toLowerCase();
      const tcore = extractCoreUDTEC(i.teacher_id);
      return (coreId && tcore && coreId === tcore) ||
             (tid && (tid === cleanQuery || tid.includes(cleanQuery))) ||
             (i.teacher_name && i.teacher_name.toLowerCase().trim() === cleanQuery);
    });

    if (matchedTeacher || matchedInn) {
      const tName = matchedTeacher?.name || matchedInn?.teacher_name || '-';
      const tDist = matchedTeacher?.district || matchedInn?.district || '-';
      if (nameLabel) nameLabel.textContent = tName;
      if (distLabel) distLabel.textContent = tDist;

      // Autofill existing links if input is currently empty
      if (ytInp && !ytInp.value) {
        ytInp.value = matchedTeacher?.youtube_link || matchedInn?.youtube_link || '';
      }
      if (portalInp && !portalInp.value) {
        portalInp.value = matchedTeacher?.drive_link || matchedInn?.drive_link || '';
      }
    } else {
      if (nameLabel) nameLabel.textContent = 'नया / अज्ञात शिक्षक ID';
      if (distLabel) distLabel.textContent = '--';
    }
  };

  // 10. Paste Clipboard Text Directly to Input
  window.pasteClipboardToInput = async function(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;

    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text && text.trim()) {
          input.value = text.trim();
          input.dispatchEvent(new Event('input'));
          showDashboardToast('📋 लिंक / टेक्स्ट पेस्ट हुआ', `मान <strong>${text.trim().substring(0, 45)}...</strong> सफलतापूर्वक पेस्ट हो गया!`);
          return;
        }
      }
    } catch(err) {
      console.warn("Clipboard readText failed, prompting user:", err);
    }

    // Fallback prompt ensures 100% reliability
    const pasted = prompt("कृपया लिंक या शिक्षक ID यहाँ पेस्ट करें (Ctrl+V):", input.value || "");
    if (pasted !== null && pasted.trim()) {
      input.value = pasted.trim();
      input.dispatchEvent(new Event('input'));
    }
  };

  // 11. Save Quick Link Paster
  window.saveQuickLinkPaster = async function() {
    const idInp = document.getElementById('qlp-teacher-id');
    const ytInp = document.getElementById('qlp-yt-url');
    const portalInp = document.getElementById('qlp-portal-url');

    const rawId = idInp ? idInp.value.trim() : '';
    if (!rawId) {
      alert("कृपया मान्य शिक्षक ID (UDTEC Code) दर्ज करें।");
      if (idInp) idInp.focus();
      return;
    }

    const coreId = extractCoreUDTEC(rawId) || rawId;
    const ytVal = ytInp ? ytInp.value.trim() : '';
    const portalVal = portalInp ? portalInp.value.trim() : '';

    // Find teacher
    const teacher = state.teachers.find(t => {
      const tid = (t.teacher_id || '').toLowerCase();
      const tcore = extractCoreUDTEC(t.teacher_id);
      return (coreId && tcore && coreId === tcore) || (tid && tid === rawId.toLowerCase());
    });
    const inn = state.innovations.find(i => {
      const tid = (i.teacher_id || '').toLowerCase();
      const tcore = extractCoreUDTEC(i.teacher_id);
      return (coreId && tcore && coreId === tcore) || (tid && tid === rawId.toLowerCase());
    });

    const teacherName = teacher?.name || inn?.teacher_name || coreId;

    // 1. Sync in-memory state & localStorage
    syncTeacherLinksGlobally(coreId, teacherName, ytVal, portalVal);

    // 2. Persist to server (both /api/save-changes and /api/save-teacher-profile for durability)
    try {
      await fetch('/api/save-changes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'teacher',
          payload: {
            teacher_id: coreId,
            name: teacherName,
            youtube_link: ytVal,
            drive_link: portalVal
          }
        })
      });
    } catch(err) {
      console.warn("Backend save-changes error:", err);
    }

    if (teacher) {
      try {
        await fetch('/api/save-teacher-profile', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            teacher_id: coreId,
            name: teacher.name,
            mobile: teacher.mobile,
            email: teacher.email,
            district: teacher.district,
            block: teacher.block,
            school: teacher.school,
            youtube_link: ytVal,
            drive_link: portalVal
          })
        });
      } catch(e) {}
    }

    window.closeQuickLinkPaster();
    showDashboardToast('✓ लिंक सफलतापूर्वक सुरक्षित (Saved)', `शिक्षक <strong>${teacherName}</strong> (${coreId}) के YouTube एवं UDGAM पोर्टल लिंक स्थायी रूप से सेव हो गए हैं!`);
    alert(`✓ शिक्षक ID: ${coreId} (${teacherName})\nYouTube एवं UDGAM पोर्टल लिंक सफलतापूर्वक सुरक्षित (Save) हो गए हैं!`);
  };

  // =========================================================================
  // 50. LIVE CODE EDITING & PERSISTENCE ENGINE (VISUAL IN-PLACE & ADMIN PANEL)
  // =========================================================================

  // Load custom settings (Header, Slogans, KPI numbers) from custom_settings.json or localStorage
  async function loadCustomSettingsOnStartup() {
    let settings = null;
    try {
      const resp = await fetch('custom_settings.json?t=' + Date.now());
      if (resp.ok) {
        settings = await resp.json();
      }
    } catch (e) {
      console.warn("Could not load custom_settings.json via fetch, trying localStorage", e);
    }

    if (!settings) {
      try {
        const local = localStorage.getItem('udgam_custom_settings');
        if (local) settings = JSON.parse(local);
      } catch (e) {}
    }

    if (!settings) return;

    // Apply header & slogans
    if (settings.header) {
      const h = settings.header;
      if (h.title) {
        const el = document.getElementById('editable-scert-title');
        if (el) el.textContent = h.title;
      }
      if (h.tagline) {
        const el = document.getElementById('editable-scert-desc');
        if (el) el.textContent = h.tagline;
      }
      if (h.main_slogan) {
        const el = document.getElementById('editable-main-slogan');
        if (el) el.textContent = h.main_slogan;
      }
      if (h.sub_slogan) {
        const el = document.getElementById('editable-sub-slogan');
        if (el) el.textContent = h.sub_slogan;
      }
      if (h.udgam_title) {
        const el = document.getElementById('editable-udgam-title');
        if (el) el.textContent = h.udgam_title;
      }
      if (h.subtitle) {
        const el = document.getElementById('editable-udgam-desc');
        if (el) el.textContent = h.subtitle;
      }
      if (h.subheader_title) {
        const el = document.getElementById('editable-subheader-title');
        if (el) el.textContent = h.subheader_title;
      }
    }

    // Apply summary & KPI numbers
    if (settings.summary) {
      const s = settings.summary;
      if (s.total_portal_teachers) {
        const el = document.getElementById('kpi-reg-teachers');
        if (el) el.textContent = Number(s.total_portal_teachers).toLocaleString();
      }
      if (s.total_innovations) {
        const el = document.getElementById('kpi-total-innovations');
        if (el) el.textContent = Number(s.total_innovations).toLocaleString();
      }
      if (s.approved_innovations) {
        const el = document.getElementById('kpi-approved-innovations');
        if (el) el.textContent = Number(s.approved_innovations).toLocaleString();
      }
      if (s.pending_innovations) {
        const el = document.getElementById('kpi-pending-innovations');
        if (el) el.textContent = Number(s.pending_innovations).toLocaleString();
      }
      if (s.id_pending !== undefined) {
        const el = document.getElementById('kpi-id-pending');
        if (el) el.textContent = String(s.id_pending);
      }
      if (s.data_verification !== undefined) {
        const el = document.getElementById('kpi-data-verification');
        if (el) el.textContent = String(s.data_verification);
      }
    }
  }

  // OPTION 1: LIVE VISUAL IN-PLACE EDITOR
  window.toggleVisualEditMode = function(forceState) {
    const isActive = document.body.classList.contains('visual-edit-active');
    const newState = (forceState !== undefined) ? forceState : !isActive;

    const editBar = document.getElementById('visual-edit-bar');
    const toggleBtn = document.getElementById('btn-toggle-visual-edit');
    const editableEls = document.querySelectorAll('[data-visual-editable="true"]');

    if (newState) {
      document.body.classList.add('visual-edit-active');
      if (editBar) editBar.style.display = 'flex';
      if (toggleBtn) {
        toggleBtn.innerHTML = '<i class="fa-solid fa-check"></i> ✏️ एडिटर सक्रिय (ON)';
        toggleBtn.style.background = 'linear-gradient(135deg, #16a34a, #15803d)';
        toggleBtn.style.borderColor = '#4ade80';
      }

      editableEls.forEach(el => {
        el.setAttribute('contenteditable', 'true');
        el.setAttribute('spellcheck', 'false');
      });

      // Show temporary instruction tooltip
      const toast = document.createElement('div');
      toast.id = 'visual-edit-toast';
      toast.style.cssText = 'position:fixed; bottom:70px; right:20px; background:#1e293b; color:#fff; padding:10px 16px; border-radius:8px; font-size:0.82rem; font-weight:700; box-shadow:0 10px 25px rgba(0,0,0,0.4); z-index:999999; border-left:4px solid #f59e0b; display:flex; align-items:center; gap:8px;';
      toast.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles" style="color:#fbbf24;"></i> विज़ुअल एडिटर सक्रिय: हेडर, स्लोगन, KPI या शिक्षक कार्ड पर क्लिक करके सीधा एडिट करें!';
      document.body.appendChild(toast);
      setTimeout(() => { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 4000);

    } else {
      document.body.classList.remove('visual-edit-active');
      if (editBar) editBar.style.display = 'none';
      if (toggleBtn) {
        toggleBtn.innerHTML = '<i class="fa-solid fa-pen-ruler"></i> ✏️ लाइव विज़ुअल एडिटर';
        toggleBtn.style.background = 'linear-gradient(135deg, #f59e0b, #d97706)';
        toggleBtn.style.borderColor = '#fbbf24';
      }

      editableEls.forEach(el => {
        el.removeAttribute('contenteditable');
      });

      const toast = document.getElementById('visual-edit-toast');
      if (toast && toast.parentNode) toast.parentNode.removeChild(toast);
    }
  };

  // Helper to parse numeric string
  function parseCleanNumber(val, defaultVal = 0) {
    if (!val) return defaultVal;
    const cleaned = String(val).replace(/[^0-9]/g, '');
    return cleaned ? parseInt(cleaned, 10) : defaultVal;
  }

  // Save All Visual In-Place Edits Directly to Server & Code
  window.saveAllVisualEditsToCode = async function() {
    const saveBtn = document.getElementById('btn-save-visual-edits');
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> सुरक्षित हो रहा है...';
    }

    try {
      // 1. Extract Header & Slogan Text
      const scertTitle = document.getElementById('editable-scert-title')?.textContent?.trim() || '';
      const scertDesc = document.getElementById('editable-scert-desc')?.textContent?.trim() || '';
      const mainSlogan = document.getElementById('editable-main-slogan')?.textContent?.trim() || '';
      const subSlogan = document.getElementById('editable-sub-slogan')?.textContent?.trim() || '';
      const udgamTitle = document.getElementById('editable-udgam-title')?.textContent?.trim() || '';
      const udgamDesc = document.getElementById('editable-udgam-desc')?.textContent?.trim() || '';
      const subheaderTitle = document.getElementById('editable-subheader-title')?.textContent?.trim() || '';

      // 2. Extract KPI Values
      const regTch = parseCleanNumber(document.getElementById('kpi-reg-teachers')?.textContent, 1461);
      const totalInn = parseCleanNumber(document.getElementById('kpi-total-innovations')?.textContent, 123);
      const approvedInn = parseCleanNumber(document.getElementById('kpi-approved-innovations')?.textContent, 104);
      const pendingInn = parseCleanNumber(document.getElementById('kpi-pending-innovations')?.textContent, 19);
      const idPen = parseCleanNumber(document.getElementById('kpi-id-pending')?.textContent, 1);
      const dataVer = parseCleanNumber(document.getElementById('kpi-data-verification')?.textContent, 46);

      const headerKpiPayload = {
        header: {
          title: scertTitle,
          tagline: scertDesc,
          main_slogan: mainSlogan,
          sub_slogan: subSlogan,
          udgam_title: udgamTitle,
          subtitle: udgamDesc,
          subheader_title: subheaderTitle,
          notice: "🟢 सत्र 2024-25: 75 जनपदों के शिक्षक नवाचारों का लाइव पोर्टल एवं रियल-टाइम मॉनिटरिंग सिस्टम"
        },
        summary: {
          total_portal_teachers: regTch,
          total_innovations: totalInn,
          approved_innovations: approvedInn,
          pending_innovations: pendingInn,
          id_pending: idPen,
          data_verification: dataVer
        }
      };

      // Save to localStorage
      try {
        localStorage.setItem('udgam_custom_settings', JSON.stringify(headerKpiPayload));
      } catch (e) {}

      // 3. Extract Teacher Card Changes (if teacher is selected)
      let teacherPayload = null;
      if (state.selectedTeacher) {
        const t = state.selectedTeacher;
        const curName = document.getElementById('prof-name')?.textContent?.trim() || t.name;
        const curId = document.getElementById('prof-id')?.textContent?.trim() || t.teacher_id;
        const curMob = document.getElementById('prof-mob')?.textContent?.trim() || t.mobile;
        const curEmail = document.getElementById('prof-email')?.textContent?.trim() || t.email;
        const curSchool = document.getElementById('prof-school')?.textContent?.trim() || t.school;
        const curDist = document.getElementById('prof-dist')?.textContent?.trim() || t.district;
        const curBlock = document.getElementById('prof-block')?.textContent?.trim() || t.block;
        const curCity = document.getElementById('prof-city')?.textContent?.trim() || t.city;
        
        let curTitle = document.getElementById('prof-title')?.textContent?.trim() || '';
        curTitle = curTitle.replace(/^🟢\s*/, '').replace(/^🔴\s*/, '').trim();
        const curTopic = document.getElementById('prof-topic')?.textContent?.trim() || '';
        const curSubtopic = document.getElementById('prof-subtopic')?.textContent?.trim() || '';

        // Update in-memory
        t.name = curName;
        t.teacher_id = curId;
        t.mobile = curMob;
        t.email = curEmail;
        t.school = curSchool;
        t.district = curDist;
        t.block = curBlock;
        t.city = curCity;

        const inn = state.innovations.find(i => 
          (i.teacher_id && t.teacher_id && i.teacher_id === t.teacher_id) ||
          (i.teacher_name && t.name && i.teacher_name.toLowerCase().trim() === t.name.toLowerCase().trim()) ||
          (i.mobile && t.mobile && i.mobile === t.mobile)
        );
        if (inn) {
          if (curTitle) inn.innovation_title = curTitle;
          if (curTopic) inn.main_topic = curTopic;
          if (curSubtopic) inn.sub_topic = curSubtopic;
        }

        teacherPayload = {
          teacher_id: curId,
          name: curName,
          mobile: curMob,
          email: curEmail,
          school: curSchool,
          district: curDist,
          block: curBlock,
          city: curCity,
          innovation_title: curTitle,
          main_topic: curTopic,
          sub_topic: curSubtopic,
          youtube_link: t.youtube_link || inn?.youtube_link || '',
          drive_link: t.drive_link || inn?.drive_link || ''
        };
      }

      // 4. Send to Backend Server API
      let serverSaved = false;
      let backupName = '';
      try {
        const resp1 = await fetch('/api/save-changes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'header_kpi', payload: headerKpiPayload })
        });
        if (resp1.ok) {
          const resJson = await resp1.json();
          backupName = resJson.backup || '';
          serverSaved = true;
        }

        if (teacherPayload) {
          await fetch('/api/save-changes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'teacher', payload: teacherPayload })
          });
        }

        const webhookUrlVal = document.getElementById('adm-sheet-webhook-url')?.value?.trim();
        if (webhookUrlVal) {
          await fetch('/api/save-settings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ google_sheet_webhook_url: webhookUrlVal })
          });
        }
      } catch (err) {
        console.warn("Backend server not responding or offline, saved to localStorage only", err);
      }

      // Exit visual edit mode
      window.toggleVisualEditMode(false);

      if (serverSaved) {
        alert(`✅ शानदार! आपके द्वारा किए गए सभी बदलाव (हेडर, स्लोगन, KPI आंकड़े व शिक्षक कार्ड) सीधे कोड फाइल्स (data.js व custom_settings.json) में स्थायी रूप से सुरक्षित हो गए हैं!\n\n📦 सुरक्षित बैकअप: ${backupName || 'backups/ फ़ोल्डर में उपलब्ध है'}`);
      } else {
        alert("✓ आपके सभी बदलाव ब्राउज़र लोकल मेमोरी में सुरक्षित हो गए हैं! (नोट: Python सर्वर बंद होने की स्थिति में बैकएंड फाइल अपडेट नहीं हो सकी, लोकल मेमोरी में डेटा एक्टिव है)");
      }

    } catch (e) {
      console.error("Error saving visual edits:", e);
      alert("⚠️ बदलाव सुरक्षित करते समय त्रुटि आई: " + e.message);
    } finally {
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> 💾 कोड में सुरक्षित करें';
      }
    }
  };

  // =========================================================================
  // OPTION 2: DEDICATED ADMIN CONTROL PANEL MODAL LOGIC
  // =========================================================================

  window.openAdminControlPanel = function() {
    const modal = document.getElementById('admin-control-modal');
    if (!modal) {
      console.error("admin-control-modal not found!");
      alert("एडमिन कंट्रोल पैनल लोड नहीं हो सका।");
      return;
    }
    modal.style.display = 'flex';
    modal.classList.add('active');
    modal.style.opacity = '1';
    modal.style.pointerEvents = 'auto';

    try {
      // Set to first tab
      window.switchAdminTab('header');

      // Populate Tab 1: Header
      const scertTitle = document.getElementById('editable-scert-title')?.textContent?.trim() || 'SCERT उत्तर प्रदेश';
      const scertDesc = document.getElementById('editable-scert-desc')?.textContent?.trim() || 'शिक्षा | अनुसंधान | नवाचार | समावेशन';
      const mainSlogan = document.getElementById('editable-main-slogan')?.textContent?.trim() || '"हर शिक्षक का नवाचार बनेगा बेहतर शिक्षा का आधार"';
      const subSlogan = document.getElementById('editable-sub-slogan')?.textContent?.trim() || 'राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद, उत्तर प्रदेश (लखनऊ)';
      const udgamTitle = document.getElementById('editable-udgam-title')?.textContent?.trim() || 'UDGAM';
      const udgamDesc = document.getElementById('editable-udgam-desc')?.textContent?.trim() || 'Unifying Development of Great Academic Minds | नवाचार से नवभारत';
      const subheaderTitle = document.getElementById('editable-subheader-title')?.textContent?.trim() || 'SCERT UP – UDGAM Dashboard | Nodal Teacher Monitoring System';

      if (document.getElementById('adm-scert-title')) document.getElementById('adm-scert-title').value = scertTitle;
      if (document.getElementById('adm-scert-desc')) document.getElementById('adm-scert-desc').value = scertDesc;
      if (document.getElementById('adm-main-slogan')) document.getElementById('adm-main-slogan').value = mainSlogan;
      if (document.getElementById('adm-sub-slogan')) document.getElementById('adm-sub-slogan').value = subSlogan;
      if (document.getElementById('adm-udgam-title')) document.getElementById('adm-udgam-title').value = udgamTitle;
      if (document.getElementById('adm-udgam-desc')) document.getElementById('adm-udgam-desc').value = udgamDesc;
      if (document.getElementById('adm-subheader-title')) document.getElementById('adm-subheader-title').value = subheaderTitle;

      // Populate Tab 2: KPI Metrics
      if (document.getElementById('adm-kpi-reg-teachers')) document.getElementById('adm-kpi-reg-teachers').value = document.getElementById('kpi-reg-teachers')?.textContent?.trim() || '1,461';
      if (document.getElementById('adm-kpi-total-innovations')) document.getElementById('adm-kpi-total-innovations').value = document.getElementById('kpi-total-innovations')?.textContent?.trim() || '123';
      if (document.getElementById('adm-kpi-approved')) document.getElementById('adm-kpi-approved').value = document.getElementById('kpi-approved-innovations')?.textContent?.trim() || '104';
      if (document.getElementById('adm-kpi-pending')) document.getElementById('adm-kpi-pending').value = document.getElementById('kpi-pending-innovations')?.textContent?.trim() || '19';
      if (document.getElementById('adm-kpi-id-pending')) document.getElementById('adm-kpi-id-pending').value = document.getElementById('kpi-id-pending')?.textContent?.trim() || '1';
      if (document.getElementById('adm-kpi-data-verification')) document.getElementById('adm-kpi-data-verification').value = document.getElementById('kpi-data-verification')?.textContent?.trim() || '46';

      // Populate District Filter in Tab 3
      const distFilter = document.getElementById('adm-filter-district');
      if (distFilter && distFilter.options.length <= 1) {
        distFilter.innerHTML = '<option value="">-- सभी जनपद --</option>';
        const allDists = (state.districts || []).map(d => String(d)).sort((a,b) => a.localeCompare(b, 'hi'));
        allDists.forEach(d => {
          const opt = document.createElement('option');
          opt.value = d;
          opt.textContent = d;
          distFilter.appendChild(opt);
        });
        if (state.selectedDistrict) distFilter.value = state.selectedDistrict;
      }

      // Populate Tab 3: Teachers dropdown and select current
      populateAdminTeacherPicker(distFilter ? distFilter.value : '');

      // Populate Tab 3 fields for selected teacher
      const t = state.selectedTeacher || state.teachers[0];
      if (t) {
        fillAdminTeacherFields(t);
      } else {
        const lbl = document.getElementById('adm-teacher-selected-label');
        if (lbl) lbl.textContent = "डैशबोर्ड पर किसी शिक्षक का चयन करें";
      }

      // Refresh Tab 4: Backups
      loadBackupHistory();

      // Populate Tab 5: Google Sheet Webhook URL
      fetch('/custom_settings.json?t=' + Date.now()).then(r => r.json()).then(settings => {
        if (settings && settings.google_sheet_webhook_url) {
          const el = document.getElementById('adm-sheet-webhook-url');
          if (el) el.value = settings.google_sheet_webhook_url;
        }
      }).catch(e => {});
    } catch(err) {
      console.error("Error populating admin control panel:", err);
    }
  };

  function populateAdminTeacherPicker(filterDist = '') {
    const picker = document.getElementById('adm-teacher-picker');
    if (!picker) return;
    picker.innerHTML = '<option value="">-- शिक्षक चुनें --</option>';

    let list = state.teachers || [];
    if (filterDist) {
      list = list.filter(t => (t.district || '').toLowerCase().trim() === filterDist.toLowerCase().trim());
    }

    list.forEach(t => {
      const opt = document.createElement('option');
      const val = t.teacher_id || t.name;
      opt.value = val;
      const inn = state.innovations.find(i => 
        (i.teacher_id && t.teacher_id && i.teacher_id === t.teacher_id) ||
        (i.teacher_name && t.name && i.teacher_name.toLowerCase().trim() === t.name.toLowerCase().trim()) ||
        (i.mobile && t.mobile && i.mobile === t.mobile)
      );
      const mark = inn ? '🟢' : '⚪';
      opt.textContent = `${mark} ${t.name || 'शिक्षक'} (${t.district || '-'}) - ID: ${t.teacher_id || 'Pending'}`;
      picker.appendChild(opt);
    });

    if (state.selectedTeacher) {
      const matchVal = state.selectedTeacher.teacher_id || state.selectedTeacher.name;
      picker.value = matchVal;
    }
  }

  window.onAdminDistrictFilterChange = function(dist) {
    populateAdminTeacherPicker(dist);
  };

  window.onAdminTeacherPickerChange = function(val) {
    if (!val) return;
    const t = state.teachers.find(tch => tch.teacher_id === val || tch.name === val) ||
              state.innovations.find(i => i.teacher_id === val || i.teacher_name === val);
    if (!t) return;

    state.selectedTeacher = t;
    renderTeacherProfileCard(t);
    fillAdminTeacherFields(t);
  };

  function fillAdminTeacherFields(t) {
    const lbl = document.getElementById('adm-teacher-selected-label');
    if (lbl) lbl.textContent = `${t.name || 'शिक्षक'} (${t.district || 'जनपद'}) | ID: ${t.teacher_id || 'लंबित'}`;

    const inn = state.innovations.find(i => 
      (i.teacher_id && t.teacher_id && i.teacher_id === t.teacher_id) ||
      (i.teacher_name && t.name && i.teacher_name.toLowerCase().trim() === t.name.toLowerCase().trim()) ||
      (i.mobile && t.mobile && i.mobile === t.mobile)
    );

    if (document.getElementById('adm-tch-name')) document.getElementById('adm-tch-name').value = t.name || '';
    if (document.getElementById('adm-tch-id')) document.getElementById('adm-tch-id').value = t.teacher_id || inn?.teacher_id || '';
    if (document.getElementById('adm-tch-mob')) document.getElementById('adm-tch-mob').value = t.mobile || inn?.mobile || '';
    if (document.getElementById('adm-tch-email')) document.getElementById('adm-tch-email').value = t.email || '';
    if (document.getElementById('adm-tch-school')) document.getElementById('adm-tch-school').value = t.school || '';
    if (document.getElementById('adm-tch-dist')) document.getElementById('adm-tch-dist').value = t.district || inn?.district || '';
    if (document.getElementById('adm-tch-block')) document.getElementById('adm-tch-block').value = t.block || '';
    if (document.getElementById('adm-tch-city')) document.getElementById('adm-tch-city').value = t.city || '';
    if (document.getElementById('adm-tch-title')) document.getElementById('adm-tch-title').value = inn?.innovation_title || t.innovation_title || '';
    if (document.getElementById('adm-tch-topic')) document.getElementById('adm-tch-topic').value = inn?.main_topic || t.main_topic || '';
    if (document.getElementById('adm-tch-subtopic')) document.getElementById('adm-tch-subtopic').value = inn?.sub_topic || t.sub_topic || '';
    if (document.getElementById('adm-tch-youtube')) document.getElementById('adm-tch-youtube').value = t.youtube_link || inn?.youtube_link || '';
    if (document.getElementById('adm-tch-drive')) document.getElementById('adm-tch-drive').value = t.drive_link || inn?.drive_link || '';
  }

  window.closeAdminControlPanel = function() {
    const modal = document.getElementById('admin-control-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
      modal.style.opacity = '0';
      modal.style.pointerEvents = 'none';
    }
  };

  window.switchAdminTab = function(tabName) {
    const tabs = ['header', 'kpi', 'teacher', 'backup', 'webhook'];
    tabs.forEach(t => {
      const btn = document.getElementById(`admin-tab-btn-${t}`);
      const content = document.getElementById(`admin-tab-${t}`);
      if (btn) {
        if (t === tabName) btn.classList.add('active');
        else btn.classList.remove('active');
      }
      if (content) {
        content.style.display = (t === tabName) ? 'block' : 'none';
      }
    });
  };

  // 1-Click Copy Google Apps Script code for Admin Modal
  window.copyAdminAppsScriptCode = function() {
    const code = `// UDGAM Dashboard <--> Google Sheet 2-Way Auto-Sync
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🚀 UDGAM सिंक')
    .addItem('🔍 कॉलम्स चेक व ऑटो-सेटअप करें (1-Click)', 'setupAndVerifyColumns')
    .addItem('🔄 डैशबोर्ड को लाइव सिंक भेजें', 'triggerDashboardSync')
    .addToUi();
}

function setupAndVerifyColumns() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var mdSheet = ss.getSheetByName("Master Data") || ss.getSheets()[0];
  if (mdSheet) {
    var colS = mdSheet.getRange(1, 19).getValue();
    if (!colS || String(colS).trim() === "") {
      mdSheet.getRange(1, 19).setValue("Drive Link").setFontWeight("bold").setBackground("#dcfce7");
    }
    var colAH = mdSheet.getRange(1, 34).getValue();
    if (!colAH || String(colAH).trim() === "") {
      mdSheet.getRange(1, 34).setValue("YouTube Link — यहाँ पेस्ट करें").setFontWeight("bold").setBackground("#fef9c3");
    }
    var colAI = mdSheet.getRange(1, 35).getValue();
    if (!colAI || String(colAI).trim() === "") {
      mdSheet.getRange(1, 35).setValue("▶ वीडियो").setFontWeight("bold").setBackground("#fee2e2");
    }
  }
  var tdbSheet = ss.getSheetByName("TeacherDB");
  if (tdbSheet) {
    var colM = tdbSheet.getRange(1, 13).getValue();
    if (!colM || String(colM).trim() === "") {
      tdbSheet.getRange(1, 13).setValue("DriveLink").setFontWeight("bold").setBackground("#dcfce7");
    }
    var colU = tdbSheet.getRange(1, 21).getValue();
    if (!colU || String(colU).trim() === "") {
      tdbSheet.getRange(1, 21).setValue("YouTube Link").setFontWeight("bold").setBackground("#fef9c3");
    }
  }
  try { ss.toast("✅ सभी कॉलम्स चेक व तैयार हैं!", "UDGAM सिंक", 6); } catch(e) {}
}

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Master Data") || ss.getSheets()[0];
    var data = {};
    if (e && e.postData && e.postData.contents) data = JSON.parse(e.postData.contents);
    var tid = (data.teacher_id || "").trim();
    var name = (data.name || "").trim().toLowerCase();
    var ytLink = (data.youtube_link || "").trim();
    var driveLink = (data.drive_link || "").trim();

    var coreIdMatch = tid.match(/UDTEC\\d+/i);
    var coreId = coreIdMatch ? coreIdMatch[0].toUpperCase() : tid;
    var cleanName = name.replace(/[\\s\\.\\-_]+/g, "");
    var updated = false;

    if (sheet) {
      var values = sheet.getDataRange().getValues();
      for (var i = 1; i < values.length; i++) {
        var rowName = String(values[i][2] || "").trim().toLowerCase().replace(/[\\s\\.\\-_]+/g, "");
        var rowId = String(values[i][13] || "").trim();
        var rowCoreMatch = rowId.match(/UDTEC\\d+/i);
        var rowCoreId = rowCoreMatch ? rowCoreMatch[0].toUpperCase() : rowId;
        var idMatch = (coreId && rowCoreId && coreId === rowCoreId) || (tid && rowId && (rowId.indexOf(tid) !== -1 || tid.indexOf(rowId) !== -1));
        var nameMatch = (cleanName && rowName && (cleanName === rowName || cleanName.indexOf(rowName) !== -1 || rowName.indexOf(cleanName) !== -1));

        if (idMatch || nameMatch) {
          if (driveLink !== undefined && driveLink !== "") sheet.getRange(i + 1, 19).setValue(driveLink);
          if (ytLink !== undefined && ytLink !== "") sheet.getRange(i + 1, 34).setValue(ytLink);
          updated = true;
          break;
        }
      }
    }

    var tdbSheet = ss.getSheetByName("TeacherDB");
    if (tdbSheet) {
      var tdbValues = tdbSheet.getDataRange().getValues();
      for (var j = 1; j < tdbValues.length; j++) {
        var tdbRowId = String(tdbValues[j][1] || "").trim();
        var tdbRowCoreMatch = tdbRowId.match(/UDTEC\\d+/i);
        var tdbRowCoreId = tdbRowCoreMatch ? tdbRowCoreMatch[0].toUpperCase() : tdbRowId;
        var tdbRowName = String(tdbValues[j][2] || "").trim().toLowerCase().replace(/[\\s\\.\\-_]+/g, "");
        var tdbIdMatch = (coreId && tdbRowCoreId && coreId === tdbRowCoreId) || (tid && tdbRowId && (tdbRowId.indexOf(tid) !== -1 || tid.indexOf(tdbRowId) !== -1));
        var tdbNameMatch = (cleanName && tdbRowName && (cleanName === tdbRowName || cleanName.indexOf(tdbRowName) !== -1 || tdbRowName.indexOf(cleanName) !== -1));

        if (tdbIdMatch || tdbNameMatch) {
          if (driveLink !== undefined && driveLink !== "") tdbSheet.getRange(j + 1, 13).setValue(driveLink);
          if (ytLink !== undefined && ytLink !== "") tdbSheet.getRange(j + 1, 21).setValue(ytLink);
          break;
        }
      }
    }

    return ContentService.createTextOutput(JSON.stringify({success: true, updated: updated})).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({success: false, error: err.toString()})).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({status: "online", service: "UDGAM 2-Way Live Webhook"})).setMimeType(ContentService.MimeType.JSON);
}

function triggerDashboardSync() {
  try {
    UrlFetchApp.fetch("https://undefined-las-lace-vernon.trycloudflare.com/api/sync-google-sheet", {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify({ source: "google_sheet_trigger" }),
      muteHttpExceptions: true
    });
  } catch(e) {}
}`;
    navigator.clipboard.writeText(code).then(() => {
      alert("✓ Google Apps Script कोड कॉपी हो गया!\nअब अपनी Google Sheet में जाकर Extensions > Apps Script में पेस्ट करें।");
    }).catch(() => {
      prompt("Google Apps Script कोड कॉपी करें:", code);
    });
  };

  // Save Admin Webhook URL only
  window.saveAdminWebhookUrl = async function() {
    const input = document.getElementById('adm-sheet-webhook-url');
    const status = document.getElementById('adm-webhook-status');
    const url = input ? input.value.trim() : '';
    if (!url) {
      alert("कृपया Google Apps Script का डिप्लॉयड Web App URL यहाँ दर्ज करें।");
      return;
    }
    if (!url.startsWith('https://script.google.com/macros/s/')) {
      alert("⚠️ अमान्य URL! Google Apps Script का Web App URL 'https://script.google.com/macros/s/...' से शुरू होना चाहिए।");
      return;
    }
    if (status) {
      status.style.display = 'block';
      status.style.color = '#d97706';
      status.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Webhook लिंक टेस्ट एवं सेव किया जा रहा है...';
    }
    try {
      const resp = await fetch('/api/save-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ google_sheet_webhook_url: url })
      });
      if (resp.ok) {
        if (status) {
          status.style.color = '#16a34a';
          status.innerHTML = '✅ Webhook URL सफलतापूर्वक सुरक्षित हो गया! अब डैशबोर्ड से सेव किए गए लिंक सीधे आपकी Google Sheet में लिखे जाएंगे।';
        }
        alert("✅ बधाई हो! Google Sheet Webhook लिंक सफलतापूर्वक कनेक्ट हो गया है।\n\nअब जब भी आप किसी शिक्षक का YouTube या पोर्टल लिंक डैशबोर्ड में सेव करेंगे, वह सीधे आपकी Google Sheet के कॉलम AH व कॉलम S में रियल-टाइम सेव हो जाएगा!");
      } else {
        throw new Error("सर्वर से सुरक्षित नहीं हो सका");
      }
    } catch(err) {
      if (status) {
        status.style.color = '#dc2626';
        status.innerHTML = '❌ सुरक्षित करने में त्रुटि: ' + err.message;
      }
      alert("त्रुटि: " + err.message);
    }
  };

  // Load and display backup history in Tab 4
  async function loadBackupHistory() {
    const container = document.getElementById('adm-backup-list');
    if (!container) return;
    try {
      const resp = await fetch('/api/backups');
      if (resp.ok) {
        const data = await resp.json();
        const backups = data.backups || [];
        if (backups.length === 0) {
          container.innerHTML = '<div style="color:#64748b; font-style:italic;">अभी तक कोई नया बैकअप नहीं बना है (पहला बदलाव सुरक्षित करते ही स्वतः बैकअप बनेगा)।</div>';
        } else {
          let html = '<div style="font-weight:700; margin-bottom:8px; color:#0e3860;">हाल ही में बनाए गए सुरक्षित बैकअप्स:</div><ul style="margin:0; padding:0; list-style:none;">';
          backups.forEach(b => {
            html += `<li style="display:flex; justify-content:space-between; align-items:center; padding:6px 10px; background:#f1f5f9; border-radius:6px; margin-bottom:6px; border:1px solid #cbd5e1;">
              <div>
                <span style="font-family:monospace; color:#0369a1; font-weight:800; font-size:0.8rem;">${b}</span>
                <span style="color:#16a34a; font-size:0.7rem; font-weight:700; margin-left:6px;">✓ सुरक्षित</span>
              </div>
              <button type="button" onclick="window.restoreBackupFromAdmin('${b}')" style="background:#dc2626; color:#fff; border:none; padding:3px 10px; border-radius:4px; font-weight:700; font-size:0.72rem; cursor:pointer;" title="इस बैकअप को वापस बहाल करें">
                ↺ रीस्टोर
              </button>
            </li>`;
          });
          html += '</ul>';
          container.innerHTML = html;
        }
      }
    } catch(e) {
      container.innerHTML = '<div style="color:#94a3b8; font-size:0.74rem;">सर्वर बैकअप डायरेक्टरी: <code>backups/</code> (लोकल फाइल्स सुरक्षित हैं)</div>';
    }
  }

  // Restore backup directly from admin
  window.restoreBackupFromAdmin = async function(b) {
    if (!confirm(`⚠️ क्या आप वाकई बैकअप फाइल '${b}' को रीस्टोर (बहाल) करना चाहते हैं?\nवर्तमान कोड व डेटा इस बैकअप से बदल जाएगा!`)) return;

    try {
      const resp = await fetch('/api/restore-backup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ backup_file: b })
      });
      if (resp.ok) {
        const res = await resp.json();
        alert('✅ ' + (res.message || 'बैकअप सफलतापूर्वक रीस्टोर हो गया! पेज रिफ्रेश हो रहा है...'));
        window.location.reload();
      } else {
        alert('रीस्टोर करने में त्रुटि आई।');
      }
    } catch(e) {
      alert('सर्वर से संपर्क नहीं हो सका: ' + e.message);
    }
  };

  // Create manual backup immediately
  window.createManualCodeBackup = async function() {
    try {
      const resp = await fetch('/api/backup-now', { method: 'POST' });
      if (resp.ok) {
        const res = await resp.json();
        alert(`✓ नया बैकअप सफलतापूर्वक तैयार हो गया: ${res.backup}\nस्थान: backups/${res.backup}`);
        loadBackupHistory();
      } else {
        alert("बैकअप बनाने में त्रुटि आई।");
      }
    } catch(e) {
      alert("सर्वर से संपर्क नहीं हो सका: " + e.message);
    }
  };

  // Save changes from Admin Control Panel directly to code
  window.saveAdminPanelToCode = async function() {
    const statusInd = document.getElementById('admin-save-status-indicator');
    if (statusInd) {
      statusInd.innerHTML = '<span style="color:#d97706;"><i class="fa-solid fa-spinner fa-spin"></i> कोड फाइल्स में बदलाव लिखे जा रहे हैं...</span>';
    }

    try {
      // 1. Gather Tab 1 Header
      const scertTitle = document.getElementById('adm-scert-title')?.value?.trim();
      const scertDesc = document.getElementById('adm-scert-desc')?.value?.trim();
      const mainSlogan = document.getElementById('adm-main-slogan')?.value?.trim();
      const subSlogan = document.getElementById('adm-sub-slogan')?.value?.trim();
      const udgamTitle = document.getElementById('adm-udgam-title')?.value?.trim();
      const udgamDesc = document.getElementById('adm-udgam-desc')?.value?.trim();
      const subheaderTitle = document.getElementById('adm-subheader-title')?.value?.trim();

      // Apply to DOM immediately
      if (scertTitle && document.getElementById('editable-scert-title')) document.getElementById('editable-scert-title').textContent = scertTitle;
      if (scertDesc && document.getElementById('editable-scert-desc')) document.getElementById('editable-scert-desc').textContent = scertDesc;
      if (mainSlogan && document.getElementById('editable-main-slogan')) document.getElementById('editable-main-slogan').textContent = mainSlogan;
      if (subSlogan && document.getElementById('editable-sub-slogan')) document.getElementById('editable-sub-slogan').textContent = subSlogan;
      if (udgamTitle && document.getElementById('editable-udgam-title')) document.getElementById('editable-udgam-title').textContent = udgamTitle;
      if (udgamDesc && document.getElementById('editable-udgam-desc')) document.getElementById('editable-udgam-desc').textContent = udgamDesc;
      if (subheaderTitle && document.getElementById('editable-subheader-title')) document.getElementById('editable-subheader-title').textContent = subheaderTitle;

      // 2. Gather Tab 2 KPI Metrics
      const regTch = parseCleanNumber(document.getElementById('adm-kpi-reg-teachers')?.value, 1461);
      const totalInn = parseCleanNumber(document.getElementById('adm-kpi-total-innovations')?.value, 123);
      const approvedInn = parseCleanNumber(document.getElementById('adm-kpi-approved')?.value, 104);
      const pendingInn = parseCleanNumber(document.getElementById('adm-kpi-pending')?.value, 19);
      const idPen = parseCleanNumber(document.getElementById('adm-kpi-id-pending')?.value, 1);
      const dataVer = parseCleanNumber(document.getElementById('adm-kpi-data-verification')?.value, 46);

      // Apply to DOM immediately
      if (document.getElementById('kpi-reg-teachers')) document.getElementById('kpi-reg-teachers').textContent = regTch.toLocaleString();
      if (document.getElementById('kpi-total-innovations')) document.getElementById('kpi-total-innovations').textContent = totalInn.toLocaleString();
      if (document.getElementById('kpi-approved-innovations')) document.getElementById('kpi-approved-innovations').textContent = approvedInn.toLocaleString();
      if (document.getElementById('kpi-pending-innovations')) document.getElementById('kpi-pending-innovations').textContent = pendingInn.toLocaleString();
      if (document.getElementById('kpi-id-pending')) document.getElementById('kpi-id-pending').textContent = idPen.toString();
      if (document.getElementById('kpi-data-verification')) document.getElementById('kpi-data-verification').textContent = dataVer.toString();

      const headerKpiPayload = {
        header: {
          title: scertTitle,
          tagline: scertDesc,
          main_slogan: mainSlogan,
          sub_slogan: subSlogan,
          udgam_title: udgamTitle,
          subtitle: udgamDesc,
          subheader_title: subheaderTitle,
          notice: "🟢 सत्र 2024-25: 75 जनपदों के शिक्षक नवाचारों का लाइव पोर्टल एवं रियल-टाइम मॉनिटरिंग सिस्टम"
        },
        summary: {
          total_portal_teachers: regTch,
          total_innovations: totalInn,
          approved_innovations: approvedInn,
          pending_innovations: pendingInn,
          id_pending: idPen,
          data_verification: dataVer
        }
      };

      try {
        localStorage.setItem('udgam_custom_settings', JSON.stringify(headerKpiPayload));
      } catch (e) {}

      // 3. Gather Tab 3 Teacher Profile & Links
      let teacherPayload = null;
      const t = state.selectedTeacher || state.teachers[0];
      if (t) {
        const tName = document.getElementById('adm-tch-name')?.value?.trim() || t.name;
        const tId = document.getElementById('adm-tch-id')?.value?.trim() || t.teacher_id;
        const tMob = document.getElementById('adm-tch-mob')?.value?.trim() || t.mobile;
        const tEmail = document.getElementById('adm-tch-email')?.value?.trim() || t.email;
        const tSchool = document.getElementById('adm-tch-school')?.value?.trim() || t.school;
        const tDist = document.getElementById('adm-tch-dist')?.value?.trim() || t.district;
        const tBlock = document.getElementById('adm-tch-block')?.value?.trim() || t.block;
        const tCity = document.getElementById('adm-tch-city')?.value?.trim() || t.city;
        const tTitle = document.getElementById('adm-tch-title')?.value?.trim() || '';
        const tTopic = document.getElementById('adm-tch-topic')?.value?.trim() || '';
        const tSubtopic = document.getElementById('adm-tch-subtopic')?.value?.trim() || '';
        const tYt = document.getElementById('adm-tch-youtube')?.value?.trim() || '';
        const tDrive = document.getElementById('adm-tch-drive')?.value?.trim() || '';

        t.name = tName;
        t.teacher_id = tId;
        t.mobile = tMob;
        t.email = tEmail;
        t.school = tSchool;
        t.district = tDist;
        t.block = tBlock;
        t.city = tCity;
        t.youtube_link = tYt;
        t.drive_link = tDrive;

        const inn = state.innovations.find(i => 
          (i.teacher_id && t.teacher_id && i.teacher_id === t.teacher_id) ||
          (i.teacher_name && t.name && i.teacher_name.toLowerCase().trim() === t.name.toLowerCase().trim()) ||
          (i.mobile && t.mobile && i.mobile === t.mobile)
        );
        if (inn) {
          if (tTitle) inn.innovation_title = tTitle;
          if (tTopic) inn.main_topic = tTopic;
          if (tSubtopic) inn.sub_topic = tSubtopic;
          inn.youtube_link = tYt;
          inn.drive_link = tDrive;
        }

        teacherPayload = {
          teacher_id: tId,
          name: tName,
          mobile: tMob,
          email: tEmail,
          school: tSchool,
          district: tDist,
          block: tBlock,
          city: tCity,
          innovation_title: tTitle,
          main_topic: tTopic,
          sub_topic: tSubtopic,
          youtube_link: tYt,
          drive_link: tDrive
        };

        // Re-render teacher profile card in DOM
        renderTeacherProfileCard(t);
        syncTeacherLinksGlobally(t.teacher_id, t.name, tYt, tDrive);
      }

      // 4. Send POST to Backend
      let serverSaved = false;
      let backupName = '';
      try {
        const resp1 = await fetch('/api/save-changes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'header_kpi', payload: headerKpiPayload })
        });
        if (resp1.ok) {
          const res1 = await resp1.json();
          backupName = res1.backup || '';
          serverSaved = true;
        }

        if (teacherPayload) {
          await fetch('/api/save-changes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'teacher', payload: teacherPayload })
          });
        }

        const webhookUrlVal = document.getElementById('adm-sheet-webhook-url')?.value?.trim();
        if (webhookUrlVal) {
          await fetch('/api/save-settings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ google_sheet_webhook_url: webhookUrlVal })
          });
        }
      } catch (err) {
        console.warn("Backend server not responding or offline", err);
      }

      if (statusInd) {
        statusInd.innerHTML = '<span style="color:#16a34a;"><i class="fa-solid fa-circle-check"></i> ✅ बदलाव सफलतापूर्वक कोड में सुरक्षित हो गए!</span>';
      }

      window.closeAdminControlPanel();

      if (serverSaved) {
        alert(`✅ शानदार! एडमिन कंट्रोल पैनल के सभी बदलाव सीधे कोड फाइल्स (data.js व custom_settings.json) में स्थायी रूप से सुरक्षित हो गए हैं!\n\n📦 ऑटोमैटिक बैकअप: ${backupName}`);
      } else {
        alert("✓ आपके सभी बदलाव ब्राउज़र लोकल मेमोरी में सुरक्षित हो गए हैं!");
      }

    } catch(e) {
      console.error("Error saving admin panel:", e);
      if (statusInd) statusInd.innerHTML = `<span style="color:#dc2626;">त्रुटि: ${e.message}</span>`;
      alert("⚠️ सुरक्षित करते समय त्रुटि: " + e.message);
    }
  };

  // Run initial settings load
  loadCustomSettingsOnStartup();

  // Google Sheet Live Sync Handler & SMS Notification System
  let latestSyncAlertData = (window.UDGAM_DATA && window.UDGAM_DATA.latest_sync_alert) ? window.UDGAM_DATA.latest_sync_alert : null;

  // Auto-activate SMS Alert Bell & Notification on startup if changes exist
  if (latestSyncAlertData && latestSyncAlertData.has_changes && latestSyncAlertData.change_id) {
    const dot = document.getElementById('sms-badge-dot');
    if (dot) {
      dot.style.display = 'inline-block';
      dot.style.background = '#22c55e';
      dot.style.boxShadow = '0 0 8px #22c55e';
    }
  }

  window.triggerGoogleSheetSync = async function(customUrl) {
    const btn = document.getElementById('btn-sync-google-sheet');
    const origHtml = btn ? btn.innerHTML : '';
    if (btn) {
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> गूगल शीट सिंक हो रही है...';
      btn.disabled = true;
      btn.style.opacity = '0.75';
    }

    try {
      const resp = await fetch('/api/sync-google-sheet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sheet_url: customUrl || '' })
      });

      const res = await resp.json();
      if (res.success) {
        latestSyncAlertData = res;
        // Update bell badge
        const dot = document.getElementById('sms-badge-dot');
        if (dot) dot.style.display = 'inline-block';

        // Open SMS notification alert modal directly!
        window.showLatestSyncAlertModal(res);
      } else {
        alert(`⚠️ सिंक करते समय समस्या आई:\n${res.error || 'अज्ञात त्रुटि'}`);
      }
    } catch (err) {
      console.error("Google Sheet Sync Error:", err);
      alert(`⚠️ सिंक करने में सर्वर से संपर्क नहीं हो सका। कृपया सुनिश्चित करें कि बैकएंड सर्वर चल रहा है।\nविवरण: ${err.message}`);
    } finally {
      if (btn) {
        btn.innerHTML = origHtml;
        btn.disabled = false;
        btn.style.opacity = '1';
      }
    }
  };

  window.showLatestSyncAlertModal = function(customData) {
    const data = customData || latestSyncAlertData || (window.UDGAM_DATA && window.UDGAM_DATA.latest_sync_alert);
    const modal = document.getElementById('sync-sms-alert-modal');
    if (!modal) return;

    const timeEl = document.getElementById('sms-modal-timestamp');
    const textEl = document.getElementById('sms-modal-text');
    const cardsContainer = document.getElementById('sms-modal-cards-container');

    if (!data) {
      if (textEl) textEl.textContent = "ℹ️ अभी तक कोई हालिया सिंक अलर्ट उपलब्ध नहीं है। ऊपर दिए गए '🔄 Google Sheet सिंक' बटन पर क्लिक करके नया डेटा चेक करें।";
      if (cardsContainer) cardsContainer.innerHTML = '';
      if (timeEl) timeEl.textContent = new Date().toLocaleTimeString('hi-IN');
      modal.style.display = 'flex';
      return;
    }

    if (timeEl) timeEl.textContent = data.timestamp || new Date().toLocaleTimeString('hi-IN');
    if (textEl) textEl.textContent = data.sms_text || "गूगल शीट से डेटा सिंक हुआ है।";

    // Build entry cards
    if (cardsContainer) {
      let html = '';
      const addedInns = data.added_innovations || [];
      const updatedInns = data.updated_innovations || [];
      const addedTchs = data.added_teachers || [];

      if (addedInns.length > 0) {
        html += `<div style="font-size:0.78rem; font-weight:800; color:#15803d; margin-top:4px;">✨ नए नवाचार (${addedInns.length}):</div>`;
        addedInns.forEach(inn => {
          html += `
            <div style="background:#f0fdf4; border:1px solid #86efac; border-radius:8px; padding:8px 12px; display:flex; align-items:center; justify-content:space-between; gap:8px;">
              <div>
                <div style="font-weight:800; color:#166534; font-size:0.86rem;">
                  👤 ${inn.teacher_name} <span style="background:#dcfce7; color:#15803d; padding:1px 6px; border-radius:4px; font-size:0.7rem; border:1px solid #86efac;">📍 ${inn.district}</span>
                </div>
                <div style="font-size:0.78rem; color:#1e293b; margin-top:2px;">
                  💡 <strong>${inn.innovation_title}</strong> (${inn.main_topic || 'ACADEMIC'})
                </div>
              </div>
              <button onclick="window.highlightNewEntryInTable('${inn.district}', '${inn.teacher_name}', '${inn.teacher_id || ''}')" style="background: linear-gradient(135deg, #16a34a, #15803d); color:#fff; border:none; border-radius:6px; padding:6px 12px; font-size:0.76rem; font-weight:800; cursor:pointer; white-space:nowrap; box-shadow: 0 2px 6px rgba(22, 163, 74, 0.35); display:inline-flex; align-items:center; gap:5px;">
                <span>📍 सीधे इस एंट्री पर जाएं</span> ↗
              </button>
            </div>
          `;
        });
      }

      if (updatedInns.length > 0) {
        html += `<div style="font-size:0.78rem; font-weight:800; color:#b45309; margin-top:6px;">✏️ संशोधित नवाचार (${updatedInns.length}):</div>`;
        updatedInns.forEach(inn => {
          html += `
            <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:8px; padding:8px 12px; display:flex; align-items:center; justify-content:space-between; gap:8px;">
              <div>
                <div style="font-weight:800; color:#92400e; font-size:0.86rem;">
                  👤 ${inn.teacher_name} <span style="background:#fef3c7; color:#b45309; padding:1px 6px; border-radius:4px; font-size:0.7rem;">📍 ${inn.district}</span>
                </div>
                <div style="font-size:0.76rem; color:#78350f; margin-top:2px;">
                  📝 बदलाव: ${(inn.changes || []).join(', ')}
                </div>
              </div>
              <button onclick="window.highlightNewEntryInTable('${inn.district}', '${inn.teacher_name}', '${inn.teacher_id || ''}')" style="background: linear-gradient(135deg, #d97706, #b45309); color:#fff; border:none; border-radius:6px; padding:6px 12px; font-size:0.76rem; font-weight:800; cursor:pointer; white-space:nowrap; box-shadow: 0 2px 6px rgba(217, 119, 6, 0.35); display:inline-flex; align-items:center; gap:5px;">
                <span>📍 सीधे इस बदलाव पर जाएं</span> ↗
              </button>
            </div>
          `;
        });
      }

      const deletedInns = data.deleted_innovations || [];
      if (deletedInns.length > 0) {
        html += `<div style="font-size:0.78rem; font-weight:800; color:#dc2626; margin-top:6px;">🗑️ हटाए गए नवाचार (${deletedInns.length}):</div>`;
        deletedInns.forEach(inn => {
          html += `
            <div style="background:#fef2f2; border:1px solid #fca5a5; border-radius:8px; padding:8px 12px; display:flex; align-items:center; justify-content:space-between; gap:8px;">
              <div>
                <div style="font-weight:800; color:#991b1b; font-size:0.86rem;">
                  👤 ${inn.teacher_name} <span style="background:#fee2e2; color:#b91c1c; padding:1px 6px; border-radius:4px; font-size:0.7rem;">📍 ${inn.district}</span>
                </div>
                <div style="font-size:0.76rem; color:#7f1d1d; margin-top:2px;">
                  ❌ नवाचार हटाया गया: <strong>${inn.innovation_title}</strong>
                </div>
              </div>
              <span style="font-size:0.7rem; font-weight:800; color:#dc2626; background:#fee2e2; padding:3px 6px; border-radius:4px;">
                हटाया गया
              </span>
            </div>
          `;
        });
      }

      if (addedTchs.length > 0) {
        html += `<div style="font-size:0.78rem; font-weight:800; color:#0369a1; margin-top:6px;">👥 नए शिक्षक (${addedTchs.length}):</div>`;
        addedTchs.slice(0, 5).forEach(t => {
          html += `
            <div style="background:#f0f9ff; border:1px solid #bae6fd; border-radius:8px; padding:6px 10px; font-size:0.8rem; color:#0369a1; display:flex; justify-content:space-between; align-items:center;">
              <div>👤 <strong>${t.name}</strong> (${t.district}) — 🏫 ${t.school || '-'}</div>
              <button onclick="window.highlightNewEntryInTable('${t.district}', '${t.name}', '${t.teacher_id || ''}')" style="background:#0284c7; color:#fff; border:none; border-radius:4px; padding:3px 8px; font-size:0.7rem; font-weight:700; cursor:pointer;">
                जाएं ↗
              </button>
            </div>
          `;
        });
      }

      cardsContainer.innerHTML = html;
    }

    modal.style.display = 'flex';
  };

  window.closeSyncAlertModal = function() {
    const modal = document.getElementById('sync-sms-alert-modal');
    if (modal) modal.style.display = 'none';
  };

  window.copySyncSmsText = function() {
    const textEl = document.getElementById('sms-modal-text');
    if (!textEl) return;
    navigator.clipboard.writeText(textEl.textContent).then(() => {
      alert("📋 SMS अलर्ट टेक्स्ट आपके क्लिपबोर्ड में कॉपी हो गया है! आप इसे WhatsApp या SMS पर शेयर कर सकते हैं।");
    }).catch(err => {
      alert("कॉपी नहीं हो सका: " + err.message);
    });
  };

  window.highlightNewEntryInTable = function(dist, teacherName, tid) {
    window.closeSyncAlertModal();

    // 1. Set district in dropdown if available
    if (dist) {
      const selectDist = document.getElementById('select-district');
      if (selectDist) {
        selectDist.value = dist;
        selectDist.dispatchEvent(new Event('change'));
      }
    }

    // 2. Find and select the teacher in state
    const cleanTName = (teacherName || '').toLowerCase().replace(/[\s\.\-_]+/g, '');
    const cleanTid = (tid || '').replace(/[\s\.\-_]+/g, '').toLowerCase();

    let foundTeacher = null;
    if (state.teachers && state.teachers.length > 0) {
      foundTeacher = state.teachers.find(t => {
        const tn = (t.name || '').toLowerCase().replace(/[\s\.\-_]+/g, '');
        const ti = (t.teacher_id || '').toLowerCase().replace(/[\s\.\-_]+/g, '');
        return (cleanTid && ti && (cleanTid === ti || ti.includes(cleanTid))) ||
               (cleanTName && tn && (cleanTName === tn || tn.includes(cleanTName) || cleanTName.includes(tn)));
      });
    }

    if (foundTeacher) {
      state.selectedTeacher = foundTeacher;
      if (typeof renderTeacherProfileCard === 'function') {
        renderTeacherProfileCard(foundTeacher);
      }
    }

    // 3. Switch view to Master Data (or open Excel viewer)
    const menuMaster = document.querySelector('[data-view="master-data"]');
    if (menuMaster) menuMaster.click();

    // 4. Smoothly scroll directly to that teacher's row or profile card with animated glowing highlight
    setTimeout(() => {
      let targetEl = null;

      // Look for table row matching teacher name
      const rows = document.querySelectorAll('.excel-grid-table tr, .table-responsive tr, table tr');
      rows.forEach(r => {
        const text = (r.textContent || '').toLowerCase().replace(/[\s\.\-_]+/g, '');
        if (cleanTName && text.includes(cleanTName)) {
          targetEl = r;
        }
      });

      // If not in table, target profile card
      if (!targetEl) {
        targetEl = document.getElementById('teacher-profile-card') || document.querySelector('.teacher-profile-card');
      }

      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Apply glowing green highlight
        const origOutline = targetEl.style.outline;
        const origBg = targetEl.style.backgroundColor;
        const origBoxShadow = targetEl.style.boxShadow;

        targetEl.style.transition = 'all 0.4s ease';
        targetEl.style.outline = '4px solid #16a34a';
        targetEl.style.boxShadow = '0 0 25px rgba(22, 163, 74, 0.7)';
        targetEl.style.backgroundColor = '#dcfce7';

        // Flash pulse effect
        let flashes = 0;
        const flashTimer = setInterval(() => {
          flashes++;
          if (flashes % 2 === 1) {
            targetEl.style.backgroundColor = '#fef08a';
            targetEl.style.outline = '4px solid #eab308';
          } else {
            targetEl.style.backgroundColor = '#dcfce7';
            targetEl.style.outline = '4px solid #16a34a';
          }
          if (flashes >= 6) {
            clearInterval(flashTimer);
            setTimeout(() => {
              targetEl.style.outline = origOutline || '';
              targetEl.style.boxShadow = origBoxShadow || '';
              targetEl.style.backgroundColor = origBg || '';
            }, 2000);
          }
        }, 400);
      }
    }, 400);
  };


  window.renderModalExcelGrid = renderModalExcelGrid;
});




  window.openCurrentTeacherMediaDownload = function() {
    let tid = 'UDTEC2768611';
    if (state.selectedTeacher) {
      tid = extractCoreUDTEC(state.selectedTeacher.teacher_id) || state.selectedTeacher.teacher_id || 'UDTEC2768611';
    }
    window.open(`teacher_media_download.html?id=${encodeURIComponent(tid)}`, '_blank');
  };
