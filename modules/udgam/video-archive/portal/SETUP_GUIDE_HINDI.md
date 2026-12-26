# UDGAM Teacher Video Upload Portal — 5 मिनट में लाइव करने की गाइड

यह सिस्टम आपके **TB Google Drive स्टोरेज** पर चलता है, **₹0 खर्च** है, और इससे **एक ही पब्लिक लिंक** मिलता है जिसे आप अपनी UDGAM वेबसाइट पर लगाकर पूरे UP के शिक्षकों को **1 सप्ताह** के लिए भेज सकते हैं।

## चरण 1: Google Sheet बनाएँ
1. उसी Google अकाउंट में लॉगिन करें जिसमें आपका **TB Drive स्टोरेज** है।
2. एक नई **Google Sheet** बनाएँ और उसका नाम रखें: `UDGAM_VIDEO_ARCHIVE_2026`

## चरण 2: Apps Script में 3 फ़ाइलें पेस्ट करें
1. Sheet में ऊपर मेनू से **Extensions → Apps Script** खोलें।
2. पहले से मौजूद `Code.gs` का सारा कोड हटाकर इस फ़ोल्डर की [Code.gs](file:///C:/Users/LB%20Maurya/.gemini/antigravity/scratch/udgam-video-portal/Code.gs) पेस्ट करें।
3. `Code.gs` में `CONFIG` में ये 2 चीज़ें अपने हिसाब से बदलें:
   - `ADMIN_PASSWORD`: कोई मजबूत पासवर्ड रखें।
   - `DEADLINE_ISO` और `DEADLINE_LABEL`: 1 सप्ताह की अंतिम तिथि सेट करें।
4. बाईं ओर `+` दबाकर **HTML** फ़ाइल बनाएँ जिसका नाम ठीक `Index` रखें (`.html` अपने आप लग जाएगा) और उसमें [Index.html](file:///C:/Users/LB%20Maurya/.gemini/antigravity/scratch/udgam-video-portal/Index.html) पेस्ट करें।
5. फिर से `+` दबाकर **HTML** फ़ाइल बनाएँ जिसका नाम ठीक `Admin` रखें और उसमें [Admin.html](file:///C:/Users/LB%20Maurya/.gemini/antigravity/scratch/udgam-video-portal/Admin.html) पेस्ट करें।
6. ऊपर **Save (Ctrl+S)** दबाएँ।

## चरण 3: Setup चलाएँ (एक बार)
1. ऊपर ड्रॉपडाउन में `setupSystem` चुनें और **Run** दबाएँ।
2. Google आपसे अनुमति (Authorize) माँगेगा — **Review permissions → अपना अकाउंट → Advanced → Go to ... (unsafe) → Allow** करें।
3. इससे आपके Drive में `UDGAM_VIDEO_ARCHIVE_2026` फ़ोल्डर और Sheet में `VIDEO_RECORDS` व `TEACHERS_MASTER` टैब अपने आप बन जाएँगे।

## चरण 4: Live Link बनाएँ (Deploy)
1. ऊपर दाईं ओर **Deploy → New deployment** क्लिक करें।
2. ⚙️ आइकन में **Web app** चुनें।
3. **Execute as:** `Me`
4. **Who has access:** `Anyone` *(ताकि कोई भी शिक्षक बिना Google लॉगिन के फ़ॉर्म भर सके)*
5. **Deploy** दबाएँ और मिला हुआ **Web app URL** कॉपी कर लें।

## चरण 5: उपयोग कैसे करें
- **शिक्षकों को भेजने वाला लिंक (या अपनी UDGAM साइट पर लगाएँ):**
  `https://script.google.com/macros/s/YOUR_ID/exec`
- **आपका Admin Search & Review Dashboard:**
  `https://script.google.com/macros/s/YOUR_ID/exec?page=admin`
- **यदि आपके पास शिक्षक सूची पहले से है:** `TEACHERS_MASTER` टैब में `Teacher_ID | Name | School | Block | District | Mobile` पेस्ट कर दें — फ़ॉर्म पर सर्च बॉक्स अपने आप चालू हो जाएगा!

> **ध्यान दें:** Google Apps Script में डायरेक्ट अपलोड की सुरक्षित सीमा **30 MB प्रति वीडियो** है। शिक्षक से 1–3 मिनट की MP4 वीडियो ही मँगवाएँ।
