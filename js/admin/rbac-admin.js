import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  addDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { FIREBASE_CONFIG, BOOTSTRAP_SUPER_ADMIN_EMAIL } from "/js/config/firebase-config.js";
import { UNIVERSAL_TEMPLATES } from "/js/config/templates-config.js";

const app = initializeApp(FIREBASE_CONFIG);
const auth = getAuth(app);
const db = getFirestore(app);

const MODULE_OPTIONS = [
  { id: "phonetics", label: "Phonics Lab" },
  { id: "biodiversity", label: "Biodiversity" },
  { id: "udgam", label: "UDGAM" },
  { id: "workshop", label: "Workshop" },
  { id: "library", label: "Library" }
];

// ================= 30-Minute Inactivity Auto-Logout =================
const IDLE_LIMIT_MS = 30 * 60 * 1000;
const IDLE_WARN_MS = 28 * 60 * 1000;
let idleRemainingMs = IDLE_LIMIT_MS;
let idleWarned = false;
let idleInterval = null;

function formatMmSs(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const m = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const s = String(totalSec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function resetIdleTimer() {
  idleRemainingMs = IDLE_LIMIT_MS;
  idleWarned = false;
  const badge = document.getElementById("idleTimerBadge");
  if (badge) badge.textContent = "⏱ " + formatMmSs(idleRemainingMs);
}

function startIdleMonitor() {
  if (idleInterval) clearInterval(idleInterval);
  ["mousemove", "mousedown", "keydown", "touchstart", "scroll"].forEach((ev) => {
    window.addEventListener(ev, resetIdleTimer, { passive: true });
  });
  resetIdleTimer();
  idleInterval = setInterval(async () => {
    idleRemainingMs -= 1000;
    const badge = document.getElementById("idleTimerBadge");
    if (badge) badge.textContent = "⏱ " + formatMmSs(idleRemainingMs);
    if (idleRemainingMs <= (IDLE_LIMIT_MS - IDLE_WARN_MS) && !idleWarned) {
      idleWarned = true;
      showAlert("⚠️ सुरक्षा चेतावनी: 2 मिनट में ऑटोमैटिक लॉगआउट हो जाएगा। जारी रखने के लिए माउस/कीबोर्ड का उपयोग करें।", "err");
    }
    if (idleRemainingMs <= 0) {
      clearInterval(idleInterval);
      if (currentUser && myProfile) {
        await writeAudit("auto_logout_idle", currentUser.uid, "Session expired after 30 minutes of inactivity");
      }
      await signOut(auth);
      location.href = "/admin-login?reason=timeout";
    }
  }, 1000);
}

let currentUser = null;
let myProfile = null;
let allUsers = [];
let subAdmins = [];

const alertBox = document.getElementById("panelAlert");
function showAlert(msg, type = "info") {
  alertBox.textContent = msg;
  alertBox.className = "adm-alert show " + type;
  setTimeout(() => { alertBox.className = "adm-alert"; }, 4500);
}

function escapeHtml(s) {
  return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function roleLabel(role) {
  if (role === "super_admin") return '<span class="adm-badge l1">Level 1 • Owner</span>';
  if (role === "sub_admin") return '<span class="adm-badge l2">Level 2 • Sub-Admin</span>';
  return '<span class="adm-badge l3">Level 3 • User</span>';
}

function statusBadge(status) {
  return `<span class="adm-badge ${escapeHtml(status || "pending")}">${escapeHtml((status || "pending").toUpperCase())}</span>`;
}

async function writeAudit(action, targetUid, details) {
  try {
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // Auto-expire after 30 days (Firestore TTL)
    await addDoc(collection(db, "audit_logs"), {
      actorUid: currentUser.uid,
      actorEmail: currentUser.email || "",
      actorRole: myProfile.role,
      targetUid: targetUid || "",
      action,
      details,
      timestamp: serverTimestamp(),
      expiresAt
    });
  } catch (e) {}
}

function switchTab(tab) {
  document.querySelectorAll("#viewTabs button").forEach((b) => {
    b.classList.toggle("primary", b.dataset.tab === tab);
  });
  document.querySelectorAll("[data-side-tab]").forEach((b) => {
    b.classList.toggle("active", b.dataset.sideTab === tab);
  });
  document.getElementById("usersSection").style.display = tab === "users" ? "" : "none";
  document.getElementById("l2Section").style.display = tab === "l2" ? "" : "none";
  document.getElementById("previewSection").style.display = tab === "preview" ? "" : "none";
  document.getElementById("templatesSection").style.display = tab === "templates" ? "" : "none";
  document.getElementById("logsSection").style.display = tab === "logs" ? "" : "none";
  if (tab === "preview") {
    populatePreviewDropdown();
    const sel = document.getElementById("previewUserSelect");
    if (sel && sel.value) openUserPreview(sel.value);
  }
  if (tab === "templates") {
    loadCustomSchemas().then(() => renderTemplatesHub());
  }
}

let pendingUpload = null;
let customSchemas = {};

async function loadCustomSchemas() {
  try {
    const snap = await getDocs(collection(db, "template_schemas"));
    customSchemas = {};
    snap.forEach((d) => {
      if (Array.isArray(d.data().columns)) customSchemas[d.id] = d.data().columns;
    });
  } catch (e) {}
}

function getTemplateColumns(t) {
  return customSchemas[t.id] && customSchemas[t.id].length ? customSchemas[t.id] : t.columns;
}

function downloadBlob(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

function parseCsvSimple(text) {
  const lines = text.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map((h) => h.trim().replace(/^"|"$/g, ""));
  return lines.slice(1).map((line) => {
    const vals = line.split(",").map((v) => v.trim().replace(/^"|"$/g, ""));
    const obj = {};
    headers.forEach((h, i) => { obj[h] = vals[i] ?? ""; });
    return obj;
  });
}

function renderTemplatesHub() {
  const grid = document.getElementById("templatesGrid");
  if (!grid) return;
  grid.innerHTML = UNIVERSAL_TEMPLATES.map((t) => {
    const cols = getTemplateColumns(t);
    const editBtn = myProfile && myProfile.role === "super_admin"
      ? `<button type="button" class="adm-btn sm warn" data-tpl-edit="${t.id}">✏️ Edit Columns</button>`
      : "";
    return `
    <div style="padding:16px; border-radius:14px; background:var(--v6-bg-soft); border:1px solid var(--v6-border);">
      <div style="font-size:1.3rem; margin-bottom:6px;">${t.icon}</div>
      <strong style="display:block; font-size:0.94rem;">${escapeHtml(t.title)}</strong>
      <small style="display:block; color:var(--v6-text-muted); margin:4px 0 10px;">${escapeHtml(t.desc)}</small>
      <div style="font-size:0.72rem; color:var(--v6-text-soft); margin-bottom:10px;">
        Columns: <code>${escapeHtml(cols.join(", "))}</code>
      </div>
      <div id="tplEditBox_${t.id}" style="display:none; margin-bottom:10px;">
        <input class="adm-input" id="tplColsInp_${t.id}" style="min-height:34px; font-size:0.76rem; margin-bottom:6px;" value="${escapeHtml(cols.join(", "))}" placeholder="col1, col2, col3">
        <button type="button" class="adm-btn sm success" data-tpl-save-cols="${t.id}">💾 Save Schema</button>
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px;">
        <button type="button" class="adm-btn sm" data-tpl-dl-csv="${t.id}">⬇ CSV Template</button>
        <button type="button" class="adm-btn sm" data-tpl-dl-json="${t.id}">⬇ JSON Template</button>
        ${editBtn}
      </div>
      <label class="adm-btn sm primary" style="cursor:pointer;">
        ⬆ Upload Filled File
        <input type="file" accept=".csv,.json" data-tpl-upload="${t.id}" style="display:none;">
      </label>
    </div>`;
  }).join("");

  grid.querySelectorAll("[data-tpl-edit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const box = document.getElementById("tplEditBox_" + btn.dataset.tplEdit);
      if (box) box.style.display = box.style.display === "none" ? "" : "none";
    });
  });

  grid.querySelectorAll("[data-tpl-save-cols]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.tplSaveCols;
      const raw = document.getElementById("tplColsInp_" + id).value;
      const cols = raw.split(",").map((x) => x.trim()).filter(Boolean);
      if (!cols.length) {
        showAlert("कम से कम 1 कॉलम आवश्यक है।", "err");
        return;
      }
      await setDoc(doc(db, "template_schemas", id), {
        columns: cols,
        updatedBy: currentUser.uid,
        updatedAt: serverTimestamp()
      });
      customSchemas[id] = cols;
      await writeAudit("update_template_schema", id, `Columns updated: ${cols.join(", ")}`);
      showAlert("Template schema updated! डाउनलोड और अपलोड दोनों अब नए कॉलम उपयोग करेंगे।", "ok");
      renderTemplatesHub();
    });
  });

  grid.querySelectorAll("[data-tpl-dl-csv]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = UNIVERSAL_TEMPLATES.find((x) => x.id === btn.dataset.tplDlCsv);
      const cols = getTemplateColumns(t);
      const header = cols.join(",");
      const row = cols.map((c) => `"${String(t.sample[c] ?? "").replace(/"/g, '""')}"`).join(",");
      downloadBlob(`${t.id}_template.csv`, header + "\n" + row + "\n", "text/csv;charset=utf-8;");
    });
  });

  grid.querySelectorAll("[data-tpl-dl-json]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = UNIVERSAL_TEMPLATES.find((x) => x.id === btn.dataset.tplDlJson);
      const cols = getTemplateColumns(t);
      const sampleObj = {};
      cols.forEach((c) => { sampleObj[c] = t.sample[c] ?? ""; });
      downloadBlob(`${t.id}_template.json`, JSON.stringify([sampleObj], null, 2), "application/json");
    });
  });

  grid.querySelectorAll("[data-tpl-upload]").forEach((inp) => {
    inp.addEventListener("change", async () => {
      const file = inp.files && inp.files[0];
      if (!file) return;
      const t = UNIVERSAL_TEMPLATES.find((x) => x.id === inp.dataset.tplUpload);
      const text = await file.text();
      let rows = [];
      try {
        rows = file.name.toLowerCase().endsWith(".json") ? JSON.parse(text) : parseCsvSimple(text);
        if (!Array.isArray(rows) || !rows.length) throw new Error("फ़ाइल में कोई वैध डेटा पंक्ति नहीं मिली।");
      } catch (err) {
        showAlert("फ़ाइल पढ़ने में त्रुटि: " + err.message, "err");
        inp.value = "";
        return;
      }

      const cols = getTemplateColumns(t);
      const firstKeys = Object.keys(rows[0] || {});
      const missingCols = cols.filter((c) => !firstKeys.includes(c));
      if (missingCols.length) {
        showAlert(`ये ज़रूरी कॉलम गायब हैं: ${missingCols.join(", ")} — कृपया सही टेम्पलेट उपयोग करें।`, "err");
        inp.value = "";
        return;
      }

      pendingUpload = { template: t, fileName: file.name, rows };
      document.getElementById("uploadPreviewBox").style.display = "";
      document.getElementById("uploadPreviewTitle").textContent = `Ready to route ${rows.length} row(s) → ${t.targetCollection}`;
      const previewRows = rows.slice(0, 5);
      document.getElementById("uploadPreviewTable").innerHTML = `
        <table class="adm-table">
          <thead><tr>${cols.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead>
          <tbody>${previewRows.map((r) => `<tr>${cols.map((c) => `<td>${escapeHtml(r[c])}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>`;
      inp.value = "";
    });
  });
}

const customTplFile = document.getElementById("customTplFile");
if (customTplFile) {
  customTplFile.addEventListener("change", async () => {
    const file = customTplFile.files && customTplFile.files[0];
    if (!file) return;
    const text = await file.text();
    let rows = [];
    try {
      rows = file.name.toLowerCase().endsWith(".json") ? JSON.parse(text) : parseCsvSimple(text);
      if (!Array.isArray(rows) || !rows.length) throw new Error("फ़ाइल में कोई वैध डेटा पंक्ति नहीं मिली।");
    } catch (err) {
      showAlert("फ़ाइल पढ़ने में त्रुटि: " + err.message, "err");
      customTplFile.value = "";
      return;
    }

    const detectedCols = Object.keys(rows[0] || {});
    const targetProjects = Array.from(document.querySelectorAll('input[name="customProj"]:checked')).map((c) => c.value);
    if (!targetProjects.length) {
      showAlert("कृपया कम से कम 1 प्रोजेक्ट चेकबॉक्स चुनें।", "err");
      customTplFile.value = "";
      return;
    }

    const rawName = (document.getElementById("customTplName").value || file.name.replace(/\.[^.]+$/, "")).trim();
    const slug = rawName.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "custom_dataset";
    const saveSchema = document.getElementById("saveSchemaAsTemplate").checked;

    pendingUpload = {
      template: { id: slug, title: rawName, targetCollection: "custom_" + slug, columns: detectedCols },
      fileName: file.name,
      rows,
      targetProjects,
      saveSchema
    };

    document.getElementById("uploadPreviewBox").style.display = "";
    document.getElementById("uploadPreviewTitle").textContent = `Custom Upload: ${rows.length} row(s) • ${detectedCols.length} cols → [${targetProjects.join(", ")}]`;
    const previewRows = rows.slice(0, 5);
    document.getElementById("uploadPreviewTable").innerHTML = `
      <table class="adm-table">
        <thead><tr>${detectedCols.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead>
        <tbody>${previewRows.map((r) => `<tr>${detectedCols.map((c) => `<td>${escapeHtml(r[c])}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>`;
    customTplFile.value = "";
  });
}

const confirmUploadBtn = document.getElementById("confirmUploadBtn");
if (confirmUploadBtn) {
  confirmUploadBtn.addEventListener("click", async () => {
    if (!pendingUpload) return;
    try {
      const { template, fileName, rows, targetProjects, saveSchema } = pendingUpload;
      const projects = targetProjects && targetProjects.length ? targetProjects : [template.id];
      if (saveSchema) {
        await setDoc(doc(db, "template_schemas", template.id), {
          title: template.title || template.id,
          columns: template.columns,
          targetProjects: projects,
          updatedBy: currentUser.uid,
          updatedAt: serverTimestamp()
        });
        customSchemas[template.id] = template.columns;
      }
      await addDoc(collection(db, "imported_datasets"), {
        templateId: template.id,
        targetCollection: template.targetCollection,
        targetProjects: projects,
        columns: template.columns,
        fileName,
        rowCount: rows.length,
        rows: rows.slice(0, 500),
        uploadedBy: currentUser.uid,
        uploadedByEmail: currentUser.email || "",
        uploadedAt: serverTimestamp()
      });
      await writeAudit("custom_template_upload", template.id, `Uploaded ${rows.length} rows (${fileName}) → Projects: ${projects.join(", ")}`);
      showAlert(`✅ ${rows.length} पंक्तियाँ सफलतापूर्वक [${projects.join(", ")}] के लिए सेव हो गईं!`, "ok");
      document.getElementById("uploadPreviewBox").style.display = "none";
      pendingUpload = null;
      await loadLogs();
    } catch (err) {
      showAlert("Upload failed: " + (err.message || err), "err");
    }
  });
}

function populatePreviewDropdown() {
  const sel = document.getElementById("previewUserSelect");
  if (!sel) return;
  const cur = sel.value;
  sel.innerHTML = ['<option value="">Choose a user to preview…</option>']
    .concat(allUsers.map((u) => {
      const mods = (u.scope?.modules || []).join(", ") || "none";
      return `<option value="${u.id}">${escapeHtml(u.name)} — [${escapeHtml(mods)}]</option>`;
    })).join("");
  if (cur) sel.value = cur;
}

function openUserPreview(uid) {
  const u = allUsers.find((x) => x.id === uid);
  const frame = document.getElementById("userPreviewFrame");
  const sub = document.getElementById("previewSubtitle");
  const heading = document.getElementById("previewHeading");
  const sel = document.getElementById("previewUserSelect");
  if (!frame) return;
  if (sel) sel.value = uid || "";
  if (!u) {
    frame.src = "/?previewMods=";
    return;
  }
  const mods = Array.isArray(u.scope?.modules) ? u.scope.modules : [];
  if (heading) heading.textContent = `👁 Previewing as: ${u.name}`;
  if (sub) sub.textContent = `Role: ${u.role} | Status: ${u.status} | Authorized Modules: ${mods.join(", ") || "NONE"}`;
  frame.src = `/?previewName=${encodeURIComponent(u.name)}&previewMods=${encodeURIComponent(mods.join(","))}&t=${Date.now()}`;
}

function renderUsersTable(filterText = "") {
  const tbody = document.getElementById("usersTableBody");
  const q = filterText.trim().toLowerCase();
  const isL1 = myProfile.role === "super_admin";

  const rows = allUsers.filter((u) => {
    if (!q) return true;
    return (u.name + " " + u.email + " " + (u.district || "") + " " + u.role).toLowerCase().includes(q);
  });

  if (!rows.length) {
    tbody.innerHTML = '<tr><td colspan="6" style="color:var(--v6-text-muted);text-align:center;padding:24px;">No users found.</td></tr>';
    return;
  }

  tbody.innerHTML = rows.map((u) => {
    const scopeDistricts = (u.scope && u.scope.districts ? u.scope.districts.join(", ") : "") || u.district || "—";
    const managerObj = subAdmins.find((s) => s.id === u.managedBy);
    const managerName = managerObj ? managerObj.name : (u.managedBy ? u.managedBy.slice(0, 6) + "…" : "Unassigned");

    let actions = "";
    const curMods = Array.isArray(u.scope?.modules) ? u.scope.modules : [];
    const checkboxesHtml = isL1 && u.id !== currentUser.uid
      ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
          ${MODULE_OPTIONS.map((m) => `<label style="display:inline-flex;align-items:center;gap:4px;font-size:0.72rem;cursor:pointer;color:var(--v6-text-soft);"><input type="checkbox" data-mod-chk="${u.id}" value="${m.id}" ${curMods.includes(m.id) ? "checked" : ""}> ${m.label}</label>`).join("")}
          <button class="adm-btn sm primary" data-act="savemods" data-id="${u.id}">Save Access</button>
        </div>`
      : "";

    const cleanPhone = String(u.mobile || u.phone || "").replace(/[^0-9]/g, "");
    const notifyMods = curMods.length ? curMods.join(", ") : "Assigned Modules";
    const notifyMsg = `नमस्ते ${u.name || ""}, आपका SCERT UP / English Phonics Lab खाता (${u.role}) स्वीकृत (Approved) हो गया है! अनुमति मॉड्यूल: ${notifyMods}. लॉगिन करें: https://lbsirphonicslab.web.app/admin-login`;
    const mailtoHref = `mailto:${encodeURIComponent(u.email || "")}?subject=${encodeURIComponent("SCERT UP Phonics Lab Account Approved")}&body=${encodeURIComponent(notifyMsg)}`;
    const waHref = cleanPhone
      ? `https://wa.me/${cleanPhone.length === 10 ? "91" + cleanPhone : cleanPhone}?text=${encodeURIComponent(notifyMsg)}`
      : `https://wa.me/?text=${encodeURIComponent(notifyMsg)}`;
    const notifyBtns = u.status === "approved"
      ? `<a class="adm-btn sm" href="${mailtoHref}" target="_blank" title="Send Approval Email">📧 Email</a><a class="adm-btn sm success" href="${waHref}" target="_blank" title="Send Approval WhatsApp">💬 WhatsApp</a>`
      : "";

    if (isL1 && u.id !== currentUser.uid) {
      const assignOptions = ['<option value="">Assign L2 Sub-Admin…</option>']
        .concat(subAdmins.map((s) => `<option value="${s.id}" ${s.id === u.managedBy ? "selected" : ""}>${escapeHtml(s.name)}</option>`))
        .join("");

      actions = `
        <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
          ${u.status !== "approved" ? `<button class="adm-btn sm success" data-act="status" data-id="${u.id}" data-val="approved">Approve</button>` : ""}
          ${u.status === "approved" ? `<button class="adm-btn sm warn" data-act="status" data-id="${u.id}" data-val="suspended">Suspend</button>` : ""}
          ${u.role === "user" ? `<button class="adm-btn sm primary" data-act="promote" data-id="${u.id}">Make L2</button>` : ""}
          ${u.role === "sub_admin" ? `<button class="adm-btn sm danger" data-act="demote" data-id="${u.id}">Revoke L2</button>` : ""}
          <button class="adm-btn sm" data-act="preview" data-id="${u.id}" title="View website exactly as this user sees it">👁 Preview</button>
          ${notifyBtns}
          ${u.role === "user" ? `<select class="adm-select" style="width:auto;min-height:32px;font-size:0.74rem;" data-act="assign" data-id="${u.id}">${assignOptions}</select>` : ""}
        </div>${checkboxesHtml}`;
    } else if (myProfile.role === "sub_admin" && u.role === "user" && u.managedBy === currentUser.uid) {
      actions = `
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          ${u.status !== "approved" ? `<button class="adm-btn sm success" data-act="status" data-id="${u.id}" data-val="approved">Approve</button>` : ""}
          ${u.status === "approved" ? `<button class="adm-btn sm warn" data-act="status" data-id="${u.id}" data-val="suspended">Suspend</button>` : ""}
        </div>`;
    } else {
      actions = '<span style="color:var(--v6-text-muted);font-size:0.76rem;">Owner / Protected</span>';
    }

    return `
      <tr>
        <td><strong>${escapeHtml(u.name)}</strong><br><small style="color:var(--v6-text-muted)">${escapeHtml(u.email)}</small></td>
        <td>${roleLabel(u.role)}</td>
        <td>${statusBadge(u.status)}</td>
        <td>${escapeHtml(scopeDistricts)}</td>
        <td>${escapeHtml(managerName)}</td>
        <td>${actions}</td>
      </tr>`;
  }).join("");

  tbody.querySelectorAll("[data-act]").forEach((el) => {
    const act = el.dataset.act;
    const id = el.dataset.id;
    if (act === "assign") {
      el.addEventListener("change", () => updateManagedBy(id, el.value));
    } else if (act === "status") {
      el.addEventListener("click", () => updateUserStatus(id, el.dataset.val));
    } else if (act === "promote") {
      el.addEventListener("click", () => updateUserRole(id, "sub_admin"));
    } else if (act === "demote") {
      el.addEventListener("click", () => updateUserRole(id, "user"));
    } else if (act === "preview") {
      el.addEventListener("click", () => {
        switchTab("preview");
        openUserPreview(id);
      });
    } else if (act === "savemods") {
      el.addEventListener("click", async () => {
        const checked = Array.from(tbody.querySelectorAll(`input[data-mod-chk="${id}"]:checked`)).map((c) => c.value);
        const target = allUsers.find((x) => x.id === id) || {};
        const districts = Array.isArray(target.scope?.districts) ? target.scope.districts : (target.district ? [target.district] : []);
        await updateDoc(doc(db, "users", id), {
          scope: { districts, modules: checked },
          updatedAt: serverTimestamp()
        });
        await writeAudit("update_modules", id, `Authorized modules: ${checked.join(", ") || "NONE"}`);
        showAlert("Module access checkboxes saved!", "ok");
        await loadAdminData();
      });
    }
  });
}

function renderL2Table() {
  const tbody = document.getElementById("l2TableBody");
  if (!subAdmins.length) {
    tbody.innerHTML = '<tr><td colspan="5" style="color:var(--v6-text-muted);text-align:center;padding:24px;">No Level 2 Sub-Admins yet. Promote any user from "Users & Approvals" tab.</td></tr>';
    return;
  }
  tbody.innerHTML = subAdmins.map((s) => `
    <tr>
      <td><strong>${escapeHtml(s.name)}</strong><br><small style="color:var(--v6-text-muted)">${escapeHtml(s.email)}</small></td>
      <td>${statusBadge(s.status)}</td>
      <td><input class="adm-input" style="min-height:34px;font-size:0.78rem;" data-l2-dist="${s.id}" value="${escapeHtml((s.scope?.districts || []).join(", "))}" placeholder="Lucknow, Prayagraj"></td>
      <td><input class="adm-input" style="min-height:34px;font-size:0.78rem;" data-l2-mod="${s.id}" value="${escapeHtml((s.scope?.modules || []).join(", "))}" placeholder="phonetics, biodiversity, udgam"></td>
      <td>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="adm-btn sm primary" data-l2-save="${s.id}">Save Scope</button>
          <button class="adm-btn sm danger" data-l2-revoke="${s.id}">Revoke L2</button>
        </div>
      </td>
    </tr>`).join("");

  tbody.querySelectorAll("[data-l2-save]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.l2Save;
      const distVal = tbody.querySelector(`[data-l2-dist="${id}"]`).value;
      const modVal = tbody.querySelector(`[data-l2-mod="${id}"]`).value;
      const districts = distVal.split(",").map((x) => x.trim()).filter(Boolean);
      const modules = modVal.split(",").map((x) => x.trim()).filter(Boolean);
      await updateDoc(doc(db, "users", id), {
        scope: { districts, modules },
        updatedAt: serverTimestamp()
      });
      await writeAudit("update_l2_scope", id, `Districts: ${districts.join(",")}; Modules: ${modules.join(",")}`);
      showAlert("Sub-Admin scope updated!", "ok");
      await loadAdminData();
    });
  });

  tbody.querySelectorAll("[data-l2-revoke]").forEach((btn) => {
    btn.addEventListener("click", () => updateUserRole(btn.dataset.l2Revoke, "user"));
  });
}

