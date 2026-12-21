const fs = require('fs');
global.window = global;
eval(fs.readFileSync('data.js', 'utf8'));

const DISTRICT_ALIASES = {
  // English names to standard Hindi
  "agra": "आगरा", "firozabad": "फिरोजाबाद", "mainpuri": "मैनपुरी", "mathura": "मथुरा",
  "aligarh": "अलीगढ़", "etah": "एटा", "hathras": "हाथरस", "kasganj": "कासगंज", "kanshi ram nagar": "कासगंज", "kanshiram nagar (kasganj)": "कासगंज", "kanshiram nagar": "कासगंज",
  "allahabad": "प्रयागराज", "prayagraj": "प्रयागराज", "prayagraaj": "प्रयागराज", "prayagraaj (allahabad)": "प्रयागराज", "fatehpur": "फतेहपुर", "kaushambi": "कौशाम्बी", "pratapgarh": "प्रतापगढ़",
  "azamgarh": "आजमगढ़", "ballia": "बलिया", "mau": "मऊ",
  "bareilly": "बरेली", "budaun": "बदायूं", "badaun": "बदायूं", "pilibhit": "पीलीभीत", "shahjahanpur": "शाहजहांपुर",
  "basti": "बस्ती", "sant kabir nagar": "संत कबीर नगर", "siddharth nagar": "सिद्धार्थनगर", "siddharthnagar": "सिद्धार्थनगर",
  "banda": "बांदा", "chitrakoot": "चित्रकूट", "hamirpur": "हमीरपुर", "mahoba": "महोबा",
  "gonda": "गोंडा", "balrampur": "बलरामपुर", "bahraich": "बहराइच", "shravasti": "श्रावस्ती",
  "gorakhpur": "गोरखपुर", "deoria": "देवरिया", "kushinagar": "कुशीनगर", "kushinagar (padrauna)": "कुशीनगर", "maharajganj": "महाराजगंज",
  "jhansi": "झांसी", "jalaun": "जालौन", "lalitpur": "ललितपुर",
  "kanpur": "कानपुर नगर", "kanpur nagar": "कानपुर नगर", "kanpur dehat": "कानपुर देहात", "auraiya": "औरैया", "etawah": "इटावा", "farrukhabad": "फर्रुखाबाद", "kannauj": "कन्नौज", "ramabai nagar": "कानपुर देहात",
  "lucknow": "लखनऊ", "hardoi": "हरदोई", "kheri": "लखीमपुर खीरी", "lakhimpur": "लखीमपुर खीरी", "lakhimpur kheri": "लखीमपुर खीरी", "lakhimpur - kheri": "लखीमपुर खीरी", "lakhimpur-kheri": "लखीमपुर खीरी", "rae bareli": "रायबरेली", "raebareli": "रायबरेली", "sitapur": "सीतापुर", "unnao": "उन्नाव",
  "meerut": "मेरठ", "baghpat": "बागपत", "bulandshahr": "बुलंदशहर", "gautam buddha nagar": "गौतम बुद्ध नगर", "gautam budh nagar": "गौतम बुद्ध नगर", "noida": "गौतम बुद्ध नगर", "ghaziabad": "गाजियाबाद", "hapur": "हापुड़", "hapur (panchsheel nagar)": "हापुड़", "panchsheel nagar": "हापुड़",
  "mirzapur": "मिर्ज़ापुर", "bhadohi": "भदोही", "sant ravidas nagar": "भदोही", "sonbhadra": "सोनभद्र",
  "moradabad": "मुरादाबाद", "bijnor": "बिजनौर", "amroha": "अमरोहा", "jyotiba phule nagar": "अमरोहा", "amroha (j.p. nagar)": "अमरोहा", "rampur": "रामपुर", "sambhal": "संभल", "bhim nagar": "संभल", "sambhal (bhim nagar)": "संभल",
  "saharanpur": "सहारनपुर", "muzaffarnagar": "मुजफ्फरनगर", "shamli": "शामली", "shamali": "शामली", "shamali (prabuddh nagar)": "शामली", "prabuddh nagar": "शामली",
  "varanasi": "वाराणसी", "chandauli": "चंदौली", "ghazipur": "गाजीपुर", "jaunpur": "जौनपुर", "banaras": "वाराणसी", "kashi": "वाराणसी",
  "ayodhya": "अयोध्या", "faizabad": "अयोध्या", "ambedkar nagar": "अम्बेडकर नगर", "ambedkarnagar": "अम्बेडकर नगर", "barabanki": "बाराबंकी", "sultanpur": "सुल्तानपुर", "amethi": "अमेठी", "chhatrapati shahuji maharaj nagar": "अमेठी", "amethi (chatrapati sahuji mahraj nagar": "अमेठी", "amethi (chatrapati sahuji mahraj nagar)": "अमेठी", "cs m nagar": "अमेठी",

  // Hindi spellings and variants (Bindi vs Chandrabindu, Half-letters)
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
  "अम्बेडकर नगर": "अम्बेडकर नगर",
  "अंबेडकर नगर": "अम्बेडकर नगर",
  "अम्बेडकरनगर": "अम्बेडकर नगर",
  "अंबेडकरनगर": "अम्बेडकर नगर",
  "शाहजहाँपुर": "शाहजहांपुर",
  "शाहजहांपुर": "शाहजहांपुर",
  "शाहजहाॅंपुर": "शाहजहांपुर",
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
  "कुशीनगर (पडरौना)": "कुशीनगर",
  "भदोही (संत रविदास नगर)": "भदोही",
  "अमेठी (छत्रपति शाहूजी महाराज नगर)": "अमेठी",
  "मिर्जापुर": "मिर्ज़ापुर",
  "मिर्ज़ापुर": "मिर्ज़ापुर"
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
  "बरेली": ["बरेली", "बदायूं", "पीलीभीत", "शाहजहांपुर"],
  "सहारनपुर": ["सहारनपुर", "मुजफ्फरनगर", "शामली"],
  "मुरादाबाद": ["मुरादाबाद", "बिजनौर", "अमरोहा", "रामपुर", "संभल"],
  "अलीगढ़": ["अलीगढ़", "एटा", "हाथरस", "कासगंज"],
  "आजमगढ़": ["आजमगढ़", "बलिया", "मऊ"],
  "देवीपाटन": ["गोंडा", "बलरामपुर", "बहराइच", "श्रावस्ती"],
  "चित्रकूट": ["बांदा", "चित्रकूट", "हमीरपुर", "महोबा"],
  "बस्ती": ["बस्ती", "संत कबीर नगर", "सिद्धार्थनगर"],
  "अयोध्या": ["अयोध्या", "अम्बेडकर नगर", "बाराबंकी", "सुल्तानपुर", "अमेठी"],
  "मिर्ज़ापुर": ["मिर्ज़ापुर", "भदोही", "सोनभद्र"]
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

  // 3. Remove internal hyphens/spaces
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
    .replace(/महराज/g, 'महाराज')
    .replace(/शाहजहाँपुर/g, 'शाहजहांपुर')
    .replace(/बदायूँ/g, 'बदायूं')
    .replace(/मिर्जापुर/g, 'मिर्ज़ापुर');

  if (DISTRICT_ALIASES[normHindi]) return DISTRICT_ALIASES[normHindi];

  // 5. Match against 75 districts in MANDAL_DATA
  for (const m in MANDAL_DATA) {
    for (const d of MANDAL_DATA[m]) {
      const dClean = d.toLowerCase();
      if (dClean === clean || d === normHindi || dClean === noParen) {
        return d;
      }
    }
  }

  // 6. Explicit specific checks
  if (clean === 'bareilly' || clean === 'बरेली') return 'बरेली';
  if (clean === 'raebareli' || clean === 'rae bareli' || clean === 'रायबरेली') return 'रायबरेली';
  if (clean === 'kanpur' || clean === 'कानपुर') return 'कानपुर नगर';
  if (clean === 'azamgarh' || clean === 'आजमगढ़') return 'आजमगढ़';
  if (clean.includes('shahjahan') || clean.includes('शाहज')) return 'शाहजहांपुर';
  if (clean.includes('budaun') || clean.includes('badaun') || clean.includes('बदाय')) return 'बदायूं';

  return raw;
}

