// PWA Registration & Smart Install Prompt for English Phonics Lab v6
(function () {
  let deferredPrompt = null;

  function isStandalone() {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  }

  function isIOS() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  }

  function updateInstallButtons(show) {
    document.querySelectorAll('[data-pwa-install]').forEach((btn) => {
      if (isStandalone()) {
        btn.style.display = 'none';
      } else {
        btn.style.display = show ? 'inline-flex' : 'inline-flex';
      }
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    updateInstallButtons(true);
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    updateInstallButtons(false);
    if (window.showV6Toast) {
      window.showV6Toast('App installed! अब आप होम स्क्रीन से सीधे खोल सकते हैं।', 'success');
    }
  });

  window.triggerPwaInstall = async function () {
    if (isStandalone()) {
      if (window.showV6Toast) window.showV6Toast('यह ऐप पहले से आपके डिवाइस पर इंस्टॉल है।', 'info');
      return;
    }
    if (deferredPrompt) {
      deferredPrompt.prompt();
      try {
        const choice = await deferredPrompt.userChoice;
        if (choice && choice.outcome === 'accepted' && window.showV6Toast) {
          window.showV6Toast('इंस्टॉलेशन शुरू हो गया है!', 'success');
        }
      } catch (e) {}
      deferredPrompt = null;
      return;
    }
    if (isIOS()) {
      if (window.showV6Toast) {
        window.showV6Toast('iPhone/iPad: Safari में Share बटन दबाएं → "Add to Home Screen" चुनें।', 'info', 6000);
      } else {
        alert('iPhone/iPad: Safari में Share बटन दबाएं → "Add to Home Screen" चुनें।');
      }
      return;
    }
    if (window.showV6Toast) {
      window.showV6Toast('ब्राउज़र मेन्यू (⋮) खोलें और "Install app" या "Add to Home screen" चुनें।', 'info', 5000);
    } else {
      alert('ब्राउज़र मेन्यू (⋮) खोलें और "Install app" या "Add to Home screen" चुनें।');
    }
  };

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js')
        .then(() => {
          // Service Worker active
        })
        .catch(() => {
          // Non-fatal offline registration error
        });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateInstallButtons(!isStandalone());
  });
})();
