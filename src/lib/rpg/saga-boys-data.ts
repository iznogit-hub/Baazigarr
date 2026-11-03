import { SagaBoy } from "./rpg-combat-types";

export const SAGA_BOYS_DATABASE: SagaBoy[] = [
  {
    id: "SB-00",
    arcanaNo: 0,
    name: "Kai (The Fool)",
    avatarTitle: "The Wildcard",
    fashionAesthetic: "Deconstructed Tech-wear & Holographic Visor",
    stance: "UPRIGHT",
    stats: { maxHp: 1800, currentHp: 1800, attack: 280, defense: 90, speed: 135, critRate: 0.25 },
    uprightSkill: {
      name: "Erratic Teleport",
      description: "Teleports erratically, ignoring hazard grids; high evasion, chaotic burst strikes.",
      apCost: 1,
      multiplier: 1.8,
      effectType: "DAMAGE"
    },
    reversedSkill: {
      name: "Blind Shadow Leap",
      description: "Triples damage but walks blindly. If he misses, he drains the Commander's Debt Gauge.",
      apCost: 2,
      multiplier: 3.5,
      effectType: "DAMAGE",
      riskPenalty: "DRAIN_DEBT_GAUGE"
    },
    cardAffinity: {
      favoredGames: ["RUMMY", "SATTE_PE_SATTA", "BLUFF", "POKER"],
      domainBonus: "Acts as a Universal Wildcard Joker in Sequences and Melds."
    }
  },
  {
    id: "SB-01",
    arcanaNo: 1,
    name: "The Magician",
    avatarTitle: "The Alchemist",
    fashionAesthetic: "Bespoke Tailored Three-Piece Suit & Gold Lapel Pins",
    stance: "UPRIGHT",
    stats: { maxHp: 1650, currentHp: 1650, attack: 330, defense: 85, speed: 125, critRate: 0.20 },
    uprightSkill: {
      name: "Alchemical Slag Burst",
      description: "Converts soft currency (Soul Slag) directly into elemental blasts based on enemy weakness.",
      apCost: 1,
      multiplier: 2.2,
      effectType: "DAMAGE"
    },
    reversedSkill: {
      name: "Debt Siphon Hex",
      description: "Drains enemy HP to heal the Idol's debt, but costs double Soul Slag per second on the board.",
      apCost: 2,
      multiplier: 3.0,
      effectType: "BUFF",
      riskPenalty: "DOUBLE_SLAG_DRAIN"
    },
    cardAffinity: {
      favoredGames: ["CALL_BREAK", "TWENTY_EIGHT", "BRIDGE", "TEEN_DO_PAANCH"],
      domainBonus: "Multiplies Trump card damage and trick-capture points."
    }
  },
  {
    id: "SB-06",
    arcanaNo: 6,
    name: "The Lovers",
    avatarTitle: "The Devoted",
    fashionAesthetic: "Mirrored Two-Tone Tuxedo & Rose-Gold Chains",
    stance: "UPRIGHT",
    stats: { maxHp: 2000, currentHp: 2000, attack: 240, defense: 110, speed: 125, critRate: 0.30 },
    uprightSkill: {
      name: "Perfect Devotion",
      description: "Charms enemies into attacking their own team for 5 seconds.",
      apCost: 2,
      multiplier: 1.0,
      effectType: "STUN"
    },
    reversedSkill: {
      name: "Martyr's Shield",
      description: "Shields the Commander totally, but rapidly drains his own HP until he shatters.",
      apCost: 2,
      multiplier: 0.0,
      effectType: "SHIELD",
      riskPenalty: "SELF_SACRIFICE"
    },
    cardAffinity: {
      favoredGames: ["TEEN_PATTI", "CASINO", "EUCHRE", "GIN_RUMMY"],
      domainBonus: "Doubles score and burst damage whenever a Pair or Marriage is formed."
    }
  },
  {
    id: "SB-07",
    arcanaNo: 7,
    name: "The Chariot",
    avatarTitle: "The Juggernaut",
    fashionAesthetic: "Studded Armored Moto-Jacket & Carbon Greaves",
    stance: "UPRIGHT",
    stats: { maxHp: 2500, currentHp: 2500, attack: 300, defense: 150, speed: 140, critRate: 0.15 },
    uprightSkill: {
      name: "Momentum Freight",
      description: "Cannot be knocked back. Gains +50% damage for every tile he moves before striking.",
      apCost: 1,
      multiplier: 2.0,
      effectType: "DAMAGE"
    },
    reversedSkill: {
      name: "Unstoppable Rampage",
      description: "Smashes through all terrain obstacles, but cannot stop moving until hitting a hazard or wall.",
      apCost: 2,
      multiplier: 3.8,
      effectType: "DAMAGE",
      riskPenalty: "UNCONTROLLABLE_RAMPAGE"
    },
    cardAffinity: {
      favoredGames: ["BIG_TWO", "WAR", "SIXTY_SIX", "CRIBBAGE"],
      domainBonus: "Breaks defensive stagger locks and bypasses damage mitigation."
    }
  },
  {
    id: "SB-13",
    arcanaNo: 13,
    name: "Death",
    avatarTitle: "The Ending",
    fashionAesthetic: "Mourning Tuxedo & Jagged Iron Crown",
    stance: "UPRIGHT",
    stats: { maxHp: 2400, currentHp: 2400, attack: 360, defense: 100, speed: 75, critRate: 0.15 },
    uprightSkill: {
      name: "The Inevitable Close",
      description: "Walks slowly. Any unit touched has its max HP permanently reduced to 1.",
      apCost: 2,
      multiplier: 2.2,
      effectType: "DEBUFF"
    },
    reversedSkill: {
      name: "Sacrificial Guillotine",
      description: "Sacrifices himself to instantly execute the strongest enemy, locking Commander abilities for 10s.",
      apCost: 3,
      multiplier: 10.0,
      effectType: "EXECUTE",
      riskPenalty: "COMMANDER_LOCKOUT"
    },
    cardAffinity: {
      favoredGames: ["BLACKJACK", "WAR", "HEARTS", "TEEN_PATTI"],
      domainBonus: "Triggers instant kill on exact Natural 21 or Trail of Aces."
    }
  },
  {
    id: "SB-15",
    arcanaNo: 15,
    name: "The Devil",
    avatarTitle: "The Chain",
    fashionAesthetic: "Heavy Leather Vest, Studded Choker & Iron Chains",
    stance: "UPRIGHT",
    stats: { maxHp: 2600, currentHp: 2600, attack: 340, defense: 120, speed: 95, critRate: 0.35 },
    uprightSkill: {
      name: "Sulfur Chain Pin",
      description: "Pins enemies with iron chains, dragging them slowly into Acid or Sea hazards.",
      apCost: 1,
      multiplier: 2.1,
      effectType: "DAMAGE"
    },
    reversedSkill: {
      name: "Berserk Usury",
      description: "Berserk triple-damage; actively drains offline plant biomass. Attacks allies if bank hits zero.",
      apCost: 2,
      multiplier: 3.5,
      effectType: "DAMAGE",
      riskPenalty: "SIPHON_CURRENCY"
    },
    cardAffinity: {
      favoredGames: ["BLACKJACK", "BACCARAT", "POKER", "CRIBBAGE"],
      domainBonus: "Steals 20% of pot stakes and multiplies Double Down payouts."
    }
  },
  {
    id: "SB-16",
    arcanaNo: 16,
    name: "The Tower",
    avatarTitle: "The Cataclysm",
    fashionAesthetic: "Torn Asymmetrical Blazer & Lightning-Scorched Silks",
    stance: "UPRIGHT",
    stats: { maxHp: 2200, currentHp: 2200, attack: 310, defense: 95, speed: 105, critRate: 0.28 },
    uprightSkill: {
      name: "Pressure Spire",
      description: "Builds pressure stacks on enemies. At 5 stacks, triggers a localized AoE stun blast.",
      apCost: 1,
      multiplier: 1.9,
      effectType: "STUN"
    },
    reversedSkill: {
      name: "Total Board Demolition",
      description: "Destroys the board itself. Shatters all safe zones, turning the arena into a hazard pit for both sides.",
      apCost: 3,
      multiplier: 4.2,
      effectType: "DAMAGE",
      riskPenalty: "GLOBAL_HAZARD_ARENA"
    },
    cardAffinity: {
      favoredGames: ["SPITE_AND_MALICE", "CANASTA", "BLUFF", "ANDAR_BAHAR"],
      domainBonus: "Adds destructive blast damage when breaking or blocking enemy combinations."
    }
  }
];

