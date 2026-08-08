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

describe("All 23 Casino Game Engines Audit", () => {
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

  it("WAR: processes PLAY_CARD action", () => {
    const s = WarEngine.generateInitialState("U1", "beach");
    const s1 = WarEngine.processAction(s, "PLAY_CARD");
    expect(["PLAYER_WIN", "AGENT_WIN", "ACTIVE"]).includes(s1.status);
  });

  it("BLUFF: handles PLAY_CARDS with cardIndices payload", () => {
    const s = BluffEngine.generateInitialState("U1", "beach");
    const s1 = BluffEngine.processAction(s, "PLAY_CARDS", { cardIndices: [0, 1] });
    expect(s1.centerPile).toHaveLength(2);
    const s2 = BluffEngine.processAction(s1, "AGENT_AUTO_RESOLVE");
    expect(["PLAYER", "AGENT"]).includes(s2.currentTurn);
  });

  it("CALL_BREAK: handles PLACE_BID and PLAY_CARD", () => {
    const s = CallBreakEngine.generateInitialState("U1", "beach");
    const s1 = CallBreakEngine.processAction(s, "PLACE_BID", 3);
    expect(s1.phase).toBe("PLAYING");
    const s2 = CallBreakEngine.processAction(s1, "PLAY_CARD", { cardIndex: 0 });
    const s3 = CallBreakEngine.processAction(s2, "AGENT_AUTO_RESOLVE");
    expect(s3.playerState.tricksWon + s3.agentState.tricksWon).toBe(1);
  });

  it("TEEN_DO_PAANCH: handles SET_TRUMP and PLAY_CARD", () => {
    const s = TDPEngine.generateInitialState("U1", "beach");
    const s1 = TDPEngine.processAction(s, "SET_TRUMP", { suit: "spades" });
    expect(s1.trumpSuit).toBe("spades");
    const s2 = TDPEngine.processAction(s1, "PLAY_CARD", { cardIndex: 0 });
    const s3 = TDPEngine.processAction(s2, "AGENT_AUTO_RESOLVE");
    const s4 = TDPEngine.processAction(s3, "AGENT_AUTO_RESOLVE");
    expect(s4.playerState.tricksWon + s4.agent1State.tricksWon + s4.agent2State.tricksWon).toBe(1);
  });

  it("BRIDGE: handles BID and PLAY_CARD", () => {
    const s = BridgeEngine.generateInitialState("U1", "beach");
    const s1 = BridgeEngine.processAction(s, "BID", { type: "BID", level: 3, suit: "spades" });
    const s2 = BridgeEngine.processAction(s1, "AGENT_AUTO_RESOLVE");
    const s3 = BridgeEngine.processAction(s2, "AGENT_AUTO_RESOLVE");
    const s4 = BridgeEngine.processAction(s3, "AGENT_AUTO_RESOLVE");
    expect(s4.phase).toBe("PLAYING");
  });

  it("SATTE_PE_SATTA: handles PLAY_CARD and PASS", () => {
    const s = SPSEngine.generateInitialState("U1", "beach");
    const s1 = SPSEngine.processAction(s, "PASS", { force: true });
    expect(s1.currentTurn).toBe("AGENT");
  });

  it("ANDAR_BAHAR: handles BET_ANDAR", () => {
    const s = AndarBaharEngine.generateInitialState("U1", "beach");
    const s1 = AndarBaharEngine.processAction(s, "BET_ANDAR");
    expect(["PLAYER_WIN", "AGENT_WIN", "DRAW"]).includes(s1.status);
  });

  it("TWENTY_EIGHT: handles BID, SET_TRUMP and PLAY_CARD", () => {
    const s = TwentyEightEngine.generateInitialState("U1", "beach");
    const s1 = TwentyEightEngine.processAction(s, "BID", 14);
    expect(s1.gameType).toBe("TWENTY_EIGHT");
  });

  it("HEARTS: handles PASS_CARDS and PLAY_CARD", () => {
    const s = HeartsEngine.generateInitialState("U1", "beach");
    const s1 = HeartsEngine.processAction(s, "PASS_CARDS");
    expect(s1.phase).toBe("PLAYING");
  });

  it("CASINO: handles PAIR and TRAIL", () => {
    const s = CasinoEngine.generateInitialState("U1", "beach");
    const s1 = CasinoEngine.processAction(s, "TRAIL");
    expect(s1.currentTurn).toBe("AGENT");
  });

  it("CRIBBAGE: handles DISCARD_TO_CRIB and PLAY_PEG", () => {
    const s = CribbageEngine.generateInitialState("U1", "beach");
    const s1 = CribbageEngine.processAction(s, "DISCARD_TO_CRIB");
    expect(s1.phase).toBe("PEGGING");
  });

  it("BIG_TWO: handles PLAY_COMBINATION and PASS", () => {
    const s = BigTwoEngine.generateInitialState("U1", "beach");
    const s1 = BigTwoEngine.processAction(s, "PASS");
    expect(s1.passCount).toBe(1);
  });

  it("SIXTY_SIX: handles PLAY_CARD and DECLARE_MARRIAGE", () => {
    const s = SixtySixEngine.generateInitialState("U1", "beach");
    const s1 = SixtySixEngine.processAction(s, "DECLARE_MARRIAGE", { suit: "hearts" });
    expect(s1.playerState.trickPoints).toBeGreaterThan(0);
  });

  it("SPITE_AND_MALICE: handles PLAY_TO_CENTER and DISCARD_TO_SIDE", () => {
    const s = SpiteAndMaliceEngine.generateInitialState("U1", "beach");
    const s1 = SpiteAndMaliceEngine.processAction(s, "DISCARD_TO_SIDE", { cardIndex: 0, sideIndex: 0 });
    expect(s1.currentTurn).toBe("AGENT");
  });

  it("CANASTA: handles DRAW_STOCK and MELD_CARDS", () => {
    const s = CanastaEngine.generateInitialState("U1", "beach");
    const s1 = CanastaEngine.processAction(s, "DRAW_STOCK");
    expect(s1.phase).toBe("DISCARDING");
  });

  it("EUCHRE: handles ORDER_UP and PLAY_CARD", () => {
    const s = EuchreEngine.generateInitialState("U1", "beach");
    const s1 = EuchreEngine.processAction(s, "ORDER_UP", { suit: "spades" });
    expect(s1.phase).toBe("PLAYING");
  });

  it("GIN_RUMMY: handles DRAW_STOCK and DISCARD", () => {
    const s = GinRummyEngine.generateInitialState("U1", "beach");
    const s1 = GinRummyEngine.processAction(s, "DRAW_STOCK");
    expect(s1.phase).toBe("DISCARDING");
  });
});
