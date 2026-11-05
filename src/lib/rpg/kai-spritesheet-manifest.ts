/**
 * KAI (THE FOOL - ARCANA 0) SPRITESHEET MANIFEST
 * Complete 16-Action Sprite Sheet Animation System
 * Source: 2K High-Definition Sheets (processed into transparent 60 FPS sheets)
 */

export type KaiAnimationKey = 
  | "idle"
  | "walk"
  | "dodge"
  | "lightAttack"
  | "heavyAttack"
  | "throwCard"
  | "ultimate"
  | "block"
  | "lowGuard"
  | "parry"
  | "hitLight"
  | "hitHeavy"
  | "knockdown"
  | "wakeUp"
  | "victory"
  | "defeat";

export interface KaiSpriteAnimationSpec {
  id: KaiAnimationKey;
  name: string;
  description: string;
  url: string;
  fallbackUrl: string;
  rows: number;
  cols: number;
  totalFrames: number;
  frameWidth: number;
  frameHeight: number;
  fps: number;
  loop: boolean;
  category: "stance" | "movement" | "attack" | "defense" | "damage" | "recovery" | "status";
}

export const KAI_FRAME_WIDTH = 344;
export const KAI_FRAME_HEIGHT = 384;
export const KAI_SHEET_WIDTH = 1376;
export const KAI_SHEET_HEIGHT = 768;

export const KAI_SPRITE_ANIMATIONS: Record<KaiAnimationKey, KaiSpriteAnimationSpec> = {
  idle: {
    id: "idle",
    name: "Combat Idle Swagger",
    description: "128 BPM combat rhythmic stance with pulsing energy",
    url: "/sprites/kai/kai_idle.png",
    fallbackUrl: "/assets/kai/Anime_character_idle_sprite_sheet_f8d06cb4_2K.jpg",
    rows: 2,
    cols: 4,
    totalFrames: 8,
    frameWidth: 344,
    frameHeight: 384,
    fps: 10,
    loop: true,
    category: "stance",
  },
  walk: {
    id: "walk",
    name: "Tactical Advance",
    description: "Forward combat stride closing distance on rogue demons",
    url: "/sprites/kai/kai_walk.png",
    fallbackUrl: "/assets/kai/Anime_character_forward_walk_cycle_a4cd307a_2K.jpg",
    rows: 2,
    cols: 4,
    totalFrames: 8,
    frameWidth: 344,
    frameHeight: 384,
    fps: 12,
    loop: true,
    category: "movement",
  },
  dodge: {
    id: "dodge",
    name: "Shadow Backdash",
    description: "Evasive backward slide dodging incoming fatal strikes",
    url: "/sprites/kai/kai_dodge.png",
    fallbackUrl: "/assets/kai/Anime_character_backward_dash_sp…_e410bb8d_2K.jpg",
    rows: 2,
    cols: 4,
    totalFrames: 8,
    frameWidth: 344,
    frameHeight: 384,
    fps: 14,
    loop: false,
    category: "movement",
  },
  lightAttack: {
    id: "lightAttack",
    name: "Twin Kinetic Slash",
    description: "Rapid twin blade flurry dealing high-frequency chip damage",
    url: "/sprites/kai/kai_lightAttack.png",
    fallbackUrl: "/assets/kai/Male_character_light_attack_sprite_cebe9074_2K.jpg",
    rows: 2,
    cols: 4,
    totalFrames: 8,
    frameWidth: 344,
    frameHeight: 384,
    fps: 16,
    loop: false,
    category: "attack",
  },
  heavyAttack: {
    id: "heavyAttack",
    name: "Void Cleave",
    description: "Overhead heavy blade execution with hyper-armor frames",
    url: "/sprites/kai/kai_heavyAttack.png",
    fallbackUrl: "/assets/kai/Anime_character_performing_heavy…_0fe8bee3_2K.jpg",
    rows: 2,
    cols: 4,
    totalFrames: 8,
    frameWidth: 344,
    frameHeight: 384,
    fps: 12,
    loop: false,
    category: "attack",
  },
  throwCard: {
    id: "throwCard",
    name: "Arcana 0 Card Throw",
    description: "Wildcard kinetic card release triggering soul shockwave",
    url: "/sprites/kai/kai_throwCard.png",
    fallbackUrl: "/assets/kai/Anime_character_throwing_card_sp…_2a562bed_2K.jpg",
    rows: 2,
    cols: 4,
    totalFrames: 8,
    frameWidth: 344,
    frameHeight: 384,
    fps: 14,
    loop: false,
    category: "attack",
  },
  ultimate: {
    id: "ultimate",
    name: "Beat-Drop Overdrive",
    description: "Maximum frequency domain expansion blast",
    url: "/sprites/kai/kai_ultimate.png",
    fallbackUrl: "/assets/kai/Anime_character_performing_ultim…_c63ae945_2K.jpg",
    rows: 2,
    cols: 4,
    totalFrames: 8,
    frameWidth: 344,
    frameHeight: 384,
    fps: 10,
    loop: false,
    category: "attack",
  },
  block: {
    id: "block",
    name: "Occult Guard",
    description: "High defense stance reducing incoming damage by 75%",
    url: "/sprites/kai/kai_block.png",
    fallbackUrl: "/assets/kai/Anime_character_blocking_sprite_…_936ef98f_2K.jpg",
    rows: 2,
    cols: 4,
    totalFrames: 8,
    frameWidth: 344,
    frameHeight: 384,
    fps: 10,
    loop: true,
    category: "defense",
  },
  lowGuard: {
    id: "lowGuard",
    name: "Crouch Low Guard",
    description: "Low stance defending against ankle sweeps and low attacks",
    url: "/sprites/kai/kai_lowGuard.png",
    fallbackUrl: "/assets/kai/Anime_character_low_guard_sprite…_c2f39ba4_2K.jpg",
    rows: 2,
    cols: 4,
    totalFrames: 8,
    frameWidth: 344,
    frameHeight: 384,
    fps: 10,
    loop: true,
    category: "defense",
  },
  parry: {
    id: "parry",
    name: "Perfect Beat Parry",
    description: "Frame-perfect rhythm deflection triggering boss stun",
    url: "/sprites/kai/kai_parry.png",
    fallbackUrl: "/assets/kai/Anime_character_parrying_sprite_…_d5f28f0c_2K.jpg",
    rows: 2,
    cols: 4,
    totalFrames: 8,
    frameWidth: 344,
    frameHeight: 384,
    fps: 12,
    loop: false,
    category: "defense",
  },
  hitLight: {
    id: "hitLight",
    name: "Damage Flinch",
    description: "Minor hit stun flinch reaction",
    url: "/sprites/kai/kai_hitLight.png",
    fallbackUrl: "/assets/kai/Anime_character_taking_light_damage_6aea7e1a_2K.jpg",
    rows: 2,
    cols: 4,
    totalFrames: 8,
    frameWidth: 344,
    frameHeight: 384,
    fps: 12,
    loop: false,
    category: "damage",
  },
  hitHeavy: {
    id: "hitHeavy",
    name: "Heavy Stagger",
    description: "Violent stagger reaction from heavy boss impact",
    url: "/sprites/kai/kai_hitHeavy.png",
    fallbackUrl: "/assets/kai/Anime_character_taking_heavy_damage_450cab93_2K.jpg",
    rows: 2,
    cols: 4,
    totalFrames: 8,
    frameWidth: 344,
    frameHeight: 384,
    fps: 10,
    loop: false,
    category: "damage",
  },
  knockdown: {
    id: "knockdown",
    name: "Hard Knockdown",
    description: "Swept off feet onto the arena canvas",
    url: "/sprites/kai/kai_knockdown.png",
    fallbackUrl: "/assets/kai/Fighting_game_knockdown_sprite_s…_7bd59e9f_2K.jpg",
    rows: 2,
    cols: 4,
    totalFrames: 8,
    frameWidth: 344,
    frameHeight: 384,
    fps: 12,
    loop: false,
    category: "damage",
  },
  wakeUp: {
    id: "wakeUp",
    name: "Wake-Up Recovery",
    description: "Tactical Kip-up recovery back into combat stance",
    url: "/sprites/kai/kai_wakeUp.png",
    fallbackUrl: "/assets/kai/Character_wake_up_animation_sprite_a1ab62e2_2K.jpg",
    rows: 2,
    cols: 4,
    totalFrames: 8,
    frameWidth: 344,
    frameHeight: 384,
    fps: 12,
    loop: false,
    category: "recovery",
  },
  victory: {
    id: "victory",
    name: "128 BPM Victory Swagger",
    description: "Post-match victory pose celebrating domain conquest",
    url: "/sprites/kai/kai_victory.png",
    fallbackUrl: "/assets/kai/Fighting_game_character_victory_…_a32f34a5_2K.jpg",
    rows: 2,
    cols: 4,
    totalFrames: 8,
    frameWidth: 344,
    frameHeight: 384,
    fps: 10,
    loop: true,
    category: "status",
  },
  defeat: {
    id: "defeat",
    name: "Demonic Collapse",
    description: "Falling in defeat when HP reaches 0",
    url: "/sprites/kai/kai_defeat.png",
    fallbackUrl: "/assets/kai/Anime_character_defeat_sprite_sheet_851b26bb_2K.jpg",
    rows: 2,
    cols: 4,
    totalFrames: 8,
    frameWidth: 344,
    frameHeight: 384,
    fps: 8,
    loop: false,
    category: "status",
  },
};

