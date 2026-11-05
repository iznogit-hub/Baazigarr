/**
 * DETERMINISTIC 2D FIGHTING GAME FRAME-DATA ARCHITECTURE
 * Inspired by Tekken 7 & KOF XIII.
 * Units: Discrete 60Hz frames (1 frame = 16.66ms).
 */

export type FighterActionState =
  | "IDLE"
  | "WALK_FWD"
  | "WALK_BACK"     // Also acts as GUARD/BLOCK if incoming active hitbox!
  | "DASH_FWD"
  | "BACKDASH"     // Has invincibility frames (i-frames)
  | "JUMP_STARTUP"
  | "JUMP_AIR"
  | "JUMP_LANDING"
  | "ATTACK_LIGHT" // i10 jab / fast card flick
  | "ATTACK_HEAVY" // i16 hard slash / kinetic cleave
  | "ATTACK_SPECIAL" // i20 projectile / long-range card surge
  | "ATTACK_SUPER" // i24 Arcana Void Overdrive
  | "BLOCK_STUN"   // Blocked an attack, pushed back, frame advantage/disadvantage applies
  | "HIT_STUN"     // Took damage, flinching
  | "COUNTER_HIT"  // Struck during startup! Extra hit-stop + crumple/launch
  | "WALL_SPLAT"   // Smashed into stage boundary wall, bouncing back for juggle!
  | "KNOCKDOWN"    // Grounded
  | "VICTORY"      // Round win pose
  | "DEFEAT";      // Round loss

export interface RectAABB {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface AttackFrameData {
  id: string;
  name: string;
  startupFrames: number;   // Frames before hitbox becomes active
  activeFrames: number;    // Frames the hitbox is live
  recoveryFrames: number;  // Whiff / recovery frames
  onBlockFrames: number;   // +/- advantage on block (e.g. -2 safe, -14 launch punishable!)
  onHitFrames: number;     // +/- advantage on normal hit (e.g. +6 linkable)
  damage: number;
  chipDamage: number;
  pushbackOnHit: number;
  pushbackOnBlock: number;
  isCounterHitLauncher?: boolean;
  cancelWindow: [number, number]; // Frame range where move can cancel into next attack
  hitboxOffset: { x: number; y: number; width: number; height: number };
}

export interface FighterInputState {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  lightAttack: boolean;
  heavyAttack: boolean;
  specialAttack: boolean;
  superAttack: boolean;
}

export interface HitSparkParticle {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  life: number;
  maxLife: number;
  size: number;
}

export interface CombatFloatingText {
  id: string;
  text: string;
  color: string;
  x: number;
  y: number;
  vy: number;
  life: number;
  maxLife: number;
  scale: number;
}