export const COMMANDMENTS_DATABASE = [
  {
    id: "TRUTH" as const,
    name: "Commandment of Truth",
    projectorName: "Apex General Mahoraga",
    ruleDescription: "No bluffs or loaded dice. Using cheat tokens triggers instant petrification.",
    violationTrigger: "PLAYING_BLUFF_OR_INVALID_CLAIM",
    penalty: "PERMANENT_PETRIFICATION" as const
  },
  {
    id: "PIETY" as const,
    name: "Commandment of Piety",
    projectorName: "Sovereign Yatagarasu",
    ruleDescription: "No retreating. The Slow-Mo Tag-Out mechanic is disabled. You must endure the blow.",
    violationTrigger: "FOLD_OR_RETREAT",
    penalty: "INSTANT_EXECUTION" as const
  },
  {
    id: "PACIFISM" as const,
    name: "Commandment of Pacifism",
    projectorName: "Ascetic Karyobinga",
    ruleDescription: "No direct killing blows. Lethal physical damage ages the attacker to dust. Enemies must be pushed into environmental hazards to die.",
    violationTrigger: "DIRECT_LETHAL_PHYSICAL_DAMAGE",
    penalty: "STAT_ROT" as const
  },
  {
    id: "REPOSE" as const,
    name: "Commandment of Repose",
    projectorName: "Guardian Vajrapani",
    ruleDescription: "No artificial haste. Disables all portal speed-ups. The battle slows to a brutal crawl.",
    violationTrigger: "HASTE_OR_SPEED_BUFF",
    penalty: "STAT_ROT" as const
  }
];
