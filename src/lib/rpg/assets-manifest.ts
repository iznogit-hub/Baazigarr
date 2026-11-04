import { GameType } from "@/lib/engine-types";

export type CharacterAnimationState = 
  | "idle" 
  | "attack" 
  | "dodge" 
  | "hit" 
  | "heavyHit" 
  | "exhausted" 
  | "victory" 
  | "defeat" 
  | "sprint" 
  | "walk" 
  | "pickup";

/**
 * Full emotional & kinetic animation dictionary for Character Kai (The Wildcard)
 */
export const KAI_ANIMATIONS: Record<CharacterAnimationState, string> = {
  idle: "/kaigif/kai_idle.gif",
  attack: "/kaigif/kai_attack.gif",           // Card throwing strike
  dodge: "/kaigif/kai_dodge.gif",             // Evasion roll / sidestep
  hit: "/kaigif/kai_hit.gif",                 // Flinch damage reaction
  heavyHit: "/kaigif/kai_heavy_hit.gif",       // Stagger heavy damage
  exhausted: "/kaigif/kai_exhausted.gif",     // Low HP breathing heavily
  victory: "/kaigif/kai_victory.gif",         // Celebrating win pose
  defeat: "/kaigif/kai_defeat.gif",           // Kneeling in defeat (0 HP)
  sprint: "/kaigif/kai_sprint.gif",           // Tactical rush / sprint
  walk: "/kaigif/kai_walk.gif",               // Grid traversal walk
  pickup: "/kaigif/kai_pickup.gif"            // Card draw / Soul Slag harvest
};

/**
 * 1080p Hardware-Accelerated MP4 Cutscenes for Kai
 */
export const KAI_VIDEOS = {
  shockwave: "/kaivid/kai_domain_1080p.mp4",
  stagger: "/kaivid/kai_hit_1080p.mp4",
};

export interface VideoResolutionSet {
  hd1080p: string;
  fallback720p: string;
}

export const KAI_VIDEO_ACTIONS: Record<CharacterAnimationState, VideoResolutionSet> = {
  idle: {
    hd1080p: "/kaivid/kai_idle_1080p.mp4",
    fallback720p: "/kaivid/kai_idle_720p.mp4",
  },
  attack: {
    hd1080p: "/kaivid/kai_attack_1080p.mp4",
    fallback720p: "/kaivid/kai_attack_720p.mp4",
  },
  dodge: {
    hd1080p: "/kaivid/kai_dodge_1080p.mp4",
    fallback720p: "/kaivid/kai_dodge_720p.mp4",
  },
  hit: {
    hd1080p: "/kaivid/kai_hit_1080p.mp4",
    fallback720p: "/kaivid/kai_hit_720p.mp4",
  },
  heavyHit: {
    hd1080p: "/kaivid/kai_hit_1080p.mp4",
    fallback720p: "/kaivid/kai_hit_720p.mp4",
  },
  exhausted: {
    hd1080p: "/kaivid/kai_exhausted_1080p.mp4",
    fallback720p: "/kaivid/kai_exhausted_720p.mp4",
  },
  victory: {
    hd1080p: "/kaivid/kai_victory_1080p.mp4",
    fallback720p: "/kaivid/kai_victory_720p.mp4",
  },
  defeat: {
    hd1080p: "/kaivid/kai_defeat_1080p.mp4",
    fallback720p: "/kaivid/kai_defeat_720p.mp4",
  },
  sprint: {
    hd1080p: "/kaivid/kai_sprint_1080p.mp4",
    fallback720p: "/kaivid/kai_sprint_720p.mp4",
  },
  walk: {
    hd1080p: "/kaivid/kai_walk_1080p.mp4",
    fallback720p: "/kaivid/kai_walk_720p.mp4",
  },
  pickup: {
    hd1080p: "/kaivid/kai_pickup_1080p.mp4",
    fallback720p: "/kaivid/kai_pickup_720p.mp4",
  },
};

export const KAI_DOMAIN_FINISHER: VideoResolutionSet = {
  hd1080p: "/kaivid/kai_domain_1080p.mp4",
  fallback720p: "/kaivid/kai_domain_1080p.mp4",
};

export interface LobbyAvatar {
  id: string;
  name: string;
  title: string;
  role: string;
  rarity: "SSR" | "SR";
  cp: string;
  hd1080p: string;
  fallback720p: string;
  voiceLine: string;
  color: string;
  avatar: string;
}

