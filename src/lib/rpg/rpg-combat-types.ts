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

export type CommandmentId = "TRUTH" | "PIETY" | "PACIFISM" | "AVARICE" | "SILENCE";

export interface Commandment {
  id: CommandmentId;
  name: string;
  projectorName: string;
  ruleDescription: string;
  violationTrigger: string;
  penalty: "INSTANT_EXECUTION" | "PERMANENT_PETRIFICATION" | "STAT_ROT";
}

export interface RPGBattleState {
  battleId: string;
  round: number;
  turn: number;
  domainRule: GameType;
  cardGameState: UniversalGameState;
  activeCommandment: Commandment | null;
  playerParty: SagaBoy[];
  enemyParty: EnemyUnit[];
  commanderDebtGauge: number; // 0 to 100%
  soulSlagAccumulated: number;
  combatLog: Array<{
    turn: number;
    message: string;
    type: "ACTION" | "DAMAGE" | "GAMBLE" | "COMMANDMENT" | "VICTORY" | "DEFEAT";
  }>;
  status: "ACTIVE" | "VICTORY" | "DEFEAT" | "COMMANDMENT_ABSOLUTION";
}
