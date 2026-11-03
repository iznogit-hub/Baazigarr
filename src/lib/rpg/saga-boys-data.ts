import { SagaBoy } from "./rpg-combat-types";

export const SAGA_BOYS_DATABASE: SagaBoy[] = [
  {
    id: "SB-00",
    arcanaNo: 0,
    name: "The Fool",
    avatarTitle: "The Wildcard",
    fashionAesthetic: "Deconstructed Tech-wear & Holographic Visor",
    stance: "UPRIGHT",
    stats: { maxHp: 1800, currentHp: 1800, attack: 280, defense: 90, speed: 135, critRate: 0.25 },
    uprightSkill: {
      name: "Erratic Teleport",
      description: "Ignores target defense and strikes 3 times with high evasion.",
      apCost: 1,
      multiplier: 1.8,
      effectType: "DAMAGE"
    },
    reversedSkill: {
      name: "Blind Shadow Leap",
      description: "Triples damage output. If attack misses, drains 25% of Commander Debt Gauge.",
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
    fashionAesthetic: "Gold-Embroidered High-Collar Trenchcoat",
    stance: "UPRIGHT",
    stats: { maxHp: 1600, currentHp: 1600, attack: 320, defense: 80, speed: 120, critRate: 0.20 },
    uprightSkill: {
      name: "Arcane Transmutation",
      description: "Converts lowest suit cards into Trump value and blasts front enemies.",
      apCost: 1,
      multiplier: 2.0,
      effectType: "DAMAGE"
    },
    reversedSkill: {
      name: "Forbidden Hex",
      description: "Doubles team attack for 2 turns, but curses own HP by 20% each tick.",
      apCost: 2,
      multiplier: 2.8,
      effectType: "BUFF",
      riskPenalty: "HP_DECAY"
    },
    cardAffinity: {
      favoredGames: ["CALL_BREAK", "TWENTY_EIGHT", "BRIDGE", "TEEN_DO_PAANCH"],
      domainBonus: "Increases Trump card power and trick capture point multipliers."
    }
  },
  {
    id: "SB-02",
    arcanaNo: 2,
    name: "The High Priestess",
    avatarTitle: "The Veiled Oracle",
    fashionAesthetic: "Obsidian Silk Kimono & Silver Veil",
    stance: "UPRIGHT",
    stats: { maxHp: 2100, currentHp: 2100, attack: 190, defense: 140, speed: 110, critRate: 0.15 },
    uprightSkill: {
      name: "Sanctuary Ward",
      description: "Creates an esoteric barrier shielding the entire front line for 2 turns.",
      apCost: 1,
      multiplier: 1.5,
      effectType: "SHIELD"
    },
    reversedSkill: {
      name: "Unveiled Secrets",
      description: "Forces opponent to reveal all face-down cards, but stuns self for 1 turn.",
      apCost: 2,
      multiplier: 1.2,
      effectType: "DEBUFF",
      riskPenalty: "SELF_STUN"
    },
    cardAffinity: {
      favoredGames: ["BLUFF", "ANDAR_BAHAR", "HI_LO", "BACCARAT"],
      domainBonus: "Accurately predicts hidden dealer cards and detects opponent bluffs."
    }
  },
  {
    id: "SB-06",
    arcanaNo: 6,
    name: "The Lovers",
    avatarTitle: "The Devoted",
    fashionAesthetic: "Mirrored Two-Tone Monochrome Tuxedo",
    stance: "UPRIGHT",
    stats: { maxHp: 2000, currentHp: 2000, attack: 240, defense: 110, speed: 125, critRate: 0.30 },
    uprightSkill: {
      name: "Perfect Devotion",
      description: "Charms strongest enemy unit into attacking their own team for 1 round.",
      apCost: 2,
      multiplier: 1.0,
      effectType: "STUN"
    },
    reversedSkill: {
      name: "Martyr's Shield",
      description: "Grants absolute invulnerability to Commander, but drains own HP until shatter.",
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
    id: "SB-13",
    arcanaNo: 13,
    name: "Death",
    avatarTitle: "The Ending",
    fashionAesthetic: "Mourning Tailcoat & Jagged Iron Crown",
    stance: "UPRIGHT",
    stats: { maxHp: 2400, currentHp: 2400, attack: 360, defense: 100, speed: 75, critRate: 0.15 },
    uprightSkill: {
      name: "The Inevitable Close",
      description: "Strikes target; target's max HP is capped down to 50% permanently.",
      apCost: 2,
      multiplier: 2.2,
      effectType: "DEBUFF"
    },
    reversedSkill: {
      name: "Instant Guillotine",
      description: "Instantly executes the highest HP enemy unit, but locks Commander abilities for 10s.",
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
      name: "Sulfur Drag",
      description: "Pins target enemy with chains, dragging them into environmental hazard tiles.",
      apCost: 1,
      multiplier: 2.1,
      effectType: "DAMAGE"
    },
    reversedSkill: {
      name: "Berserk Usury",
      description: "Deals 3.5x brutal damage, but siphons offline soft currency bank; attacks allies if balance hits zero.",
      apCost: 2,
      multiplier: 3.5,
      effectType: "DAMAGE",
      riskPenalty: "SIPHON_CURRENCY"
    },
    cardAffinity: {
      favoredGames: ["BLACKJACK", "BACCARAT", "POKER", "CRIBBAGE"],
      domainBonus: "Steals 20% of pot stakes and multiplies Double Down payouts."
    }
  }
];

export const COMMANDMENTS_DATABASE = [
  {
    id: "TRUTH" as const,
    name: "Commandment of Truth",
    projectorName: "Apex General Mahoraga",
    ruleDescription: "No bluffs, deceptive claims, or loaded cards permitted.",
    violationTrigger: "PLAYING_BLUFF_OR_INVALID_CLAIM",
    penalty: "PERMANENT_PETRIFICATION" as const
  },
  {
    id: "PIETY" as const,
    name: "Commandment of Piety",
    projectorName: "Sovereign Yatagarasu",
    ruleDescription: "No retreating, folding early, or switching cards away from the frontline.",
    violationTrigger: "FOLD_OR_RETREAT",
    penalty: "INSTANT_EXECUTION" as const
  },
  {
    id: "PACIFISM" as const,
    name: "Commandment of Pacifism",
    projectorName: "Ascetic Karyobinga",
    ruleDescription: "No direct physical lethal blows allowed. Enemies must perish to hazard pushes.",
    violationTrigger: "DIRECT_LETHAL_PHYSICAL_DAMAGE",
    penalty: "STAT_ROT" as const
  }
];
