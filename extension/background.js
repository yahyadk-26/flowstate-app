// FlowState Study Shield - Background Service Worker

let appState = {
  isBlocking: false,
  remainingSeconds: 0,
  allowedDomains: [
    "missionjeet.com",
    "gemini.google.com",
    "youtube.com",
    "youtu.be",
    "googlevideo.com",
    "ytimg.com",
    "accounts.google.com",
    "google.com",
    "gstatic.com"
  ]
};

const BRIDGE_URL = "http://127.0.0.1:5174/api/status";
const DEFLECT_URL = "http://127.0.0.1:5174/api/deflect";

// Check if a URL belongs to the allowed whitelist
function isUrlAllowed(urlStr) {
  if (!urlStr) return true;

  try {
    const url = new URL(urlStr);

    // Always allow browser internal schemes, extensions, and local dev
    if (
      url.protocol === 'chrome:' ||
      url.protocol === 'chrome-extension:' ||
      url.protocol === 'edge:' ||
      url.protocol === 'about:' ||
      url.hostname === 'localhost' ||
      url.hostname === '127.0.0.1'
    ) {
      return true;
    }

    const host = url.hostname.toLowerCase();

    // Check if the host matches or is a subdomain of any allowed domain
    return appState.allowedDomains.some(allowed => {
      const cleanAllowed = allowed.toLowerCase().trim();
      return host === cleanAllowed || host.endsWith('.' + cleanAllowed);
    });
  } catch (e) {
    return true;
  }
}

// Notify bridge that a distraction was blocked
function notifyDeflection() {
  fetch(DEFLECT_URL, { method: 'POST' }).catch(() => {});
}

// Redirect tab if not allowed
function filterTab(tabId, url) {
  if (!appState.isBlocking) return;
  if (!url) return;

  // Don't loop redirect if already on blocked.html
  const blockedPageUrl = chrome.runtime.getURL('blocked.html');
  if (url.startsWith(blockedPageUrl)) return;

  if (!isUrlAllowed(url)) {
    notifyDeflection();
    const target = `${blockedPageUrl}?blocked=${encodeURIComponent(url)}&remain=${appState.remainingSeconds}`;
    chrome.tabs.update(tabId, { url: target });
  }
}

// Monitor navigation in real time
chrome.webNavigation.onBeforeNavigate.addListener((details) => {
  if (details.frameId === 0) {
    filterTab(details.tabId, details.url);
  }
});

// Periodic sync with the FlowState desktop app
async function syncWithDesktopApp() {
  try {
    const response = await fetch(BRIDGE_URL, { cache: 'no-store' });
    if (response.ok) {
      const data = await response.json();
      const wasBlocking = appState.isBlocking;

      appState.isBlocking = !!data.isBlocking;
      appState.remainingSeconds = data.remainingSeconds || 0;
      if (Array.isArray(data.allowedDomains) && data.allowedDomains.length > 0) {
        appState.allowedDomains = data.allowedDomains;
      }

      // If timer just started, immediately check all open tabs to close distractions
      if (!wasBlocking && appState.isBlocking) {
        chrome.tabs.query({}, (tabs) => {
          tabs.forEach(tab => {
            if (tab.id && tab.url) {
              filterTab(tab.id, tab.url);
            }
          });
        });
      }

      chrome.storage.local.set({
        isBlocking: appState.isBlocking,
        remainingSeconds: appState.remainingSeconds,
        allowedDomains: appState.allowedDomains
      });
    }
  } catch (err) {
    if (appState.isBlocking) {
      appState.isBlocking = false;
      chrome.storage.local.set({ isBlocking: false });
    }
  }
}

setInterval(syncWithDesktopApp, 1000);
syncWithDesktopApp();
