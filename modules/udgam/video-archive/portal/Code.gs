/**
 * =====================================================================
 * UDGAM – Digital Teacher Video Archive (Videos + Reels, 10–12 Clips)
 * Google Apps Script Backend (TB Google Drive + Google Sheets)
 * बिना मानव संपदा (EHMS) कोड और बिना UDISE कोड के।
 * =====================================================================
 */

const CONFIG = {
  ROOT_FOLDER_NAME: 'UDGAM_VIDEO_ARCHIVE_2026',
  RECORDS_SHEET_NAME: 'VIDEO_RECORDS',
  ADMIN_PASSWORD: 'UDGAM@2026',
  SUBMISSION_OPEN: true,
  DEADLINE_ISO: '2027-01-02T23:59:59+05:30',
  DEADLINE_LABEL: '02 जनवरी 2027, रात 11:59 बजे तक',
  MAX_FILE_SIZE_MB: 30,
  MAX_SUPPORT_SIZE_MB: 10
};

function doGet(e) {
  const page = (e && e.parameter && e.parameter.page) ? String(e.parameter.page).toLowerCase() : 'index';
  if (page === 'admin') {
    return HtmlService.createTemplateFromFile('Admin')
      .evaluate()
      .setTitle('UDGAM Admin Dashboard — Video & Reel Archive')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('UDGAM – Teacher Video & Reel Upload Portal')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function setupSystem() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  getOrCreateRecordsSheet_(ss);
  const root = getOrCreateRootFolder_();
  return { ok: true, sheetUrl: ss.getUrl(), folderUrl: root.getUrl() };
}

function isSubmissionOpen_() {
  if (!CONFIG.SUBMISSION_OPEN) return false;
  if (!CONFIG.DEADLINE_ISO) return true;
  return Date.now() <= new Date(CONFIG.DEADLINE_ISO).getTime();
}

function submitVideo(payload) {
  const lock = LockService.getScriptLock();
  try {
    if (!isSubmissionOpen_()) {
      return { ok: false, error: 'वीडियो जमा करने की समय-सीमा समाप्त हो चुकी है।' };
    }
    if (!payload) return { ok: false, error: 'कोई डेटा प्राप्त नहीं हुआ।' };

    const required = [
      'teacherName', 'designation', 'mobile', 'schoolName', 'schoolType',
      'block', 'district', 'category', 'title', 'videoFormat',
      'targetClass', 'subject', 'language', 'description', 'keywords',
      'consentUse', 'consentOriginal'
    ];
    for (let i = 0; i < required.length; i++) {
      const k = required[i];
      if (!payload[k] || String(payload[k]).trim() === '' || payload[k] === false) {
        return { ok: false, error: 'कृपया सभी अनिवार्य (*) फ़ील्ड भरें और दोनों सहमति बॉक्स पर टिक करें।' };
      }
    }

    const hasVideoFile = Boolean(payload.fileDataBase64 && payload.fileName);
    const hasExtLink = Boolean(payload.externalLink && String(payload.externalLink).trim() !== '');
    if (!hasVideoFile && !hasExtLink) {
      return { ok: false, error: 'कृपया या तो वीडियो/रील फ़ाइल चुनें या Drive/YouTube लिंक दें।' };
    }

    lock.waitLock(30000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = getOrCreateRecordsSheet_(ss);

    const districtClean = sanitizeFolderName_(payload.district);
    const distCode = makeDistrictCode_(payload.district);
    const year = new Date().getFullYear();
    const serial = Math.max(1, sheet.getLastRow());
    const videoId = 'UDGAM-' + distCode + '-' + year + '-' + padNumber_(serial, 6);
    const teacherId = 'TCH-' + distCode + '-' + sanitizeFilePart_(payload.mobile).slice(-6);

    const rootFolder = getOrCreateRootFolder_();
    const distFolder = getOrCreateSubFolder_(rootFolder, districtClean);
    const safeName = sanitizeFilePart_(payload.teacherName).slice(0, 22);
    const safeTitle = sanitizeFilePart_(payload.title).slice(0, 28);

    let fileUrl = '';
    let fileId = '';
    let fileSizeMb = 0;

    if (hasVideoFile) {
      const mimeType = payload.mimeType || 'video/mp4';
      const bytes = Utilities.base64Decode(payload.fileDataBase64);
      fileSizeMb = Number((bytes.length / (1024 * 1024)).toFixed(2));
      if (fileSizeMb > CONFIG.MAX_FILE_SIZE_MB) {
        return { ok: false, error: 'फ़ाइल ' + fileSizeMb + ' MB की है। अधिकतम सीमा ' + CONFIG.MAX_FILE_SIZE_MB + ' MB है।' };
      }
      const ext = getExtension_(payload.fileName, mimeType);
      const fname = videoId + '_' + safeName + '_' + safeTitle + ext;
      const file = distFolder.createFile(Utilities.newBlob(bytes, mimeType, fname));
      file.setDescription(
        'Video ID: ' + videoId + ' | Format: ' + payload.videoFormat +
        ' | Teacher: ' + payload.teacherName + ' (' + payload.mobile + ')' +
        ' | School: ' + payload.schoolName + ' | District: ' + payload.district +
        ' | Category: ' + payload.category + ' | Title: ' + payload.title +
        ' | Keywords: ' + payload.keywords
      );
      fileUrl = file.getUrl();
      fileId = file.getId();
    }

    let supportUrl = '';
    if (payload.supportBase64 && payload.supportFileName) {
      const sBytes = Utilities.base64Decode(payload.supportBase64);
      if (sBytes.length / (1024 * 1024) <= CONFIG.MAX_SUPPORT_SIZE_MB) {
        const sFile = distFolder.createFile(
          Utilities.newBlob(sBytes, payload.supportMimeType || 'application/octet-stream', videoId + '_SUPPORT_' + payload.supportFileName)
        );
        supportUrl = sFile.getUrl();
      }
    }

    const nowStr = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');

    sheet.appendRow([
      videoId, nowStr, teacherId,
      String(payload.participantRole || 'शिक्षक / शिक्षिका').trim(),
      String(payload.teacherName).trim(),
      String(payload.designation).trim(),
      String(payload.gender || '').trim(),
      String(payload.mobile).trim(),
      String(payload.altContact || '').trim(),
      String(payload.email || '').trim(),
      String(payload.schoolName).trim(),
      String(payload.schoolType).trim(),
      String(payload.village || '').trim(),
      String(payload.block).trim(),
      String(payload.state || 'Uttar Pradesh').trim(),
      String(payload.district).trim(),
      String(payload.category).trim(),
      String(payload.customTopic || '').trim(),
      String(payload.title).trim(),
      String(payload.videoFormat).trim(),
      String(payload.targetClass).trim(),
      String(payload.subject).trim(),
      String(payload.language).trim(),
      String(payload.description).trim(),
      String(payload.keywords).trim(),
      fileUrl, fileId, fileSizeMb,
      String(payload.externalLink || '').trim(),
      supportUrl,
      'Pending',
      'हाँ (दोनों सहमति स्वीकृत)',
      ''
    ]);

    return { ok: true, videoId: videoId, teacherId: teacherId, fileSizeMb: fileSizeMb };
  } catch (err) {
    return { ok: false, error: 'अपलोड त्रुटि: ' + err.message };
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

function adminGetRecords(password) {
  if (String(password || '') !== CONFIG.ADMIN_PASSWORD) {
    return { ok: false, error: 'गलत Admin पासवर्ड।' };
  }
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = getOrCreateRecordsSheet_(ss);
  const lastRow = sheet.getLastRow();
  const records = [];
  if (lastRow > 1) {
    const data = sheet.getRange(2, 1, lastRow - 1, 33).getValues();
    for (let i = data.length - 1; i >= 0; i--) {
      const r = data[i];
      if (!r[0]) continue;
      records.push({
        rowNumber: i + 2,
        videoId: String(r[0]), timestamp: String(r[1]), teacherId: String(r[2]),
        participantRole: String(r[3]), teacherName: String(r[4]), designation: String(r[5]), mobile: String(r[7]),
        email: String(r[9]), schoolName: String(r[10]), schoolType: String(r[11]),
        block: String(r[13]), state: String(r[14]), district: String(r[15]), category: String(r[16]),
        customTopic: String(r[17]), title: String(r[18]), videoFormat: String(r[19]),
        targetClass: String(r[20]), subject: String(r[21]), language: String(r[22]),
        description: String(r[23]), keywords: String(r[24]),
        videoUrl: String(r[25] || r[28] || ''), fileSizeMb: r[27],
        supportUrl: String(r[29] || ''), status: String(r[30] || 'Pending'),
        reviewNote: String(r[32] || '')
      });
    }
  }
  return { ok: true, records: records, sheetUrl: ss.getUrl() };
}

function adminUpdateStatus(password, rowNumber, newStatus, reviewNote) {
  if (String(password || '') !== CONFIG.ADMIN_PASSWORD) {
    return { ok: false, error: 'गलत Admin पासवर्ड।' };
  }
  if (['Pending', 'Approved', 'Rejected', 'Deleted'].indexOf(newStatus) === -1) {
    return { ok: false, error: 'अमान्य स्थिति।' };
  }
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = getOrCreateRecordsSheet_(ss);
  const r = Number(rowNumber);
  if (r < 2 || r > sheet.getLastRow()) return { ok: false, error: 'रिकॉर्ड नहीं मिला।' };
  sheet.getRange(r, 31).setValue(newStatus);
  sheet.getRange(r, 33).setValue(String(reviewNote || '').trim());
  return { ok: true, rowNumber: r, status: newStatus, reviewNote: String(reviewNote || '').trim() };
}

function getOrCreateRecordsSheet_(ss) {
  let sheet = ss.getSheetByName(CONFIG.RECORDS_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.RECORDS_SHEET_NAME);
    const headers = [
      'Video_ID', 'Timestamp', 'Teacher_ID', 'Participant_Role', 'Teacher_Name', 'Designation', 'Gender',
      'Mobile_WhatsApp', 'Alt_Contact', 'Email', 'School_Name', 'School_Type',
      'Village_Cluster', 'Block', 'State', 'District', 'Category', 'Custom_Topic', 'Title',
      'Video_Format', 'Target_Class', 'Subject', 'Language', 'Description', 'Keywords',
      'Video_URL', 'File_ID', 'File_Size_MB', 'External_Link', 'Support_File_URL',
      'Status', 'Consent', 'Review_Note'
    ];
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function getOrCreateRootFolder_() {
  const it = DriveApp.getFoldersByName(CONFIG.ROOT_FOLDER_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFolder(CONFIG.ROOT_FOLDER_NAME);
}

function getOrCreateSubFolder_(parent, name) {
  const it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : parent.createFolder(name);
}

function padNumber_(num, size) {
  let s = String(num);
  while (s.length < size) s = '0' + s;
  return s;
}

function sanitizeFolderName_(name) {
  return String(name || 'OTHER').replace(/[\\/:*?"<>|]+/g, ' ').trim().toUpperCase();
}

function sanitizeFilePart_(text) {
  return String(text || 'clip').replace(/[^\u0900-\u097Fa-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '');
}

function makeDistrictCode_(district) {
  const d = String(district || 'UP').trim().toUpperCase();
  const map = { 'AZAMGARH':'AZM','JAUNPUR':'JNP','VARANASI':'VNS','LUCKNOW':'LKO','PRAYAGRAJ':'PRY','GORAKHPUR':'GKP','KANPUR':'KNP','AGRA':'AGR' };
  if (map[d]) return map[d];
  const ascii = d.replace(/[^A-Z]/g, '');
  return ascii.length >= 3 ? ascii.slice(0, 3) : 'UP';
}

function getExtension_(fileName, mimeType) {
  const m = String(fileName || '').match(/\.(mp4|mov|webm|mkv|avi|3gp)$/i);
  if (m) return m[0].toLowerCase();
  if (mimeType && mimeType.indexOf('webm') !== -1) return '.webm';
  if (mimeType && mimeType.indexOf('quicktime') !== -1) return '.mov';
  return '.mp4';
}