export const LOBBY_AVATARS: LobbyAvatar[] = [
  {
    id: "kai",
    name: "Kai: The Fool",
    title: "ARCANA 0 // WILDCARD",
    role: "Dual Kinetic Blades",
    rarity: "SSR",
    cp: "84,200 CP",
    hd1080p: "/kaivid/kai_idle_1080p.mp4",
    fallback720p: "/kaivid/kai_idle_720p.mp4",
    voiceLine: "My daggers are tuned to 128 BPM, Commander.",
    color: "#FCEE0A",
    avatar: "/kaigif/kai_idle.gif",
  },
  {
    id: "commander",
    name: "Idol Commander",
    title: "OVERWATCH CORE",
    role: "Gauntlet Brawler",
    rarity: "SSR",
    cp: "78,500 CP",
    hd1080p: "/kaivid/avatar_gauntlet_1080p.mp4",
    fallback720p: "/kaivid/avatar_gauntlet_1080p.mp4",
    voiceLine: "Gauntlets calibrated. Let's purge this cursed district.",
    color: "#00F0FF",
    avatar: "/avatars/assassin_1.jpg",
  },
  {
    id: "trickster",
    name: "Neon Trickster",
    title: "ARCANA I // CIPHER",
    role: "Card Flipper / Infiltrator",
    rarity: "SR",
    cp: "62,100 CP",
    hd1080p: "/kaivid/avatar_trickster_1080p.mp4",
    fallback720p: "/kaivid/avatar_trickster_1080p.mp4",
    voiceLine: "Pick a card. Any card. It'll be your last.",
    color: "#B026FF",
    avatar: "/agents/agent (1).jpg",
  },
  {
    id: "alchemist",
    name: "Flame Alchemist",
    title: "ARCANA III // CONDUIT",
    role: "Ignition Caster",
    rarity: "SR",
    cp: "59,800 CP",
    hd1080p: "/kaivid/avatar_alchemist_1080p.mp4",
    fallback720p: "/kaivid/avatar_alchemist_1080p.mp4",
    voiceLine: "One snap, and the cursed frequencies burn to ash.",
    color: "#FF7700",
    avatar: "/agents/agent (2).jpg",
  },
  {
    id: "berserker",
    name: "Titan Berserker",
    title: "ARCANA IV // BRUISER",
    role: "Heavy Frontline Juggernaut",
    rarity: "SSR",
    cp: "76,400 CP",
    hd1080p: "/kaivid/avatar_berserker_1080p.mp4",
    fallback720p: "/kaivid/avatar_berserker_1080p.mp4",
    voiceLine: "Unleash my chains. I will crush their vanguard.",
    color: "#FF2A4D",
    avatar: "/agents/agent (10).jpg",
  },
  {
    id: "glitch",
    name: "Cyber Samurai",
    title: "NEO-TOKYO RONIN",
    role: "Data Slicer",
    rarity: "SR",
    cp: "64,300 CP",
    hd1080p: "/kaivid/avatar_glitch_1080p.mp4",
    fallback720p: "/kaivid/avatar_glitch_1080p.mp4",
    voiceLine: "Neural sync locked at 99.8%. Slicing firewalls now.",
    color: "#39FF14",
    avatar: "/agents/agent (11).jpg",
  },
  {
    id: "heart_seal",
    name: "Idol Duo",
    title: "STAGE CONCORD",
    role: "Heart Seal Conduits",
    rarity: "SR",
    cp: "54,000 CP",
    hd1080p: "/kaivid/avatar_heart_1080p.mp4",
    fallback720p: "/kaivid/avatar_heart_1080p.mp4",
    voiceLine: "Harmonizing our frequencies! Let's drop the beat together!",
    color: "#00F0FF",
    avatar: "/avatars/tourist.jpg",
  },
];

export interface SagaBoySpriteSet {
  id: string;
  name: string;
  arcanaNo: number;
  sprite240pUpright: string;   // 240p WebP/GIF looping idle swagger (~250kb)
  sprite240pReversed: string;  // 240p WebP/GIF corrupted shadow stance (~250kb)
  sprite240pHit: string;       // 240p WebP/GIF stagger / flinch loop
  avatarThumb: string;         // High-fashion portrait for UI
  signatureColor: string;
  animations?: Record<CharacterAnimationState, string>;
}

