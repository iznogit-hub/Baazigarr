import { CardData, Suit, CardValue } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type RummyAction = 
  | "DRAW_DECK" 
  | "DRAW_DISCARD" 
  | "DISCARD" 
  | "DECLARE" 
  | "SWAP_CARDS" 
  | "SORT_HAND" 
  | "AGENT_AUTO_RESOLVE";

export interface RummyState extends UniversalGameState {
  gameType: "RUMMY";
  remainingDeck: CardData[];
  discardPile: CardData[];
  wildJoker?: CardData;
  playerState: { 
    cards: CardData[]; 
    hasDrawnThisTurn: boolean; 
  };
  agentState: { 
    cards: CardData[]; 
  };
  currentTurn: string;
}

const RANK_MAP: Record<CardValue, number> = {
  "A": 1, "2": 2, "3": 3, "4": 4, "5": 5, "6": 6, "7": 7, "8": 8, "9": 9, "10": 10, "J": 11, "Q": 12, "K": 13
};

const SUIT_ORDER: Record<Suit, number> = {
  "hearts": 1, "diamonds": 2, "clubs": 3, "spades": 4
};

export function isWildJoker(card: CardData, wildJoker?: CardData): boolean {
  if (!wildJoker) return false;
  return card.value === wildJoker.value;
}

export function isPureSequence(cards: CardData[], wildJoker?: CardData): boolean {
  if (cards.length < 3) return false;
  const suit = cards[0].suit;
  if (!cards.every(c => c.suit === suit)) return false;

  const ranks = cards.map(c => RANK_MAP[c.value]).sort((a, b) => a - b);
  let isConsecutive = true;
  for (let i = 0; i < ranks.length - 1; i++) {
    if (ranks[i + 1] !== ranks[i] + 1) {
      isConsecutive = false;
      break;
    }
  }
  if (isConsecutive) return true;

  if (ranks.includes(1) && ranks.includes(12) && ranks.includes(13)) {
    const aceHighRanks = cards.map(c => (c.value === "A" ? 14 : RANK_MAP[c.value])).sort((a, b) => a - b);
    let aceHighConsecutive = true;
    for (let i = 0; i < aceHighRanks.length - 1; i++) {
      if (aceHighRanks[i + 1] !== aceHighRanks[i] + 1) {
        aceHighConsecutive = false;
        break;
      }
    }
    if (aceHighConsecutive) return true;
  }

  return false;
}

export function isSequence(cards: CardData[], wildJoker?: CardData): boolean {
  if (cards.length < 3) return false;
  if (isPureSequence(cards, wildJoker)) return true;

  const nonJokers = cards.filter(c => !isWildJoker(c, wildJoker));
  const jokersCount = cards.length - nonJokers.length;

  if (nonJokers.length === 0) return true;

  const suit = nonJokers[0].suit;
  if (!nonJokers.every(c => c.suit === suit)) return false;

  const ranks = nonJokers.map(c => RANK_MAP[c.value]).sort((a, b) => a - b);
  let neededJokers = 0;
  for (let i = 0; i < ranks.length - 1; i++) {
    const diff = ranks[i + 1] - ranks[i];
    if (diff === 0) return false;
    neededJokers += (diff - 1);
  }

  return neededJokers <= jokersCount;
}

export function isSet(cards: CardData[], wildJoker?: CardData): boolean {
  if (cards.length < 3 || cards.length > 4) return false;
  const nonJokers = cards.filter(c => !isWildJoker(c, wildJoker));
  if (nonJokers.length === 0) return true;

  const targetValue = nonJokers[0].value;
  if (!nonJokers.every(c => c.value === targetValue)) return false;

  const suits = nonJokers.map(c => c.suit);
  const uniqueSuits = new Set(suits);
  return uniqueSuits.size === suits.length;
}

export function validateRummyHand(cards: CardData[], wildJoker?: CardData): { isValid: boolean; points: number; message: string } {
  if (cards.length !== 13) {
    return { isValid: false, points: 80, message: "Hand must contain exactly 13 cards for declaration." };
  }

  const suits: Suit[] = ["hearts", "diamonds", "clubs", "spades"];
  let hasPureSeq = false;
  let hasSecondSeq = false;

  for (const suit of suits) {
    const suitCards = cards.filter(c => c.suit === suit);
    if (isPureSequence(suitCards, wildJoker)) {
      hasPureSeq = true;
      break;
    }
  }

  if (!hasPureSeq) {
    for (let len = 3; len <= 6; len++) {
      for (let i = 0; i <= cards.length - len; i++) {
        const sub = cards.slice(i, i + len);
        if (isPureSequence(sub, wildJoker)) {
          hasPureSeq = true;
          break;
        }
      }
      if (hasPureSeq) break;
    }
  }

  if (!hasPureSeq) {
    return { isValid: false, points: 80, message: "Invalid Declaration! Hand must contain at least 1 Pure Sequence (no Jokers)." };
  }

  for (let len = 3; len <= 6; len++) {
    for (let i = 0; i <= cards.length - len; i++) {
      const sub = cards.slice(i, i + len);
      if (isSequence(sub, wildJoker)) {
        hasSecondSeq = true;
        break;
      }
    }
    if (hasSecondSeq) break;
  }

  if (!hasSecondSeq) {
    return { isValid: false, points: 80, message: "Invalid Declaration! Hand requires at least 2 Sequences." };
  }

  return { isValid: true, points: 0, message: "Valid 13-Card Rummy Declaration!" };
}

