import { CardData, Suit } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type TDPAction = "PLAY_CARD" | "SET_TRUMP";

export interface TDPState extends UniversalGameState {
  gameType: "TEEN_DO_PAANCH";
  trumpSuit: Suit | null;
  currentTrick: CardData[];
  playerState: { cards: CardData[]; tricksWon: number; targetQuota: number };
  agentState: { cards: CardData[]; tricksWon: number; targetQuota: number };
  currentTurn: string;
}

export const TDPEngine = {
  generateInitialState: (issuerId: string, tier: string): TDPState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    
    // Deal 10 cards each for 1v1 Teen Do Paanch simulation
    const playerCards = deck.splice(-10);
    const agentCards = deck.splice(-10);

    return {
      gameType: "TEEN_DO_PAANCH",
      status: "ACTIVE",
      potTotal: baseStake * 2,
      message: "Set the Trump suit to begin.",
      trumpSuit: null,
      currentTrick: [],
      playerState: { cards: playerCards, tricksWon: 0, targetQuota: 5 },
      agentState: { cards: agentCards, tricksWon: 0, targetQuota: 3 },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: TDPState, action: TDPAction, payload?: { suit?: Suit; cardIndex?: number }): TDPState => {
    let newState = JSON.parse(JSON.stringify(state));

    if (action === "SET_TRUMP" && payload?.suit) {
      newState.trumpSuit = payload.suit;
      newState.message = `Trump set to ${payload.suit}. Play your card.`;
    }

    if (action === "PLAY_CARD" && payload?.cardIndex !== undefined) {
      const card = newState.playerState.cards.splice(payload.cardIndex, 1)[0];
      newState.currentTrick.push(card);
      
      // Agent plays a card automatically
      if (newState.agentState.cards.length > 0) {
        const agentCard = newState.agentState.cards.splice(0, 1)[0];
        newState.currentTrick.push(agentCard);
      }

      newState.playerState.tricksWon += 1;
      newState.currentTrick = [];
      newState.message = `You played ${card.value} of ${card.suit}. Trick resolved.`;

      if (newState.playerState.cards.length === 0) {
        newState.status = newState.playerState.tricksWon >= newState.playerState.targetQuota ? "PLAYER_WIN" : "AGENT_WIN";
        newState.message = newState.status === "PLAYER_WIN" ? "Quota met! You win the match." : "Quota failed. House takes the pot.";
      }
    }

    return newState;
  }
};