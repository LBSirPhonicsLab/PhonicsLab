# 🎙️ English Language Lab v5 - Interactive Phonics & Skills Dashboard

A modern, responsive, voice-enabled web dashboard converted from the **English Language Lab v5** poster design.

![English Language Lab v5 Poster](assets/poster.jpg)

---

## 🌟 Overview & Key Highlights

This dashboard brings the original **English Language Lab v5** poster to life as a comprehensive, interactive digital learning platform with a specialized focus on **Phonetics & English Pronunciation**:

- **🎧 44 English Phonemes (IPA Chart)**: Categorized into Short Vowels, Long Vowels, Diphthongs, and Consonants with real native speech synthesis (`window.speechSynthesis`).
- **🎙️ Real-Time Speech Recognition & Pronunciation Checker**: Test your voice through the browser microphone with live pronunciation match scoring.
- **🔄 Minimal Pairs Contrast Studio**: Train the ear to differentiate subtle phonetic distinctions (e.g., `/iː/` vs `/ɪ/` — *sheep* vs *ship*).
- **🔤 Phonics Blends & Digraphs Builder**: Combine onsets and rimes (e.g., `sh` + `ip` = `ship`) with instant audio playback.
- **📚 All 8 Core Learning Modules from the Poster**:
  1. **Basics of Grammar** (Green): Parts of speech, 12 tenses matrix, sentence structure.
  2. **Listening** (Purple): Acoustic waveform visualizer, intonation lecture, listening comprehension quizzes.
  3. **Speaking** (Coral): Tongue twister fluency speed drills, job interview simulation.
  4. **Reading** (Cyan): Karaoke-style read-along passage with highlighted speech progression.
  5. **Writing** (Magenta): Real-time word counter, prose analyzer, email & essay templates.
  6. **Phonetics** (Rose/Red - *Star Focus*): 44 sound board, articulation guides, minimal pairs.
  7. **Vocabulary Builder** (Lime Green): 3D flashcards, root word explorer, word of the day.
  8. **Soft Skills & Life Skills** (Royal Purple): Public speaking pacing, open body language, business etiquette.

---

## 🚀 How to Run the Dashboard

### Option 1: Direct Browser Launch (Zero Installation)
Simply double-click [`index.html`](file:///C:/Users/LB%20Maurya/.gemini/antigravity/scratch/english-phonics-lab/index.html) to open it in any modern web browser (Google Chrome, Microsoft Edge, Brave, or Safari).

### Option 2: Local Web Server (Node.js or Python)
If you wish to serve it locally:

```bash
# Using Node's npx
npx serve "C:\Users\LB Maurya\.gemini\antigravity\scratch\english-phonics-lab"

# Or using Python
cd "C:\Users\LB Maurya\.gemini\antigravity\scratch\english-phonics-lab"
python -m http.server 3000
```
Then open `http://localhost:3000` in your browser.

---

## 📂 Project Structure

```
english-phonics-lab/
├── index.html        # Complete responsive web application
├── style.css         # Glassmorphism, custom glowing badges, poster color palette
├── app.js            # 44 IPA phonemes, speech synthesis, microphone recognition logic
├── README.md         # Documentation and guide
└── assets/
    └── poster.jpg    # Reference original poster graphic
```

---

## 🎨 Color Palette & Aesthetics
- **Dark Midnight Navy Background**: `#060d1d` / `#0b1736`
- **Basics of Grammar**: `#10b981` (Emerald Green)
- **Listening**: `#8b5cf6` (Royal Purple)
- **Speaking**: `#f97316` (Radiant Coral)
- **Reading**: `#06b6d4` (Sky Cyan)
- **Writing**: `#ec4899` (Vivid Magenta)
- **Phonetics**: `#f43f5e` (Rose Coral)
- **Vocabulary Builder**: `#84cc16` (Lime Green)
- **Soft Skills**: `#6366f1` (Indigo Purple)
