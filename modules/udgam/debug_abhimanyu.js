const fs = require('fs');

global.localStorage = { getItem: () => null, setItem: () => {} };
global.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
global.requestAnimationFrame = (fn) => setTimeout(fn, 0);

const mockElem = () => ({
  style: {},
  appendChild: () => {},
  classList: { add: () => {}, remove: () => {} },
  setAttribute: () => {},
  getAttribute: () => null,
  addEventListener: () => {},
  dataset: {},
  scrollIntoView: () => {},
  dispatchEvent: () => {},
  click: () => {},
  querySelector: () => mockElem(),
  querySelectorAll: () => []
});

global.window = {
  localStorage: global.localStorage,
  SpeechSynthesisUtterance: global.SpeechSynthesisUtterance,
  requestAnimationFrame: global.requestAnimationFrame,
  location: { href: 'http://localhost:8080/index.html' },
  speechSynthesis: { speak: (u) => console.log('SPEAK:', u.text), cancel: () => {}, getVoices: () => [] },
  scrollTo: () => {},
  selectDistrict: (d) => console.log('SELECT DISTRICT:', d),
  onMandalClick: () => {},
  triggerGoogleSheetSync: () => {},
  showLatestSyncAlertModal: () => {},
  openAdminControlPanel: () => {},
  clearDistrictFilter: () => {}
};

global.document = {
  readyState: 'complete',
  addEventListener: () => {},
  createElement: () => mockElem(),
  body: { appendChild: () => {}, scrollHeight: 1000 },
  getElementById: (id) => {
    const el = mockElem();
    el.id = id;
    return el;
  },
  querySelector: () => mockElem()
};

global.AudioContext = class {
  createOscillator() { return { type: '', frequency: { setValueAtTime: () => {} }, connect: () => {}, start: () => {}, stop: () => {} }; }
  createGain() { return { gain: { setValueAtTime: () => {}, linearRampToValueAtTime: () => {} }, connect: () => {} }; }
  get destination() { return {}; }
  get currentTime() { return 0; }
};

// Load real data.js
const dataCode = fs.readFileSync('data.js', 'utf-8');
eval(dataCode);

// Load voice_assistant.js
const voiceCode = fs.readFileSync('voice_assistant.js', 'utf-8');
eval(voiceCode);

const testQuery = "आजमगढ़ जनपद के अभिमन्यु यादव का टीचर प्रोफाइल दिखाएं";
console.log("Testing Query:", testQuery);

window.testVoiceCommand(testQuery);
