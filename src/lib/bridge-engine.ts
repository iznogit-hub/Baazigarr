import { CardData } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type BridgeAction = "BID" | "PLAY_CARD";

export interface BridgeState extends UniversalGameState {
  gameType: "BRIDGE";
  phase: "BIDDING" | "PLAYING";
  currentTrick: CardData[];
  contract: { suit: string; level: number } | null;
  playerState: { cards: CardData[]; tricksWon: number; bid: number };
  agentState: { cards: CardData[]; tricksWon: number; bid: number };
  currentTurn: string;
}

export const BridgeEngine = {
  generateInitialState: (issuerId: string, tier: string): BridgeState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    
    // Deal 13 cards each for the 1v1 Contract Bridge protocol
    const playerCards = deck.splice(-13);
    const agentCards = deck.splice(-13);

    return {
      gameType: "BRIDGE",
      status: "ACTIVE",
      phase: "BIDDING",
      potTotal: baseStake * 2,
      message: "Place your contract bid.",
      currentTrick: [],
      contract: null,
      playerState: { cards: playerCards, tricksWon: 0, bid: 3 },
      agentState: { cards: agentCards, tricksWon: 0, bid: 2 },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: BridgeState, action: BridgeAction, payload?: { level: number; suit: string; cardIndex?: number }): BridgeState => {
    let newState = JSON.parse(JSON.stringify(state));

    if (action === "BID" && newState.phase === "BIDDING" && payload) {
      newState.contract = { level: payload.level, suit: payload.suit };
      newState.phase = "PLAYING";
      newState.message = `Contract set at ${payload.level} ${payload.suit}. Play your card.`;
    }

    if (action === "PLAY_CARD" && newState.phase === "PLAYING" && payload?.cardIndex !== undefined) {
      const playedCard = newState.playerState.cards.splice(payload.cardIndex, 1)[0];
      newState.currentTrick.push(playedCard);

      // Agent plays a card from its hand
      const agentCard = newState.agentState.cards.splice(0, 1)[0];
      newState.currentTrick.push(agentCard);

      newState.playerState.tricksWon += 1; 
      newState.currentTrick = [];
      newState.message = `Trick resolved. Your tricks won: ${newState.playerState.tricksWon}`;

      if (newState.playerState.cards.length === 0) {
        newState.status = newState.playerState.tricksWon >= (newState.contract?.level || 1) ? "PLAYER_WIN" : "AGENT_WIN";
        newState.message = newState.status === "PLAYER_WIN" ? "Contract fulfilled! You win." : "Contract failed. House wins.";
      }
    }

    return newState;
  }
};