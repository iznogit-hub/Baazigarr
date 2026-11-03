import { GameType, UniversalGameState } from "@/lib/engine-types";
import { RPGBattleState, SagaBoy, EnemyUnit, Commandment, FemaleIdolCommander, SakugaOverlayState } from "./rpg-combat-types";
import { SAGA_BOYS_DATABASE, COMMANDMENTS_DATABASE } from "./saga-boys-data";
import { OCCULT_DOMAINS_MAP } from "./occult-domains-data";

// Import all 23 Baazigarr card engines
import { TeenPattiEngine } from "@/lib/teen-patti-engine";
import { HiLoEngine } from "@/lib/hilo-engine";
import { PokerEngine } from "@/lib/poker-engine";
import { AndarBaharEngine } from "@/lib/andar-bahar-engine";
import { RummyEngine } from "@/lib/rummy-engine";
import { BlackjackEngine } from "@/lib/blackjack-engine";
import { BaccaratEngine } from "@/lib/baccarat-engine";
import { WarEngine } from "@/lib/war-engine";
import { CallBreakEngine } from "@/lib/call-break-engine";
import { SPSEngine } from "@/lib/satte-pe-satta-engine";
import { BluffEngine } from "@/lib/bluff-engine";
import { TDPEngine } from "@/lib/teen-do-paanch-engine";
import { BridgeEngine } from "@/lib/bridge-engine";
import { TwentyEightEngine } from "@/lib/twenty-eight-engine";
import { HeartsEngine } from "@/lib/hearts-engine";
import { CasinoEngine } from "@/lib/casino-engine";
import { CribbageEngine } from "@/lib/cribbage-engine";
import { BigTwoEngine } from "@/lib/big-two-engine";
import { SixtySixEngine } from "@/lib/sixty-six-engine";
import { SpiteAndMaliceEngine } from "@/lib/spite-and-malice-engine";
import { CanastaEngine } from "@/lib/canasta-engine";
import { EuchreEngine } from "@/lib/euchre-engine";
import { GinRummyEngine } from "@/lib/gin-rummy-engine";

export const getCardEngine = (protocol: GameType) => {
  switch (protocol) {
    case "TEEN_PATTI": return TeenPattiEngine;
    case "HI_LO": return HiLoEngine;
    case "POKER": return PokerEngine;
    case "ANDAR_BAHAR": return AndarBaharEngine;
    case "RUMMY": return RummyEngine;
    case "BLACKJACK": return BlackjackEngine;
    case "BACCARAT": return BaccaratEngine;
    case "WAR": return WarEngine;
    case "CALL_BREAK": return CallBreakEngine;
    case "SATTE_PE_SATTA": return SPSEngine;
    case "BLUFF": return BluffEngine;
    case "TEEN_DO_PAANCH": return TDPEngine;
    case "BRIDGE": return BridgeEngine;
    case "TWENTY_EIGHT": return TwentyEightEngine;
    case "HEARTS": return HeartsEngine;
    case "CASINO": return CasinoEngine;
    case "CRIBBAGE": return CribbageEngine;
    case "BIG_TWO": return BigTwoEngine;
    case "SIXTY_SIX": return SixtySixEngine;
    case "SPITE_AND_MALICE": return SpiteAndMaliceEngine;
    case "CANASTA": return CanastaEngine;
    case "EUCHRE": return EuchreEngine;
    case "GIN_RUMMY": return GinRummyEngine;
    default: return TeenPattiEngine;
  }
};

