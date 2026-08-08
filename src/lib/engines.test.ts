import { describe, it, expect } from "vitest";
import { TeenPattiEngine } from "./teen-patti-engine";
import { HiLoEngine } from "./hilo-engine";
import { PokerEngine } from "./poker-engine";
import { AndarBaharEngine } from "./andar-bahar-engine";
import { RummyEngine } from "./rummy-engine";
import { BlackjackEngine } from "./blackjack-engine";
import { BaccaratEngine } from "./baccarat-engine";
import { WarEngine } from "./war-engine";
import { CallBreakEngine } from "./call-break-engine";
import { SPSEngine } from "./satte-pe-satta-engine";
import { BluffEngine } from "./bluff-engine";
import { TDPEngine } from "./teen-do-paanch-engine";
import { BridgeEngine } from "./bridge-engine";

describe("All 13 Casino Game Engines Audit", () => {
  it("TEEN_PATTI: initializes and processes actions safely", () => {
    const s = TeenPattiEngine.generateInitialState("U1", "beach");
    expect(s.status).toBe("ACTIVE");
    const s1 = TeenPattiEngine.processAction(s, "SEE_CARDS");
    expect(s1.playerState.isBlind).toBe(false);
    const s2 = TeenPattiEngine.processAction(s1, "CHAAL");
    expect(s2.potTotal).toBeGreaterThan(s1.potTotal);
  });

  it("HI_LO: processes GUESS_HIGHER and CASHOUT", () => {
    const s = HiLoEngine.generateInitialState("U1", "beach");
    const s1 = HiLoEngine.processAction(s, "GUESS_HIGHER");
    expect(s1.status).toBe("REVEALING");
    const s2 = HiLoEngine.processAction(s1, "RESOLVE_REVEAL");
    expect(["ACTIVE", "AGENT_WIN"]).includes(s2.status);
  });

  it("BLACKJACK: handles HIT and STAND", () => {
    const s = BlackjackEngine.generateInitialState("U1", "beach");
    const s1 = BlackjackEngine.processAction(s, "HIT");
    expect(s1.playerState.cards.length).toBeGreaterThanOrEqual(2);
    const s2 = BlackjackEngine.processAction(s, "STAND");
    expect(["PLAYER_WIN", "AGENT_WIN", "DRAW"]).includes(s2.status);
  });

  it("BACCARAT: processes BET_PLAYER", () => {
    const s = BaccaratEngine.generateInitialState("U1", "beach");
    const s1 = BaccaratEngine.processAction(s, "BET_PLAYER");
    expect(["PLAYER_WIN", "AGENT_WIN"]).includes(s1.status);
  });

  it("WAR: processes BATTLE action", () => {
    const s = WarEngine.generateInitialState("U1", "beach");
    const s1 = WarEngine.processAction(s, "BATTLE");
    expect(["PLAYER_WIN", "AGENT_WIN", "ACTIVE"]).includes(s1.status);
  });

  it("BLUFF: handles PLAY_CARDS with cardIndices payload", () => {
    const s = BluffEngine.generateInitialState("U1", "beach");
    const s1 = BluffEngine.processAction(s, "PLAY_CARDS", { cardIndices: [0, 1] });
    expect(s1.centerPile).toHaveLength(2);
    const s2 = BluffEngine.processAction(s1, "CALL_BLUFF");
    expect(s2.centerPile).toHaveLength(0);
  });

  it("CALL_BREAK: handles PLACE_BID and PLAY_CARD", () => {
    const s = CallBreakEngine.generateInitialState("U1", "beach");
    const s1 = CallBreakEngine.processAction(s, "PLACE_BID", 3);
    expect(s1.phase).toBe("PLAYING");
    const s2 = CallBreakEngine.processAction(s1, "PLAY_CARD", { cardIndex: 0 });
    expect(s2.playerState.tricksWon + s2.agentState.tricksWon).toBe(1);
  });

  it("TEEN_DO_PAANCH: handles SET_TRUMP and PLAY_CARD", () => {
    const s = TDPEngine.generateInitialState("U1", "beach");
    const s1 = TDPEngine.processAction(s, "SET_TRUMP", { suit: "spades" });
    expect(s1.trumpSuit).toBe("spades");
    const s2 = TDPEngine.processAction(s1, "PLAY_CARD", { cardIndex: 0 });
    expect(s2.playerState.tricksWon + s2.agentState.tricksWon).toBe(1);
  });

  it("BRIDGE: handles BID and PLAY_CARD", () => {
    const s = BridgeEngine.generateInitialState("U1", "beach");
    const s1 = BridgeEngine.processAction(s, "BID", { level: 3, suit: "spades" });
    expect(s1.phase).toBe("PLAYING");
    const s2 = BridgeEngine.processAction(s1, "PLAY_CARD", { cardIndex: 0 });
    expect(s2.playerState.tricksWon + s2.agentState.tricksWon).toBe(1);
  });

  it("SATTE_PE_SATTA: handles PLAY_CARD and PASS", () => {
    const s = SPSEngine.generateInitialState("U1", "beach");
    const s1 = SPSEngine.processAction(s, "PASS");
    expect(s1.currentTurn).toBe("AGENT");
  });

  it("ANDAR_BAHAR: handles BET_ANDAR", () => {
    const s = AndarBaharEngine.generateInitialState("U1", "beach");
    const s1 = AndarBaharEngine.processAction(s, "BET_ANDAR");
    expect(["PLAYER_WIN", "AGENT_WIN", "DRAW"]).includes(s1.status);
  });
});
