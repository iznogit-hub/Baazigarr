import { CardData } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type RummyAction = "DRAW_DECK" | "DRAW_DISCARD" | "DISCARD" | "DECLARE";

export interface RummyState extends UniversalGameState {
  gameType: "RUMMY";
  remainingDeck: CardData[];
  discardPile: CardData[];
  playerState: { cards: CardData[]; hasDrawnThisTurn: boolean; };
  agentState: { cards: CardData[]; };
  currentTurn: string;
}

export const RummyEngine = {
  generateInitialState: (issuerId: string, tier: string): RummyState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    
    const playerCards = deck.splice(-13);
    const agentCards = deck.splice(-13);
    const firstDiscard = deck.pop()!;

    return {
      gameType: "RUMMY",
      status: "ACTIVE",
      potTotal: baseStake * 2,
      message: "Your turn. Draw from deck or discard pile.",
      remainingDeck: deck,
      discardPile: [firstDiscard],
      playerState: { cards: playerCards, hasDrawnThisTurn: false },
      agentState: { cards: agentCards },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: RummyState, action: RummyAction, targetCardIndex?: number): RummyState => {
    let newState = JSON.parse(JSON.stringify(state));

    if (action === "DRAW_DECK" && !newState.playerState.hasDrawnThisTurn) {
      newState.playerState.cards.push(newState.remainingDeck.pop()!);
      newState.playerState.hasDrawnThisTurn = true;
      newState.message = "Card drawn. Select a card to discard.";
    }

    if (action === "DRAW_DISCARD" && !newState.playerState.hasDrawnThisTurn) {
      newState.playerState.cards.push(newState.discardPile.pop()!);
      newState.playerState.hasDrawnThisTurn = true;
      newState.message = "Card drawn from pile. Select a card to discard.";
    }

    if (action === "DISCARD" && newState.playerState.hasDrawnThisTurn && targetCardIndex !== undefined) {
      const discardedCard = newState.playerState.cards.splice(targetCardIndex, 1)[0];
      newState.discardPile.push(discardedCard);
      newState.playerState.hasDrawnThisTurn = false;
      
      newState.agentState.cards.push(newState.remainingDeck.pop()!);
      const agentDiscardIndex = Math.floor(Math.random() * newState.agentState.cards.length);
      newState.discardPile.push(newState.agentState.cards.splice(agentDiscardIndex, 1)[0]);
      
      newState.message = "Target completed turn. Your move.";
    }

    if (action === "DECLARE") {
      newState.status = "PLAYER_WIN";
      newState.message = "Valid declaration! You win.";
    }

    return newState;
  }
};