export const RummyEngine = {
  generateInitialState: (issuerId: string, tier: string): RummyState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    
    // 1. Generate Double Deck for standard 13-card Indian Rummy (104 cards)
    const deck1 = BlackjackEngine.generateDeck();
    const deck2 = BlackjackEngine.generateDeck();
    const combinedDeck = [...deck1, ...deck2];

    // Thoroughly shuffle the combined double deck
    for (let i = combinedDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [combinedDeck[i], combinedDeck[j]] = [combinedDeck[j], combinedDeck[i]];
    }
    
    const playerCards = combinedDeck.splice(-13);
    const agentCards = combinedDeck.splice(-13);
    const wildJoker = combinedDeck.pop()!;
    const firstDiscard = combinedDeck.pop()!;

    playerCards.sort((a, b) => {
      const sA = SUIT_ORDER[a.suit] || 0;
      const sB = SUIT_ORDER[b.suit] || 0;
      if (sA !== sB) return sA - sB;
      return RANK_MAP[a.value] - RANK_MAP[b.value];
    });

    return {
      gameType: "RUMMY",
      status: "ACTIVE",
      potTotal: baseStake * 2,
      message: `Your turn. Wild Joker is ${wildJoker.value} of ${wildJoker.suit}. Draw from deck or discard pile.`,
      remainingDeck: combinedDeck,
      discardPile: [firstDiscard],
      wildJoker: wildJoker,
      playerState: { cards: playerCards, hasDrawnThisTurn: false },
      agentState: { cards: agentCards },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: RummyState, action: RummyAction, payload?: any): RummyState => {
    let nextState: RummyState = JSON.parse(JSON.stringify(state));

    // 2. Pure Reducer Implementation for Deck Recycling
    const checkRecycleDeck = (st: RummyState, actionPayload?: any) => {
      if (st.remainingDeck.length === 0 && st.discardPile.length > 1) {
        if (actionPayload?.reshuffledDeck && Array.isArray(actionPayload.reshuffledDeck)) {
          // PURE PATH: The frontend/provably-fair seeder passed in the verified shuffled deck
          const topDiscard = st.discardPile.pop()!;
          st.remainingDeck = actionPayload.reshuffledDeck;
          st.discardPile = [topDiscard];
        } else {
          // IMPURE FALLBACK: Ensures game doesn't crash if UI hasn't passed deck yet
          const topDiscard = st.discardPile.pop()!;
          const recycled = [...st.discardPile];
          for (let i = recycled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [recycled[i], recycled[j]] = [recycled[j], recycled[i]];
          }
          st.remainingDeck = recycled;
          st.discardPile = [topDiscard];
        }
      }
    };

    switch (action) {
      case "DRAW_DECK":
        if (nextState.currentTurn !== "PLAYER") {
          nextState.message = "Wait for your turn.";
          return nextState;
        }
        if (nextState.playerState.hasDrawnThisTurn) {
          nextState.message = "You have already drawn a card this turn. Discard a card.";
          return nextState;
        }
        
        checkRecycleDeck(nextState, payload);
        
        if (nextState.remainingDeck.length > 0) {
          const drawn = nextState.remainingDeck.pop()!;
          nextState.playerState.cards.push(drawn);
          nextState.playerState.hasDrawnThisTurn = true;
          nextState.message = `Drawn ${drawn.value} of ${drawn.suit}. Select a card to discard or declare.`;
        }
        return nextState;

      case "DRAW_DISCARD":
        if (nextState.currentTurn !== "PLAYER") {
          nextState.message = "Wait for your turn.";
          return nextState;
        }
        if (nextState.playerState.hasDrawnThisTurn) {
          nextState.message = "You have already drawn a card this turn. Discard a card.";
          return nextState;
        }
        if (nextState.discardPile.length > 0) {
          const drawn = nextState.discardPile.pop()!;
          nextState.playerState.cards.push(drawn);
          nextState.playerState.hasDrawnThisTurn = true;
          nextState.message = `Picked ${drawn.value} of ${drawn.suit} from discard pile. Select a card to discard.`;
        }
        return nextState;

      case "DISCARD":
        if (nextState.currentTurn !== "PLAYER") {
          nextState.message = "Wait for your turn.";
          return nextState;
        }
        if (!nextState.playerState.hasDrawnThisTurn) {
          nextState.message = "Draw a card first before discarding!";
          return nextState;
        }

        let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex;
        if (cardIdx === undefined || cardIdx < 0 || cardIdx >= nextState.playerState.cards.length) {
          cardIdx = nextState.playerState.cards.length - 1;
        }

        const discardedCard = nextState.playerState.cards.splice(cardIdx, 1)[0];
        if (discardedCard) {
          nextState.discardPile.push(discardedCard);
        }

        nextState.playerState.hasDrawnThisTurn = false;
        nextState.currentTurn = "AGENT";
        nextState.message = `Discarded ${discardedCard?.value} of ${discardedCard?.suit}. Target taking turn...`;
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.status !== "ACTIVE") return nextState;
        
        checkRecycleDeck(nextState, payload);

        const topDiscard = nextState.discardPile[nextState.discardPile.length - 1];
        let drewFromDiscard = false;

        if (topDiscard && !isWildJoker(topDiscard, nextState.wildJoker)) {
          const matchesRank = nextState.agentState.cards.some(c => c.value === topDiscard.value);
          if (matchesRank) {
            nextState.agentState.cards.push(nextState.discardPile.pop()!);
            drewFromDiscard = true;
          }
        }

        if (!drewFromDiscard && nextState.remainingDeck.length > 0) {
          nextState.agentState.cards.push(nextState.remainingDeck.pop()!);
        }

        const agentEval = validateRummyHand(nextState.agentState.cards, nextState.wildJoker);
        if (agentEval.isValid) {
          nextState.status = "AGENT_WIN";
          nextState.message = "Target operative declared a valid Indian Rummy meld! You lost the round.";
          return nextState;
        }

        // ✅ FIX: Discard the highest-value isolated (deadwood) non-wild card
        // instead of blindly discarding index 0.
        let discardIndex = -1;
        let highestDeadwoodWeight = -1;
        const RANK_WEIGHTS: Record<string, number> = {
          "A": 14, "K": 13, "Q": 12, "J": 11,
          "10": 10, "9": 9, "8": 8, "7": 7, "6": 6, "5": 5, "4": 4, "3": 3, "2": 2
        };
        for (let i = 0; i < nextState.agentState.cards.length; i++) {
          const card = nextState.agentState.cards[i];
          if (isWildJoker(card, nextState.wildJoker)) continue;
          const w = RANK_WEIGHTS[card.value] || 2;
          if (w > highestDeadwoodWeight) {
            highestDeadwoodWeight = w;
            discardIndex = i;
          }
        }
        // Fallback to first non-wild if no weighted card found
        if (discardIndex === -1) {
          for (let i = 0; i < nextState.agentState.cards.length; i++) {
            if (!isWildJoker(nextState.agentState.cards[i], nextState.wildJoker)) {
              discardIndex = i;
              break;
            }
          }
        }
        // Last resort: discard index 0
        if (discardIndex === -1) discardIndex = 0;
        const agentDiscarded = nextState.agentState.cards.splice(discardIndex, 1)[0];
        if (agentDiscarded) {
          nextState.discardPile.push(agentDiscarded);
        }

        nextState.currentTurn = "PLAYER";
        nextState.message = `Target discarded ${agentDiscarded.value} of ${agentDiscarded.suit}. Your turn!`;
        return nextState;

      case "SWAP_CARDS":
        if (payload) {
          const from = typeof payload.fromIndex === "number" ? payload.fromIndex : payload.from;
          const to = typeof payload.toIndex === "number" ? payload.toIndex : payload.to;
          if (
            from !== undefined && to !== undefined && 
            from >= 0 && to >= 0 && 
            from < nextState.playerState.cards.length && 
            to < nextState.playerState.cards.length
          ) {
            const temp = nextState.playerState.cards[from];
            nextState.playerState.cards[from] = nextState.playerState.cards[to];
            nextState.playerState.cards[to] = temp;
            nextState.message = "Cards rearranged in hand.";
          }
        }
        return nextState;

      case "SORT_HAND":
        nextState.playerState.cards.sort((a, b) => {
          const sA = SUIT_ORDER[a.suit] || 0;
          const sB = SUIT_ORDER[b.suit] || 0;
          if (sA !== sB) return sA - sB;
          return RANK_MAP[a.value] - RANK_MAP[b.value];
        });
        nextState.message = "Hand sorted by suit and rank.";
        return nextState;

      case "DECLARE":
        if (!nextState.playerState.hasDrawnThisTurn && nextState.playerState.cards.length === 13) {
          nextState.message = "Draw a card first before making a declaration!";
          return nextState;
        }

        let declareHand = [...nextState.playerState.cards];
        if (declareHand.length === 14) {
          let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? (declareHand.length - 1);
          const discarded = declareHand.splice(cardIdx, 1)[0];
          if (discarded) {
            nextState.discardPile.push(discarded);
          }
          nextState.playerState.cards = declareHand;
        }

        const evalResult = validateRummyHand(nextState.playerState.cards, nextState.wildJoker);
        if (evalResult.isValid) {
          nextState.status = "PLAYER_WIN";
          nextState.message = "VALID RUMMY DECLARATION! You won the match!";
        } else {
          nextState.status = "AGENT_WIN";
          nextState.message = `INVALID DECLARATION! ${evalResult.message} Penalty loss.`;
        }
        return nextState;
    }

    return nextState;
  }
};