export class RPGCombatEngine {
  /**
   * Initializes a 3v3 RPG Battle governed by one of the 23 card game rules (Occult Domains)
   */
  static initializeBattle(
    domainRule: GameType,
    customParty?: SagaBoy[],
    commandmentId?: "TRUTH" | "PIETY" | "PACIFISM" | "REPOSE"
  ): RPGBattleState {
    const engine = getCardEngine(domainRule);
    const initialCardState = (engine as any).generateInitialState("COMMANDER_ID", "cabana");
    const domainMeta = OCCULT_DOMAINS_MAP[domainRule];

    // Assign party: defaults to The Fool, The Lovers, and Death if not specified
    const playerParty: SagaBoy[] = (customParty && customParty.length > 0)
      ? JSON.parse(JSON.stringify(customParty))
      : JSON.parse(JSON.stringify([
          SAGA_BOYS_DATABASE[0], // The Fool (The Wildcard)
          SAGA_BOYS_DATABASE[2], // The Lovers (The Devoted)
          SAGA_BOYS_DATABASE[4]  // Death (The Ending)
        ]));

    const enemyParty: EnemyUnit[] = [
      { id: "E-1", name: "Concord Vanguard", role: "MINION", maxHp: 1500, currentHp: 1500, attack: 140, defense: 70 },
      { id: "E-2", name: "Syndicate Enforcer", role: "ELITE", maxHp: 2200, currentHp: 2200, attack: 210, defense: 100 },
      { id: "E-3", name: "House Apostle", role: "BOSS", maxHp: 3500, currentHp: 3500, attack: 290, defense: 130 }
    ];

    const activeCommandment: Commandment | null = commandmentId
      ? COMMANDMENTS_DATABASE.find(c => c.id === commandmentId) || null
      : null;

    const femaleCommander: FemaleIdolCommander = {
      id: "IDOL-01",
      name: "Seraphina 'Vesper' Vance",
      title: "Shadow Sovereign of the Drowned District",
      wardrobeSkin: "Abyssal Velvet Cutout & Cursed Pearl Choker",
      auraEffect: "ROSE_GOLD_LIGHTNING",
      intimacyBondLevel: 8,
      hasUsedCommandmentResistThisMatch: false,
      voiceLine: "Dance on the edge of the blade, my Shikigami."
    };

    return {
      battleId: `BATTLE-${Date.now()}`,
      round: 1,
      turn: 1,
      domainRule,
      cardGameState: initialCardState,
      activeCommandment,
      femaleCommander,
      playerParty,
      enemyParty,
      commanderDebtGauge: 0,
      soulSlagAccumulated: 0,
      activeSakuga: null,
      combatLog: [
        {
          turn: 1,
          type: "ACTION",
          message: `⚔️ Combat initiated under [${domainMeta?.occultName || domainRule}]! ${activeCommandment ? `⚠️ Active Commandment: ${activeCommandment.name}` : ''}`
        }
      ],
      status: "ACTIVE"
    };
  }

  /**
   * The Shadow Gamble: Inverts a Saga Boy's card from Upright to Reversed mid-combat
   */
  static triggerShadowGamble(state: RPGBattleState, unitIndex: number): RPGBattleState {
    const nextState: RPGBattleState = JSON.parse(JSON.stringify(state));
    const unit = nextState.playerParty[unitIndex];
    if (!unit || unit.isPetrified || unit.stats.currentHp <= 0) return nextState;

    unit.stance = unit.stance === "UPRIGHT" ? "REVERSED" : "UPRIGHT";
    const skill = unit.stance === "REVERSED" ? unit.reversedSkill : unit.uprightSkill;

    nextState.combatLog.push({
      turn: nextState.turn,
      type: "GAMBLE",
      message: `🃏 SHADOW GAMBLE: [${unit.name}] inverted to [${unit.stance}] stance! Active Skill: "${skill.name}" (${skill.multiplier}x power).`
    });

    if (unit.stance === "REVERSED" && skill.riskPenalty === "DRAIN_DEBT_GAUGE") {
      nextState.commanderDebtGauge = Math.min(100, nextState.commanderDebtGauge + 15);
    }

    return nextState;
  }

  /**
   * Dismisses the active Sakuga cinematic overlay
   */
  static dismissSakuga(state: RPGBattleState): RPGBattleState {
    const nextState: RPGBattleState = JSON.parse(JSON.stringify(state));
    nextState.activeSakuga = null;
    return nextState;
  }

