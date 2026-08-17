import { describe, it, expect } from "vitest";
import { TeenPattiEngine } from "../lib/teen-patti-engine";
import { HiLoEngine } from "../lib/hilo-engine";
import { PokerEngine } from "../lib/poker-engine";
import { AndarBaharEngine } from "../lib/andar-bahar-engine";
import { RummyEngine } from "../lib/rummy-engine";
import { BlackjackEngine } from "../lib/blackjack-engine";
import { BaccaratEngine } from "../lib/baccarat-engine";
import { WarEngine } from "../lib/war-engine";
import { CallBreakEngine } from "../lib/call-break-engine";
import { SPSEngine } from "../lib/satte-pe-satta-engine";
import { BluffEngine } from "../lib/bluff-engine";
import { TDPEngine } from "../lib/teen-do-paanch-engine";
import { BridgeEngine } from "../lib/bridge-engine";
import { TwentyEightEngine } from "../lib/twenty-eight-engine";
import { HeartsEngine } from "../lib/hearts-engine";
import { CasinoEngine } from "../lib/casino-engine";
import { CribbageEngine } from "../lib/cribbage-engine";
import { BigTwoEngine } from "../lib/big-two-engine";
import { SixtySixEngine } from "../lib/sixty-six-engine";
import { SpiteAndMaliceEngine } from "../lib/spite-and-malice-engine";
import { CanastaEngine } from "../lib/canasta-engine";
import { EuchreEngine } from "../lib/euchre-engine";
import { GinRummyEngine } from "../lib/gin-rummy-engine";
import { RoomService, generateRoomCode } from "../lib/room-service";
import { generateTacticalHint } from "../lib/tactical-hint-engine";

const ENGINES = [
  { name: "TEEN_PATTI", engine: TeenPattiEngine, sampleAction: "CHAAL", payload: undefined },
  { name: "HI_LO", engine: HiLoEngine, sampleAction: "GUESS_HIGHER", payload: undefined },
  { name: "POKER", engine: PokerEngine, sampleAction: "CHECK", payload: undefined },
  { name: "ANDAR_BAHAR", engine: AndarBaharEngine, sampleAction: "BET_ANDAR", payload: undefined },
  { name: "RUMMY", engine: RummyEngine, sampleAction: "DRAW_DECK", payload: undefined },
  { name: "BLACKJACK", engine: BlackjackEngine, sampleAction: "HIT", payload: undefined },
  { name: "BACCARAT", engine: BaccaratEngine, sampleAction: "BET_BANKER", payload: undefined },
  { name: "WAR", engine: WarEngine, sampleAction: "PLAY_CARD", payload: undefined },
  { name: "CALL_BREAK", engine: CallBreakEngine, sampleAction: "PLACE_BID", payload: 2 },
  { name: "SATTE_PE_SATTA", engine: SPSEngine, sampleAction: "PASS", payload: undefined },
  { name: "BLUFF", engine: BluffEngine, sampleAction: "CALL_BLUFF", payload: undefined },
  { name: "TEEN_DO_PAANCH", engine: TDPEngine, sampleAction: "SET_TRUMP", payload: { suit: "spades" } },
  { name: "BRIDGE", engine: BridgeEngine, sampleAction: "BID", payload: { level: 1, suit: "spades" } },
  { name: "TWENTY_EIGHT", engine: TwentyEightEngine, sampleAction: "BID", payload: 16 },
  { name: "HEARTS", engine: HeartsEngine, sampleAction: "PASS_CARDS", payload: { cardIndices: [0, 1, 2] } },
  { name: "CASINO", engine: CasinoEngine, sampleAction: "TRAIL", payload: { cardIndex: 0 } },
  { name: "CRIBBAGE", engine: CribbageEngine, sampleAction: "DISCARD_TO_CRIB", payload: { cardIndices: [0, 1] } },
  { name: "BIG_TWO", engine: BigTwoEngine, sampleAction: "PASS", payload: undefined },
  { name: "SIXTY_SIX", engine: SixtySixEngine, sampleAction: "PLAY_CARD", payload: { cardIndex: 0 } },
  { name: "SPITE_AND_MALICE", engine: SpiteAndMaliceEngine, sampleAction: "DISCARD_TO_SIDE", payload: { cardIndex: 0, sideIndex: 0 } },
  { name: "CANASTA", engine: CanastaEngine, sampleAction: "DRAW_STOCK", payload: undefined },
  { name: "EUCHRE", engine: EuchreEngine, sampleAction: "PASS_BID", payload: undefined },
  { name: "GIN_RUMMY", engine: GinRummyEngine, sampleAction: "DRAW_STOCK", payload: undefined }
];

describe("Baazi Complete 23-Game Ecosystem Verification", () => {
  it("should initialize and process actions cleanly across all 23 games without throwing", () => {
    for (const { name, engine, sampleAction, payload } of ENGINES) {
      const state = engine.generateInitialState("user_test_uid", "beach");
      expect(state, `Failed init for ${name}`).toBeDefined();
      expect(state.status).toBeDefined();

      // Execute sample action
      if (typeof (engine as any).processAction === "function") {
        const nextState = (engine as any).processAction(state, sampleAction, payload);
        expect(nextState, `Failed action ${sampleAction} for ${name}`).toBeDefined();
      }
    }
  });

  it("should generate tactical expert hints and probability advice across all 23 games", () => {
    for (const { name, engine } of ENGINES) {
      const state: any = engine.generateInitialState("user_test_uid", "beach");
      const cards = state.playerState?.cards || state.playerState?.hand || [];
      const advice = generateTacticalHint(name, cards, state.communityCards || [], state, false);

      expect(advice).toBeDefined();
      expect(advice.gameName).toBeDefined();
      expect(advice.recommendedAction).toBeDefined();
      expect(advice.confidenceScore).toBeGreaterThanOrEqual(0);
      expect(advice.confidenceScore).toBeLessThanOrEqual(100);
      expect(advice.strategicRationale).toBeTruthy();
    }
  });

  it("should generate valid 6-digit room codes for multiplayer", () => {
    const code = generateRoomCode();
    expect(code).toHaveLength(6);
    expect(Number(code)).toBeGreaterThanOrEqual(100000);
    expect(Number(code)).toBeLessThanOrEqual(999999);
  });

  it("should handle PvP match state exchange correctly between Host and Guest", () => {
    const hostState = TeenPattiEngine.generateInitialState("host_auth_user", "penthouse");
    
    // Host makes a move
    const afterHostMove = TeenPattiEngine.processAction(hostState, "CHAAL");
    expect(afterHostMove.currentTurn).toBe("AGENT"); // Hands over turn to Guest

    // Guest makes a move
    const afterGuestMove = TeenPattiEngine.processAction(afterHostMove, "SHOW");
    expect(["PLAYER_WIN", "AGENT_WIN", "DRAW"]).toContain(afterGuestMove.status);
  });
});