async function updateUserStatus(uid, status) {
  await updateDoc(doc(db, "users", uid), {
    status,
    approvedBy: currentUser.uid,
    updatedAt: serverTimestamp()
  });
  await writeAudit(status === "approved" ? "approve_user" : "suspend_user", uid, `Status set to ${status}`);
  showAlert(`User status updated to ${status.toUpperCase()}!`, "ok");
  await loadAdminData();
}

async function updateUserRole(uid, role) {
  await updateDoc(doc(db, "users", uid), {
    role,
    status: role === "sub_admin" ? "approved" : "approved",
    approvedBy: currentUser.uid,
    updatedAt: serverTimestamp()
  });
  await writeAudit(role === "sub_admin" ? "promote_l2" : "revoke_l2", uid, `Role changed to ${role}`);
  showAlert(`Role updated to ${role}!`, "ok");
  await loadAdminData();
}

async function updateManagedBy(uid, subAdminUid) {
  await updateDoc(doc(db, "users", uid), {
    managedBy: subAdminUid,
    updatedAt: serverTimestamp()
  });
  await writeAudit("move_user", uid, `Reassigned to L2: ${subAdminUid || "Unassigned"}`);
  showAlert("User assignment updated!", "ok");
  await loadAdminData();
}

async function loadLogs() {
  const tbody = document.getElementById("logsTableBody");
  try {
    const q = myProfile.role === "super_admin"
      ? query(collection(db, "audit_logs"), orderBy("timestamp", "desc"), limit(50))
      : query(collection(db, "audit_logs"), where("actorUid", "==", currentUser.uid), orderBy("timestamp", "desc"), limit(30));
    const snap = await getDocs(q);
    if (snap.empty) {
      tbody.innerHTML = '<tr><td colspan="4" style="color:var(--v6-text-muted);text-align:center;padding:20px;">No audit logs yet.</td></tr>';
      return;
    }
    tbody.innerHTML = snap.docs.map((d) => {
      const l = d.data();
      const dt = l.timestamp && l.timestamp.toDate ? l.timestamp.toDate().toLocaleString() : "—";
      return `<tr><td>${escapeHtml(dt)}</td><td>${escapeHtml(l.actorEmail)}<br><small style="color:var(--v6-text-muted)">${escapeHtml(l.actorRole)}</small></td><td><strong>${escapeHtml(l.action)}</strong></td><td>${escapeHtml(l.details)}</td></tr>`;
    }).join("");
  } catch (e) {
    tbody.innerHTML = '<tr><td colspan="4" style="color:var(--v6-text-muted);text-align:center;padding:20px;">Logs will appear after Firestore index is active.</td></tr>';
  }
}

