import { 
  RhythmHitQuality, 
  RhythmQTEPrompt, 
  ShowdownState, 
  OccultSquadUnit 
} from "./rpg-combat-types";
import { HapticsEngine } from "./haptics-engine";

export const DEFAULT_BPM = 128; // 128 BPM = ~468.75ms per quarter-note beat

export const DEFAULT_OCCULT_SQUAD: OccultSquadUnit[] = [
  {
    id: "unit-fanatics",
    tier: "FANATIC",
    name: "Obsessed Fanatics",
    count: 24,
    maxHp: 1200,
    currentHp: 1200,
    attack: 45,
    defense: 20,
    roleDescription: "Frontline cultist swarm that absorbs initial wave damage.",
  },
  {
    id: "unit-trainees",
    tier: "TRAINEE",
    name: "Shadow Trainees",
    count: 6,
    maxHp: 650,
    currentHp: 650,
    attack: 85,
    defense: 35,
    roleDescription: "Agile flankers dealing rapid bleeding damage during clashes.",
  },
  {
    id: "unit-ciphers",
    tier: "CIPHER",
    name: "Techwear Ciphers",
    count: 3,
    maxHp: 500,
    currentHp: 500,
    attack: 70,
    defense: 50,
    roleDescription: "Acoustic frequency weavers projecting harmonic barrier shields.",
  },
  {
    id: "unit-titans",
    tier: "TITAN",
    name: "Bio-Mech Titans",
    count: 2,
    maxHp: 1800,
    currentHp: 1800,
    attack: 160,
    defense: 120,
    roleDescription: "Heavy armored bouncers executing devastating stagger parries.",
  },
  {
    id: "unit-apex",
    tier: "APEX",
    name: "Sovereign Contract Beast",
    count: 1,
    maxHp: 2500,
    currentHp: 2500,
    attack: 320,
    defense: 150,
    roleDescription: "Ancient celestial entity unlocking the 1080p Domain Expansion.",
  },
];

export class RhythmEngine {
  private bpm: number;
  private beatIntervalMs: number;
  private startTime: number;

  constructor(bpm: number = DEFAULT_BPM) {
    this.bpm = bpm;
    this.beatIntervalMs = (60 / bpm) * 1000;
    this.startTime = Date.now();
  }

  /**
   * Reset beat clock timing to right now
   */
  public reset(bpm: number = this.bpm): void {
    this.bpm = bpm;
    this.beatIntervalMs = (60 / bpm) * 1000;
    this.startTime = Date.now();
  }

  /**
   * Evaluates player input timing relative to the active audio beat
   */
  public evaluateInputTiming(now: number = Date.now()): {
    quality: RhythmHitQuality;
    multiplier: number;
    deltaMs: number;
    overdriveGain: number;
  } {
    const elapsed = now - this.startTime;
    const remainder = elapsed % this.beatIntervalMs;
    // Distance from the nearest beat mark (either just passed or incoming)
    const deltaMs = Math.min(remainder, this.beatIntervalMs - remainder);

    if (deltaMs <= 110) {
      // PERFECT HIT: Right on the beat-drop!
      HapticsEngine.trigger("perfect_parry");
      return {
        quality: "PERFECT",
        multiplier: 3.0,
        deltaMs,
        overdriveGain: 20, // +20% Overdrive
      };
    } else if (deltaMs <= 240) {
      // GOOD HIT: In rhythm
      HapticsEngine.trigger("light_tap");
      return {
        quality: "GOOD",
        multiplier: 1.5,
        deltaMs,
        overdriveGain: 8, // +8% Overdrive
      };
    } else {
      // MISS: Off-beat
      HapticsEngine.trigger("damage_taken");
      return {
        quality: "MISS",
        multiplier: 1.0,
        deltaMs,
        overdriveGain: 2,
      };
    }
  }

  /**
   * Generates a new dynamic QTE Prompt
   */
  public generateNextQTE(actionType: "HEAL" | "STRIKE" | "PARRY"): RhythmQTEPrompt {
    const labels = {
      HEAL: { label: "💖 HARMONIC HEAL", sublabel: "TAP ON MELODY" },
      STRIKE: { label: "⚔️ CRIT STRIKE", sublabel: "TAP ON BASS KICK" },
      PARRY: { label: "🛡️ AEGIS PARRY", sublabel: "TAP ON SNARE CLAP" },
    };

    return {
      id: `qte_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      actionType,
      targetTimeMs: Date.now() + this.beatIntervalMs * 2,
      windowMs: this.beatIntervalMs,
      label: labels[actionType].label,
      sublabel: labels[actionType].sublabel,
    };
  }

  /**
   * Initialize a default Showdown state
   */
  public static createInitialShowdownState(): ShowdownState {
    return {
      armyHp: 4500,
      maxArmyHp: 4500,
      enemyArmyHp: 5000,
      maxEnemyArmyHp: 5000,
      overdrivePct: 0,
      stageHypePct: 50,
      isDomainExpanded: false,
      activeQTE: null,
      lastHitQuality: null,
    };
  }
}