export interface SakugaVideoSet {
  domain: GameType;
  title: string;
  hevcAlphaUrl: string; // iOS Safari / Capacitor (video/mp4; codecs="hvc1")
  vp9AlphaUrl: string;  // Android Chrome / Capacitor (video/webm; codecs="vp9")
  previewDemoUrl: string; // Micro-MP4 loop for lobby holographic deck
  impactKeyframeMs: number; // Exact millisecond when screen shake / haptics hit
  durationMs: number;
}

export interface IdolWardrobeSkin {
  id: string;
  name: string;
  description: string;
  auraEffect: "OBSIDIAN_VOID" | "ROSE_GOLD_LIGHTNING" | "CYBER_PINK_HALO";
  portraitUrl: string;
  chibiSpriteUrl: string;
  voiceLineQuote: string;
}

/**
 * 22 SAGA BOYS SPRITE ASSET REGISTRY (240p Looping WebP / GIFs)
 */
export const SAGA_BOY_SPRITES: Record<string, SagaBoySpriteSet> = {
  "SB-00": {
    id: "SB-00",
    name: "Kai (The Fool)",
    arcanaNo: 0,
    sprite240pUpright: "/kaigif/kai_idle.gif",
    sprite240pReversed: "/kaigif/kai_attack.gif",
    sprite240pHit: "/kaigif/kai_hit.gif",
    avatarThumb: "/kaigif/kai_idle.gif",
    signatureColor: "#FCEE0A",
    animations: KAI_ANIMATIONS
  },
  "SB-01": {
    id: "SB-01",
    name: "The Magician",
    arcanaNo: 1,
    sprite240pUpright: "/sprites/saga-boys/sb01_magician_upright_240p.webp",
    sprite240pReversed: "/sprites/saga-boys/sb01_magician_reversed_240p.webp",
    sprite240pHit: "/sprites/saga-boys/sb01_magician_hit_240p.webp",
    avatarThumb: "/images/avatars/magician_thumb.png",
    signatureColor: "#F59E0B"
  },
  "SB-06": {
    id: "SB-06",
    name: "The Lovers",
    arcanaNo: 6,
    sprite240pUpright: "/sprites/saga-boys/sb06_lovers_upright_240p.webp",
    sprite240pReversed: "/sprites/saga-boys/sb06_lovers_reversed_240p.webp",
    sprite240pHit: "/sprites/saga-boys/sb06_lovers_hit_240p.webp",
    avatarThumb: "/images/avatars/lovers_thumb.png",
    signatureColor: "#E11D48"
  },
  "SB-07": {
    id: "SB-07",
    name: "The Chariot",
    arcanaNo: 7,
    sprite240pUpright: "/sprites/saga-boys/sb07_chariot_upright_240p.webp",
    sprite240pReversed: "/sprites/saga-boys/sb07_chariot_reversed_240p.webp",
    sprite240pHit: "/sprites/saga-boys/sb07_chariot_hit_240p.webp",
    avatarThumb: "/images/avatars/chariot_thumb.png",
    signatureColor: "#06B6D4"
  },
  "SB-13": {
    id: "SB-13",
    name: "Death",
    arcanaNo: 13,
    sprite240pUpright: "/sprites/saga-boys/sb13_death_upright_240p.webp",
    sprite240pReversed: "/sprites/saga-boys/sb13_death_reversed_240p.webp",
    sprite240pHit: "/sprites/saga-boys/sb13_death_hit_240p.webp",
    avatarThumb: "/images/avatars/death_thumb.png",
    signatureColor: "#9333EA"
  },
  "SB-15": {
    id: "SB-15",
    name: "The Devil",
    arcanaNo: 15,
    sprite240pUpright: "/sprites/saga-boys/sb15_devil_upright_240p.webp",
    sprite240pReversed: "/sprites/saga-boys/sb15_devil_reversed_240p.webp",
    sprite240pHit: "/sprites/saga-boys/sb15_devil_hit_240p.webp",
    avatarThumb: "/images/avatars/devil_thumb.png",
    signatureColor: "#DC2626"
  },
  "SB-16": {
    id: "SB-16",
    name: "The Tower",
    arcanaNo: 16,
    sprite240pUpright: "/sprites/saga-boys/sb16_tower_upright_240p.webp",
    sprite240pReversed: "/sprites/saga-boys/sb16_tower_reversed_240p.webp",
    sprite240pHit: "/sprites/saga-boys/sb16_tower_hit_240p.webp",
    avatarThumb: "/images/avatars/tower_thumb.png",
    signatureColor: "#EAB308"
  }
};