async function loadAdminData() {
  const isL1 = myProfile.role === "super_admin";
  if (isL1) {
    const snap = await getDocs(collection(db, "users"));
    allUsers = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    subAdmins = allUsers.filter((u) => u.role === "sub_admin");
  } else {
    const q = query(collection(db, "users"), where("role", "==", "user"), where("managedBy", "==", currentUser.uid));
    const snap = await getDocs(q);
    allUsers = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    subAdmins = [myProfile];
  }

  const pendingCount = allUsers.filter((u) => u.status === "pending").length;
  document.getElementById("statTotal").textContent = allUsers.length;
  document.getElementById("statL2").textContent = subAdmins.length;
  document.getElementById("statPending").textContent = pendingCount;
  document.getElementById("statApproved").textContent = allUsers.filter((u) => u.status === "approved").length;

  // Smart Notification badge on Users & Approvals sidebar button
  const usersSideBtn = document.querySelector('[data-side-tab="users"]');
  if (usersSideBtn) {
    usersSideBtn.innerHTML = pendingCount > 0
      ? `👥 Users &amp; Approvals <span class="adm-badge pending" style="margin-left:auto;">${pendingCount}</span>`
      : `👥 Users &amp; Approvals`;
  }
  if (pendingCount > 0 && !window._admPendingNotified) {
    window._admPendingNotified = true;
    showAlert(`🔔 ${pendingCount} नया रजिस्ट्रेशन अनुमोदन (Approval) हेतु लंबित है।`, "info");
  }

  renderUsersTable(document.getElementById("userSearchInput").value || "");
  if (isL1) renderL2Table();
  await loadLogs();
}

