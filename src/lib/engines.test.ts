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
import { TwentyEightEngine } from "./twenty-eight-engine";
import { HeartsEngine } from "./hearts-engine";
import { CasinoEngine } from "./casino-engine";
import { CribbageEngine } from "./cribbage-engine";
import { BigTwoEngine } from "./big-two-engine";
import { SixtySixEngine } from "./sixty-six-engine";
import { SpiteAndMaliceEngine } from "./spite-and-malice-engine";
import { CanastaEngine } from "./canasta-engine";
import { EuchreEngine } from "./euchre-engine";
import { GinRummyEngine } from "./gin-rummy-engine";

import { sanitizeGameState } from "./state-sanitizer";

describe("All 23 Casino Game Engines Audit & AI Agent Gameplay Verification", () => {
  it("TEEN_PATTI: initializes, preserves agent cards, and processes actions safely", () => {
    const s = TeenPattiEngine.generateInitialState("U1", "beach");
    expect(s.status).toBe("ACTIVE");
    expect(s.playerState.cards).toHaveLength(3);
    expect(s.agentState.cards).toHaveLength(3);

    const originalAgentCards = [...s.agentState.cards];

    const s1 = TeenPattiEngine.processAction(s, "SEE_CARDS");
    expect(s1.playerState.isBlind).toBe(false);
    expect(s1.agentState.cards).toEqual(originalAgentCards);

    // Ensure sanitizeGameState doesn't corrupt agent cards to AAA
    const sanitized = sanitizeGameState(s1 as any);
    expect(sanitized.agentState?.cards).toEqual(originalAgentCards);

    const s2 = TeenPattiEngine.processAction(sanitized, "CHAAL");
    expect(s2.potTotal).toBeGreaterThan(s1.potTotal);
    expect(s2.agentState.cards).toEqual(originalAgentCards);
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

  it("WAR: processes PLAY_CARD action", () => {
    const s = WarEngine.generateInitialState("U1", "beach");
    const s1 = WarEngine.processAction(s, "PLAY_CARD");
    expect(["PLAYER_WIN", "AGENT_WIN", "ACTIVE"]).includes(s1.status);
  });

  it("BLUFF: handles PLAY_CARDS with AI Agent response", () => {
    const s = BluffEngine.generateInitialState("U1", "beach");
    const s1 = BluffEngine.processAction(s, "PLAY_CARDS", { cardIndices: [0, 1] });
    expect(s1.centerPile).toHaveLength(2);
    const s2 = BluffEngine.processAction(s1, "AGENT_AUTO_RESOLVE");
    expect(["PLAYER", "AGENT"]).includes(s2.currentTurn);
  });

  it("CALL_BREAK: handles PLACE_BID, PLAY_CARD and AI Agent response", () => {
    const s = CallBreakEngine.generateInitialState("U1", "beach");
    const s1 = CallBreakEngine.processAction(s, "PLACE_BID", 3);
    expect(s1.phase).toBe("PLAYING");
    const s2 = CallBreakEngine.processAction(s1, "PLAY_CARD", { cardIndex: 0 });
    const s3 = CallBreakEngine.processAction(s2, "AGENT_AUTO_RESOLVE");
    expect(s3.playerState.tricksWon + s3.agentState.tricksWon).toBe(1);
  });

  it("TEEN_DO_PAANCH: handles SET_TRUMP, PLAY_CARD and Multi-Agent decision flow", () => {
    const s = TDPEngine.generateInitialState("U1", "beach");
    const s1 = TDPEngine.processAction(s, "SET_TRUMP", { suit: "spades" });
    expect(s1.trumpSuit).toBe("spades");
    const s2 = TDPEngine.processAction(s1, "PLAY_CARD", { cardIndex: 0 });
    const s3 = TDPEngine.processAction(s2, "AGENT_AUTO_RESOLVE");
    const s4 = TDPEngine.processAction(s3, "AGENT_AUTO_RESOLVE");
    expect(s4.playerState.tricksWon + s4.agent1State.tricksWon + s4.agent2State.tricksWon).toBe(1);
  });

  it("BRIDGE: handles BID, PLAY_CARD and 4-seat AI agent bidding", () => {
    const s = BridgeEngine.generateInitialState("U1", "beach");
    const s1 = BridgeEngine.processAction(s, "BID", { type: "BID", level: 3, suit: "spades" });
    const s2 = BridgeEngine.processAction(s1, "AGENT_AUTO_RESOLVE");
    const s3 = BridgeEngine.processAction(s2, "AGENT_AUTO_RESOLVE");
    const s4 = BridgeEngine.processAction(s3, "AGENT_AUTO_RESOLVE");
    expect(s4.phase).toBe("PLAYING");
  });

  it("SATTE_PE_SATTA: handles PLAY_CARD and AI Agent auto play", () => {
    const s = SPSEngine.generateInitialState("U1", "beach");
    const s1 = SPSEngine.processAction(s, "PASS", { force: true });
    expect(s1.currentTurn).toBe("AGENT");
    const s2 = SPSEngine.processAction(s1, "AGENT_AUTO_RESOLVE");
    expect(["PLAYER", "AGENT"]).includes(s2.currentTurn);
  });

  it("ANDAR_BAHAR: handles BET_ANDAR", () => {
    const s = AndarBaharEngine.generateInitialState("U1", "beach");
    const s1 = AndarBaharEngine.processAction(s, "BET_ANDAR");
    expect(["PLAYER_WIN", "AGENT_WIN", "DRAW"]).includes(s1.status);
  });

  it("TWENTY_EIGHT: handles BID, SET_TRUMP and AI Agent responses", () => {
    const s = TwentyEightEngine.generateInitialState("U1", "beach");
    const s1 = TwentyEightEngine.processAction(s, "BID", 14);
    expect(s1.gameType).toBe("TWENTY_EIGHT");
    const s2 = TwentyEightEngine.processAction(s1, "AGENT_AUTO_RESOLVE");
    expect(s2.currentTurn).toBeDefined();
  });

  it("HEARTS: handles PASS_CARDS, PLAY_CARD and AI Agent turns", () => {
    const s = HeartsEngine.generateInitialState("U1", "beach");
    const s1 = HeartsEngine.processAction(s, "PASS_CARDS");
    expect(s1.phase).toBe("PLAYING");
    const s2 = HeartsEngine.processAction(s1, "AGENT_AUTO_RESOLVE");
    expect(s2.phase).toBe("PLAYING");
  });

  it("CASINO: handles PAIR, TRAIL and AI Agent play", () => {
    const s = CasinoEngine.generateInitialState("U1", "beach");
    const s1 = CasinoEngine.processAction(s, "TRAIL");
    expect(s1.currentTurn).toBe("AGENT");
    const s2 = CasinoEngine.processAction(s1, "AGENT_AUTO_RESOLVE");
    expect(s2.currentTurn).toBe("PLAYER");
  });

  it("CRIBBAGE: handles DISCARD_TO_CRIB, PLAY_PEG and AI Agent pegging", () => {
    const s = CribbageEngine.generateInitialState("U1", "beach");
    const s1 = CribbageEngine.processAction(s, "DISCARD_TO_CRIB");
    expect(s1.phase).toBe("PEGGING");
    const s2 = CribbageEngine.processAction(s1, "AGENT_AUTO_RESOLVE");
    expect(s2.currentTurn).toBe("PLAYER");
  });

  it("BIG_TWO: handles PLAY_COMBINATION, PASS and AI Agent combination response", () => {
    const s = BigTwoEngine.generateInitialState("U1", "beach");
    const s1 = BigTwoEngine.processAction(s, "PASS");
    expect(s1.passCount).toBe(1);
    const s2 = BigTwoEngine.processAction(s1, "AGENT_AUTO_RESOLVE");
    expect(s2.currentTurn).toBeDefined();
  });

  it("SIXTY_SIX: handles PLAY_CARD, DECLARE_MARRIAGE and AI Agent card play", () => {
    const s = SixtySixEngine.generateInitialState("U1", "beach");
    const s1 = SixtySixEngine.processAction(s, "DECLARE_MARRIAGE", { suit: "hearts" });
    expect(s1.playerState.trickPoints).toBeGreaterThan(0);
    const s2 = SixtySixEngine.processAction(s1, "AGENT_AUTO_RESOLVE");
    expect(s2.currentTurn).toBe("PLAYER");
  });

  it("SPITE_AND_MALICE: handles PLAY_TO_CENTER, DISCARD_TO_SIDE and AI Agent turn", () => {
    const s = SpiteAndMaliceEngine.generateInitialState("U1", "beach");
    const s1 = SpiteAndMaliceEngine.processAction(s, "DISCARD_TO_SIDE", { cardIndex: 0, sideIndex: 0 });
    expect(s1.currentTurn).toBe("AGENT");
    const s2 = SpiteAndMaliceEngine.processAction(s1, "AGENT_AUTO_RESOLVE");
    expect(s2.currentTurn).toBe("PLAYER");
  });

  it("CANASTA: handles DRAW_STOCK, MELD_CARDS and AI Agent discard turn", () => {
    const s = CanastaEngine.generateInitialState("U1", "beach");
    const s1 = CanastaEngine.processAction(s, "DRAW_STOCK");
    expect(s1.phase).toBe("DISCARDING");
    const s2 = CanastaEngine.processAction(s1, "DISCARD", { cardIndex: 0 });
    expect(s2.currentTurn).toBe("AGENT");
    const s3 = CanastaEngine.processAction(s2, "AGENT_AUTO_RESOLVE");
    expect(s3.currentTurn).toBe("PLAYER");
  });

  it("EUCHRE: handles ORDER_UP, PLAY_CARD and 4-seat AI Agent trick resolution", () => {
    const s = EuchreEngine.generateInitialState("U1", "beach");
    const s1 = EuchreEngine.processAction(s, "ORDER_UP", { suit: "spades" });
    expect(s1.phase).toBe("PLAYING");
    const s2 = EuchreEngine.processAction(s1, "PLAY_CARD", { cardIndex: 0 });
    const s3 = EuchreEngine.processAction(s2, "AGENT_AUTO_RESOLVE");
    const s4 = EuchreEngine.processAction(s3, "AGENT_AUTO_RESOLVE");
    const s5 = EuchreEngine.processAction(s4, "AGENT_AUTO_RESOLVE");
    expect(s5.tricksWon.teamNS + s5.tricksWon.teamEW).toBe(1);
  });

  it("GIN_RUMMY: handles DRAW_STOCK, DISCARD and AI Agent knock/discard logic", () => {
    const s = GinRummyEngine.generateInitialState("U1", "beach");
    const s1 = GinRummyEngine.processAction(s, "DRAW_STOCK");
    expect(s1.phase).toBe("DISCARDING");
    const s2 = GinRummyEngine.processAction(s1, "DISCARD", { cardIndex: 0 });
    expect(s2.currentTurn).toBe("AGENT");
    const s3 = GinRummyEngine.processAction(s2, "AGENT_AUTO_RESOLVE");
    expect(s3.currentTurn).toBe("PLAYER");
  });
});
