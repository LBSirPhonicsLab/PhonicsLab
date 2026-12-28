/* =====================================================================
   SCERT UP Unified Portal — Zero-Cache Auto-Refresh Engine (auto-fresh.js)
   Automatically detects new deployments via /version.json and clears
   stale Service Worker caches + reloads once so users NEVER need Ctrl+F5.
   ===================================================================== */
(function () {
  if (window.__SCERT_AUTO_FRESH__) return;
  window.__SCERT_AUTO_FRESH__ = true;

  const STORAGE_KEY = 'scert_live_build_version';
  const CHECK_INTERVAL_MS = 60000; // check every 60s while tab is open
  let checking = false;

  async function clearAllCaches() {
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.update().catch(() => {})));
      }
    } catch (e) {}
  }

  async function checkForNewVersion() {
    if (checking || !navigator.onLine) return;
    checking = true;
    try {
      const res = await fetch('/version.json?t=' + Date.now(), {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate', 'Pragma': 'no-cache' }
      });
      if (!res.ok) return;
      const data = await res.json();
      const serverVersion = String(data && data.version ? data.version : '');
      if (!serverVersion) return;

      const localVersion = localStorage.getItem(STORAGE_KEY);
      if (!localVersion) {
        localStorage.setItem(STORAGE_KEY, serverVersion);
        return;
      }

      if (localVersion !== serverVersion) {
        localStorage.setItem(STORAGE_KEY, serverVersion);
        await clearAllCaches();
        const url = new URL(window.location.href);
        url.searchParams.set('_v', Date.now().toString(36));
        window.location.replace(url.toString());
      }
    } catch (e) {
    } finally {
      checking = false;
    }
  }

  // Clean up one-time ?_v=... parameter from address bar after reload
  try {
    const cleanUrl = new URL(window.location.href);
    if (cleanUrl.searchParams.has('_v')) {
      cleanUrl.searchParams.delete('_v');
      window.history.replaceState({}, document.title, cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
    }
  } catch (e) {}

  // Check immediately on load, when tab becomes visible again, and periodically
  if (document.readyState === 'complete') {
    checkForNewVersion();
  } else {
    window.addEventListener('load', checkForNewVersion, { once: true });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') checkForNewVersion();
  });
  setInterval(checkForNewVersion, CHECK_INTERVAL_MS);
})();