  /**
   * Processes a turn action through the active card engine and applies RPG battle consequences
   */
  static processTurn(
    state: RPGBattleState,
    action: string,
    payload?: any
  ): RPGBattleState {
    let nextState: RPGBattleState = JSON.parse(JSON.stringify(state));
    if (nextState.status !== "ACTIVE") return nextState;

    // Reset old sakuga on turn advance
    nextState.activeSakuga = null;

    // 1. Commandment Verification
    if (nextState.activeCommandment) {
      const isViolation = this.checkCommandmentViolation(nextState.activeCommandment, action, payload);
      if (isViolation) {
        return this.applyCommandmentExecution(nextState, nextState.activeCommandment, action);
      }
    }

    // 2. Delegate Card Logic to the specific Baazigarr Engine
    const engine = getCardEngine(nextState.domainRule);
    const updatedCardState = (engine as any).processAction(nextState.cardGameState, action, payload);
    nextState.cardGameState = updatedCardState;

    // 3. Translate Card Mechanics into RPG Combat Resolution & Sakuga Video Overlays
    nextState = this.resolveCardOutcomeToCombat(nextState, action, payload);

    // 4. Resolve Enemy / Bot Response if round continues
    if (nextState.status === "ACTIVE" && nextState.cardGameState.currentTurn === "AGENT") {
      const botCardState = (engine as any).processAction(nextState.cardGameState, "AGENT_AUTO_RESOLVE");
      nextState.cardGameState = botCardState;
      nextState = this.resolveEnemyCombatTurn(nextState);
    }

    // 5. Check Battle Victory or Defeat Conditions
    const aliveEnemies = nextState.enemyParty.filter(e => e.currentHp > 0 && !e.isPetrified);
    const aliveAllies = nextState.playerParty.filter(a => a.stats.currentHp > 0 && !a.isPetrified);

    if (aliveEnemies.length === 0) {
      nextState.status = "VICTORY";
      nextState.soulSlagAccumulated += 750;
      nextState.combatLog.push({
        turn: nextState.turn,
        type: "VICTORY",
        message: `🏆 DOMAIN CONQUERED! All enemy units eliminated under [${nextState.domainRule}]. +750 Soul Slag harvested.`
      });
    } else if (aliveAllies.length === 0) {
      nextState.status = "DEFEAT";
      nextState.combatLog.push({
        turn: nextState.turn,
        type: "DEFEAT",
        message: `💀 PARTY ANNIHILATED! The House and Concord Syndicate reclaim the territory.`
      });
    }

    nextState.turn += 1;
    return nextState;
  }

  /**
   * Evaluates Commandment Laws (absolute game rules that instantly punish violations)
   */
  private static checkCommandmentViolation(
    commandment: Commandment,
    action: string,
    payload?: any
  ): boolean {
    if (commandment.id === "TRUTH" && (action === "BLUFF" || payload?.isBluff)) {
      return true;
    }
    if (commandment.id === "PIETY" && (action === "PACK" || action === "FOLD" || action === "PASS")) {
      return true;
    }
    if (commandment.id === "REPOSE" && (action === "HASTE" || payload?.speedUp)) {
      return true;
    }
    return false;
  }

  /**
   * Executes Commandment Petrification or Execution, with Idol Intimacy Bond Shielding
   */
  private static applyCommandmentExecution(
    state: RPGBattleState,
    commandment: Commandment,
    action: string
  ): RPGBattleState {
    // Check if Idol Commander Intimacy Bond resists the penalty once per match
    if (!state.femaleCommander.hasUsedCommandmentResistThisMatch && state.femaleCommander.intimacyBondLevel >= 7) {
      state.femaleCommander.hasUsedCommandmentResistThisMatch = true;
      state.combatLog.push({
        turn: state.turn,
        type: "COMMANDMENT",
        message: `✨ IDOL INTIMACY BOND RESISTANCE: [${state.femaleCommander.name}] exerts sovereign willpower! The penalty for breaking [${commandment.name}] is completely absorbed!`
      });
      return state;
    }

    const violator = state.playerParty.find(u => u.stats.currentHp > 0 && !u.isPetrified);
    if (violator) {
      violator.isPetrified = true;
      violator.stats.currentHp = 0;
    }

    state.combatLog.push({
      turn: state.turn,
      type: "COMMANDMENT",
      message: `⚡ ABSOLUTE LAW BROKEN! [${commandment.name}] triggered by action [${action}]! [${violator?.name || "Commander"}] permanently petrified!`
    });

    const aliveAllies = state.playerParty.filter(a => a.stats.currentHp > 0 && !a.isPetrified);
    if (aliveAllies.length === 0) {
      state.status = "DEFEAT";
    }

    return state;
  }