document.getElementById("logoutBtn").addEventListener("click", async () => {
  await signOut(auth);
  location.href = "/admin-login";
});

document.getElementById("userSearchInput").addEventListener("input", (e) => {
  renderUsersTable(e.target.value);
});

const admVoiceBtn = document.getElementById("admVoiceSearchBtn");
if (admVoiceBtn) {
  admVoiceBtn.addEventListener("click", () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { showAlert("Voice search is supported on Chrome/Edge.", "info"); return; }
    const rec = new SR();
    rec.lang = "hi-IN";
    rec.interimResults = false;
    admVoiceBtn.textContent = "🔴";
    showAlert("🎤 बोलिए… (नाम, ईमेल या जनपद)", "info");
    rec.onresult = (ev) => {
      const spoken = ev.results?.[0]?.[0]?.transcript || "";
      const inp = document.getElementById("userSearchInput");
      if (inp && spoken) { inp.value = spoken; renderUsersTable(spoken); }
    };
    rec.onend = () => { admVoiceBtn.textContent = "🎤"; };
    rec.start();
  });
}

document.querySelectorAll("#viewTabs button").forEach((b) => {
  b.addEventListener("click", () => switchTab(b.dataset.tab));
});
document.querySelectorAll("[data-side-tab]").forEach((b) => {
  b.addEventListener("click", () => switchTab(b.dataset.sideTab));
});

