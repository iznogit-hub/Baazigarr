/**
 * Web Haptic Feedback Engine
 * Provides tactile vibration feedback on mobile browsers (Android / IG Webview)
 */

export const triggerHaptic = (pattern: "tap" | "deal" | "bet" | "win" | "heavy" | "damage") => {
  if (typeof window === "undefined" || !("vibrate" in navigator)) return;

  try {
    switch (pattern) {
      case "tap":
        navigator.vibrate(12);
        break;
      case "deal":
        navigator.vibrate([15, 20, 15]);
        break;
      case "bet":
        navigator.vibrate([25, 40, 25]);
        break;
      case "win":
        navigator.vibrate([40, 60, 40, 60, 80]);
        break;
      case "heavy":
      case "damage":
        navigator.vibrate([80, 100, 80]);
        break;
    }
  } catch {
    // Silent fallback if browser restricts vibration policies
  }
};
