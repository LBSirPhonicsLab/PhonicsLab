/* =====================================================================
   English Phonics Lab v6 — Dynamic Role-Based Visibility Gate
   When a user is signed in, hides all modules/links/cards they are NOT
   authorized for based on their Firestore `users/{uid}.scope.modules`.
   Super Admin (Level 1 Owner) always sees 100% of the website.
   ===================================================================== */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { FIREBASE_CONFIG, BOOTSTRAP_SUPER_ADMIN_EMAIL } from "/js/config/firebase-config.js";

function applyModuleVisibility(allowedSet) {
  document.querySelectorAll("[data-rbac-module]").forEach((el) => {
    const mod = el.getAttribute("data-rbac-module");
    if (!mod || allowedSet.has("ALL") || allowedSet.has(mod)) {
      el.style.display = "";
    } else {
      el.style.display = "none";
    }
  });

  // Hide Admin button for non-admins
  if (!allowedSet.has("ALL") && !allowedSet.has("admin_panel")) {
    document.querySelectorAll('[onclick*="v6AdminOverlay"]').forEach((el) => {
      el.style.display = "none";
    });
  }
}

try {
  const app = initializeApp(FIREBASE_CONFIG);
  const auth = getAuth(app);
  const db = getFirestore(app);

  onAuthStateChanged(auth, async (user) => {
    if (!user) return; // Public visitor sees default landing view
    try {
      const isOwner = (user.email || "").toLowerCase() === BOOTSTRAP_SUPER_ADMIN_EMAIL.toLowerCase();
      if (isOwner) {
        applyModuleVisibility(new Set(["ALL"]));
        return;
      }
      const snap = await getDoc(doc(db, "users", user.uid));
      if (!snap.exists()) return;
      const profile = snap.data();

      if (profile.role === "super_admin" && profile.status === "approved") {
        applyModuleVisibility(new Set(["ALL"]));
        return;
      }

      if (profile.status !== "approved") {
        // Non-approved user only sees the pending notice redirect link
        applyModuleVisibility(new Set([]));
        if (window.showV6Toast) {
          window.showV6Toast("आपका खाता अनुमोदन हेतु लंबित है। स्थिति देखने के लिए /admin खोलें।", "info", 5000);
        }
        return;
      }

      const mods = Array.isArray(profile.scope?.modules) ? profile.scope.modules : [];
      const allowed = new Set(mods.map((m) => String(m).trim().toLowerCase()));
      if (profile.role === "sub_admin") allowed.add("admin_panel");
      applyModuleVisibility(allowed);
    } catch (e) {
      // Non-fatal if Firestore is not enabled yet in Firebase Console
    }
  });
} catch (e) {}