/**
 * 23 OCCULT DOMAIN SAKUGA VIDEO REGISTRY (Transparent MP4/WebM Hardware Accelerated)
 */
export const DOMAIN_SAKUGA_VIDEOS: Record<GameType, SakugaVideoSet> = {
  POKER: {
    domain: "POKER",
    title: "The Abyssal Deluge & Reality Shatter",
    hevcAlphaUrl: "/sakuga/hevc/poker_deluge.mp4",
    vp9AlphaUrl: "/sakuga/webm/poker_deluge.webm",
    previewDemoUrl: "/sakuga/demos/demo_poker.mp4",
    impactKeyframeMs: 1400,
    durationMs: 3500
  },
  BLACKJACK: {
    domain: "BLACKJACK",
    title: "The 21st Execution: Limit Break",
    hevcAlphaUrl: "/sakuga/hevc/blackjack_limit21.mp4",
    vp9AlphaUrl: "/sakuga/webm/blackjack_limit21.webm",
    previewDemoUrl: "/sakuga/demos/demo_blackjack.mp4",
    impactKeyframeMs: 1800,
    durationMs: 3500
  },
  TEEN_PATTI: {
    domain: "TEEN_PATTI",
    title: "Threefold Heavenly Cleave",
    hevcAlphaUrl: "/sakuga/hevc/teenpatti_cleave.mp4",
    vp9AlphaUrl: "/sakuga/webm/teenpatti_cleave.webm",
    previewDemoUrl: "/sakuga/demos/demo_teenpatti.mp4",
    impactKeyframeMs: 1200,
    durationMs: 3000
  },
  RUMMY: {
    domain: "RUMMY",
    title: "Thirteenth Resonance: Obliteration",
    hevcAlphaUrl: "/sakuga/hevc/rummy_wipe.mp4",
    vp9AlphaUrl: "/sakuga/webm/rummy_wipe.webm",
    previewDemoUrl: "/sakuga/demos/demo_rummy.mp4",
    impactKeyframeMs: 2000,
    durationMs: 4000
  },
  CALL_BREAK: {
    domain: "CALL_BREAK",
    title: "Spade's Requiem: Sovereign Decapitation",
    hevcAlphaUrl: "/sakuga/hevc/callbreak_requiem.mp4",
    vp9AlphaUrl: "/sakuga/webm/callbreak_requiem.webm",
    previewDemoUrl: "/sakuga/demos/demo_callbreak.mp4",
    impactKeyframeMs: 1100,
    durationMs: 3000
  },
  WAR: {
    domain: "WAR",
    title: "Total War: Colliding Energy Beams",
    hevcAlphaUrl: "/sakuga/hevc/war_beam.mp4",
    vp9AlphaUrl: "/sakuga/webm/war_beam.webm",
    previewDemoUrl: "/sakuga/demos/demo_war.mp4",
    impactKeyframeMs: 1600,
    durationMs: 3500
  },
  HI_LO: {
    domain: "HI_LO",
    title: "Celestial Overclock Barrage",
    hevcAlphaUrl: "/sakuga/hevc/hilo_overclock.mp4",
    vp9AlphaUrl: "/sakuga/webm/hilo_overclock.webm",
    previewDemoUrl: "/sakuga/demos/demo_hilo.mp4",
    impactKeyframeMs: 900,
    durationMs: 2500
  },
  BLUFF: {
    domain: "BLUFF",
    title: "Paradox Retribution: Truth's Weight",
    hevcAlphaUrl: "/sakuga/hevc/bluff_paradox.mp4",
    vp9AlphaUrl: "/sakuga/webm/bluff_paradox.webm",
    previewDemoUrl: "/sakuga/demos/demo_bluff.mp4",
    impactKeyframeMs: 1300,
    durationMs: 3000
  },
  ANDAR_BAHAR: {
    domain: "ANDAR_BAHAR",
    title: "Within & Without: Dual-Flank Breach",
    hevcAlphaUrl: "/sakuga/hevc/andar_breach.mp4",
    vp9AlphaUrl: "/sakuga/webm/andar_breach.webm",
    previewDemoUrl: "/sakuga/demos/demo_andar.mp4",
    impactKeyframeMs: 800,
    durationMs: 2500
  },
  TWENTY_EIGHT: {
    domain: "TWENTY_EIGHT",
    title: "Twenty-Eighth Seal: Unveiled Judgment",
    hevcAlphaUrl: "/sakuga/hevc/28_seal.mp4",
    vp9AlphaUrl: "/sakuga/webm/28_seal.webm",
    previewDemoUrl: "/sakuga/demos/demo_28.mp4",
    impactKeyframeMs: 1500,
    durationMs: 3200
  },
  TEEN_DO_PAANCH: {
    domain: "TEEN_DO_PAANCH",
    title: "Tribunal Ascendancy",
    hevcAlphaUrl: "/sakuga/hevc/325_tribunal.mp4",
    vp9AlphaUrl: "/sakuga/webm/325_tribunal.webm",
    previewDemoUrl: "/sakuga/demos/demo_325.mp4",
    impactKeyframeMs: 1400,
    durationMs: 3000
  },
  SATTE_PE_SATTA: {
    domain: "SATTE_PE_SATTA",
    title: "Outer Seal Detonation",
    hevcAlphaUrl: "/sakuga/hevc/sps_seal.mp4",
    vp9AlphaUrl: "/sakuga/webm/sps_seal.webm",
    previewDemoUrl: "/sakuga/demos/demo_sps.mp4",
    impactKeyframeMs: 1100,
    durationMs: 2800
  },
  BACCARAT: {
    domain: "BACCARAT",
    title: "The Banker's Toll: Absolute Nine",
    hevcAlphaUrl: "/sakuga/hevc/baccarat_toll.mp4",
    vp9AlphaUrl: "/sakuga/webm/baccarat_toll.webm",
    previewDemoUrl: "/sakuga/demos/demo_baccarat.mp4",
    impactKeyframeMs: 1700,
    durationMs: 3500
  },
  CASINO: {
    domain: "CASINO",
    title: "Diamond Siphon: Instant Apex",
    hevcAlphaUrl: "/sakuga/hevc/casino_siphon.mp4",
    vp9AlphaUrl: "/sakuga/webm/casino_siphon.webm",
    previewDemoUrl: "/sakuga/demos/demo_casino.mp4",
    impactKeyframeMs: 1000,
    durationMs: 2500
  },
  BIG_TWO: {
    domain: "BIG_TWO",
    title: "Deuce Sovereign's Wrath",
    hevcAlphaUrl: "/sakuga/hevc/bigtwo_wrath.mp4",
    vp9AlphaUrl: "/sakuga/webm/bigtwo_wrath.webm",
    previewDemoUrl: "/sakuga/demos/demo_bigtwo.mp4",
    impactKeyframeMs: 1400,
    durationMs: 3200
  },
  HEARTS: {
    domain: "HEARTS",
    title: "Lunar Eclipse: Black Moon Obliteration",
    hevcAlphaUrl: "/sakuga/hevc/hearts_eclipse.mp4",
    vp9AlphaUrl: "/sakuga/webm/hearts_eclipse.webm",
    previewDemoUrl: "/sakuga/demos/demo_hearts.mp4",
    impactKeyframeMs: 2100,
    durationMs: 4000
  },
  BRIDGE: {
    domain: "BRIDGE",
    title: "Void Bridge: Cosmic Convergence",
    hevcAlphaUrl: "/sakuga/hevc/bridge_convergence.mp4",
    vp9AlphaUrl: "/sakuga/webm/bridge_convergence.webm",
    previewDemoUrl: "/sakuga/demos/demo_bridge.mp4",
    impactKeyframeMs: 1900,
    durationMs: 3800
  },
  EUCHRE: {
    domain: "EUCHRE",
    title: "Bower's Absolute Domination",
    hevcAlphaUrl: "/sakuga/hevc/euchre_bower.mp4",
    vp9AlphaUrl: "/sakuga/webm/euchre_bower.webm",
    previewDemoUrl: "/sakuga/demos/demo_euchre.mp4",
    impactKeyframeMs: 1300,
    durationMs: 3000
  },
  CANASTA: {
    domain: "CANASTA",
    title: "Monolith Descent: Crimson Cataclysm",
    hevcAlphaUrl: "/sakuga/hevc/canasta_monolith.mp4",
    vp9AlphaUrl: "/sakuga/webm/canasta_monolith.webm",
    previewDemoUrl: "/sakuga/demos/demo_canasta.mp4",
    impactKeyframeMs: 1600,
    durationMs: 3600
  },
  CRIBBAGE: {
    domain: "CRIBBAGE",
    title: "Pegging Storm: 29 Needles",
    hevcAlphaUrl: "/sakuga/hevc/cribbage_storm.mp4",
    vp9AlphaUrl: "/sakuga/webm/cribbage_storm.webm",
    previewDemoUrl: "/sakuga/demos/demo_cribbage.mp4",
    impactKeyframeMs: 900,
    durationMs: 2400
  },
  SIXTY_SIX: {
    domain: "SIXTY_SIX",
    title: "Hex 66: Absolute Lockout",
    hevcAlphaUrl: "/sakuga/hevc/66_lockout.mp4",
    vp9AlphaUrl: "/sakuga/webm/66_lockout.webm",
    previewDemoUrl: "/sakuga/demos/demo_66.mp4",
    impactKeyframeMs: 1500,
    durationMs: 3200
  },
  SPITE_AND_MALICE: {
    domain: "SPITE_AND_MALICE",
    title: "Malice Unleashed: Zero Void",
    hevcAlphaUrl: "/sakuga/hevc/spite_void.mp4",
    vp9AlphaUrl: "/sakuga/webm/spite_void.webm",
    previewDemoUrl: "/sakuga/demos/demo_spite.mp4",
    impactKeyframeMs: 1200,
    durationMs: 2900
  },
  GIN_RUMMY: {
    domain: "GIN_RUMMY",
    title: "The Gin Harvest: Absolute Severance",
    hevcAlphaUrl: "/sakuga/hevc/gin_severance.mp4",
    vp9AlphaUrl: "/sakuga/webm/gin_severance.webm",
    previewDemoUrl: "/sakuga/demos/demo_gin.mp4",
    impactKeyframeMs: 1400,
    durationMs: 3400
  }
};