const prevSel = document.getElementById("previewUserSelect");
if (prevSel) prevSel.addEventListener("change", (e) => openUserPreview(e.target.value));
const prevRef = document.getElementById("previewRefreshBtn");
if (prevRef) prevRef.addEventListener("click", () => openUserPreview(prevSel ? prevSel.value : ""));

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    location.href = "/admin-login";
    return;
  }
  currentUser = user;
  startIdleMonitor();
  document.getElementById("whoamiSubtitle").textContent = user.email || user.uid;

  try {
    const ref = doc(db, "users", user.uid);
    let snap = await getDoc(ref);
    if (!snap.exists()) {
      const isOwner = (user.email || "").toLowerCase() === BOOTSTRAP_SUPER_ADMIN_EMAIL.toLowerCase();
      await setDoc(ref, {
        name: user.displayName || (user.email || "").split("@")[0],
        email: user.email || "",
        role: isOwner ? "super_admin" : "user",
        status: isOwner ? "approved" : "pending",
        district: "",
        scope: { districts: isOwner ? ["ALL"] : [], modules: isOwner ? ["phonetics", "biodiversity", "udgam"] : [] },
        managedBy: "",
        approvedBy: isOwner ? "system_bootstrap" : "",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      snap = await getDoc(ref);
    }

    myProfile = { id: snap.id, ...snap.data() };
    const fullNameEl = document.getElementById("sidebarFullName");
    if (fullNameEl) fullNameEl.textContent = myProfile.name || user.displayName || user.email || "User";
    document.getElementById("roleBadgeHeader").outerHTML = roleLabel(myProfile.role);

    if (myProfile.role === "super_admin" || (myProfile.role === "sub_admin" && myProfile.status === "approved")) {
      document.getElementById("statsRow").style.display = "";
      document.getElementById("usersSection").style.display = "";
      if (myProfile.role === "super_admin") {
        document.getElementById("tabL2Btn").style.display = "";
        const sideL2 = document.getElementById("sideL2Btn");
        if (sideL2) sideL2.style.display = "";
        document.getElementById("usersHeading").textContent = "All Users & Approvals (Owner Override Active)";
      } else {
        document.getElementById("usersHeading").textContent = "My Assigned Level 3 Users";
      }
      await loadAdminData();
    } else {
      const l3 = document.getElementById("l3View");
      l3.style.display = "";
      if (myProfile.status === "approved") {
        document.getElementById("l3Title").textContent = "Welcome, " + myProfile.name;
        document.getElementById("l3Message").textContent = "आपका खाता सक्रिय (Approved) है। नीचे दिए गए मॉड्यूल का उपयोग करें।";
        document.getElementById("l3Links").innerHTML = `
          <a href="/" class="adm-btn primary">🗣️ English Phonics Lab</a>
          <a href="/biodiversity" class="adm-btn success">🌿 Biodiversity Hub</a>
          <a href="/udgam" class="adm-btn warn">🚀 UDGAM Dashboard</a>`;
      } else {
        document.getElementById("l3Title").textContent = "Approval Pending (अनुमोदन लंबित)";
        document.getElementById("l3Message").textContent = `आपका खाता (${myProfile.email}) अभी '${myProfile.status}' स्थिति में है। Level 2 Sub-Admin या Level 1 Super Admin के अप्रूवल के बाद आपको पूरा एक्सेस मिलेगा।`;
      }
    }
  } catch (err) {
    showAlert("Firestore अभी सक्रिय नहीं है या अनुमति नहीं है — कृपया Firebase Console में Authentication और Firestore Database को Enable करें। (" + (err.message || err) + ")", "err");
  }
});
