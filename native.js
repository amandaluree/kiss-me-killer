/* Kiss Me, Killer native bridge (same pattern as Swoonfolk).
   Inside the iOS / Android app (Capacitor) this talks to the phone; in a browser every call is a no-op.
   Purchases (RevenueCat) can be added here later, exactly as in Swoonfolk's native.js. */
(() => {
  'use strict';
  const Cap = window.Capacitor;
  const isNative = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform());
  const P = isNative ? Cap.Plugins : {};
  const Review = isNative && Cap.getPlatform() === 'ios' && Cap.registerPlugin ? Cap.registerPlugin('Review') : null;
  window.Native = {
    isNative,
    platform: isNative ? Cap.getPlatform() : 'web',
    haptic(style) {
      if (P.Haptics) P.Haptics.impact({ style: String(style || 'light').toUpperCase() }).catch(() => {});
    },
    /* The App Store rating prompt (ReviewPlugin in ios/App/App/CapacitorView.swift). iOS limits it to
       three times a year and decides whether to show it; on top of that we ask at most once every
       30 days. Call it after a happy moment, never mid-game or after a death. */
    askForRating() {
      if (!Review) return;
      const KEY = 'kmk-asked-rating', last = +localStorage.getItem(KEY) || 0;
      if (Date.now() - last < 30 * 864e5) return;
      localStorage.setItem(KEY, String(Date.now()));
      Review.request().catch(() => {});
    },
  };
  if (P.StatusBar) P.StatusBar.setStyle({ style: 'DARK' }).catch(() => {});

  /* Saves. iOS may clear a WebView's localStorage when the phone runs low on space, so in the app every
     kmk- key is also written to Preferences (UserDefaults), which iOS keeps. The game still reads and
     writes localStorage as before; this mirrors each change, and on launch puts back anything that went
     missing, then reloads once so the game starts with it. */
  const Prefs = P.Preferences;
  if (Prefs) {
    const ours = k => typeof k === 'string' && k.startsWith('kmk-');
    const set = Storage.prototype.setItem, remove = Storage.prototype.removeItem;
    Storage.prototype.setItem = function (k, v) {
      set.call(this, k, v);
      if (this === localStorage && ours(k)) Prefs.set({ key: k, value: String(v) }).catch(() => {});
    };
    Storage.prototype.removeItem = function (k) {
      remove.call(this, k);
      if (this === localStorage && ours(k)) Prefs.remove({ key: k }).catch(() => {});
    };
    (async () => {
      const { keys } = await Prefs.keys();
      let restored = 0;
      for (const k of keys.filter(ours)) {
        if (localStorage.getItem(k) !== null) continue;
        const { value } = await Prefs.get({ key: k });
        if (value !== null) { set.call(localStorage, k, value); restored++; }
      }
      // copy anything only in localStorage (saves from before this update) across to Preferences
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (ours(k) && !keys.includes(k)) await Prefs.set({ key: k, value: localStorage.getItem(k) });
      }
      if (restored && !sessionStorage.getItem('kmk-restored')) { sessionStorage.setItem('kmk-restored', '1'); location.reload(); }
    })().catch(() => {});
  }
})();
