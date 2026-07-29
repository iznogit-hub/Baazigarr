import { CardData, CardValue } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine"; 

export type BluffAction = "PLAY_CARDS" | "CALL_BLUFF" | "PASS";

export interface BluffState extends UniversalGameState {
  gameType: "BLUFF";
  centerPile: CardData[];
  currentClaimValue: CardValue | null;
  lastPlayedCardsCount: number;
  playerState: { cards: CardData[] };
  agentState: { cards: CardData[] };
  currentTurn: string;
}

export const BluffEngine = {
  generateInitialState: (issuerId: string, tier: string): BluffState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    const playerCards = deck.splice(-26);
    const agentCards = deck.splice(-26);

    return {
      gameType: "BLUFF",
      status: "ACTIVE",
      potTotal: baseStake * 2,
      message: "Your turn. Play cards and make a claim.",
      centerPile: [],
      currentClaimValue: null,
      lastPlayedCardsCount: 0,
      playerState: { cards: playerCards },
      agentState: { cards: agentCards },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: BluffState, action: BluffAction, payload?: { cardsIndex: number[], claim: CardValue }): BluffState => {
    let newState = JSON.parse(JSON.stringify(state));

    if (action === "PLAY_CARDS" && payload) {
      const playedCards = payload.cardsIndex.map(index => newState.playerState.cards[index]);
      newState.playerState.cards = newState.playerState.cards.filter((_: any, i: number) => !payload.cardsIndex.includes(i));
      
      newState.centerPile.push(...playedCards);
      newState.currentClaimValue = payload.claim;
      newState.lastPlayedCardsCount = playedCards.length;
      
      newState.message = `You claimed ${playedCards.length} ${payload.claim}s. Agent is thinking...`;
    }

    if (action === "CALL_BLUFF") {
      const lastCards = newState.centerPile.slice(-newState.lastPlayedCardsCount);
      const isBluff = lastCards.some((c: CardData) => c.value !== newState.currentClaimValue);

      if (isBluff) {
        newState.message = "Bluff caught! Agent takes the pile.";
        newState.agentState.cards.push(...newState.centerPile);
      } else {
        newState.message = "Agent told the truth. You take the pile.";
        newState.playerState.cards.push(...newState.centerPile);
      }
      newState.centerPile = [];
      newState.currentClaimValue = null;
    }

    if (newState.playerState.cards.length === 0) {
      newState.status = "PLAYER_WIN";
      newState.message = "Hand empty! You win the pot.";
    }

    return newState;
  }
};