const teachers = window.UDGAM_DATA.teacher_db;
const innovations = window.UDGAM_DATA.innovations;

const all75Dists = [];
Object.keys(MANDAL_DATA).forEach(m => MANDAL_DATA[m].forEach(d => all75Dists.push(d)));

let sumTch = 0, sumInn = 0;
const distResults = all75Dists.map((d, idx) => {
  const norm = normalizeDistrictName(d);
  const t = teachers.filter(tch => normalizeDistrictName(tch.district) === norm).length;
  const i = innovations.filter(inv => normalizeDistrictName(inv.district) === norm).length;
  sumTch += t;
  sumInn += i;
  return { dist: d, teachers: t, innovations: i };
});

const outsideUpTchs = teachers.filter(t => !all75Dists.map(d => normalizeDistrictName(d)).includes(normalizeDistrictName(t.district)));
const outsideUpInns = innovations.filter(i => !all75Dists.map(d => normalizeDistrictName(d)).includes(normalizeDistrictName(i.district)));

console.log('--- TEST RESULTS ---');
console.log('75 Districts Teachers Sum:', sumTch);
console.log('Outside UP Teachers Count:', outsideUpTchs.length);
console.log('Grand Total Teachers:', sumTch + outsideUpTchs.length, '(Target: 1461)');

console.log('75 Districts Innovations Sum:', sumInn);
console.log('Outside UP Innovations Count:', outsideUpInns.length);
console.log('Grand Total Innovations:', sumInn + outsideUpInns.length, '(Target: 123)');
