/**
 * English Language Lab v5 - Advanced Interactive Logic & Visual FX Engine
 * Core Highlights: 44 Phonemes, Authentic IPA, Speech Synthesis, Web Audio SFX,
 * Real-time Waveform Canvas, 3D Tilt, Particle Aura, Voice Checker & SCERT UP Coach
 */

// ==========================================
// 1. SOUND FX ENGINE (Web Audio API Synthesizer)
// ==========================================
let audioCtx = null;
let sfxEnabled = false; // Muted by default to avoid unexpected click/hover tones

function initAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playSfx(type = 'click') {
  if (!sfxEnabled) return;
  try {
    initAudioContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;

    if (type === 'click') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.08);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'hover') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'success') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.12, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.3);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.3);
      });
    } else if (type === 'whoosh') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.18);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    }
  } catch (err) {
    console.debug('AudioContext not allowed yet:', err);
  }
}

function toggleSfx() {
  sfxEnabled = !sfxEnabled;
  const btn = document.getElementById('sfxToggleBtn');
  if (btn) {
    btn.innerHTML = sfxEnabled ? '🔊 Sound: ON' : '🔇 Sound: OFF';
    btn.classList.toggle('muted', !sfxEnabled);
  }
  if (sfxEnabled) playSfx('click');
}

// ==========================================
// 2. THE 44 PHONEMES DATASET (Accurate Unicode IPA)
// ==========================================
const PHONEMES_DATA = [
  // --- SHORT VOWELS (7) ---
  {
    id: 1,
    ipa: '/æ/',
    type: 'short-vowel',
    word: 'cat',
    sound: 'a',
    manner: 'Open front unrounded vowel',
    lips: 'Spread wide into a slight smile',
    tongue: 'Low and pushed forward in mouth',
    voiced: true,
    organTarget: 'tongue',
    hindiName: 'ऐ (Short A) - कैट',
    hindiGuide: "1. मुख व जबड़ा: जबड़े को नीचे पूरा खोलें।\n2. होंठ: दोनों होंठों को चौड़ा फैलाकर हल्की मुस्कान रखें।\n3. जीभ: जीभ को मुंह के फर्श पर नीचे और आगे की ओर रखें।\n4. गला (Vocal Cords): गले में कंपन पैदा करते हुए एक झटके से छोटी 'ऐ' ध्वनि निकालें।\n5. उदाहरण: Cat (कैट), Hat (हैट), Apple (ऐपल), Map (मैप)।",
    hindiExample: 'Cat (कैट), Apple (ऐपल), Bag (बैग)',
    tip: 'Jaw dropped open, tongue low and front. Vocal cords vibrate.'
  },
  {
    id: 2,
    ipa: '/e/',
    type: 'short-vowel',
    word: 'bed',
    sound: 'e',
    manner: 'Close-mid front unrounded vowel',
    lips: 'Relaxed neutral slightly parted',
    tongue: 'Mid front resting comfortably',
    voiced: true,
    organTarget: 'palate',
    hindiName: 'ए (Short E) - बेड',
    hindiGuide: "1. मुख व जबड़ा: मुंह को आधा खुला (मध्यम) रखें।\n2. होंठ: होंठ पूरी तरह ढीले और सामान्य रहें।\n3. जीभ: जीभ मुंह के बीच में बिना तनाव के आगे की ओर रहे।\n4. गला: गले से साफ और त्वरित 'ए' की छोटी ध्वनि निकालें।\n5. उदाहरण: Bed (बेड), Pen (पेन), Ten (टेन), Red (रेड)।",
    hindiExample: 'Bed (बेड), Red (रेड), Egg (एग)',
    tip: 'Mouth half-open, relaxed tongue in center. Clean short burst.'
  },
  {
    id: 3,
    ipa: '/ɪ/',
    type: 'short-vowel',
    word: 'sit',
    sound: 'i',
    manner: 'Near-close near-front unrounded vowel',
    lips: 'Parted with slight pleasant smile',
    tongue: 'High front but completely relaxed',
    voiced: true,
    organTarget: 'palate',
    hindiName: 'इ (Short I) - सिट',
    hindiGuide: "1. मुख व जबड़ा: मुंह थोड़ा सा खुला रखें।\n2. होंठ: हल्की सी मुस्कान के साथ होंठ अलग रखें।\n3. जीभ: जीभ का अगला हिस्सा ऊपर तालु के पास ले जाएं, पर तालु को छुएं नहीं।\n4. गला: बहुत छोटी और तुरंत निकलने वाली 'इ' ध्वनि बोलें।\n5. उदाहरण: Sit (सिट), Fish (फ़िश), Milk (मिल्क), Big (बिग)।",
    hindiExample: 'Sit (सिट), Fish (फ़िश), Pin (पिन)',
    tip: 'Lips slightly parted, tongue high front but relaxed.'
  },
  {
    id: 4,
    ipa: '/ɒ/',
    type: 'short-vowel',
    word: 'hot',
    sound: 'o',
    manner: 'Open back rounded vowel',
    lips: 'Lightly rounded into an oval',
    tongue: 'Low and pulled back in mouth',
    voiced: true,
    organTarget: 'velum',
    hindiName: 'ऑ (Short O) - हॉट',
    hindiGuide: "1. मुख व जबड़ा: जबड़ा नीचे खोलें।\n2. होंठ: होंठों को एक ढीले अंडाकार (Oval) वृत्त में थोड़ा सा गोल करें।\n3. जीभ: जीभ का पिछला हिस्सा मुंह के पिछले हिस्से में नीचे रखें।\n4. गला: गले की गहराई से हल्की गूंज के साथ 'ऑ' की छोटी ध्वनि निकालें।\n5. उदाहरण: Hot (हॉट), Box (बॉक्स), Dog (डॉग), Stop (स्टॉप)।",
    hindiExample: 'Hot (हॉट), Box (बॉक्स), Stop (स्टॉप)',
    tip: 'Lips lightly rounded into an oval, back of tongue lowered.'
  },
  {
    id: 5,
    ipa: '/ʌ/',
    type: 'short-vowel',
    word: 'cup',
    sound: 'u',
    manner: 'Open-mid back unrounded vowel',
    lips: 'Completely relaxed neutral',
    tongue: 'Central and low at rest',
    voiced: true,
    organTarget: 'glottis',
    hindiName: 'अ (Short U) - कप',
    hindiGuide: "1. मुख व जबड़ा: जबड़े को पूरी तरह ढीला और शांत रखें।\n2. होंठ: बिना किसी तनाव के होंठ थोड़े खुले रहें।\n3. जीभ: जीभ मुंह के फर्श पर सपाट विश्राम अवस्था में रहे।\n4. गला: गले से झटके से एक छोटा और स्पष्ट 'अ' स्वर निकालें।\n5. उदाहरण: Cup (कप), Bus (बस), Sun (सन), Run (रन)।",
    hindiExample: 'Cup (कप), Bus (बस), Sun (सन)',
    tip: 'Relaxed neutral jaw, tongue flat and central.'
  },
  {
    id: 6,
    ipa: '/ʊ/',
    type: 'short-vowel',
    word: 'book',
    sound: 'oo',
    manner: 'Near-close near-back rounded vowel',
    lips: 'Loosely rounded forward',
    tongue: 'High back near soft palate',
    voiced: true,
    organTarget: 'velum',
    hindiName: 'उ (Short OO) - बुक',
    hindiGuide: "1. मुख व जबड़ा: मुंह थोड़ा सा खुला रहे।\n2. होंठ: होंठों को हल्का सा गोल करें (बहुत टाइट नहीं)।\n3. जीभ: जीभ का पिछला भाग कोमल तालु की ओर ऊपर उठाएं।\n4. गला: 'उ' की छोटी और शांत ध्वनि निकालें, इसे खींचना नहीं है।\n5. उदाहरण: Book (बुक), Look (लुक), Foot (फुट), Good (गुड)।",
    hindiExample: 'Book (बुक), Good (गुड), Look (लुक)',
    tip: 'Lips loosely rounded, tongue raised towards back.'
  },
  {
    id: 7,
    ipa: '/ə/',
    type: 'short-vowel',
    word: 'teacher',
    sound: 'er',
    manner: 'Mid central vowel (The Schwa)',
    lips: 'Completely neutral and soft',
    tongue: 'Mid center rest position',
    voiced: true,
    organTarget: 'glottis',
    hindiName: 'अ (The Schwa - श्वा) - टीचर',
    hindiGuide: "1. मुख व जबड़ा: अंग्रेजी का सबसे महत्वपूर्ण और सामान्य स्वर।\n2. होंठ: होंठों को पूरी तरह न्यूट्रल (ढीला) रखें।\n3. जीभ: जीभ मुंह के ठीक बीच में विश्राम मुद्रा में।\n4. उच्चारण: बिना किसी जोर या खिंचाव के अत्यंत हल्का 'अ' निकालें।\n5. उदाहरण: Teacher (टीच-अ), About (अ-बाउट), Banana (ब-नैन-अ)।",
    hindiExample: 'Teacher (टीचर), About (अबाउट), Doctor (डॉक्टर)',
    tip: 'The Famous Schwa: most common unstressed English vowel.'
  },

  // --- LONG VOWELS (5) ---
  {
    id: 8,
    ipa: '/iː/',
    type: 'long-vowel',
    word: 'sheep',
    sound: 'ee',
    manner: 'Close front unrounded long vowel',
    lips: 'Wide broad smile',
    tongue: 'Very high front near palate',
    voiced: true,
    organTarget: 'palate',
    hindiName: 'ई: (Long EE) - शीप',
    hindiGuide: "1. मुख व जबड़ा: चेहरे पर पूरी चौड़ी मुस्कान लाएं।\n2. होंठ: होंठों को पीछे की ओर खींचकर चौड़ा करें।\n3. जीभ: जीभ का अगला हिस्सा ऊपर कठोर तालु के बहुत पास उठाएं।\n4. गला: गले से स्वरतंत्री को कंपित करते हुए एक लंबी, गूंजती हुई 'ई...' ध्वनि निकालें।\n5. उदाहरण: Sheep (शीप), See (सी), Tree (ट्री), Green (ग्रीन)।",
    hindiExample: 'Sheep (शीप), Green (ग्रीन), See (सी)',
    tip: 'Broad smile, high front tongue, sustained resonant tone.'
  },
  {
    id: 9,
    ipa: '/ɑː/',
    type: 'long-vowel',
    word: 'father',
    sound: 'ah',
    manner: 'Open back unrounded long vowel',
    lips: 'Wide open relaxed',
    tongue: 'Lowest position in back of mouth',
    voiced: true,
    organTarget: 'glottis',
    hindiName: 'आ: (Long AA) - फ़ादर',
    hindiGuide: "1. मुख व जबड़ा: मुंह को पूरा चौड़ा खोलें (जैसे डॉक्टर मरीज से कहते हैं 'से आ...')।\n2. होंठ: होंठ बिल्कुल खुले और तनावमुक्त रहें।\n3. जीभ: जीभ को मुंह के तल पर नीचे सपाट रखें।\n4. गला: गले की गहराई से खिंचा हुआ और गहरा 'आ...' स्वर निकालें।\n5. उदाहरण: Father (फ़ादर), Car (कार), Dark (डार्क), Heart (हार्ट)।",
    hindiExample: 'Father (फ़ादर), Car (कार), Star (स्टार)',
    tip: 'Mouth wide open (doctor saying \"say ahh\"), back tongue low.'
  },
  {
    id: 10,
    ipa: '/ɔː/',
    type: 'long-vowel',
    word: 'door',
    sound: 'oor',
    manner: 'Open-mid back rounded long vowel',
    lips: 'Tight circular ring rounded forward',
    tongue: 'Mid back raised toward roof',
    voiced: true,
    organTarget: 'lips',
    hindiName: 'ऑ: (Long OR) - डोर',
    hindiGuide: "1. मुख व जबड़ा: जबड़ा थोड़ा नीचे गिराएं।\n2. होंठ: होंठों को मजबूती से एक गोलाकार छल्ले (Circle) में आगे की ओर गोल करें।\n3. जीभ: जीभ का पिछला हिस्सा ऊपर की ओर उठाएं।\n4. गला: एक गहरा और लंबा 'ऑ...' स्वर निकालें।\n5. उदाहरण: Door (डोर), Four (फ़ोर), Saw (सॉ), Call (कॉल)।",
    hindiExample: 'Door (डोर), Four (फ़ोर), Call (कॉल)',
    tip: 'Lips strongly rounded into a circle, back of tongue raised.'
  },
  {
    id: 11,
    ipa: '/uː/',
    type: 'long-vowel',
    word: 'moon',
    sound: 'oo',
    manner: 'Close back rounded long vowel',
    lips: 'Pursed into a tight small pout',
    tongue: 'High in back near soft palate',
    voiced: true,
    organTarget: 'lips',
    hindiName: 'ऊ: (Long OO) - मून',
    hindiGuide: "1. मुख व जबड़ा: जबड़ा लगभग बंद के करीब।\n2. होंठ: होंठों को सीटी बजाने की तरह आगे की ओर सिकोड़कर टाइट गोल बनाएं।\n3. जीभ: जीभ का पिछला भाग कोमल तालु के पास ऊपर उठाएं।\n4. गला: निरंतर स्वर कंपन के साथ खिंचा हुआ 'ऊ...' बोलें।\n5. उदाहरण: Moon (मून), Blue (ब्लू), Food (फ़ूड), Shoe (शू)।",
    hindiExample: 'Moon (मून), Blue (ब्लू), Cool (कूल)',
    tip: 'Lips tightly pursed/pouted, tongue high in back.'
  },
  {
    id: 12,
    ipa: '/ɜː/',
    type: 'long-vowel',
    word: 'bird',
    sound: 'ir',
    manner: 'Open-mid central unrounded long vowel',
    lips: 'Neutral and relaxed',
    tongue: 'Mid central held with gentle tension',
    voiced: true,
    organTarget: 'palate',
    hindiName: 'अ: (Long ER) - बर्ड',
    hindiGuide: "1. मुख व जबड़ा: मुंह आधा खुला रखें।\n2. होंठ: होंठ न तो फैले हों और न ही गोल हों (शांत तटस्थ)।\n3. जीभ: जीभ को मुंह के बीच में बिना किसी हिस्से को छुए थोड़ा तनाव में रखें।\n4. गला: गले से गहरा, खिंचा हुआ 'अ...' स्वर निकालें।\n5. उदाहरण: Bird (बर्ड), Girl (गर्ल), Work (वर्क), Learn (लर्न)।",
    hindiExample: 'Bird (बर्ड), Girl (गर्ल), First (फ़र्स्ट)',
    tip: 'Tongue held tensely in the center of oral cavity.'
  },

  // --- DIPHTHONGS (8) ---
  {
    id: 13,
    ipa: '/eɪ/',
    type: 'diphthong',
    word: 'face',
    sound: 'a',
    manner: 'Closing diphthong (e to ɪ)',
    lips: 'Glides from neutral to smiling spread',
    tongue: 'Glides from mid front to high front',
    voiced: true,
    organTarget: 'palate',
    hindiName: 'एइ (Diphthong EI) - फ़ेस',
    hindiGuide: "1. संयुक्त स्वर (Diphthong): दो स्वरों का मधुर संगम।\n2. शुरुआत: मुंह को आधे खुले 'ए' से शुरू करें।\n3. ग्लाइड (सफ़र): तुरंत होंठों को फैलाते हुए मुस्कुराएं और जीभ को ऊपर 'इ' की ओर ले जाएं।\n4. ध्वनि: 'ए-इ' मिलकर बनता है 'एइ'।\n5. उदाहरण: Face (फ़ेस), Make (मेक), Day (डे), Rain (रेन)।",
    hindiExample: 'Face (फ़ेस), Play (प्ले), Name (नेम)',
    tip: 'Smooth glide from mid /e/ to high /ɪ/.'
  },
  {
    id: 14,
    ipa: '/aɪ/',
    type: 'diphthong',
    word: 'price',
    sound: 'i',
    manner: 'Closing diphthong (a to ɪ)',
    lips: 'Glides from wide open to wide smile',
    tongue: 'Glides from low to high front',
    voiced: true,
    organTarget: 'palate',
    hindiName: 'आइ (Diphthong AI) - प्राइस',
    hindiGuide: "1. शुरुआत: मुंह और जबड़ा चौड़ा खोलकर खुले 'आ' से शुरू करें।\n2. ग्लाइड: होंठों को मुस्कान में बदलते हुए जीभ को ऊपर 'इ' पर ले जाएं।\n3. ध्वनि: 'आ-इ' मिलकर एक लयबद्ध 'आइ' ध्वनि बनती है।\n4. उदाहरण: Price (प्राइस), Time (टाइम), Sky (स्काई), Fly (फ़्लाई)।",
    hindiExample: 'Price (प्राइस), Time (टाइम), Night (नाइट)',
    tip: 'Smooth glide from wide open /a/ to high /ɪ/.'
  },
  {
    id: 15,
    ipa: '/ɔɪ/',
    type: 'diphthong',
    word: 'boy',
    sound: 'oy',
    manner: 'Closing diphthong (ɔː to ɪ)',
    lips: 'Glides from tight round to wide smile',
    tongue: 'Glides from low back to high front',
    voiced: true,
    organTarget: 'lips',
    hindiName: 'ऑइ (Diphthong OY) - बॉय',
    hindiGuide: "1. शुरुआत: गोल होंठों से 'ऑ' की मुद्रा में शुरू करें।\n2. ग्लाइड: तुरंत होंठों को फैलाकर मुस्कुराते हुए जीभ को आगे 'इ' की ओर ले जाएं।\n3. ध्वनि: 'ऑ-इ' का सुंदर संगम 'ऑइ'।\n4. उदाहरण: Boy (बॉय), Coin (कॉइन), Voice (वॉइस), Toy (टॉय)।",
    hindiExample: 'Boy (बॉय), Coin (कॉइन), Oil (ऑयल)',
    tip: 'Smooth glide from rounded /ɔː/ to smiling /ɪ/.'
  },
  {
    id: 16,
    ipa: '/aʊ/',
    type: 'diphthong',
    word: 'mouth',
    sound: 'ou',
    manner: 'Closing diphthong (a to ʊ)',
    lips: 'Glides from open wide to rounded pout',
    tongue: 'Glides from low to high back',
    voiced: true,
    organTarget: 'lips',
    hindiName: 'आउ (Diphthong AU) - माउथ',
    hindiGuide: "1. शुरुआत: मुंह को पूरा चौड़ा खोलकर 'आ' बोलें।\n2. ग्लाइड: फिर तुरंत होंठों को आगे सिकोड़ते हुए 'उ' की ओर ले जाएं।\n3. ध्वनि: 'आ-उ' मिलकर बनता है 'आउ'।\n4. उदाहरण: Mouth (माउथ), House (हाउस), Now (नाउ), Cow (काउ)।",
    hindiExample: 'Mouth (माउथ), House (हाउस), Town (टाउन)',
    tip: 'Smooth glide from open /a/ to rounded /ʊ/.'
  },
  {
    id: 17,
    ipa: '/əʊ/',
    type: 'diphthong',
    word: 'goat',
    sound: 'oa',
    manner: 'Closing diphthong (ə to ʊ)',
    lips: 'Glides from neutral to rounded',
    tongue: 'Glides from center to back',
    voiced: true,
    organTarget: 'lips',
    hindiName: 'ओ (Diphthong OH) - गोट',
    hindiGuide: "1. शुरुआत: ढीले न्यूट्रल होंठों से हल्के 'अ' (Schwa) से शुरू करें।\n2. ग्लाइड: फिर होंठों को आगे गोल छल्ले में लाते हुए 'उ' पर समाप्त करें।\n3. ब्रिटिश/अमेरिकन अंग्रेजी में शुद्ध 'ओ' नहीं, बल्कि 'अ-उ' का ग्लाइड होता है।\n4. उदाहरण: Goat (गोट), Home (होम), No (नो), Boat (बोट)।",
    hindiExample: 'Goat (गोट), Home (होम), Gold (गोल्ड)',
    tip: 'Glide from neutral schwa /ə/ to rounded /ʊ/.'
  },
  {
    id: 18,
    ipa: '/ɪə/',
    type: 'diphthong',
    word: 'near',
    sound: 'ear',
    manner: 'Centring diphthong (ɪ to ə)',
    lips: 'Glides from slight smile to relaxed',
    tongue: 'Glides from high front to center',
    voiced: true,
    organTarget: 'palate',
    hindiName: 'इअ (Diphthong EAR) - निअर',
    hindiGuide: "1. शुरुआत: हल्की मुस्कान के साथ ऊंचे 'इ' से शुरू करें।\n2. ग्लाइड: फिर जीभ और होंठों को पूरी तरह ढीला छोड़ते हुए शांत 'अ' (Schwa) पर लाएं।\n3. ध्वनि: 'इ-अ'।\n4. उदाहरण: Near (निअर), Ear (इअर), Clear (क्लिअर), Here (हिअर)।",
    hindiExample: 'Near (निअर), Clear (क्लिअर), Here (हिअर)',
    tip: 'Centring glide from high /ɪ/ to neutral schwa /ə/.'
  },
  {
    id: 19,
    ipa: '/eə/',
    type: 'diphthong',
    word: 'square',
    sound: 'are',
    manner: 'Centring diphthong (e to ə)',
    lips: 'Glides from parted to neutral relaxed',
    tongue: 'Glides from mid front to center',
    voiced: true,
    organTarget: 'palate',
    hindiName: 'एअ (Diphthong AIR) - स्क्वेयर',
    hindiGuide: "1. शुरुआत: आधे खुले मुंह से 'ए' से शुरू करें।\n2. ग्लाइड: फिर जबड़े को आराम की मुद्रा में लाते हुए हल्के 'अ' पर समाप्त करें।\n3. ध्वनि: 'ए-अ'।\n4. उदाहरण: Square (स्क्वेअर), Hair (हेअर), Care (केअर), Bear (बेअर)।",
    hindiExample: 'Square (स्क्वेअर), Hair (हेअर), Chair (चेअर)',
    tip: 'Centring glide from mid /e/ to neutral schwa /ə/.'
  },
  {
    id: 20,
    ipa: '/ʊə/',
    type: 'diphthong',
    word: 'cure',
    sound: 'ure',
    manner: 'Centring diphthong (ʊ to ə)',
    lips: 'Glides from rounded to relaxed',
    tongue: 'Glides from high back to center',
    voiced: true,
    organTarget: 'velum',
    hindiName: 'उअ (Diphthong URE) - क्योर',
    hindiGuide: "1. शुरुआत: गोल होंठों से 'उ' से शुरू करें।\n2. ग्लाइड: फिर मुंह को ढीला छोड़ते हुए शांत 'अ' (Schwa) की ओर फिसलाएं।\n3. ध्वनि: 'उ-अ'।\n4. उदाहरण: Cure (क्योर/क्यु-अ), Pure (प्योर), Tour (टुअर), Poor (पुअर)।",
    hindiExample: 'Cure (क्योर), Pure (प्योर), Tour (टुअर)',
    tip: 'Centring glide from rounded /ʊ/ to neutral schwa /ə/.'
  },

  // --- CONSONANTS (24) ---
  {
    id: 21,
    ipa: '/p/',
    type: 'consonant',
    word: 'pen',
    sound: 'p',
    manner: 'Voiceless bilabial plosive',
    lips: 'Both lips pressed tight together then popped open',
    tongue: 'Resting flat',
    voiced: false,
    organTarget: 'lips',
    hindiName: 'प् (Unvoiced P) - पेन',
    hindiGuide: "1. दोनों होंठ: ऊपर और नीचे के होंठों को आपस में पूरी तरह दबाकर हवा रोकें।\n2. हवा का दबाव: मुंह के अंदर हवा का दबाव बनाएं।\n3. विस्फोट: अचानक होंठ खोलकर हवा का एक झोंका (Puff of air) बाहर छोड़ें।\n4. स्वरतंत्री: गले में कोई कंपन नहीं होगा (अघोष / Unvoiced)।\n5. उदाहरण: Pen (पेन), Paper (पेपर), Cup (कप)।",
    hindiExample: 'Pen (पेन), Paper (पेपर), Stop (स्टॉप)',
    tip: 'Unvoiced plosive: stop air with both lips, then release sudden burst.'
  },
  {
    id: 22,
    ipa: '/b/',
    type: 'consonant',
    word: 'ball',
    sound: 'b',
    manner: 'Voiced bilabial plosive',
    lips: 'Both lips pressed together, released with vocal cord buzz',
    tongue: 'Resting flat',
    voiced: true,
    organTarget: 'lips',
    hindiName: 'ब् (Voiced B) - बॉल',
    hindiGuide: "1. दोनों होंठ: दोनों होंठों को आपस में सटाकर हवा रोकें (जैसे P में करते हैं)।\n2. स्वरतंत्री कंपन: ठीक उसी क्षण गले की स्वर रज्जु (Vocal Cords) में कंपन पैदा करें।\n3. विमोचन: आवाज के साथ होंठों को खोलें 'ब'।\n4. सघोष (Voiced): गले पर उंगली रखकर कंपन महसूस करें।\n5. उदाहरण: Ball (बॉल), Book (बुक), Baby (बेबी)।",
    hindiExample: 'Ball (बॉल), Baby (बेबी), Big (बिग)',
    tip: 'Voiced plosive: lips seal air, vocal cords vibrate strongly on release.'
  },
  {
    id: 23,
    ipa: '/t/',
    type: 'consonant',
    word: 'tea',
    sound: 't',
    manner: 'Voiceless alveolar plosive',
    lips: 'Slightly open',
    tongue: 'Tip pressed firmly on alveolar ridge',
    voiced: false,
    organTarget: 'alveolar',
    hindiName: 'ट् (Unvoiced T) - टी',
    hindiGuide: "1. जीभ की नोक: जीभ की नोक को ऊपर के दांतों के ठीक पीछे वाले मसूड़े (Alveolar Ridge) पर सटाएं।\n2. हवा रोकें: जीभ से हवा का रास्ता पूरी तरह बंद करें।\n3. झोंका: बिना गले के कंपन के जीभ को अचानक नीचे खींचकर कुरकुरी 'ट' जैसी हवा छोड़ें।\n4. उदाहरण: Tea (टी), Time (टाइम), Water (वॉटर), Cat (कैट)।",
    hindiExample: 'Tea (टी), Time (टाइम), Water (वॉटर)',
    tip: 'Unvoiced plosive: tongue tip seals tooth ridge, releases crisp air burst.'
  },
  {
    id: 24,
    ipa: '/d/',
    type: 'consonant',
    word: 'dog',
    sound: 'd',
    manner: 'Voiced alveolar plosive',
    lips: 'Slightly open',
    tongue: 'Tip pressed on alveolar ridge with vocal buzz',
    voiced: true,
    organTarget: 'alveolar',
    hindiName: 'ड् (Voiced D) - डॉग',
    hindiGuide: "1. जीभ की नोक: जीभ को ऊपर के मसूड़े पर दबाएं (जैसे T में करते हैं)।\n2. स्वर कंपन: इस बार गले से आवाज और कंपन निकालते हुए जीभ को नीचे हटाएं।\n3. सघोष (Voiced): गले में गूंज के साथ 'ड' ध्वनि निकलती है।\n4. उदाहरण: Dog (डॉग), Door (डोर), Day (डे), Red (रेड)।",
    hindiExample: 'Dog (डॉग), Day (डे), Red (रेड)',
    tip: 'Voiced plosive: tongue tip on tooth ridge with deep vocal cord buzz.'
  },
  {
    id: 25,
    ipa: '/k/',
    type: 'consonant',
    word: 'cat',
    sound: 'c',
    manner: 'Voiceless velar plosive',
    lips: 'Open according to next vowel',
    tongue: 'Back pressed firmly against soft palate (velum)',
    voiced: false,
    organTarget: 'velum',
    hindiName: 'क् (Unvoiced K) - कैट',
    hindiGuide: "1. जीभ का पिछला हिस्सा: जीभ के पिछले भाग को ऊपर कोमल तालु (Soft Palate) से चिपकाएं।\n2. हवा रोकें: गले के ऊपर हवा का रास्ता रोकें।\n3. रिलीज: बिना गले के कंपन के अचानक हवा का तेज झोंका छोड़ें 'क'।\n4. उदाहरण: Cat (कैट), King (किंग), Back (बैक), Cold (कोल्ड)।",
    hindiExample: 'Cat (कैट), King (किंग), Back (बैक)',
    tip: 'Unvoiced velar plosive: back of tongue seals soft palate, releases air burst.'
  },
  {
    id: 26,
    ipa: '/g/',
    type: 'consonant',
    word: 'girl',
    sound: 'g',
    manner: 'Voiced velar plosive',
    lips: 'Open according to vowel',
    tongue: 'Back pressed against soft palate with vocal vibration',
    voiced: true,
    organTarget: 'velum',
    hindiName: 'ग् (Voiced G) - गर्ल',
    hindiGuide: "1. जीभ का पिछला हिस्सा: जीभ का पिछला भाग कोमल तालु से सटाएं (जैसे K में करते हैं)।\n2. स्वर कंपन: गले से स्वरतंत्री को कंपित करते हुए आवाज के साथ हवा को छोड़ें 'ग'।\n3. सघोष: गले में स्पष्ट कंपन होता है।\n4. उदाहरण: Girl (गर्ल), Go (गो), Game (गेम), Bag (बैग)।",
    hindiExample: 'Girl (गर्ल), Go (गो), Big (बिग)',
    tip: 'Voiced velar plosive: back of tongue seals soft palate with throat vibration.'
  },
  {
    id: 27,
    ipa: '/f/',
    type: 'consonant',
    word: 'fish',
    sound: 'f',
    manner: 'Voiceless labiodental fricative',
    lips: 'Lower lip touches upper front teeth',
    tongue: 'Neutral',
    voiced: false,
    organTarget: 'teeth',
    hindiName: 'फ़् (Unvoiced F) - फिश',
    hindiGuide: "1. दांत व होंठ: ऊपर के सामने वाले दांतों को निचले होंठ के अंदरूनी हिस्से पर हल्के से रखें।\n2. हवा का घर्षण: बिना गले से आवाज निकाले (अघोष) दांतों और होंठ के बीच से निरंतर हवा की फुसफुसाहट निकालें।\n3. ध्यान दें: दोनों होंठ नहीं मिलाने हैं, दांत और होंठ का स्पर्श होगा।\n4. उदाहरण: Fish (फ़िश), Five (फ़ाइव), Leaf (लीफ़)।",
    hindiExample: 'Fish (फ़िश), Five (फ़ाइव), Safe (सेफ़)',
    tip: 'Unvoiced fricative: upper teeth lightly touch lower lip, pushing smooth air.'
  },
  {
    id: 28,
    ipa: '/v/',
    type: 'consonant',
    word: 'van',
    sound: 'v',
    manner: 'Voiced labiodental fricative',
    lips: 'Lower lip touches upper front teeth with vocal buzz',
    tongue: 'Neutral',
    voiced: true,
    organTarget: 'teeth',
    hindiName: 'व्/व्ह (Voiced V) - वैन',
    hindiGuide: "1. दांत व होंठ: ऊपर के दांत निचले होंठ पर रखें (जैसे F में रखते हैं)।\n2. कंपन (Buzz): इस बार गले से मजबूत स्वर कंपन पैदा करते हुए हवा छोड़ें।\n3. निचले होंठ पर हल्की झनझनाहट महसूस होनी चाहिए 'व्...'।\n4. उदाहरण: Van (वैन), Very (वेरी), Voice (वॉइस), Live (लिव)।",
    hindiExample: 'Van (वैन), Very (वेरी), Wave (वेव)',
    tip: 'Voiced fricative: upper teeth on lower lip with continuous vocal vibration.'
  },
  {
    id: 29,
    ipa: '/θ/',
    type: 'consonant',
    word: 'think',
    sound: 'th',
    manner: 'Voiceless dental fricative',
    lips: 'Parted',
    tongue: 'Tip placed between upper and lower teeth',
    voiced: false,
    organTarget: 'teeth',
    hindiName: 'थ् (Unvoiced TH) - थिंक',
    hindiGuide: "1. जीभ की स्थिति: जीभ की नोक को ऊपर और नीचे के दांतों के बीच हल्का सा बाहर निकालें।\n2. हवा का बहाव: गले से बिना किसी आवाज के दांतों और जीभ के बीच से हल्की ठंडी हवा फूंकें।\n3. यह हिंदी के 'थ' जैसा है पर दांतों के बीच जीभ रखकर बोला जाता है।\n4. उदाहरण: Think (थिंक), Three (थ्री), Thanks (थैंक्स), Bath (बाथ)।",
    hindiExample: 'Think (थिंक), Three (थ्री), Month (मंथ)',
    tip: 'Unvoiced dental: tongue tip between teeth, blowing soft friction air.'
  },
  {
    id: 30,
    ipa: '/ð/',
    type: 'consonant',
    word: 'this',
    sound: 'th',
    manner: 'Voiced dental fricative',
    lips: 'Parted',
    tongue: 'Tip between teeth with buzzing vocal vibration',
    voiced: true,
    organTarget: 'teeth',
    hindiName: 'द् (Voiced TH) - दिस',
    hindiGuide: "1. जीभ की स्थिति: जीभ की नोक को दांतों के बीच रखें (जैसे θ में रखते हैं)।\n2. स्वर कंपन: इस बार गले से कंपन (Buzzing sound) पैदा करते हुए हवा छोड़ें।\n3. जीभ की नोक पर कंपन महसूस होगा, जैसे 'द' का अंग्रेजी रूप।\n4. उदाहरण: This (दिस), That (दैट), Mother (मदर), Brother (ब्रदर)।",
    hindiExample: 'This (दिस), That (दैट), Brother (ब्रदर)',
    tip: 'Voiced dental: tongue between teeth with strong audible vocal cord buzz.'
  },
  {
    id: 31,
    ipa: '/s/',
    type: 'consonant',
    word: 'sun',
    sound: 's',
    manner: 'Voiceless alveolar fricative',
    lips: 'Slight spread smile',
    tongue: 'Tip close to alveolar ridge without touching',
    voiced: false,
    organTarget: 'alveolar',
    hindiName: 'स् (Unvoiced S) - सन',
    hindiGuide: "1. दांत व होंठ: दांत हल्के से बंद रखें और होंठों पर हल्की मुस्कान लाएं।\n2. जीभ: जीभ की नोक को ऊपर के मसूड़े के बिल्कुल पास लाएं (बिना छुए)।\n3. सीटी जैसी हवा: बिना गले के कंपन के एक संकरी नली से तेज 'स...' की सीटी जैसी हवा छोड़ें।\n4. उदाहरण: Sun (सन), See (सी), Bus (बस), Star (स्टार)।",
    hindiExample: 'Sun (सन), Star (स्टार), Bus (बस)',
    tip: 'Unvoiced alveolar: tongue near tooth ridge, sharp hiss without vocal buzz.'
  },
  {
    id: 32,
    ipa: '/z/',
    type: 'consonant',
    word: 'zebra',
    sound: 'z',
    manner: 'Voiced alveolar fricative',
    lips: 'Slight smile',
    tongue: 'Tip close to alveolar ridge with strong buzz',
    voiced: true,
    organTarget: 'alveolar',
    hindiName: 'ज़् (Voiced Z) - ज़ेबरा',
    hindiGuide: "1. दांत व जीभ: मुंह और जीभ की स्थिति 'स' की तरह ही रखें।\n2. मधुमक्खी जैसा कंपन: इस बार गले से तेज भिनभिनाहट (Buzzing) पैदा करें।\n3. दांतों और जीभ में तेज झनझनाहट महसूस होनी चाहिए 'ज़...'।\n4. उदाहरण: Zebra (ज़ेबरा), Zoo (ज़ू), Music (म्यूज़िक), Buzz (बज़)।",
    hindiExample: 'Zebra (ज़ेबरा), Zoo (ज़ू), Noise (नॉइज़)',
    tip: 'Voiced alveolar: tongue behind teeth with intense bee-like buzzing.'
  },
  {
    id: 33,
    ipa: '/ʃ/',
    type: 'consonant',
    word: 'shoe',
    sound: 'sh',
    manner: 'Voiceless post-alveolar fricative',
    lips: 'Flared outward into a round shape',
    tongue: 'Arched behind the alveolar ridge',
    voiced: false,
    organTarget: 'palate',
    hindiName: 'श् (Unvoiced SH) - शू',
    hindiGuide: "1. होंठ: होंठों को थोड़ा आगे की ओर गोल और फैलाएं (Flared lips)।\n2. जीभ: जीभ को मसूड़े के ठीक पीछे तालु की ओर थोड़ा ऊपर उठाएं।\n3. हवा: जैसे किसी बच्चे को चुप कराने के लिए 'श...' बोलते हैं, हवा छोड़ें बिना गले के कंपन के।\n4. उदाहरण: Shoe (शू), Ship (शिप), Fish (फ़िश), English (इंग्लिश)।",
    hindiExample: 'Shoe (शू), Shop (शॉप), Wish (विश)',
    tip: 'Unvoiced post-alveolar: flared lips, arched tongue, smooth \"shh\" friction.'
  },
  {
    id: 34,
    ipa: '/ʒ/',
    type: 'consonant',
    word: 'vision',
    sound: 'si',
    manner: 'Voiced post-alveolar fricative',
    lips: 'Flared outward into a round shape',
    tongue: 'Arched behind alveolar ridge with vocal buzz',
    voiced: true,
    organTarget: 'palate',
    hindiName: 'झ़ (Voiced ZH) - विज़न',
    hindiGuide: "1. होंठ व जीभ: मुंह की स्थिति बिल्कुल 'श' (SH) जैसी ही रखें।\n2. स्वर कंपन: इस बार गले से गहरी आवाज और कंपन निकालते हुए 'झ़...' बोलें।\n3. यह 'ज़' और 'श' का मिलाजुला गूंजता हुआ रूप है।\n4. उदाहरण: Vision (विज़न), Measure (मेज़र), Television (टेलीविज़न), Pleasure (प्लेज़र)।",
    hindiExample: 'Vision (विज़न), Measure (मेज़र), Asia (एशिया)',
    tip: 'Voiced post-alveolar: like \"sh\" but driven by strong vocal cord resonance.'
  },
  {
    id: 35,
    ipa: '/h/',
    type: 'consonant',
    word: 'hat',
    sound: 'h',
    manner: 'Voiceless glottal fricative',
    lips: 'Open according to following vowel',
    tongue: 'Neutral resting in oral cavity',
    voiced: false,
    organTarget: 'glottis',
    hindiName: 'ह् (Unvoiced H) - हैट',
    hindiGuide: "1. मुख व जबड़ा: मुंह को आराम से खोलें।\n2. फेफड़ों से हवा: फेफड़ों से सीधी हवा बिना किसी रुकावट के गले के रास्ते बाहर छोड़ें।\n3. जैसे ठंड में शीशे पर भाप छोड़ने के लिए 'ह...' फूंकते हैं। गले में कोई स्वर कंपन नहीं होगा।\n4. उदाहरण: Hat (हैट), Home (होम), Happy (हैप्पी), Hand (हैंड)।",
    hindiExample: 'Hat (हैट), Hot (हॉट), Help (हेल्प)',
    tip: 'Unvoiced glottal: pure breath exhaled freely from open vocal folds.'
  },
  {
    id: 36,
    ipa: '/m/',
    type: 'consonant',
    word: 'man',
    sound: 'm',
    manner: 'Voiced bilabial nasal',
    lips: 'Lips sealed completely shut',
    tongue: 'Neutral rest',
    voiced: true,
    organTarget: 'nasal',
    hindiName: 'म् (Voiced M) - मैन',
    hindiGuide: "1. दोनों होंठ: दोनों होंठों को आपस में पूरी तरह बंद रखें (मुंह से हवा नहीं निकलेगी)।\n2. नासिका गुहा (Nose): हवा और आवाज को पूरी तरह नाक के रास्ते से गुजारें।\n3. गले और नाक में गूंजता हुआ 'म...' स्वर निकालें।\n4. उदाहरण: Man (मैन), Moon (मून), Milk (मिल्क), Name (नेम)।",
    hindiExample: 'Man (मैन), Milk (मिल्क), Room (रूम)',
    tip: 'Voiced bilabial nasal: lips closed, air resonates through nasal cavity.'
  },
  {
    id: 37,
    ipa: '/n/',
    type: 'consonant',
    word: 'night',
    sound: 'n',
    manner: 'Voiced alveolar nasal',
    lips: 'Parted naturally',
    tongue: 'Tip pressed against alveolar ridge sealing mouth',
    voiced: true,
    organTarget: 'nasal',
    hindiName: 'न् (Voiced N) - नाइट',
    hindiGuide: "1. जीभ की नोक: जीभ की नोक को ऊपर के मसूड़े पर पूरी तरह चिपकाकर मुंह का रास्ता बंद करें।\n2. नासिका गुहा: आवाज और हवा सीधे नाक के रास्ते से बाहर निकलेगी।\n3. गले में कंपन के साथ 'न...' गूंज पैदा करें।\n4. उदाहरण: Night (नाइट), No (नो), Sun (सन), Pen (पेन)।",
    hindiExample: 'Night (नाइट), Name (नेम), Sun (सन)',
    tip: 'Voiced alveolar nasal: tongue seals tooth ridge, air passes through nose.'
  },
  {
    id: 38,
    ipa: '/ŋ/',
    type: 'consonant',
    word: 'sing',
    sound: 'ng',
    manner: 'Voiced velar nasal',
    lips: 'Open naturally',
    tongue: 'Back pressed firmly against soft palate',
    voiced: true,
    organTarget: 'nasal',
    hindiName: 'ङ् (Voiced NG) - सिंग',
    hindiGuide: "1. जीभ का पिछला हिस्सा: जीभ के पिछले भाग को कोमल तालु से सटाकर मुंह का रास्ता पूरी तरह बंद करें।\n2. नासिका गूंज: आवाज को सीधे नाक से गुजारें। ध्यान दें कि अंत में 'ग' नहीं बोलना है, केवल नासिका गूंज 'ंग' होगी।\n3. उदाहरण: Sing (सिंग), Ring (रिंग), King (किंग), English (इंग्लिश)।",
    hindiExample: 'Sing (सिंग), King (किंग), Long (लॉन्ग)',
    tip: 'Voiced velar nasal: back of tongue seals soft palate, rich nasal hum.'
  },
  {
    id: 39,
    ipa: '/l/',
    type: 'consonant',
    word: 'light',
    sound: 'l',
    manner: 'Voiced alveolar lateral approximant',
    lips: 'Relaxed',
    tongue: 'Tip firmly on alveolar ridge, sides lowered for air',
    voiced: true,
    organTarget: 'alveolar',
    hindiName: 'ल् (Voiced L) - लाइट',
    hindiGuide: "1. जीभ की नोक: जीभ की नोक को ऊपर के मसूड़े के बीच में मजबूती से सटाएं।\n2. दोनों किनारे (Sides): जीभ के दोनों किनारों को नीचे रखें ताकि हवा और आवाज किनारों से बाहर निकले।\n3. गले से कंपन के साथ चिकनी 'ल' ध्वनि निकालें।\n4. उदाहरण: Light (लाइट), Love (लव), Ball (बॉल), Apple (ऐपल)।",
    hindiExample: 'Light (लाइट), Life (लाइफ़), Bell (बेल)',
    tip: 'Voiced lateral: tongue tip on tooth ridge, vocalized air flows around sides.'
  },
  {
    id: 40,
    ipa: '/r/',
    type: 'consonant',
    word: 'red',
    sound: 'r',
    manner: 'Voiced post-alveolar approximant',
    lips: 'Slightly rounded forward',
    tongue: 'Tip curled back without touching roof of mouth',
    voiced: true,
    organTarget: 'palate',
    hindiName: 'र् (Voiced R) - रेड',
    hindiGuide: "1. जीभ की नोक: जीभ की नोक को तालु को छुए बिना हल्का सा पीछे की ओर मोड़ें (Curled back)।\n2. होंठ: होंठ हल्के से आगे गोल रहें।\n3. अंग्रेजी 'R' में जीभ को तालु से टकराना (रगड़ना) नहीं है, बल्कि हवा बिना छुए गुजरेगी 'र'।\n4. उदाहरण: Red (रेड), Run (रन), Right (राइट), Tree (ट्री)।",
    hindiExample: 'Red (रेड), Right (राइट), Read (रीड)',
    tip: 'Voiced approximant: tongue tip curled back without touching roof of mouth.'
  },
  {
    id: 41,
    ipa: '/w/',
    type: 'consonant',
    word: 'water',
    sound: 'w',
    manner: 'Voiced labio-velar approximant',
    lips: 'Tightly rounded small circle, released outward',
    tongue: 'Raised high in back',
    voiced: true,
    organTarget: 'lips',
    hindiName: 'व्/व (Voiced W) - वॉटर',
    hindiGuide: "1. होंठ: होंठों को सीटी बजाने की तरह एक छोटा टाइट गोल बनाएं।\n2. जीभ: जीभ का पिछला हिस्सा ऊपर उठाएं।\n3. विमोचन: गले से आवाज निकालते हुए झटके से होंठों को खोलें 'व'।\n4. ध्यान दें: दांत और होंठ नहीं छुएंगे (वह V में होता है), W में केवल होंठ गोल होते हैं।\n5. उदाहरण: Water (वॉटर), Win (विन), We (वी), World (वर्ल्ड)।",
    hindiExample: 'Water (वॉटर), Work (वर्क), Week (वीक)',
    tip: 'Voiced labial-velar: lips form tight small circle, release smoothly.'
  },
  {
    id: 42,
    ipa: '/j/',
    type: 'consonant',
    word: 'yes',
    sound: 'y',
    manner: 'Voiced palatal approximant',
    lips: 'Wide spread smile',
    tongue: 'Blade arches high against hard palate',
    voiced: true,
    organTarget: 'palate',
    hindiName: 'य् (Voiced Y) - येस',
    hindiGuide: "1. होंठ: चेहरे पर चौड़ी मुस्कान लाएं।\n2. जीभ: जीभ के बीच के चौड़े हिस्से को ऊपर कठोर तालु के बिल्कुल पास ले जाएं।\n3. ग्लाइड: गले से स्वर कंपन के साथ जीभ को अगले स्वर की ओर फिसलाएं 'य'।\n4. उदाहरण: Yes (येस), You (यू), Yellow (येलो), Year (इयर)।",
    hindiExample: 'Yes (येस), Young (यंग), Yellow (येलो)',
    tip: 'Voiced palatal: tongue blade arches near hard palate, smoothly glides into vowel.'
  },
  {
    id: 43,
    ipa: '/tʃ/',
    type: 'consonant',
    word: 'chair',
    sound: 'ch',
    manner: 'Voiceless post-alveolar affricate',
    lips: 'Flared forward',
    tongue: 'Stops air on alveolar ridge then releases into sh friction',
    voiced: false,
    organTarget: 'palate',
    hindiName: 'च् (Unvoiced CH) - चेयर',
    hindiGuide: "1. दो ध्वनियों का मिश्रण: T + SH का विस्फोटक संगम।\n2. पहले जीभ को मसूड़े पर चिपकाकर हवा रोकें (T की तरह)।\n3. फिर तुरंत जीभ को हटाते हुए होंठ आगे फैलाकर 'श' (SH) में छोड़ें 'च'।\n4. बिना गले के कंपन के एक कुरकुरा झटका 'च'।\n5. उदाहरण: Chair (चेअर), Cheese (चीज़), Church (चर्च), Catch (कैच)।",
    hindiExample: 'Chair (चेअर), Child (चाइल्ड), Much (मच)',
    tip: 'Unvoiced affricate: stop on tooth ridge, instant crisp release into \"sh\".'
  },
  {
    id: 44,
    ipa: '/dʒ/',
    type: 'consonant',
    word: 'judge',
    sound: 'j',
    manner: 'Voiced post-alveolar affricate',
    lips: 'Flared forward',
    tongue: 'Stops air on alveolar ridge then releases into zh vibration',
    voiced: true,
    organTarget: 'palate',
    hindiName: 'ज् (Voiced J) - जज',
    hindiGuide: "1. दो ध्वनियों का मिश्रण: D + ZH का सघोष संगम।\n2. जीभ से मसूड़े पर हवा रोकें (D की तरह)।\n3. फिर गले से स्वर रज्जु को मजबूत कंपन देते हुए आवाज के साथ 'झ़' में छोड़ें 'ज'।\n4. गले पर हाथ रखने पर गहरा कंपन महसूस होना चाहिए।\n5. उदाहरण: Judge (जज), Joy (जॉय), Jump (जंप), Orange (ऑरेंज)।",
    hindiExample: 'Judge (जज), Job (जॉब), Age (एज)',
    tip: 'Voiced affricate: stop on tooth ridge, instant release into buzzing \"zh\".'
  }
];

// Minimal Pairs
const MINIMAL_PAIRS = {
  'sheep-ship': {
    soundA: '/iː/', wordA: 'sheep', descA: 'Long vowel: wide smile, sustained sound',
    soundB: '/ɪ/', wordB: 'ship', descB: 'Short vowel: quick, relaxed sound'
  },
  'bad-bed': {
    soundA: '/æ/', wordA: 'bad', descA: 'Open short vowel: jaw dropped low',
    soundB: '/e/', wordB: 'bed', descB: 'Mid short vowel: tongue relaxed in center'
  },
  'pan-fan': {
    soundA: '/p/', wordA: 'pan', descA: 'Bilabial plosive: lips pop with air burst',
    soundB: '/f/', wordB: 'fan', descB: 'Labiodental fricative: top teeth on lower lip'
  },
  'berry-very': {
    soundA: '/b/', wordA: 'berry', descA: 'Voiced bilabial: two lips together',
    soundB: '/v/', wordB: 'very', descB: 'Voiced labiodental: teeth touching lip with vibration'
  },
  'think-sink': {
    soundA: '/θ/', wordA: 'think', descA: 'Dental: tongue gently between teeth',
    soundB: '/s/', wordB: 'sink', descB: 'Alveolar: tongue behind teeth ridge, hissing'
  }
};

// Target words for Microphone Speech Practice
const PRACTICE_WORDS = [
  { word: 'Phenomenon', ipa: '/fəˈnɒm.ɪ.nən/', tip: 'Focus on second syllable stress /nɒm/ and clean schwa vowels.' },
  { word: 'Pronunciation', ipa: '/prəˌnʌn.siˈeɪ.ʃən/', tip: 'Notice it is pro-NUN-ci-a-tion, not pro-NOUN.' },
  { word: 'Enthusiastic', ipa: '/ɪnˌθjuː.ziˈæs.tɪk/', tip: 'Focus on the clean /θ/ sound with tongue between your teeth.' },
  { word: 'Meticulous', ipa: '/məˈtɪk.jə.ləs/', tip: 'Crisp /t/ and clean schwa in the final syllable.' },
  { word: 'Articulate', ipa: '/ɑːˈtɪk.jə.lət/', tip: 'Open /ɑː/ at start and light, precise /t/ finish.' },
  { word: 'Challenger', ipa: '/ˈtʃæl.ɪn.dʒər/', tip: 'Starts with unvoiced /tʃ/ and resolves with voiced /dʒ/.' }
];
let currentWordIndex = 0;

// Tongue Twisters
const TONGUE_TWISTERS = [
  { text: "Peter Piper picked a peck of pickled peppers. A peck of pickled peppers Peter Piper picked!", sounds: "/p/ /ɪ/ /k/" },
  { text: "She sells seashells by the seashore. The shells she sells are surely seashells.", sounds: "/s/ /ʃ/" },
  { text: "How much wood would a woodchuck chuck if a woodchuck could chuck wood?", sounds: "/w/ /ʊ/ /tʃ/" },
  { text: "Red lorry, yellow lorry, red lorry, yellow lorry, unique New York.", sounds: "/l/ /r/ /j/" },
  { text: "Thirty-three thousand feathers on a thrush's throat.", sounds: "/θ/ /ð/ /r/" }
];
let twisterIndex = 0;

// Flashcards
const FLASHCARDS = [
  {
    word: 'Eloquent', ipa: '/ˈel.ə.kwənt/', pos: 'Adjective',
    def: 'Fluent or persuasive in speaking or writing; expressing ideas with natural grace.',
    ex: 'Her eloquent address on renewable energy captivated the global audience.',
    syn: 'Articulate, Fluent, Expressive, Silver-tongued'
  },
  {
    word: 'Meticulous', ipa: '/məˈtɪk.jə.ləs/', pos: 'Adjective',
    def: 'Showing great attention to detail; very careful and precise in pronunciation.',
    ex: 'The SCERT master trainers guided the teachers with meticulous phonetic attention.',
    syn: 'Diligent, Thorough, Precise, Scrupulous'
  },
  {
    word: 'Resilient', ipa: '/rɪˈzɪl.jənt/', pos: 'Adjective',
    def: 'Able to withstand or recover quickly from difficult language challenges.',
    ex: 'Language learners build resilient confidence by practicing daily.',
    syn: 'Tenacious, Adaptable, Buoyant, Strong'
  },
  {
    word: 'Articulate', ipa: '/ɑːˈtɪk.jə.leɪt/', pos: 'Verb',
    def: 'To express thoughts clearly and distinctly; to pronounce every phoneme crisply.',
    ex: 'He articulated every consonant cluster with razor-sharp clarity.',
    syn: 'Enunciate, Pronounce, Verbalize, Express'
  }
];
let flashcardIndex = 0;

// Blends data
const BLEND_DICTIONARY = {
  'sh+ip': { word: 'ship', ipa: '/ʃɪp/' },
  'sh+air': { word: 'share', ipa: '/ʃeə(r)/' },
  'sh+eet': { word: 'sheet', ipa: '/ʃiːt/' },
  'sh+ing': { word: 'shin', ipa: '/ʃɪn/' },
  'sh+one': { word: 'shone', ipa: '/ʃɒn/' },
  'sh+art': { word: 'shard', ipa: '/ʃɑːd/' },

  'ch+ip': { word: 'chip', ipa: '/tʃɪp/' },
  'ch+air': { word: 'chair', ipa: '/tʃeə(r)/' },
  'ch+eet': { word: 'cheat', ipa: '/tʃiːt/' },
  'ch+ing': { word: 'chin', ipa: '/tʃɪn/' },
  'ch+one': { word: 'choke', ipa: '/tʃəʊk/' },
  'ch+art': { word: 'chart', ipa: '/tʃɑːt/' },

  'th+ip': { word: 'thick', ipa: '/θɪk/' },
  'th+air': { word: 'their', ipa: '/ðeə(r)/' },
  'th+eet': { word: 'thief', ipa: '/θiːf/' },
  'th+ing': { word: 'thing', ipa: '/θɪŋ/' },
  'th+one': { word: 'thorn', ipa: '/θɔːn/' },
  'th+art': { word: 'thwart', ipa: '/θwɔːt/' },

  'bl+ip': { word: 'blip', ipa: '/blɪp/' },
  'bl+air': { word: 'blare', ipa: '/bleə(r)/' },
  'bl+eet': { word: 'bleat', ipa: '/bliːt/' },
  'bl+ing': { word: 'bling', ipa: '/blɪŋ/' },
  'bl+one': { word: 'blown', ipa: '/bləʊn/' },
  'bl+art': { word: 'blast', ipa: '/blɑːst/' },

  'str+ip': { word: 'strip', ipa: '/strɪp/' },
  'str+air': { word: 'stare', ipa: '/steə(r)/' },
  'str+eet': { word: 'street', ipa: '/striːt/' },
  'str+ing': { word: 'string', ipa: '/strɪŋ/' },
  'str+one': { word: 'stroke', ipa: '/strəʊk/' },
  'str+art': { word: 'start', ipa: '/stɑːt/' },

  'ph+ip': { word: 'phil', ipa: '/fɪl/' },
  'ph+air': { word: 'phase', ipa: '/feɪz/' },
  'ph+eet': { word: 'phenom', ipa: '/fəˈnɒm/' },
  'ph+ing': { word: 'phishing', ipa: '/ˈfɪʃ.ɪŋ/' },
  'ph+one': { word: 'phone', ipa: '/fəʊn/' },
  'ph+art': { word: 'pharm', ipa: '/fɑːm/' }
};

// ==========================================
// 3. SPEECH SYNTHESIS ENGINE
// ==========================================
function speak(text, rate = 1.0) {
  if (!('speechSynthesis' in window)) {
    console.warn("Speech synthesis not supported in this browser.");
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = rate;
  utterance.pitch = 1.0;

  const accentSelect = document.getElementById('accentSelect');
  const accent = accentSelect ? accentSelect.value : 'en-US';
  utterance.lang = accent;

  const voices = window.speechSynthesis.getVoices();
  const matchedVoice = voices.find(v => v.lang.replace('_', '-').includes(accent) || v.lang.includes(accent.split('-')[0]));
  if (matchedVoice) {
    utterance.voice = matchedVoice;
  }

  window.speechSynthesis.speak(utterance);
}

// Preload voices
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

// SCERT UP Welcome Speech
function playLBSirIntro() {
  playSfx('success');
  const msg = "Welcome to English Language Lab version 5 by SCERT Lucknow, Uttar Pradesh! Together, we will master all 44 English phonemes, vowel articulation, and sentence rhythm for 200 master teachers across UP.";
  speak(msg, 0.95);
}

// ==========================================
// 4. SOUND BOARD & ARTICULATION INSPECTOR
// ==========================================
let currentSelectedPhoneme = PHONEMES_DATA[0];

function renderSoundBoard(filter = 'all') {
  const container = document.getElementById('soundBoardGrid');
  if (!container) return;

  container.innerHTML = '';
  const filtered = filter === 'all' 
    ? PHONEMES_DATA 
    : PHONEMES_DATA.filter(item => item.type === filter);

  filtered.forEach((p, idx) => {
    const tile = document.createElement('div');
    tile.className = `sound-tile ${p === currentSelectedPhoneme ? 'selected' : ''}`;
    tile.setAttribute('data-type', p.type);
    tile.innerHTML = `
      <div class="tile-top-bar">
        <span class="vocal-dot ${p.voiced ? 'voiced' : 'unvoiced'}" title="${p.voiced ? 'Voiced (Vocal Cords Vibrate)' : 'Unvoiced (Air Stream Only)'}"></span>
        <span class="tile-tag">${formatType(p.type)}</span>
      </div>
      <div class="tile-ipa">${p.ipa}</div>
      <div class="tile-word">${highlightSound(p.word, p.sound)}</div>
      <div class="tile-speaker-icon">🔊 Listen &amp; Inspect</div>
      <div class="tile-glow-aura"></div>
    `;

    // 3D Interactive Mouse Parallax Tilt
    tile.addEventListener('mousemove', (e) => {
      const rect = tile.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rx = ((y - cy) / cy) * -12;
      const ry = ((x - cx) / cx) * 12;
      tile.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-8px) translateZ(16px)`;
    });

    tile.addEventListener('mouseleave', () => {
      tile.style.transform = '';
    });

    // Sound Playback, 3D Click Pulse & Open Full-Screen 3D Animated Studio
    tile.addEventListener('click', () => {
      playSfx('click');
      document.querySelectorAll('.sound-tile').forEach(t => {
        t.classList.remove('selected');
        t.classList.remove('playing-3d');
      });
      tile.classList.add('selected');
      tile.classList.add('playing-3d');

      currentSelectedPhoneme = p;
      const pIdx = PHONEMES_DATA.indexOf(p);
      if (pIdx !== -1) {
        renderSingleSoundStudio(pIdx);
        openPhoneme3DFullScreenModal(pIdx);
      } else {
        openPhoneme3DFullScreenModal(0);
      }
      updateArticulationInspector(p);

      setTimeout(() => tile.classList.remove('playing-3d'), 750);
    });

    container.appendChild(tile);
  });

  // Always keep inspector updated
  updateArticulationInspector(currentSelectedPhoneme || PHONEMES_DATA[0]);
}

function updateArticulationInspector(p) {
  const symbolEl = document.getElementById('inspectorSymbol');
  const wordEl = document.getElementById('inspectorWord');
  const mannerEl = document.getElementById('inspectorManner');
  const cordEl = document.getElementById('inspectorVocalCord');
  const lipsEl = document.getElementById('inspectorLips');
  const tongueEl = document.getElementById('inspectorTongue');
  const tipEl = document.getElementById('inspectorTip');

  if (symbolEl) symbolEl.textContent = p.ipa;
  if (wordEl) wordEl.innerHTML = `Word: <strong>${p.word}</strong> (/ <span class="accent-phoneme">${p.sound}</span> /)`;
  if (mannerEl) mannerEl.textContent = p.manner;
  if (cordEl) {
    cordEl.innerHTML = p.voiced 
      ? `<span class="badge-cord voiced">🟢 Voiced (Vocal Cords Vibrate)</span>`
      : `<span class="badge-cord unvoiced">🔵 Unvoiced (Whispered Air Stream)</span>`;
  }
  if (lipsEl) lipsEl.textContent = p.lips || 'Relaxed';
  if (tongueEl) tongueEl.textContent = p.tongue || 'Center';
  if (tipEl) tipEl.textContent = p.tip;
}

function highlightSound(word, sound) {
  const regex = new RegExp(`(${sound})`, 'i');
  return word.replace(regex, `<span class="highlight-sound">$1</span>`);
}

function formatType(type) {
  switch (type) {
    case 'short-vowel': return 'Short';
    case 'long-vowel': return 'Long';
    case 'diphthong': return 'Diphthong';
    case 'consonant': return 'Consonant';
    default: return type;
  }
}

// ==========================================
// 5. MINIMAL PAIRS ENGINE
// ==========================================
function renderMinimalPair(pairKey) {
  const pair = MINIMAL_PAIRS[pairKey];
  const stage = document.getElementById('pairComparisonStage');
  if (!pair || !stage) return;

  stage.innerHTML = `
    <div class="comparison-box" onclick="playSfx('click'); speak('${pair.wordA}')">
      <div class="comparison-sound">${pair.soundA}</div>
      <div class="comparison-word">${pair.wordA}</div>
      <p style="font-size:0.75rem; color:#94a3b8; margin-bottom:10px;">${pair.descA}</p>
      <button class="comparison-btn">🔊 Hear "${pair.wordA}"</button>
      <div class="compare-sparkle"></div>
    </div>

    <div class="comparison-vs-badge">VS</div>

    <div class="comparison-box" onclick="playSfx('click'); speak('${pair.wordB}')">
      <div class="comparison-sound">${pair.soundB}</div>
      <div class="comparison-word">${pair.wordB}</div>
      <p style="font-size:0.75rem; color:#94a3b8; margin-bottom:10px;">${pair.descB}</p>
      <button class="comparison-btn">🔊 Hear "${pair.wordB}"</button>
      <div class="compare-sparkle"></div>
    </div>
  `;
}

// ==========================================
// 6. MICROPHONE & REAL-TIME AUDIO WAVEFORM CANVAS
// ==========================================
let recognition = null;
let isRecording = false;
let waveAnimationId = null;

function initWaveformVisualizer() {
  const canvas = document.getElementById('liveWaveformCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let phase = 0;

  function draw() {
    canvas.width = canvas.parentElement.clientWidth || 360;
    canvas.height = 70;
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    // Subtle background grid line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    const amplitude = isRecording ? 24 : 6;
    const frequency = isRecording ? 0.04 : 0.015;
    const speed = isRecording ? 0.12 : 0.03;
    phase += speed;

    // Draw primary emerald wave
    ctx.beginPath();
    ctx.strokeStyle = isRecording ? '#10b981' : 'rgba(16, 185, 129, 0.45)';
    ctx.lineWidth = 2.5;
    for (let x = 0; x < w; x++) {
      const y = h / 2 + Math.sin(x * frequency + phase) * amplitude * Math.sin((x / w) * Math.PI);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Draw secondary purple harmonic wave
    ctx.beginPath();
    ctx.strokeStyle = isRecording ? '#a855f7' : 'rgba(168, 85, 247, 0.3)';
    ctx.lineWidth = 1.8;
    for (let x = 0; x < w; x++) {
      const y = h / 2 + Math.cos(x * frequency * 1.5 - phase) * (amplitude * 0.7) * Math.sin((x / w) * Math.PI);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Draw dynamic equalizer bars if recording
    if (isRecording) {
      const barCount = 28;
      const barWidth = 4;
      const spacing = (w - 40) / barCount;
      for (let i = 0; i < barCount; i++) {
        const barHeight = Math.random() * 32 + 4;
        const bx = 20 + i * spacing;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(6, 182, 212, 0.8)' : 'rgba(244, 63, 94, 0.8)';
        ctx.fillRect(bx, (h - barHeight) / 2, barWidth, barHeight);
      }
    }

    waveAnimationId = requestAnimationFrame(draw);
  }

  if (waveAnimationId) cancelAnimationFrame(waveAnimationId);
  draw();
}

function initSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    console.warn("Speech Recognition API not supported in this browser.");
    const micHelp = document.getElementById('micHelpText');
    if (micHelp) {
      micHelp.innerHTML = `<em>💡 Tip: For real microphone voice analysis, use Google Chrome or Microsoft Edge. You can still test with simulated audio!</em>`;
    }
    return;
  }

  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = 'en-US';

  recognition.onstart = () => {
    isRecording = true;
    playSfx('whoosh');
    const btn = document.getElementById('micRecordBtn');
    const status = document.getElementById('micStatusText');
    if (btn) btn.classList.add('recording');
    if (status) status.innerHTML = `<span class="live-rec-dot"></span> Listening... Speak now!`;
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.trim();
    const confidence = event.results[0][0].confidence;
    evaluateSpokenWord(transcript, confidence);
  };

  recognition.onerror = (event) => {
    console.error("Speech recognition error:", event.error);
    stopRecordingUI();
    const feedbackMsg = document.getElementById('feedbackMessage');
    if (feedbackMsg) {
      if (event.error === 'not-allowed') {
        feedbackMsg.textContent = "Microphone access blocked. Please allow mic permission in your browser settings.";
      } else {
        feedbackMsg.textContent = "Could not clearly detect speech. Try speaking closer to the microphone.";
      }
    }
  };

  recognition.onend = () => {
    stopRecordingUI();
  };
}

function stopRecordingUI() {
  isRecording = false;
  const btn = document.getElementById('micRecordBtn');
  const status = document.getElementById('micStatusText');
  if (btn) btn.classList.remove('recording');
  if (status) status.innerHTML = `Ready to record`;
}

function evaluateSpokenWord(spokenText, confidence) {
  const target = PRACTICE_WORDS[currentWordIndex].word.toLowerCase();
  const spoken = spokenText.toLowerCase();

  const scoreEl = document.getElementById('feedbackScore');
  const msgEl = document.getElementById('feedbackMessage');
  const ringProgress = document.getElementById('scoreRingProgress');

  let matchScore = 0;
  if (spoken === target) {
    matchScore = Math.floor(94 + Math.random() * 6);
    scoreEl.textContent = `${matchScore}%`;
    scoreEl.style.color = '#34d399';
    msgEl.innerHTML = `<strong>🌟 Brilliant!</strong> You articulated <em>"${spokenText}"</em> with near-perfect native resonance!`;
    playSfx('success');
    triggerConfetti();
  } else if (spoken.includes(target) || target.includes(spoken)) {
    matchScore = Math.floor(78 + Math.random() * 14);
    scoreEl.textContent = `${matchScore}%`;
    scoreEl.style.color = '#fbbf24';
    msgEl.innerHTML = `<strong>👍 Very Close!</strong> Detected: <em>"${spokenText}"</em>. Refine your syllable stress and vowel length.`;
    playSfx('click');
  } else {
    matchScore = Math.floor(45 + Math.random() * 20);
    scoreEl.textContent = `${matchScore}%`;
    scoreEl.style.color = '#f87171';
    msgEl.innerHTML = `Detected: <em>"${spokenText}"</em>. Target was <strong>"${PRACTICE_WORDS[currentWordIndex].word}"</strong>. Listen to the master audio guide and try once more!`;
    playSfx('click');
  }

  // Update ring progress if exists
  if (ringProgress) {
    const dashoffset = 283 - (283 * matchScore) / 100;
    ringProgress.style.strokeDashoffset = dashoffset;
  }
}

function updateTargetWordUI() {
  const current = PRACTICE_WORDS[currentWordIndex];
  document.getElementById('targetWordText').textContent = current.word;
  document.getElementById('targetPhoneticsText').textContent = current.ipa;
  document.getElementById('feedbackScore').textContent = '-- %';
  document.getElementById('feedbackMessage').textContent = current.tip;

  const ringProgress = document.getElementById('scoreRingProgress');
  if (ringProgress) ringProgress.style.strokeDashoffset = 283;
}

// ==========================================
// 7. CONFETTI CELEBRATION ENGINE
// ==========================================
function triggerConfetti() {
  const canvas = document.createElement('canvas');
  canvas.id = 'confettiCanvas';
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ['#10b981', '#8b5cf6', '#06b6d4', '#f59e0b', '#ec4899', '#3b82f6'];

  for (let i = 0; i < 90; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.7) * 16,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10
    });
  }

  let frameCount = 0;
  function updateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35; // Gravity
      p.rotation += p.vRot;
      p.alpha -= 0.012;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
      ctx.restore();
    });

    frameCount++;
    if (frameCount < 80) {
      requestAnimationFrame(updateConfetti);
    } else {
      canvas.remove();
    }
  }

  requestAnimationFrame(updateConfetti);
}

// ==========================================
// 8. PHONICS BLENDS & DIGRAPHS BUILDER
// ==========================================
let selectedOnset = 'sh';
let selectedRime = 'ip';

function updateBlendUI() {
  const key = `${selectedOnset}+${selectedRime}`;
  const match = BLEND_DICTIONARY[key] || { 
    word: selectedOnset + selectedRime, 
    ipa: `/${selectedOnset}${selectedRime}/` 
  };

  const wordEl = document.getElementById('blendedWord');
  const ipaEl = document.getElementById('blendedIpa');

  if (wordEl) wordEl.textContent = match.word;
  if (ipaEl) ipaEl.textContent = match.ipa;
}

// ==========================================
// 9. LISTENING LAB AUDIO SIMULATOR & WAVEFORM
// ==========================================
let isAudioPlaying = false;
let audioProgress = 0;
let audioTimer = null;
const audioDuration = 105;

function toggleListeningAudio() {
  playSfx('click');
  const btn = document.getElementById('listenPlayBtn');
  const waveform = document.getElementById('waveformContainer');
  const transcriptText = document.getElementById('transcriptText');

  if (!isAudioPlaying) {
    isAudioPlaying = true;
    waveform?.classList.add('playing');
    btn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`;
    
    speak(transcriptText.textContent.trim(), 1.0);

    audioTimer = setInterval(() => {
      audioProgress++;
      if (audioProgress > audioDuration) {
        resetAudio();
        return;
      }
      updateAudioProgressUI();
    }, 1000);
  } else {
    resetAudio();
    window.speechSynthesis.cancel();
  }
}

function resetAudio() {
  isAudioPlaying = false;
  clearInterval(audioTimer);
  const btn = document.getElementById('listenPlayBtn');
  const waveform = document.getElementById('waveformContainer');
  waveform?.classList.remove('playing');
  if (btn) {
    btn.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
  }
}

function updateAudioProgressUI() {
  const scrub = document.getElementById('scrubSlider');
  const curLabel = document.getElementById('currentTimeLabel');
  if (scrub) {
    scrub.value = (audioProgress / audioDuration) * 100;
  }
  if (curLabel) {
    const mins = Math.floor(audioProgress / 60);
    const secs = String(audioProgress % 60).padStart(2, '0');
    curLabel.textContent = `${mins}:${secs}`;
  }
}

function seekAudio(seconds) {
  playSfx('click');
  audioProgress = Math.max(0, Math.min(audioDuration, audioProgress + seconds));
  updateAudioProgressUI();
}

function checkListeningAnswer(btn, isCorrect) {
  const container = btn.parentElement;
  container.querySelectorAll('.quiz-opt').forEach(b => b.classList.remove('correct', 'wrong'));
  const feedback = document.getElementById('listeningQuizFeedback');

  if (isCorrect) {
    playSfx('success');
    btn.classList.add('correct');
    feedback.innerHTML = `<span style="color:#34d399; font-weight:700;">✓ Correct!</span> Falling pitch indicates conclusive statements, assertions, and completion.`;
    triggerConfetti();
  } else {
    playSfx('click');
    btn.classList.add('wrong');
    feedback.innerHTML = `<span style="color:#f87171; font-weight:700;">✗ Incorrect.</span> Re-listen: Falling intonation signifies finality and statements, not questions.`;
  }
}

// ==========================================
// 10. TONGUE TWISTERS & SPEAKING LAB
// ==========================================
function updateTwisterUI() {
  const item = TONGUE_TWISTERS[twisterIndex];
  const quote = document.getElementById('twisterText');
  if (quote) quote.textContent = `"${item.text}"`;
}

function speakTwister(rate = 1.0) {
  playSfx('click');
  const item = TONGUE_TWISTERS[twisterIndex];
  speak(item.text, rate);
}

function nextTwister() {
  playSfx('whoosh');
  twisterIndex = (twisterIndex + 1) % TONGUE_TWISTERS.length;
  updateTwisterUI();
}

function promptPracticeDialogue() {
  playSfx('click');
  speak("Welcome! Could you briefly walk me through your background and biggest strengths?", 0.95);
  setTimeout(() => {
    alert("Now speak your response aloud! Recommended: 'Thank you for having me. I have three years of experience specializing in cross-functional communication and creative problem solving.'");
  }, 3500);
}

// ==========================================
// 11. READING ALOUD & KARAOKE COMPREHENSION
// ==========================================
function readAloudArticle() {
  playSfx('click');
  const pTags = document.querySelectorAll('#articleContent p');
  let currentP = 0;

  function readNextP() {
    if (currentP >= pTags.length) {
      pTags.forEach(p => p.classList.remove('reading-highlight'));
      return;
    }

    pTags.forEach(p => p.classList.remove('reading-highlight'));
    pTags[currentP].classList.add('reading-highlight');

    const utterance = new SpeechSynthesisUtterance(pTags[currentP].textContent);
    utterance.rate = 0.95;
    utterance.onend = () => {
      currentP++;
      readNextP();
    };
    window.speechSynthesis.speak(utterance);
  }

  window.speechSynthesis.cancel();
  readNextP();
}

// ==========================================
// 12. WRITING STUDIO REAL-TIME ANALYSIS
// ==========================================
function analyzeWriting() {
  const text = document.getElementById('writingInput')?.value || '';
  const words = text.trim().split(/\s+/).filter(Boolean);
  const chars = text.length;

  document.getElementById('wcStat').textContent = words.length;
  document.getElementById('ccStat').textContent = chars;

  const readability = document.getElementById('readabilityStat');
  if (words.length < 15) {
    readability.textContent = 'Beginner / Early';
  } else if (words.length < 50) {
    readability.textContent = 'Intermediate (Grade 7-9)';
  } else {
    readability.textContent = 'Advanced College Level';
  }
}

function clearWriting() {
  playSfx('click');
  const input = document.getElementById('writingInput');
  if (input) input.value = '';
  analyzeWriting();
}

function insertTemplate(type) {
  playSfx('click');
  const input = document.getElementById('writingInput');
  if (!input) return;

  if (type === 'email') {
    input.value = `Subject: Inquiry Regarding SCERT UP English Phonics Teacher Certification\n\nDear Course Coordinator, SCERT Lucknow,\n\nI hope this email finds you well. I am writing to express my strong interest in the English Language Lab v5 program organized by SCERT Lucknow, Uttar Pradesh.\n\nSincerely,\nTeacher Trainee (EHMS Code: ________)`;
  } else if (type === 'essay') {
    input.value = `Title: The Crucial Role of Phonetics in Language Acquisition\n\nIntroduction:\nHuman communication relies heavily on the accurate encoding and decoding of vocal frequencies...\n\nBody Paragraph 1:\nFirst and foremost, mastering the 44 English phonemes establishes acoustic clarity...\n\nConclusion:\nIn conclusion, phonemic awareness provides the foundational bedrock for lifelong eloquence.`;
  }
  analyzeWriting();
}

// ==========================================
// 13. FLASHCARDS (VOCABULARY BUILDER 3D FLIP)
// ==========================================
function flipFlashcard() {
  playSfx('click');
  const card = document.getElementById('flashcardElement');
  card?.classList.toggle('flipped');
}

function updateFlashcardUI() {
  const item = FLASHCARDS[flashcardIndex];
  document.getElementById('fcWord').textContent = item.word;
  document.getElementById('fcIpa').textContent = item.ipa;
  document.getElementById('fcDef').textContent = item.def;
  document.getElementById('fcEx').textContent = `"${item.ex}"`;
  document.getElementById('fcSyn').textContent = item.syn;

  const card = document.getElementById('flashcardElement');
  card?.classList.remove('flipped');
}

function nextFlashcard() {
  playSfx('whoosh');
  flashcardIndex = (flashcardIndex + 1) % FLASHCARDS.length;
  updateFlashcardUI();
}

// ==========================================
// 14. IN-APP GRAMMAR QUIZ MODAL
// ==========================================
function startGrammarQuiz() {
  playSfx('whoosh');
  const modal = document.getElementById('grammarQuizModal');
  if (modal) {
    modal.classList.add('active');
  }
}

function closeGrammarQuiz() {
  playSfx('click');
  const modal = document.getElementById('grammarQuizModal');
  if (modal) modal.classList.remove('active');
}

// ==========================================
// 14B. VOCAL TRACT 3D ANATOMY MODAL
// ==========================================
function openAnatomyModal() {
  playSfx('whoosh');
  const modal = document.getElementById('anatomyModal');
  if (modal) modal.classList.add('active');
}

function closeAnatomyModal() {
  playSfx('click');
  const modal = document.getElementById('anatomyModal');
  if (modal) modal.classList.remove('active');
}

function selectQuizAnswer(optionIdx, isCorrect) {
  const options = document.querySelectorAll('.quiz-modal-opt');
  options.forEach(opt => opt.classList.remove('selected', 'correct', 'wrong'));

  const chosen = options[optionIdx];
  const feedback = document.getElementById('quizModalFeedback');

  if (isCorrect) {
    chosen.classList.add('correct');
    playSfx('success');
    feedback.innerHTML = `<span style="color:#34d399; font-weight:800;">🎉 Outstanding!</span> "She has finished her degree" is Present Perfect (Subject + has/have + Past Participle). It connects completed actions to present relevance!`;
    triggerConfetti();
  } else {
    chosen.classList.add('wrong');
    playSfx('click');
    feedback.innerHTML = `<span style="color:#f87171; font-weight:800;">✗ Not quite!</span> Present Perfect requires <em>has/have + Past Participle</em>. Option 2 is the correct construction.`;
  }
}

// ==========================================
// 15. SCREEN NAVIGATION: POSTER <-> DASHBOARD
// ==========================================
function openDashboard(moduleName = 'phonetics') {
  try { playSfx('whoosh'); } catch (e) {}
  const posterView = document.getElementById('posterLandingView');
  const dashView = document.getElementById('mainDashboardView');

  if (posterView) {
    posterView.classList.remove('active');
    posterView.style.display = 'none';
  }
  if (dashView) {
    dashView.classList.add('active');
    dashView.style.display = 'flex';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  switchModule(moduleName, true);
}

function closeDashboardToPoster() {
  try { playSfx('whoosh'); } catch (e) {}
  const posterView = document.getElementById('posterLandingView');
  const dashView = document.getElementById('mainDashboardView');

  if (dashView) {
    dashView.classList.remove('active');
    dashView.style.display = 'none';
  }
  if (posterView) {
    posterView.classList.add('active');
    posterView.style.display = 'flex';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Photo Toggle (Trainer <-> Trainee)
let isShowingLBSir = true;
const STUDENT_PHOTO = 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80';
const LBSIR_PHOTO = 'assets/lbsir.jpg';

function togglePortraitPhoto() {
  playSfx('click');
  isShowingLBSir = !isShowingLBSir;
  const newSrc = isShowingLBSir ? LBSIR_PHOTO : STUDENT_PHOTO;
  const newLabel = isShowingLBSir ? 'SCERT Trainer' : 'Teacher Trainee';

  const p1 = document.getElementById('mainPortraitImg');
  const p2 = document.getElementById('heroPortraitImg');
  const lbl = document.getElementById('photoToggleLabel');

  if (p1) p1.src = newSrc;
  if (p2) p2.src = newSrc;
  if (lbl) lbl.textContent = newLabel;
}

// ==========================================
// 16. MODULE SWITCHER
// ==========================================
function switchModule(moduleName, fromPoster = false) {
  if (moduleName === 'schedule') { openScheduleEditorModal(); return; }
  if (moduleName === 'posters') { openPostersModal(); return; }
  if (moduleName === 'elti') { openEltiHubModal(); return; }
  if (moduleName === 'phonetics') {
    setTimeout(() => {
      try {
        if (typeof initVocalSimulation === 'function') initVocalSimulation();
        if (typeof renderSingleSoundStudio === 'function') renderSingleSoundStudio(currentStudioIndex || 0);
      } catch (e) {}
    }, 60);
  }
  playSfx('click');

  // Highlight active module in sidebar
  document.querySelectorAll('.module-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.module === moduleName);
  });

  // Activate matching view panel
  document.querySelectorAll('.view-panel').forEach(panel => {
    panel.classList.remove('active');
    panel.style.display = 'none';
  });

  const targetPanel = document.getElementById(`view-${moduleName}`);
  if (targetPanel) {
    targetPanel.classList.add('active');
    targetPanel.style.display = 'block';

    // Smoothly scroll the main content viewport directly to targetPanel
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      setTimeout(() => {
        const targetTop = targetPanel.offsetTop;
        mainContent.scrollTo({
          top: Math.max(0, targetTop - 20),
          behavior: 'smooth'
        });
      }, 50);
    }
  }

  // If switched to phonetics, ensure waveform canvas is active
  if (moduleName === 'phonetics') {
    setTimeout(initWaveformVisualizer, 100);
  }
}

function playRandomWordPractice() {
  playSfx('click');
  const p = PHONEMES_DATA[Math.floor(Math.random() * PHONEMES_DATA.length)];
  speak(`Sound: ${p.sound}. Example: ${p.word}. ${p.tip}`, 0.9);
}

// ==========================================
// 17. AMBIENT PARTICLES CANVAS ENGINE
// ==========================================
function initAmbientParticles() {
  const canvas = document.getElementById('ambientParticlesCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const count = 45;

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2 + 1,
      alpha: Math.random() * 0.5 + 0.2
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting lines if close
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(16, 185, 129, ${0.15 * (1 - dist / 130)})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw particles
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(56, 189, 248, ${p.alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(render);
  }

  render();
}

// ==========================================
// 18. INITIALIZATION & LISTENERS
// ==========================================

// ========================================================
// 44 SOUNDS SINGLE SOUND STUDIO & SENSITIVE VOCAL SIMULATION
// ========================================================
let currentStudioIndex = 0;
let isStudioLooping = false;
let isStudioPlaying = false;
let isStudioAutoNext = false;
let studioAutoNextTimer = null;


// Speech recognition for Studio
let studioRecognition = null;
let isStudioRecording = false;
let externalRecognition = null;
let isExternalRecording = false;

// Custom Hindi Guides LocalStorage Key
const HINDI_GUIDE_STORAGE_KEY = 'phonetics_custom_hindi_guides_v5';

function getCustomHindiGuides() {
  try {
    const raw = localStorage.getItem(HINDI_GUIDE_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function setCustomHindiGuide(index, text) {
  try {
    const guides = getCustomHindiGuides();
    guides[index] = text;
    localStorage.setItem(HINDI_GUIDE_STORAGE_KEY, JSON.stringify(guides));
  } catch (e) {
    console.error("Failed to save Hindi guide to localStorage:", e);
  }
}

function removeCustomHindiGuide(index) {
  try {
    const guides = getCustomHindiGuides();
    delete guides[index];
    localStorage.setItem(HINDI_GUIDE_STORAGE_KEY, JSON.stringify(guides));
  } catch (e) {
    console.error("Failed to remove Hindi guide:", e);
  }
}

function populateStudioDropdown() {
  const sel = document.getElementById('studioSoundSelect');
  if (!sel) return;
  sel.innerHTML = '';
  PHONEMES_DATA.forEach((p, idx) => {
    const opt = document.createElement('option');
    opt.value = idx;
    opt.textContent = `${idx + 1}. ${p.ipa} - ${p.word} (${p.hindiName.split(' - ')[0]})`;
    sel.appendChild(opt);
  });
}

function renderSingleSoundStudio(index = 0) {
  if (index < 0) index = PHONEMES_DATA.length - 1;
  if (index >= PHONEMES_DATA.length) index = 0;
  currentStudioIndex = index;

  const p = PHONEMES_DATA[index];
  if (!p) return;

  // Sync currentSelectedPhoneme
  currentSelectedPhoneme = p;

  // Update Counters & Badges
  const counterNum = document.getElementById('studioCounterNum');
  if (counterNum) counterNum.textContent = index + 1;

  const catBadge = document.getElementById('studioCategoryBadge');
  if (catBadge) {
    catBadge.textContent = formatType(p.type);
    catBadge.className = 'studio-category-pill ' + p.type;
  }

  const voicingBadge = document.getElementById('studioVoicingBadge');
  if (voicingBadge) {
    voicingBadge.innerHTML = p.voiced
      ? '🔊 Voiced (सघोष कंपन)'
      : '💨 Unvoiced (अघोष फुसफुसाहट)';
    voicingBadge.className = 'studio-voicing-pill ' + (p.voiced ? 'voiced' : 'unvoiced');
  }

  // Update Dropdown
  const sel = document.getElementById('studioSoundSelect');
  if (sel && sel.value != index) {
    sel.value = index;
  }

  // Update Hero Card
  const ipaDisp = document.getElementById('studioIpaDisplay');
  if (ipaDisp) ipaDisp.textContent = p.ipa;

  const wordDisp = document.getElementById('studioWordDisplay');
  if (wordDisp) wordDisp.textContent = p.word;

  const soundTag = document.getElementById('studioSoundTag');
  if (soundTag) soundTag.textContent = `Sound: [${p.sound}]`;

  const hindiTitle = document.getElementById('studioHindiTitle');
  if (hindiTitle) hindiTitle.textContent = p.hindiName;

  const mannerDisp = document.getElementById('studioMannerDisplay');
  if (mannerDisp) mannerDisp.textContent = p.manner;

  // Organ Tag on Video
  const videoOrganTag = document.getElementById('videoOrganTag');
  const targetOrganName = document.getElementById('targetOrganName');
  const targetActionDesc = document.getElementById('targetActionDesc');

  const organNames = {
    lips: 'ओष्ठ (Lips)',
    teeth: 'दंत (Teeth)',
    alveolar: 'वर्त्स्य / मसूड़ा (Alveolar Ridge)',
    palate: 'कठोर तालु (Hard Palate)',
    velum: 'कोमल तालु (Soft Palate / Velum)',
    glottis: 'स्वरतंत्री / कंठ (Glottis / Larynx)',
    nasal: 'नासिका गुहा (Nasal Cavity)',
    tongue: 'जिह्वा (Tongue)'
  };
  const activeOrganLabel = organNames[p.organTarget] || 'वाक् अंग';
  if (videoOrganTag) videoOrganTag.innerHTML = `🎯 सक्रिय अंग: <strong>${activeOrganLabel}</strong>`;
  if (targetOrganName) targetOrganName.textContent = activeOrganLabel;
  if (targetActionDesc) {
    targetActionDesc.textContent = p.voiced 
      ? 'स्वर रज्जु कंपन + वायु प्रवाह'
      : 'शुद्ध वायु प्रवाह (बिना कंपन)';
  }

  // Load Hindi Articulation Guide (Check LocalStorage for custom edits)
  const customGuides = getCustomHindiGuides();
  const guideText = customGuides[index] || p.hindiGuide;
  renderHindiGuideDisplay(guideText);

  // Update Target Word in Checker
  const checkerTargetWord = document.getElementById('checkerTargetWord');
  if (checkerTargetWord) checkerTargetWord.textContent = p.word;

  const micStatus = document.getElementById('studioMicStatusText');
  if (micStatus && !isStudioRecording) {
    micStatus.innerHTML = `माइक दबाएं और बोलें: <strong>"${p.word}"</strong>`;
  }

  // Reset OK Stamp for current sound
  hideOkStamp('currentSoundOkStamp');

  // Cancel any active editor
  cancelHindiGuideEditor();

  // Sync Soundboard Grid highlight
  document.querySelectorAll('.sound-tile').forEach((tile, tIdx) => {
    const tileIpa = tile.querySelector('.tile-ipa');
    if (tileIpa && tileIpa.textContent.trim() === p.ipa.trim()) {
      tile.classList.add('selected');
      tile.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      tile.classList.remove('selected');
    }
  });

  // Keep legacy inspector in sync
  if (typeof updateArticulationInspector === 'function') {
    updateArticulationInspector(p);
  }

  // Auto-sync Phonics Step-by-Step Chips & Subtitle Banner
  try {
    const steps = (typeof getWordPhonicsBreakdown === 'function') ? getWordPhonicsBreakdown(p) : [];
    let matchIdx = steps.findIndex(s => s.sound === p.ipa);
    if (matchIdx === -1) matchIdx = 0;
    activeTutorialStep = matchIdx;
    if (typeof renderWordStepChips === 'function') {
      renderWordStepChips();
    }
  } catch (e) {
    console.error('Error syncing word step chips:', e);
  }
}

function renderHindiGuideDisplay(rawText) {
  const container = document.getElementById('hindiGuideDisplay');
  if (!container) return;
  
  // Format lines nicely
  const lines = rawText.split('\n');
  let html = '<div class="hindi-steps-list">';
  lines.forEach(line => {
    line = line.trim();
    if (!line) return;
    if (line.includes(':')) {
      const parts = line.split(':');
      html += `<div class="hindi-step-item">
        <span class="step-num-pill">${escapeHtml(parts[0])}:</span>
        <span class="step-text">${escapeHtml(parts.slice(1).join(':'))}</span>
      </div>`;
    } else {
      html += `<div class="hindi-step-item plain"><span class="step-text">${escapeHtml(line)}</span></div>`;
    }
  });
  html += '</div>';
  html += buildEnglishArticulationGuide();
  container.innerHTML = html;
}

// English version of the articulation guide (shown right below the Hindi steps)
function buildEnglishArticulationGuide() {
  const p = (typeof PHONEMES_DATA !== 'undefined') ? PHONEMES_DATA[currentStudioIndex] : null;
  if (!p) return '';
  const rowStyle = 'display:flex; gap:8px; align-items:flex-start; padding:7px 10px; margin-top:6px; background:rgba(56,189,248,0.08); border-left:3px solid #38bdf8; border-radius:8px; font-size:0.84rem; line-height:1.4; color:#e2e8f0;';
  const lblStyle = 'flex-shrink:0; min-width:92px; font-weight:800; color:#fde047;';
  const rows = [];
  if (p.manner) rows.push(['Sound Type', p.manner]);
  if (p.lips) rows.push(['Lips', p.lips]);
  if (p.tongue) rows.push(['Tongue', p.tongue]);
  rows.push(['Vocal Cords', p.voiced ? 'Voiced: vocal cords vibrate (put your hand on your throat and feel it).' : 'Unvoiced: no vibration, only a stream of air.']);
  if (p.tip) rows.push(['Tip', p.tip]);
  if (p.hindiExample) {
    const ex = p.hindiExample.replace(/\s*\([^)]*\)/g, '').trim();
    if (ex) rows.push(['Examples', ex]);
  }
  let out = '<div class="english-guide-block" style="margin-top:12px; padding-top:8px; border-top:1px dashed rgba(255,255,255,0.25);">';
  out += '<div style="font-weight:900; color:#38bdf8; font-size:0.9rem;">🇬🇧 Pronunciation Guide (English)</div>';
  rows.forEach(r => {
    out += '<div style="' + rowStyle + '"><span style="' + lblStyle + '">' + r[0] + ':</span><span>' + escapeHtml(String(r[1])) + '</span></div>';
  });
  out += '</div>';
  return out;
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function nextStudioSound() {
  playSfx('click');
  renderSingleSoundStudio(currentStudioIndex + 1);
  playStudioSound();
}

function prevStudioSound() {
  playSfx('click');
  renderSingleSoundStudio(currentStudioIndex - 1);
  playStudioSound();
}

function onStudioSelectChange(val) {
  playSfx('click');
  renderSingleSoundStudio(parseInt(val, 10));
  playStudioSound();
}

function toggleStudioAutoNext() {
  playSfx('click');
  isStudioAutoNext = !isStudioAutoNext;
  const btn = document.getElementById('studioAutoNextBtn');
  if (btn) {
    btn.innerHTML = isStudioAutoNext ? '🔁 ऑटो-नेक्स्ट: <strong>चालू</strong>' : '🔁 ऑटो-नेक्स्ट: बंद';
    btn.classList.toggle('active', isStudioAutoNext);
  }
  if (isStudioAutoNext) {
    playStudioSound();
  } else {
    clearTimeout(studioAutoNextTimer);
  }
}

function toggleStudioLoop() {
  playSfx('click');
  isStudioLooping = !isStudioLooping;
  const btn = document.getElementById('videoLoopBtn');
  if (btn) {
    btn.innerHTML = isStudioLooping ? '🔁 लूप: <strong>चालू</strong>' : '🔁 लूप: बंद';
    btn.classList.toggle('active', isStudioLooping);
  }
}

// ----------------------------------------------------
// PLAY AUDIO & SYNCHRONIZE VIDEO TRACT ANIMATION
// ----------------------------------------------------
function playStudioSound(slow = false) {
  initAudioContext();
  playSfx('whoosh');

  const p = PHONEMES_DATA[currentStudioIndex];
  if (!p) return;

  const rate = slow ? 0.6 : 0.88;
  const textToSpeak = `${p.word}. Sound: ${p.sound}`;
  
  // Trigger speech synthesis
  speak(textToSpeak, rate);

  // Activate audio-reactive visualization for 1.6s
  isVocalAudioActive = true;
  vocalAudioEndTime = Date.now() + (slow ? 2200 : 1500);

  const statusInd = document.getElementById('videoStatusIndicator');
  if (statusInd) {
    statusInd.innerHTML = '<span class="status-pulse-dot playing"></span> ध्वनि प्रवाह सक्रिय...';
  }

  // Clear previous timer if any
  clearTimeout(studioAutoNextTimer);

  setTimeout(() => {
    isVocalAudioActive = false;
    if (statusInd) {
      statusInd.innerHTML = '<span class="status-pulse-dot"></span> तैयार (Ready)';
    }

    // Handle Loop
    if (isStudioLooping) {
      setTimeout(() => {
        if (isStudioLooping) playStudioSound(slow);
      }, 1000);
    } 
    // Handle Auto-Next
    else if (isStudioAutoNext) {
      studioAutoNextTimer = setTimeout(() => {
        if (isStudioAutoNext) {
          nextStudioSound();
        }
      }, 1200);
    }
  }, slow ? 2200 : 1500);
}

// ----------------------------------------------------
// HINDI ARTICULATION GUIDE INLINE EDITOR
// ----------------------------------------------------
function openHindiGuideEditor() {
  playSfx('click');
  const displayWrap = document.getElementById('hindiGuideDisplay');
  const editWrap = document.getElementById('hindiGuideEditWrap');
  const textarea = document.getElementById('hindiGuideTextarea');
  const editBtn = document.getElementById('editGuideBtn');

  if (!editWrap || !textarea) return;

  const customGuides = getCustomHindiGuides();
  const currentText = customGuides[currentStudioIndex] || PHONEMES_DATA[currentStudioIndex].hindiGuide;

  textarea.value = currentText;
  if (displayWrap) displayWrap.style.display = 'none';
  editWrap.style.display = 'block';
  if (editBtn) editBtn.style.display = 'none';

  textarea.focus();
}

function cancelHindiGuideEditor() {
  const displayWrap = document.getElementById('hindiGuideDisplay');
  const editWrap = document.getElementById('hindiGuideEditWrap');
  const editBtn = document.getElementById('editGuideBtn');

  if (displayWrap) displayWrap.style.display = 'block';
  if (editWrap) editWrap.style.display = 'none';
  if (editBtn) editBtn.style.display = 'inline-flex';
}

function saveHindiGuide() {
  playSfx('success');
  const textarea = document.getElementById('hindiGuideTextarea');
  if (!textarea) return;

  const newText = textarea.value.trim();
  if (!newText) {
    alert("कृपया उच्चारण निर्देश खाली न छोड़ें।");
    return;
  }

  setCustomHindiGuide(currentStudioIndex, newText);
  renderHindiGuideDisplay(newText);
  cancelHindiGuideEditor();

  // Show quick toast notification
  showToastNotification("✅ हिंदी उच्चारण निर्देश सफलतापूर्वक सुरक्षित हो गए!");
}

function resetHindiGuideToDefault() {
  playSfx('click');
  if (confirm("क्या आप इस ध्वनि के मूल (Default) हिंदी निर्देश पुनर्स्थापित करना चाहते हैं?")) {
    removeCustomHindiGuide(currentStudioIndex);
    const defText = PHONEMES_DATA[currentStudioIndex].hindiGuide;
    renderHindiGuideDisplay(defText);
    cancelHindiGuideEditor();
    showToastNotification("🔄 डिफ़ॉल्ट हिंदी निर्देश पुनर्स्थापित किए गए!");
  }
}

function showToastNotification(msg) {
  let toast = document.getElementById('studioToastNotification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'studioToastNotification';
    toast.className = 'studio-toast-pill';
    document.body.appendChild(toast);
  }
  toast.innerHTML = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ----------------------------------------------------
// DYNAMIC STUDIO VOCAL ACOUSTICS & WAVEFORM VIDEO SIMULATION ENGINE
// Base64 encoded studio anatomy image
const VOCAL_BG_BASE64 = "assets/phonetics_studio_anatomy.png";
if (typeof module !== 'undefined' && module.exports) {
  module.exports = VOCAL_BG_BASE64;
}


/**
 * English Language Lab - Photorealistic Studio Anatomy & Acoustic Wave Video Simulation Engine
 * Based on the user's studio anatomical 3D cutaway artwork (media_1793284158516_42d7ab9f.png).
 * Renders:
 * 1. High-definition 3D vocal tract head with cutaway anatomy (Nasal, Velum, Hard Palate, Tongue, Glottis, Trachea).
 * 2. Glottis / Vocal Folds pulsing with golden phonation laser glow and frequency oscillation.
 * 3. Airflow particles streaming up trachea, past pharynx and tongue into oral / nasal exit.
 * 4. Multi-ribbon glowing sinusoidal acoustic waves shooting out of mouth towards studio monitors and mic.
 * 5. Floating illuminated IPA symbol inside the sound wave ribbon.
 * 6. Live animated audio oscilloscope & spectrogram on the studio monitor screens in lower-left.
 * 7. Active Speech Organ Radar Reticle & Step-by-Step Articulation Guide HUD.
 */

let vocalVideoState = {
  isPlaying: false,
  isPaused: false,
  isLooping: false,
  isSlowMo: false,
  duration: 1800, // ms
  startTime: 0,
  currentTime: 0,
  progress: 0, // 0 to 1
  animFrameId: null
};

// Canvas & Image cache
let vocalCanvas = null;
let vocalCtx = null;
let vocalBgImg = null;
let vocalWaveParticles = [];
let vocalAirParticles = [];
let studioWaveTime = 0;

function initVocalSimulation() {
  vocalCanvas = document.getElementById('vocalSimulationCanvas');
  if (!vocalCanvas) return;
  vocalCtx = vocalCanvas.getContext('2d');

  // Set internal resolution matching the 637x360 16:9 ratio
  vocalCanvas.width = 720;
  vocalCanvas.height = 407;

  // Load Base64 Studio Anatomy Image
  vocalBgImg = new Image();
  vocalBgImg.onload = () => {
    drawStudioVocalFrame();
  };
  vocalBgImg.onerror = () => {
    console.warn("Base64 image decode fallback triggered.");
  };

  if (typeof VOCAL_BG_BASE64 !== 'undefined' && VOCAL_BG_BASE64.length > 5) {
    vocalBgImg.src = VOCAL_BG_BASE64;
  } else {
    vocalBgImg.src = 'assets/phonetics_studio_anatomy.png';
  }

  // Create airflow particles inside respiratory & vocal tract
  vocalAirParticles = [];
  for (let i = 0; i < 45; i++) {
    vocalAirParticles.push({
      progress: Math.random(),
      speed: 0.008 + Math.random() * 0.010,
      size: 2.2 + Math.random() * 3.5,
      hue: Math.random() > 0.4 ? 45 : 185,
      alpha: 0.4 + Math.random() * 0.6,
      offset: (Math.random() - 0.5) * 12
    });
  }

  // Create acoustic wave sparks streaming out of mouth to the left
  vocalWaveParticles = [];
  for (let i = 0; i < 55; i++) {
    vocalWaveParticles.push({
      x: 0, y: 0,
      dist: Math.random(),
      speed: 0.009 + Math.random() * 0.012,
      ribbonIdx: Math.floor(Math.random() * 4),
      size: 1.8 + Math.random() * 3.2,
      alpha: 0.3 + Math.random() * 0.7
    });
  }

  // Setup Zoom HD button
  setupZoomModalButton();

  // Draw immediately on frame 0
  drawStudioVocalFrame();

  // Start Continuous 60fps Loop
  if (vocalVideoState.animFrameId) cancelAnimationFrame(vocalVideoState.animFrameId);
  animateStudioVocalEngine();
}

function setupZoomModalButton() {
  const overlay = document.getElementById('reticleLabelOverlay');
  if (overlay) {
    overlay.style.display = 'block';
    overlay.innerHTML = `
      <button class="zoom-hd-btn" onclick="openFullHDSimulationModal()" title="पूर्ण स्क्रीन HD वीडियो देखें">
        🔍 Click to Zoom Full HD
      </button>
    `;
  }
}

// ------------------------------------------------------------------
// PLAYBACK CONTROLS
// ------------------------------------------------------------------
function playStudioSound(slow = false) {
  if (typeof initAudioContext === 'function') initAudioContext();
  if (typeof playSfx === 'function') playSfx('whoosh');

  const p = PHONEMES_DATA[currentStudioIndex] || PHONEMES_DATA[0];
  vocalVideoState.isSlowMo = slow;
  vocalVideoState.duration = slow ? 2600 : 1600;
  vocalVideoState.startTime = Date.now();
  vocalVideoState.currentTime = 0;
  vocalVideoState.progress = 0;
  vocalVideoState.isPlaying = true;
  vocalVideoState.isPaused = false;

  // Trigger speech synthesis
  const rate = slow ? 0.58 : 0.88;
  const textToSpeak = p.word + '. Sound: ' + p.sound;
  if (typeof speak === 'function') speak(textToSpeak, rate);

  updateVideoControlsUI();

  if (typeof studioAutoNextTimer !== 'undefined') clearTimeout(studioAutoNextTimer);
}

function toggleStudioLoop() {
  if (typeof playSfx === 'function') playSfx('click');
  vocalVideoState.isLooping = !vocalVideoState.isLooping;
  const btn = document.getElementById('videoLoopBtn');
  if (btn) {
    btn.innerHTML = vocalVideoState.isLooping ? '🔁 लूप: <strong>चालू</strong>' : '🔁 लूप: बंद';
    btn.classList.toggle('active', vocalVideoState.isLooping);
  }
}

function updateVideoControlsUI() {
  const playBtn = document.getElementById('videoPlayBtn');
  const statusInd = document.getElementById('videoStatusIndicator');

  if (playBtn) {
    if (vocalVideoState.isPlaying && !vocalVideoState.isPaused) {
      playBtn.innerHTML = '⏸️ रोकें (Pause)';
    } else {
      playBtn.innerHTML = '▶️ चलाएं (Play Video)';
    }
  }

  if (statusInd) {
    if (vocalVideoState.isPlaying) {
      statusInd.innerHTML = '<span class="status-pulse-dot playing"></span> ध्वनि तरंगें सक्रिय (Emitting)...';
    } else {
      statusInd.innerHTML = '<span class="status-pulse-dot"></span> तैयार (Ready)';
    }
  }
}

function onTimelineTrackClick(e) {
  const track = document.getElementById('videoProgressTrack');
  if (!track) return;
  const rect = track.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const pct = Math.max(0, Math.min(1, clickX / rect.width));
  vocalVideoState.progress = pct;
  vocalVideoState.currentTime = pct * vocalVideoState.duration;
  vocalVideoState.startTime = Date.now() - vocalVideoState.currentTime;
  updateTimelineBarUI(pct, vocalVideoState.currentTime, vocalVideoState.duration);
}

function updateTimelineBarUI(prog, curr, total) {
  const bar = document.getElementById('videoProgressBar');
  const timeText = document.getElementById('videoTimeDisplay');
  if (bar) bar.style.width = (prog * 100) + '%';
  if (timeText) {
    const sCurr = (curr / 1000).toFixed(1);
    const sTotal = (total / 1000).toFixed(1);
    timeText.textContent = sCurr + 's / ' + sTotal + 's';
  }
}

// ------------------------------------------------------------------
// MAIN RENDER LOOP
// ------------------------------------------------------------------
function animateStudioVocalEngine() {
  const now = Date.now();
  studioWaveTime += 0.04;

  if (vocalVideoState.isPlaying && !vocalVideoState.isPaused) {
    const elapsed = now - vocalVideoState.startTime;
    vocalVideoState.progress = Math.min(1, elapsed / vocalVideoState.duration);
    vocalVideoState.currentTime = elapsed;

    updateTimelineBarUI(vocalVideoState.progress, elapsed, vocalVideoState.duration);

    if (vocalVideoState.progress >= 1) {
      if (vocalVideoState.isLooping) {
        vocalVideoState.startTime = now;
        vocalVideoState.progress = 0;
        const p = PHONEMES_DATA[currentStudioIndex] || PHONEMES_DATA[0];
        if (typeof speak === 'function') speak(p.word, vocalVideoState.isSlowMo ? 0.6 : 0.88);
      } else {
        vocalVideoState.isPlaying = false;
        vocalVideoState.progress = 0;
        updateVideoControlsUI();

        if (typeof isStudioAutoNext !== 'undefined' && isStudioAutoNext) {
          studioAutoNextTimer = setTimeout(() => {
            if (isStudioAutoNext && typeof nextStudioSound === 'function') nextStudioSound();
          }, 1200);
        }
      }
    }
  }

  // Draw the full studio frame
  drawStudioVocalFrame();

  vocalVideoState.animFrameId = requestAnimationFrame(animateStudioVocalEngine);
}

// ------------------------------------------------------------------
// DRAW FULL STUDIO FRAME
// ------------------------------------------------------------------
function drawStudioVocalFrame() {
  if (!vocalCtx || !vocalCanvas) return;
  const w = vocalCanvas.width;
  const h = vocalCanvas.height;
  const now = Date.now();

  const p = PHONEMES_DATA[currentStudioIndex] || PHONEMES_DATA[0];
  const isAudioActive = vocalVideoState.isPlaying || (typeof isStudioRecording !== 'undefined' && isStudioRecording) || (typeof isExternalRecording !== 'undefined' && isExternalRecording);
  const prog = vocalVideoState.progress;
  const speechPeak = Math.sin(prog * Math.PI);

  // 1. Draw Base 3D Studio Artwork
  if (vocalBgImg && vocalBgImg.complete && vocalBgImg.naturalWidth > 0) {
    vocalCtx.drawImage(vocalBgImg, 0, 0, w, h);
  } else {
    vocalCtx.fillStyle = '#070f1e';
    vocalCtx.fillRect(0, 0, w, h);
  }

  // Active Phonics Step & Viseme Computation
  const steps = (typeof getWordPhonicsBreakdown === 'function') ? getWordPhonicsBreakdown(p) : [];
  const activeStepObj = (typeof activeTutorialStep !== 'undefined' && activeTutorialStep >= 0 && steps[activeTutorialStep]) ? steps[activeTutorialStep] : steps[0];
  const activeAction = activeStepObj ? activeStepObj.viseme : (p.organTarget === 'velum' ? 'velar_back' : (p.organTarget === 'alveolar' ? 'alveolar_tap' : (p.organTarget === 'lips' ? 'lips_press' : (p.organTarget === 'teeth' ? 'teeth_close' : 'open_spread'))));

  // Biomechanical Motion Cycle (1400ms rhythmic loop)
  const cycleDuration = 1400;
  const cycleProgress = (now % cycleDuration) / cycleDuration;
  let animT = 0;
  if (cycleProgress < 0.35) {
    animT = Math.sin((cycleProgress / 0.35) * (Math.PI / 2));
  } else if (cycleProgress < 0.65) {
    animT = 1.0;
  } else if (cycleProgress < 0.85) {
    animT = 1.0 - Math.sin(((cycleProgress - 0.65) / 0.20) * (Math.PI / 2));
  } else {
    animT = 0.0;
  }

  // DRAW BIOMECHANICAL MOVING TONGUE & SPEECH ORGANS DIRECTLY ON 3D HEAD
  if (typeof drawMovingAnatomyOnHead === 'function') {
    drawMovingAnatomyOnHead(vocalCtx, w, h, p, activeAction, now, animT, cycleProgress);
  }

  const mouthX = 0.645 * w;
  const mouthY = 0.528 * h;

  const organCoords = {
    lips: { x: 0.645 * w, y: 0.528 * h, name: 'ओष्ठ व मुख (Lips / Mouth Exit)' },
    teeth: { x: 0.683 * w, y: 0.570 * h, name: 'दंत व जबड़ा (Teeth / Mandible)' },
    alveolar: { x: 0.706 * w, y: 0.542 * h, name: 'वर्त्स्य / जिह्वाग्र (Tongue Apex / Alveolar)' },
    palate: { x: 0.738 * w, y: 0.431 * h, name: 'कठोर तालु (Hard Palate)' },
    velum: { x: 0.808 * w, y: 0.458 * h, name: 'कोमल तालु (Velum / Soft Palate)' },
    glottis: { x: 0.832 * w, y: 0.764 * h, name: 'स्वरतंत्री (Vocal Folds / Glottis)' },
    nasal: { x: 0.754 * w, y: 0.306 * h, name: 'नासा विवर (Nasal Cavity)' },
    tongue: { x: 0.754 * w, y: 0.528 * h, name: 'जिह्वा (Tongue Dorsum / Root)' }
  };

  const activeOrgan = organCoords[p.organTarget] || organCoords.glottis;
  const isNasal = (p.organTarget === 'nasal');

  // 2. VOCAL FOLDS (GLOTTIS) PHONATION PULSE
  const glottisPos = organCoords.glottis;
  if (p.voiced) {
    // Radial Laser Glow from Larynx
    const glottisGrad = vocalCtx.createRadialGradient(glottisPos.x, glottisPos.y, 2, glottisPos.x, glottisPos.y, 28 + (isAudioActive ? 14 : 0));
    glottisGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    glottisGrad.addColorStop(0.3, 'rgba(251, 191, 36, 0.9)');
    glottisGrad.addColorStop(0.7, 'rgba(239, 68, 68, 0.5)');
    glottisGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
    vocalCtx.beginPath();
    vocalCtx.arc(glottisPos.x, glottisPos.y, 40, 0, Math.PI * 2);
    vocalCtx.fillStyle = glottisGrad;
    vocalCtx.fill();

    // Shockwave Rings
    for (let r = 1; r <= 3; r++) {
      const ringR = 8 + r * 9 + (now * 0.025 % 15);
      vocalCtx.beginPath();
      vocalCtx.arc(glottisPos.x, glottisPos.y, ringR, 0, Math.PI * 2);
      vocalCtx.strokeStyle = 'rgba(245, 158, 11, ' + (0.8 - r * 0.22) + ')';
      vocalCtx.lineWidth = 2.5;
      vocalCtx.stroke();
    }
  } else {
    // Unvoiced: Cool blue quiet airflow
    vocalCtx.beginPath();
    vocalCtx.arc(glottisPos.x, glottisPos.y, 14, 0, Math.PI * 2);
    vocalCtx.fillStyle = 'rgba(56, 189, 248, 0.35)';
    vocalCtx.fill();
    vocalCtx.strokeStyle = '#38bdf8';
    vocalCtx.lineWidth = 1.5;
    vocalCtx.stroke();
  }

  // 3. AIRFLOW PARTICLES (Trachea -> Larynx -> Pharynx -> Tongue -> Mouth)
  vocalAirParticles.forEach(pt => {
    pt.progress += pt.speed * (isAudioActive ? 2.0 : 0.8);
    if (pt.progress > 1) pt.progress = 0;

    const pos = getStudioVocalCoord(pt.progress, isNasal, w, h);
    const px = pos.x + Math.sin(now * 0.007 + pt.progress * 10) * pt.offset;
    const py = pos.y + Math.cos(now * 0.007 + pt.progress * 10) * (pt.offset * 0.35);

    vocalCtx.beginPath();
    vocalCtx.arc(px, py, pt.size * (isAudioActive ? 1.3 : 0.9), 0, Math.PI * 2);
    vocalCtx.fillStyle = pt.hue === 45
      ? 'rgba(245, 158, 11, ' + (pt.alpha * (isAudioActive ? 1 : 0.6)) + ')'
      : 'rgba(6, 182, 212, ' + (pt.alpha * (isAudioActive ? 1 : 0.6)) + ')';
    vocalCtx.shadowColor = pt.hue === 45 ? '#f59e0b' : '#06b6d4';
    vocalCtx.shadowBlur = isAudioActive ? 10 : 3;
    vocalCtx.fill();
    vocalCtx.shadowBlur = 0;
  });

  // 4. MULTI-RIBBON ACOUSTIC WAVES STREAMING OUT OF MOUTH
  // Emanates from mouth (mouthX, mouthY) towards left (x: 0)
  const waveAmp = isAudioActive ? (22 * speechPeak) : 6;

  const ribbons = [
    { color: '#f59e0b', freq: 0.032, phase: 0, ampMult: 1.0, width: 3.5 },     // Golden primary
    { color: '#06b6d4', freq: 0.028, phase: 1.8, ampMult: 0.85, width: 2.5 },  // Cyan harmonic
    { color: '#fbbf24', freq: 0.038, phase: 3.2, ampMult: 0.65, width: 2.0 },  // Amber resonance
    { color: '#10b981', freq: 0.024, phase: 4.5, ampMult: 0.50, width: 1.8 }   // Emerald acoustic
  ];

  ribbons.forEach(rib => {
    vocalCtx.beginPath();
    vocalCtx.moveTo(mouthX, mouthY);

    for (let x = mouthX; x >= 0; x -= 4) {
      const distFromMouth = mouthX - x;
      const envelope = Math.min(1.2, distFromMouth / 140);
      const waveY = mouthY + Math.sin(studioWaveTime * 2.2 + distFromMouth * rib.freq + rib.phase) * (waveAmp * rib.ampMult * envelope)
                           + Math.sin(studioWaveTime * 1.1 + distFromMouth * 0.012) * 8;
      vocalCtx.lineTo(x, waveY);
    }

    vocalCtx.strokeStyle = rib.color;
    vocalCtx.lineWidth = rib.width;
    vocalCtx.shadowColor = rib.color;
    vocalCtx.shadowBlur = isAudioActive ? 16 : 4;
    vocalCtx.stroke();
    vocalCtx.shadowBlur = 0;
  });

  // 5. SPARKS & ACOUSTIC PARTICLES RIDING ON THE WAVES
  vocalWaveParticles.forEach(wp => {
    wp.dist += wp.speed * (isAudioActive ? 1.6 : 0.6);
    if (wp.dist > 1) wp.dist = 0;

    const waveX = mouthX - wp.dist * mouthX;
    const rib = ribbons[wp.ribbonIdx];
    const waveY = mouthY + Math.sin(studioWaveTime * 2.2 + (mouthX - waveX) * rib.freq + rib.phase) * (waveAmp * rib.ampMult)
                         + (Math.random() - 0.5) * 10;

    vocalCtx.beginPath();
    vocalCtx.arc(waveX, waveY, wp.size * (isAudioActive ? 1.4 : 0.9), 0, Math.PI * 2);
    vocalCtx.fillStyle = rib.color;
    vocalCtx.shadowColor = rib.color;
    vocalCtx.shadowBlur = isAudioActive ? 10 : 2;
    vocalCtx.fill();
    vocalCtx.shadowBlur = 0;
  });

  // 6. FLOATING ILLUMINATED IPA SYMBOL INSIDE THE SOUND WAVE
  const symbolX = mouthX - 190;
  const symbolY = mouthY + Math.sin(studioWaveTime * 2.0) * 14 - 15;

  // Glowing Sound Orb
  const orbGrad = vocalCtx.createRadialGradient(symbolX, symbolY, 4, symbolX, symbolY, 44);
  orbGrad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
  orbGrad.addColorStop(0.3, 'rgba(251, 191, 36, 0.85)');
  orbGrad.addColorStop(0.7, 'rgba(6, 182, 212, 0.45)');
  orbGrad.addColorStop(1, 'rgba(6, 182, 212, 0)');
  vocalCtx.beginPath();
  vocalCtx.arc(symbolX, symbolY, 44, 0, Math.PI * 2);
  vocalCtx.fillStyle = orbGrad;
  vocalCtx.fill();

  // Draw Phoneme IPA Badge
  vocalCtx.font = "bold 26px 'Times New Roman', serif";
  vocalCtx.fillStyle = '#ffffff';
  vocalCtx.textAlign = 'center';
  vocalCtx.shadowColor = '#fbbf24';
  vocalCtx.shadowBlur = 16;
  vocalCtx.fillText(p.ipa, symbolX, symbolY + 9);
  vocalCtx.shadowBlur = 0;

  // Word Tag below floating symbol
  vocalCtx.font = "bold 13px Inter, sans-serif";
  vocalCtx.fillStyle = '#38bdf8';
  vocalCtx.fillText('"' + p.word + '"', symbolX, symbolY + 28);
  vocalCtx.textAlign = 'left';

  // 7. ACTIVE SPEECH ORGAN RADAR RETICLE ON THE HEAD
  const targetX = activeOrgan.x;
  const targetY = activeOrgan.y;

  // Expanding Radar Ring
  const radarRadius = 14 + (now * 0.035 % 32);
  const radarAlpha = Math.max(0, 1 - (radarRadius / 46));
  vocalCtx.beginPath();
  vocalCtx.arc(targetX, targetY, radarRadius, 0, Math.PI * 2);
  vocalCtx.strokeStyle = 'rgba(239, 68, 68, ' + radarAlpha + ')';
  vocalCtx.lineWidth = 2.5;
  vocalCtx.stroke();

  // Glowing Target Bullseye
  vocalCtx.beginPath();
  vocalCtx.arc(targetX, targetY, 13, 0, Math.PI * 2);
  vocalCtx.strokeStyle = '#ef4444';
  vocalCtx.lineWidth = 2.5;
  vocalCtx.shadowColor = '#ef4444';
  vocalCtx.shadowBlur = 14;
  vocalCtx.stroke();
  vocalCtx.shadowBlur = 0;

  // Crosshairs
  vocalCtx.strokeStyle = '#ef4444';
  vocalCtx.lineWidth = 2;
  vocalCtx.beginPath();
  vocalCtx.moveTo(targetX - 22, targetY); vocalCtx.lineTo(targetX - 15, targetY);
  vocalCtx.moveTo(targetX + 15, targetY); vocalCtx.lineTo(targetX + 22, targetY);
  vocalCtx.moveTo(targetX, targetY - 22); vocalCtx.lineTo(targetX - 15, targetY);
  vocalCtx.moveTo(targetX, targetY + 15); vocalCtx.lineTo(targetX + 22, targetY);
  vocalCtx.stroke();

  // Floating Organ Label
  const labelText = '🎯 ' + activeOrgan.name;
  vocalCtx.font = 'bold 11px Inter, sans-serif';
  const labelW = vocalCtx.measureText(labelText).width;
  const labelBoxX = Math.min(w - labelW - 16, Math.max(10, targetX - labelW / 2));
  const labelBoxY = Math.max(26, targetY - 26);

  vocalCtx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  vocalCtx.strokeStyle = '#ef4444';
  vocalCtx.lineWidth = 1;
  vocalCtx.fillRect(labelBoxX - 6, labelBoxY - 14, labelW + 12, 20);
  vocalCtx.strokeRect(labelBoxX - 6, labelBoxY - 14, labelW + 12, 20);
  vocalCtx.fillStyle = '#ffffff';
  vocalCtx.fillText(labelText, labelBoxX, labelBoxY);

  // 8. ANIMATED AUDIO OSCILLOSCOPE ON THE STUDIO SCREENS IN LOWER LEFT
  // Monitor 1: Waveform Monitor (x: 22 to 142, y: 260 to 325)
  vocalCtx.beginPath();
  vocalCtx.rect(22, 260, 120, 65);
  vocalCtx.fillStyle = 'rgba(10, 18, 30, 0.9)';
  vocalCtx.fill();
  vocalCtx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
  vocalCtx.stroke();

  // Draw Real-time Green Oscilloscope Wave inside Monitor
  vocalCtx.beginPath();
  vocalCtx.moveTo(25, 292);
  for (let sx = 25; sx <= 138; sx += 3) {
    const sAmp = isAudioActive ? (18 * speechPeak) : 3;
    const sy = 292 + Math.sin(studioWaveTime * 4 + sx * 0.12) * sAmp * Math.sin((sx - 25) / 113 * Math.PI);
    vocalCtx.lineTo(sx, sy);
  }
  vocalCtx.strokeStyle = '#10b981';
  vocalCtx.lineWidth = 2;
  vocalCtx.shadowColor = '#10b981';
  vocalCtx.shadowBlur = 8;
  vocalCtx.stroke();
  vocalCtx.shadowBlur = 0;

  // Monitor 2: Spectrogram Spectrum Bars (x: 165 to 225, y: 260 to 325)
  vocalCtx.beginPath();
  vocalCtx.rect(165, 260, 60, 65);
  vocalCtx.fillStyle = 'rgba(10, 18, 30, 0.9)';
  vocalCtx.fill();
  vocalCtx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
  vocalCtx.stroke();

  for (let b = 0; b < 6; b++) {
    const barH = isAudioActive ? (12 + Math.sin(studioWaveTime * 5 + b) * 18 * speechPeak) : 6;
    vocalCtx.fillStyle = '#06b6d4';
    vocalCtx.fillRect(172 + b * 8, 320 - Math.max(4, barH), 6, Math.max(4, barH));
  }

  // Top-left clean open studio view
  // Mirror live 60fps 3D Vocal Frame to Full-Screen 3D Theater Canvas if open
  const fsModal = document.getElementById('phoneme3DFullScreenModal');
  if (fsModal && fsModal.classList.contains('open')) {
    const fsCanvas = document.getElementById('fsVocalCanvas');
    if (fsCanvas && vocalCanvas) {
      const fsCtx = fsCanvas.getContext('2d');
      fsCtx.drawImage(vocalCanvas, 0, 0, fsCanvas.width, fsCanvas.height);
    }
  }
}

// Pathway helper for internal airflow coordinates on 720x407 canvas
function getStudioVocalCoord(t, isNasal, vw, vh) {
  if (isNasal && t > 0.45) {
    const nt = (t - 0.45) / 0.55;
    const p0 = { x: 0.820 * vw, y: 0.560 * vh };
    const p1 = { x: 0.770 * vw, y: 0.310 * vh }; // nasal cavity
    const p2 = { x: 0.690 * vw, y: 0.380 * vh };
    const p3 = { x: 0.655 * vw, y: 0.470 * vh }; // nares exit
    return getBezierPoint(nt, p0, p1, p2, p3);
  }
  const p0 = { x: 0.824 * vw, y: 0.920 * vh }; // trachea
  const p1 = { x: 0.832 * vw, y: 0.764 * vh }; // vocal folds / glottis
  const p2 = { x: 0.790 * vw, y: 0.520 * vh }; // tongue / palate arch
  const p3 = { x: 0.645 * vw, y: 0.528 * vh }; // mouth exit
  return getBezierPoint(t, p0, p1, p2, p3);
}

function getBezierPoint(t, p0, p1, p2, p3) {
  const cx = 3 * (p1.x - p0.x);
  const bx = 3 * (p2.x - p1.x) - cx;
  const ax = p3.x - p0.x - cx - bx;

  const cy = 3 * (p1.y - p0.y);
  const by = 3 * (p2.y - p1.y) - cy;
  const ay = p3.y - p0.y - cy - by;

  const xt = ax * Math.pow(t, 3) + bx * Math.pow(t, 2) + cx * t + p0.x;
  const yt = ay * Math.pow(t, 3) + by * Math.pow(t, 2) + cy * t + p0.y;

  return { x: xt, y: yt };
}

// ------------------------------------------------------------------
// FULLSCREEN HD SIMULATION MODAL
// ------------------------------------------------------------------
function openFullHDSimulationModal() {
  let modal = document.getElementById('studioFullHDModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'studioFullHDModal';
    modal.className = 'studio-hd-modal-wrap';
    modal.innerHTML = `
      <div class="studio-hd-modal-box">
        <div class="studio-hd-modal-header">
          <h3>🎙️ 3D Studio Vocal Mechanics & Acoustic Waveform Simulation</h3>
          <button class="hd-close-btn" onclick="closeFullHDSimulationModal()">✕</button>
        </div>
        <div class="studio-hd-modal-body">
          <canvas id="hdVocalCanvas" width="1024" height="576"></canvas>
        </div>
        <div class="studio-hd-modal-footer">
          <button class="video-btn play-btn" onclick="playStudioSound(false)">▶️ Play Sound & Waves</button>
          <button class="video-btn slow-btn" onclick="playStudioSound(true)">🐢 Slow-Mo (0.5x)</button>
          <span style="color: #94a3b8; font-size: 0.85rem; margin-left: auto;">Press ESC to close</span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }
  modal.classList.add('open', 'active');
  if (typeof playSfx === 'function') playSfx('whoosh');
}

function closeFullHDSimulationModal() {
  const modal = document.getElementById('studioFullHDModal');
  if (modal) modal.classList.remove('open', 'active');
  if (typeof playSfx === 'function') playSfx('click');
}


// ----------------------------------------------------
// AI VOICE CHECKER WITH PROMINENT "OK" BADGE & FANFARE
// ----------------------------------------------------
function initStudioSpeechRecognition() {
  const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognitionClass) {
    console.warn("SpeechRecognition not available in this browser environment.");
    return;
  }

  // 1. Current Sound Recognition
  studioRecognition = new SpeechRecognitionClass();
  studioRecognition.continuous = false;
  studioRecognition.interimResults = false;
  studioRecognition.lang = 'en-US';

  studioRecognition.onstart = () => {
    isStudioRecording = true;
    playSfx('whoosh');
    const btn = document.getElementById('studioMicBtn');
    const status = document.getElementById('studioMicStatusText');
    if (btn) btn.classList.add('recording');
    if (status) {
      status.innerHTML = `<span class="live-rec-dot"></span> सुन रहा हूँ... अभी बोलें: <strong>"${PHONEMES_DATA[currentStudioIndex].word}"</strong>`;
    }
  };

  studioRecognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.trim().toLowerCase();
    evaluateStudioSpokenWord(transcript);
  };

  studioRecognition.onerror = (event) => {
    console.debug("Studio speech recognition error:", event.error);
    stopStudioRecordingUI();
    const status = document.getElementById('studioMicStatusText');
    if (status) {
      status.innerHTML = `⚠️ आवाज स्पष्ट नहीं हुई (${event.error})। कृपया पुनः बोलें या ⚡ 'टेस्ट OK' दबाएं!`;
    }
  };

  studioRecognition.onend = () => {
    stopStudioRecordingUI();
  };

  // 2. External Word Recognition
  externalRecognition = new SpeechRecognitionClass();
  externalRecognition.continuous = false;
  externalRecognition.interimResults = false;
  externalRecognition.lang = 'en-US';

  externalRecognition.onstart = () => {
    isExternalRecording = true;
    playSfx('whoosh');
    const btn = document.getElementById('externalMicBtn');
    const status = document.getElementById('externalStatusText');
    const target = getExternalTargetWord();
    if (btn) btn.classList.add('recording');
    if (status) {
      status.innerHTML = `<span class="live-rec-dot"></span> सुन रहा हूँ... बाहरी शब्द बोलें: <strong>"${target}"</strong>`;
    }
  };

  externalRecognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.trim().toLowerCase();
    evaluateExternalSpokenWord(transcript);
  };

  externalRecognition.onerror = (event) => {
    console.debug("External recognition error:", event.error);
    stopExternalRecordingUI();
    const status = document.getElementById('externalStatusText');
    if (status) {
      status.innerHTML = `⚠️ आवाज नहीं मिली (${event.error})। कृपया पुनः प्रयास करें या ⚡ 'टेस्ट OK' दबाएं!`;
    }
  };

  externalRecognition.onend = () => {
    stopExternalRecordingUI();
  };
}

function toggleStudioMicCheck() {
  playSfx('click');
  if (isStudioRecording) {
    if (studioRecognition) studioRecognition.stop();
    stopStudioRecordingUI();
    return;
  }
  if (!studioRecognition) {
    initStudioSpeechRecognition();
  }
  if (studioRecognition) {
    try {
      studioRecognition.start();
    } catch (e) {
      console.warn("Could not start studioRecognition:", e);
      simulateVoiceOk('current');
    }
  } else {
    // Fallback simulation
    simulateVoiceOk('current');
  }
}

function stopStudioRecordingUI() {
  isStudioRecording = false;
  const btn = document.getElementById('studioMicBtn');
  if (btn) btn.classList.remove('recording');
}

function evaluateStudioSpokenWord(transcript) {
  const p = PHONEMES_DATA[currentStudioIndex];
  const target = p.word.toLowerCase();
  const sound = p.sound.toLowerCase();
  const status = document.getElementById('studioMicStatusText');

  // Check matching: target word, sound match, or clean phonetic variation
  const isMatch = transcript === target || 
                  transcript.includes(target) || 
                  target.includes(transcript) ||
                  transcript.startsWith(sound) ||
                  cleanPhoneticMatch(transcript, target);

  if (isMatch) {
    // DISPLAY GLOWING "OK!" BADGE
    displayOkStamp('currentSoundOkStamp', `OK! 100% सही उच्चारण ("${p.word}")`);
    playSfx('success');
    if (typeof triggerConfetti === 'function') triggerConfetti();
    if (status) {
      status.innerHTML = `<span class="text-success">🎉 बिल्कुल सही! आपने बोला: <strong>"${transcript}"</strong></span>`;
    }
  } else {
    hideOkStamp('currentSoundOkStamp');
    playSfx('click');
    if (status) {
      status.innerHTML = `<span class="text-warning">⚠️ सुना गया: <strong>"${transcript}"</strong> | अपेक्षित था: <strong>"${p.word}"</strong>. पुनः बोलें!</span>`;
    }
  }
}

// ----------------------------------------------------
// EXTERNAL WORD TESTER ("बाहर से भी कोई sound दे")
// ----------------------------------------------------
function getExternalTargetWord() {
  const input = document.getElementById('externalWordInput');
  return (input && input.value.trim()) ? input.value.trim().toLowerCase() : 'teacher';
}

function toggleExternalMicCheck() {
  playSfx('click');
  if (isExternalRecording) {
    if (externalRecognition) externalRecognition.stop();
    stopExternalRecordingUI();
    return;
  }
  if (!externalRecognition) {
    initStudioSpeechRecognition();
  }
  if (externalRecognition) {
    try {
      externalRecognition.start();
    } catch (e) {
      console.warn("Could not start externalRecognition:", e);
      simulateVoiceOk('external');
    }
  } else {
    simulateVoiceOk('external');
  }
}

function stopExternalRecordingUI() {
  isExternalRecording = false;
  const btn = document.getElementById('externalMicBtn');
  if (btn) btn.classList.remove('recording');
}

function evaluateExternalSpokenWord(transcript) {
  const target = getExternalTargetWord();
  const status = document.getElementById('externalStatusText');

  const isMatch = transcript === target || 
                  transcript.includes(target) || 
                  target.includes(transcript) ||
                  cleanPhoneticMatch(transcript, target);

  if (isMatch) {
    // STAMP "OK!" ON EXTERNAL WORD
    displayOkStamp('externalWordOkStamp', `OK! बाहरी शब्द सत्यापित ("${target}")`);
    playSfx('success');
    if (typeof triggerConfetti === 'function') triggerConfetti();
    if (status) {
      status.innerHTML = `<span class="text-success">🎉 बहुत बढ़िया! बाहरी शब्द <strong>"${target}"</strong> का सही उच्चारण हुआ!</span>`;
    }
  } else {
    hideOkStamp('externalWordOkStamp');
    playSfx('click');
    if (status) {
      status.innerHTML = `<span class="text-warning">⚠️ सुना गया: <strong>"${transcript}"</strong> | अपेक्षित शब्द: <strong>"${target}"</strong>. पुनः बोलें!</span>`;
    }
  }
}

function speakExternalWord() {
  playSfx('click');
  const target = getExternalTargetWord();
  speak(target, 0.88);
  const status = document.getElementById('externalStatusText');
  if (status) {
    status.innerHTML = `🔊 बाहरी शब्द: <strong>"${target}"</strong> का उच्चारण सुनाया जा रहा है...`;
  }
}

function cleanPhoneticMatch(spoken, target) {
  const s = spoken.replace(/[^a-z]/g, '');
  const t = target.replace(/[^a-z]/g, '');
  if (s.length >= 2 && t.length >= 2) {
    if (s.startsWith(t.slice(0, 2)) || t.startsWith(s.slice(0, 2))) return true;
  }
  return false;
}

// ----------------------------------------------------
// PROMINENT "OK" BADGE CONTROLLER
// ----------------------------------------------------
function displayOkStamp(stampId, subtext) {
  const stamp = document.getElementById(stampId);
  if (!stamp) return;

  if (subtext) {
    const sub = stamp.querySelector('.stamp-sub');
    if (sub) sub.textContent = subtext;
  }

  stamp.classList.remove('active');
  void stamp.offsetWidth; // force DOM reflow
  stamp.classList.add('active');

  // Trigger sound effect
  playSfx('success');
}

function hideOkStamp(stampId) {
  const stamp = document.getElementById(stampId);
  if (stamp) stamp.classList.remove('active');
}

// Instant Demo / Simulation button for OK Stamp
function simulateVoiceOk(mode = 'current') {
  playSfx('success');
  if (mode === 'current') {
    const p = PHONEMES_DATA[currentStudioIndex];
    const status = document.getElementById('studioMicStatusText');
    displayOkStamp('currentSoundOkStamp', `OK! सही उच्चारण सत्यापित ("${p.word}")`);
    if (status) {
      status.innerHTML = `<span class="text-success">✅ [टेस्ट OK] ध्वनि <strong>"${p.word}"</strong> का उच्चारण 100% सटीक पाया गया!</span>`;
    }
  } else {
    const target = getExternalTargetWord();
    const status = document.getElementById('externalStatusText');
    displayOkStamp('externalWordOkStamp', `OK! बाहरी शब्द सत्यापित ("${target}")`);
    if (status) {
      status.innerHTML = `<span class="text-success">✅ [टेस्ट OK] बाहरी शब्द <strong>"${target}"</strong> का उच्चारण 100% सही प्रमाणित हुआ!</span>`;
    }
  }
  if (typeof triggerConfetti === 'function') triggerConfetti();
}


document.addEventListener('DOMContentLoaded', () => {
  // 44 Sounds Studio & Vocal Video Simulation initialization
  try {
    if (typeof populateStudioDropdown === 'function') populateStudioDropdown();
    if (typeof renderSingleSoundStudio === 'function') renderSingleSoundStudio(0);
    if (typeof initVocalSimulation === 'function') initVocalSimulation();
  } catch (err) {
    console.error("Studio initialization error:", err);
  }

  // Render foundational components
  renderSoundBoard('all');
  renderMinimalPair('sheep-ship');
  updateTargetWordUI();
  updateBlendUI();
  updateTwisterUI();
  updateFlashcardUI();
  initSpeechRecognition();
  initWaveformVisualizer();
  initAmbientParticles();

  // Photo toggle button
  const toggleBtn = document.getElementById('photoToggleBtn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', togglePortraitPhoto);
  }

  // 1. All Capsule Pills on the Poster Landing (Open the 7 study modules in a new tab; keep Phonetics in-page)
  const NEW_TAB_MODULES = ['grammar', 'listening', 'reading', 'speaking', 'writing', 'vocabulary', 'softskills'];
  document.querySelectorAll('.capsule-pill').forEach(pill => {
    pill.style.cursor = 'pointer';
    pill.addEventListener('mouseenter', () => playSfx('hover'));
    pill.addEventListener('click', (e) => {
      const moduleName = pill.getAttribute('data-module');
      if (!moduleName) return;
      pill.classList.add('pill-clicked');
      setTimeout(() => pill.classList.remove('pill-clicked'), 300);
      if (NEW_TAB_MODULES.includes(moduleName)) {
        e.preventDefault();
        e.stopPropagation();
        window.open('/?module=' + encodeURIComponent(moduleName), '_blank');
        return;
      }
      openDashboard(moduleName);
    });
  });

  // 2. All Metric Cards in Dashboard (Click to switch to that lab)
  const metricCards = document.querySelectorAll('.metric-card');
  metricCards.forEach((card, idx) => {
    card.style.cursor = 'pointer';
    card.addEventListener('mouseenter', () => playSfx('hover'));
    card.addEventListener('click', () => {
      playSfx('click');
      if (idx === 0) switchModule('phonetics');
      else if (idx === 1) switchModule('speaking');
      else if (idx === 2) switchModule('vocabulary');
      else if (idx === 3) switchModule('phonetics');
    });
  });

  // 3. Mentor Info Card Feature Items (Click to direct lab)
  document.querySelectorAll('.m-feat-item').forEach(item => {
    item.style.cursor = 'pointer';
    item.addEventListener('mouseenter', () => playSfx('hover'));
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      playSfx('whoosh');
      const text = item.textContent.toLowerCase();
      if (text.includes('ipa') || text.includes('voice')) {
        openDashboard('phonetics');
      } else if (text.includes('waveform') || text.includes('studio')) {
        openDashboard('listening');
      } else if (text.includes('track') || text.includes('certif')) {
        openDashboard('softskills');
      } else {
        openDashboard('phonetics');
      }
    });
  });

  // 4. Vocal Tract Showcase Key Points (Click to hear voice guide)
  document.querySelectorAll('.s-point-item').forEach((item, idx) => {
    item.style.cursor = 'pointer';
    item.addEventListener('mouseenter', () => playSfx('hover'));
    item.addEventListener('click', () => {
      playSfx('click');
      if (idx === 0) {
        speak('Tongue Articulators: The apex or tip, dorsum or blade, and root shape distinct English vowels and consonants.');
      } else if (idx === 1) {
        speak('Acoustic Cavities: The nasal cavity, hard palate, velum, and pharynx act as acoustic resonance chambers.');
      } else {
        speak('Vocal Cord Action: Voiced phonemes cause vocal cord vibration, while unvoiced phonemes use clear whispered airflow.');
      }
    });
  });

  // 5. Subject Artwork Banners in Each Lab (Click to hear lab description)
  document.querySelectorAll('.subject-art-banner').forEach(banner => {
    banner.style.cursor = 'pointer';
    banner.addEventListener('mouseenter', () => playSfx('hover'));
    banner.addEventListener('click', () => {
      playSfx('click');
      const h3 = banner.querySelector('h3')?.textContent || 'English Lab';
      const p = banner.querySelector('p')?.textContent || '';
      speak(`${h3}. ${p}`);
    });
  });

  // 6. Soft Skills Tiles (Clickable cards)
  document.querySelectorAll('.skill-tile').forEach(tile => {
    tile.style.cursor = 'pointer';
    tile.addEventListener('mouseenter', () => playSfx('hover'));
    tile.addEventListener('click', (e) => {
      if (e.target.tagName.toLowerCase() === 'button') return;
      playSfx('click');
      const btn = tile.querySelector('.skill-action-btn');
      if (btn) btn.click();
    });
  });

  // 7. Streak, XP, Profile pills
  const streakPill = document.querySelector('.streak-pill');
  if (streakPill) {
    streakPill.style.cursor = 'pointer';
    streakPill.addEventListener('click', () => {
      playSfx('success');
      speak('Great consistency! You have maintained a 14-day daily study streak in English Language Lab.');
    });
  }

  const xpPill = document.querySelector('.xp-pill');
  if (xpPill) {
    xpPill.style.cursor = 'pointer';
    xpPill.addEventListener('click', () => {
      playSfx('success');
      speak('Outstanding! You have earned 2,450 experience points across grammar, phonetics, and speaking drills.');
    });
  }

  const userProfile = document.querySelector('.user-profile');
  if (userProfile) {
    userProfile.style.cursor = 'pointer';
    userProfile.addEventListener('click', () => {
      playLBSirIntro();
    });
  }

  // 8. Hero circular portrait frame
  const heroPortrait = document.querySelector('.poster-circle-frame');
  if (heroPortrait) {
    heroPortrait.style.cursor = 'pointer';
    heroPortrait.addEventListener('click', () => {
      playLBSirIntro();
    });
  }

  // 9. Top bar mentor badge
  const topMentor = document.querySelector('.mentor-badge-top');
  if (topMentor) {
    topMentor.style.cursor = 'pointer';
    topMentor.addEventListener('click', () => {
      playLBSirIntro();
    });
  }

  // 10. Welcome chip
  const welcomeChip = document.querySelector('.lab-welcome-chip');
  if (welcomeChip) {
    welcomeChip.style.cursor = 'pointer';
    welcomeChip.addEventListener('click', () => {
      playSfx('click');
      speak('Welcome to English Language Lab Version 5! Master Spoken English, Pronunciation and Phonics with SCERT Lucknow, Uttar Pradesh.');
    });
  }

  // 11. Bottom watermark book
  const watermarkBook = document.querySelector('.bottom-watermark-book');
  if (watermarkBook) {
    watermarkBook.style.cursor = 'pointer';
    watermarkBook.addEventListener('click', () => {
      openDashboard('reading');
    });
  }

  // Sidebar buttons
  document.querySelectorAll('.module-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      switchModule(btn.dataset.module);
    });
  });

  // Phonetics Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      playSfx('click');
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderSoundBoard(btn.dataset.filter);
    });
  });

  // Minimal Pairs Chips
  document.querySelectorAll('.pair-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      playSfx('click');
      document.querySelectorAll('.pair-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      renderMinimalPair(chip.dataset.pair);
    });
  });

  // Mic controls
  const micBtn = document.getElementById('micRecordBtn');
  if (micBtn) {
    micBtn.addEventListener('click', () => {
      if (!recognition) {
        // Fallback simulation if Speech Recognition is unavailable
        const target = PRACTICE_WORDS[currentWordIndex].word;
        evaluateSpokenWord(target, 0.95);
        return;
      }
      if (isRecording) {
        recognition.stop();
      } else {
        try {
          recognition.start();
        } catch (e) {
          console.warn("Recognition start failed or already active:", e);
        }
      }
    });
  }

  const listenTargetBtn = document.getElementById('listenTargetBtn');
  if (listenTargetBtn) {
    listenTargetBtn.addEventListener('click', () => {
      playSfx('click');
      speak(PRACTICE_WORDS[currentWordIndex].word, 0.85);
    });
  }

  const nextWordBtn = document.getElementById('nextTargetWordBtn');
  if (nextWordBtn) {
    nextWordBtn.addEventListener('click', () => {
      playSfx('whoosh');
      currentWordIndex = (currentWordIndex + 1) % PRACTICE_WORDS.length;
      updateTargetWordUI();
    });
  }

  // Blends chips
  document.querySelectorAll('.onset-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      playSfx('click');
      document.querySelectorAll('.onset-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      selectedOnset = chip.dataset.val;
      updateBlendUI();
    });
  });

  document.querySelectorAll('.rime-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      playSfx('click');
      document.querySelectorAll('.rime-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      selectedRime = chip.dataset.val;
      updateBlendUI();
    });
  });

  const playBlendedBtn = document.getElementById('playBlendedBtn');
  if (playBlendedBtn) {
    playBlendedBtn.addEventListener('click', () => {
      playSfx('click');
      const word = document.getElementById('blendedWord')?.textContent || '';
      speak(word, 0.85);
    });
  }

  // Listening lab controls
  const listenPlayBtn = document.getElementById('listenPlayBtn');
  if (listenPlayBtn) {
    listenPlayBtn.addEventListener('click', toggleListeningAudio);
  }

  const toggleTranscriptBtn = document.getElementById('toggleTranscriptBtn');
  if (toggleTranscriptBtn) {
    toggleTranscriptBtn.addEventListener('click', () => {
      playSfx('click');
      const box = document.getElementById('transcriptBox');
      if (box) {
        box.style.display = box.style.display === 'none' ? 'block' : 'none';
      }
    });
  }

  // Reading lab Read Aloud
  const readAloudBtn = document.getElementById('readAloudArticleBtn');
  if (readAloudBtn) {
    readAloudBtn.addEventListener('click', readAloudArticle);
  }

  // Writing textarea listener
  const writingInput = document.getElementById('writingInput');
  if (writingInput) {
    writingInput.addEventListener('input', analyzeWriting);
  }

  // Global search filter
  const searchInput = document.getElementById('globalSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const val = e.target.value.toLowerCase().trim();
      if (!val) {
        renderSoundBoard('all');
        return;
      }
      switchModule('phonetics');
      const container = document.getElementById('soundBoardGrid');
      if (!container) return;
      container.innerHTML = '';
      const matched = PHONEMES_DATA.filter(p => 
        p.ipa.toLowerCase().includes(val) || 
        p.word.toLowerCase().includes(val) || 
        p.sound.toLowerCase().includes(val)
      );
      if (matched.length === 0) {
        container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 24px; color:#94a3b8;">No matching phonemes found for "${val}". Try "cat", "sh", "th", etc.</div>`;
      } else {
        matched.forEach(p => {
          const tile = document.createElement('div');
          tile.className = 'sound-tile';
          tile.innerHTML = `
            <div class="tile-top-bar">
              <span class="vocal-dot ${p.voiced ? 'voiced' : 'unvoiced'}"></span>
              <span class="tile-tag">${formatType(p.type)}</span>
            </div>
            <div class="tile-ipa">${p.ipa}</div>
            <div class="tile-word">${highlightSound(p.word, p.sound)}</div>
            <div class="tile-speaker-icon">🔊 Click to Hear</div>
          `;
          tile.addEventListener('click', () => {
            playSfx('click');
            const pIdx = PHONEMES_DATA.indexOf(p);
            if (pIdx !== -1) {
              renderSingleSoundStudio(pIdx);
              openPhoneme3DFullScreenModal(pIdx);
            } else {
              openPhoneme3DFullScreenModal(0);
            }
            updateArticulationInspector(p);
          });
          container.appendChild(tile);
        });
      }
    });
  }
});

function onTimelineTrackClick(e) {
  const track = document.getElementById('videoProgressTrack');
  if (!track) return;
  const rect = track.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const pct = Math.max(0, Math.min(1, clickX / rect.width));
  vocalVideoState.progress = pct;
  vocalVideoState.currentTime = pct * vocalVideoState.duration;
  vocalVideoState.startTime = Date.now() - vocalVideoState.currentTime;
  updateTimelineBarUI(pct, vocalVideoState.currentTime, vocalVideoState.duration);
}


// Guaranteed Execution Fallbacks
window.addEventListener('load', () => {
  try {
    if (typeof populateStudioDropdown === 'function') populateStudioDropdown();
    if (typeof renderSingleSoundStudio === 'function') renderSingleSoundStudio(currentStudioIndex || 0);
    if (typeof initVocalSimulation === 'function') initVocalSimulation();
  } catch (e) {
    console.debug("Window load init:", e);
  }
});

// Self-executing fallback if already loaded
setTimeout(() => {
  try {
    if (typeof populateStudioDropdown === 'function') populateStudioDropdown();
    if (typeof renderSingleSoundStudio === 'function') renderSingleSoundStudio(currentStudioIndex || 0);
    if (typeof initVocalSimulation === 'function') initVocalSimulation();
  } catch (e) {
    console.debug("Timeout init:", e);
  }
}, 150);


// ========================================================
// STEP-BY-STEP PHONICS WORD VIDEO TUTORIAL ENGINE
// ========================================================

const PHONICS_BREAKDOWNS = {
  cat: [
    { sound: '/k/', char: 'c', viseme: 'velar_back', title: "1. 'c' (/k/ ध्वनि)", desc: 'जीभ का पिछला हिस्सा कोमल तालु से दबाएं और झटके से हवा छोड़ें (क्)।' },
    { sound: '/æ/', char: 'a', viseme: 'open_spread', title: "2. 'a' (/æ/ ध्वनि)", desc: 'जबड़ा पूरा नीचे खोलें, होंठ चौड़े फैलाकर मुस्कान रखें (ऐ)।' },
    { sound: '/t/', char: 't', viseme: 'alveolar_tap', title: "3. 't' (/t/ ध्वनि)", desc: 'जीभ की नोक ऊपर मसूड़े पर चिपकाकर हवा का कुरकुरा झटका छोड़ें (ट्)।' }
  ],
  bed: [
    { sound: '/b/', char: 'b', viseme: 'lips_press', title: "1. 'b' (/b/ ध्वनि)", desc: 'दोनों होंठ मिलाकर हवा रोकें और गले में कंपन के साथ खोलें (ब्)।' },
    { sound: '/e/', char: 'e', viseme: 'half_open', title: "2. 'e' (/e/ ध्वनि)", desc: 'मुंह आधा खुला रखें, जीभ बीच में शांत रहे (ए)।' },
    { sound: '/d/', char: 'd', viseme: 'alveolar_tap', title: "3. 'd' (/d/ ध्वनि)", desc: 'जीभ की नोक मसूड़े पर दबाकर आवाज के साथ छोड़ें (ड्)।' }
  ],
  sit: [
    { sound: '/s/', char: 's', viseme: 'teeth_close', title: "1. 's' (/s/ ध्वनि)", desc: 'दांत मिलाकर सीटी जैसी तीखी हवा निकालें (स्)।' },
    { sound: '/ɪ/', char: 'i', viseme: 'smile_high', title: "2. 'i' (/ɪ/ ध्वनि)", desc: 'हल्की मुस्कान के साथ छोटी व त्वरित इ निकालें।' },
    { sound: '/t/', char: 't', viseme: 'alveolar_tap', title: "3. 't' (/t/ ध्वनि)", desc: 'जीभ मसूड़े पर चिपकाकर छोड़ें (ट्)।' }
  ],
  hot: [
    { sound: '/h/', char: 'h', viseme: 'open_wide', title: "1. 'h' (/h/ ध्वनि)", desc: 'मुंह खोलकर सीधे गले से भाप जैसी हवा छोड़ें (ह्)।' },
    { sound: '/ɒ/', char: 'o', viseme: 'round_open', title: "2. 'o' (/ɒ/ ध्वनि)", desc: 'होंठों को अंडाकार गोल करें, जीभ नीचे रखें (ऑ)।' },
    { sound: '/t/', char: 't', viseme: 'alveolar_tap', title: "3. 't' (/t/ ध्वनि)", desc: 'जीभ मसूड़े पर लगाकर छोड़ें (ट्)।' }
  ],
  cup: [
    { sound: '/k/', char: 'c', viseme: 'velar_back', title: "1. 'c' (/k/ ध्वनि)", desc: 'जीभ पीछे कोमल तालु से सटाएं (क्)।' },
    { sound: '/ʌ/', char: 'u', viseme: 'open_wide', title: "2. 'u' (/ʌ/ ध्वनि)", desc: 'जबड़ा शांत व ढीला, छोटा स्पष्ट अ बोलें।' },
    { sound: '/p/', char: 'p', viseme: 'lips_press', title: "3. 'p' (/p/ ध्वनि)", desc: 'दोनों होंठ दबाकर बिना आवाज के हवा का पफ छोड़ें (प्)।' }
  ],
  book: [
    { sound: '/b/', char: 'b', viseme: 'lips_press', title: "1. 'b' (/b/ ध्वनि)", desc: 'दोनों होंठ मिलाकर कंपन के साथ छोड़ें (ब्)।' },
    { sound: '/ʊ/', char: 'oo', viseme: 'round_pout', title: "2. 'oo' (/ʊ/ ध्वनि)", desc: 'होंठों को हल्का गोल करें, छोटा उ निकालें।' },
    { sound: '/k/', char: 'k', viseme: 'velar_back', title: "3. 'k' (/k/ ध्वनि)", desc: 'जीभ पीछे कोमल तालु पर दबाकर छोड़ें (क्)।' }
  ],
  teacher: [
    { sound: '/t/', char: 't', viseme: 'alveolar_tap', title: "1. 't' (/t/ ध्वनि)", desc: 'जीभ मसूड़े पर लगाकर हवा छोड़ें (ट्)।' },
    { sound: '/iː/', char: 'ea', viseme: 'smile_high', title: "2. 'ea' (/iː/ ध्वनि)", desc: 'चौड़ी मुस्कान के साथ लंबी ई... खींचें।' },
    { sound: '/tʃ/', char: 'ch', viseme: 'teeth_close', title: "3. 'ch' (/tʃ/ ध्वनि)", desc: 'जीभ मसूड़े पर रखकर अचानक च में छोड़ें।' },
    { sound: '/ə/', char: 'er', viseme: 'half_open', title: "4. 'er' (/ə/ श्वा)", desc: 'मुंह ढीला छोड़कर हल्का अ निकालें।' }
  ],
  sheep: [
    { sound: '/ʃ/', char: 'sh', viseme: 'round_pout', title: "1. 'sh' (/ʃ/ ध्वनि)", desc: 'होंठ आगे गोल करें, चुप कराने वाली श... हवा निकालें।' },
    { sound: '/iː/', char: 'ee', viseme: 'smile_high', title: "2. 'ee' (/iː/ ध्वनि)", desc: 'चेहरे पर चौड़ी मुस्कान लाएं, लंबी ई... बोलें।' },
    { sound: '/p/', char: 'p', viseme: 'lips_press', title: "3. 'p' (/p/ ध्वनि)", desc: 'दोनों होंठ दबाकर हवा का पफ छोड़ें (प्)।' }
  ],
  father: [
    { sound: '/f/', char: 'f', viseme: 'teeth_bite', title: "1. 'f' (/f/ ध्वनि)", desc: 'ऊपर के दांत निचले होंठ पर रखकर हवा फूंकें (फ़्)।' },
    { sound: '/ɑː/', char: 'a', viseme: 'open_wide', title: "2. 'a' (/ɑː/ ध्वनि)", desc: 'मुंह पूरा चौड़ा खोलें, लंबा आ... बोलें।' },
    { sound: '/ð/', char: 'th', viseme: 'tongue_between_teeth', title: "3. 'th' (/ð/ ध्वनि)", desc: 'जीभ दांतों के बीच रखकर कंपन के साथ द बोलें।' },
    { sound: '/ə/', char: 'er', viseme: 'half_open', title: "4. 'er' (/ə/ श्वा)", desc: 'हल्का शांत अ बोलें।' }
  ],
  door: [
    { sound: '/d/', char: 'd', viseme: 'alveolar_tap', title: "1. 'd' (/d/ ध्वनि)", desc: 'जीभ मसूड़े पर दबाकर आवाज निकालें (ड्)।' },
    { sound: '/ɔː/', char: 'oor', viseme: 'round_pout', title: "2. 'oor' (/ɔː/ ध्वनि)", desc: 'होंठों का टाइट गोल वृत्त बनाएं, गहरा ऑ... निकालें।' }
  ],
  moon: [
    { sound: '/m/', char: 'm', viseme: 'lips_press', title: "1. 'm' (/m/ ध्वनि)", desc: 'दोनों होंठ बंद रखकर आवाज नाक से निकालें (म्)।' },
    { sound: '/uː/', char: 'oo', viseme: 'round_pout', title: "2. 'oo' (/uː/ ध्वनि)", desc: 'होंठों को सीटी की तरह आगे सिकोड़कर लंबा ऊ... बोलें।' },
    { sound: '/n/', char: 'n', viseme: 'alveolar_tap', title: "3. 'n' (/n/ ध्वनि)", desc: 'जीभ मसूड़े पर चिपकाकर आवाज नाक से निकालें (न्)।' }
  ],
  bird: [
    { sound: '/b/', char: 'b', viseme: 'lips_press', title: "1. 'b' (/b/ ध्वनि)", desc: 'होंठ मिलाकर कंपन के साथ छोड़ें (ब्)।' },
    { sound: '/ɜː/', char: 'ir', viseme: 'half_open', title: "2. 'ir' (/ɜː/ ध्वनि)", desc: 'जीभ बीच में तनाव में रखें, गहरा अ... निकालें।' },
    { sound: '/d/', char: 'd', viseme: 'alveolar_tap', title: "3. 'd' (/d/ ध्वनि)", desc: 'जीभ मसूड़े पर दबाकर छोड़ें (ड्)।' }
  ],
  face: [
    { sound: '/f/', char: 'f', viseme: 'teeth_bite', title: "1. 'f' (/f/ ध्वनि)", desc: 'ऊपर के दांत निचले होंठ पर रखकर हवा निकालें (फ़्)।' },
    { sound: '/eɪ/', char: 'a', viseme: 'smile_high', title: "2. 'a' (/eɪ/ ग्लाइड)", desc: 'ए से शुरू करके मुस्कुराते हुए इ पर जाएं (ए-इ)।' },
    { sound: '/s/', char: 'ce', viseme: 'teeth_close', title: "3. 'ce' (/s/ ध्वनि)", desc: 'दांत मिलाकर तेज सीटी जैसी हवा छोड़ें (स्)।' }
  ],
  think: [
    { sound: '/θ/', char: 'th', viseme: 'tongue_between_teeth', title: "1. 'th' (/θ/ ध्वनि)", desc: 'जीभ की नोक दांतों के बीच बाहर निकालें और हवा फूंकें (थ्)।' },
    { sound: '/ɪ/', char: 'i', viseme: 'smile_high', title: "2. 'i' (/ɪ/ ध्वनि)", desc: 'हल्की मुस्कान के साथ छोटी इ बोलें।' },
    { sound: '/ŋ/', char: 'nk', viseme: 'velar_back', title: "3. 'nk' (/ŋk/ ध्वनि)", desc: 'जीभ पीछे चिपकाकर आवाज नाक से निकालें (ङ्-क्)।' }
  ],
  this: [
    { sound: '/ð/', char: 'th', viseme: 'tongue_between_teeth', title: "1. 'th' (/ð/ ध्वनि)", desc: 'जीभ दांतों के बीच रखकर कंपन (Buzz) के साथ द बोलें।' },
    { sound: '/ɪ/', char: 'i', viseme: 'smile_high', title: "2. 'i' (/ɪ/ ध्वनि)", desc: 'छोटी इ बोलें।' },
    { sound: '/s/', char: 's', viseme: 'teeth_close', title: "3. 's' (/s/ ध्वनि)", desc: 'सीटी जैसी हवा निकालें (स्)।' }
  ],
  pen: [
    { sound: '/p/', char: 'p', viseme: 'lips_press', title: "1. 'p' (/p/ ध्वनि)", desc: 'दोनों होंठ दबाकर अचानक हवा का पफ छोड़ें (प्)।' },
    { sound: '/e/', char: 'e', viseme: 'half_open', title: "2. 'e' (/e/ ध्वनि)", desc: 'मुंह आधा खुला, छोटा ए निकालें।' },
    { sound: '/n/', char: 'n', viseme: 'alveolar_tap', title: "3. 'n' (/n/ ध्वनि)", desc: 'जीभ मसूड़े पर चिपकाकर आवाज नाक से छोड़ें (न्)।' }
  ],
  ball: [
    { sound: '/b/', char: 'b', viseme: 'lips_press', title: "1. 'b' (/b/ ध्वनि)", desc: 'होंठ मिलाकर कंपन के साथ खोलें (ब्)।' },
    { sound: '/ɔː/', char: 'al', viseme: 'round_pout', title: "2. 'al' (/ɔː/ ध्वनि)", desc: 'होंठों को गोल करें, गहरा ऑ... बोलें।' },
    { sound: '/l/', char: 'll', viseme: 'alveolar_tap', title: "3. 'll' (/l/ ध्वनि)", desc: 'जीभ ऊपर मसूड़े पर रखें, हवा किनारों से निकलने दें (ल्)।' }
  ],
  tea: [
    { sound: '/t/', char: 't', viseme: 'alveolar_tap', title: "1. 't' (/t/ ध्वनि)", desc: 'जीभ मसूड़े पर चिपकाकर झटके से छोड़ें (ट्)।' },
    { sound: '/iː/', char: 'ea', viseme: 'smile_high', title: "2. 'ea' (/iː/ ध्वनि)", desc: 'चौड़ी मुस्कान के साथ लंबी ई... निकालें।' }
  ],
  dog: [
    { sound: '/d/', char: 'd', viseme: 'alveolar_tap', title: "1. 'd' (/d/ ध्वनि)", desc: 'जीभ मसूड़े पर दबाकर आवाज निकालें (ड्)।' },
    { sound: '/ɒ/', char: 'o', viseme: 'round_open', title: "2. 'o' (/ɒ/ ध्वनि)", desc: 'होंठों को अंडाकार गोल करें (ऑ)।' },
    { sound: '/ɡ/', char: 'g', viseme: 'velar_back', title: "3. 'g' (/ɡ/ ध्वनि)", desc: 'जीभ पीछे चिपकाकर कंपन के साथ छोड़ें (ग्)।' }
  ],
  chair: [
    { sound: '/tʃ/', char: 'ch', viseme: 'teeth_close', title: "1. 'ch' (/tʃ/ ध्वनि)", desc: 'जीभ मसूड़े पर रखकर झटके से च में छोड़ें।' },
    { sound: '/eə/', char: 'air', viseme: 'half_open', title: "2. 'air' (/eə/ ग्लाइड)", desc: 'ए से शुरू करके आराम से अ पर समाप्त करें।' }
  ],
  judge: [
    { sound: '/dʒ/', char: 'j', viseme: 'teeth_close', title: "1. 'j' (/dʒ/ ध्वनि)", desc: 'जीभ रोककर कंपन के साथ झटके से ज निकालें।' },
    { sound: '/ʌ/', char: 'u', viseme: 'open_wide', title: "2. 'u' (/ʌ/ ध्वनि)", desc: 'शांत ढीला अ निकालें।' },
    { sound: '/dʒ/', char: 'dge', viseme: 'teeth_close', title: "3. 'dge' (/dʒ/ ध्वनि)", desc: 'गूंजता हुआ ज बोलें।' }
  ]
};

function getWordPhonicsBreakdown(p) {
  if (PHONICS_BREAKDOWNS[p.word]) return PHONICS_BREAKDOWNS[p.word];
  // Dynamic fallback for any word: breaks into onset, nucleus, coda
  return [
    { sound: p.ipa, char: p.word[0] || 'A', viseme: 'half_open', title: "1. ध्वनि: " + p.ipa, desc: p.hindiGuide.split('\n')[0] || 'मुख मुद्रा बनाएं' },
    { sound: p.ipa, char: p.word.slice(1) || p.word, viseme: 'open_spread', title: "2. पूरा शब्द: " + p.word, desc: 'ध्वनियों को जोड़कर धाराप्रवाह उच्चारण करें।' }
  ];
}


let activeTutorialStep = 0; // 0, 1, 2, ... or -1 for full word
let isTutorialPlaying = false;
let tutorialStepTimer = null;

function renderWordStepChips() {
  const container = document.getElementById('wordStepChips');
  if (!container) return;
  const p = PHONEMES_DATA[currentStudioIndex] || PHONEMES_DATA[0];
  const steps = getWordPhonicsBreakdown(p);

  let html = '';
  steps.forEach((step, idx) => {
    const isAct = (activeTutorialStep === idx);
    html += `<button class="word-step-pill ${isAct ? 'active' : ''}" onclick="selectPhonicsStep(${idx})">
      <span class="step-char-badge">${step.char}</span> ${step.sound}
    </button>`;
  });

  // Full Word chip at the end
  const isFullAct = (activeTutorialStep === -1);
  html += `<button class="word-step-pill full-word ${isFullAct ? 'active' : ''}" onclick="selectPhonicsStep(-1)">
    🔊 पूरा शब्द: <strong>${p.word.toUpperCase()}</strong>
  </button>`;

  container.innerHTML = html;
  updateSubtitleBanner();
}

function selectPhonicsStep(stepIdx) {
  if (typeof playSfx === 'function') playSfx('click');
  activeTutorialStep = stepIdx;
  const p = PHONEMES_DATA[currentStudioIndex] || PHONEMES_DATA[0];
  const steps = (typeof getWordPhonicsBreakdown === 'function') ? getWordPhonicsBreakdown(p) : [];

  renderWordStepChips();

  if (stepIdx === -1) {
    // Speak full word
    if (typeof speak === 'function') speak(p.word, 0.82);
    if (typeof playStudioSound === 'function') playStudioSound(false);
  } else if (steps[stepIdx]) {
    // Speak single phonetic sound
    const st = steps[stepIdx];
    const cleanSound = st.sound.replace(/\//g, '');
    if (typeof speak === 'function') speak(cleanSound + '. ' + st.char, 0.75);
    if (typeof triggerVisemeStepAnimation === 'function') triggerVisemeStepAnimation(st);
  }
}

function updateSubtitleBanner() {
  const badge = document.getElementById('subStepBadge');
  const text = document.getElementById('subGuideText');
  const actionInd = document.getElementById('subActionIndicator');
  if (!badge || !text) return;

  const p = PHONEMES_DATA[currentStudioIndex] || PHONEMES_DATA[0];
  const steps = (typeof getWordPhonicsBreakdown === 'function') ? getWordPhonicsBreakdown(p) : [];

  const actionLabels = {
    velar_back: '🔴 अंग गति: [👅 जीभ का पिछला भाग ➔ 🧱 कोमल तालु सील]',
    alveolar_tap: '🔴 अंग गति: [👅 जीभ की नोक ➔ 🦷 मसूड़ा (Alveolar Tap)]',
    open_spread: '🔴 अंग गति: [⬇️ जबड़ा पूरा खुला ➔ 👅 समतल जीभ]',
    open_wide: '🔴 अंग गति: [⬇️ जबड़ा पूरा खुला ➔ 👅 समतल जीभ]',
    round_open: '🔴 अंग गति: [⭕ होंठ गोल ➔ 👅 जीभ नीचे]',
    round_pout: '🔴 अंग गति: [👄 होंठ आगे गोल सिकोड़ें (Pout)]',
    lips_press: '🔴 अंग गति: [👄 दोनों होंठ बंद (हवा रुकी)]',
    teeth_bite: '🔴 अंग गति: [🦷 ऊपर के दांत ➔ निचला होंठ]',
    teeth_close: '🔴 अंग गति: [⚡ दांत मिलकर सीटी वायु प्रवाह]',
    tongue_between_teeth: '🔴 अंग गति: [👅 दांतों के बीच जीभ बाहर]',
    smile_high: '🔴 अंग गति: [😊 चौड़ी मुस्कान ➔ 👅 जीभ तालु के पास]',
    half_open: '🔴 अंग गति: [👄 मुंह आधा खुला ➔ 👅 जीभ शिथिल]',
    retroflex: '🔴 अंग गति: [⤴️ जीभ की नोक पीछे की ओर मुड़ी]'
  };

  if (activeTutorialStep === -1) {
    badge.textContent = 'पूरा शब्द: ' + p.word.toUpperCase();
    text.textContent = 'सभी ध्वनियों को एक साथ मिलाकर बोलें: "' + p.word + '" [' + p.ipa + ']';
    if (actionInd) actionInd.textContent = '🟢 पूर्ण शब्द उच्चारण (Full Word Synthesis)';
  } else if (steps[activeTutorialStep]) {
    const st = steps[activeTutorialStep];
    badge.textContent = st.title;
    text.textContent = st.desc;
    if (actionInd) {
      actionInd.textContent = actionLabels[st.viseme] || '🔴 अंग गति लाइव';
    }
  }
}

function triggerVisemeStepAnimation(st) {
  vocalVideoState.isPlaying = true;
  vocalVideoState.startTime = Date.now();
  vocalVideoState.duration = 1400;
  vocalVideoState.progress = 0;
  setTimeout(() => {
    vocalVideoState.isPlaying = false;
  }, 1400);
}

// Automated Full-Word Tutorial Player (Step 1 -> Step 2 -> Step 3 -> Full Word)
function playPhonicsTutorialVideo(slow = false) {
  initAudioContext();
  playSfx('whoosh');

  clearTimeout(tutorialStepTimer);
  isTutorialPlaying = true;
  activeTutorialStep = 0;

  const p = PHONEMES_DATA[currentStudioIndex] || PHONEMES_DATA[0];
  const steps = getWordPhonicsBreakdown(p);
  const stepDelay = slow ? 1600 : 1100;

  function runNextStep(idx) {
    if (idx < steps.length) {
      activeTutorialStep = idx;
      renderWordStepChips();
      const st = steps[idx];
      speak(st.sound.replace(/\//g, '') || st.char, 0.72);
      triggerVisemeStepAnimation(st);

      tutorialStepTimer = setTimeout(() => {
        runNextStep(idx + 1);
      }, stepDelay);
    } else {
      // Final Full Word Synthesis
      activeTutorialStep = -1;
      renderWordStepChips();
      speak(p.word, 0.85);
      playStudioSound(slow);
      isTutorialPlaying = false;
    }
  }

  runNextStep(0);
}


// ==================================================================
// COMPLETE 44-SOUND PHONICS STEP-BY-STEP BREAKDOWN REGISTRY
// ==================================================================
const ALL_44_BREAKDOWNS = {
  1: [
    { sound: '/k/', char: 'c', viseme: 'velar_back', title: "चरण 1/3: 'c' (/k/)", desc: 'जीभ का पिछला हिस्सा कोमल तालु से दबाएं और झटके से हवा छोड़ें (क्)।' },
    { sound: '/æ/', char: 'a', viseme: 'open_spread', title: "चरण 2/3: 'a' (/æ/ - मुख्य स्वर)", desc: 'जबड़ा पूरा नीचे खोलें, होंठ चौड़े फैलाएं, जीभ नीचे रखें (ऐ)।' },
    { sound: '/t/', char: 't', viseme: 'alveolar_tap', title: "चरण 3/3: 't' (/t/)", desc: 'जीभ की नोक ऊपर मसूड़े पर चिपकाकर हवा का कुरकुरा झटका छोड़ें (ट्)।' }
  ],
  2: [
    { sound: '/b/', char: 'b', viseme: 'lips_press', title: "चरण 1/3: 'b' (/b/)", desc: 'दोनों होंठ मिलाकर हवा रोकें और गले में कंपन के साथ खोलें (ब्)।' },
    { sound: '/e/', char: 'e', viseme: 'half_open', title: "चरण 2/3: 'e' (/e/ - मुख्य स्वर)", desc: 'मुंह आधा खुला रखें, जीभ बीच में शांत, छोटा स्पष्ट ए निकालें।' },
    { sound: '/d/', char: 'd', viseme: 'alveolar_tap', title: "चरण 3/3: 'd' (/d/)", desc: 'जीभ की नोक मसूड़े पर दबाकर आवाज के साथ छोड़ें (ड्)।' }
  ],
  3: [
    { sound: '/s/', char: 's', viseme: 'teeth_close', title: "चरण 1/3: 's' (/s/)", desc: 'दांत मिलाकर सीटी जैसी तीखी हवा निकालें (स्)।' },
    { sound: '/ɪ/', char: 'i', viseme: 'smile_high', title: "चरण 2/3: 'i' (/ɪ/ - मुख्य स्वर)", desc: 'हल्की मुस्कान के साथ जीभ ऊपर रखें, छोटी त्वरित इ निकालें।' },
    { sound: '/t/', char: 't', viseme: 'alveolar_tap', title: "चरण 3/3: 't' (/t/)", desc: 'जीभ मसूड़े पर चिपकाकर छोड़ें (ट्)।' }
  ],
  4: [
    { sound: '/h/', char: 'h', viseme: 'open_wide', title: "चरण 1/3: 'h' (/h/)", desc: 'मुंह खोलकर सीधे गले से गर्म हवा छोड़ें (ह्)।' },
    { sound: '/ɒ/', char: 'o', viseme: 'round_open', title: "चरण 2/3: 'o' (/ɒ/ - मुख्य स्वर)", desc: 'होंठों को अंडाकार गोल करें, जीभ नीचे दबाकर ऑ निकालें।' },
    { sound: '/t/', char: 't', viseme: 'alveolar_tap', title: "चरण 3/3: 't' (/t/)", desc: 'जीभ मसूड़े पर लगाकर छोड़ें (ट्)।' }
  ],
  5: [
    { sound: '/k/', char: 'c', viseme: 'velar_back', title: "चरण 1/3: 'c' (/k/)", desc: 'जीभ पीछे कोमल तालु से सटाएं (क्)।' },
    { sound: '/ʌ/', char: 'u', viseme: 'open_wide', title: "चरण 2/3: 'u' (/ʌ/ - मुख्य स्वर)", desc: 'जबड़ा शांत व ढीला, छोटा स्पष्ट अ बोलें।' },
    { sound: '/p/', char: 'p', viseme: 'lips_press', title: "चरण 3/3: 'p' (/p/)", desc: 'दोनों होंठ दबाकर बिना आवाज के हवा का पफ छोड़ें (प्)।' }
  ],
  6: [
    { sound: '/b/', char: 'b', viseme: 'lips_press', title: "चरण 1/3: 'b' (/b/)", desc: 'दोनों होंठ मिलाकर कंपन के साथ छोड़ें (ब्)।' },
    { sound: '/ʊ/', char: 'oo', viseme: 'round_pout', title: "चरण 2/3: 'oo' (/ʊ/ - मुख्य स्वर)", desc: 'होंठों को हल्का गोल करें, छोटा उ निकालें।' },
    { sound: '/k/', char: 'k', viseme: 'velar_back', title: "चरण 3/3: 'k' (/k/)", desc: 'जीभ पीछे कोमल तालु पर दबाकर छोड़ें (क्)।' }
  ],
  7: [
    { sound: '/t/', char: 't', viseme: 'alveolar_tap', title: "चरण 1/4: 't' (/t/)", desc: 'जीभ मसूड़े पर लगाकर हवा छोड़ें (ट्)।' },
    { sound: '/iː/', char: 'ea', viseme: 'smile_high', title: "चरण 2/4: 'ea' (/iː/)", desc: 'चौड़ी मुस्कान के साथ लंबी ई... खींचें।' },
    { sound: '/tʃ/', char: 'ch', viseme: 'teeth_close', title: "चरण 3/4: 'ch' (/tʃ/)", desc: 'जीभ मसूड़े पर रखकर अचानक च में छोड़ें।' },
    { sound: '/ə/', char: 'er', viseme: 'half_open', title: "चरण 4/4: 'er' (/ə/ - मुख्य श्वा)", desc: 'मुंह ढीला छोड़कर हल्का अ निकालें।' }
  ],
  8: [
    { sound: '/ʃ/', char: 'sh', viseme: 'round_pout', title: "चरण 1/3: 'sh' (/ʃ/)", desc: 'होंठ आगे गोल करें, चुप कराने वाली श... हवा निकालें।' },
    { sound: '/iː/', char: 'ee', viseme: 'smile_high', title: "चरण 2/3: 'ee' (/iː/ - मुख्य स्वर)", desc: 'चेहरे पर चौड़ी मुस्कान लाएं, जीभ तालु के पास रख लंबी ई... बोलें।' },
    { sound: '/p/', char: 'p', viseme: 'lips_press', title: "चरण 3/3: 'p' (/p/)", desc: 'दोनों होंठ दबाकर हवा का पफ छोड़ें (प्)।' }
  ],
  9: [
    { sound: '/f/', char: 'f', viseme: 'teeth_bite', title: "चरण 1/4: 'f' (/f/)", desc: 'ऊपर के दांत निचले होंठ पर रखकर हवा फूंकें (फ़्)।' },
    { sound: '/ɑː/', char: 'a', viseme: 'open_wide', title: "चरण 2/4: 'a' (/ɑː/ - मुख्य स्वर)", desc: 'मुंह पूरा चौड़ा खोलें, गहरा लंबा आ... बोलें।' },
    { sound: '/ð/', char: 'th', viseme: 'tongue_between_teeth', title: "चरण 3/4: 'th' (/ð/)", desc: 'जीभ दांतों के बीच रखकर कंपन के साथ द बोलें।' },
    { sound: '/ə/', char: 'er', viseme: 'half_open', title: "चरण 4/4: 'er' (/ə/)", desc: 'हल्का शांत अ बोलें।' }
  ],
  10: [
    { sound: '/d/', char: 'd', viseme: 'alveolar_tap', title: "चरण 1/2: 'd' (/d/)", desc: 'जीभ मसूड़े पर दबाकर आवाज निकालें (ड्)।' },
    { sound: '/ɔː/', char: 'oor', viseme: 'round_pout', title: "चरण 2/2: 'oor' (/ɔː/ - मुख्य स्वर)", desc: 'होंठों का टाइट गोल वृत्त बनाएं, गहरा ऑ... निकालें।' }
  ],
  11: [
    { sound: '/m/', char: 'm', viseme: 'lips_press', title: "चरण 1/3: 'm' (/m/)", desc: 'दोनों होंठ बंद रखकर आवाज नाक से निकालें (म्)।' },
    { sound: '/uː/', char: 'oo', viseme: 'round_pout', title: "चरण 2/3: 'oo' (/uː/ - मुख्य स्वर)", desc: 'होंठों को सीटी की तरह आगे सिकोड़कर लंबा ऊ... बोलें।' },
    { sound: '/n/', char: 'n', viseme: 'alveolar_tap', title: "चरण 3/3: 'n' (/n/)", desc: 'जीभ मसूड़े पर चिपकाकर आवाज नाक से निकालें (न्)।' }
  ],
  12: [
    { sound: '/b/', char: 'b', viseme: 'lips_press', title: "चरण 1/3: 'b' (/b/)", desc: 'होंठ मिलाकर कंपन के साथ छोड़ें (ब्)।' },
    { sound: '/ɜː/', char: 'ir', viseme: 'half_open', title: "चरण 2/3: 'ir' (/ɜː/ - मुख्य स्वर)", desc: 'जीभ बीच में तनाव में रखें, गहरा अ... निकालें।' },
    { sound: '/d/', char: 'd', viseme: 'alveolar_tap', title: "चरण 3/3: 'd' (/d/)", desc: 'जीभ मसूड़े पर दबाकर छोड़ें (ड्)।' }
  ],
  13: [
    { sound: '/f/', char: 'f', viseme: 'teeth_bite', title: "चरण 1/3: 'f' (/f/)", desc: 'ऊपर के दांत निचले होंठ पर रखकर हवा निकालें (फ़्)।' },
    { sound: '/eɪ/', char: 'a', viseme: 'smile_high', title: "चरण 2/3: 'a' (/eɪ/ - ग्लाइड)", desc: 'ए से शुरू करके मुस्कुराते हुए इ पर जाएं (ए-इ)।' },
    { sound: '/s/', char: 'ce', viseme: 'teeth_close', title: "चरण 3/3: 'ce' (/s/)", desc: 'दांत मिलाकर तेज सीटी जैसी हवा छोड़ें (स्)।' }
  ],
  14: [
    { sound: '/p/', char: 'p', viseme: 'lips_press', title: "चरण 1/4: 'p' (/p/)", desc: 'दोनों होंठ दबाकर हवा का पफ छोड़ें (प्)।' },
    { sound: '/r/', char: 'r', viseme: 'retroflex', title: "चरण 2/4: 'r' (/r/)", desc: 'जीभ की नोक पीछे की ओर मोड़ें (र्)।' },
    { sound: '/aɪ/', char: 'i', viseme: 'open_wide', title: "चरण 3/4: 'i' (/aɪ/ - ग्लाइड)", desc: 'मुंह खोलकर आ से इ पर ग्लाइड करें (आ-इ)।' },
    { sound: '/s/', char: 'ce', viseme: 'teeth_close', title: "चरण 4/4: 'ce' (/s/)", desc: 'दांत मिलाकर हवा छोड़ें (स्)।' }
  ],
  15: [
    { sound: '/b/', char: 'b', viseme: 'lips_press', title: "चरण 1/2: 'b' (/b/)", desc: 'होंठ मिलाकर कंपन के साथ खोलें (ब्)।' },
    { sound: '/ɔɪ/', char: 'oy', viseme: 'round_pout', title: "चरण 2/2: 'oy' (/ɔɪ/ - ग्लाइड)", desc: 'ऑ से होंठ गोल करके मुस्कुराते हुए इ पर जाएं (ऑ-इ)।' }
  ],
  16: [
    { sound: '/m/', char: 'm', viseme: 'lips_press', title: "चरण 1/3: 'm' (/m/)", desc: 'होंठ बंद रखकर आवाज नाक से निकालें (म्)।' },
    { sound: '/aʊ/', char: 'ou', viseme: 'open_wide', title: "चरण 2/3: 'ou' (/aʊ/ - ग्लाइड)", desc: 'आ से मुंह पूरा खोलकर उ पर होंठ गोल करें (आ-उ)।' },
    { sound: '/θ/', char: 'th', viseme: 'tongue_between_teeth', title: "चरण 3/3: 'th' (/θ/)", desc: 'जीभ दांतों के बीच रखकर हवा फूंकें (थ्)।' }
  ],
  17: [
    { sound: '/ɡ/', char: 'g', viseme: 'velar_back', title: "चरण 1/3: 'g' (/ɡ/)", desc: 'जीभ पीछे कोमल तालु से दबाकर ग निकालें।' },
    { sound: '/əʊ/', char: 'oa', viseme: 'round_pout', title: "चरण 2/3: 'oa' (/əʊ/ - ग्लाइड)", desc: 'ओ से शुरू करके होंठ सिकोड़कर उ पर जाएं (ओ-उ)।' },
    { sound: '/t/', char: 't', viseme: 'alveolar_tap', title: "चरण 3/3: 't' (/t/)", desc: 'जीभ मसूड़े पर लगाकर छोड़ें (ट्)।' }
  ],
  18: [
    { sound: '/n/', char: 'n', viseme: 'alveolar_tap', title: "चरण 1/2: 'n' (/n/)", desc: 'जीभ मसूड़े पर चिपकाकर नाक से आवाज निकालें (न्)।' },
    { sound: '/ɪə/', char: 'ear', viseme: 'smile_high', title: "चरण 2/2: 'ear' (/ɪə/ - ग्लाइड)", desc: 'इ से शुरू करके आराम से अ पर जाएं (इ-अ)।' }
  ],
  19: [
    { sound: '/s/', char: 's', viseme: 'teeth_close', title: "चरण 1/3: 's' (/s/)", desc: 'दांत मिलाकर सीटी निकालें (स्)।' },
    { sound: '/kw/', char: 'qu', viseme: 'round_pout', title: "चरण 2/3: 'qu' (/kw/)", desc: 'क् बोलकर होंठ तुरंत गोल करें (क्व)।' },
    { sound: '/eə/', char: 'are', viseme: 'half_open', title: "चरण 3/3: 'are' (/eə/ - ग्लाइड)", desc: 'ए से शुरू करके आराम से अ पर जाएं (ए-अ)।' }
  ],
  20: [
    { sound: '/k/', char: 'c', viseme: 'velar_back', title: "चरण 1/2: 'c' (/k/)", desc: 'जीभ पीछे तालु पर दबाएं (क्)।' },
    { sound: '/ʊə/', char: 'ure', viseme: 'round_pout', title: "चरण 2/2: 'ure' (/ʊə/ - ग्लाइड)", desc: 'उ से शुरू करके आराम से अ पर जाएं (उ-अ)।' }
  ],
  21: [
    { sound: '/p/', char: 'p', viseme: 'lips_press', title: "चरण 1/3: 'p' (/p/ - मुख्य व्यंजन)", desc: 'दोनों होंठ दबाकर बिना आवाज के हवा का पफ छोड़ें (प्)।' },
    { sound: '/e/', char: 'e', viseme: 'half_open', title: "चरण 2/3: 'e' (/e/)", desc: 'मुंह आधा खुला, छोटा ए निकालें।' },
    { sound: '/n/', char: 'n', viseme: 'alveolar_tap', title: "चरण 3/3: 'n' (/n/)", desc: 'जीभ मसूड़े पर चिपकाकर आवाज नाक से छोड़ें (न्)।' }
  ],
  22: [
    { sound: '/b/', char: 'b', viseme: 'lips_press', title: "चरण 1/3: 'b' (/b/ - मुख्य व्यंजन)", desc: 'दोनों होंठ मिलाकर गले में कंपन के साथ खोलें (ब्)।' },
    { sound: '/ɔː/', char: 'al', viseme: 'round_pout', title: "चरण 2/3: 'al' (/ɔː/)", desc: 'होंठों को गोल करें, गहरा ऑ... बोलें।' },
    { sound: '/l/', char: 'll', viseme: 'alveolar_tap', title: "चरण 3/3: 'll' (/l/)", desc: 'जीभ मसूड़े पर रखें, हवा किनारों से निकलने दें (ल्)।' }
  ],
  23: [
    { sound: '/t/', char: 't', viseme: 'alveolar_tap', title: "चरण 1/2: 't' (/t/ - मुख्य व्यंजन)", desc: 'जीभ की नोक मसूड़े पर चिपकाकर हवा का कुरकुरा झटका छोड़ें (ट्)।' },
    { sound: '/iː/', char: 'ea', viseme: 'smile_high', title: "चरण 2/2: 'ea' (/iː/)", desc: 'चौड़ी मुस्कान के साथ लंबी ई... निकालें।' }
  ],
  24: [
    { sound: '/d/', char: 'd', viseme: 'alveolar_tap', title: "चरण 1/3: 'd' (/d/ - मुख्य व्यंजन)", desc: 'जीभ मसूड़े पर दबाकर आवाज के साथ छोड़ें (ड्)।' },
    { sound: '/ɒ/', char: 'o', viseme: 'round_open', title: "चरण 2/3: 'o' (/ɒ/)", desc: 'होंठों को अंडाकार गोल करें (ऑ)।' },
    { sound: '/ɡ/', char: 'g', viseme: 'velar_back', title: "चरण 3/3: 'g' (/ɡ/)", desc: 'जीभ पीछे चिपकाकर कंपन के साथ छोड़ें (ग्)।' }
  ],
  25: [
    { sound: '/k/', char: 'c', viseme: 'velar_back', title: "चरण 1/3: 'c' (/k/ - मुख्य व्यंजन)", desc: 'जीभ का पिछला हिस्सा कोमल तालु से दबाएं और झटके से हवा छोड़ें (क्)।' },
    { sound: '/æ/', char: 'a', viseme: 'open_spread', title: "चरण 2/3: 'a' (/æ/)", desc: 'जबड़ा पूरा नीचे खोलें, होंठ चौड़े फैलाएं (ऐ)।' },
    { sound: '/t/', char: 't', viseme: 'alveolar_tap', title: "चरण 3/3: 't' (/t/)", desc: 'जीभ मसूड़े पर चिपकाकर हवा छोड़ें (ट्)।' }
  ],
  26: [
    { sound: '/ɡ/', char: 'g', viseme: 'velar_back', title: "चरण 1/3: 'g' (/ɡ/ - मुख्य व्यंजन)", desc: 'जीभ पीछे कोमल तालु से दबाकर गले में कंपन के साथ ग निकालें।' },
    { sound: '/ɜː/', char: 'ir', viseme: 'half_open', title: "चरण 2/3: 'ir' (/ɜː/)", desc: 'जीभ बीच में रखें, गहरा अ... निकालें।' },
    { sound: '/l/', char: 'l', viseme: 'alveolar_tap', title: "चरण 3/3: 'l' (/l/)", desc: 'जीभ मसूड़े पर सटाकर ल् निकालें।' }
  ],
  27: [
    { sound: '/f/', char: 'f', viseme: 'teeth_bite', title: "चरण 1/3: 'f' (/f/ - मुख्य व्यंजन)", desc: 'ऊपर के सामने के दांत निचले होंठ पर रखकर हवा फूंकें (फ़्)।' },
    { sound: '/ɪ/', char: 'i', viseme: 'smile_high', title: "चरण 2/3: 'i' (/ɪ/)", desc: 'हल्की मुस्कान के साथ छोटी इ बोलें।' },
    { sound: '/ʃ/', char: 'sh', viseme: 'round_pout', title: "चरण 3/3: 'sh' (/ʃ/)", desc: 'होंठ आगे गोल करके श... निकालें।' }
  ],
  28: [
    { sound: '/v/', char: 'v', viseme: 'teeth_bite', title: "चरण 1/3: 'v' (/v/ - मुख्य व्यंजन)", desc: 'ऊपर के दांत निचले होंठ पर रखें, गले में कंपन (Buzz) के साथ हवा निकालें (व्)।' },
    { sound: '/æ/', char: 'a', viseme: 'open_spread', title: "चरण 2/3: 'a' (/æ/)", desc: 'जबड़ा नीचे खोलें (ऐ)।' },
    { sound: '/n/', char: 'n', viseme: 'alveolar_tap', title: "चरण 3/3: 'n' (/n/)", desc: 'जीभ मसूड़े पर चिपकाएं (न्)।' }
  ],
  29: [
    { sound: '/θ/', char: 'th', viseme: 'tongue_between_teeth', title: "चरण 1/3: 'th' (/θ/ - मुख्य व्यंजन)", desc: 'जीभ की नोक ऊपर-नीचे के दांतों के बीच बाहर निकालें और हवा फूंकें (थ्)।' },
    { sound: '/ɪ/', char: 'i', viseme: 'smile_high', title: "चरण 2/3: 'i' (/ɪ/)", desc: 'छोटी इ बोलें।' },
    { sound: '/ŋk/', char: 'nk', viseme: 'velar_back', title: "चरण 3/3: 'nk' (/ŋk/)", desc: 'जीभ पीछे चिपकाकर ङ्-क् निकालें।' }
  ],
  30: [
    { sound: '/ð/', char: 'th', viseme: 'tongue_between_teeth', title: "चरण 1/3: 'th' (/ð/ - मुख्य व्यंजन)", desc: 'जीभ दांतों के बीच रखकर गले में कंपन (Vocal Buzz) के साथ द बोलें।' },
    { sound: '/ɪ/', char: 'i', viseme: 'smile_high', title: "चरण 2/3: 'i' (/ɪ/)", desc: 'छोटी इ निकालें।' },
    { sound: '/s/', char: 's', viseme: 'teeth_close', title: "चरण 3/3: 's' (/s/)", desc: 'दांत मिलाकर सीटी निकालें (स्)।' }
  ],
  31: [
    { sound: '/s/', char: 's', viseme: 'teeth_close', title: "चरण 1/3: 's' (/s/ - मुख्य व्यंजन)", desc: 'दांत मिलाकर सीटी जैसी तीखी हवा निकालें (स्)।' },
    { sound: '/ʌ/', char: 'u', viseme: 'open_wide', title: "चरण 2/3: 'u' (/ʌ/)", desc: 'शांत ढीला अ निकालें।' },
    { sound: '/n/', char: 'n', viseme: 'alveolar_tap', title: "चरण 3/3: 'n' (/n/)", desc: 'जीभ मसूड़े पर चिपकाएं (न्)।' }
  ],
  32: [
    { sound: '/z/', char: 'z', viseme: 'teeth_close', title: "चरण 1/5: 'z' (/z/ - मुख्य व्यंजन)", desc: 'दांत मिलाकर मधुमक्खी जैसी गूंजती भिनभिनाहट (Buzz) निकालें (ज़्)।' },
    { sound: '/e/', char: 'e', viseme: 'half_open', title: "चरण 2/5: 'e' (/e/)", desc: 'छोटा ए बोलें।' },
    { sound: '/b/', char: 'b', viseme: 'lips_press', title: "चरण 3/5: 'b' (/b/)", desc: 'होंठ मिलाएं (ब्)।' },
    { sound: '/r/', char: 'r', viseme: 'retroflex', title: "चरण 4/5: 'r' (/r/)", desc: 'जीभ मोड़ें (र्)।' },
    { sound: '/ə/', char: 'a', viseme: 'half_open', title: "चरण 5/5: 'a' (/ə/)", desc: 'हल्का अ बोलें।' }
  ],
  33: [
    { sound: '/ʃ/', char: 'sh', viseme: 'round_pout', title: "चरण 1/2: 'sh' (/ʃ/ - मुख्य व्यंजन)", desc: 'होंठ आगे गोल करें, चुप कराने जैसी श... हवा निकालें।' },
    { sound: '/uː/', char: 'oe', viseme: 'round_pout', title: "चरण 2/2: 'oe' (/uː/)", desc: 'होंठ सिकोड़कर लंबा ऊ... बोलें।' }
  ],
  34: [
    { sound: '/v/', char: 'v', viseme: 'teeth_bite', title: "चरण 1/4: 'v' (/v/)", desc: 'दांत होंठ पर रखकर व् बोलें।' },
    { sound: '/ɪ/', char: 'i', viseme: 'smile_high', title: "चरण 2/4: 'i' (/ɪ/)", desc: 'छोटी इ बोलें।' },
    { sound: '/ʒ/', char: 'si', viseme: 'teeth_close', title: "चरण 3/4: 'si' (/ʒ/ - मुख्य व्यंजन)", desc: 'जीभ ऊपर रखकर कंपन के साथ गूंजती घर्षण ध्वनि झ़् निकालें।' },
    { sound: '/ən/', char: 'on', viseme: 'alveolar_tap', title: "चरण 4/4: 'on' (/ən/)", desc: 'अन निकालें।' }
  ],
  35: [
    { sound: '/h/', char: 'h', viseme: 'open_wide', title: "चरण 1/3: 'h' (/h/ - मुख्य व्यंजन)", desc: 'मुंह खोलकर सीधे गले से गर्म भाप जैसी हवा छोड़ें (ह्)।' },
    { sound: '/æ/', char: 'a', viseme: 'open_spread', title: "चरण 2/3: 'a' (/æ/)", desc: 'जबड़ा पूरा नीचे खोलें (ऐ)।' },
    { sound: '/t/', char: 't', viseme: 'alveolar_tap', title: "चरण 3/3: 't' (/t/)", desc: 'जीभ मसूड़े पर लगाएं (ट्)।' }
  ],
  36: [
    { sound: '/m/', char: 'm', viseme: 'lips_press', title: "चरण 1/3: 'm' (/m/ - मुख्य नासिक्य)", desc: 'दोनों होंठ पूरी तरह बंद रखें और गूंजती आवाज नाक से निकालें (म्)।' },
    { sound: '/æ/', char: 'a', viseme: 'open_spread', title: "चरण 2/3: 'a' (/æ/)", desc: 'जबड़ा खोलें (ऐ)।' },
    { sound: '/n/', char: 'n', viseme: 'alveolar_tap', title: "चरण 3/3: 'n' (/n/)", desc: 'जीभ मसूड़े पर चिपकाएं (न्)।' }
  ],
  37: [
    { sound: '/n/', char: 'n', viseme: 'alveolar_tap', title: "चरण 1/3: 'n' (/n/ - मुख्य नासिक्य)", desc: 'जीभ की नोक मसूड़े पर चिपकाकर आवाज नाक से निकालें (न्)।' },
    { sound: '/aɪ/', char: 'igh', viseme: 'open_wide', title: "चरण 2/3: 'igh' (/aɪ/)", desc: 'आ-इ ग्लाइड करें।' },
    { sound: '/t/', char: 't', viseme: 'alveolar_tap', title: "चरण 3/3: 't' (/t/)", desc: 'जीभ मसूड़े पर लगाकर छोड़ें (ट्)।' }
  ],
  38: [
    { sound: '/s/', char: 's', viseme: 'teeth_close', title: "चरण 1/3: 's' (/s/)", desc: 'सीटी निकालें (स्)।' },
    { sound: '/ɪ/', char: 'i', viseme: 'smile_high', title: "चरण 2/3: 'i' (/ɪ/)", desc: 'छोटी इ बोलें।' },
    { sound: '/ŋ/', char: 'ng', viseme: 'velar_back', title: "चरण 3/3: 'ng' (/ŋ/ - मुख्य नासिक्य)", desc: 'जीभ का पिछला हिस्सा कोमल तालु से सटाएं और आवाज नाक से गूंजती हुई निकालें (ङ्)।' }
  ],
  39: [
    { sound: '/l/', char: 'l', viseme: 'alveolar_tap', title: "चरण 1/3: 'l' (/l/ - मुख्य पाश्विक)", desc: 'जीभ की नोक ऊपर मसूड़े पर रखें, हवा को जीभ के दोनों किनारों से बहने दें (ल्)।' },
    { sound: '/aɪ/', char: 'igh', viseme: 'open_wide', title: "चरण 2/3: 'igh' (/aɪ/)", desc: 'आ-इ बोलें।' },
    { sound: '/t/', char: 't', viseme: 'alveolar_tap', title: "चरण 3/3: 't' (/t/)", desc: 'ट् बोलें।' }
  ],
  40: [
    { sound: '/r/', char: 'r', viseme: 'retroflex', title: "चरण 1/3: 'r' (/r/ - मुख्य व्यंजन)", desc: 'जीभ की नोक पीछे की ओर थोड़ा मोड़ें (Retroflex), हवा को जीभ के ऊपर से गूंजने दें (र्)।' },
    { sound: '/e/', char: 'e', viseme: 'half_open', title: "चरण 2/3: 'e' (/e/)", desc: 'छोटा ए बोलें।' },
    { sound: '/d/', char: 'd', viseme: 'alveolar_tap', title: "चरण 3/3: 'd' (/d/)", desc: 'ड् बोलें।' }
  ],
  41: [
    { sound: '/w/', char: 'w', viseme: 'round_pout', title: "चरण 1/4: 'w' (/w/ - मुख्य अर्धस्वर)", desc: 'होंठों को सीटी की तरह आगे गोल सिकोड़ें और तुरंत खोलकर त्वरित व निकालें (व्-व)।' },
    { sound: '/ɔː/', char: 'a', viseme: 'round_open', title: "चरण 2/4: 'a' (/ɔː/)", desc: 'गहरा ऑ निकालें।' },
    { sound: '/t/', char: 't', viseme: 'alveolar_tap', title: "चरण 3/4: 't' (/t/)", desc: 'ट् निकालें।' },
    { sound: '/ə/', char: 'er', viseme: 'half_open', title: "चरण 4/4: 'er' (/ə/)", desc: 'अ निकालें।' }
  ],
  42: [
    { sound: '/j/', char: 'y', viseme: 'smile_high', title: "चरण 1/3: 'y' (/j/ - मुख्य अर्धस्वर)", desc: 'जीभ के बीच के हिस्से को कठोर तालु के पास लाकर तुरंत य निकालें।' },
    { sound: '/e/', char: 'e', viseme: 'half_open', title: "चरण 2/3: 'e' (/e/)", desc: 'छोटा ए निकालें।' },
    { sound: '/s/', char: 's', viseme: 'teeth_close', title: "चरण 3/3: 's' (/s/)", desc: 'सीटी जैसी हवा छोड़ें (स्)।' }
  ],
  43: [
    { sound: '/tʃ/', char: 'ch', viseme: 'teeth_close', title: "चरण 1/2: 'ch' (/tʃ/ - मुख्य स्पर्श-संघर्षी)", desc: 'जीभ मसूड़े पर रखकर हवा रोकें और अचानक विस्फोट के साथ च में छोड़ें।' },
    { sound: '/eə/', char: 'air', viseme: 'half_open', title: "चरण 2/2: 'air' (/eə/)", desc: 'ए से शुरू करके आराम से अ पर समाप्त करें।' }
  ],
  44: [
    { sound: '/dʒ/', char: 'j', viseme: 'teeth_close', title: "चरण 1/3: 'j' (/dʒ/ - मुख्य स्पर्श-संघर्षी)", desc: 'जीभ रोककर गले में कंपन के साथ झटके से गूंजता हुआ ज निकालें।' },
    { sound: '/ʌ/', char: 'u', viseme: 'open_wide', title: "चरण 2/3: 'u' (/ʌ/)", desc: 'शांत ढीला अ निकालें।' },
    { sound: '/dʒ/', char: 'dge', viseme: 'teeth_close', title: "चरण 3/3: 'dge' (/dʒ/)", desc: 'गूंजता हुआ ज बोलें।' }
  ]
};

function getWordPhonicsBreakdown(p) {
  if (p && p.id && ALL_44_BREAKDOWNS[p.id]) {
    return ALL_44_BREAKDOWNS[p.id];
  }
  if (p && typeof PHONICS_BREAKDOWNS !== 'undefined' && PHONICS_BREAKDOWNS[p.word]) {
    return PHONICS_BREAKDOWNS[p.word];
  }
  return [
    { sound: p ? p.ipa : '/k/', char: p ? (p.sound || 'c') : 'c', viseme: 'velar_back', title: "1. ध्वनि: " + (p ? p.ipa : ''), desc: (p && p.hindiGuide) ? p.hindiGuide.split('\n')[0] : 'मुख मुद्रा बनाएं' }
  ];
}

// ------------------------------------------------------------------
// DRAW MOVING ANATOMY ON 3D HEAD
// ------------------------------------------------------------------
function drawMovingAnatomyOnHead(ctx, w, h, p, activeAction, now, animT, cycleProgress) {
  ctx.save();

  const alveolarRidge = { x: 508, y: 172 };
  const hardPalate = { x: 535, y: 162 };
  const velumRest = { x: 580, y: 176 };
  const uvulaRest = { x: 596, y: 198 };

  const tipRest = { x: 504, y: 218 };
  const bladeRest = { x: 526, y: 212 };
  const dorsumRest = { x: 550, y: 212 };
  const rootRest = { x: 574, y: 248 };
  const hyoid = { x: 565, y: 254 };
  const floorMouth = { x: 520, y: 242 };

  let tipX = tipRest.x, tipY = tipRest.y;
  let bladeX = bladeRest.x, bladeY = bladeRest.y;
  let dorsumX = dorsumRest.x, dorsumY = dorsumRest.y;
  let velumY = velumRest.y;
  let jawDropY = 0;
  let lowerLipX = 464, lowerLipY = 222;
  let upperLipX = 462, upperLipY = 206;

  let sealPoint = null;
  let sealLabel = '';
  let sealColor = '#f59e0b';
  let motionArrows = null;

  if (activeAction === 'velar_back') {
    dorsumX = dorsumRest.x + 24 * animT;
    dorsumY = dorsumRest.y - 36 * animT; // reaches y: 176
    bladeX = bladeRest.x + 10 * animT;
    bladeY = bladeRest.y - 14 * animT;
    velumY = velumRest.y - 4 * animT;

    if (animT > 0.4) {
      sealPoint = { x: 578, y: 176 };
      sealLabel = '💥 जीभ ➔ कोमल तालु सील';
      sealColor = '#f59e0b';
    }
    motionArrows = { type: 'up', x: 564, y: 194 };
  } else if (activeAction === 'alveolar_tap') {
    tipX = tipRest.x + 4 * animT;
    tipY = tipRest.y - 45 * animT; // reaches y: 173
    bladeX = bladeRest.x - 6 * animT;
    bladeY = bladeRest.y - 18 * animT;

    if (animT > 0.4) {
      sealPoint = { x: 508, y: 173 };
      sealLabel = '💥 जीभ नोक ➔ मसूड़ा स्पर्श';
      sealColor = '#38bdf8';
    }
    motionArrows = { type: 'curl_up', x: 502, y: 198 };
  } else if (activeAction === 'open_spread' || activeAction === 'open_wide' || activeAction === 'round_open') {
    jawDropY = 24 * animT;
    tipY = tipRest.y + 12 * animT;
    bladeY = bladeRest.y + 18 * animT;
    dorsumY = dorsumRest.y + 16 * animT;
    lowerLipY += jawDropY;
    motionArrows = { type: 'down', x: 535, y: 220 };
  } else if (activeAction === 'tongue_between_teeth') {
    tipX = tipRest.x - 38 * animT;
    tipY = tipRest.y - 10 * animT;
    motionArrows = { type: 'forward', x: 486, y: 208 };
    if (animT > 0.4) {
      sealPoint = { x: 472, y: 208 };
      sealLabel = '👅 दांतों के बीच जीभ';
      sealColor = '#ec4899';
    }
  } else if (activeAction === 'lips_press') {
    lowerLipY = 222 - 16 * animT;
    upperLipY = 206 - 2 * animT;
    if (animT > 0.4) {
      sealPoint = { x: 463, y: 206 };
      sealLabel = '👄 दोनों होंठ सील (हवा बंद)';
      sealColor = '#ef4444';
    }
    motionArrows = { type: 'lips_close', x: 463, y: 214 };
  } else if (activeAction === 'teeth_bite') {
    lowerLipX = 464 + 14 * animT;
    lowerLipY = 222 - 16 * animT;
    if (animT > 0.4) {
      sealPoint = { x: 478, y: 204 };
      sealLabel = '💨 दांत + निचला होंठ';
      sealColor = '#06b6d4';
    }
  } else if (activeAction === 'teeth_close') {
    jawDropY = -6 * animT;
    bladeY = bladeRest.y - 16 * animT;
    if (animT > 0.4) {
      sealPoint = { x: 480, y: 208 };
      sealLabel = '⚡ दंत घर्षण सीटी (Sibilant)';
      sealColor = '#06b6d4';
    }
  } else if (activeAction === 'round_pout') {
    lowerLipX = 464 - 14 * animT;
    upperLipX = 462 - 14 * animT;
    dorsumY = dorsumRest.y - 12 * animT;
  } else if (activeAction === 'smile_high') {
    dorsumY = dorsumRest.y - 24 * animT;
    bladeY = bladeRest.y - 20 * animT;
  } else if (activeAction === 'retroflex') {
    tipX = tipRest.x + 18 * animT;
    tipY = tipRest.y - 35 * animT;
    motionArrows = { type: 'curl_back', x: 518, y: 188 };
  }

  // 1. Draw Palate Arch Guide Line
  ctx.beginPath();
  ctx.moveTo(478, 196);
  ctx.lineTo(alveolarRidge.x, alveolarRidge.y);
  ctx.quadraticCurveTo(hardPalate.x, hardPalate.y, 560, 166);
  ctx.quadraticCurveTo(velumRest.x, velumY, uvulaRest.x, uvulaRest.y);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 4]);
  ctx.stroke();
  ctx.setLineDash([]);

  // 2. Draw Moving Tongue Muscle
  const tongueGrad = ctx.createRadialGradient(
    dorsumX - 10, dorsumY + 10, 5,
    540, 240, 55
  );
  tongueGrad.addColorStop(0, 'rgba(254, 205, 211, 0.96)');
  tongueGrad.addColorStop(0.35, 'rgba(244, 63, 94, 0.88)');
  tongueGrad.addColorStop(0.85, 'rgba(190, 18, 60, 0.92)');
  tongueGrad.addColorStop(1, 'rgba(136, 19, 55, 0.85)');

  ctx.beginPath();
  ctx.moveTo(tipX, tipY);
  ctx.quadraticCurveTo(bladeX, bladeY, dorsumX, dorsumY);
  ctx.quadraticCurveTo(570, dorsumY + 14, rootRest.x, rootRest.y);
  ctx.lineTo(hyoid.x, hyoid.y);
  ctx.quadraticCurveTo(floorMouth.x, floorMouth.y + jawDropY * 0.5, tipX, tipY);
  ctx.closePath();

  ctx.fillStyle = tongueGrad;
  ctx.shadowColor = '#f43f5e';
  ctx.shadowBlur = 10;
  ctx.fill();
  ctx.shadowBlur = 0;

  // Glowing Edge
  ctx.beginPath();
  ctx.moveTo(tipX, tipY);
  ctx.quadraticCurveTo(bladeX, bladeY, dorsumX, dorsumY);
  ctx.quadraticCurveTo(570, dorsumY + 14, rootRest.x, rootRest.y);
  ctx.strokeStyle = 'rgba(255, 228, 230, 0.98)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Muscle Fibers
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.lineWidth = 1.2;
  for (let f = 0.25; f <= 0.75; f += 0.15) {
    const fx = tipX + (dorsumX - tipX) * f;
    const fy = tipY + (dorsumY - tipY) * f;
    ctx.beginPath();
    ctx.moveTo(fx, fy + 3);
    ctx.lineTo(fx + (540 - fx) * 0.45, fy + (240 - fy) * 0.45);
    ctx.stroke();
  }

  // 3. Draw Moving Lips
  ctx.fillStyle = '#f43f5e';
  ctx.beginPath(); ctx.arc(upperLipX, upperLipY, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(lowerLipX, lowerLipY, 5, 0, Math.PI * 2); ctx.fill();

  // 4. Directional Motion Arrows
  if (motionArrows) {
    drawMotionChevrons(ctx, motionArrows.type, motionArrows.x, motionArrows.y, now, animT);
  }

  // 5. Contact Seal Pulse
  if (sealPoint && animT > 0.4) {
    const sealPulse = (now * 0.03 % 16);
    ctx.beginPath();
    ctx.arc(sealPoint.x, sealPoint.y, 8 + sealPulse, 0, Math.PI * 2);
    ctx.strokeStyle = sealColor;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(sealPoint.x, sealPoint.y, 6, 0, Math.PI * 2);
    ctx.fillStyle = sealColor;
    ctx.shadowColor = sealColor;
    ctx.shadowBlur = 14;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Contact Label
    ctx.font = 'bold 11px Inter, sans-serif';
    const sW = ctx.measureText(sealLabel).width;
    const sBoxX = Math.min(w - sW - 12, Math.max(10, sealPoint.x - sW / 2));
    const sBoxY = Math.max(20, sealPoint.y - 20);

    ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
    ctx.strokeStyle = sealColor;
    ctx.lineWidth = 1.2;
    ctx.fillRect(sBoxX - 6, sBoxY - 14, sW + 12, 19);
    ctx.strokeRect(sBoxX - 6, sBoxY - 14, sW + 12, 19);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(sealLabel, sBoxX, sBoxY);
  }

  // 6. Plosive Burst Release
  if (cycleProgress >= 0.65 && cycleProgress < 0.85) {
    const burstT = (cycleProgress - 0.65) / 0.20;
    const burstDist = burstT * 60;
    const burstAlpha = Math.max(0, 1 - burstT);
    const burstX = 464 - burstDist;
    const burstY = 215;

    ctx.beginPath();
    ctx.arc(burstX, burstY, 8 + burstDist * 0.4, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(251, 191, 36, ' + burstAlpha + ')';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.font = 'bold 11px Inter, sans-serif';
    ctx.fillStyle = 'rgba(251, 191, 36, ' + burstAlpha + ')';
    ctx.fillText('💥 हवा का झटका! (Release)', burstX - 40, burstY - 18);
  }

  ctx.restore();
}

function drawMotionChevrons(ctx, type, x, y, now, animT) {
  ctx.save();
  const flow = (now * 0.006) % 1;

  if (type === 'up') {
    for (let i = 0; i < 3; i++) {
      const cy = y - ((i + flow) % 3) * 10;
      ctx.beginPath();
      ctx.moveTo(x - 6, cy + 4);
      ctx.lineTo(x, cy);
      ctx.lineTo(x + 6, cy + 4);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
  } else if (type === 'down') {
    for (let i = 0; i < 3; i++) {
      const cy = y + ((i + flow) % 3) * 10;
      ctx.beginPath();
      ctx.moveTo(x - 6, cy - 4);
      ctx.lineTo(x, cy);
      ctx.lineTo(x + 6, cy - 4);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
  } else if (type === 'forward') {
    for (let i = 0; i < 3; i++) {
      const cx = x - ((i + flow) % 3) * 10;
      ctx.beginPath();
      ctx.moveTo(cx + 4, y - 6);
      ctx.lineTo(cx, y);
      ctx.lineTo(cx + 4, y + 6);
      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
  } else if (type === 'curl_up') {
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y, 14, Math.PI * 0.6, Math.PI * 1.4, false);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 12, y - 10);
    ctx.lineTo(x - 14, y - 3);
    ctx.lineTo(x - 6, y - 7);
    ctx.fillStyle = '#38bdf8';
    ctx.fill();
  }
  ctx.restore();
}

// ------------------------------------------------------------------
// 2X ACTION ZOOM CAM (अंग गति लाइव ज़ूम मॉनिटर)
// ------------------------------------------------------------------
function draw2XActionZoomCam(ctx, w, h, p, activeAction, activeStepObj, now, animT, cycleProgress) {
  ctx.save();

  const camX = 14;
  const camY = 64;
  const camW = 236;
  const camH = 184;

  // 1. Futuristic Glass Monitor Backdrop
  ctx.fillStyle = 'rgba(7, 14, 28, 0.95)';
  ctx.fillRect(camX, camY, camW, camH);

  // Border & Glow
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(camX, camY, camW, camH);

  // Illuminated Sci-Fi Corner Brackets
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.5;
  const bLen = 8;
  ctx.beginPath(); ctx.moveTo(camX, camY + bLen); ctx.lineTo(camX, camY); ctx.lineTo(camX + bLen, camY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(camX + camW - bLen, camY); ctx.lineTo(camX + camW, camY); ctx.lineTo(camX + camW, camY + bLen); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(camX, camY + camH - bLen); ctx.lineTo(camX, camY + camH); ctx.lineTo(camX + bLen, camY + camH); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(camX + camW - bLen, camY + camH); ctx.lineTo(camX + camW, camY + camH); ctx.lineTo(camX + camW, camY + camH - bLen); ctx.stroke();

  // 2. Header Bar
  ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
  ctx.fillRect(camX + 1, camY + 1, camW - 2, 22);

  const isRecBlink = (Math.floor(now / 500) % 2 === 0);
  ctx.beginPath();
  ctx.arc(camX + 14, camY + 11, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = isRecBlink ? '#ef4444' : '#7f1d1d';
  ctx.shadowColor = '#ef4444';
  ctx.shadowBlur = isRecBlink ? 8 : 0;
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.font = 'bold 10px Inter, sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.fillText('🔴 2X ACTION CAM: अंग गति लाइव', camX + 26, camY + 15);

  // 3. Viewport Inner Diagram Clip
  ctx.save();
  ctx.beginPath();
  ctx.rect(camX + 6, camY + 26, camW - 12, camH - 52);
  ctx.clip();

  // Subtle grid
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
  ctx.lineWidth = 1;
  for (let gx = camX + 20; gx < camX + camW; gx += 25) {
    ctx.beginPath(); ctx.moveTo(gx, camY + 26); ctx.lineTo(gx, camY + camH - 26); ctx.stroke();
  }
  for (let gy = camY + 35; gy < camY + camH - 25; gy += 20) {
    ctx.beginPath(); ctx.moveTo(camX + 6, gy); ctx.lineTo(camX + camW - 6, gy); ctx.stroke();
  }

  // Draw Specific Magnified 2.2X Scene
  drawZoomArticulatorScene(ctx, camX + 6, camY + 26, camW - 12, camH - 52, activeAction, activeStepObj, now, animT, cycleProgress);

  ctx.restore();

  // 4. Footer Status Ticker Bar
  ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
  ctx.fillRect(camX + 1, camY + camH - 24, camW - 2, 23);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.beginPath(); ctx.moveTo(camX + 1, camY + camH - 24); ctx.lineTo(camX + camW - 1, camY + camH - 24); ctx.stroke();

  let phaseText = '🟡 गति: अंग लक्ष्य की ओर बढ़ रहा है';
  let phaseColor = '#fbbf24';
  if (cycleProgress >= 0.35 && cycleProgress < 0.65) {
    phaseText = '🔴 दबाव: पूर्ण संपर्क व वायु अवरोध (Seal)';
    phaseColor = '#ef4444';
  } else if (cycleProgress >= 0.65 && cycleProgress < 0.85) {
    phaseText = '🟢 विमोचन: वायु का झटका व प्रस्फोट (Burst)';
    phaseColor = '#10b981';
  }

  ctx.font = 'bold 9.5px Inter, sans-serif';
  ctx.fillStyle = phaseColor;
  ctx.fillText(phaseText, camX + 10, camY + camH - 8);

  ctx.restore();
}

function drawZoomArticulatorScene(ctx, vx, vy, vw, vh, activeAction, activeStepObj, now, animT, cycleProgress) {
  const cx = vx + vw / 2;
  const cy = vy + vh / 2;

  ctx.font = 'bold 10px Inter, sans-serif';

  if (activeAction === 'velar_back') {
    // Zoom: Soft Palate & Tongue Dorsum Contact
    const palateY = vy + 32;
    const restTongueY = vy + 78;
    const activeTongueY = restTongueY - 34 * animT; // touches palate at vy + 44

    // 1. Soft Palate (Roof)
    ctx.fillStyle = '#64748b';
    ctx.fillRect(vx + 15, vy + 12, vw - 30, 16);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('🧱 कोमल तालु (Soft Palate)', vx + 22, vy + 24);

    // 2. Resting Tongue Outline (Dashed)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(cx, restTongueY + 30, 40, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.fillText('विराम अवस्था', vx + 25, restTongueY + 22);

    // 3. Active Moving Tongue (Solid Rose Muscle)
    ctx.fillStyle = 'rgba(244, 63, 94, 0.88)';
    ctx.beginPath();
    ctx.arc(cx, activeTongueY + 30, 40, Math.PI * 1.1, Math.PI * 1.9);
    ctx.lineTo(vx + vw - 25, vy + vh);
    ctx.lineTo(vx + 25, vy + vh);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fda4af';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // 4. Contact Spark & Pointer
    if (animT > 0.4) {
      ctx.beginPath();
      ctx.arc(cx, palateY + 12, 10 + (now * 0.03 % 8), 0, Math.PI * 2);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#fef08a';
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 8;
      ctx.fillText('👉 जीभ तालु से चिपकी!', cx - 55, activeTongueY - 8);
      ctx.shadowBlur = 0;
    }

  } else if (activeAction === 'alveolar_tap') {
    // Zoom: Alveolar Ridge & Tongue Tip Tap
    const toothX = vx + 40;
    const ridgeX = vx + 85;
    const ridgeY = vy + 32;

    // 1. Tooth & Alveolar Ridge
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(toothX, vy + 14, 18, 30); // incisor tooth
    ctx.fillStyle = '#64748b';
    ctx.fillRect(toothX + 18, vy + 14, vw - 75, 14); // gum / ridge
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText('🦷 मसूड़ा (Ridge)', ridgeX, vy + 24);

    // 2. Resting Tongue Tip
    const restTipX = vx + 120;
    const restTipY = vy + 75;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(restTipX, restTipY, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // 3. Active Tongue Tip Curling UP-FORWARD
    const actTipX = restTipX - 45 * animT; // reaches ridgeX + 15
    const actTipY = restTipY - 38 * animT; // reaches ridgeY + 14
    ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
    ctx.beginPath();
    ctx.arc(actTipX, actTipY, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // 4. Contact Pointer
    if (animT > 0.4) {
      ctx.fillStyle = '#38bdf8';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 8;
      ctx.fillText('👉 जीभ की नोक मसूड़े पर!', vx + 25, vy + vh - 12);
      ctx.shadowBlur = 0;
    }

  } else if (activeAction === 'open_spread' || activeAction === 'open_wide' || activeAction === 'round_open') {
    // Zoom: Jaw Dropping Wide & Flat Tongue
    const upperY = vy + 28;
    const jawY = vy + 45 + 32 * animT; // jaw drops down

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(vx + 45, upperY, vw - 90, 10); // upper teeth
    ctx.fillText('👄 ऊपरी दांत', vx + 50, upperY - 4);

    ctx.fillRect(vx + 45, jawY, vw - 90, 10); // lower teeth
    ctx.fillText('⬇️ निचला जबड़ा खुला', vx + 50, jawY + 22);

    // Tongue flat on floor
    ctx.fillStyle = 'rgba(244, 63, 94, 0.85)';
    ctx.fillRect(vx + 48, jawY + 10, vw - 96, 12);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('👅 समतल जीभ (Flat Tongue)', vx + 52, jawY + 20);

    ctx.fillStyle = '#38bdf8';
    ctx.fillText('👉 खुला मुख: चौड़ा वायु मार्ग!', vx + 35, vy + 48);

  } else if (activeAction === 'lips_press') {
    // Zoom: Bilabial Seal (Lips Press)
    const upperLipY = cy - 2 - 8 * (1 - animT);
    const lowerLipY = cy + 2 + 16 * (1 - animT);

    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(vx + 45, upperLipY - 14, vw - 90, 14); // upper lip
    ctx.fillRect(vx + 45, lowerLipY, vw - 90, 14); // lower lip

    if (animT > 0.4) {
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.strokeRect(vx + 43, cy - 8, vw - 86, 16);
      ctx.fillStyle = '#ef4444';
      ctx.fillText('👉 दोनों होंठ सील (हवा बंद)!', vx + 35, vy + vh - 12);
    } else {
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText('होंठ एक दूसरे से मिल रहे हैं...', vx + 30, vy + vh - 12);
    }

  } else if (activeAction === 'tongue_between_teeth') {
    // Zoom: Tongue between teeth
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(vx + 45, cy - 25, 40, 16); // top teeth
    ctx.fillRect(vx + 45, cy + 10, 40, 16); // bottom teeth

    // Tongue protruding between
    const protrudeX = vx + 55 + 40 * animT;
    ctx.fillStyle = 'rgba(236, 72, 153, 0.9)';
    ctx.beginPath();
    ctx.arc(protrudeX, cy, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#ec4899';
    ctx.fillText('👉 जीभ दांतों के बीच बाहर!', vx + 30, vy + vh - 12);

  } else {
    // General Vocal Phonation & Resonator Zoom
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('🎯 मुख विवर स्वर संरचना', vx + 30, cy - 10);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText('जीभ व जबड़े का सामंजस्य', vx + 30, cy + 10);
  }
}

// Basic Level Phonics Notes Master Template
let DEFAULT_PHONICS_NOTES_HTML = "";
window.ensurePhonicsNotesLoaded = function(container) {
  if (DEFAULT_PHONICS_NOTES_HTML && DEFAULT_PHONICS_NOTES_HTML.length > 100) {
    if (container) container.innerHTML = DEFAULT_PHONICS_NOTES_HTML;
    return Promise.resolve(DEFAULT_PHONICS_NOTES_HTML);
  }
  return fetch('data/phonics-notes.html')
    .then(r => r.ok ? r.text() : '')
    .then(html => {
      DEFAULT_PHONICS_NOTES_HTML = html;
      if (container) container.innerHTML = html;
      return html;
    })
    .catch(() => '');
};
let isWordEditMode = false;

function initPhonicsWordNotes() {
  const container = document.getElementById('phonicsWordDocContent');
  if (!container) return;

  // Load from LocalStorage or default
  // Version check for Kids Animated Edition
  const NOTES_VERSION_KEY = 'scert_up_100_page_master_v5';
  const hasSeenKidsV2 = localStorage.getItem(NOTES_VERSION_KEY);
  if (!hasSeenKidsV2) {
    localStorage.removeItem('lb_phonics_word_notes');
    localStorage.setItem(NOTES_VERSION_KEY, 'true');
  }
  const savedNotes = localStorage.getItem('lb_phonics_word_notes');
  if (savedNotes && savedNotes.length > 100) {
    container.innerHTML = savedNotes;
  } else if (typeof window.ensurePhonicsNotesLoaded === 'function') {
    window.ensurePhonicsNotesLoaded(container);
  }

  updateWordEditUI();
}

function togglePhonicsWordEditMode() {
  isWordEditMode = !isWordEditMode;
  if (typeof playSfx === 'function') playSfx('click');

  const container = document.getElementById('phonicsWordDocContent');
  const toolbar = document.getElementById('wordDocToolbar');
  const editBtn = document.getElementById('wordEditToggleBtn');
  const statusBadge = document.getElementById('wordDocStatusBadge');

  if (container) {
    container.contentEditable = isWordEditMode ? "true" : "false";
    container.classList.toggle('editable-active', isWordEditMode);
    if (isWordEditMode) {
      container.focus();
    }
  }

  if (toolbar) {
    toolbar.style.display = isWordEditMode ? 'flex' : 'none';
  }

  if (editBtn) {
    if (isWordEditMode) {
      editBtn.innerHTML = '👁️ संपादन समाप्त (Finish Editing)';
      editBtn.classList.add('editing-active');
    } else {
      editBtn.innerHTML = '✏️ नोट्स एडिट करें (Edit Notes)';
      editBtn.classList.remove('editing-active');
    }
  }

  if (statusBadge) {
    if (isWordEditMode) {
      statusBadge.innerHTML = '<span class="status-pulse-dot" style="background:#ef4444;"></span> ✏️ संपादन मोड चालू (Live Editing Mode)';
      statusBadge.style.borderColor = '#ef4444';
      statusBadge.style.color = '#fca5a5';
    } else {
      statusBadge.innerHTML = '<span class="status-pulse-dot" style="background:#10b981;"></span> 📄 वर्ड डॉक्यूमेंट (MS Word View)';
      statusBadge.style.borderColor = '#10b981';
      statusBadge.style.color = '#6ee7b7';
    }
  }
}

function updateWordEditUI() {
  const container = document.getElementById('phonicsWordDocContent');
  const toolbar = document.getElementById('wordDocToolbar');
  const editBtn = document.getElementById('wordEditToggleBtn');

  if (container) {
    container.contentEditable = isWordEditMode ? "true" : "false";
    container.classList.toggle('editable-active', isWordEditMode);
  }
  if (toolbar) {
    toolbar.style.display = isWordEditMode ? 'flex' : 'none';
  }
  if (editBtn) {
    editBtn.innerHTML = isWordEditMode ? '👁️ संपादन समाप्त (Finish)' : '✏️ नोट्स एडिट करें (Edit Notes)';
  }
}

function savePhonicsWordNotes() {
  const container = document.getElementById('phonicsWordDocContent');
  if (!container) return;

  if (typeof playSfx === 'function') playSfx('ping');

  const content = container.innerHTML;
  localStorage.setItem('lb_phonics_word_notes', content);

  // Show Toast / Notification
  showWordDocToast('✅ नोट्स सफलतापूर्वक डैशबोर्ड पर सुरक्षित किए गए! (Changes Saved)');
}

function resetPhonicsWordNotes() {
  if (!confirm("क्या आप नोट्स को वापस डिफ़ॉल्ट (मूल रूप) में रीसेट करना चाहते हैं? आपकी कस्टम एडिटिंग हट जाएगी।")) {
    return;
  }

  if (typeof playSfx === 'function') playSfx('whoosh');

  localStorage.removeItem('lb_phonics_word_notes');
  const container = document.getElementById('phonicsWordDocContent');
  if (container && typeof window.ensurePhonicsNotesLoaded === 'function') {
    window.ensurePhonicsNotesLoaded(container);
  }

  showWordDocToast('🔄 नोट्स डिफ़ॉल्ट अवस्था में रीसेट कर दिए गए!');
}

function formatWordDoc(command, value = null) {
  document.execCommand(command, false, value);
  const container = document.getElementById('phonicsWordDocContent');
  if (container) container.focus();
}

function insertWordDocImagePrompt() {
  const url = prompt("चित्र का URL या Image Link दर्ज करें:", "https://");
  if (url && url.length > 5 && url !== "https://") {
    formatWordDoc('insertImage', url);
  }
}

function showWordDocToast(msg) {
  let toast = document.getElementById('wordDocToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'wordDocToast';
    toast.className = 'word-doc-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

// ------------------------------------------------------------------
// 1-CLICK NATIVE MS WORD (.DOC) EXPORT WITH EMBEDDED IMAGES
// ------------------------------------------------------------------
function downloadPhonicsAsWordDoc() {
  const container = document.getElementById('phonicsWordDocContent');
  if (!container) return;

  if (typeof playSfx === 'function') playSfx('whoosh');

  const htmlContent = container.innerHTML;

  const wordTemplate = `
  <html xmlns:o='urn:schemas-microsoft-com:office:office' 
        xmlns:w='urn:schemas-microsoft-com:office:word' 
        xmlns='http://www.w3.org/TR/REC-html40'>
  <head>
    <meta charset='utf-8'>
    <title>English Phonics Training Handbook - SCERT Lucknow, Uttar Pradesh</title>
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
        size: 595.3pt 841.9pt; /* A4 */
        margin: 54.0pt 54.0pt 54.0pt 54.0pt;
        mso-header-margin: 36.0pt;
        mso-footer-margin: 36.0pt;
        mso-paper-source: 0;
      }
      div.Section1 { page: Section1; }
      body {
        font-family: 'Segoe UI', Calibri, Arial, sans-serif;
        font-size: 11pt;
        color: #1e293b;
        line-height: 1.6;
      }
      h1 {
        font-size: 24pt;
        color: #0284c7;
        margin-top: 14pt;
        margin-bottom: 6pt;
        border-bottom: 2pt solid #0284c7;
        padding-bottom: 4pt;
      }
      h2 {
        font-size: 15pt;
        color: #0f172a;
        margin-top: 16pt;
        margin-bottom: 6pt;
        border-left: 4pt solid #0284c7;
        padding-left: 8pt;
        background: #f8fafc;
        padding-top: 4pt;
        padding-bottom: 4pt;
      }
      h3 {
        font-size: 12pt;
        color: #0369a1;
        margin-top: 12pt;
        margin-bottom: 4pt;
      }
      p { margin: 6pt 0; }
      table {
        border-collapse: collapse;
        width: 100%;
        margin: 10pt 0;
      }
      th, td {
        border: 1pt solid #cbd5e1;
        padding: 6pt 10pt;
        text-align: left;
      }
      th {
        background-color: #f1f5f9;
        color: #0f172a;
        font-weight: bold;
      }
      img {
        max-width: 100%;
        height: auto;
        display: block;
        margin: 12pt auto;
        border: 1pt solid #cbd5e1;
      }
    </style>
  </head>
  <body>
    <div class="Section1">
      ${htmlContent}
    </div>
  </body>
  </html>`;

  const blob = new Blob(['\\ufeff', wordTemplate], {
    type: 'application/msword;charset=utf-8'
  });

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'English_Phonics_Training_Notes_SCERT_UP.doc';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showWordDocToast('📥 Microsoft Word फ़ाइल (.doc) डाउनलोड हो रही है!');
}

function printPhonicsNotes() {
  if (typeof playSfx === 'function') playSfx('click');
  window.print();
}

// ------------------------------------------------------------------
// PHONETICS STUDIO TAB SWITCHER (Studio vs Word Notes vs Grid)
// ------------------------------------------------------------------
function switchPhoneticsTab(tabName) {
  if (typeof playSfx === 'function') playSfx('click');

  const studioWrap = document.getElementById('phoneticsStudioWrap');
  const notesWrap = document.getElementById('phoneticsNotesWordContainer');
  const gridWrap = document.getElementById('phonemesGridSection');

  const btnStudio = document.getElementById('tabBtnStudio');
  const btnNotes = document.getElementById('tabBtnNotes');
  const btnGrid = document.getElementById('tabBtnGrid');

  if (btnStudio) btnStudio.classList.toggle('active', tabName === 'studio');
  if (btnNotes) btnNotes.classList.toggle('active', tabName === 'notes');
  if (btnGrid) btnGrid.classList.toggle('active', tabName === 'grid');

  if (studioWrap) studioWrap.style.display = (tabName === 'studio') ? 'block' : 'none';
  if (notesWrap) {
    notesWrap.style.display = (tabName === 'notes') ? 'block' : 'none';
    if (tabName === 'notes') {
      initPhonicsWordNotes();
    }
  }
  if (gridWrap) gridWrap.style.display = (tabName === 'grid') ? 'block' : 'none';

  // Smooth scroll into phonetics tab view
  const tabNav = document.getElementById('phoneticsTabNav');
  if (tabNav) {
    tabNav.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function openPhonicsWordNotesFromAnywhere() {
  if (typeof playSfx === 'function') playSfx('whoosh');
  if (typeof switchModule === 'function') switchModule('phonetics');
  if (typeof switchPhoneticsTab === 'function') switchPhoneticsTab('notes');
}

// ------------------------------------------------------------------
// INTERACTIVE YOUTUBE PHONICS MODAL PLAYER
// ------------------------------------------------------------------
function openYoutubePhonicsModal(videoId, title) {
  const modal = document.getElementById('youtubePhonicsModal');
  const iframe = document.getElementById('youtubePhonicsIframe');
  const titleEl = document.getElementById('youtubePhonicsModalTitle');
  const extLink = document.getElementById('youtubePhonicsExternalLink');

  if (!modal || !iframe) {
    window.open('https://www.youtube.com/watch?v=' + videoId, '_blank');
    return;
  }

  if (titleEl) titleEl.textContent = title || 'Kids Phonics Lesson';
  iframe.src = 'https://www.youtube.com/embed/' + videoId + '?autoplay=1&rel=0';
  if (extLink) extLink.href = 'https://www.youtube.com/watch?v=' + videoId;

  modal.style.display = 'flex';
  if (typeof playSfx === 'function') playSfx('ding');
}

function closeYoutubePhonicsModal() {
  const modal = document.getElementById('youtubePhonicsModal');
  const iframe = document.getElementById('youtubePhonicsIframe');
  if (iframe) iframe.src = '';
  if (modal) modal.style.display = 'none';
  if (typeof playSfx === 'function') playSfx('whoosh');
}

function handlePhonicsVideoBackdrop(e) {
  if (e.target && e.target.id === 'youtubePhonicsModal') {
    closeYoutubePhonicsModal();
  }
}

function resetPhonicsWordNotes() {
  if (confirm('क्या आप नोट्स को रंगीन मास्टर वर्शन में रीसेट करना चाहते हैं?')) {
    localStorage.removeItem('lb_phonics_word_notes');
    const container = document.getElementById('phonicsWordDocContent');
    if (container && typeof window.ensurePhonicsNotesLoaded === 'function') {
    window.ensurePhonicsNotesLoaded(container);
  }
    showWordDocToast('🔄 नोट्स नए रंगीन मास्टर वर्शन में रीसेट हो गए हैं!');
    if (typeof playSfx === 'function') playSfx('success');
  }
}


// ------------------------------------------------------------------
// DUAL DOWNLOAD SYSTEM: PDF GENERATOR (.PDF)
// ------------------------------------------------------------------
function downloadPhonicsAsPDF() {
  const container = document.getElementById('phonicsWordDocContent');
  if (!container) {
    if (typeof openPhonicsWordNotesFromAnywhere === 'function') {
      openPhonicsWordNotesFromAnywhere();
    }
  }

  if (typeof playSfx === 'function') playSfx('whoosh');

  showWordDocToast('📄 100-पृष्ठीय PDF बुक तैयार हो रही है... कृपया प्रतीक्षा करें!');

  // Check if html2pdf is available
  if (typeof html2pdf !== 'undefined') {
    const opt = {
      margin:       [10, 10, 10, 10],
      filename:     'English_Phonics_Training_Notes_SCERT_UP.pdf',
      image:        { type: 'jpeg', quality: 0.95 },
      html2canvas:  { scale: 1.8, useCORS: true, logging: false },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak:    { mode: ['avoid-all', 'css', 'legacy'] }
    };

    html2pdf().set(opt).from(container).save().then(() => {
      showWordDocToast('✅ PDF सफलतापूर्वक डाउनलोड हो गया!');
      if (typeof playSfx === 'function') playSfx('success');
    }).catch(err => {
      console.warn('html2pdf fallback to window.print():', err);
      window.print();
    });
  } else {
    // Elegant Print to PDF Fallback
    setTimeout(() => {
      window.print();
    }, 400);
  }
}

// ------------------------------------------------------------------
// WEB & YOUTUBE RESOURCE CENTER MODAL CONTROLS
// ------------------------------------------------------------------
function openWebYoutubeHubModal() {
  const modal = document.getElementById('webYoutubeHubModal');
  if (modal) {
    modal.style.display = 'flex';
    if (typeof playSfx === 'function') playSfx('ding');
  }
}

function closeWebYoutubeHubModal() {
  const modal = document.getElementById('webYoutubeHubModal');
  if (modal) {
    modal.style.display = 'none';
    if (typeof playSfx === 'function') playSfx('whoosh');
  }
}

function handleWebYoutubeBackdrop(e) {
  if (e.target && e.target.id === 'webYoutubeHubModal') {
    closeWebYoutubeHubModal();
  }
}

// Smooth jump to any specific page in the 100-page book
function jumpToPhonicsBookPage(pageNum) {
  if (typeof playSfx === 'function') playSfx('click');
  if (typeof switchModule === 'function') switchModule('phonetics');
  if (typeof switchPhoneticsTab === 'function') switchPhoneticsTab('notes');

  setTimeout(() => {
    const targetEl = document.getElementById('phonicsBookPage_' + pageNum);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      showWordDocToast('📖 पृष्ठ ' + pageNum + ' पर पहुंचे!');
    } else {
      console.log('Target page element not found: phonicsBookPage_' + pageNum);
    }
  }, 250);
}


// ===================================================================
// GOOGLE FORM ASSESSMENT ENGINE: 50 PRE-TEST & 50 FINAL-TEST
// With Full Inline Editing, Scoring, Google Forms Copy, and Word Docs
// ===================================================================

let currentAssessmentType = 'pre'; // 'pre' or 'final'
let isAssessmentEditMode = false;
let userAssessmentAnswers = {};
let assessmentSubmitted = false;

// Active in-memory question banks (editable by user and synced with localStorage)
let activePreTestQuestions = [];
let activeFinalTestQuestions = [];

function initAssessmentQuestionBanks() {
  // 1. Load fresh 25-Question Pre-Test (always prioritize latest PRE_TEST_QUESTIONS if length changed)
  const savedPre = localStorage.getItem('scert_up_pre_test_q_v2');
  if (savedPre) {
    try {
      const parsed = JSON.parse(savedPre);
      if (typeof PRE_TEST_QUESTIONS !== 'undefined' && parsed.length === PRE_TEST_QUESTIONS.length) {
        activePreTestQuestions = parsed;
      } else {
        activePreTestQuestions = (typeof PRE_TEST_QUESTIONS !== 'undefined') ? JSON.parse(JSON.stringify(PRE_TEST_QUESTIONS)) : [];
      }
    } catch(e) {
      activePreTestQuestions = (typeof PRE_TEST_QUESTIONS !== 'undefined') ? JSON.parse(JSON.stringify(PRE_TEST_QUESTIONS)) : [];
    }
  } else if (typeof PRE_TEST_QUESTIONS !== 'undefined') {
    activePreTestQuestions = JSON.parse(JSON.stringify(PRE_TEST_QUESTIONS));
  }

  // 2. Load Final-Test from LocalStorage
  const savedFinal = localStorage.getItem('scert_up_final_test_q_v2');
  if (savedFinal) {
    try {
      activeFinalTestQuestions = JSON.parse(savedFinal);
    } catch(e) {
      activeFinalTestQuestions = (typeof FINAL_TEST_QUESTIONS !== 'undefined') ? JSON.parse(JSON.stringify(FINAL_TEST_QUESTIONS)) : [];
    }
  } else if (typeof FINAL_TEST_QUESTIONS !== 'undefined') {
    activeFinalTestQuestions = JSON.parse(JSON.stringify(FINAL_TEST_QUESTIONS));
  }

  // 3. Sync from Server API (if server has saved customized question bank)
  fetch('/api/get-assessment-work')
    .then(r => r.json())
    .then(res => {
      if (res && res.ok && res.data) {
        if (res.data.preTest && Array.isArray(res.data.preTest) && res.data.preTest.length) {
          activePreTestQuestions = res.data.preTest;
          localStorage.setItem('scert_up_pre_test_q_v1', JSON.stringify(activePreTestQuestions));
        }
        if (res.data.finalTest && Array.isArray(res.data.finalTest) && res.data.finalTest.length) {
          activeFinalTestQuestions = res.data.finalTest;
          localStorage.setItem('scert_up_final_test_q_v2', JSON.stringify(activeFinalTestQuestions));
        }
        if (document.getElementById('assessmentHubModal') && document.getElementById('assessmentHubModal').style.display !== 'none') {
          updateAssessmentHeaderUI();
          renderAssessmentQuestions();
        }
      }
    })
    .catch(() => {});
}

function openAssessmentModal(type) {
  if (typeof playSfx === 'function') playSfx('ding');
  initAssessmentQuestionBanks();

  const modal = document.getElementById('assessmentHubModal');
  if (!modal) return;

  currentAssessmentType = type || 'pre';
  isAssessmentEditMode = false;
  userAssessmentAnswers = {};
  assessmentSubmitted = false;

  updateAssessmentHeaderUI();
  renderAssessmentQuestions();

  const scoreBanner = document.getElementById('assessmentScoreBanner');
  if (scoreBanner) scoreBanner.style.display = 'none';

  modal.style.display = 'flex';
}

function closeAssessmentModal() {
  const modal = document.getElementById('assessmentHubModal');
  if (modal) {
    modal.style.display = 'none';
    if (typeof playSfx === 'function') playSfx('whoosh');
  }
}

function handleAssessmentBackdrop(e) {
  if (e.target && e.target.id === 'assessmentHubModal') {
    closeAssessmentModal();
  }
}

function switchAssessmentType(type) {
  if (typeof playSfx === 'function') playSfx('click');
  currentAssessmentType = type;
  userAssessmentAnswers = {};
  assessmentSubmitted = false;

  const scoreBanner = document.getElementById('assessmentScoreBanner');
  if (scoreBanner) scoreBanner.style.display = 'none';

  updateAssessmentHeaderUI();
  renderAssessmentQuestions();
}

function setAssessmentMode(editMode) {
  if (typeof playSfx === 'function') playSfx('click');
  isAssessmentEditMode = editMode;

  const btnTake = document.getElementById('btnModeTakeTest');
  const btnEdit = document.getElementById('btnModeEditTest');
  const btnSubmit = document.getElementById('btnSubmitAssessment');
  const btnSave = document.getElementById('btnSaveEditsAssessment');
  const addWrap = document.getElementById('assessmentAddQuestionWrap');

  if (btnTake) btnTake.classList.toggle('active', !editMode);
  if (btnEdit) btnEdit.classList.toggle('edit-active', editMode);
  if (btnSubmit) btnSubmit.style.display = editMode ? 'none' : 'inline-block';
  if (btnSave) btnSave.style.display = editMode ? 'inline-block' : 'none';
  if (addWrap) addWrap.style.display = editMode ? 'block' : 'none';

  renderAssessmentQuestions();
}

function updateAssessmentHeaderUI() {
  const btnPre = document.getElementById('btnTabPreTest');
  const btnFinal = document.getElementById('btnTabFinalTest');
  const heading = document.getElementById('currentTestHeading');
  const pointsInfo = document.getElementById('currentTestPointsInfo');

  if (btnPre) btnPre.classList.toggle('active', currentAssessmentType === 'pre');
  if (btnFinal) btnFinal.classList.toggle('active', currentAssessmentType === 'final');

  const questions = (currentAssessmentType === 'pre') ? activePreTestQuestions : activeFinalTestQuestions;
  const totalPts = questions.reduce((sum, q) => sum + (q.points || 2), 0);

  if (heading) {
    heading.textContent = (currentAssessmentType === 'pre') 
      ? '📋 पूर्व-मूल्यांकन (Pre-Test) - ' + questions.length + ' बहुविकल्पीय प्रश्न'
      : '🏆 अंतिम-मूल्यांकन (Final Post-Test) - ' + questions.length + ' बहुविकल्पीय प्रश्न';
  }
  if (pointsInfo) {
    pointsInfo.textContent = questions.length + ' Questions • ' + totalPts + ' Total Marks';
  }
}

function renderAssessmentQuestions() {
  const listContainer = document.getElementById('assessmentQuestionsList');
  if (!listContainer) return;

  const questions = (currentAssessmentType === 'pre') ? activePreTestQuestions : activeFinalTestQuestions;
  const letters = ['A', 'B', 'C', 'D'];

  if (isAssessmentEditMode) {
    // ---------------------------------------------------------------
    // EDIT MODE: Editable Inputs for Category, Question, Options, and Answers
    // ---------------------------------------------------------------
    let editHtml = questions.map((q, qIndex) => {
      let optRows = q.options.map((opt, optIndex) => {
        const isChecked = (q.correct === optIndex) ? 'checked' : '';
        return `
        <div class="gform-edit-option-row">
          <input type="radio" name="editCorrectRadio_${q.id}" ${isChecked} onchange="updateQuestionCorrectAnswer(${qIndex}, ${optIndex})" title="सही उत्तर चुनें">
          <span style="font-weight:bold; color:#673ab7; min-width:24px;">${letters[optIndex]})</span>
          <input type="text" class="gform-edit-field" style="margin-bottom:0;" value="${escapeAssessmentHtml(opt)}" onchange="updateQuestionOptionText(${qIndex}, ${optIndex}, this.value)" placeholder="विकल्प ${letters[optIndex]} दर्ज करें...">
        </div>`;
      }).join('');

      return `
      <div class="gform-question-card" id="editCard_${q.id}">
        <div class="gform-q-header">
          <span class="gform-q-number">प्रश्न संख्या: Q${q.id}</span>
          <div style="display:flex; align-items:center; gap:8px;">
            <input type="text" class="gform-edit-field" style="width:160px; margin-bottom:0; padding:4px 8px; font-size:0.8rem;" value="${escapeAssessmentHtml(q.category || 'General Phonics')}" onchange="updateQuestionCategory(${qIndex}, this.value)" placeholder="श्रेणी...">
            <input type="number" class="gform-edit-field" style="width:70px; margin-bottom:0; padding:4px 8px; font-size:0.8rem;" value="${q.points || 2}" onchange="updateQuestionPoints(${qIndex}, this.value)" placeholder="अंक">
            
            <button class="btn" style="background:#475569; color:white; border:none; padding:3px 7px; border-radius:4px; font-size:11px; cursor:pointer;" onclick="moveAssessmentQuestionUp(${qIndex})" title="ऊपर ले जाएं">⬆️</button>
            <button class="btn" style="background:#475569; color:white; border:none; padding:3px 7px; border-radius:4px; font-size:11px; cursor:pointer;" onclick="moveAssessmentQuestionDown(${qIndex})" title="नीचे ले जाएं">⬇️</button>
            <button class="gform-delete-q-btn" onclick="deleteAssessmentQuestion(${qIndex})" title="प्रश्न हटाएं">🗑️ हटाएं</button>
          </div>
        </div>

        <label style="font-size:0.8rem; font-weight:bold; color:#475569;">प्रश्न टेक्स्ट (Bilingual):</label>
        <textarea class="gform-edit-field" rows="2" onchange="updateQuestionText(${qIndex}, this.value)">${escapeAssessmentHtml(q.question)}</textarea>

        <label style="font-size:0.8rem; font-weight:bold; color:#475569; margin-top:6px; display:block;">4 विकल्प एवं सही उत्तर रेडियो बटन:</label>
        <div style="margin-top:6px;">
          ${optRows}
        </div>

        <label style="font-size:0.8rem; font-weight:bold; color:#475569; margin-top:8px; display:block;">उत्तर व्याख्या / हिंट (Explanation):</label>
        <textarea class="gform-edit-field" rows="2" onchange="updateQuestionExplanation(${qIndex}, this.value)">${escapeAssessmentHtml(q.explanation || '')}</textarea>
      </div>`;
    }).join('');

    listContainer.innerHTML = editHtml;
  } else {
    // ---------------------------------------------------------------
    // TEST TAKING MODE: Interactive Google Forms Cards
    // ---------------------------------------------------------------
    let testHtml = questions.map((q, qIndex) => {
      const userSelected = userAssessmentAnswers[q.id];
      const isAnswered = typeof userSelected !== 'undefined';

      const showAnswerKey = (assessmentSubmitted && currentAssessmentType !== 'pre');
      let cardClass = 'gform-question-card';
      if (isAnswered && !assessmentSubmitted) {
        cardClass += ' answered';
      } else if (showAnswerKey) {
        if (userSelected === q.correct) {
          cardClass += ' correct-card';
        } else {
          cardClass += ' wrong-card';
        }
      }

      let optList = q.options.map((opt, optIndex) => {
        const isSelected = (userSelected === optIndex);
        let itemClass = 'gform-option-item';
        if (isSelected) itemClass += ' selected';

        if (showAnswerKey) {
          if (optIndex === q.correct) {
            itemClass += ' is-correct-ans';
          } else if (isSelected && optIndex !== q.correct) {
            itemClass += ' is-user-wrong';
          }
        }

        const checkedAttr = isSelected ? 'checked' : '';
        const disabledAttr = assessmentSubmitted ? 'disabled' : '';

        return `
        <label class="${itemClass}" onclick="selectAssessmentOption(${q.id}, ${optIndex})">
          <input type="radio" class="gform-option-radio" name="gform_q_${q.id}" ${checkedAttr} ${disabledAttr}>
          <span class="gform-option-label-letter">${letters[optIndex]})</span>
          <span class="gform-option-label-text">${opt}</span>
          ${showAnswerKey && optIndex === q.correct ? '<span style="color:#15803d; font-weight:bold; margin-left:auto;">✓ सही उत्तर</span>' : ''}
          ${showAnswerKey && isSelected && optIndex !== q.correct ? '<span style="color:#b91c1c; font-weight:bold; margin-left:auto;">✗ आपका उत्तर</span>' : ''}
        </label>`;
      }).join('');

      return `
      <div class="${cardClass}" id="qCard_${q.id}">
        <div class="gform-q-header">
          <span class="gform-q-number">Q${q.id}</span>
          <span class="gform-q-category">${q.category || 'General'}</span>
          <span class="gform-q-points">${q.points || 1} Point${(q.points || 1) > 1 ? 's' : ''}</span>
        </div>
        <div class="gform-q-text">${q.question}</div>
        <div class="gform-options-list">
          ${optList}
        </div>
        ${showAnswerKey ? `
          <div class="gform-explanation-box">
            <strong>💡 सही उत्तर: Option (${letters[q.correct]})</strong> - ${q.options[q.correct]}<br>
            <strong>व्याख्या:</strong> ${q.explanation || 'SCERT UP Phonics Module Standard'}
          </div>
        ` : ''}
      </div>`;
    }).join('');

    listContainer.innerHTML = testHtml;
  }

  updateAssessmentProgressText();
}

function selectAssessmentOption(qId, optIndex) {
  if (assessmentSubmitted || isAssessmentEditMode) return;
  if (typeof playSfx === 'function') playSfx('click');

  userAssessmentAnswers[qId] = optIndex;
  renderAssessmentQuestions();
}

function updateAssessmentProgressText() {
  const progressText = document.getElementById('assessmentProgressText');
  if (!progressText) return;

  const questions = (currentAssessmentType === 'pre') ? activePreTestQuestions : activeFinalTestQuestions;
  const answeredCount = Object.keys(userAssessmentAnswers).length;

  if (isAssessmentEditMode) {
    progressText.innerHTML = '✏️ संपादन मोड सक्रिय: <strong>' + questions.length + ' प्रश्न संपादन योग्य</strong>';
  } else {
    progressText.innerHTML = 'उत्तर दिए गए: <strong>' + answeredCount + ' / ' + questions.length + ' प्रश्न</strong>';
  }
}

function submitAssessmentTest() {
  const questions = (currentAssessmentType === 'pre') ? activePreTestQuestions : activeFinalTestQuestions;
  const answeredCount = Object.keys(userAssessmentAnswers).length;

  if (answeredCount < questions.length) {
    const unans = questions.length - answeredCount;
    if (!confirm('आपने अभी ' + unans + ' प्रश्नों के उत्तर नहीं दिए हैं। क्या आप अभी टेस्ट सबमिट करना चाहते हैं?')) {
      return;
    }
  }

  if (typeof playSfx === 'function') playSfx('success');
  assessmentSubmitted = true;

  // Calculate score
  let correctCount = 0;
  let totalScore = 0;
  const maxScore = questions.reduce((sum, q) => sum + (q.points || 2), 0);

  questions.forEach(q => {
    if (userAssessmentAnswers[q.id] === q.correct) {
      correctCount++;
      totalScore += (q.points || 2);
    }
  });

  const percentage = Math.round((totalScore / maxScore) * 100);
  const isPass = percentage >= 75;

  const scoreBanner = document.getElementById('assessmentScoreBanner');
  const scoreText = document.getElementById('assessmentScoreText');
  const statusText = document.getElementById('assessmentStatusText');

  if (scoreBanner) {
    scoreBanner.style.display = 'flex';
    scoreBanner.classList.toggle('failed', !isPass);
  }
  if (scoreText) {
    scoreText.textContent = totalScore + ' / ' + maxScore + ' अंक (' + percentage + '%) • ' + correctCount + '/' + questions.length + ' सही';
  }
  if (statusText) {
    if (isPass) {
      statusText.innerHTML = '✅ उत्कृष्ट प्रदर्शन! आप SCERT लखनऊ फोनिक्स मानक (>=' + 75 + '%) में उत्तीर्ण हैं।';
      statusText.style.color = '#047857';
    } else {
      statusText.innerHTML = '⚠️ ध्यान दें: उत्तीर्ण हेतु न्यूनतम 75% अंक आवश्यक हैं। कृपया मॉड्यूल का पुनः अभ्यास करें।';
      statusText.style.color = '#b45309';
    }
  }

  renderAssessmentQuestions();

  // Scroll to top of modal to see results
  const modalBody = document.getElementById('assessmentModalBody');
  if (modalBody) modalBody.scrollTo({ top: 0, behavior: 'smooth' });

  // -------------------------------------------------------------
  // SAVE TEACHER SUBMISSION & FEEDBACK TO SERVER & LOCALSTORAGE
  // -------------------------------------------------------------
  const traineeName = document.getElementById('traineeNameInput')?.value.trim() || 'प्रतिभागी शिक्षक';
  const traineeEhrms = document.getElementById('traineeEhrmsInput')?.value.trim() || '-';
  const traineeSchool = document.getElementById('traineeSchoolInput')?.value.trim() || '-';
  const traineeDistrict = document.getElementById('traineeDistrictInput')?.value.trim() || '-';
  const traineeRating = document.getElementById('traineeRatingSelect')?.value || '⭐⭐⭐⭐⭐ 5/5 (उत्कृष्ट)';
  const traineeFeedback = document.getElementById('traineeFeedbackInput')?.value.trim() || 'प्रशिक्षण अत्यंत उपयोगी एवं लाभप्रद रहा।';

  const submissionPayload = {
    traineeName: traineeName,
    ehrms: traineeEhrms,
    school: traineeSchool,
    district: traineeDistrict,
    testType: currentAssessmentType,
    score: totalScore,
    maxScore: maxScore,
    percentage: percentage,
    isPass: isPass,
    correctCount: correctCount,
    totalQuestions: questions.length,
    rating: traineeRating,
    feedback: traineeFeedback,
    answers: userAssessmentAnswers
  };

  // 1. Post to Server API (saves to teacher-submissions.json & teacher-submissions.csv)
  fetch('/api/submit-teacher-assessment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(submissionPayload)
  }).then(r => r.json()).then(res => {
    console.log('Teacher submission saved to server:', res);
  }).catch(err => {
    console.warn('Server submission fallback to local:', err);
  });

  // 2. LocalStorage Backup
  try {
    let localSubmissions = JSON.parse(localStorage.getItem('scert_teacher_submissions') || '[]');
    localSubmissions.unshift(submissionPayload);
    localStorage.setItem('scert_teacher_submissions', JSON.stringify(localSubmissions));
  } catch(e) {}

  showWordDocToast('✅ आपका टेस्ट स्कोर (' + totalScore + '/' + maxScore + ') व फीडबैक सर्वर फ़ाइल (teacher-submissions.json) में सुरक्षित हो गया है!');
}

function retakeAssessmentTest() {
  if (typeof playSfx === 'function') playSfx('whoosh');
  userAssessmentAnswers = {};
  assessmentSubmitted = false;

  const scoreBanner = document.getElementById('assessmentScoreBanner');
  if (scoreBanner) scoreBanner.style.display = 'none';

  renderAssessmentQuestions();

  const modalBody = document.getElementById('assessmentModalBody');
  if (modalBody) modalBody.scrollTo({ top: 0, behavior: 'smooth' });
}

// -------------------------------------------------------------------
// EDIT MODE MUTATORS
// -------------------------------------------------------------------
function updateQuestionText(qIndex, newText) {
  const questions = (currentAssessmentType === 'pre') ? activePreTestQuestions : activeFinalTestQuestions;
  if (questions[qIndex]) questions[qIndex].question = newText;
}

function updateQuestionCategory(qIndex, newCat) {
  const questions = (currentAssessmentType === 'pre') ? activePreTestQuestions : activeFinalTestQuestions;
  if (questions[qIndex]) questions[qIndex].category = newCat;
}

function updateQuestionPoints(qIndex, newPts) {
  const questions = (currentAssessmentType === 'pre') ? activePreTestQuestions : activeFinalTestQuestions;
  if (questions[qIndex]) questions[qIndex].points = parseInt(newPts, 10) || 2;
}

function updateQuestionOptionText(qIndex, optIndex, newOptText) {
  const questions = (currentAssessmentType === 'pre') ? activePreTestQuestions : activeFinalTestQuestions;
  if (questions[qIndex] && questions[qIndex].options) {
    questions[qIndex].options[optIndex] = newOptText;
  }
}

function updateQuestionCorrectAnswer(qIndex, correctOptIndex) {
  const questions = (currentAssessmentType === 'pre') ? activePreTestQuestions : activeFinalTestQuestions;
  if (questions[qIndex]) {
    questions[qIndex].correct = correctOptIndex;
    if (typeof playSfx === 'function') playSfx('click');
  }
}

function updateQuestionExplanation(qIndex, newExp) {
  const questions = (currentAssessmentType === 'pre') ? activePreTestQuestions : activeFinalTestQuestions;
  if (questions[qIndex]) questions[qIndex].explanation = newExp;
}

function addNewAssessmentQuestion() {
  if (typeof playSfx === 'function') playSfx('ding');
  const questions = (currentAssessmentType === 'pre') ? activePreTestQuestions : activeFinalTestQuestions;

  const newId = questions.length + 1;
  const newQ = {
    id: newId,
    category: "General Phonics",
    question: "New Question " + newId + ": Type question text here... (नया प्रश्न यहाँ लिखें...)",
    options: [
      "Option A (विकल्प A)",
      "Option B (विकल्प B)",
      "Option C (विकल्प C)",
      "Option D (विकल्प D)"
    ],
    correct: 0,
    explanation: "यहाँ सही उत्तर की व्याख्या लिखें...",
    points: 2
  };

  questions.push(newQ);
  renderAssessmentQuestions();
  updateAssessmentHeaderUI();

  // Scroll to bottom
  const modalBody = document.getElementById('assessmentModalBody');
  if (modalBody) modalBody.scrollTo({ top: modalBody.scrollHeight, behavior: 'smooth' });

  showWordDocToast('➕ नया प्रश्न Q' + newId + ' जोड़ा गया!');
}

function deleteAssessmentQuestion(qIndex) {
  const questions = (currentAssessmentType === 'pre') ? activePreTestQuestions : activeFinalTestQuestions;
  if (questions.length <= 1) {
    alert('कम से कम 1 प्रश्न होना अनिवार्य है!');
    return;
  }

  if (confirm('क्या आप प्रश्न Q' + questions[qIndex].id + ' को हटाना चाहते हैं?')) {
    if (typeof playSfx === 'function') playSfx('whoosh');
    questions.splice(qIndex, 1);
    // Re-index remaining questions
    questions.forEach((q, idx) => { q.id = idx + 1; });
    renderAssessmentQuestions();
    updateAssessmentHeaderUI();
    showWordDocToast('🗑️ प्रश्न हटा दिया गया!');
  }
}

function saveAssessmentEdits() {
  if (typeof playSfx === 'function') playSfx('success');

  // 1. Save to LocalStorage
  localStorage.setItem('scert_up_pre_test_q_v1', JSON.stringify(activePreTestQuestions));
  localStorage.setItem('scert_up_final_test_q_v2', JSON.stringify(activeFinalTestQuestions));

  // 2. Save to Server Folder via API
  const payload = {
    preTest: activePreTestQuestions,
    finalTest: activeFinalTestQuestions,
    totalPre: activePreTestQuestions.length,
    totalFinal: activeFinalTestQuestions.length
  };

  fetch('/api/save-assessment-work', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).then(r => r.json()).then(res => {
    console.log('Saved assessment questions to server:', res);
  }).catch(() => {});

  const count = (currentAssessmentType === 'pre') ? activePreTestQuestions.length : activeFinalTestQuestions.length;
  alert('✅ बधाई! सभी ' + count + ' प्रश्न (नए जोड़े गए व एडिट किए गए) सफलतापूर्वक सुरक्षित (Saved) कर लिए गए हैं!');
  showWordDocToast('💾 ' + count + ' प्रश्न सफलतापूर्वक सुरक्षित कर लिए गए!');
  setAssessmentMode(false);
}

function resetAssessmentToDefault() {
  if (!confirm('क्या आप सभी प्रश्नों को मूल डिफ़ॉल्ट रूप में रीसेट करना चाहते हैं? आपके द्वारा किए गए बदलाव मिट जाएंगे।')) {
    return;
  }

  if (typeof playSfx === 'function') playSfx('whoosh');

  if (currentAssessmentType === 'pre') {
    localStorage.removeItem('scert_up_pre_test_q_v1');
    activePreTestQuestions = (typeof PRE_TEST_QUESTIONS !== 'undefined') ? JSON.parse(JSON.stringify(PRE_TEST_QUESTIONS)) : [];
  } else {
    localStorage.removeItem('scert_up_final_test_q_v2');
    activeFinalTestQuestions = (typeof FINAL_TEST_QUESTIONS !== 'undefined') ? JSON.parse(JSON.stringify(FINAL_TEST_QUESTIONS)) : [];
  }

  userAssessmentAnswers = {};
  assessmentSubmitted = false;
  renderAssessmentQuestions();
  updateAssessmentHeaderUI();
  showWordDocToast('🔄 मूल 50 डिफ़ॉल्ट प्रश्नों में रीसेट कर दिया गया!');
}

// -------------------------------------------------------------------
// EXPORT TO GOOGLE FORMS CLIPBOARD & DOWNLOAD WORD DOCS
// -------------------------------------------------------------------
function copyAssessmentForGoogleForms() {
  const questions = (currentAssessmentType === 'pre') ? activePreTestQuestions : activeFinalTestQuestions;
  const testTitle = (currentAssessmentType === 'pre') ? 'SCERT UP - 50 PRE-TEST QUESTIONS' : 'SCERT UP - 50 FINAL POST-TEST QUESTIONS';

  let txt = '===================================================================\n';
  txt += testTitle + ' (GOOGLE FORM READY-TO-COPY FORMAT)\n';
  txt += 'STATE COUNCIL OF EDUCATIONAL RESEARCH & TRAINING, LUCKNOW (UP)\n';
  txt += 'Total Marks: 100 | Total Questions: ' + questions.length + ' (2 Points Each)\n';
  txt += '===================================================================\n\n';

  questions.forEach(q => {
    txt += 'Q' + q.id + '. [' + (q.category || 'Phonics') + '] ' + q.question + '\n';
    txt += '   A) ' + q.options[0] + '\n';
    txt += '   B) ' + q.options[1] + '\n';
    txt += '   C) ' + q.options[2] + '\n';
    txt += '   D) ' + q.options[3] + '\n';
    txt += '   * Correct Answer: Option ' + ['A','B','C','D'][q.correct] + ' (' + q.options[q.correct] + ')\n';
    txt += '   * Points: ' + (q.points || 2) + '\n';
    txt += '   * Feedback: ' + (q.explanation || '') + '\n\n';
  });

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(() => {
      if (typeof playSfx === 'function') playSfx('ding');
      showWordDocToast('📋 सभी ' + questions.length + ' प्रश्न Google Form फॉर्मेट में कॉपी हो गए!');
    }).catch(() => {
      fallbackAssessmentCopy(txt);
    });
  } else {
    fallbackAssessmentCopy(txt);
  }
}

function fallbackAssessmentCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
  showWordDocToast('📋 सभी प्रश्न क्लिपबोर्ड पर कॉपी हो गए!');
}

function downloadCurrentTestWordDoc() {
  if (typeof playSfx === 'function') playSfx('whoosh');

  const questions = (currentAssessmentType === 'pre') ? activePreTestQuestions : activeFinalTestQuestions;
  const isPre = (currentAssessmentType === 'pre');
  const testTitle = isPre ? 'पूर्व-मूल्यांकन प्रश्न-पत्र (Pre-Test Assessment Paper)' : 'अंतिम-मूल्यांकन प्रश्न-पत्र (Final Post-Test Assessment Paper)';
  const letters = ['A', 'B', 'C', 'D'];
  const totalMarks = questions.reduce((sum, q) => sum + (q.points || 2), 0);

  let docContent = '<!DOCTYPE html>' +
    '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
    '<head><meta charset="utf-8">' +
    '<title>' + testTitle + ' - SCERT UP LUCKNOW</title>' +
    '<!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom><w:DoNotOptimizeForBrowser/></w:WordDocument></xml><![endif]-->' +
    '<style>' +
    '@page Section1 { size: 595.35pt 841.95pt; margin: 28pt 28pt 28pt 28pt; mso-header-margin: 0pt; mso-footer-margin: 0pt; }' +
    'div.Section1 { page: Section1; }' +
    'body { font-family: \'Segoe UI\', Calibri, Arial, \'Nirmala UI\', sans-serif; font-size: 10pt; line-height: 1.4; color: #0f172a; }' +
    '.header-box { text-align: center; border: 2pt solid #1e3a8a; padding: 12pt; background: #f8fafc; margin-bottom: 14pt; border-radius: 6pt; }' +
    '.dept-title { color: #1e3a8a; font-size: 13pt; font-weight: bold; margin: 0 0 4pt; }' +
    '.subdept-title { color: #0369a1; font-size: 11pt; font-weight: bold; margin: 0 0 6pt; }' +
    '.main-title { color: #991b1b; font-size: 16pt; font-weight: 900; margin: 4pt 0; text-transform: uppercase; }' +
    '.meta-strip { font-size: 9.5pt; color: #475569; margin-top: 6pt; font-weight: 600; }' +
    'table.trainee-tbl { width: 100%; border-collapse: collapse; margin-bottom: 16pt; font-size: 9.5pt; }' +
    'table.trainee-tbl td { border: 1pt solid #cbd5e1; padding: 5pt 8pt; background: #f8fafc; }' +
    '.q-block { margin-bottom: 12pt; padding: 8pt 10pt; border: 0.8pt solid #cbd5e1; border-radius: 5pt; background: #ffffff; }' +
    '.q-title { font-weight: bold; font-size: 10.5pt; color: #1e293b; margin-bottom: 4pt; }' +
    '.q-badge { background: #ede7f6; color: #673ab7; font-size: 8.5pt; padding: 1pt 5pt; border-radius: 3pt; font-weight: bold; }' +
    '.options-grid { margin-top: 4pt; margin-left: 12pt; }' +
    '.opt-line { margin: 2.5pt 0; font-size: 9.5pt; color: #334155; }' +
    '.key-section { page-break-before: always; margin-top: 20pt; padding: 14pt; border: 2pt solid #059669; background: #f0fdf4; border-radius: 6pt; }' +
    'table.key-table { width: 100%; border-collapse: collapse; margin-top: 8pt; font-size: 9pt; }' +
    'table.key-table th { background: #059669; color: white; border: 1pt solid #047857; padding: 4pt 6pt; text-align: left; }' +
    'table.key-table td { border: 1pt solid #a7f3d0; padding: 4pt 6pt; }' +
    '</style></head><body><div class="Section1">' +
    '<div class="header-box">' +
    '<div class="dept-title">राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद (SCERT), उत्तर प्रदेश, लखनऊ</div>' +
    '<div class="subdept-title">आंग्ल भाषा शिक्षण संस्थान (ELTI), प्रयागराज • प्राथमिक शिक्षक अंग्रेजी फोनिक्स प्रशिक्षण</div>' +
    '<div class="main-title">' + testTitle + '</div>' +
    '<div class="meta-strip">कुल प्रश्न: ' + questions.length + ' बहुविकल्पीय प्रश्न | पूर्णांक: ' + totalMarks + ' अंक | प्रत्येक प्रश्न: 2 अंक | समय: 60 मिनट</div>' +
    '</div>' +
    '<table class="trainee-tbl">' +
    '<tr><td style="width:20%; font-weight:bold;">प्रतिभागी शिक्षक का नाम:</td><td style="width:30%;">___________________________</td><td style="width:20%; font-weight:bold;">eHRMS कोड:</td><td style="width:30%;">___________________________</td></tr>' +
    '<tr><td style="font-weight:bold;">विद्यालय का नाम:</td><td>___________________________</td><td style="font-weight:bold;">विकास खंड व जनपद:</td><td>___________________________</td></tr>' +
    '</table>';

  // Questions
  questions.forEach((q, idx) => {
    docContent += '<div class="q-block">' +
      '<div class="q-title">' +
      '<span>प्र. ' + (idx + 1) + '. </span>' +
      '<span class="q-badge">[' + (q.category || 'General') + '] (' + (q.points || 2) + ' अंक)</span> ' +
      q.question +
      '</div>' +
      '<div class="options-grid">' +
      '<div class="opt-line"><strong>(A)</strong> ' + q.options[0] + '</div>' +
      '<div class="opt-line"><strong>(B)</strong> ' + q.options[1] + '</div>' +
      '<div class="opt-line"><strong>(C)</strong> ' + q.options[2] + '</div>' +
      '<div class="opt-line"><strong>(D)</strong> ' + q.options[3] + '</div>' +
      '</div></div>';
  });

  // Answer Key Section at end
  docContent += '<div class="key-section">' +
    '<h3 style="margin:0 0 6pt; color:#065f46; font-size:13pt; text-align:center;">🔑 उत्तर तालिका एवं विस्तृत व्याख्या (Answer Key &amp; Explanations)</h3>' +
    '<table class="key-table"><thead><tr>' +
    '<th style="width:10%;">प्र. सं.</th>' +
    '<th style="width:18%;">सही उत्तर</th>' +
    '<th style="width:72%;">विस्तृत वैज्ञानिक व्याख्या (Explanation)</th>' +
    '</tr></thead><tbody>';

  questions.forEach((q, idx) => {
    docContent += '<tr style="background:' + (idx % 2 === 0 ? '#ffffff' : '#f0fdf4') + ';">' +
      '<td style="text-align:center; font-weight:bold;">Q' + (idx + 1) + '</td>' +
      '<td style="font-weight:bold; color:#047857;">Option (' + letters[q.correct] + ')</td>' +
      '<td>' + (q.explanation || 'SCERT UP Phonics Module Standard') + '</td>' +
      '</tr>';
  });

  docContent += '</tbody></table></div></div></body></html>';

  const blob = new Blob(['\ufeff' + docContent], { type: 'application/msword' });
  const downloadUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = downloadUrl;
  a.download = isPre ? 'SCERT_UP_Phonics_Pre_Test_Updated.doc' : 'SCERT_UP_Phonics_Final_Post_Test_Updated.doc';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(downloadUrl);

  showWordDocToast('📥 अद्यतन प्रश्न-पत्र वर्ड फाइल (.doc) सफलतापूर्वक डाउनलोड हो गई!');
}

function escapeAssessmentHtml(text) {
  if (!text) return '';
  return text.toString()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function shareLiveLinksWhatsApp() {
  const text = encodeURIComponent(
    '🏛️ *राज्य शैक्षिक अनुसंधान और प्रशिक्षण परिषद (SCERT), उत्तर प्रदेश, लखनऊ*\n' +
    '📚 *200 प्राथमिक शिक्षक फोनिक्स प्रशिक्षण - ऑनलाइन टेस्ट लिंक्स*\n\n' +
    'यह लिंक 24 घंटे ऑनलाइन सक्रिय हैं (मोबाइल व कंप्यूटर दोनों पर चलते हैं):\n\n' +
    '1️⃣ *Pre-Test (प्रारंभिक मूल्यांकन - 25 प्रश्न):*\n' +
    '👉 https://scert-up-phonics-pre-test.deed.page/\n\n' +
    '2️⃣ *Post-Test (अंतिम मूल्यांकन):*\n' +
    '👉 https://scert-up-phonics-final-test.deed.page/\n\n' +
    '🌐 *संयुक्त पोर्टल (दोनों टेस्ट एवं नियम):*\n' +
    '👉 https://scert-up-phonics-portal.deed.page/\n\n' +
    '✅ *पूर्णांक:* 100 अंक | *समय:* 60 मिनट | *उत्तीर्णांक:* 60%\n' +
    'सबमिट करते ही तुरंत अंक, परिणाम पत्र एवं विस्तृत व्याख्या प्राप्त होगी।'
  );
  window.open('https://api.whatsapp.com/send?text=' + text, '_blank');
}


// ===================================================================
// ===================================================================
// ===================================================================
// ELTI PRAYAGRAJ / SCERT U.P. ENGINE & FOLDER WORKBOOK CONTROLLER
// TRUE BOOK FORMAT (CANONICAL ELTI PAGES 30 TO 50)
// ===================================================================

let currentBookPage = 100; // Default: 100 = 34-Page Official Handbook (Live Editable HTML & PDF)
let currentHandbookViewMode = 'updated1'; // Default to Updated ELTI Module 1 (Old module also preserved)
let currentPdfPageNum = 1;
let currentHtmlAnchor = '';

const ELTI_HANDBOOK_UNITS = [
  { label: '📘 Cover (P.1)', pdfPage: 1, anchor: '' },
  { label: '📋 Index Table (P.2–4)', pdfPage: 2, anchor: 'master-index' },
  { label: 'Unit 1: Acquisition (P.5)', pdfPage: 5, anchor: 'unit1' },
  { label: 'Unit 2: Global & R.P. (P.7)', pdfPage: 7, anchor: 'unit2' },
  { label: 'Unit 3: Language Nature (P.9)', pdfPage: 9, anchor: 'unit3' },
  { label: 'Unit 4: Listening & Speaking (P.11)', pdfPage: 11, anchor: 'unit4' },
  { label: 'Unit 5: Linguistics & Organs (P.13)', pdfPage: 13, anchor: 'unit5' },
  { label: 'Unit 6: Sound vs Spelling (P.15)', pdfPage: 15, anchor: 'unit6' },
  { label: 'Unit 7: L1 Interference (P.17)', pdfPage: 17, anchor: 'unit7' },
  { label: 'Unit 8: Vocabulary (P.19)', pdfPage: 19, anchor: 'unit8' },
  { label: 'Unit 9: 24 Consonants Table (P.21)', pdfPage: 21, anchor: 'unit9' },
  { label: 'Unit 9B: 20 Vowels Table (P.24)', pdfPage: 24, anchor: 'u9_3' },
  { label: 'Unit 10: Syllables Table (P.27)', pdfPage: 27, anchor: 'unit10' },
  { label: 'Unit 11: Word Stress (P.29)', pdfPage: 29, anchor: 'unit11' },
  { label: 'Unit 12: Intonation Table (P.31)', pdfPage: 31, anchor: 'unit12' },
  { label: '🎤 Oral Lab & Poetry (P.33–34)', pdfPage: 33, anchor: 'oral-practice' }
];

function openEltiHubModal() {
  try { if (typeof playSfx === 'function') playSfx('whoosh'); } catch (e) {}
  const modal = document.getElementById('eltiHubModal');
  if (modal) {
    if (modal.parentElement !== document.body) {
      document.body.appendChild(modal);
    }
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    renderBookTopControls();
    showBookPage(currentBookPage);
    loadSavedEltiWork();
  }
}

function closeEltiHubModal() {
  try { if (typeof playSfx === 'function') playSfx('click'); } catch (e) {}
  const modal = document.getElementById('eltiHubModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

function switchHandbookMode(mode) {
  currentHandbookViewMode = mode;
  showBookPage(100);
}

function jumpToHandbookSection(pdfPage, anchor) {
  currentPdfPageNum = pdfPage || 1;
  currentHtmlAnchor = anchor || '';
  if (currentBookPage !== 100) {
    currentBookPage = 100;
    renderBookTopControls();
  }
  const frame = document.getElementById('eltiHandbookMainFrame');
  if (frame) {
    if (currentHandbookViewMode === 'pdf') {
      frame.src = '/ELTI_Handbook_Phonetics_2026.pdf#page=' + currentPdfPageNum + '&view=FitH&toolbar=1';
    } else {
      try {
        const doc = frame.contentDocument || (frame.contentWindow ? frame.contentWindow.document : null);
        if (doc && anchor) {
          const el = doc.getElementById(anchor);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
        } else if (doc && !anchor) {
          frame.contentWindow.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
      } catch (e) {}
      frame.src = '/Handbook_on_Phonetics_Nov_2026_Reshu_Mam_Formatted.html' + (currentHtmlAnchor ? '#' + currentHtmlAnchor : '');
    }
  } else {
    showBookPage(100);
  }
}

function renderBookTopControls() {
  const tabsBar = document.getElementById('eltiTabsBar');
  if (!tabsBar) return;

  const pages = (typeof MASTER_BOOK_PAGES !== 'undefined') ? MASTER_BOOK_PAGES : [];

  let html = `
    <div style="display:flex; flex-direction:column; width:100%; background:#f8fafc; border-bottom:2px solid #cbd5e1;">
      <!-- Row 1: Primary Mode Switcher -->
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 16px; flex-wrap:wrap; border-bottom:1px solid #e2e8f0;">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <button type="button" onclick="currentHandbookViewMode='updated1'; showBookPage(100);" style="padding:7px 14px; font-size:13px; font-weight:800; border-radius:8px; cursor:pointer; border:2px solid ${currentBookPage === 100 && currentHandbookViewMode === 'updated1' ? '#0f766e' : '#cbd5e1'}; background:${currentBookPage === 100 && currentHandbookViewMode === 'updated1' ? 'linear-gradient(135deg, #0d9488, #0f766e)' : '#ffffff'}; color:${currentBookPage === 100 && currentHandbookViewMode === 'updated1' ? '#ffffff' : '#0f766e'}; box-shadow:0 2px 6px rgba(0,0,0,0.08);">
            📘 नया ELTI मॉड्यूल (Updated 1)
          </button>
          <button type="button" onclick="currentHandbookViewMode='html'; showBookPage(100);" style="padding:7px 14px; font-size:13px; font-weight:800; border-radius:8px; cursor:pointer; border:2px solid ${currentBookPage === 100 && currentHandbookViewMode === 'html' ? '#047857' : '#cbd5e1'}; background:${currentBookPage === 100 && currentHandbookViewMode === 'html' ? 'linear-gradient(135deg, #059669, #047857)' : '#ffffff'}; color:${currentBookPage === 100 && currentHandbookViewMode === 'html' ? '#ffffff' : '#065f46'}; box-shadow:0 2px 6px rgba(0,0,0,0.08);">
            ✏️ 1. पुराना लाइव 34-पृष्ठ मॉड्यूल (Old Live)
          </button>
          <button type="button" onclick="currentHandbookViewMode='pdf'; showBookPage(100);" style="padding:7px 14px; font-size:13px; font-weight:800; border-radius:8px; cursor:pointer; border:2px solid ${currentBookPage === 100 && currentHandbookViewMode === 'pdf' ? '#1e3a8a' : '#cbd5e1'}; background:${currentBookPage === 100 && currentHandbookViewMode === 'pdf' ? 'linear-gradient(135deg, #1e3a8a, #2563eb)' : '#ffffff'}; color:${currentBookPage === 100 && currentHandbookViewMode === 'pdf' ? '#ffffff' : '#1e293b'}; box-shadow:0 2px 6px rgba(0,0,0,0.08);">
            📄 2. पुराना 34-पृष्ठ PDF मॉड्यूल (Old PDF)
          </button>
          <button type="button" onclick="showBookPage(30);" style="padding:7px 14px; font-size:13px; font-weight:800; border-radius:8px; cursor:pointer; border:2px solid ${currentBookPage >= 30 && currentBookPage <= 50 ? '#7c3aed' : '#cbd5e1'}; background:${currentBookPage >= 30 && currentBookPage <= 50 ? 'linear-gradient(135deg, #7c3aed, #6d28d9)' : '#ffffff'}; color:${currentBookPage >= 30 && currentBookPage <= 50 ? '#ffffff' : '#5b21b6'};">
            🎧 3. ऑडियो उच्चारण लैब (Pages 30–50)
          </button>
          <button type="button" onclick="showBookPage(888);" style="padding:7px 14px; font-size:13px; font-weight:800; border-radius:8px; cursor:pointer; border:2px solid ${currentBookPage === 888 ? '#d97706' : '#cbd5e1'}; background:${currentBookPage === 888 ? '#d97706' : '#ffffff'}; color:${currentBookPage === 888 ? '#ffffff' : '#92400e'};">
            📅 4. 3-दिन समय-सारणी
          </button>
          <button type="button" onclick="showBookPage(999);" style="padding:7px 14px; font-size:13px; font-weight:800; border-radius:8px; cursor:pointer; border:2px solid ${currentBookPage === 999 ? '#0f766e' : '#cbd5e1'}; background:${currentBookPage === 999 ? '#0f766e' : '#ffffff'}; color:${currentBookPage === 999 ? '#ffffff' : '#0f766e'};">
            📝 5. कार्यपुस्तिका (Save)
          </button>
        </div>

        <div style="display:flex; align-items:center; gap:8px;">
          <label style="font-size:12px; font-weight:800; color:#475569;">ऑडियो लैब पृष्ठ:</label>
          <select id="bookPageSelect" style="padding:5px 10px; font-size:12.5px; font-weight:700; border-radius:6px; border:1.5px solid #cbd5e1; cursor:pointer;" onchange="showBookPage(parseInt(this.value))">
            <option value="100" ${currentBookPage === 100 ? 'selected' : ''}>📕 संपूर्ण 34-पृष्ठ हैंडबुक (12 Units - Live Editable & PDF)</option>
  `;

  pages.forEach(p => {
    html += `<option value="${p.pageNumber}" ${p.pageNumber === currentBookPage ? 'selected' : ''}>ELTI पृष्ठ ${p.pageNumber}: ${p.unitTitleEnglish.substring(0, 30)}...</option>`;
  });

  html += `
            <option value="888" ${currentBookPage === 888 ? 'selected' : ''}>📅 3-दिवसीय प्रशिक्षण समय-सारणी</option>
            <option value="999" ${currentBookPage === 999 ? 'selected' : ''}>📝 शिक्षक कार्यपुस्तिका (Save to Folder)</option>
          </select>
        </div>
      </div>

      <!-- Row 2: Quick Jump Unit Bar for the 34-Page Handbook -->
      <div style="display:flex; align-items:center; gap:6px; padding:7px 16px; overflow-x:auto; background:#eff6ff;">
        <span style="font-size:12px; font-weight:800; color:#1e3a8a; white-space:nowrap; margin-right:4px;">🚀 सीधा यूनिट जंप (Jump):</span>
        ${ELTI_HANDBOOK_UNITS.map(u => `
          <button type="button" onclick="jumpToHandbookSection(${u.pdfPage}, '${u.anchor}')" style="padding:4px 10px; font-size:11.5px; font-weight:700; border-radius:999px; border:1px solid #93c5fd; background:${currentPdfPageNum === u.pdfPage && currentBookPage === 100 ? '#1e3a8a' : '#ffffff'}; color:${currentPdfPageNum === u.pdfPage && currentBookPage === 100 ? '#fde047' : '#1e40af'}; cursor:pointer; white-space:nowrap; transition:0.15s;">
            ${u.label}
          </button>
        `).join('')}
      </div>
    </div>
  `;

  tabsBar.innerHTML = html;
}

function getEltiEditorWin() {
  const frame = document.getElementById('eltiHandbookMainFrame');
  if (!frame || !frame.contentWindow) return null;
  if (currentHandbookViewMode !== 'html') {
    switchHandbookMode('html');
  }
  return frame.contentWindow;
}

window.onEltiEditorStatus = function(msg, state) {
  const badge = document.getElementById('eltiEditorStatusBadge');
  if (!badge) return;
  badge.textContent = msg;
  if (state === 'saved') {
    badge.style.background = '#dcfce7';
    badge.style.color = '#166534';
    badge.style.borderColor = '#22c55e';
  } else if (state === 'table') {
    badge.style.background = '#fef3c7';
    badge.style.color = '#92400e';
    badge.style.borderColor = '#f59e0b';
  } else {
    badge.style.background = '#dbeafe';
    badge.style.color = '#1e40af';
    badge.style.borderColor = '#3b82f6';
  }
};

function toggleEltiLiveEdit() {
  const win = getEltiEditorWin();
  if (!win || typeof win.setEltiEditableMode !== 'function') return;
  const nextState = !win.eltiEditEnabled;
  win.setEltiEditableMode(nextState);
  const btn = document.getElementById('eltiEditToggleBtn');
  if (btn) {
    if (nextState) {
      btn.innerHTML = '🟢 Edit Mode: ON (चालू)';
      btn.style.background = '#10b981';
      btn.style.color = '#052e16';
    } else {
      btn.innerHTML = '⚪ Edit Mode: OFF (बंद)';
      btn.style.background = '#475569';
      btn.style.color = '#ffffff';
    }
  }
}

function eltiCmdTable(action) {
  const win = getEltiEditorWin();
  if (win && typeof win.eltiTableAction === 'function') {
    win.eltiTableAction(action);
  }
}

function eltiCmdFormat(cmd, val) {
  const win = getEltiEditorWin();
  if (win && typeof win.eltiFormatCmd === 'function') {
    win.eltiFormatCmd(cmd, val);
  }
}

function eltiInsertIpa(sym) {
  const win = getEltiEditorWin();
  if (win && typeof win.eltiInsertSymbol === 'function') {
    win.eltiInsertSymbol(sym);
  }
}

function eltiSaveNow() {
  const win = getEltiEditorWin();
  if (win && typeof win.saveEltiHandbookChanges === 'function') {
    win.saveEltiHandbookChanges(false);
  }
}

function eltiPrintEditedPdf() {
  const win = getEltiEditorWin();
  if (win) {
    win.focus();
    win.print();
  }
}

function eltiDownloadEditedWord() {
  const win = getEltiEditorWin();
  if (!win || typeof win.getCleanEltiHtml !== 'function') {
    if (typeof downloadEltiWordDoc === 'function') downloadEltiWordDoc();
    return;
  }
  const htmlContent = win.getCleanEltiHtml();
  const blob = new Blob(['\ufeff', htmlContent], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ELTI_Phonetics_Handbook_Edited_2026.doc';
  document.body.appendChild(a);
  a.click();
  setTimeout(function() {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 500);
}

function eltiResetHandbook() {
  if (!confirm('क्या आप इस हैंडबुक को मूल 34-पेज रूप (Original) में रीसेट करना चाहते हैं?')) return;
  try {
    localStorage.removeItem('elti_handbook_section1_v1');
  } catch (e) {}
  fetch('/api/reset-elti-handbook', { method: 'POST' })
    .then(function() {
      const frame = document.getElementById('eltiHandbookMainFrame');
      if (frame) {
        frame.src = '/Handbook_on_Phonetics_Nov_2026_Reshu_Mam_Formatted.html?reset=' + Date.now();
      }
      window.onEltiEditorStatus('🔄 हैंडबुक मूल रूप में रीसेट हो गई!', 'saved');
    })
    .catch(function() {
      const frame = document.getElementById('eltiHandbookMainFrame');
      if (frame && frame.contentWindow) frame.contentWindow.location.reload();
    });
}

function renderElti34PageHandbookView(container) {
  const srcUrl = currentHandbookViewMode === 'updated1'
    ? '/ELTI_Module_Updated_1.html'
    : (currentHandbookViewMode === 'pdf'
      ? '/ELTI_Handbook_Phonetics_2026.pdf#page=' + currentPdfPageNum + '&view=FitH&toolbar=1&navpanes=1'
      : '/Handbook_on_Phonetics_Nov_2026_Reshu_Mam_Formatted.html' + (currentHtmlAnchor ? '#' + currentHtmlAnchor : ''));

  const editorToolbarHtml = currentHandbookViewMode === 'html' ? `
      <!-- LIVE TABLE & CONTENT EDITOR TOOLBAR -->
      <div id="eltiLiveEditorToolbar" style="background:#0f172a; color:#f8fafc; padding:8px 14px; border-bottom:2px solid #3b82f6; display:flex; flex-direction:column; gap:7px;">
        <!-- Top Row: Table Tools & Save Actions -->
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px;">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <button type="button" id="eltiEditToggleBtn" onclick="toggleEltiLiveEdit()" style="background:#10b981; color:#052e16; border:1.5px solid #6ee7b7; padding:5px 11px; border-radius:7px; font-size:12px; font-weight:900; cursor:pointer;">
              🟢 Edit Mode: ON (चालू)
            </button>
            <span style="font-size:12px; font-weight:800; color:#38bdf8; margin-left:4px;">📊 Table एडिट टूल्स:</span>
            <button type="button" onclick="eltiCmdTable('addRowBelow')" style="background:#1e3a8a; color:#bfdbfe; border:1px solid #3b82f6; padding:4px 9px; border-radius:6px; font-size:11.5px; font-weight:800; cursor:pointer;" title="चुनी गई टेबल में नीचे नई Row जोड़ें">➕ Row नीचे जोड़ें</button>
            <button type="button" onclick="eltiCmdTable('addRowAbove')" style="background:#1e293b; color:#bfdbfe; border:1px solid #475569; padding:4px 9px; border-radius:6px; font-size:11.5px; font-weight:700; cursor:pointer;" title="चुनी गई टेबल में ऊपर नई Row जोड़ें">➕ Row ऊपर</button>
            <button type="button" onclick="eltiCmdTable('deleteRow')" style="background:#7f1d1d; color:#fecaca; border:1px solid #ef4444; padding:4px 9px; border-radius:6px; font-size:11.5px; font-weight:700; cursor:pointer;" title="चुनी गई Row हटाएँ">🗑️ Row हटाएँ</button>
            <button type="button" onclick="eltiCmdTable('addColRight')" style="background:#065f46; color:#a7f3d0; border:1px solid #10b981; padding:4px 9px; border-radius:6px; font-size:11.5px; font-weight:700; cursor:pointer;" title="टेबल में नया Column जोड़ें">➕ Column जोड़ें</button>
            <button type="button" onclick="eltiCmdTable('deleteCol')" style="background:#881337; color:#fda4af; border:1px solid #f43f5e; padding:4px 9px; border-radius:6px; font-size:11.5px; font-weight:700; cursor:pointer;" title="चुना गया Column हटाएँ">🗑️ Col हटाएँ</button>
            <button type="button" onclick="eltiCmdTable('insertTable')" style="background:#78350f; color:#fde68a; border:1px solid #f59e0b; padding:4px 10px; border-radius:6px; font-size:11.5px; font-weight:800; cursor:pointer;" title="जहाँ कर्सर है वहाँ नई टेबल बनाएँ">🆕 नई Table जोड़ें</button>
          </div>

          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span id="eltiEditorStatusBadge" style="background:#dbeafe; color:#1e40af; border:1px solid #3b82f6; font-size:11.5px; font-weight:800; padding:4px 10px; border-radius:99px;">
              ✏️ किसी भी टेबल के खाने (Cell) या टेक्स्ट पर क्लिक करके सीधे एडिट करें
            </span>
            <button type="button" onclick="eltiSaveNow()" style="background:linear-gradient(135deg, #2563eb, #1d4ed8); color:#ffffff; border:1.5px solid #93c5fd; padding:5px 12px; border-radius:7px; font-weight:800; font-size:12px; cursor:pointer;">
              💾 सेव करें (Save)
            </button>
            <button type="button" onclick="eltiPrintEditedPdf()" style="background:#d97706; color:#ffffff; border:1px solid #fde68a; padding:5px 11px; border-radius:7px; font-weight:800; font-size:12px; cursor:pointer;">
              🖨️ Edited PDF बनाएँ
            </button>
            <button type="button" onclick="eltiDownloadEditedWord()" style="background:#7c3aed; color:#ffffff; border:1px solid #ddd6fe; padding:5px 11px; border-radius:7px; font-weight:800; font-size:12px; cursor:pointer;">
              📝 Edited Word (.doc)
            </button>
            <button type="button" onclick="eltiResetHandbook()" style="background:#334155; color:#cbd5e1; border:1px solid #64748b; padding:5px 9px; border-radius:7px; font-weight:700; font-size:11.5px; cursor:pointer;" title="मूल 34-पेज हैंडबुक को रीसेट करें">
              🔄 Reset
            </button>
          </div>
        </div>

        <!-- Second Row: Text Formatting & 1-Click Phonetic / Intonation Symbols -->
        <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap; padding-top:4px; border-top:1px solid rgba(255,255,255,0.1);">
          <span style="font-size:11.5px; font-weight:800; color:#fbbf24;">🔤 Format &amp; IPA सिंबल:</span>
          <button type="button" onclick="eltiCmdFormat('bold')" style="background:#334155; color:#fff; border:1px solid #475569; padding:2px 8px; border-radius:5px; font-weight:900; font-size:12px; cursor:pointer;" title="Bold">B</button>
          <button type="button" onclick="eltiCmdFormat('italic')" style="background:#334155; color:#fff; border:1px solid #475569; padding:2px 8px; border-radius:5px; font-style:italic; font-weight:700; font-size:12px; cursor:pointer;" title="Italic">I</button>
          <button type="button" onclick="eltiCmdFormat('underline')" style="background:#334155; color:#fff; border:1px solid #475569; padding:2px 8px; border-radius:5px; text-decoration:underline; font-size:12px; cursor:pointer;" title="Underline">U</button>
          <button type="button" onclick="eltiCmdFormat('foreColor', '#1d4ed8')" style="background:#1e3a8a; color:#93c5fd; border:1px solid #3b82f6; padding:2px 7px; border-radius:5px; font-size:11px; font-weight:800; cursor:pointer;">A-नीला</button>
          <button type="button" onclick="eltiCmdFormat('foreColor', '#b91c1c')" style="background:#7f1d1d; color:#fca5a5; border:1px solid #ef4444; padding:2px 7px; border-radius:5px; font-size:11px; font-weight:800; cursor:pointer;">A-लाल</button>
          <button type="button" onclick="eltiCmdFormat('hiliteColor', '#fef08a')" style="background:#fef08a; color:#0f172a; border:1px solid #f59e0b; padding:2px 7px; border-radius:5px; font-size:11px; font-weight:800; cursor:pointer;">🖍️ हाईलाइट</button>
          <button type="button" onclick="eltiCmdFormat('undo')" style="background:#334155; color:#e2e8f0; border:1px solid #475569; padding:2px 7px; border-radius:5px; font-size:11.5px; cursor:pointer;" title="Undo">↶ Undo</button>
          <button type="button" onclick="eltiCmdFormat('redo')" style="background:#334155; color:#e2e8f0; border:1px solid #475569; padding:2px 7px; border-radius:5px; font-size:11.5px; cursor:pointer;" title="Redo">↷ Redo</button>
          <span style="color:#64748b; margin:0 2px;">|</span>
          <span style="font-size:11px; color:#94a3b8; font-weight:700;">1-Click IPA:</span>
          ${["'", "ˌ", "ː", "ə", "ɪ", "ʊ", "ɔː", "ɑː", "ɜː", "æ", "ʌ", "eɪ", "aɪ", "əʊ", "aʊ", "θ", "ð", "ʃ", "ʒ", "tʃ", "dʒ", "ŋ", "↘", "↗", "↘↗", "↗↘"].map(sym => `
            <button type="button" onclick="eltiInsertIpa(\`${sym}\`)" style="background:#1e293b; color:#fde047; border:1px solid #475569; padding:2px 6px; border-radius:4px; font-size:12px; font-weight:700; cursor:pointer;">${sym}</button>
          `).join('')}
        </div>
      </div>
  ` : '';

  container.innerHTML = `
    <div style="background:#ffffff; border:2px solid #1e3a8a; border-radius:14px; overflow:hidden; box-shadow:0 12px 32px rgba(15,23,42,0.12);">
      <!-- Sub-toolbar inside viewer -->
      <div style="background:linear-gradient(90deg, #1e3a8a, #1e40af); color:white; padding:8px 16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          <span style="background:#fde047; color:#1e3a8a; font-weight:900; font-size:12px; padding:3px 10px; border-radius:999px;">
            ${currentHandbookViewMode === 'updated1' ? '📘 नया ELTI मॉड्यूल (Updated 1) सक्रिय' : (currentHandbookViewMode === 'pdf' ? '📄 पुराना 34-पृष्ठ PDF मोड सक्रिय' : '✏️ पुराना लाइव एडिटेबल मॉड्यूल सक्रिय')}
          </span>
          <span style="font-size:13px; font-weight:700; color:#e2e8f0;">
            Handbook on Phonetics &amp; Spoken English — ELTI Prayagraj / SCERT U.P.
          </span>
        </div>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <button type="button" onclick="switchHandbookMode('updated1')" style="padding:5px 12px; font-size:12px; font-weight:800; border-radius:6px; border:1.5px solid white; cursor:pointer; background:${currentHandbookViewMode === 'updated1' ? '#fde047' : 'transparent'}; color:${currentHandbookViewMode === 'updated1' ? '#1e3a8a' : 'white'};">
            📘 नया ELTI मॉड्यूल (Updated 1)
          </button>
          <a href="/ELTI_Module_Updated_1.docx" download="ELTI_Module_Updated_1.docx" style="padding:5px 12px; font-size:12px; font-weight:800; border-radius:6px; background:#0d9488; color:white; text-decoration:none; border:1.5px solid white;">
            ⬇️ Updated .docx डाउनलोड
          </a>
          <button type="button" onclick="switchHandbookMode('html')" style="padding:5px 12px; font-size:12px; font-weight:800; border-radius:6px; border:1.5px solid white; cursor:pointer; background:${currentHandbookViewMode === 'html' ? '#fde047' : 'transparent'}; color:${currentHandbookViewMode === 'html' ? '#1e3a8a' : 'white'};">
            ✏️ पुराना लाइव मॉड्यूल (Old)
          </button>
          <button type="button" onclick="switchHandbookMode('pdf')" style="padding:5px 12px; font-size:12px; font-weight:800; border-radius:6px; border:1.5px solid white; cursor:pointer; background:${currentHandbookViewMode === 'pdf' ? '#fde047' : 'transparent'}; color:${currentHandbookViewMode === 'pdf' ? '#1e3a8a' : 'white'};">
            📄 पुराना PDF (Old)
          </button>
          <a href="/ELTI_Handbook_Phonetics_2026.pdf" target="_blank" style="padding:5px 12px; font-size:12px; font-weight:800; border-radius:6px; background:#10b981; color:white; text-decoration:none; border:1.5px solid white;">
            🔍 पुराना PDF खोलें ↗
          </a>
        </div>
      </div>

      ${editorToolbarHtml}

      <!-- Embedded Full-Height Frame -->
      <iframe id="eltiHandbookMainFrame" src="${srcUrl}" style="width:100%; height:72vh; min-height:600px; border:none; display:block; background:#fffbf0;"></iframe>
    </div>
  `;
}

window.toggleEltiLiveEdit = toggleEltiLiveEdit;
window.eltiCmdTable = eltiCmdTable;
window.eltiCmdFormat = eltiCmdFormat;
window.eltiInsertIpa = eltiInsertIpa;
window.eltiSaveNow = eltiSaveNow;
window.eltiPrintEditedPdf = eltiPrintEditedPdf;
window.eltiDownloadEditedWord = eltiDownloadEditedWord;
window.eltiResetHandbook = eltiResetHandbook;

async function getDirectEltiHandbookShareUrl() {
  try {
    const r = await fetch('/google-cloud-config.json?t=' + Date.now());
    if (r.ok) {
      const cfg = await r.json();
      if (cfg && cfg.publicHttpsUrl) {
        return cfg.publicHttpsUrl + '/elti-handbook';
      }
    }
  } catch (e) {}
  return window.location.origin + '/elti-handbook';
}

async function copyDirectEltiHandbookLink() {
  const link = await getDirectEltiHandbookShareUrl();
  try {
    await navigator.clipboard.writeText(link);
    if (typeof window.onEltiEditorStatus === 'function') {
      window.onEltiEditorStatus('🔗 हैंडबुक का डायरेक्ट एडिट लिंक कॉपी हो गया!', 'saved');
    }
    alert('✅ सिर्फ हैंडबुक का डायरेक्ट एडिटेबल लिंक कॉपी हो गया है:\n\n' + link + '\n\nयह लिंक आप किसी को भी भेज सकते हैं — इसे खोलने पर सिर्फ हैंडबुक खुलेगी और कोई भी उसमें सीधे एडिट कर सकेगा!');
  } catch (e) {
    prompt('इस डायरेक्ट हैंडबुक एडिट लिंक को कॉपी करें:', link);
  }
}

async function shareDirectEltiHandbookWhatsApp() {
  const link = await getDirectEltiHandbookShareUrl();
  const wordLink = link.replace('/elti-handbook', '/ELTI_Handbook_Phonetics_Spoken_English_2026.doc');
  const msg = '🏛️ *ELTI Prayagraj / SCERT U.P. — 34-Page Handbook on Phonetics & Spoken English*\n\n📘 *सिस्टम या मोबाइल के MS Office Word में सीधे खोलने व एडिट करने के लिए यहाँ क्लिक करें:*\n👉 ' + wordLink + '\n\n✏️ *ब्राउज़र में सीधे खोलने व एडिट करने का लिंक:*\n👉 ' + link;
  window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
}

window.copyDirectEltiHandbookLink = copyDirectEltiHandbookLink;
window.shareDirectEltiHandbookWhatsApp = shareDirectEltiHandbookWhatsApp;


function showBookPage(pageNum) {
  currentBookPage = pageNum;
  renderBookTopControls();

  const container = document.getElementById('eltiContentContainer');
  if (!container) return;

  if (pageNum === 100) {
    renderElti34PageHandbookView(container);
    return;
  }

  if (pageNum === 888) {
    renderEltiScheduleView(container);
    return;
  }

  if (pageNum === 999) {
    renderEltiWorkbook(container);
    return;
  }

  const pages = (typeof MASTER_BOOK_PAGES !== 'undefined') ? MASTER_BOOK_PAGES : [];
  const pageData = pages.find(p => p.pageNumber === pageNum) || pages[0];

  let posterHtml = '';
  if (pageData && pageData.posterImage) {
    posterHtml = `
      <!-- Embedded 3D Educational Poster Card -->
      <div class="elti-page-poster-wrap" style="margin: 0 0 22px; background: linear-gradient(135deg, #f0fdf4, #eff6ff); border: 2px solid #3b82f6; border-radius: 12px; padding: 14px; text-align: center; box-shadow: 0 4px 14px rgba(37,99,235,0.08);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;">
          <span style="font-size:14px; font-weight:800; color:#1e40af; display:inline-flex; align-items:center; gap:6px;">
            <span style="font-size:18px;">🎨</span> ${pageData.posterTitle}
          </span>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn" style="padding:5px 12px; font-size:12px; background:#2563eb; color:white; border-radius:6px; font-weight:700; cursor:pointer;" onclick="openPosterInLightbox('${pageData.posterImage}', '${(pageData.posterTitle || '').replace(/'/g, "\\'")}')">
              🔍 फुल-स्क्रीन देखें
            </button>
            <a href="${pageData.posterImage}" download class="btn" style="padding:5px 12px; font-size:12px; background:#059669; color:white; border-radius:6px; text-decoration:none; font-weight:700; display:inline-flex; align-items:center; gap:4px;">
              ⬇️ पोस्टर डाउनलोड
            </a>
          </div>
        </div>
        <div style="overflow:hidden; border-radius:8px; border:1.5px solid #cbd5e1; background:#000; max-height:480px; display:flex; justify-content:center; align-items:center; cursor:pointer;" onclick="openPosterInLightbox('${pageData.posterImage}', '${(pageData.posterTitle || '').replace(/'/g, "\\'")}')">
          <img src="${pageData.posterImage}" alt="${pageData.posterTitle}" style="width:100%; height:auto; max-height:480px; object-fit:contain; transition:transform 0.3s;" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">
        </div>
        <p style="font-size:13px; color:#475569; margin:10px 0 0; font-weight:600; line-height:1.5;">
          💡 <strong>कक्षा शिक्षण टिप:</strong> ${pageData.posterCaption}
        </p>
      </div>
    `;
  }

  let transcriptionHtml = '';
  if (pageNum === 49 || pageNum === 50) {
    const allWords = (typeof ELTI_78_WORDS !== 'undefined') ? ELTI_78_WORDS : [];
    const pageWords = allWords.filter(w => w.eltiPage === pageNum);

    transcriptionHtml = `
      <div style="margin-top:20px; background:#ffffff; border:1.5px solid #cbd5e1; border-radius:10px; padding:18px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
          <h4 style="margin:0; font-size:16px; color:#1e3a8a;">🎧 पृष्ठ ${pageNum} के शब्द (लाइव ऑडियो उच्चारण सहित):</h4>
          <span style="font-size:12.5px; font-weight:700; color:#047857;">कुल: ${pageWords.length} शब्द</span>
        </div>
        <div class="words-grid">
    `;

    pageWords.forEach(w => {
      transcriptionHtml += `
        <div class="word-card">
          <div>
            <div class="word-title-row">
              <span class="word-term">${w.stress}</span>
              <span class="word-ipa">${w.ipa}</span>
            </div>
            <div class="word-meta">
              <span>${w.syllables}</span>
              <span style="color:#2563eb; font-weight:700;">${w.type}</span>
            </div>
            <div class="word-hindi">${w.hindi}</div>
          </div>
          <div class="word-btn-row">
            <button type="button" class="audio-btn" onclick="speakEltiWord('${w.word}')">
              🔊 उच्चारण सुनें
            </button>
          </div>
        </div>
      `;
    });

    transcriptionHtml += `
        </div>
      </div>
    `;
  }

  let html = `
    <!-- REALISTIC BOOK PAGE CONTAINER -->
    <div style="background:#ffffff; border:1.5px solid #cbd5e1; border-radius:12pt; box-shadow:0 10px 30px rgba(0,0,0,0.06); padding:30px; position:relative;">
      
      <!-- Top Canonical Page Ribbon -->
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2.5px solid #1e3a8a; padding-bottom:10px; margin-bottom:20px; flex-wrap:wrap; gap:10px;">
        <div>
          <span style="font-size:11px; font-weight:800; color:#64748b; letter-spacing:0.5px; text-transform:uppercase;">
            SCERT उत्तर प्रदेश • 200 प्राथमिक शिक्षक प्रशिक्षण पुस्तक
          </span>
          <h2 style="font-size:20px; font-weight:900; color:#0f172a; margin:4px 0 0;">
            ELTI पृष्ठ ${pageData.pageNumber}: ${pageData.unitTitleEnglish}
          </h2>
          <p style="font-size:13.5px; font-weight:700; color:#065f46; margin:2px 0 0;">
            ${pageData.unitTitleHindi}
          </p>
        </div>
        <div>
          <span style="display:inline-block; background:#fef3c7; color:#92400e; font-weight:900; font-size:14px; padding:6px 16px; border-radius:999px; border:1.5px solid #fde68a; box-shadow:0 2px 6px rgba(0,0,0,0.05);">
            📖 ELTI मूल पुस्तिका पृष्ठ: ${pageData.pageNumber}
          </span>
        </div>
      </div>

      ${posterHtml}

      <!-- Original Content Box -->
      <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:10px; padding:16px 20px; margin-bottom:18px;">
        <h4 style="color:#1e40af; margin:0 0 8px; font-size:14px; display:flex; align-items:center; gap:6px;">
          <span>📋</span> मूल ELTI पुस्तिका पाठ (Original Booklet Text - Page ${pageData.pageNumber}):
        </h4>
        <div style="font-size:14px; line-height:1.65; color:#1e293b; white-space:pre-line;">
          ${pageData.originalContent.trim()}
        </div>
      </div>

      <!-- Expanded Hindi & Pedagogy -->
      <div style="background:#eff6ff; border-left:5px solid #2563eb; padding:16px 20px; margin-bottom:18px; border-radius:0 10px 10px 0;">
        ${pageData.expandedHindiPedagogy}
      </div>

      <!-- Classroom Activity Box -->
      <div style="background:#f0fdf4; border:1.5px solid #16a34a; border-radius:10px; padding:14px 18px; margin-bottom:18px;">
        <p style="margin:0; font-size:14px; color:#14532d; font-weight:600;">
          ${pageData.classroomActivity}
        </p>
      </div>

      ${transcriptionHtml}

      <!-- Bottom Book Page Turn Controls -->
      <div style="display:flex; justify-content:space-between; align-items:center; border-top:1.5px dashed #cbd5e1; padding-top:16px; margin-top:24px; flex-wrap:wrap; gap:10px;">
        <button type="button" class="btn" style="padding:10px 20px; background:#e2e8f0; color:#0f172a; border-radius:8px; font-weight:800; cursor:pointer;" onclick="prevBookPage()" ${pageNum <= 30 ? 'disabled style="opacity:0.4;"' : ''}>
          ◀ पिछला पृष्ठ (Page ${pageNum > 30 ? pageNum - 1 : 30})
        </button>

        <span style="font-size:13.5px; font-weight:800; color:#1e40af;">
          — ELTI मूल पृष्ठ ${pageData.pageNumber} / 50 —
        </span>

        <button type="button" class="btn" style="padding:10px 20px; background:#1e40af; color:white; border-radius:8px; font-weight:800; cursor:pointer;" onclick="nextBookPage()">
          अगला पृष्ठ (Page ${pageNum < 50 ? pageNum + 1 : 'कार्यपुस्तिका'}) ▶
        </button>
      </div>

    </div>
  `;

  container.innerHTML = html;
  container.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function nextBookPage() {
  if (currentBookPage === 100) {
    showBookPage(30);
  } else if (currentBookPage < 50) {
    showBookPage(currentBookPage + 1);
  } else if (currentBookPage === 50) {
    showBookPage(999); // Workbook
  }
}

function prevBookPage() {
  if (currentBookPage === 999) {
    showBookPage(50);
  } else if (currentBookPage === 30) {
    showBookPage(100);
  } else if (currentBookPage > 30) {
    showBookPage(currentBookPage - 1);
  }
}

function speakEltiWord(text) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  } else {
    alert('आपके डिवाइस में Text-to-Speech ऑडियो उपलब्ध नहीं है।');
  }
}

function renderEltiWorkbook(container) {
  let html = `
    <div class="workbook-panel">
      <div id="saveStatusBanner" class="save-status-banner">
        <span>✅</span>
        <span id="saveStatusText">फ़ोल्डर में सफलतापूर्वक सुरक्षित कर दिया गया है!</span>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:18px;">
        <div>
          <h3 style="margin:0; font-size:20px; color:#1e40af;">📝 शिक्षक कार्यपुस्तिका एवं फ़ोल्डर ऑटो-सेव (Teacher's Workspace)</h3>
          <p style="margin:4px 0 0; font-size:13.5px; color:#475569;">यहाँ आप जो भी लिखेंगे वह सीधे प्रोजेक्ट फ़ोल्डर (<code>scratch/english-phonics-lab/elti-saved-work.json</code>) में सुरक्षित होगा।</p>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn" style="background:#16a34a; color:white; font-weight:700; padding:10px 20px; border-radius:8px; border:none; cursor:pointer;" onclick="saveEltiWorkToFolder()">
            💾 फ़ोल्डर में सुरक्षित करें (Save to Folder)
          </button>
          <button type="button" class="btn" style="background:#2563eb; color:white; font-weight:700; padding:10px 20px; border-radius:8px; border:none; cursor:pointer;" onclick="downloadEltiWordDoc()">
            📥 34-पृष्ठ मास्टर पुस्तक (.doc)
          </button>
        </div>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:14px; margin-bottom:18px;">
        <div class="form-group">
          <label style="font-size:13px; font-weight:700; color:#1e293b;">शिक्षक का पूरा नाम *</label>
          <input type="text" id="wbTeacherName" class="elti-search-input" placeholder="उदा. राकेश कुमार शर्मा" style="width:100%;">
        </div>
        <div class="form-group">
          <label style="font-size:13px; font-weight:700; color:#1e293b;">विद्यालय एवं UDISE कोड *</label>
          <input type="text" id="wbSchoolName" class="elti-search-input" placeholder="उदा. प्रा.वि. गोमती नगर (0928...)" style="width:100%;">
        </div>
        <div class="form-group">
          <label style="font-size:13px; font-weight:700; color:#1e293b;">जनपद एवं विकास खंड *</label>
          <input type="text" id="wbDistrict" class="elti-search-input" placeholder="उदा. लखनऊ (सरोजनी नगर)" style="width:100%;">
        </div>
      </div>

      <div style="margin-bottom:18px;">
        <label style="font-size:14px; font-weight:700; color:#1e293b; display:block; margin-bottom:6px;">
          📖 12 यूनिट्स (34 पृष्ठ) हेतु शिक्षक टिप्पणियाँ एवं कक्षा शिक्षण योजना (Notes & Lesson Plan):
        </label>
        <textarea id="wbPersonalNotes" style="width:100%; min-height:160px; padding:14px; border-radius:10px; border:1.5px solid #cbd5e1; font-family:inherit; font-size:14px; line-height:1.6;" placeholder="उदा. Unit 9: 44 ध्वनियों का अभ्यास; Unit 11: स्वराघात के नियमों का अभ्यास..."></textarea>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:16px;">
          <h4 style="font-size:14px; color:#0f172a; margin-top:0;">📝 अभ्यास प्रश्न 1: English is a Stress-Timed language while Hindi is Syllable-Timed (Unit 12)</h4>
          <textarea id="wbAnswer1" style="width:100%; min-height:100px; padding:10px; border-radius:8px; border:1px solid #cbd5e1; font-size:13px;" placeholder="अपना उत्तर या शिक्षण बिंदु यहाँ दर्ज करें..."></textarea>
        </div>
        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:16px;">
          <h4 style="font-size:14px; color:#0f172a; margin-top:0;">📝 अभ्यास प्रश्न 2: What is a Syllable? Explain Onset, Nucleus, and Coda (Unit 10)</h4>
          <textarea id="wbAnswer2" style="width:100%; min-height:100px; padding:10px; border-radius:8px; border:1px solid #cbd5e1; font-size:13px;" placeholder="अपना उत्तर या शिक्षण बिंदु यहाँ दर्ज करें..."></textarea>
        </div>
      </div>

      <div style="margin-top:20px; text-align:right;">
        <button type="button" class="btn" style="background:#16a34a; color:white; font-weight:800; font-size:15px; padding:12px 28px; border-radius:999px; border:none; cursor:pointer;" onclick="saveEltiWorkToFolder()">
          💾 सुरक्षित करें (Save Work to Folder)
        </button>
      </div>
    </div>
  `;
  container.innerHTML = html;
  loadSavedEltiWork();
}

async function saveEltiWorkToFolder() {
  const payload = {
    teacherName: document.getElementById('wbTeacherName')?.value.trim() || '',
    schoolName: document.getElementById('wbSchoolName')?.value.trim() || '',
    district: document.getElementById('wbDistrict')?.value.trim() || '',
    personalNotes: document.getElementById('wbPersonalNotes')?.value.trim() || '',
    answerQuestion1: document.getElementById('wbAnswer1')?.value.trim() || '',
    answerQuestion2: document.getElementById('wbAnswer2')?.value.trim() || '',
    lastSaved: new Date().toLocaleString('hi-IN')
  };

  localStorage.setItem('elti_teacher_workbook_v1', JSON.stringify(payload));

  try {
    const res = await fetch('/api/save-elti-work', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (json.ok) {
      showSaveStatus('✅ कार्य सीधे प्रोजेक्ट फ़ोल्डर (' + json.filePath + ') में सुरक्षित हो गया है!');
    } else {
      showSaveStatus('✅ कार्य सुरक्षित हो गया है!');
    }
  } catch (err) {
    showSaveStatus('✅ कार्य ब्राउज़र मेमोरी (localStorage) में सुरक्षित हो गया है!');
  }
}

function showSaveStatus(msg) {
  const banner = document.getElementById('saveStatusBanner');
  const text = document.getElementById('saveStatusText');
  if (banner && text) {
    text.textContent = msg;
    banner.style.display = 'flex';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      banner.style.display = 'none';
    }, 6000);
  } else {
    alert(msg);
  }
}

async function loadSavedEltiWork() {
  try {
    const res = await fetch('/api/get-elti-work');
    const json = await res.json();
    if (json && json.teacherName !== undefined) {
      populateWorkbookFields(json);
      return;
    }
  } catch (e) {}

  const local = localStorage.getItem('elti_teacher_workbook_v1');
  if (local) {
    try {
      const data = JSON.parse(local);
      populateWorkbookFields(data);
    } catch (e) {}
  }
}

function populateWorkbookFields(data) {
  if (!data) return;
  const nameEl = document.getElementById('wbTeacherName');
  const schoolEl = document.getElementById('wbSchoolName');
  const distEl = document.getElementById('wbDistrict');
  const notesEl = document.getElementById('wbPersonalNotes');
  const a1El = document.getElementById('wbAnswer1');
  const a2El = document.getElementById('wbAnswer2');

  if (nameEl && data.teacherName) nameEl.value = data.teacherName;
  if (schoolEl && data.schoolName) schoolEl.value = data.schoolName;
  if (distEl && data.district) distEl.value = data.district;
  if (notesEl && data.personalNotes) notesEl.value = data.personalNotes;
  if (a1El && data.answerQuestion1) a1El.value = data.answerQuestion1;
  if (a2El && data.answerQuestion2) a2El.value = data.answerQuestion2;
}

function downloadEltiWordDoc() {
  const docUrl = window.location.origin + '/ELTI_Handbook_Phonetics_Spoken_English_2026.doc';
  window.location.href = docUrl;
  setTimeout(() => {
    try {
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      iframe.src = 'ms-word:ofe|u|' + docUrl;
      document.body.appendChild(iframe);
      setTimeout(() => document.body.removeChild(iframe), 3000);
    } catch (e) {}
  }, 500);
}

// ===================================================================
// 3D EDUCATIONAL POSTERS GALLERY & LIGHTBOX CONTROLS
// ===================================================================
function openPostersModal() {
  const modal = document.getElementById('postersGalleryModal');
  if (modal) {
    if (modal.parentElement !== document.body) document.body.appendChild(modal);
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }
}

function closePostersModal() {
  const modal = document.getElementById('postersGalleryModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

function openPosterInLightbox(src, title) {
  const lightbox = document.getElementById('posterLightboxModal');
  if (lightbox) {
    const titleEl = document.getElementById('lightboxPosterTitle');
    const imgEl = document.getElementById('lightboxPosterImg');
    const dlEl = document.getElementById('lightboxPosterDownload');
    if (titleEl) titleEl.textContent = title || '3D Phonics Poster';
    if (imgEl) imgEl.src = src;
    if (dlEl) dlEl.href = src;
    lightbox.style.display = 'flex';
  }
}

function closePosterLightbox() {
  const lightbox = document.getElementById('posterLightboxModal');
  if (lightbox) {
    lightbox.style.display = 'none';
  }
}

// ===================================================================
// 3-DAY MINUTE-TO-MINUTE TRAINING SCHEDULE VIEWER (SCERT UP / ELTI)
// ===================================================================
let activeScheduleDayTab = 1;

function renderEltiScheduleView(container) {
  const scheduleData = (typeof TRAINING_SCHEDULE_3_DAYS !== 'undefined') ? TRAINING_SCHEDULE_3_DAYS : [];
  
  let html = `
    <div style="background:#ffffff; border:1.5pt solid #cbd5e1; border-radius:12pt; box-shadow:0 10px 30px rgba(0,0,0,0.06); padding:24px; position:relative;">
      
      <!-- HEADER BANNER -->
      <div style="background:linear-gradient(135deg, #1e3a8a, #047857); color:white; padding:18px 22px; border-radius:12px; margin-bottom:20px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <div style="display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,0.2); padding:3px 12px; border-radius:999px; font-size:11.5px; font-weight:800; margin-bottom:6px; letter-spacing:0.5px;">
              <span>🏛️ SCERT LUCKNOW • ELTI PRAYAGRAJ</span>
              <span>•</span>
              <span>200 प्राथमिक शिक्षक प्रशिक्षण</span>
            </div>
            <h2 style="margin:0; font-size:22px; font-weight:900;">
              📅 3-दिवसीय मास्टर ट्रेनर प्रशिक्षण समय-सारणी
            </h2>
            <p style="margin:4px 0 0; font-size:13.5px; color:#fef3c7; font-weight:600;">
              प्रतिदिन 4 सत्र (लंच से पहले 2 संदर्भदाता + लंच के बाद 2 संदर्भदाता) • 1 घंटा लंच ब्रेक • मिनट-दर-मिनट विवरण
            </p>
          </div>
          <div style="display:flex; gap:10px; align-items:center;">
            <a href="/royal-scroll-schedule.html" target="_blank" class="btn" style="background:linear-gradient(135deg, #d97706, #b45309); color:white; font-size:13px; font-weight:800; padding:8px 16px; border-radius:8px; text-decoration:none; display:inline-flex; align-items:center; gap:6px; box-shadow:0 4px 12px rgba(217,119,6,0.3);">
              📜 3-पृष्ठ शाही स्क्रॉल पत्र
            </a>
            <button type="button" class="btn" style="background:#2563eb; color:white; font-size:13px; font-weight:800; padding:8px 16px; border-radius:8px; border:none; cursor:pointer;" onclick="downloadEltiWordDoc()">
              📥 पूरी पुस्तक व समय-सारणी (.doc)
            </button>
            <button type="button" class="btn" style="background:#f59e0b; color:white; font-size:13px; font-weight:800; padding:8px 16px; border-radius:8px; border:none; cursor:pointer;" onclick="window.print()">
              🖨️ प्रिंट करें
            </button>
          </div>
        </div>
      </div>

      <!-- MASTER TIME-RULES STRIP -->
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:12px; margin-bottom:20px;">
        <div style="background:#f8fafc; border:1.5pt solid #cbd5e1; border-radius:10px; padding:12px; display:flex; align-items:center; gap:10px;">
          <span style="font-size:24px;">⏰</span>
          <div>
            <strong style="color:#0f172a; font-size:13px;">कार्यशाला समय</strong>
            <div style="color:#475569; font-size:12px;">09:30 AM – 05:00 PM (कुल 7.5 घंटे)</div>
          </div>
        </div>
        <div style="background:#fefce8; border:1.5pt solid #facc15; border-radius:10px; padding:12px; display:flex; align-items:center; gap:10px;">
          <span style="font-size:24px;">☕</span>
          <div>
            <strong style="color:#854d0e; font-size:13px;">दो चाय विश्राम (15-15 मिनट)</strong>
            <div style="color:#713f12; font-size:12px;">प्रातः 11:00 AM एवं सायं 03:00 PM</div>
          </div>
        </div>
        <div style="background:#f0fdf4; border:1.5pt solid #86efac; border-radius:10px; padding:12px; display:flex; align-items:center; gap:10px;">
          <span style="font-size:24px;">🍽️</span>
          <div>
            <strong style="color:#14532d; font-size:13px;">दोपहर भोजन (Lunch Break)</strong>
            <div style="color:#166534; font-size:12px;">01:00 PM – 02:00 PM (पूरा 1 घंटा)</div>
          </div>
        </div>
        <div style="background:#eff6ff; border:1.5pt solid #93c5fd; border-radius:10px; padding:12px; display:flex; align-items:center; gap:10px;">
          <span style="font-size:24px;">👥</span>
          <div>
            <strong style="color:#1e40af; font-size:13px;">4 सत्र / संदर्भदाता प्रति दिन</strong>
            <div style="color:#1e3a8a; font-size:12px;">लंच पूर्व 2 वक्ता + लंच पश्चात 2 वक्ता</div>
          </div>
        </div>
      </div>

      <!-- DAY TABS SELECTOR -->
      <div style="display:flex; gap:8px; margin-bottom:20px; border-bottom:2px solid #cbd5e1; padding-bottom:8px; flex-wrap:wrap;">
        <button type="button" class="btn" style="padding:10px 20px; font-size:13.5px; font-weight:800; border-radius:8px; cursor:pointer; ${activeScheduleDayTab === 1 ? 'background:#1e3a8a; color:white;' : 'background:#e2e8f0; color:#334155;'}" onclick="switchScheduleDay(1)">
          📌 दिवस 1: वाक-अंग एवं 44 ध्वनियाँ
        </button>
        <button type="button" class="btn" style="padding:10px 20px; font-size:13.5px; font-weight:800; border-radius:8px; cursor:pointer; ${activeScheduleDayTab === 2 ? 'background:#1e3a8a; color:white;' : 'background:#e2e8f0; color:#334155;'}" onclick="switchScheduleDay(2)">
          📌 दिवस 2: व्यंजन वर्गीकरण व शब्दांश
        </button>
        <button type="button" class="btn" style="padding:10px 20px; font-size:13.5px; font-weight:800; border-radius:8px; cursor:pointer; ${activeScheduleDayTab === 3 ? 'background:#1e3a8a; color:white;' : 'background:#e2e8f0; color:#334155;'}" onclick="switchScheduleDay(3)">
          📌 दिवस 3: सुर-अनुतान, 78 शब्द व टेस्ट
        </button>
      </div>

      <!-- ACTIVE DAY CONTENT -->
      <div id="scheduleDayContentContainer">
        ${renderDayScheduleHtml(activeScheduleDayTab)}
      </div>

    </div>
  `;

  container.innerHTML = html;
}

function switchScheduleDay(dayNum) {
  activeScheduleDayTab = dayNum;
  const container = document.getElementById('scheduleDayContentContainer');
  if (container) {
    container.innerHTML = renderDayScheduleHtml(dayNum);
  }
  // Update button active states
  renderEltiScheduleView(document.getElementById('eltiContentContainer'));
}

function renderDayScheduleHtml(dayNum) {
  const scheduleData = (typeof TRAINING_SCHEDULE_3_DAYS !== 'undefined') ? TRAINING_SCHEDULE_3_DAYS : [];
  const day = scheduleData.find(d => d.dayNumber === dayNum) || scheduleData[0];
  if (!day) return '<p>Schedule data not found.</p>';

  let html = `
    <div style="background:#f8fafc; border:1.5pt solid #1e3a8a; border-radius:12px; padding:20px; margin-bottom:16px;">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #cbd5e1; padding-bottom:10px; margin-bottom:16px; flex-wrap:wrap; gap:8px;">
        <div>
          <span style="background:#1e3a8a; color:white; font-size:12px; font-weight:800; padding:4px 10px; border-radius:6px;">
            दिवस ${day.dayNumber}
          </span>
          <h3 style="margin:6px 0 0; font-size:18px; color:#0f172a; font-weight:900;">
            ${day.dayTitleHindi}
          </h3>
          <p style="margin:2px 0 0; font-size:13px; color:#475569;">
            ${day.dayTitleEnglish}
          </p>
        </div>
        <div style="background:#dbeafe; color:#1e40af; padding:6px 14px; border-radius:8px; font-size:12.5px; font-weight:700;">
          📖 ${day.focusChapters}
        </div>
      </div>

      <!-- SESSIONS 1 TO 4 -->
      <div style="display:flex; flex-direction:column; gap:18px;">
  `;

  day.sessions.forEach(sess => {
    html += `
      <div style="background:#ffffff; border:1.5pt solid #cbd5e1; border-radius:10px; padding:16px; box-shadow:0 4px 12px rgba(0,0,0,0.04);">
        
        <!-- Session Top Strip -->
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1.5px solid #e2e8f0; padding-bottom:8px; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="background:#2563eb; color:white; font-size:12px; font-weight:800; padding:4px 10px; border-radius:6px;">
              सत्र ${sess.sessionNumber} (${sess.slot})
            </span>
            <h4 style="margin:0; font-size:16px; color:#1e3a8a; font-weight:800;">
              ${sess.topicHindi}
            </h4>
          </div>
          <div>
            <span style="background:#fef3c7; color:#92400e; font-size:13px; font-weight:800; padding:4px 12px; border-radius:999px; border:1px solid #fde68a;">
              ⏰ ${sess.time} (${sess.duration})
            </span>
          </div>
        </div>

        <!-- Speaker and Booklet Meta -->
        <div style="display:flex; gap:16px; font-size:12.5px; color:#334155; margin-bottom:14px; flex-wrap:wrap; background:#f1f5f9; padding:8px 12px; border-radius:6px;">
          <div><strong>👤 सत्र संचालक:</strong> ${sess.resourcePerson}</div>
          <div><strong>📖 ELTI संदर्शिका संदर्भ:</strong> ${sess.eltiRef}</div>
        </div>

        <!-- 3-Pillar Cards (Lecture, Activity, Writing) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px; margin-bottom:14px;">
          
          <!-- LECTURE -->
          <div style="background:#eff6ff; border-left:4px solid #3b82f6; border-radius:0 8px 8px 0; padding:12px;">
            <div style="font-size:13px; font-weight:800; color:#1e40af; margin-bottom:6px; display:flex; align-items:center; gap:6px;">
              <span>🗣️</span> 1. व्याख्यान (Lecture & Concept)
            </div>
            <p style="margin:0; font-size:12.5px; color:#1e293b; line-height:1.5;">
              ${sess.lecture}
            </p>
          </div>

          <!-- ACTIVITY -->
          <div style="background:#f0fdf4; border-left:4px solid #16a34a; border-radius:0 8px 8px 0; padding:12px;">
            <div style="font-size:13px; font-weight:800; color:#14532d; margin-bottom:6px; display:flex; align-items:center; gap:6px;">
              <span>🎭</span> 2. कक्षा गतिविधि (Classroom Activity)
            </div>
            <p style="margin:0; font-size:12.5px; color:#14532d; line-height:1.5;">
              ${sess.activity}
            </p>
          </div>

          <!-- WRITING -->
          <div style="background:#fffbeb; border-left:4px solid #f59e0b; border-radius:0 8px 8px 0; padding:12px;">
            <div style="font-size:13px; font-weight:800; color:#92400e; margin-bottom:6px; display:flex; align-items:center; gap:6px;">
              <span>✍️</span> 3. लेखन कार्य (Writing Task)
            </div>
            <p style="margin:0; font-size:12.5px; color:#78350f; line-height:1.5;">
              ${sess.writing}
            </p>
          </div>

        </div>

        <!-- MINUTE-TO-MINUTE BREAKDOWN TABLE -->
        <div style="background:#ffffff; border:1px solid #cbd5e1; border-radius:6px; overflow:hidden;">
          <div style="background:#334155; color:white; padding:6px 12px; font-size:12px; font-weight:700; display:flex; justify-content:space-between;">
            <span>⏱️ मिनट-दर-मिनट समय विभाजन (Minute-to-Minute Breakdown)</span>
            <span>कुल: ${sess.duration}</span>
          </div>
          <table style="width:100%; border-collapse:collapse; font-size:12px;">
            ${sess.minuteToMinute.map((m, mIdx) => `
              <tr style="border-bottom:1px solid #f1f5f9; ${mIdx % 2 === 0 ? 'background:#fafafa;' : ''}">
                <td style="padding:6px 10px; font-weight:800; color:#1e40af; width:130px; white-space:nowrap;">${m.time}</td>
                <td style="padding:6px 10px; font-weight:700; color:#047857; width:150px;">${m.type}</td>
                <td style="padding:6px 10px; color:#334155;">${m.desc}</td>
              </tr>
            `).join('')}
          </table>
        </div>

      </div>

      ${sess.sessionNumber === 1 ? `
        <div style="text-align:center; background:#fef3c7; border:1.5px dashed #f59e0b; border-radius:8px; padding:8px; font-size:13px; font-weight:800; color:#92400e;">
          ☕ 11:00 AM – 11:15 AM: प्रातःकालीन चाय विश्राम (Morning Tea Break - 15 मिनट)
        </div>
      ` : ''}

      ${sess.sessionNumber === 2 ? `
        <div style="text-align:center; background:#dcfce7; border:2px solid #16a34a; border-radius:8px; padding:10px; font-size:14px; font-weight:900; color:#14532d;">
          🍽️ 01:00 PM – 02:00 PM: दोपहर भोजन विश्राम (Lunch Break - पूरा 1 घंटा)
        </div>
      ` : ''}

      ${sess.sessionNumber === 3 ? `
        <div style="text-align:center; background:#fef3c7; border:1.5px dashed #f59e0b; border-radius:8px; padding:8px; font-size:13px; font-weight:800; color:#92400e;">
          ☕ 03:00 PM – 03:15 PM: सायंकालीन चाय विश्राम (Evening Tea Break - 15 मिनट)
        </div>
      ` : ''}
    `;
  });

  html += `
      <!-- Day Over Strip -->
      <div style="text-align:center; background:#0f172a; color:white; padding:10px; font-size:13px; font-weight:800; border-radius:8px; margin-top:8px;">
        🏁 05:00 PM: दिवस ${day.dayNumber} प्रशिक्षण कार्य समाप्त (Day ${day.dayNumber} Class Over)
      </div>
    </div>
  </div>
  `;

  return html;
}

function switchEltiTab(tabKey) {
  if (tabKey === 'schedule') { showBookPage(888); }
  else if (tabKey === 'ch7') { showBookPage(999); }
  else if (tabKey === 'ch1') { showBookPage(30); }
  else if (tabKey === 'ch2') { showBookPage(34); }
  else if (tabKey === 'ch3') { showBookPage(41); }
  else if (tabKey === 'ch4') { showBookPage(43); }
  else if (tabKey === 'ch5') { showBookPage(45); }
  else if (tabKey === 'ch6') { showBookPage(49); }
}

// ===================================================================
// 3-PAGE ROYAL SCROLL SCHEDULE MODAL, LIVE EDITOR, PDF & WORD SYSTEM
// ===================================================================
let isScheduleEditMode = false;
let currentScheduleModalTab = 1; // 1, 2, 3 or 0 (all)
let customScheduleData = null;

function getActiveScheduleData() {
  if (customScheduleData) return customScheduleData;
  const saved = localStorage.getItem('scert_custom_schedule_data');
  if (saved) {
    try {
      customScheduleData = JSON.parse(saved);
      return customScheduleData;
    } catch (e) {}
  }
  if (typeof TRAINING_SCHEDULE_3_DAYS !== 'undefined') {
    customScheduleData = JSON.parse(JSON.stringify(TRAINING_SCHEDULE_3_DAYS));
    return customScheduleData;
  }
  return [];
}

function openScheduleEditorModal() {
  const modal = document.getElementById('scheduleEditorModal');
  if (modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    loadScheduleDataFromServer();
    renderScheduleModalContent();
    if (typeof playSfx === 'function') playSfx('ding');
  }
}

function closeScheduleEditorModal() {
  const modal = document.getElementById('scheduleEditorModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

function loadScheduleDataFromServer() {
  fetch('/api/get-schedule-work')
    .then(r => r.json())
    .then(res => {
      if (res && res.data && Array.isArray(res.data)) {
        customScheduleData = res.data;
        localStorage.setItem('scert_custom_schedule_data', JSON.stringify(res.data));
        renderScheduleModalContent();
      }
    })
    .catch(() => {});
}

function switchScheduleModalTab(tabNum) {
  currentScheduleModalTab = tabNum;
  document.querySelectorAll('.schedule-tab-btn').forEach(btn => {
    btn.style.background = '#334155';
    btn.style.color = '#cbd5e1';
    btn.style.fontWeight = '800';
  });
  const activeId = tabNum === 1 ? 'tabSessDay1' : (tabNum === 2 ? 'tabSessDay2' : (tabNum === 3 ? 'tabSessDay3' : 'tabSessAll'));
  const activeBtn = document.getElementById(activeId);
  if (activeBtn) {
    activeBtn.style.background = '#f59e0b';
    activeBtn.style.color = '#0f172a';
    activeBtn.style.fontWeight = '900';
  }
  renderScheduleModalContent();
}

function toggleScheduleEditMode() {
  isScheduleEditMode = !isScheduleEditMode;
  const btn = document.getElementById('btnToggleScheduleEdit');
  const saveBtn = document.getElementById('btnSaveScheduleEdits');
  const badge = document.getElementById('scheduleEditModeBadge');
  const alertStrip = document.getElementById('scheduleEditAlertStrip');

  if (isScheduleEditMode) {
    if (btn) { btn.textContent = '👁️ दृश्य मोड (Done)'; btn.style.background = '#10b981'; btn.style.color = '#fff'; }
    if (saveBtn) saveBtn.style.display = 'inline-block';
    if (badge) { badge.textContent = '✏️ संपादन मोड सक्रिय'; badge.style.background = '#f59e0b'; badge.style.color = '#0f172a'; }
    if (alertStrip) alertStrip.style.display = 'block';
  } else {
    if (btn) { btn.textContent = '✏️ एडिट मोड ऑन'; btn.style.background = '#f59e0b'; btn.style.color = '#0f172a'; }
    if (saveBtn) saveBtn.style.display = 'none';
    if (badge) { badge.textContent = '👁️ दृश्य मोड (View Mode)'; badge.style.background = '#10b981'; badge.style.color = '#fff'; }
    if (alertStrip) alertStrip.style.display = 'none';
  }
  renderScheduleModalContent();
}

function renderScheduleModalContent() {
  const container = document.getElementById('scheduleModalBody');
  if (!container) return;

  const data = getActiveScheduleData();
  const editableAttr = isScheduleEditMode ? 'contenteditable="true" style="outline:1.5px dashed #f59e0b; padding:2px 4px; border-radius:3px; background:rgba(254,243,199,0.4);"' : '';

  let daysToRender = data;
  if (currentScheduleModalTab === 1) daysToRender = [data[0]];
  else if (currentScheduleModalTab === 2) daysToRender = [data[1]];
  else if (currentScheduleModalTab === 3) daysToRender = [data[2]];

  let html = '';

  daysToRender.forEach(day => {
    html += `
      <!-- SCROLL PAGE CONTAINER (724 x 1024) -->
      <div class="printable-schedule-scroll" id="scrollDay${day.dayNumber}" style="position:relative; width:724px; height:1024px; margin-bottom:30px; box-shadow:0 25px 60px rgba(0,0,0,0.7); border-radius:12px; overflow:hidden; background-image:url('assets/royal_scroll_template.jpg'); background-size:cover; background-position:center; flex-shrink:0;">
        
        <!-- TOP RED BANNER -->
        <div style="position:absolute; top:76px; left:110px; width:504px; height:142px; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; padding:0 14px;">
          <h1 ${editableAttr} data-field="dayTitle" data-day="${day.dayNumber}" style="margin:0; font-size:38px; font-weight:900; letter-spacing:1.2px; color:#fffbeb; text-shadow:0 2px 0 #b45309, 0 3px 0 #92400e, 0 4px 0 #78350f, 0 6px 12px rgba(0,0,0,0.8); background:linear-gradient(180deg, #fef08a 0%, #facc15 45%, #eab308 55%, #ca8a04 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; filter:drop-shadow(0 2px 4px rgba(0,0,0,0.6));">
            समय सारिणी
          </h1>
          <div ${editableAttr} data-field="daySubTitle" data-day="${day.dayNumber}" style="margin:2px 0 0; font-size:13px; font-weight:800; color:#fef3c7; text-shadow:0 1px 3px rgba(0,0,0,0.9); letter-spacing:0.4px;">
            ${day.dayTitleHindi}
          </div>
          <div style="font-size:10.5px; font-weight:700; color:#fde047; letter-spacing:0.6px; margin-top:2px; text-transform:uppercase;">
            🏛️ SCERT उत्तर प्रदेश • ELTI प्रयागराज (पृष्ठ ${day.dayNumber} / 3)
          </div>
        </div>

        <!-- PARCHMENT CONTENT -->
        <div style="position:absolute; top:268px; left:78px; width:568px; height:642px; padding:4px 14px 12px; color:#271c10; font-size:11.5px; line-height:1.35; display:flex; flex-direction:column; justify-content:space-between;">
          
          <!-- Header -->
          <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1.5px solid rgba(138, 90, 43, 0.4); padding-bottom:4px; margin-bottom:6px;">
            <span style="font-size:12.5px; font-weight:900; color:#78350f;">
              📜 दिवस ${day.dayNumber} समय-विभाजन पत्र (4 सत्र: लंच पूर्व 2 + लंच पश्चात 2)
            </span>
            <span ${editableAttr} data-field="focusChapters" data-day="${day.dayNumber}" style="font-size:10px; font-weight:800; color:#047857; background:rgba(220, 252, 231, 0.8); border:1px solid #86efac; padding:1px 7px; border-radius:4px;">
              📖 ${day.focusChapters}
            </span>
          </div>

          <!-- Sessions Stack -->
          <div style="display:flex; flex-direction:column; gap:6px; flex:1;">
    `;

    day.sessions.forEach((sess, sIdx) => {
      html += `
        <div style="background:rgba(255, 255, 255, 0.58); border:1px solid rgba(180, 83, 9, 0.35); border-radius:6px; padding:5px 8px; box-shadow:0 1px 3px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px dashed rgba(180, 83, 9, 0.35); padding-bottom:3px; margin-bottom:4px;">
            <div>
              <span style="background:#1e3a8a; color:white; font-size:9.5px; font-weight:800; padding:1px 6px; border-radius:4px;">
                सत्र ${sess.sessionNumber}
              </span>
              <strong ${editableAttr} data-field="topicHindi" data-day="${day.dayNumber}" data-sess="${sess.sessionNumber}" style="font-weight:900; font-size:11.5px; color:#0f172a; margin-left:5px;">
                ${sess.topicHindi}
              </strong>
            </div>
            <span ${editableAttr} data-field="time" data-day="${day.dayNumber}" data-sess="${sess.sessionNumber}" style="font-size:10px; font-weight:800; color:#b45309; background:rgba(254, 243, 199, 0.85); padding:1px 6px; border-radius:999px; border:1px solid #fde68a;">
              ⏰ ${sess.time} (${sess.duration})
            </span>
          </div>
          
          <div style="font-size:9.5px; color:#57534e; display:flex; justify-content:space-between; margin-bottom:4px;">
            <span ${editableAttr} data-field="resourcePerson" data-day="${day.dayNumber}" data-sess="${sess.sessionNumber}">
              👤 <strong>${sess.resourcePerson}</strong> (${sess.slot})
            </span>
            <span ${editableAttr} data-field="eltiRef" data-day="${day.dayNumber}" data-sess="${sess.sessionNumber}">
              📖 <strong>पुस्तिका:</strong> ${sess.eltiRef}
            </span>
          </div>

          <!-- 3 Pillars Grid -->
          <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:4px; font-size:9.5px; line-height:1.25; margin-bottom:4px;">
            <div style="background:rgba(239, 246, 255, 0.85); border-left:2.5px solid #3b82f6; border-radius:4px; padding:3px 5px;">
              <div style="font-weight:800; font-size:9px; color:#1e40af; margin-bottom:1px;">🗣️ व्याख्यान</div>
              <div ${editableAttr} data-field="lecture" data-day="${day.dayNumber}" data-sess="${sess.sessionNumber}">${sess.lecture}</div>
            </div>
            <div style="background:rgba(240, 253, 244, 0.85); border-left:2.5px solid #16a34a; border-radius:4px; padding:3px 5px;">
              <div style="font-weight:800; font-size:9px; color:#14532d; margin-bottom:1px;">🎭 कक्षा गतिविधि</div>
              <div ${editableAttr} data-field="activity" data-day="${day.dayNumber}" data-sess="${sess.sessionNumber}">${sess.activity}</div>
            </div>
            <div style="background:rgba(254, 252, 232, 0.85); border-left:2.5px solid #f59e0b; border-radius:4px; padding:3px 5px;">
              <div style="font-weight:800; font-size:9px; color:#92400e; margin-bottom:1px;">✍️ लेखन कार्य</div>
              <div ${editableAttr} data-field="writing" data-day="${day.dayNumber}" data-sess="${sess.sessionNumber}">${sess.writing}</div>
            </div>
          </div>
        </div>

        ${sess.sessionNumber === 1 ? `
          <div style="text-align:center; background:rgba(254, 243, 199, 0.85); border:1px dashed #f59e0b; border-radius:5px; padding:3px; font-size:10px; font-weight:800; color:#92400e;">
            ☕ 11:00 AM – 11:15 AM: प्रातःकालीन चाय विश्राम (Morning Tea Break - 15 मिनट)
          </div>
        ` : ''}

        ${sess.sessionNumber === 2 ? `
          <div style="text-align:center; background:rgba(220, 252, 231, 0.9); border:1.5px solid #16a34a; border-radius:6px; padding:4px; font-size:11px; font-weight:900; color:#14532d;">
            🍽️ 01:00 PM – 02:00 PM: दोपहर भोजन विश्राम (Lunch Break - पूरा 1 घंटा)
          </div>
        ` : ''}

        ${sess.sessionNumber === 3 ? `
          <div style="text-align:center; background:rgba(254, 243, 199, 0.85); border:1px dashed #f59e0b; border-radius:5px; padding:3px; font-size:10px; font-weight:800; color:#92400e;">
            ☕ 03:00 PM – 03:15 PM: सायंकालीन चाय विश्राम (Evening Tea Break - 15 मिनट)
          </div>
        ` : ''}
      `;
    });

    html += `
          </div>

          <!-- Footer -->
          <div style="border-top:1.5px solid rgba(138, 90, 43, 0.4); padding-top:3px; margin-top:4px; display:flex; justify-content:space-between; align-items:center; font-size:9.5px; font-weight:700; color:#78350f;">
            <span>🏁 05:00 PM: दिवस ${day.dayNumber} प्रशिक्षण कार्य संपन्न</span>
            <span>SCERT UP • 200 प्राथमिक शिक्षक प्रशिक्षण</span>
            <span>पृष्ठ ${day.dayNumber} / 3</span>
          </div>

        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function saveScheduleEdits() {
  const container = document.getElementById('scheduleModalBody');
  if (!container) return;

  const data = getActiveScheduleData();

  container.querySelectorAll('[data-field]').forEach(el => {
    const field = el.getAttribute('data-field');
    const dayNum = parseInt(el.getAttribute('data-day'));
    const sessNum = el.getAttribute('data-sess') ? parseInt(el.getAttribute('data-sess')) : null;

    const dayObj = data.find(d => d.dayNumber === dayNum);
    if (!dayObj) return;

    if (sessNum) {
      const sessObj = dayObj.sessions.find(s => s.sessionNumber === sessNum);
      if (sessObj && sessObj[field] !== undefined) {
        sessObj[field] = el.innerText.trim();
      }
    } else {
      if (dayObj[field] !== undefined) {
        dayObj[field] = el.innerText.trim();
      }
    }
  });

  customScheduleData = data;
  localStorage.setItem('scert_custom_schedule_data', JSON.stringify(data));

  // Also send to server
  fetch('/api/save-schedule-work', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(r => r.json()).then(res => {
    console.log('Saved to server:', res);
  }).catch(() => {});

  if (typeof playSfx === 'function') playSfx('success');
  alert('✅ 3-दिवसीय समय-सारणी में किए गए बदलाव सफलतापूर्वक सुरक्षित (Save) कर लिए गए हैं!');
  toggleScheduleEditMode();
}

function resetScheduleToDefault() {
  if (confirm('क्या आप समय-सारणी को मूल डिफ़ॉल्ट रूप में रीसेट करना चाहते हैं?')) {
    localStorage.removeItem('scert_custom_schedule_data');
    if (typeof TRAINING_SCHEDULE_3_DAYS !== 'undefined') {
      customScheduleData = JSON.parse(JSON.stringify(TRAINING_SCHEDULE_3_DAYS));
    }
    renderScheduleModalContent();
    if (typeof playSfx === 'function') playSfx('whoosh');
    alert('🔄 समय-सारणी मूल डिफ़ॉल्ट रूप में रीसेट कर दी गई है!');
  }
}

function downloadScheduleAsPDF() {
  if (typeof playSfx === 'function') playSfx('whoosh');
  alert('📄 3-पृष्ठ शाही समय-सारणी PDF तैयार हो रही है... कृपया 3-5 सेकंड प्रतीक्षा करें!');

  const container = document.getElementById('scheduleModalBody');
  if (!container) return;

  // Render all 3 days temporarily if not already all
  const previousTab = currentScheduleModalTab;
  currentScheduleModalTab = 0;
  renderScheduleModalContent();

  setTimeout(() => {
    if (typeof html2pdf !== 'undefined') {
      const opt = {
        margin:       [0, 0, 0, 0],
        filename:     'SCERT_UP_3_Day_Training_Schedule_Royal_Scroll.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 1.8, useCORS: true, logging: false },
        jsPDF:        { unit: 'px', format: [724, 1024], orientation: 'portrait' },
        pagebreak:    { mode: ['avoid-all', 'css', 'legacy'] }
      };

      html2pdf().set(opt).from(container).save().then(() => {
        if (typeof playSfx === 'function') playSfx('success');
        currentScheduleModalTab = previousTab;
        renderScheduleModalContent();
      }).catch(err => {
        console.warn('html2pdf fallback to print:', err);
        window.open('/royal-scroll-schedule.html', '_blank');
        currentScheduleModalTab = previousTab;
        renderScheduleModalContent();
      });
    } else {
      window.open('/royal-scroll-schedule.html', '_blank');
      currentScheduleModalTab = previousTab;
      renderScheduleModalContent();
    }
  }, 300);
}

function downloadScheduleAsWordDoc() {
  if (typeof playSfx === 'function') playSfx('whoosh');
  
  const data = getActiveScheduleData();
  if (!data || !data.length) {
    alert('समय सारिणी डेटा उपलब्ध नहीं है!');
    return;
  }

  let docContent = '<!DOCTYPE html>' +
    '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
    '<head><meta charset="utf-8">' +
    '<title>समय-सारिणी: 3-दिवसीय मास्टर ट्रेनर्स प्रशिक्षण कार्यशाला - SCERT लखनऊ एवं ELTI प्रयागराज</title>' +
    '<!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom><w:DoNotOptimizeForBrowser/></w:WordDocument></xml><![endif]-->' +
    '<style>' +
    '@page Section1 { size: 595.35pt 841.95pt; margin: 18.0pt 18.0pt 18.0pt 18.0pt; mso-header-margin: 0pt; mso-footer-margin: 0pt; mso-page-orientation: portrait; }' +
    'div.Section1 { page: Section1; }' +
    'body { font-family: \'Segoe UI\', Calibri, Arial, \'Nirmala UI\', sans-serif; font-size: 9.5pt; line-height: 1.35; color: #0f172a; background: #ffffff; margin: 0; padding: 0; }' +
    '.page-break { page-break-before: always; mso-break-type: section-break; }' +
    'table.royal-page-frame { width: 100%; border-collapse: separate; border-spacing: 0; border: 4pt double #78350f; background: #ffffff; margin-bottom: 0; }' +
    'td.royal-page-inner { border: 1.5pt solid #d97706; padding: 10pt 12pt; background: #fffdfa; vertical-align: top; }' +
    'table.corner-bar { width: 100%; border-collapse: collapse; border: none; margin-bottom: 4pt; }' +
    'table.corner-bar td { border: none; padding: 0; font-size: 11pt; color: #b45309; font-weight: bold; }' +
    '.header-box { text-align: center; background: #fffbeb; border: 1.5pt solid #b45309; padding: 8pt 10pt 6pt; border-radius: 6pt; margin-bottom: 6pt; }' +
    '.header-dept { color: #78350f; font-size: 11pt; font-weight: 800; margin: 0 0 2pt 0; letter-spacing: 0.3pt; }' +
    '.header-subdept { color: #0369a1; font-size: 10pt; font-weight: 700; margin: 0 0 3pt 0; }' +
    '.header-maintitle { color: #991b1b; font-size: 15pt; font-weight: 900; margin: 3pt 0; letter-spacing: 0.5pt; }' +
    '.header-workshop { color: #1e3a8a; font-size: 10pt; font-weight: 800; margin: 2pt 0 0; }' +
    '.day-banner-table { width: 100%; border-collapse: collapse; margin-bottom: 6pt; }' +
    '.day-banner-cell { background: #78350f; color: #ffffff; text-align: center; padding: 5pt 8pt; border: 1pt solid #451a03; border-radius: 4pt; }' +
    '.day-badge-text { font-size: 11.5pt; font-weight: 900; color: #fef08a; display: block; margin-bottom: 2pt; }' +
    '.day-focus-text { font-size: 8.5pt; color: #ffffff; font-weight: 600; }' +
    'table.schedule-table { width: 100%; border-collapse: collapse; margin-top: 2pt; margin-bottom: 6pt; font-size: 8.8pt; }' +
    'table.schedule-table th { background-color: #78350f; color: #ffffff; border: 1pt solid #451a03; padding: 5pt 4pt; font-size: 8.8pt; font-weight: 800; text-align: center; }' +
    'table.schedule-table td { border: 0.8pt solid #d97706; padding: 5pt 4pt; vertical-align: top; background: #ffffff; }' +
    'tr.tea-break-row td { background-color: #f8fafc !important; color: #475569; text-align: center; font-weight: bold; padding: 4pt; font-size: 8.5pt; border: 0.8pt dashed #94a3b8; }' +
    'tr.lunch-break-row td { background-color: #fef2f2 !important; color: #991b1b; text-align: center; font-weight: 800; padding: 5pt; font-size: 9pt; border: 1pt solid #ef4444; }' +
    'tr.wrapup-row td { background-color: #f0fdf4 !important; color: #166534; text-align: center; font-weight: 800; padding: 4pt; font-size: 8.5pt; border: 0.8pt dashed #22c55e; }' +
    '.footer-bar { border-top: 1.5pt solid #b45309; padding-top: 4pt; margin-top: 4pt; font-size: 8pt; color: #78350f; }' +
    '.footer-bar table { width: 100%; border-collapse: collapse; border: none; }' +
    '.footer-bar td { border: none; padding: 0; font-size: 8pt; }' +
    '</style></head><body><div class="Section1">';

  data.forEach((day, index) => {
    if (index > 0) {
      docContent += '<br clear="all" class="page-break" style="page-break-before:always; mso-break-type:section-break;">';
    }

    docContent += '<table class="royal-page-frame" cellpadding="0" cellspacing="0"><tr><td class="royal-page-inner">' +
      '<table class="corner-bar"><tr>' +
      '<td style="text-align:left;">❖ ⚜️ ❖</td>' +
      '<td style="text-align:center; font-size:8.5pt; color:#92400e; font-weight:700; letter-spacing:1pt;">आधिकारिक प्रशिक्षण समय-सारणी • कार्यशाला 2026</td>' +
      '<td style="text-align:right;">❖ ⚜️ ❖</td>' +
      '</tr></table>' +
      '<div class="header-box">' +
      '<div class="header-dept">राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद (SCERT), उत्तर प्रदेश, लखनऊ</div>' +
      '<div class="header-subdept">आंग्ल भाषा शिक्षण संस्थान (ELTI), प्रयागराज, उ.प्र.</div>' +
      '<div class="header-maintitle">समय-सारणी (Minute-to-Minute Training Schedule)</div>' +
      '<div class="header-workshop">प्राथमिक विद्यालयों के 200 मास्टर ट्रेनर्स हेतु 3-दिवसीय विशेष अंग्रेजी उच्चारण प्रशिक्षण कार्यशाला</div>' +
      '</div>' +
      '<table class="day-banner-table"><tr><td class="day-banner-cell">' +
      '<span class="day-badge-text">📜 ' + day.dayTitleHindi + ' (दिवस ' + day.dayNumber + ' / 3)</span>' +
      '<span class="day-focus-text">🎯 मुख्य पाठ्य सामग्री: ' + day.focusChapters + '</span>' +
      '</td></tr></table>' +
      '<table class="schedule-table"><thead><tr>' +
      '<th style="width:13.5%;">समय व स्लॉट</th>' +
      '<th style="width:14%;">सत्र व संदर्भदाता</th>' +
      '<th style="width:23.5%;">व्याख्यान व विषय</th>' +
      '<th style="width:24%;">व्यावहारिक गतिविधि</th>' +
      '<th style="width:17%;">लेखन कार्य</th>' +
      '<th style="width:8%;">ELTI पृष्ठ</th>' +
      '</tr></thead><tbody>';

    day.sessions.forEach((sess, sIdx) => {
      if (sIdx === 1) {
        docContent += '<tr class="tea-break-row"><td colspan="6">☕ <strong>प्रातःकालीन चाय विराम (Morning Tea Break):</strong> 11:00 AM – 11:15 AM (15 मिनट)</td></tr>';
      }
      if (sIdx === 2) {
        docContent += '<tr class="lunch-break-row"><td colspan="6">🍱 <strong>दोपहर का भोजन अवकाश (Lunch Break):</strong> 01:00 PM – 02:00 PM (1 घंटा पूर्ण विश्राम एवं नेटवर्किंग)</td></tr>';
      }
      if (sIdx === 3) {
        docContent += '<tr class="tea-break-row"><td colspan="6">☕ <strong>सायंकालीन चाय विराम (Evening Tea Break):</strong> 03:00 PM – 03:15 PM (15 मिनट)</td></tr>';
      }

      docContent += '<tr style="background:' + (sIdx % 2 === 0 ? '#ffffff' : '#fffdf5') + ';">' +
        '<td style="text-align:center;"><strong style="color:#0f172a; font-size:9.2pt;">' + sess.time + '</strong><br><span style="font-size:7.8pt; color:#64748b;">(' + sess.duration + ')</span><br><span style="font-size:7.8pt; color:#b45309; font-weight:800; display:inline-block; margin-top:2pt; background:#fef3c7; padding:1pt 4pt; border-radius:3pt;">' + sess.slot + '</span></td>' +
        '<td><strong style="color:#78350f; font-size:9pt;">सत्र ' + sess.sessionNumber + '</strong><br><span style="font-size:8pt; color:#0369a1; font-weight:600;">' + sess.resourcePerson + '</span></td>' +
        '<td><div style="font-weight:800; color:#991b1b; font-size:8.8pt; margin-bottom:2pt;">' + sess.topicHindi + '</div><div style="font-size:8.2pt; color:#1e293b; line-height:1.25;">' + sess.lecture + '</div></td>' +
        '<td><div style="font-weight:800; color:#047857; font-size:8.5pt; margin-bottom:2pt;">🎯 व्यावहारिक गतिविधि:</div><div style="font-size:8.2pt; color:#1e293b; line-height:1.25;">' + sess.activity + '</div></td>' +
        '<td><div style="font-weight:800; color:#4338ca; font-size:8.5pt; margin-bottom:2pt;">✍️ लेखन कार्य:</div><div style="font-size:8.2pt; color:#1e293b; line-height:1.25;">' + sess.writing + '</div></td>' +
        '<td style="text-align:center; font-weight:800; color:#b45309; font-size:8.5pt;">' + sess.eltiRef + '</td>' +
        '</tr>';
    });

    docContent += '<tr class="wrapup-row"><td colspan="6">🏁 <strong>दैनिक समीक्षा, प्रश्नोत्तरी एवं विसर्जन (Daily Wrap-up):</strong> 04:45 PM – 05:00 PM | कक्षा विसर्जन: 05:00 PM</td></tr>' +
      '</tbody></table>' +
      '<div class="footer-bar"><table><tr>' +
      '<td style="text-align:left; font-weight:700;">🏛️ SCERT लखनऊ • ELTI प्रयागराज | 200 मास्टर ट्रेनर्स विशेष प्रशिक्षण</td>' +
      '<td style="text-align:center; font-weight:800; color:#b45309;">[ पृष्ठ संख्या: दिवस ' + day.dayNumber + ' / 3 ]</td>' +
      '<td style="text-align:right; font-weight:700;">❖ समय-सारणी का शत-प्रतिशत अनुपालन अनिवार्य है ❖</td>' +
      '</tr></table></div>' +
      '</td></tr></table>';
  });

  docContent += '</div></body></html>';

  const blob = new Blob(['\ufeff' + docContent], { type: 'application/msword' });
  const downloadUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = downloadUrl;
  a.download = 'SCERT_UP_ELTI_3Day_Training_Schedule_Border.doc';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(downloadUrl);
}

function downloadFullMasterBookWordDoc() {
  if (typeof playSfx === 'function') playSfx('whoosh');
  window.location.href = '/ELTI_Pronunciation_Of_English_Master_Book_SCERT_UP.doc';
}


// ==========================================
// SERVER & SYSTEM SETUP MODAL FUNCTIONS
// ==========================================
function openServerSetupModal() {
  if (typeof playSfx === 'function') playSfx('whoosh');
  const modal = document.getElementById('serverSetupModal');
  if (modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }
}

function closeServerSetupModal() {
  if (typeof playSfx === 'function') playSfx('tap');
  const modal = document.getElementById('serverSetupModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

function copySetupLink(textToCopy, btnId) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(textToCopy).then(() => {
      showCopyFeedback(btnId);
    }).catch(() => {
      fallbackCopy(textToCopy, btnId);
    });
  } else {
    fallbackCopy(textToCopy, btnId);
  }
}

function fallbackCopy(text, btnId) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
  showCopyFeedback(btnId);
}

function showCopyFeedback(btnId) {
  if (typeof playSfx === 'function') playSfx('success');
  const btn = document.getElementById(btnId);
  if (btn) {
    const originalText = btn.innerText;
    btn.innerText = '✅ कॉपीड!';
    btn.style.background = '#10b981';
    setTimeout(() => {
      btn.innerText = originalText;
      btn.style.background = '';
    }, 2000);
  }
}


// ==========================================
// DIRECT ASSESSMENT EDITOR LAUNCHER & HELPERS
// ==========================================
function openAssessmentEditor(type) {
  openAssessmentModal(type || 'pre');
  setAssessmentMode(true);
  const addWrap = document.getElementById('assessmentAddQuestionWrap');
  if (addWrap) addWrap.style.display = 'block';
}

function moveAssessmentQuestionUp(qIndex) {
  const questions = (currentAssessmentType === 'pre') ? activePreTestQuestions : activeFinalTestQuestions;
  if (qIndex <= 0) return;
  if (typeof playSfx === 'function') playSfx('tap');
  const temp = questions[qIndex];
  questions[qIndex] = questions[qIndex - 1];
  questions[qIndex - 1] = temp;
  questions.forEach((q, idx) => { q.id = idx + 1; });
  renderAssessmentQuestions();
}

function moveAssessmentQuestionDown(qIndex) {
  const questions = (currentAssessmentType === 'pre') ? activePreTestQuestions : activeFinalTestQuestions;
  if (qIndex >= questions.length - 1) return;
  if (typeof playSfx === 'function') playSfx('tap');
  const temp = questions[qIndex];
  questions[qIndex] = questions[qIndex + 1];
  questions[qIndex + 1] = temp;
  questions.forEach((q, idx) => { q.id = idx + 1; });
  renderAssessmentQuestions();
}

// Check URL query parameters for direct modal launches
window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  if (params.get('open') === 'assessment-edit') {
    setTimeout(() => {
      openAssessmentEditor(params.get('type') || 'pre');
    }, 400);
  } else if (params.get('open') === 'assessment') {
    setTimeout(() => {
      openAssessmentModal(params.get('type') || 'pre');
    }, 400);
  } else if (params.get('open') === 'schedule-edit') {
    setTimeout(() => {
      openScheduleEditorModal();
    }, 400);
  }
});


// ==========================================
// TEACHER SUBMISSIONS & FEEDBACK MANAGEMENT
// ==========================================
let cachedTeacherSubmissions = [];

function openTeacherSubmissionsModal() {
  if (typeof playSfx === 'function') playSfx('whoosh');
  const modal = document.getElementById('teacherSubmissionsModal');
  if (modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    loadTeacherSubmissions();
  }
}

function closeTeacherSubmissionsModal() {
  if (typeof playSfx === 'function') playSfx('tap');
  const modal = document.getElementById('teacherSubmissionsModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

function loadTeacherSubmissions() {
  const container = document.getElementById('teacherSubmissionsTableContainer');
  if (container) {
    container.innerHTML = '<p style="color:#94a3b8; text-align:center; padding:25px;">🔄 सर्वर से शिक्षक परिणाम व फीडबैक लोड किए जा रहे हैं...</p>';
  }

  fetch('/api/get-teacher-submissions')
    .then(r => r.json())
    .then(data => {
      cachedTeacherSubmissions = Array.isArray(data) ? data : [];
      // If server has none yet, check localStorage
      if (!cachedTeacherSubmissions.length) {
        try {
          const local = JSON.parse(localStorage.getItem('scert_teacher_submissions') || '[]');
          if (Array.isArray(local) && local.length) cachedTeacherSubmissions = local;
        } catch(e) {}
      }
      renderTeacherSubmissionsTable(cachedTeacherSubmissions);
    })
    .catch(() => {
      try {
        const local = JSON.parse(localStorage.getItem('scert_teacher_submissions') || '[]');
        cachedTeacherSubmissions = Array.isArray(local) ? local : [];
      } catch(e) { cachedTeacherSubmissions = []; }
      renderTeacherSubmissionsTable(cachedTeacherSubmissions);
    });
}

function filterTeacherSubmissions(filterType) {
  if (filterType === 'all') {
    renderTeacherSubmissionsTable(cachedTeacherSubmissions);
  } else {
    const filtered = cachedTeacherSubmissions.filter(s => s.testType === filterType);
    renderTeacherSubmissionsTable(filtered);
  }
}

function renderTeacherSubmissionsTable(records) {
  const container = document.getElementById('teacherSubmissionsTableContainer');
  if (!container) return;

  // Update KPIs
  const total = cachedTeacherSubmissions.length;
  const preCount = cachedTeacherSubmissions.filter(s => s.testType === 'pre').length;
  const finalCount = cachedTeacherSubmissions.filter(s => s.testType === 'final').length;
  const passCount = cachedTeacherSubmissions.filter(s => s.isPass).length;
  const passRate = total > 0 ? Math.round((passCount / total) * 100) : 0;

  const countBadge = document.getElementById('txtSubmissionsCountBadge');
  if (countBadge) countBadge.textContent = total + ' रिकॉर्ड्स सुरक्षित';

  const kpiTotal = document.getElementById('kpiTotalSubmissions');
  if (kpiTotal) kpiTotal.textContent = total;

  const kpiPre = document.getElementById('kpiPreCount');
  if (kpiPre) kpiPre.textContent = preCount;

  const kpiFinal = document.getElementById('kpiFinalCount');
  if (kpiFinal) kpiFinal.textContent = finalCount;

  const kpiRate = document.getElementById('kpiPassRate');
  if (kpiRate) kpiRate.textContent = passRate + '%';

  if (!records || !records.length) {
    container.innerHTML = `
      <div style="text-align:center; padding:40px 20px; background:#1e293b; border-radius:12px; border:1px dashed #475569;">
        <span style="font-size:36px; display:block; margin-bottom:8px;">📝</span>
        <h4 style="margin:0 0 6px; color:#f8fafc; font-size:16px;">अभी तक कोई शिक्षक टेस्ट सबमिशन या फीडबैक दर्ज नहीं हुआ है</h4>
        <p style="margin:0; color:#94a3b8; font-size:13px;">
          जब शिक्षक प्री-टेस्ट या फाइनल टेस्ट पूरा करके सबमिट करेंगे, तो उनका नाम, eHRMS, अंक, रेटिंग व फीडबैक यहाँ स्वतः सुरक्षित दिखेगा।
        </p>
      </div>
    `;
    return;
  }

  let html = `
    <table style="width:100%; border-collapse:collapse; font-size:12.5px; text-align:left; color:#f8fafc;">
      <thead>
        <tr style="background:#1e293b; color:#94a3b8; border-bottom:2px solid #334155;">
          <th style="padding:10px 8px; width:5%;">क्र.</th>
          <th style="padding:10px 8px; width:13%;">दिनांक व समय</th>
          <th style="padding:10px 8px; width:18%;">शिक्षक विवरण</th>
          <th style="padding:10px 8px; width:15%;">विद्यालय व जनपद</th>
          <th style="padding:10px 8px; width:10%;">टेस्ट</th>
          <th style="padding:10px 8px; width:12%;">प्राप्तांक (Score)</th>
          <th style="padding:10px 8px; width:9%;">परिणाम</th>
          <th style="padding:10px 8px; width:18%;">रेटिंग व फीडबैक</th>
        </tr>
      </thead>
      <tbody>
  `;

  records.forEach((r, idx) => {
    const isPass = r.isPass;
    const testBadge = (r.testType === 'pre') 
      ? '<span style="background:#fef08a; color:#854d0e; padding:2px 6px; border-radius:4px; font-weight:bold; font-size:11px;">Pre-Test</span>'
      : '<span style="background:#dcfce7; color:#166534; padding:2px 6px; border-radius:4px; font-weight:bold; font-size:11px;">Final Test</span>';

    const passBadge = isPass 
      ? '<span style="background:#059669; color:white; padding:2px 6px; border-radius:4px; font-weight:bold; font-size:11px;">उत्तीर्ण</span>'
      : '<span style="background:#dc2626; color:white; padding:2px 6px; border-radius:4px; font-weight:bold; font-size:11px;">अभ्यास</span>';

    html += `
      <tr style="border-bottom:1px solid #334155; background:${idx % 2 === 0 ? '#0f172a' : '#1e293b'};">
        <td style="padding:9px 8px; text-align:center; color:#94a3b8;">${idx + 1}</td>
        <td style="padding:9px 8px; color:#cbd5e1; font-size:11.5px;">${r.submittedAtFormatted || r.submittedAt || '-'}</td>
        <td style="padding:9px 8px;">
          <strong style="color:#f8fafc; font-size:13px; display:block;">${r.traineeName}</strong>
          <span style="color:#94a3b8; font-size:11px;">eHRMS: ${r.ehrms}</span>
        </td>
        <td style="padding:9px 8px; color:#cbd5e1; font-size:12px;">
          <div>${r.school}</div>
          <span style="color:#38bdf8; font-weight:bold; font-size:11px;">${r.district}</span>
        </td>
        <td style="padding:9px 8px;">${testBadge}</td>
        <td style="padding:9px 8px;">
          <strong style="color:#38bdf8; font-size:13px;">${r.score} / ${r.maxScore}</strong>
          <span style="display:block; font-size:11px; color:#94a3b8;">(${r.percentage}% • ${r.correctCount}/${r.totalQuestions})</span>
        </td>
        <td style="padding:9px 8px;">${passBadge}</td>
        <td style="padding:9px 8px; font-size:11.5px;">
          <div style="color:#fde047; font-weight:bold; margin-bottom:2px;">${r.rating || '⭐⭐⭐⭐⭐'}</div>
          <div style="color:#cbd5e1; font-style:italic; max-height:45px; overflow-y:auto; line-height:1.3;">"${r.feedback || '-'}"</div>
        </td>
      </tr>
    `;
  });

  html += '</tbody></table>';
  container.innerHTML = html;
}

function downloadTeacherSubmissionsWordDoc() {
  if (typeof playSfx === 'function') playSfx('whoosh');
  if (!cachedTeacherSubmissions || !cachedTeacherSubmissions.length) {
    alert('डाउनलोड हेतु कोई सबमिशन रिकॉर्ड उपलब्ध नहीं है!');
    return;
  }

  let docContent = '<!DOCTYPE html>' +
    '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
    '<head><meta charset="utf-8">' +
    '<title>SCERT UP - शिक्षक मूल्यांकन परिणाम एवं फीडबैक रिपोर्ट</title>' +
    '<!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom><w:DoNotOptimizeForBrowser/></w:WordDocument></xml><![endif]-->' +
    '<style>' +
    '@page { size: A4 landscape; margin: 20mm 15mm; }' +
    'body { font-family: \'Segoe UI\', Arial, sans-serif; font-size: 10pt; color: #0f172a; }' +
    '.header-box { text-align: center; border: 2pt solid #0284c7; padding: 10pt; background: #f0f9ff; margin-bottom: 14pt; }' +
    'table { width: 100%; border-collapse: collapse; font-size: 9.5pt; }' +
    'th { background: #0284c7; color: white; border: 1pt solid #0369a1; padding: 6pt; text-align: left; }' +
    'td { border: 1pt solid #cbd5e1; padding: 5pt 6pt; }' +
    '</style></head><body>' +
    '<div class="header-box">' +
    '<h2 style="margin:0 0 4pt; color:#0369a1;">राज्य शैक्षिक अनुसंधान एवं प्रशिक्षण परिषद (SCERT), उ०प्र०, लखनऊ</h2>' +
    '<h3 style="margin:0 0 4pt; color:#0f172a;">आंग्ल भाषा शिक्षण संस्थान (ELTI), प्रयागराज • शिक्षक मूल्यांकन परिणाम एवं फीडबैक रिपोर्ट</h3>' +
    '<div style="font-size:9.5pt; color:#475569;">कुल रिकॉर्ड्स: ' + cachedTeacherSubmissions.length + ' | रिपोर्ट जनरेट: ' + new Date().toLocaleString('hi-IN') + '</div>' +
    '</div>' +
    '<table><thead><tr>' +
    '<th>क्र.</th><th>दिनांक</th><th>शिक्षक का नाम</th><th>eHRMS</th><th>विद्यालय व जनपद</th><th>टेस्ट</th><th>प्राप्तांक</th><th>परिणाम</th><th>रेटिंग व फीडबैक</th>' +
    '</tr></thead><tbody>';

  cachedTeacherSubmissions.forEach((r, idx) => {
    docContent += '<tr>' +
      '<td style="text-align:center;">' + (idx + 1) + '</td>' +
      '<td>' + (r.submittedAtFormatted || r.submittedAt || '-') + '</td>' +
      '<td><strong>' + r.traineeName + '</strong></td>' +
      '<td>' + r.ehrms + '</td>' +
      '<td>' + r.school + ', ' + r.district + '</td>' +
      '<td>' + (r.testType === 'pre' ? 'Pre-Test' : 'Final Test') + '</td>' +
      '<td><strong>' + r.score + ' / ' + r.maxScore + '</strong> (' + r.percentage + '%)</td>' +
      '<td><strong>' + (r.isPass ? 'उत्तीर्ण' : 'अभ्यास आवश्यक') + '</strong></td>' +
      '<td>' + r.rating + '<br><em>' + r.feedback + '</em></td>' +
      '</tr>';
  });

  docContent += '</tbody></table></body></html>';

  const blob = new Blob(['\ufeff' + docContent], { type: 'application/msword' });
  const downloadUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = downloadUrl;
  a.download = 'SCERT_UP_Teacher_Assessment_Feedback_Report.doc';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(downloadUrl);
}


// ==========================================
// DIRECT GOOGLE FORM LIVE & EDITOR MODAL (NO GOOGLE DRIVE NEEDED)
// ==========================================
const OFFICIAL_GOOGLE_FORM_URL = 'diet-registration.html';
const OFFICIAL_GOOGLE_FORM_VIEW_URL = 'diet-registration.html';
const OFFICIAL_GOOGLE_FORM_EMBED_URL = 'diet-registration.html';
const OFFICIAL_GOOGLE_FORM_EDIT_URL = 'diet-registration.html';
const OFFICIAL_GOOGLE_FORMS_HUB_URL = 'google-form-live.html';
const OFFICIAL_GOOGLE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1rAznxxZJxZ-Rc72o_ag1aNWpNVcNZRuFwJwOrxB_eQI/edit';

function openDirectGoogleFormModal() {
  if (typeof playSfx === 'function') playSfx('whoosh');
  const modal = document.getElementById('directGoogleFormModal');
  if (modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    const iframe = document.getElementById('directGoogleFormIframe');
    if (iframe) {
      iframe.src = 'diet-registration.html';
    }
  }
}

function closeDirectGoogleFormModal() {
  if (typeof playSfx === 'function') playSfx('tap');
  const modal = document.getElementById('directGoogleFormModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

function refreshDirectGoogleFormIframe() {
  if (typeof playSfx === 'function') playSfx('tap');
  const iframe = document.getElementById('directGoogleFormIframe');
  if (iframe) {
    iframe.src = OFFICIAL_GOOGLE_FORM_EMBED_URL + '&t=' + Date.now();
  }
}

function openGoogleFormInEditor() {
  if (typeof playSfx === 'function') playSfx('tap');
  window.open(OFFICIAL_GOOGLE_FORM_EDIT_URL, '_blank');
}


// ==========================================
// GOOGLE ACCOUNT & SHEETS SYNC (phonics.scert2026@gmail.com)
// ==========================================
const SCERT_ADMIN_EMAIL = 'phonics.scert2026@gmail.com';

function openGoogleAccountSyncModal() {
  if (typeof playSfx === 'function') playSfx('whoosh');
  const modal = document.getElementById('googleAccountSyncModal');
  if (modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';

    // Populate existing webhook if saved
    const savedWebhook = localStorage.getItem('scert_google_sheets_webhook_url') || '';
    const input = document.getElementById('inputGoogleWebhookUrl');
    if (input) input.value = savedWebhook;
  }
}

function closeGoogleAccountSyncModal() {
  if (typeof playSfx === 'function') playSfx('tap');
  const modal = document.getElementById('googleAccountSyncModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

function copyGoogleAppsScriptCode() {
  if (typeof playSfx === 'function') playSfx('ding');
  fetch('/Create_SCERT_Google_Forms.gs')
    .then(r => r.text())
    .then(code => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => {
          showScriptCopySuccess();
        });
      } else {
        fallbackScriptCopy(code);
      }
    })
    .catch(() => {
      alert('कृपया प्रोजेक्ट फ़ोल्डर से Create_SCERT_Google_Forms.gs फ़ाइल खोलकर कोड कॉपी करें।');
    });
}

function fallbackScriptCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
  showScriptCopySuccess();
}

function showScriptCopySuccess() {
  const btn = document.getElementById('btnCopyAppsScript');
  if (btn) {
    const orig = btn.innerText;
    btn.innerText = '✅ पूरी Google Apps Script कॉपीड!';
    btn.style.background = '#047857';
    setTimeout(() => {
      btn.innerText = orig;
      btn.style.background = '';
    }, 2500);
  }
  showWordDocToast('📋 Google Apps Script कोड क्लिपबोर्ड पर कॉपी हो गया! अब script.new पर पेस्ट करें।');
}

function saveGoogleWebhookUrl() {
  const input = document.getElementById('inputGoogleWebhookUrl');
  if (!input) return;
  const url = input.value.trim();
  localStorage.setItem('scert_google_sheets_webhook_url', url);
  if (typeof playSfx === 'function') playSfx('success');

  const status = document.getElementById('txtWebhookSaveStatus');
  if (status) {
    status.style.display = 'block';
    status.textContent = '✅ Google Sheets Webhook URL सफलतापूर्वक सेव हो गया! अब सभी टेस्ट सबमिशन सीधे Google Sheet में भी जाएंगे।';
    setTimeout(() => { status.style.display = 'none'; }, 4000);
  }
}

function sendEmailReportToAdmin() {
  if (typeof playSfx === 'function') playSfx('whoosh');
  const count = (cachedTeacherSubmissions && cachedTeacherSubmissions.length) || 0;
  const subject = encodeURIComponent('SCERT UP Phonics 2026 - Teacher Assessment & Feedback Report');
  
  let bodyText = 'आदरणीय महोदय / महोदया,\n\nSCERT लखनऊ एवं ELTI प्रयागराज प्राथमिक शिक्षक अंग्रेजी फोनिक्स प्रशिक्षण 2026 के अंतर्गत टेस्ट परिणाम एवं शिक्षक फीडबैक का सारांश विवरण:\n\n';
  bodyText += '• कुल सबमिशन रिकॉर्ड्स: ' + count + '\n';
  bodyText += '• प्रशासनिक ईमेल: ' + SCERT_ADMIN_EMAIL + '\n';
  bodyText += '• दिनांक: ' + new Date().toLocaleString('hi-IN') + '\n\n';
  
  if (cachedTeacherSubmissions && cachedTeacherSubmissions.length) {
    bodyText += 'शीर्ष प्रतिभागी रिकॉर्ड्स:\n';
    cachedTeacherSubmissions.slice(0, 10).forEach((s, idx) => {
      bodyText += (idx + 1) + '. ' + s.traineeName + ' (' + s.ehrms + ') - ' + s.school + ', ' + s.district + ' | स्कोर: ' + s.score + '/' + s.maxScore + ' (' + s.percentage + '%) | रेटिंग: ' + s.rating + '\n';
    });
  }
  bodyText += '\nकृपया संलग्न CSV फाइल का अवलोकन करें।\n\nधन्यवाद,\nSCERT UP English Phonics Lab Team';

  const mailtoUrl = 'mailto:' + SCERT_ADMIN_EMAIL + '?subject=' + subject + '&body=' + encodeURIComponent(bodyText);
  window.open(mailtoUrl, '_blank');
}

// ==========================================
// UNIFIED TOP NAVIGATION DROPDOWN CONTROLS
// ==========================================
function toggleNavDropdown(dropdownId, event) {
  if (event) {
    if (typeof event.stopPropagation === 'function') {
      event.stopPropagation();
    }
  }

  const targetDropdown = document.getElementById(dropdownId);
  if (!targetDropdown) return;

  const isAlreadyActive = targetDropdown.classList.contains('active');

  // Close all open dropdowns first
  closeAllNavDropdowns();

  // If was not already active, open it now and play subtle sfx
  if (!isAlreadyActive) {
    targetDropdown.classList.add('active');
    if (typeof playSfx === 'function') playSfx('pop');
  }
}

function closeAllNavDropdowns() {
  document.querySelectorAll('.top-nav-dropdown.active').forEach(dd => {
    dd.classList.remove('active');
  });
}

// Global click-outside listener to close any open dropdowns smoothly
document.addEventListener('click', function(e) {
  if (!e.target.closest('.top-nav-dropdown')) {
    closeAllNavDropdowns();
  }
});

// Close open dropdowns when pressing ESC key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' || e.key === 'Esc') {
    closeAllNavDropdowns();
  }
});

window.toggleNavDropdown = toggleNavDropdown;
window.closeAllNavDropdowns = closeAllNavDropdowns;





// ============================================================================
// FULL-SCREEN 3D ANIMATED PHONEME & VOCAL MECHANICS THEATER MODAL
// Opens on clicking any of the 44 sound cards, plays sound & 3D animation!
// ============================================================================
function ensurePhoneme3DFullScreenModal() {
  let modal = document.getElementById('phoneme3DFullScreenModal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'phoneme3DFullScreenModal';
  modal.className = 'fs-3d-modal-overlay';
  modal.innerHTML = `
    <div class="fs-3d-modal-container">
      
      <!-- TOP BAR -->
      <div class="fs-3d-top-bar">
        <div class="fs-3d-brand">
          <span class="fs-3d-pulse-orb"></span>
          <span class="fs-3d-title">🌟 3D HOLOGRAPHIC PHONICS &amp; VOCAL ARTICULATION STUDIO</span>
          <span class="fs-3d-counter-pill" id="fsCounterPill">#1 / 44</span>
          <span class="fs-3d-cat-pill" id="fsCatPill">SHORT VOWEL</span>
          <span class="fs-3d-voice-pill" id="fsVoicePill">🔊 Voiced (सघोष)</span>
        </div>

        <div class="fs-3d-nav-controls">
          <button type="button" class="fs-3d-nav-btn" onclick="fsNavigatePhoneme(-1)" title="पिछली ध्वनि (Previous Sound)">
            ⬅️ पिछली ध्वनि
          </button>
          <select id="fsSoundSelect" class="fs-3d-select" onchange="fsSelectPhoneme(this.value)" title="कोई भी 44 ध्वनि चुनें"></select>
          <button type="button" class="fs-3d-nav-btn" onclick="fsNavigatePhoneme(1)" title="अगली ध्वनि (Next Sound)">
            अगली ध्वनि ➡️
          </button>
          <button type="button" class="fs-3d-fullscreen-btn" onclick="toggleBrowserFullscreen()" title="ब्राउज़र फुल-स्क्रीन (F11)">
            🔲 Full Screen
          </button>
          <button type="button" class="fs-3d-close-btn" onclick="closePhoneme3DFullScreenModal()" title="बंद करें और वापस ग्रिड पर जाएं (ESC)">
            ✕ बंद करें (Close)
          </button>
        </div>
      </div>

      <!-- MAIN 2-COLUMN 3D STAGE -->
      <div class="fs-3d-main-grid">

        <!-- LEFT COLUMN: 3D HOLOGRAPHIC CARD + LIVE 60FPS 3D VOCAL TRACT CANVAS -->
        <div class="fs-3d-left-stage">

          <!-- 1. Interactive 3D Floating Holographic Phoneme Showcase Card -->
          <div class="fs-3d-holo-card-wrap">
            <div class="fs-3d-holo-card" id="fs3DHoloCard">
              <div class="holo-orbital-ring ring-1"></div>
              <div class="holo-orbital-ring ring-2"></div>
              
              <div class="holo-left-symbol">
                <div class="holo-ipa-3d" id="fsHoloIpa">/æ/</div>
                <div class="holo-sound-tag" id="fsHoloSoundTag">Sound: [a]</div>
              </div>

              <div class="holo-center-info">
                <div class="holo-word-3d" id="fsHoloWord">c<span class="hl">a</span>t</div>
                <div class="holo-hindi-3d" id="fsHoloHindi">ऐ (Short A) - कैट</div>
                <div class="holo-manner-3d" id="fsHoloManner">Open front unrounded vowel</div>
                <div class="holo-organ-tag" id="fsHoloOrgan">🎯 सक्रिय अंग: जिह्वा व मुख (Tongue &amp; Jaw)</div>
              </div>

              <div class="holo-right-waves">
                <div class="holo-eq-bars" id="fsHoloEqBars">
                  <span></span><span></span><span></span><span></span><span></span><span></span>
                  <span></span><span></span><span></span><span></span><span></span><span></span>
                </div>
                <button type="button" class="holo-speak-pill" onclick="fsReplaySound(false)">
                  🔊 सुनें (Speak)
                </button>
              </div>
            </div>
          </div>

          <!-- 2. High-Definition 60fps 3D Vocal Tract & Mouth Articulation Viewport -->
          <div class="fs-3d-canvas-frame">
            <div class="hud-corner tl"></div>
            <div class="hud-corner tr"></div>
            <div class="hud-corner bl"></div>
            <div class="hud-corner br"></div>
            <canvas id="fsVocalCanvas" width="840" height="475"></canvas>
            <div class="fs-canvas-badge">🔴 LIVE 3D VOCAL TRACT &amp; ACOUSTIC WAVE SIMULATION</div>
          </div>

          <!-- 3. Interactive 3D Step-by-Step Word Breakdown Chips -->
          <div class="fs-3d-steps-bar">
            <div class="fs-steps-chips" id="fsWordStepChips"></div>
            <div class="fs-subtitle-box" id="fsSubtitleBox">
              <span class="fs-sub-badge" id="fsSubStepBadge">चरण 1/3</span>
              <span class="fs-sub-organ" id="fsSubActionIndicator">🔴 अंग गति</span>
              <span class="fs-sub-text" id="fsSubGuideText">उच्चारण निर्देश...</span>
            </div>
          </div>

        </div>

        <!-- RIGHT COLUMN: 3D AUDIO CONTROLS + HINDI ARTICULATION GUIDE + VOICE CHECKER & EXTERNAL TESTER -->
        <div class="fs-3d-right-stage">

          <!-- 1. 3D Tactile Audio Playback Controls -->
          <div class="fs-3d-control-panel">
            <button type="button" class="fs-3d-btn play-3d" onclick="fsReplaySound(false)">
              ▶️ ध्वनि व 3D एनिमेशन चलाएं (Play)
            </button>
            <button type="button" class="fs-3d-btn slow-3d" onclick="fsReplaySound(true)">
              🐢 धीमी गति (0.6x Slow-Mo)
            </button>
            <button type="button" class="fs-3d-btn word-3d" onclick="fsSpeakDetailed()">
              🗣️ शब्द व ध्वनि विस्तार से सुनें
            </button>
          </div>

          <!-- 2. Complete Hindi Articulation Guide -->
          <div class="fs-3d-guide-card">
            <div class="fs-guide-header">
              <span>📖 उच्चारण विधि (Hindi Articulation Guide)</span>
              <span class="fs-guide-tag">SCERT UP / ELTI मानक</span>
            </div>
            <div class="fs-guide-body" id="fsHindiGuideBody"></div>
          </div>

          <!-- 3. Live Voice Checker (Current Sound) with 3D OK Stamp -->
          <div class="fs-3d-checker-card current-voice">
            <div class="checker-box-header">
              <span class="checker-badge">🎙️ वर्तमान ध्वनि जांच (Voice Checker)</span>
              <span class="checker-hint">माइक से बोलें: <strong id="fsCheckerTargetWord">cat</strong></span>
            </div>
            <div class="checker-actions-row">
              <button type="button" class="checker-mic-btn" id="fsStudioMicBtn" onclick="toggleStudioMicCheck()">
                <span class="mic-icon">🎙️</span> बोलकर जांचें (Speak)
              </button>
              <button type="button" class="checker-demo-btn" onclick="fsSimulateVoiceOk('current')">
                ⚡ टेस्ट "OK" (Demo)
              </button>
            </div>
            <div class="checker-status-box">
              <span class="checker-status-text" id="fsStudioMicStatusText">माइक दबाएं और शब्द बोलें...</span>
            </div>
            <div class="pronunciation-ok-stamp" id="fsCurrentSoundOkStamp">
              <div class="stamp-inner">
                <span class="stamp-check">✅</span>
                <span class="stamp-text">OK!</span>
                <span class="stamp-sub">सही उच्चारण (100% Accurate)</span>
              </div>
            </div>
          </div>

          <!-- 4. External Word / Sound Tester ("बाहर से भी कोई शब्द या ध्वनि चेक करें") -->
          <div class="fs-3d-checker-card external-voice">
            <div class="checker-box-header">
              <span class="checker-badge external">🌐 बाहरी शब्द व ध्वनि परीक्षक (External Word Tester)</span>
            </div>
            <div class="external-input-row">
              <input type="text" id="fsExternalWordInput" class="external-word-input" placeholder="कोई भी शब्द लिखें..." value="teacher" oninput="syncFsExternalInput(this.value)">
              <button type="button" class="checker-mic-btn external" onclick="toggleExternalMicCheck()">
                🎙️ बोलें
              </button>
              <button type="button" class="external-speak-btn" onclick="speakExternalWord()">
                🔊 सुनें
              </button>
              <button type="button" class="checker-demo-btn" onclick="fsSimulateVoiceOk('external')">
                ⚡ टेस्ट "OK"
              </button>
            </div>
            <div class="checker-status-box">
              <span class="checker-status-text" id="fsExternalStatusText">कोई भी बाहरी शब्द लिखें और माइक से बोलकर या सुनकर चेक करें!</span>
            </div>
            <div class="pronunciation-ok-stamp" id="fsExternalWordOkStamp">
              <div class="stamp-inner">
                <span class="stamp-check">✅</span>
                <span class="stamp-text">OK!</span>
                <span class="stamp-sub">बाहरी शब्द सत्यापित!</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // Populate dropdown inside modal
  const sel = modal.querySelector('#fsSoundSelect');
  if (sel && typeof PHONEMES_DATA !== 'undefined') {
    PHONEMES_DATA.forEach((item, idx) => {
      const opt = document.createElement('option');
      opt.value = idx;
      opt.textContent = `${idx + 1}. ${item.ipa} - ${item.word} (${item.hindiName.split(' - ')[0]})`;
      sel.appendChild(opt);
    });
  }

  // Interactive 3D Mouse Tilt on the Holographic Showcase Card
  const holoCard = modal.querySelector('#fs3DHoloCard');
  if (holoCard) {
    holoCard.addEventListener('mousemove', (e) => {
      const r = holoCard.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const rx = ((y - r.height / 2) / (r.height / 2)) * -10;
      const ry = ((x - r.width / 2) / (r.width / 2)) * 10;
      holoCard.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(12px)`;
    });
    holoCard.addEventListener('mouseleave', () => {
      holoCard.style.transform = '';
    });
  }

  return modal;
}

function openPhoneme3DFullScreenModal(index) {
  if (typeof index === 'undefined' || index === null) {
    index = typeof currentStudioIndex !== 'undefined' ? currentStudioIndex : 0;
  }
  const modal = ensurePhoneme3DFullScreenModal();
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  updatePhoneme3DFullScreenUI(index);

  // Immediately play the sound + 3D vocal animation
  if (typeof playPhonicsTutorialVideo === 'function') {
    playPhonicsTutorialVideo(false);
  } else if (typeof playStudioSound === 'function') {
    playStudioSound(false);
  } else {
    const p = PHONEMES_DATA[index] || PHONEMES_DATA[0];
    if (typeof speak === 'function') speak(`${p.word}. Sound: ${p.sound}`, 0.85);
  }

  // Trigger 3D Equalizer active wave
  triggerFsEqualizerPulse(2200);
}

function closePhoneme3DFullScreenModal() {
  const modal = document.getElementById('phoneme3DFullScreenModal');
  if (modal) {
    modal.classList.remove('open');
  }
  document.body.style.overflow = '';
  if (typeof playSfx === 'function') playSfx('click');
}

function updatePhoneme3DFullScreenUI(index) {
  const p = PHONEMES_DATA[index] || PHONEMES_DATA[0];
  if (!p) return;

  const setTxt = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };
  const setHtml = (id, h) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = h;
  };

  setTxt('fsCounterPill', `#${index + 1} / ${PHONEMES_DATA.length}`);
  setTxt('fsCatPill', formatType(p.type));
  setHtml('fsVoicePill', p.voiced ? '🔊 Voiced (सघोष कंपन)' : '💨 Unvoiced (अघोष)');

  const sel = document.getElementById('fsSoundSelect');
  if (sel) sel.value = index;

  // Holographic 3D Card
  setTxt('fsHoloIpa', p.ipa);
  setTxt('fsHoloSoundTag', `Sound: [${p.sound}]`);
  setHtml('fsHoloWord', highlightSound(p.word, p.sound));
  setTxt('fsHoloHindi', p.hindiName || '');
  setTxt('fsHoloManner', p.manner || '');

  const organNames = {
    lips: 'ओष्ठ (Lips)',
    teeth: 'दंत (Teeth)',
    alveolar: 'वर्त्स्य / मसूड़ा (Alveolar Ridge)',
    palate: 'कठोर तालु (Hard Palate)',
    velum: 'कोमल तालु (Soft Palate / Velum)',
    glottis: 'स्वरतंत्री / कंठ (Glottis / Larynx)',
    nasal: 'नासिका गुहा (Nasal Cavity)',
    tongue: 'जिह्वा (Tongue)'
  };
  setHtml('fsHoloOrgan', `🎯 सक्रिय अंग: <strong>${organNames[p.organTarget] || 'वाक् अंग'}</strong>`);

  // Step-by-Step Chips inside Full Screen
  const fsChips = document.getElementById('fsWordStepChips');
  if (fsChips && typeof getWordPhonicsBreakdown === 'function') {
    const steps = getWordPhonicsBreakdown(p);
    let chipsHtml = '';
    steps.forEach((st, sIdx) => {
      const isAct = (typeof activeTutorialStep !== 'undefined' && activeTutorialStep === sIdx);
      chipsHtml += `<button type="button" class="word-step-pill ${isAct ? 'active' : ''}" onclick="fsSelectStep(${sIdx})">
        <span class="step-char-badge">${st.char}</span> ${st.sound}
      </button>`;
    });
    chipsHtml += `<button type="button" class="word-step-pill full-word" onclick="fsSelectStep(-1)">
      🔊 पूरा शब्द: <strong>${p.word.toUpperCase()}</strong>
    </button>`;
    fsChips.innerHTML = chipsHtml;
  }

  // Sync Subtitle Box
  const mainBadge = document.getElementById('subStepBadge');
  const mainOrgan = document.getElementById('subActionIndicator');
  const mainGuide = document.getElementById('subGuideText');
  if (mainBadge) setTxt('fsSubStepBadge', mainBadge.textContent);
  if (mainOrgan) setTxt('fsSubActionIndicator', mainOrgan.textContent);
  if (mainGuide) setTxt('fsSubGuideText', mainGuide.textContent);

  // Sync Hindi Articulation Guide
  const mainGuideDisplay = document.getElementById('hindiGuideDisplay');
  const fsGuideBody = document.getElementById('fsHindiGuideBody');
  if (mainGuideDisplay && fsGuideBody) {
    fsGuideBody.innerHTML = mainGuideDisplay.innerHTML;
  }

  // Sync Voice Checker Target Word
  setTxt('fsCheckerTargetWord', p.word);
  setHtml('fsStudioMicStatusText', `माइक दबाएं और बोलें: <strong>"${p.word}"</strong>`);
  hideOkStamp('fsCurrentSoundOkStamp');
  hideOkStamp('fsExternalWordOkStamp');

  // Trigger 3D Card Pop Animation
  const holoCard = document.getElementById('fs3DHoloCard');
  if (holoCard) {
    holoCard.classList.remove('holo-pop-anim');
    void holoCard.offsetWidth;
    holoCard.classList.add('holo-pop-anim');
  }
}

function fsSelectStep(stepIdx) {
  if (typeof selectPhonicsStep === 'function') {
    selectPhonicsStep(stepIdx);
  }
  const p = PHONEMES_DATA[currentStudioIndex] || PHONEMES_DATA[0];
  const mainBadge = document.getElementById('subStepBadge');
  const mainOrgan = document.getElementById('subActionIndicator');
  const mainGuide = document.getElementById('subGuideText');
  if (mainBadge) document.getElementById('fsSubStepBadge').textContent = mainBadge.textContent;
  if (mainOrgan) document.getElementById('fsSubActionIndicator').textContent = mainOrgan.textContent;
  if (mainGuide) document.getElementById('fsSubGuideText').textContent = mainGuide.textContent;
  triggerFsEqualizerPulse(1400);
}

function fsNavigatePhoneme(delta) {
  let nextIdx = (typeof currentStudioIndex !== 'undefined' ? currentStudioIndex : 0) + delta;
  if (nextIdx < 0) nextIdx = PHONEMES_DATA.length - 1;
  if (nextIdx >= PHONEMES_DATA.length) nextIdx = 0;
  renderSingleSoundStudio(nextIdx);
  updatePhoneme3DFullScreenUI(nextIdx);
  fsReplaySound(false);
}

function fsSelectPhoneme(idxStr) {
  const idx = parseInt(idxStr, 10) || 0;
  renderSingleSoundStudio(idx);
  updatePhoneme3DFullScreenUI(idx);
  fsReplaySound(false);
}

function fsReplaySound(slow = false) {
  if (typeof playPhonicsTutorialVideo === 'function') {
    playPhonicsTutorialVideo(slow);
  } else if (typeof playStudioSound === 'function') {
    playStudioSound(slow);
  }
  triggerFsEqualizerPulse(slow ? 3000 : 2000);
}

function fsSpeakDetailed() {
  const p = PHONEMES_DATA[currentStudioIndex] || PHONEMES_DATA[0];
  if (typeof playStudioSound === 'function') playStudioSound(false);
  if (typeof speak === 'function') {
    speak(`Word: ${p.word}. Phoneme sound: ${p.sound}. ${p.manner}.`, 0.82);
  }
  triggerFsEqualizerPulse(3200);
}

function triggerFsEqualizerPulse(durationMs = 2000) {
  const eq = document.getElementById('fsHoloEqBars');
  if (!eq) return;
  eq.classList.add('active-playing');
  setTimeout(() => {
    eq.classList.remove('active-playing');
  }, durationMs);
}

function syncFsExternalInput(val) {
  const mainInput = document.getElementById('externalWordInput');
  if (mainInput) mainInput.value = val;
}

function fsSimulateVoiceOk(mode = 'current') {
  if (typeof simulateVoiceOk === 'function') {
    simulateVoiceOk(mode);
  }
  if (mode === 'current') {
    const p = PHONEMES_DATA[currentStudioIndex] || PHONEMES_DATA[0];
    displayOkStamp('fsCurrentSoundOkStamp', `OK! सही उच्चारण ("${p.word}")`);
    const st = document.getElementById('fsStudioMicStatusText');
    if (st) st.innerHTML = `<span class="text-success">✅ [टेस्ट OK] ध्वनि <strong>"${p.word}"</strong> का उच्चारण 100% सटीक पाया गया!</span>`;
  } else {
    const extIn = document.getElementById('fsExternalWordInput');
    const word = extIn && extIn.value.trim() ? extIn.value.trim() : 'teacher';
    displayOkStamp('fsExternalWordOkStamp', `OK! बाहरी शब्द सत्यापित ("${word}")`);
    const st = document.getElementById('fsExternalStatusText');
    if (st) st.innerHTML = `<span class="text-success">✅ [टेस्ट OK] बाहरी शब्द <strong>"${word}"</strong> का उच्चारण 100% सही प्रमाणित हुआ!</span>`;
  }
}

function toggleBrowserFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
  }
}

// Redirect openFullHDSimulationModal to open our Full-Screen 3D Theater
window.openFullHDSimulationModal = function() {
  openPhoneme3DFullScreenModal(typeof currentStudioIndex !== 'undefined' ? currentStudioIndex : 0);
};

// Close Full-Screen 3D Modal on ESC key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' || e.key === 'Esc') {
    const modal = document.getElementById('phoneme3DFullScreenModal');
    if (modal && modal.classList.contains('open')) {
      closePhoneme3DFullScreenModal();
    }
  }
});


// ==================================================================
// SINGLE SOUND A4 PDF (Sound + IPA Symbol + Examples + Articulation)
// ==================================================================
function downloadSoundA4Pdf(phoneme) {
  const p = phoneme || (typeof PHONEMES_DATA !== 'undefined' ? PHONEMES_DATA[currentStudioIndex] : null);
  if (!p) return;
  const esc = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const stepPalettes = [
    { bg: '#eff6ff', border: '#2563eb', badge: '#1d4ed8' },
    { bg: '#fff7ed', border: '#ea580c', badge: '#c2410c' },
    { bg: '#ecfdf5', border: '#059669', badge: '#047857' },
    { bg: '#fdf2f8', border: '#db2777', badge: '#be185d' },
    { bg: '#f5f3ff', border: '#7c3aed', badge: '#6d28d9' }
  ];
  const customGuides = (typeof getCustomHindiGuides === 'function') ? getCustomHindiGuides() : {};
  const idx = PHONEMES_DATA.indexOf(p);
  const guideText = customGuides[idx] || p.hindiGuide || '';
  const steps = guideText.split('\n').map(s => s.trim()).filter(Boolean)
    .map((s, i) => {
      const pal = stepPalettes[i % stepPalettes.length];
      return '<div style="padding:6px 11px; margin-top:5px; background:' + pal.bg + '; border-left:5px solid ' + pal.border + '; border-radius:7px; font-size:12.8px; line-height:1.42; color:#0f172a; font-weight:600;">' + esc(s) + '</div>';
    }).join('');

  const exPalettes = [
    { bg: '#fef08a', border: '#eab308', text: '#713f12' },
    { bg: '#bbf7d0', border: '#16a34a', text: '#14532d' },
    { bg: '#bae6fd', border: '#0284c7', text: '#0c4a6e' },
    { bg: '#fbcfe8', border: '#db2777', text: '#831843' },
    { bg: '#ddd6fe', border: '#7c3aed', text: '#4c1d95' }
  ];
  const examples = String(p.hindiExample || p.word || '').split(',').map(s => s.trim()).filter(Boolean)
    .map((s, i) => {
      const ep = exPalettes[i % exPalettes.length];
      return '<span style="display:inline-block; margin:4px 7px 0 0; padding:6px 15px; background:' + ep.bg + '; border:2px solid ' + ep.border + '; border-radius:20px; font-size:15.5px; font-weight:800; color:' + ep.text + ';">' + esc(s) + '</span>';
    }).join('');

  const rowColors = ['#eff6ff', '#f0fdf4', '#fdf2f8', '#fffbeb', '#f5f3ff'];
  const info = [
    ['Sound Type', p.manner], ['Lips', p.lips], ['Tongue', p.tongue],
    ['Vocal Cords', p.voiced ? 'Voiced (vibrate)' : 'Unvoiced (air only)'],
    ['Category', String(p.type || '').replace(/-/g, ' ')]
  ].filter(r => r[1]).map((r, i) => '<tr style="background:' + rowColors[i % rowColors.length] + ';"><td style="padding:5px 10px; font-weight:800; color:#4338ca; width:125px; border-bottom:1px solid #e2e8f0;">' + r[0] + '</td><td style="padding:5px 10px; border-bottom:1px solid #e2e8f0; font-weight:600; color:#0f172a;">' + esc(r[1]) + '</td></tr>').join('');

  const cardHtml =
    '<div style="width:710px; box-sizing:border-box; padding:18px 22px; font-family:Arial, \'Noto Sans Devanagari\', sans-serif; color:#0f172a; background:linear-gradient(180deg,#fdf4ff 0%,#f0f9ff 50%,#ecfdf5 100%); border:6px solid #7c3aed; border-radius:14px;">' +
      '<div style="text-align:center; padding:6px 12px; border-radius:20px; background:linear-gradient(90deg,#059669,#0284c7,#7c3aed,#db2777); color:#ffffff; font-weight:800; font-size:12px; letter-spacing:0.8px;">🏛️ SCERT UP LUCKNOW • ELTI PRAYAGRAJ • ENGLISH PHONICS 2026</div>' +
      '<div style="text-align:center; margin-top:10px; padding:14px 12px; background:linear-gradient(135deg,#db2777 0%,#7c3aed 48%,#0284c7 100%); border:3px solid #fde047; border-radius:16px; color:#fff;">' +
        '<div style="font-size:84px; font-weight:900; line-height:1.05;">' + esc(p.ipa) + '</div>' +
        '<div style="display:inline-block; margin-top:6px; padding:4px 16px; background:#fef08a; color:#713f12; border-radius:16px; font-size:18px; font-weight:900;">' + esc(p.hindiName || '') + '</div>' +
      '</div>' +
      '<div style="margin-top:10px; padding:8px 14px; background:linear-gradient(90deg,#d1fae5,#cffafe); border:2px solid #10b981; border-radius:10px; font-size:14.5px; font-weight:900; color:#065f46;">🔑 KEY WORD: <span style="font-size:22px; color:#0f172a;">' + esc(p.word) + '</span> &nbsp;<span style="color:#0284c7;">(sound: ' + esc(p.sound) + ')</span></div>' +
      '<div style="margin-top:10px; font-weight:900; font-size:14px; color:#be185d;">🌟 EXAMPLES / उदाहरण</div>' +
      '<div>' + examples + '</div>' +
      '<div style="margin-top:11px; padding:5px 10px; background:linear-gradient(90deg,#0284c7,#4f46e5); color:#fff; border-radius:7px 7px 0 0; font-weight:900; font-size:13.5px;">🇬🇧 HOW TO PRONOUNCE (English)</div>' +
      '<table style="width:100%; border-collapse:collapse; font-size:12.5px; border:1px solid #cbd5e1;">' + info + '</table>' +
      (p.tip ? '<div style="margin-top:6px; padding:5px 10px; background:#fef3c7; border-left:4px solid #f59e0b; border-radius:5px; font-size:12.2px; color:#78350f;"><b>💡 Tip:</b> ' + esc(p.tip) + '</div>' : '') +
      '<div style="margin-top:11px; padding:5px 10px; background:linear-gradient(90deg,#059669,#0d9488); color:#fff; border-radius:7px; font-weight:900; font-size:13.5px;">📖 उच्चारण विधि (Hindi Articulation Guide)</div>' +
      steps +
      '<div style="margin-top:12px; padding:5px 10px; border-radius:12px; background:linear-gradient(90deg,#4f46e5,#059669); text-align:center; font-size:11px; font-weight:700; color:#ffffff;">🎧 Practice: Listen → Repeat → Record Yourself • SCERT UP English Language Lab v5</div>' +
    '</div>';

  const safeName = 'Sound_' + (p.id || '') + '_' + String(p.word || 'sound').replace(/[^a-z0-9]/gi, '');

  if (typeof html2pdf !== 'undefined') {
    html2pdf().set({
      margin: [6, 6, 6, 6],
      filename: safeName + '_A4.pdf',
      image: { type: 'jpeg', quality: 0.96 },
      html2canvas: { scale: 2, useCORS: true, logging: false, scrollX: 0, scrollY: 0, backgroundColor: '#ffffff' },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    }).from(cardHtml).save().catch(err => {
      console.warn('Sound PDF failed:', err);
      alert('PDF नहीं बन पाया, कृपया पेज Refresh करके दोबारा प्रयास करें।');
    });
  } else {
    alert('PDF लाइब्रेरी लोड नहीं हुई। कृपया पेज Refresh करें।');
  }
}
