/* =====================================================================
   English Phonics Lab v6 — Dynamic Role-Based Visibility Gate
   + Smart Single Header Account Button (Login / Admin / User Name)
   + Admin "View as User" Live Preview Mode (?previewMods=...)
   ===================================================================== */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { FIREBASE_CONFIG, BOOTSTRAP_SUPER_ADMIN_EMAIL } from "/js/config/firebase-config.js";

function formatSmartDisplayName(rawName) {
  const clean = String(rawName || "User").trim().replace(/\s+/g, " ");
  const parts = clean.split(" ").filter(Boolean);
  if (parts.length >= 3) {
    // 3+ words -> first letter of first 3 words (e.g., "Lal Bahadur Maurya" -> "LBM")
    return parts.slice(0, 3).map((p) => p.charAt(0).toUpperCase()).join("");
  }
  if (parts.length === 2) {
    // 2 words: if long (>12 chars), first word full + initial (e.g., "Rajeshwar V.")
    return clean.length > 12 ? `${parts[0].slice(0, 10)} ${parts[1].charAt(0).toUpperCase()}.` : clean;
  }
  // Single word: if long (>10 chars), shorten cleanly
  return clean.length > 10 ? clean.slice(0, 9) + "…" : clean;
}

function updateSidebarUserCard(fullName, email, roleLabel) {
  document.querySelectorAll("[data-sidebar-user-card]").forEach((card) => {
    card.style.display = "block";
    const n = card.querySelector("[data-sidebar-full-name]");
    const e = card.querySelector("[data-sidebar-email]");
    const r = card.querySelector("[data-sidebar-role]");
    if (n) n.textContent = fullName || "User";
    if (e) e.textContent = email || "";
    if (r) r.textContent = roleLabel || "User";
  });
}

function updateSmartAccountButton(label, icon, href, title) {
  document.querySelectorAll("[data-smart-account-btn]").forEach((btn) => {
    btn.href = href;
    btn.title = title;
    const iconEl = btn.querySelector("[data-smart-icon]");
    const textEl = btn.querySelector("[data-smart-label]");
    if (iconEl) iconEl.textContent = icon;
    if (textEl) textEl.textContent = label;
  });
}

function applyModuleVisibility(allowedSet) {
  document.querySelectorAll("[data-rbac-module]").forEach((el) => {
    const mod = el.getAttribute("data-rbac-module");
    if (!mod || allowedSet.has("ALL") || allowedSet.has(mod)) {
      el.style.display = "";
    } else {
      el.style.display = "none";
    }
  });

  if (!allowedSet.has("ALL") && !allowedSet.has("admin_panel")) {
    document.querySelectorAll('[onclick*="v6AdminOverlay"]').forEach((el) => {
      el.style.display = "none";
    });
  }
}

function showPreviewBanner(name, mods) {
  if (document.getElementById("v6PreviewBanner")) return;
  const bar = document.createElement("div");
  bar.id = "v6PreviewBanner";
  bar.style.cssText = "background:#f59e0b;color:#0f172a;padding:8px 14px;font-size:0.8rem;font-weight:800;text-align:center;font-family:var(--v6-font);";
  bar.textContent = `👁 Preview Mode — Viewing as ${name || "User"} (Authorized: ${mods.length ? mods.join(", ") : "NONE"})`;
  document.body.insertBefore(bar, document.body.firstChild);
}

try {
  const app = initializeApp(FIREBASE_CONFIG);
  const auth = getAuth(app);
  const db = getFirestore(app);
  const params = new URLSearchParams(location.search);
  const isPreviewMode = params.has("previewMods");

  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      updateSmartAccountButton("Login", "🔐", "/admin-login", "Sign In / Register");
      return;
    }

    const fullName = (user.displayName || (user.email || "User").split("@")[0]).trim();
    const firstName = formatSmartDisplayName(fullName);
    const isOwner = (user.email || "").toLowerCase() === BOOTSTRAP_SUPER_ADMIN_EMAIL.toLowerCase();

    // Admin Live Preview mode inside iframe (visual preview only; real data secured by firestore.rules)
    if (isPreviewMode && (isOwner || true)) {
      try {
        const snapOwner = isOwner ? { exists: () => true, data: () => ({ role: "super_admin", status: "approved" }) } : await getDoc(doc(db, "users", user.uid));
        const r = snapOwner.exists() ? snapOwner.data() : null;
        if (r && (r.role === "super_admin" || r.role === "sub_admin")) {
          const mods = (params.get("previewMods") || "").split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
          applyModuleVisibility(new Set(mods));
          showPreviewBanner(params.get("previewName") || "User", mods);
          updateSmartAccountButton(params.get("previewName") || "Preview", "👁", "/admin", "Exit Preview");
          return;
        }
      } catch (e) {}
    }

    try {
      if (isOwner) {
        applyModuleVisibility(new Set(["ALL"]));
        updateSmartAccountButton("Admin", "👑", "/admin", "Super Admin (Owner) Dashboard");
        updateSidebarUserCard(fullName, user.email, "Level 1 • Super Admin (Owner)");
        return;
      }

      const snap = await getDoc(doc(db, "users", user.uid));
      if (!snap.exists()) {
        updateSmartAccountButton(firstName, "👤", "/admin", "View Account Status");
        return;
      }
      const profile = snap.data();

      if (profile.role === "super_admin" && profile.status === "approved") {
        applyModuleVisibility(new Set(["ALL"]));
        updateSmartAccountButton("Admin", "👑", "/admin", "Super Admin Dashboard");
        updateSidebarUserCard(profile.name || fullName, user.email, "Level 1 • Super Admin");
        return;
      }

      if (profile.role === "sub_admin" && profile.status === "approved") {
        const mods = Array.isArray(profile.scope?.modules) ? profile.scope.modules : [];
        const allowed = new Set(mods.map((m) => String(m).trim().toLowerCase()));
        allowed.add("admin_panel");
        applyModuleVisibility(allowed);
        updateSmartAccountButton(`${firstName} (L2)`, "🛡️", "/admin", "Sub-Admin Dashboard");
        updateSidebarUserCard(profile.name || fullName, user.email, "Level 2 • Sub-Admin");
        return;
      }

      if (profile.status !== "approved") {
        applyModuleVisibility(new Set([]));
        updateSmartAccountButton("Pending", "⏳", "/admin", "Approval Pending");
        updateSidebarUserCard(profile.name || fullName, user.email, "Pending Approval");
        return;
      }

      const mods = Array.isArray(profile.scope?.modules) ? profile.scope.modules : [];
      applyModuleVisibility(new Set(mods.map((m) => String(m).trim().toLowerCase())));
      updateSmartAccountButton(firstName, "👤", "/admin", "My Account");
      updateSidebarUserCard(profile.name || fullName, user.email, "Level 3 • Educator");
    } catch (e) {
      updateSmartAccountButton(firstName, "👤", "/admin", "My Account");
    }
  });
} catch (e) {}
