import { NextResponse } from "next/server";
import { sanitizeGameState } from "@/lib/state-sanitizer";
import { atomicDebitBalance, atomicCreditBalance } from "@/lib/atomic-transactions";
import { generateServerSeed, provablyFairShuffle } from "@/lib/provably-fair";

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

const getEngine = (gameType: string) => {
  switch (gameType) {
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

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { gameType, action, payload, currentState, userId, stakeAmount, clientSeed } = body;

    if (!gameType || !action) {
      return NextResponse.json(
        { error: "Missing required parameters: gameType and action" },
        { status: 400 }
      );
    }

    const engine = getEngine(gameType);
    let nextState: any;

    // INITIALIZATION ACTION
    if (action === "START_MATCH" || action === "INIT") {
      const baseStake = stakeAmount || 50;
      
      // Perform atomic chip deduction if start stake is required
      if (userId && baseStake > 0) {
        const debitResult = await atomicDebitBalance(userId, baseStake);
        if (!debitResult.success) {
          return NextResponse.json(
            { error: debitResult.error || "Insufficient balance for match stake" },
            { status: 400 }
          );
        }
      }

      const rawInitialState = typeof (engine as any).generateInitialState === "function"
        ? (engine as any).generateInitialState(userId || "GHOST_OPERATIVE", "beach")
        : { status: "ACTIVE", potTotal: baseStake, playerState: { cards: [] }, agentState: { cards: [] } };
      
      // Inject Provably Fair Seed metadata
      const { serverSeed, serverSeedHash } = generateServerSeed();
      nextState = {
        ...rawInitialState,
        serverSeedHash,
        provablyFair: {
          serverSeedHash,
          clientSeed: clientSeed || "baazi_client",
          nonce: 0,
        },
      };

      // Apply Provably Fair Shuffle to remaining deck if present
      if (nextState.remainingDeck && Array.isArray(nextState.remainingDeck)) {
        nextState.remainingDeck = provablyFairShuffle(
          nextState.remainingDeck,
          serverSeed,
          clientSeed || "baazi_client",
          0
        );
      }
    } 
    // MID-GAME ACTIONS (including AGENT_AUTO_RESOLVE)
    else {
      if (!currentState) {
        return NextResponse.json(
          { error: "Current game state required for mid-game actions" },
          { status: 400 }
        );
      }

      // Handle stake/bet actions atomically if chips are added mid-game
      if (userId && payload?.betAmount && payload.betAmount > 0) {
        const debitResult = await atomicDebitBalance(userId, payload.betAmount);
        if (!debitResult.success) {
          return NextResponse.json(
            { error: debitResult.error || "Insufficient balance for bet" },
            { status: 400 }
          );
        }
      }

      // Process the action through the engine (handles all 23 protocols + AGENT_AUTO_RESOLVE)
      nextState = (engine as any).processAction(currentState, action, payload);

      // Handle win/payout credit atomically on terminal status
      if (userId && nextState.status === "PLAYER_WIN" && nextState.potTotal > 0) {
        await atomicCreditBalance(userId, nextState.potTotal);
      }
    }

    // Sanitize state to enforce Fog of War security before sending to client.
    // NOTE: remainingDeck is intentionally NOT masked (see state-sanitizer.ts).
    const safeState = sanitizeGameState(nextState);

    return NextResponse.json({
      success: true,
      state: safeState,
    });
  } catch (error: any) {
    console.error("Game Action API Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process game action" },
      { status: 500 }
    );
  }
}
