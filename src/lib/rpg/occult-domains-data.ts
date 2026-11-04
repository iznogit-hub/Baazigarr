import { GameType } from "@/lib/engine-types";

export interface OccultDomainMeta {
  gameType: GameType;
  occultName: string;
  subtitle: string;
  category: "CLASH" | "PUSH_LUCK" | "TRICK_TAKING" | "MELD_COMBO" | "MIND_GAME";
  loreDescription: string;
  mechanicsSummary: string;
  sakugaTrigger: {
    condition: string;
    cinematicTitle: string;
    effectDescription: string;
    videoFallbackType: "water_deluge" | "limit_break_21" | "black_flash" | "strangulation_recoil" | "energy_beam";
  };
}

export const OCCULT_DOMAINS_MAP: Record<GameType, OccultDomainMeta> = {
  TEEN_PATTI: {
    gameType: "TEEN_PATTI",
    occultName: "Tactical Blade Duel",
    subtitle: "Kai's 3-Strike Kinetic Combat Protocol",
    category: "CLASH",
    loreDescription: "Under the Threefold Pact, Kai and the Occult Agency strike in rapid 3-beat sequences. Aggression is dictated by Blind (1x) vs. Focused (2x) pacing.",
    mechanicsSummary: "Trail and Pure Sequence trigger wide-area team burst strikes. Operatives move erratically, prioritizing flanking angles.",
    sakugaTrigger: {
      condition: "Triple Blade Burst / Trio",
      cinematicTitle: "Threefold Heavenly Cleave",
      effectDescription: "3.5x AoE critical strike. Flashes the arena with a golden cross-slash.",
      videoFallbackType: "black_flash"
    }
  },
  BLACKJACK: {
    gameType: "BLACKJACK",
    occultName: "128 BPM Rhythm Assault",
    subtitle: "Push-Your-Luck 128 BPM Overdrive Chamber",
    category: "PUSH_LUCK",
    loreDescription: "A high-frequency pressure cooker synced with K-Pop vocal anthems. Each Beat-Drop strike chains physical blows building toward the 21-frequency threshold.",
    mechanicsSummary: "Harmonic 21 triggers an unblockable 5.0x Limit Break. Overloading (>21) causes a 25% Max HP strangulation recoil penalty to your own team.",
    sakugaTrigger: {
      condition: "Harmonic 21 Limit Break",
      cinematicTitle: "Overdrive: Twenty-First Decapitation",
      effectDescription: "Unblockable 5.0x screen-shattering execution cinematic.",
      videoFallbackType: "limit_break_21"
    }
  },
  POKER: {
    gameType: "POKER",
    occultName: "5-Tier Occult Squad Clash",
    subtitle: "Frontline Squad Clash with K-Pop Rhythm QTE",
    category: "CLASH",
    loreDescription: "Command the 5-Tier Occult Squad through frontline battle phases. Shared community tactical frequencies manifest in the central pool.",
    mechanicsSummary: "All accumulated multipliers detonate at once during the River Showdown. High Rank = standard hit; Flush = 2.5x Deluge; Royal Formation = 9999 team wipe.",
    sakugaTrigger: {
      condition: "Apex Royal Formation / Deluge",
      cinematicTitle: "The Abyssal Deluge & Reality Shatter",
      effectDescription: "Water deluge floods the DOM grid followed by a screen-inversion Black Flash.",
      videoFallbackType: "water_deluge"
    }
  },
  RUMMY: {
    gameType: "RUMMY",
    occultName: "Shikigami Domain Purge",
    subtitle: "13-Arcana Seal Formation & Domain Expansion",
    category: "MELD_COMBO",
    loreDescription: "Shikigami manipulate the cosmic discard weave to synchronize their spiritual frequencies into a 13-seal formation, triggering the 1080p Domain Expansion.",
    mechanicsSummary: "Drawing and melding pure sequences builds protective stalling wards. A 13-seal pure formation unleashes an instant 9999 Synchronization Team Wipe.",
    sakugaTrigger: {
      condition: "13-Seal Pure Formation Declaration",
      cinematicTitle: "Thirteenth Resonance: Obliteration",
      effectDescription: "Bypasses all enemy shields and executes the opposing frontline.",
      videoFallbackType: "black_flash"
    }
  },
  CALL_BREAK: {
    gameType: "CALL_BREAK",
    occultName: "Spade's Requiem",
    subtitle: "Strict Over-Trump Execution Ground",
    category: "TRICK_TAKING",
    loreDescription: "A merciless trick-taking trial where Spades reign as absolute decapitation strikes.",
    mechanicsSummary: "Mandatory suit-following. Over-trumping triggers consecutive offensive barrages. Shikigami target the weakest enemy without mercy.",
    sakugaTrigger: {
      condition: "Ace of Spades Over-Trump",
      cinematicTitle: "Requiem Blade: Sovereign Cleave",
      effectDescription: "Steals initiative and triggers an unblockable multi-target barrage.",
      videoFallbackType: "black_flash"
    }
  },
  TWENTY_EIGHT: {
    gameType: "TWENTY_EIGHT",
    occultName: "The 28th Sigil",
    subtitle: "High-Stakes Hidden Trump Auction",
    category: "TRICK_TAKING",
    loreDescription: "Bidding sets the required damage quota (14 to 28). The trump card remains hidden until an unanswerable suit is forced.",
    mechanicsSummary: "Failing the bid inflicts massive recoil damage on the Shikigami's own HP. Revealing trump instantly empowers active allies.",
    sakugaTrigger: {
      condition: "Bid Cleared with Jack of Trump",
      cinematicTitle: "Twenty-Eighth Seal: Unveiled Judgment",
      effectDescription: "Massive damage surge radiating from the revealed trump card.",
      videoFallbackType: "energy_beam"
    }
  },
  TEEN_DO_PAANCH: {
    gameType: "TEEN_DO_PAANCH",
    occultName: "The 3-2-5 Tribunal",
    subtitle: "Tri-Faction 8-5-3 Quota War",
    category: "TRICK_TAKING",
    loreDescription: "A chaotic 3-party (3v3v3) battlefield governed by the 8-5-3 trick quotas.",
    mechanicsSummary: "Trump selection dictates the elemental aura of the Shikigami for that round (Fire, Acid, Void). Exchange balances force card transfers.",
    sakugaTrigger: {
      condition: "8-Trick Quota Surpassed",
      cinematicTitle: "Tribunal Ascendancy",
      effectDescription: "Elemental explosion shifting the entire DOM background palette.",
      videoFallbackType: "energy_beam"
    }
  },
  SATTE_PE_SATTA: {
    gameType: "SATTE_PE_SATTA",
    occultName: "The Seventh Seal",
    subtitle: "Sequential Grid Expansion",
    category: "MELD_COMBO",
    loreDescription: "Combat is locked until the Seventh Seal (7 of Hearts) is placed in the center.",
    mechanicsSummary: "Shikigami must chain attacks in ascending or descending numerical order. Passing skips a turn, leaving units exposed to free critical strikes.",
    sakugaTrigger: {
      condition: "King or Ace Branch Completed",
      cinematicTitle: "Outer Seal Detonation",
      effectDescription: "Shatters the corresponding board lane with chain lightning.",
      videoFallbackType: "energy_beam"
    }
  },
  ANDAR_BAHAR: {
    gameType: "ANDAR_BAHAR",
    occultName: "Within & Without",
    subtitle: "50/50 Dual-Flank Rapid Slaughter",
    category: "MIND_GAME",
    loreDescription: "A single target card is dealt into the vortex. Shikigami strike alternately on the Andar (Inside) and Bahar (Outside) flanks.",
    mechanicsSummary: "High-speed 50/50 idle slaughter with rapid camera cuts. 1.9x (Inside) vs 2.0x (Outside) damage scaling.",
    sakugaTrigger: {
      condition: "Matching Rank Matched on First Card",
      cinematicTitle: "Instant Flank Breach",
      effectDescription: "Rapid double-slash cutting across both grid rows.",
      videoFallbackType: "black_flash"
    }
  },
  BLUFF: {
    gameType: "BLUFF",
    occultName: "The Liar's Paradox",
    subtitle: "Deceptive Skill Claims & Backlash",
    category: "MIND_GAME",
    loreDescription: "Shikigami execute hidden combat actions face-down and claim a high damage potency.",
    mechanicsSummary: "Opponents can call a bluff. If caught, the Shikigami is stunned in a looping stagger animation. If the claim is true, the accuser takes double backlash.",
    sakugaTrigger: {
      condition: "Opponent Falsely Accuses Real Four-of-a-Kind",
      cinematicTitle: "Paradox Retribution: Truth's Weight",
      effectDescription: "Massive counter-blast petrifying the false accuser for 1 round.",
      videoFallbackType: "black_flash"
    }
  },
  HI_LO: {
    gameType: "HI_LO",
    occultName: "The Ascendant's Fall",
    subtitle: "Exponential Streak Multiplier Ladder",
    category: "PUSH_LUCK",
    loreDescription: "A relentless guessing duel against the celestial deck.",
    mechanicsSummary: "Consecutive correct guesses exponentially accelerate attack speed, turning Shikigami idle sprites into high-speed blurred strikes.",
    sakugaTrigger: {
      condition: "5x Streak Multiplier Reached",
      cinematicTitle: "Celestial Overclock Strike",
      effectDescription: "Hyper-speed barrage disintegrating the target minion.",
      videoFallbackType: "energy_beam"
    }
  },
  BACCARAT: {
    gameType: "BACCARAT",
    occultName: "The Banker's Toll",
    subtitle: "Punto Banco Dimension Rifts",
    category: "CLASH",
    loreDescription: "Player forces clash with the House Banker in a strict modulo-9 calculation.",
    mechanicsSummary: "Automatic third-card draws dictate sudden, unexpected reinforcements dropping into the arena via dimensional rifts.",
    sakugaTrigger: {
      condition: "Natural 9 (Le Naturel)",
      cinematicTitle: "Banker's Toll: Absolute Nine",
      effectDescription: "Golden vault door slams down onto the battlefield dealing heavy crushing damage.",
      videoFallbackType: "limit_break_21"
    }
  },
  WAR: {
    gameType: "WAR",
    occultName: "Total War",
    subtitle: "Sudden-Death Colliding Energy Beams",
    category: "PUSH_LUCK",
    loreDescription: "Pure unadulterated power check between opposing frontline champions.",
    mechanicsSummary: "Ties trigger the 'Go to War' sudden-death cinematic where both units burn Max HP to unleash colliding energy beams.",
    sakugaTrigger: {
      condition: "War Clash Won After Tie",
      cinematicTitle: "Total War: Dominance Beam",
      effectDescription: "Full-screen beam struggle winning clash and vaporizing enemy shield.",
      videoFallbackType: "energy_beam"
    }
  },
  CASINO: {
    gameType: "CASINO",
    occultName: "The Scavenger's Catch",
    subtitle: "Fishing Layout & Ultimate Siphon",
    category: "MELD_COMBO",
    loreDescription: "Shikigami fish for high-value targets laid out in the contaminated central trench.",
    mechanicsSummary: "Capturing the 10 of Diamonds (Big Casino) grants an immediate Ultimate charge, bypassing all cooldowns.",
    sakugaTrigger: {
      condition: "Capturing 10 of Diamonds (Big Casino)",
      cinematicTitle: "Diamond Siphon: Instant Apex",
      effectDescription: "Instantly charges all party ultimate bars with a crystalline glow.",
      videoFallbackType: "energy_beam"
    }
  },
  BIG_TWO: {
    gameType: "BIG_TWO",
    occultName: "The Deuce's Reign",
    subtitle: "Climbing Combo Stagger Lock",
    category: "MELD_COMBO",
    loreDescription: "A brutal climbing ladder where 2s reign supreme as apex tyrants.",
    mechanicsSummary: "Climbing combinations (pairs, triples, full houses) force the enemy into a defensive stagger state, preventing tag-outs.",
    sakugaTrigger: {
      condition: "Playing Four 2s (Quad Deuces)",
      cinematicTitle: "Deuce Sovereign's Wrath",
      effectDescription: "Locks the enemy team in an inescapable gravity well.",
      videoFallbackType: "black_flash"
    }
  },
  HEARTS: {
    gameType: "HEARTS",
    occultName: "The Broken Heart",
    subtitle: "Evasion & The Moon Shooter",
    category: "TRICK_TAKING",
    loreDescription: "A survival trial where taking damage cards poisons the bearer.",
    mechanicsSummary: "Capturing the Queen of Spades inflicts a fatal ticking bleed. Capturing ALL Hearts + Queen 'Shoots the Moon', obliterating the enemy backline.",
    sakugaTrigger: {
      condition: "Shooting the Moon",
      cinematicTitle: "Lunar Eclipse: Black Moon Obliteration",
      effectDescription: "Inverts colors and deals 9999 AoE damage to the entire enemy roster.",
      videoFallbackType: "black_flash"
    }
  },
  BRIDGE: {
    gameType: "BRIDGE",
    occultName: "The Void Bridge",
    subtitle: "4-Seat Dummy Stat Transfer",
    category: "TRICK_TAKING",
    loreDescription: "An esoteric union where one unit sacrifices physical form to empower the active Declarer.",
    mechanicsSummary: "One Shikigami acts as the 'Dummy', dissolving into pure cursed energy to transfer all stats and skills to the active Declarer.",
    sakugaTrigger: {
      condition: "Grand Slam Contract Made (7-Level)",
      cinematicTitle: "Void Bridge: Cosmic Convergence",
      effectDescription: "Empowers the Declarer with a colossal spectral titan aura.",
      videoFallbackType: "energy_beam"
    }
  },
  EUCHRE: {
    gameType: "EUCHRE",
    occultName: "The Bower's Gambit",
    subtitle: "Elemental Terraforming & Jack Supremacy",
    category: "TRICK_TAKING",
    loreDescription: "Right and Left Bower Jacks override all traditional hierarchies in short 5-trick skirmishes.",
    mechanicsSummary: "Calling trump terraforms the DOM background with elemental corruption (Void, Acid, Ember). Winning all 5 tricks is an instant march.",
    sakugaTrigger: {
      condition: "Right Bower Trick Win (5-Trick March)",
      cinematicTitle: "Bower's Absolute Domination",
      effectDescription: "Terraforms the grid into molten rock and crushes the enemy point.",
      videoFallbackType: "energy_beam"
    }
  },
  CANASTA: {
    gameType: "CANASTA",
    occultName: "The Crimson Meld",
    subtitle: "7-Card Monolith Summon",
    category: "MELD_COMBO",
    loreDescription: "Melding natural cards and wild deuces to awaken dormant ancient beasts.",
    mechanicsSummary: "Melding a 7-card Canasta summons a monolithic beast shadow from the sky to flatten the enemy frontline.",
    sakugaTrigger: {
      condition: "Natural 7-Card Canasta Meld",
      cinematicTitle: "Monolith Descent: Crimson Cataclysm",
      effectDescription: "Massive dark shadow slams down over the entire 3v3 arena.",
      videoFallbackType: "water_deluge"
    }
  },
  CRIBBAGE: {
    gameType: "CRIBBAGE",
    occultName: "The Pegging Board",
    subtitle: "31-Count Piercing Chip-Damage",
    category: "TRICK_TAKING",
    loreDescription: "A rhythmic calculation chamber where every 15 and consecutive run whittles down enemy defenses.",
    mechanicsSummary: "Rapid piercing chip-damage during the pegging setup phase strips enemy armor before the main clash hits.",
    sakugaTrigger: {
      condition: "Perfect 29-Point Hand",
      cinematicTitle: "Pegging Storm: 29 Needles",
      effectDescription: "Fires a flurry of ethereal needles bypassing enemy defense entirely.",
      videoFallbackType: "energy_beam"
    }
  },
  SIXTY_SIX: {
    gameType: "SIXTY_SIX",
    occultName: "The 66th Hex",
    subtitle: "Talon Lockout & Screen-Shake Race",
    category: "TRICK_TAKING",
    loreDescription: "A frantic race to cross the 66-point threshold with escalating screen-shake and audio distortion.",
    mechanicsSummary: "Closing the talon locks out all enemy reinforcements. Reaching 66 points triggers immediate match triumph.",
    sakugaTrigger: {
      condition: "Closing Talon and Declaring Royal Marriage",
      cinematicTitle: "Hex 66: Absolute Lockout",
      effectDescription: "Distorts screen with heavy chromatic aberration and seals the victory.",
      videoFallbackType: "black_flash"
    }
  },
  SPITE_AND_MALICE: {
    gameType: "SPITE_AND_MALICE",
    occultName: "Spite & Malice",
    subtitle: "Cat & Mouse Side-Stack Sabotage",
    category: "MELD_COMBO",
    loreDescription: "Competitive solitaire duel of mutual attrition.",
    mechanicsSummary: "Shikigami build ascending strike multipliers in center piles while actively launching projectile curses to sabotage enemy side-stacks.",
    sakugaTrigger: {
      condition: "Emptying Payoff Stack to Zero",
      cinematicTitle: "Malice Unleashed: Zero Void",
      effectDescription: "Triggers a cascade of dark spikes piercing every opposing unit.",
      videoFallbackType: "black_flash"
    }
  },
  GIN_RUMMY: {
    gameType: "GIN_RUMMY",
    occultName: "The Gin Harvest",
    subtitle: "Zero-Deadwood Commandment Bypasser",
    category: "MELD_COMBO",
    loreDescription: "The pursuit of total reduction. All deadwood must be purged to reach perfection.",
    mechanicsSummary: "'Knocking' early deals light harassment damage. Achieving a perfect 'Gin' (0 deadwood) executes the target instantly, bypassing all Commandment laws.",
    sakugaTrigger: {
      condition: "Perfect Gin (0 Deadwood)",
      cinematicTitle: "The Gin Harvest: Absolute Severance",
      effectDescription: "Bypasses all HP and active Commandments for an immediate clean kill.",
      videoFallbackType: "black_flash"
    }
  }
};
