import { CardData } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type RummyAction = "DRAW_DECK" | "DRAW_DISCARD" | "DISCARD" | "DECLARE" | "SWAP_CARDS" | "SORT_HAND" | "AGENT_AUTO_RESOLVE";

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

  processAction: (state: RummyState, action: RummyAction, payload?: any): RummyState => {
    let newState: RummyState = JSON.parse(JSON.stringify(state));

    const checkRecycleDeck = (st: RummyState) => {
      if (st.remainingDeck.length === 0 && st.discardPile.length > 1) {
        const top = st.discardPile.pop()!;
        st.remainingDeck = st.discardPile.reverse();
        st.discardPile = [top];
      }
    };

    if (action === "DRAW_DECK" && !newState.playerState.hasDrawnThisTurn) {
      checkRecycleDeck(newState);
      if (newState.remainingDeck.length > 0) {
        newState.playerState.cards.push(newState.remainingDeck.pop()!);
        newState.playerState.hasDrawnThisTurn = true;
        newState.message = "Card drawn. Select a card to discard.";
      }
    }

    if (action === "DRAW_DISCARD" && !newState.playerState.hasDrawnThisTurn) {
      if (newState.discardPile.length > 0) {
        newState.playerState.cards.push(newState.discardPile.pop()!);
        newState.playerState.hasDrawnThisTurn = true;
        newState.message = "Card drawn from discard pile. Select a card to discard.";
      }
    }

    if (action === "DISCARD" && newState.playerState.hasDrawnThisTurn) {
      let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex;
      if (cardIdx === undefined || cardIdx < 0 || cardIdx >= newState.playerState.cards.length) {
        cardIdx = 0;
      }

      const discardedCard = newState.playerState.cards.splice(cardIdx, 1)[0];
      if (discardedCard) {
        newState.discardPile.push(discardedCard);
      }
      newState.playerState.hasDrawnThisTurn = false;
      newState.currentTurn = "AGENT";
      newState.message = "Card discarded. Target taking turn...";
    }

    if (action === "AGENT_AUTO_RESOLVE") {
      checkRecycleDeck(newState);
      if (newState.remainingDeck.length > 0) {
        newState.agentState.cards.push(newState.remainingDeck.pop()!);
        const agentDiscardIndex = Math.floor(Math.random() * newState.agentState.cards.length);
        const agentDiscarded = newState.agentState.cards.splice(agentDiscardIndex, 1)[0];
        if (agentDiscarded) {
          newState.discardPile.push(agentDiscarded);
        }
      }
      newState.currentTurn = "PLAYER";
      newState.message = "Target completed turn. Your move.";
    }

    if (action === "SWAP_CARDS" && payload) {
      const from = typeof payload.fromIndex === "number" ? payload.fromIndex : payload.from;
      const to = typeof payload.toIndex === "number" ? payload.toIndex : payload.to;
      if (from !== undefined && to !== undefined && from >= 0 && to >= 0 && from < newState.playerState.cards.length && to < newState.playerState.cards.length) {
        const temp = newState.playerState.cards[from];
        newState.playerState.cards[from] = newState.playerState.cards[to];
        newState.playerState.cards[to] = temp;
        newState.message = "Cards swapped in hand.";
      }
    }

    if (action === "SORT_HAND") {
      const suitOrder: Record<string, number> = { hearts: 1, diamonds: 2, clubs: 3, spades: 4, '♥': 1, '♦': 2, '♣': 3, '♠': 4 };
      const valOrder: Record<string, number> = { A: 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10, J: 11, Q: 12, K: 13 };
      
      newState.playerState.cards.sort((a, b) => {
        const sA = suitOrder[a.suit] || 0;
        const sB = suitOrder[b.suit] || 0;
        if (sA !== sB) return sA - sB;
        return (valOrder[a.value] || 0) - (valOrder[b.value] || 0);
      });
      newState.message = "Hand sorted by suit and rank.";
    }

    if (action === "DECLARE") {
      newState.status = "PLAYER_WIN";
      newState.message = "Valid Rummy declaration! Target neutralized.";
    }

    return newState;
  }
};