  /**
   * Maps the specific Card Game events to RPG damage, shields, and Sakuga MP4/WebM video overlays
   */
  private static resolveCardOutcomeToCombat(
    state: RPGBattleState,
    action: string,
    payload?: any
  ): RPGBattleState {
    const domain = state.domainRule;
    const activeLead = state.playerParty.find(p => p.stats.currentHp > 0 && !p.isPetrified) || state.playerParty[0];
    const targetEnemy = state.enemyParty.find(e => e.currentHp > 0 && !e.isPetrified) || state.enemyParty[0];

    const baseAtk = activeLead.stats.attack;
    const stanceMultiplier = activeLead.stance === "REVERSED" 
      ? activeLead.reversedSkill.multiplier 
      : activeLead.uprightSkill.multiplier;

    let computedDamage = 0;

    // --- GAME SPECIFIC DAMAGE TRANSLATIONS & SAKUGA TRIGGERS ---
    switch (domain) {
      case "TEEN_PATTI":
      case "POKER": {
        if (state.cardGameState.status === "PLAYER_WIN") {
          computedDamage = Math.floor(baseAtk * stanceMultiplier * 3.5);
          
          // Trigger Sakuga Deluge / Black Flash
          state.activeSakuga = {
            isActive: true,
            title: "THE ABYSSAL DELUGE",
            subtitle: "3.5x Critical Showdown Burst • Screen Inversion",
            videoType: domain === "POKER" ? "water_deluge" : "black_flash",
            durationMs: 3000
          };

          state.combatLog.push({
            turn: state.turn,
            type: "DAMAGE",
            message: `💥 SHOWDOWN BURST: Your hand dominates the pot! [${activeLead.name}] strikes [${targetEnemy.name}] for ${computedDamage} critical damage!`
          });
        } else if (action === "CHAAL" || action === "RAISE") {
          computedDamage = Math.floor(baseAtk * stanceMultiplier * 1.5);
          state.combatLog.push({
            turn: state.turn,
            type: "DAMAGE",
            message: `⚔️ WAGER STRIKE: Raising stakes deals ${computedDamage} pressure damage to [${targetEnemy.name}].`
          });
        }
        break;
      }

      case "BLACKJACK": {
        const playerScore = state.cardGameState.playerState?.score || 0;
        if (playerScore === 21) {
          computedDamage = Math.floor(baseAtk * stanceMultiplier * 5.0); // Natural 21 Limit Break
          
          state.activeSakuga = {
            isActive: true,
            title: "NATURAL 21 LIMIT BREAK",
            subtitle: "5.0x Unblockable Studio Sakuga Execution",
            videoType: "limit_break_21",
            durationMs: 3500
          };

          state.combatLog.push({
            turn: state.turn,
            type: "DAMAGE",
            message: `👑 NATURAL 21 BLACKJACK! [${activeLead.name}] unleashes an unblockable Limit Break for ${computedDamage} damage!`
          });
        } else if (state.cardGameState.status === "PLAYER_BUST") {
          const recoil = Math.floor(activeLead.stats.maxHp * 0.25);
          activeLead.stats.currentHp = Math.max(0, activeLead.stats.currentHp - recoil);
          
          state.activeSakuga = {
            isActive: true,
            title: "CURSED CHAIN STRANGULATION",
            subtitle: "25% Max HP Overheat Recoil Penalty",
            videoType: "strangulation_recoil",
            durationMs: 2500
          };

          state.combatLog.push({
            turn: state.turn,
            type: "DAMAGE",
            message: `🔥 OVERLOAD BUST (>21)! [${activeLead.name}] overheats, suffering ${recoil} recoil damage!`
          });
        } else if (action === "HIT") {
          computedDamage = Math.floor(baseAtk * 0.9);
          state.combatLog.push({
            turn: state.turn,
            type: "DAMAGE",
            message: `🎴 HIT COMBO: Additional card drawn! [${targetEnemy.name}] struck for ${computedDamage} damage.`
          });
        }
        break;
      }

      case "CALL_BREAK":
      case "TWENTY_EIGHT":
      case "TEEN_DO_PAANCH":
      case "HEARTS": {
        const tricks = state.cardGameState.playerState?.tricksWon || 0;
        computedDamage = Math.floor(baseAtk * stanceMultiplier * (1 + (tricks * 0.4)));
        state.combatLog.push({
          turn: state.turn,
          type: "DAMAGE",
          message: `🎯 TRICK CAPTURE: Winning tactical trick leads to an offensive barrage! Dealt ${computedDamage} damage to [${targetEnemy.name}].`
        });
        break;
      }

      case "RUMMY":
      case "GIN_RUMMY":
      case "CANASTA": {
        if (action === "DECLARE" && state.cardGameState.status === "PLAYER_WIN") {
          computedDamage = 9999; // Clean 13-Card Indian Rummy declaration executes team wipe
          
          state.activeSakuga = {
            isActive: true,
            title: "13-CARD SYNCHRONIZATION OBLITERATION",
            subtitle: "9999 Lethal Team Wipe • Black Flash Execution",
            videoType: "black_flash",
            durationMs: 4000
          };

          state.combatLog.push({
            turn: state.turn,
            type: "DAMAGE",
            message: `✨ PURE MELD DECLARATION! [${activeLead.name}] executes a full synchronization strike for ${computedDamage} lethal damage!`
          });
        } else {
          computedDamage = Math.floor(baseAtk * 1.2);
        }
        break;
      }

      case "BLUFF": {
        if (state.cardGameState.message?.includes("win") || state.cardGameState.status === "PLAYER_WIN") {
          computedDamage = Math.floor(baseAtk * stanceMultiplier * 2.8);
          state.combatLog.push({
            turn: state.turn,
            type: "DAMAGE",
            message: `🃏 DECEPTION SUCCESSFUL: Opponent trapped by false claim! [${targetEnemy.name}] takes ${computedDamage} counter damage!`
          });
        }
        break;
      }

      case "HI_LO": {
        const streak = state.cardGameState.streak || 1;
        computedDamage = Math.floor(baseAtk * (1 + streak * 0.75));
        
        if (streak >= 4) {
          state.activeSakuga = {
            isActive: true,
            title: "CELESTIAL OVERCLOCK STRIKE",
            subtitle: `${streak}x Exponential Streak Velocity`,
            videoType: "energy_beam",
            durationMs: 2500
          };
        }

        state.combatLog.push({
          turn: state.turn,
          type: "DAMAGE",
          message: `⚡ STREAK MULTIPLIER (${streak}x): [${activeLead.name}] strikes [${targetEnemy.name}] for ${computedDamage} damage!`
        });
        break;
      }

      default: {
        computedDamage = Math.floor(baseAtk * stanceMultiplier);
        break;
      }
    }

    if (computedDamage > 0 && targetEnemy) {
      targetEnemy.currentHp = Math.max(0, targetEnemy.currentHp - computedDamage);
      if (targetEnemy.currentHp === 0) {
        state.combatLog.push({
          turn: state.turn,
          type: "ACTION",
          message: `☠️ Target eliminated: [${targetEnemy.name}] has fallen in the domain!`
        });
      }
    }

    return state;
  }

  /**
   * Resolves enemy bot combat actions against the player's party
   */
  private static resolveEnemyCombatTurn(state: RPGBattleState): RPGBattleState {
    const livingEnemy = state.enemyParty.find(e => e.currentHp > 0 && !e.isPetrified);
    const livingAlly = state.playerParty.find(a => a.stats.currentHp > 0 && !a.isPetrified);

    if (!livingEnemy || !livingAlly) return state;

    const enemyDmg = Math.max(50, Math.floor(livingEnemy.attack * (1 - livingAlly.stats.defense / 300)));
    livingAlly.stats.currentHp = Math.max(0, livingAlly.stats.currentHp - enemyDmg);

    state.combatLog.push({
      turn: state.turn,
      type: "DAMAGE",
      message: `🩸 ENEMY RETALIATION: [${livingEnemy.name}] exploits card phase, hitting [${livingAlly.name}] for ${enemyDmg} damage!`
    });

    if (livingAlly.stats.currentHp === 0) {
      state.combatLog.push({
        turn: state.turn,
        type: "ACTION",
        message: `💔 Saga Boy [${livingAlly.name}] has collapsed!`
      });
    }

    return state;
  }
}
