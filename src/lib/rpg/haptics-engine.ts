/**
 * MY DEMON IDOL: IRON LEGACY — Mobile Haptics Engine (Web Vibration API)
 * Adds visceral physical weight to anime combat, QTE parries, and Domain Expansions.
 */

export type CombatHapticPattern = 
  | "clash_pulse"      // Continuous heartbeat of army showdown
  | "perfect_parry"    // Sharp mechanical snap
  | "crit_strike"      // Double heavy impact
  | "sakuga_rumble"    // 1080p Black Flash Domain Expansion
  | "damage_taken"     // Recoil vibration
  | "light_tap"        // UI rhythm interaction
  | "overdrive_charged"; // Escalating hum

export class HapticsEngine {
  private static isSupported = typeof navigator !== "undefined" && "vibrate" in navigator;

  public static trigger(pattern: CombatHapticPattern): void {
    if (!this.isSupported) return;

    try {
      switch (pattern) {
        case "clash_pulse":
          navigator.vibrate([10, 100, 10, 100]);
          break;
        case "perfect_parry":
          navigator.vibrate([50, 50, 100]);
          break;
        case "crit_strike":
          navigator.vibrate([80, 30, 120]);
          break;
        case "damage_taken":
          navigator.vibrate([120, 40, 80]);
          break;
        case "sakuga_rumble":
          navigator.vibrate([400, 50, 400, 50, 800]);
          break;
        case "overdrive_charged":
          navigator.vibrate([20, 20, 40, 20, 60, 20, 100]);
          break;
        case "light_tap":
        default:
          navigator.vibrate(15);
          break;
      }
    } catch {
      // Gracefully ignore vibration errors on unsupported or battery-saver devices
    }
  }

  public static stop(): void {
    if (this.isSupported) {
      try {
        navigator.vibrate(0);
      } catch {}
    }
  }
}
