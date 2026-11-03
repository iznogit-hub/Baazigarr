import { describe, it, expect } from "vitest";
import { RPGCombatEngine } from "./rpg-combat-engine";
import { SAGA_BOYS_DATABASE } from "./saga-boys-data";

describe("RPG Domain Battles Engine (Powered by Baazigarr's 23 Card Engines)", () => {

  it("TEEN_PATTI DOMAIN: Initializes 3v3 battle and resolves Chaal / Showdown damage", () => {
    const battle = RPGCombatEngine.initializeBattle("TEEN_PATTI");
    expect(battle.status).toBe("ACTIVE");
    expect(battle.playerParty).toHaveLength(3);
    expect(battle.enemyParty).toHaveLength(3);
    expect(battle.cardGameState.gameType).toBe("TEEN_PATTI");

    // Execute CHAAL wager action
    const turn1 = RPGCombatEngine.processTurn(battle, "CHAAL");
    expect(turn1.combatLog.length).toBeGreaterThan(1);
    expect(turn1.enemyParty[0].currentHp).toBeLessThan(1500); // Damage dealt on wager!
  });

  it("BLACKJACK DOMAIN: Handles HIT combos, stance multipliers, and damage calculations", () => {
    const battle = RPGCombatEngine.initializeBattle("BLACKJACK");
    expect(battle.domainRule).toBe("BLACKJACK");

    const turn1 = RPGCombatEngine.processTurn(battle, "HIT");
    expect(turn1.cardGameState.playerState?.cards?.length).toBeGreaterThanOrEqual(2);
    expect(turn1.enemyParty[0].currentHp).toBeLessThan(1500);
  });

  it("SHADOW GAMBLE: Inverts a Saga Boy from Upright to Reversed and boosts power", () => {
    const battle = RPGCombatEngine.initializeBattle("POKER");
    const theFool = battle.playerParty[0];
    expect(theFool.stance).toBe("UPRIGHT");

    // Invert card mid-combat
    const gambled = RPGCombatEngine.triggerShadowGamble(battle, 0);
    expect(gambled.playerParty[0].stance).toBe("REVERSED");
    expect(gambled.commanderDebtGauge).toBeGreaterThan(0); // Debt risk triggered
    expect(gambled.combatLog.some(l => l.message.includes("SHADOW GAMBLE"))).toBe(true);
  });

  it("COMMANDMENT SYSTEM: Punishes illegal actions with absolute petrification", () => {
    // Initiate battle under Commandment of Truth (Mahoraga)
    const battle = RPGCombatEngine.initializeBattle("BLUFF", undefined, "TRUTH");
    expect(battle.activeCommandment?.id).toBe("TRUTH");

    // Attempt an illegal bluff action
    const violated = RPGCombatEngine.processTurn(battle, "BLUFF", { isBluff: true });
    expect(violated.combatLog.some(l => l.message.includes("ABSOLUTE LAW BROKEN"))).toBe(true);
    expect(violated.playerParty[0].isPetrified).toBe(true);
  });

  it("TRICK-TAKING DOMAIN (Call Break): Translates tricks won to offensive barrage", () => {
    const battle = RPGCombatEngine.initializeBattle("CALL_BREAK");
    expect(battle.domainRule).toBe("CALL_BREAK");

    // Bid 3
    const turn1 = RPGCombatEngine.processTurn(battle, "PLACE_BID", 3);
    expect(turn1.cardGameState.phase).toBe("PLAYING");

    // Play card
    const turn2 = RPGCombatEngine.processTurn(turn1, "PLAY_CARD", { cardIndex: 0 });
    expect(turn2.enemyParty[0].currentHp).toBeLessThan(1500);
  });

  it("HI_LO DOMAIN: Calculates streak multiplier attack damage", () => {
    const battle = RPGCombatEngine.initializeBattle("HI_LO");
    const turn1 = RPGCombatEngine.processTurn(battle, "GUESS_HIGHER");
    expect(turn1.combatLog.some(l => l.message.includes("STREAK MULTIPLIER") || l.type === "DAMAGE")).toBe(true);
  });

});
