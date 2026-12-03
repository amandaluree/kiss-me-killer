/* Kiss Me, Killer native bridge (same pattern as Swoonfolk).
   Inside the iOS / Android app (Capacitor) this talks to the phone; in a browser every call is a no-op.
   Purchases (RevenueCat) can be added here later, exactly as in Swoonfolk's native.js. */
(() => {
  'use strict';
  const Cap = window.Capacitor;
  const isNative = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform());
  const P = isNative ? Cap.Plugins : {};
  window.Native = {
    isNative,
    platform: isNative ? Cap.getPlatform() : 'web',
    haptic(style) {
      if (P.Haptics) P.Haptics.impact({ style: String(style || 'light').toUpperCase() }).catch(() => {});
    },
  };
  if (P.StatusBar) P.StatusBar.setStyle({ style: 'DARK' }).catch(() => {});
})();
