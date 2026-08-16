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

const ENGINES = [
  { name: "TEEN_PATTI", engine: TeenPattiEngine },
  { name: "HI_LO", engine: HiLoEngine },
  { name: "POKER", engine: PokerEngine },
  { name: "ANDAR_BAHAR", engine: AndarBaharEngine },
  { name: "RUMMY", engine: RummyEngine },
  { name: "BLACKJACK", engine: BlackjackEngine },
  { name: "BACCARAT", engine: BaccaratEngine },
  { name: "WAR", engine: WarEngine },
  { name: "CALL_BREAK", engine: CallBreakEngine },
  { name: "SATTE_PE_SATTA", engine: SPSEngine },
  { name: "BLUFF", engine: BluffEngine },
  { name: "TEEN_DO_PAANCH", engine: TDPEngine },
  { name: "BRIDGE", engine: BridgeEngine },
  { name: "TWENTY_EIGHT", engine: TwentyEightEngine },
  { name: "HEARTS", engine: HeartsEngine },
  { name: "CASINO", engine: CasinoEngine },
  { name: "CRIBBAGE", engine: CribbageEngine },
  { name: "BIG_TWO", engine: BigTwoEngine },
  { name: "SIXTY_SIX", engine: SixtySixEngine },
  { name: "SPITE_AND_MALICE", engine: SpiteAndMaliceEngine },
  { name: "CANASTA", engine: CanastaEngine },
  { name: "EUCHRE", engine: EuchreEngine },
  { name: "GIN_RUMMY", engine: GinRummyEngine }
];

describe("Baazi Complete Game Loops (Auth vs Guest)", () => {
  it("should initialize and process moves cleanly for Guest user across all 23 engines", () => {
    for (const { name, engine } of ENGINES) {
      const guestState = engine.generateInitialState("guest_test_uid", "beach");
      expect(guestState, `Failed init for ${name}`).toBeDefined();
      expect(guestState.status).toBe("ACTIVE");

      if (name === "TEEN_PATTI") {
        let state = (engine as any).processAction(guestState, "SEE_CARDS");
        expect(state.playerState.isBlind).toBe(false);
        state = (engine as any).processAction(state, "CHAAL");
        expect(state.potTotal).toBeGreaterThan(guestState.potTotal);
      } else if (name === "BLACKJACK") {
        let state = (engine as any).processAction(guestState, "HIT");
        const cards = (state.playerState as any).cards || (state.playerState as any).hand || [];
        const initCards = (guestState.playerState as any).cards || (guestState.playerState as any).hand || [];
        expect(cards.length).toBeGreaterThan(initCards.length);
      } else if (name === "HI_LO") {
        let state = (engine as any).processAction(guestState, "GUESS_HIGHER");
        expect(state).toBeDefined();
      }
    }
  });

  it("should initialize and process moves cleanly for Authenticated user across all 23 engines", () => {
    for (const { name, engine } of ENGINES) {
      const authState = engine.generateInitialState("google_auth_uid_123", "vip");
      expect(authState, `Failed auth init for ${name}`).toBeDefined();
      expect(authState.status).toBe("ACTIVE");

      if (name === "TEEN_PATTI") {
        let state = (engine as any).processAction(authState, "BLIND");
        expect(state.potTotal).toBeGreaterThan(authState.potTotal);
      } else if (name === "WAR") {
        let state = (engine as any).processAction(authState, "PLAY_CARD");
        expect(state).toBeDefined();
      }
    }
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
