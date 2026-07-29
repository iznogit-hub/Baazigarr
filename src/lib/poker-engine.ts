import { CardData, Suit, CardValue } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type PokerAction = "CHECK" | "CALL" | "RAISE" | "FOLD";

export interface PokerState extends UniversalGameState {
  gameType: "POKER";
  phase: "PRE_FLOP" | "FLOP" | "TURN" | "RIVER" | "SHOWDOWN";
  communityCards: CardData[];
  remainingDeck: CardData[];
  playerState: { cards: CardData[]; currentStake: number; hasFolded: boolean };
  agentState: { cards: CardData[]; currentStake: number; hasFolded: boolean };
  currentTurn: string;
}

export const PokerEngine = {
  generateInitialState: (issuerId: string, tier: string): PokerState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    const playerCards = [deck.pop()!, deck.pop()!];
    const agentCards = [deck.pop()!, deck.pop()!];

    return {
      gameType: "POKER",
      status: "ACTIVE",
      phase: "PRE_FLOP",
      potTotal: baseStake * 2,
      message: "Pre-flop betting. Call or Raise.",
      communityCards: [],
      remainingDeck: deck,
      playerState: { cards: playerCards, currentStake: baseStake, hasFolded: false },
      agentState: { cards: agentCards, currentStake: baseStake, hasFolded: false },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: PokerState, action: PokerAction): PokerState => {
    let newState = JSON.parse(JSON.stringify(state));

    if (action === "FOLD") {
      newState.status = "AGENT_WIN";
      newState.message = "You folded. Agent takes the pot.";
      return newState;
    }

    // Advance Phase Loop
    if (newState.phase === "PRE_FLOP") {
      newState.phase = "FLOP";
      newState.communityCards = [newState.remainingDeck.pop()!, newState.remainingDeck.pop()!, newState.remainingDeck.pop()!];
      newState.message = "Flop dealt. Community cards active.";
    } else if (newState.phase === "FLOP") {
      newState.phase = "TURN";
      newState.communityCards.push(newState.remainingDeck.pop()!);
      newState.message = "Turn card dealt.";
    } else if (newState.phase === "TURN") {
      newState.phase = "RIVER";
      newState.communityCards.push(newState.remainingDeck.pop()!);
      newState.message = "River card dealt. Final betting round.";
    } else if (newState.phase === "RIVER") {
      newState.phase = "SHOWDOWN";
      newState.status = "PLAYER_WIN"; // Simplified showdown evaluation for MVP
      newState.message = "Showdown! Best 5-card hand wins.";
    }

    return newState;
  }
};