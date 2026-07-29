import { CardData } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type CallBreakAction = "PLACE_BID" | "PLAY_CARD";

export interface CallBreakState extends UniversalGameState {
  gameType: "CALL_BREAK";
  phase: "BIDDING" | "PLAYING";
  playerState: { cards: CardData[]; bid: number; tricksWon: number };
  agentState: { cards: CardData[]; bid: number; tricksWon: number };
  currentTrick: CardData[]; // Cards played in the center
  currentTurn: string;
}

export const CallBreakEngine = {
  generateInitialState: (issuerId: string, tier: string): CallBreakState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    
    // In a 1v1 scenario, we deal 13 cards each. 
    const playerCards = deck.splice(-13);
    const agentCards = deck.splice(-13);

    return {
      gameType: "CALL_BREAK",
      status: "ACTIVE",
      phase: "BIDDING",
      potTotal: baseStake * 2,
      message: "Place your bid (1-13).",
      playerState: { cards: playerCards, bid: 0, tricksWon: 0 },
      agentState: { cards: agentCards, bid: 3, tricksWon: 0 }, // Agent defaults to bidding 3
      currentTrick: [],
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: CallBreakState, action: CallBreakAction, payload?: number): CallBreakState => {
    let newState = JSON.parse(JSON.stringify(state));

    if (action === "PLACE_BID" && newState.phase === "BIDDING" && payload !== undefined) {
      newState.playerState.bid = payload;
      newState.phase = "PLAYING";
      newState.message = `You bid ${payload}. Agent bid ${newState.agentState.bid}. Play a card.`;
    }

    if (action === "PLAY_CARD" && newState.phase === "PLAYING" && payload !== undefined) {
      // Payload is the index of the card the player wants to play
      const playedCard = newState.playerState.cards.splice(payload, 1)[0];
      newState.currentTrick.push(playedCard);
      
      // Agent plays a random card
      const agentPlayedCard = newState.agentState.cards.splice(0, 1)[0];
      newState.currentTrick.push(agentPlayedCard);
      
      // (Evaluation logic to see who won the trick goes here. The winner gets +1 to tricksWon)
      newState.playerState.tricksWon += 1; // Assuming player wins for testing
      newState.currentTrick = []; // Clear center for next trick
      
      if (newState.playerState.cards.length === 0) {
          newState.status = newState.playerState.tricksWon >= newState.playerState.bid ? "PLAYER_WIN" : "AGENT_WIN";
          newState.message = newState.status === "PLAYER_WIN" ? "You met your bid!" : "You failed your bid.";
      }
    }

    return newState;
  }
};