/**
 * FEMALE IDOL COMMANDER WARDROBE REGISTRY
 */
export const IDOL_WARDROBE_SKINS: IdolWardrobeSkin[] = [
  {
    id: "SKIN-01",
    name: "Abyssal Velvet Cutout",
    description: "Tailored gothic silhouette with a high leg slit, cursed pearl choker, and silver sigils.",
    auraEffect: "ROSE_GOLD_LIGHTNING",
    portraitUrl: "/images/wardrobe/abyssal_velvet.png",
    chibiSpriteUrl: "/sprites/idol/chibi_velvet.webp",
    voiceLineQuote: "Dance on the edge of the blade, my Shikigami."
  },
  {
    id: "SKIN-02",
    name: "Cyber-Street Techwear",
    description: "Cropped flight jacket with reflective harness ribbons and holographic visor.",
    auraEffect: "CYBER_PINK_HALO",
    portraitUrl: "/images/wardrobe/cyber_techwear.png",
    chibiSpriteUrl: "/sprites/idol/chibi_cyber.webp",
    voiceLineQuote: "All bets are locked. Commencing systematic purge."
  },
  {
    id: "SKIN-03",
    name: "Sovereign Gold Hanbok",
    description: "Modernized dark royal sheer silks with gold thread embroidery and obsidian tassels.",
    auraEffect: "OBSIDIAN_VOID",
    portraitUrl: "/images/wardrobe/sovereign_hanbok.png",
    chibiSpriteUrl: "/sprites/idol/chibi_hanbok.webp",
    voiceLineQuote: "Bow before the Concord's end, and offer your soul slag."
  }
];

/**
 * JIT (Just-In-Time) Video Preloader Helper
 * Injects hidden <video preload="auto"> to ensure 0ms buffering when Sakuga triggers
 */
export function jitPreloadSakugaVideo(domain: GameType): void {
  if (typeof window === "undefined") return;

  const videoMeta = DOMAIN_SAKUGA_VIDEOS[domain];
  if (!videoMeta) return;

  const isApple = /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent) && !("MSStream" in window);
  const targetUrl = isApple ? videoMeta.hevcAlphaUrl : videoMeta.vp9AlphaUrl;

  const existing = document.querySelector(`link[href="${targetUrl}"]`);
  if (!existing) {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "video";
    link.href = targetUrl;
    document.head.appendChild(link);
  }
}