/**
 * Returns exact source clipping rectangle for any frame of any animation
 */
export function getKaiFrameCoordinates(animKey: KaiAnimationKey, frameIndex: number) {
  const spec = KAI_SPRITE_ANIMATIONS[animKey];
  const safeIndex = Math.max(0, Math.min(spec.totalFrames - 1, frameIndex));
  const col = safeIndex % spec.cols;
  const row = Math.floor(safeIndex / spec.cols);

  return {
    sx: col * spec.frameWidth,
    sy: row * spec.frameHeight,
    sw: spec.frameWidth,
    sh: spec.frameHeight,
  };
}

/**
 * Preloads all Kai sprite sheets into memory
 */
export function preloadKaiSprites(onProgress?: (loaded: number, total: number) => void): Promise<Map<KaiAnimationKey, HTMLImageElement>> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve(new Map<KaiAnimationKey, HTMLImageElement>());
      return;
    }

    const cache = new Map<KaiAnimationKey, HTMLImageElement>();
    const entries = Object.values(KAI_SPRITE_ANIMATIONS);
    let loaded = 0;

    entries.forEach((spec) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = spec.url;
      img.onload = () => {
        cache.set(spec.id, img);
        loaded++;
        onProgress?.(loaded, entries.length);
        if (loaded >= entries.length) resolve(cache);
      };
      img.onerror = () => {
        // Fallback to original asset
        const fallback = new Image();
        fallback.src = spec.fallbackUrl;
        fallback.onload = () => {
          cache.set(spec.id, fallback);
          loaded++;
          onProgress?.(loaded, entries.length);
          if (loaded >= entries.length) resolve(cache);
        };
        fallback.onerror = () => {
          loaded++;
          if (loaded >= entries.length) resolve(cache);
        };
      };
    });
  });
}
