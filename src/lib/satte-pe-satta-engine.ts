import { CardData, Suit, CardValue } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type SPSAction = "PLAY_CARD" | "PASS";

export interface SPSState extends UniversalGameState {
  gameType: "SATTE_PE_SATTA";
  tableCards: Record<Suit, CardValue[]>; 
  playerState: { cards: CardData[] };
  agentState: { cards: CardData[] };
  currentTurn: string;
}

export const SPSEngine = {
  generateInitialState: (issuerId: string, tier: string): SPSState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    const playerCards = deck.splice(-26);
    const agentCards = deck.splice(-26);

    return {
      gameType: "SATTE_PE_SATTA",
      status: "ACTIVE",
      potTotal: baseStake * 2,
      message: "Whoever has the 7 of Hearts starts.",
      tableCards: { hearts: [], spades: [], diamonds: [], clubs: [] },
      playerState: { cards: playerCards },
      agentState: { cards: agentCards },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: SPSState, action: SPSAction, cardIndex?: number): SPSState => {
    let newState = JSON.parse(JSON.stringify(state));

    if (action === "PLAY_CARD" && cardIndex !== undefined) {
      const cardToPlay = newState.playerState.cards[cardIndex];
      
      newState.tableCards[cardToPlay.suit].push(cardToPlay.value);
      newState.playerState.cards.splice(cardIndex, 1);
      newState.message = `You played ${cardToPlay.value} of ${cardToPlay.suit}.`;

      if (newState.playerState.cards.length === 0) {
        newState.status = "PLAYER_WIN";
        newState.message = "You emptied your hand! Match won.";
      }
    }

    if (action === "PASS") {
      newState.message = "You passed your turn. Agent is moving.";
    }

    return newState;
  }
};