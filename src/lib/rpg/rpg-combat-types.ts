import { CardData } from "@/components/ui/playing-card";
import { GameType, UniversalGameState } from "@/lib/engine-types";

export type ArcanaStance = "UPRIGHT" | "REVERSED";

export interface SagaSkill {
  name: string;
  nameHi?: string;
  description: string;
  apCost: number;
  multiplier: number;
  effectType: "DAMAGE" | "SHIELD" | "HEAL" | "STUN" | "EXECUTE" | "BUFF" | "DEBUFF";
  riskPenalty?: string;
}

export interface SagaBoy {
  id: string;
  arcanaNo: number;
  name: string;
  avatarTitle: string;
  fashionAesthetic: string;
  stance: ArcanaStance;
  stats: {
    maxHp: number;
    currentHp: number;
    attack: number;
    defense: number;
    speed: number;
    critRate: number;
  };
  uprightSkill: SagaSkill;
  reversedSkill: SagaSkill;
  cardAffinity: {
    favoredGames: GameType[];
    domainBonus: string;
  };
  isPetrified?: boolean;
  statusEffects?: Array<{ type: string; duration: number }>;
}

export interface EnemyUnit {
  id: string;
  name: string;
  role: "MINION" | "ELITE" | "BOSS" | "APEX_GENERAL";
  maxHp: number;
  currentHp: number;
  attack: number;
  defense: number;
  isStunned?: boolean;
  isPetrified?: boolean;
}

export type CommandmentId = "TRUTH" | "PIETY" | "PACIFISM" | "REPOSE" | "AVARICE" | "SILENCE";

export interface Commandment {
  id: CommandmentId;
  name: string;
  projectorName: string;
  ruleDescription: string;
  violationTrigger: string;
  penalty: "INSTANT_EXECUTION" | "PERMANENT_PETRIFICATION" | "STAT_ROT";
}

export interface FemaleIdolCommander {
  id: string;
  name: string;
  title: string;
  wardrobeSkin: string; // e.g. "Abyssal Velvet", "Cyberpunk Neon", "Gothic Regalia"
  auraEffect: "OBSIDIAN_VOID" | "ROSE_GOLD_LIGHTNING" | "CYBER_PINK_HALO";
  intimacyBondLevel: number; // 1-10 (Grants 1 Commandment resistance per match at high level)
  hasUsedCommandmentResistThisMatch: boolean;
  voiceLine: string;
}

export interface SakugaOverlayState {
  isActive: boolean;
  title: string;
  subtitle: string;
  videoType: "water_deluge" | "limit_break_21" | "black_flash" | "strangulation_recoil" | "energy_beam";
  durationMs: number;
}

export interface RPGBattleState {
  battleId: string;
  round: number;
  turn: number;
  domainRule: GameType;
  cardGameState: UniversalGameState;
  activeCommandment: Commandment | null;
  femaleCommander: FemaleIdolCommander;
  playerParty: SagaBoy[]; // 3 Shikigami Fighters
  enemyParty: EnemyUnit[]; // 3 Syndicate Monsters
  commanderDebtGauge: number; // 0 to 100%
  soulSlagAccumulated: number;
  activeSakuga: SakugaOverlayState | null;
  combatLog: Array<{
    turn: number;
    message: string;
    type: "ACTION" | "DAMAGE" | "GAMBLE" | "COMMANDMENT" | "VICTORY" | "DEFEAT";
  }>;
  status: "ACTIVE" | "VICTORY" | "DEFEAT" | "COMMANDMENT_ABSOLUTION";
}
