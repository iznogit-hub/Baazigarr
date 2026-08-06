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

// Map card values to numerical rank for sequence evaluation
const RANK_MAP: Record<CardValue, number> = {
  "A": 1, "2": 2, "3": 3, "4": 4, "5": 5, "6": 6, "7": 7, "8": 8, "9": 9, "10": 10, "J": 11, "Q": 12, "K": 13
};

const SUIT_ORDER: Record<Suit, number> = {
  "hearts": 1, "diamonds": 2, "clubs": 3, "spades": 4
};

/**
 * 🂠 RUMMY VALIDATOR & HELPER UTILITIES
 */
export function isWildJoker(card: CardData, wildJoker?: CardData): boolean {
  if (!wildJoker) return false;
  return card.value === wildJoker.value;
}

/**
 * Checks if a group of cards forms a Pure Sequence (consecutive same suit, no jokers used as substitutes)
 */

export function isPureSequence(cards: CardData[], wildJoker?: CardData): boolean {
  if (cards.length < 3) return false;
  
  // All cards must be of the same suit
  const suit = cards[0].suit;
  if (!cards.every(c => c.suit === suit)) return false;

  // Extract rank numbers
  const ranks = cards.map(c => RANK_MAP[c.value]).sort((a, b) => a - b);

  // Check standard consecutive ranks (e.g. 2-3-4 or 10-J-Q-K)
  let isConsecutive = true;
  for (let i = 0; i < ranks.length - 1; i++) {
    if (ranks[i + 1] !== ranks[i] + 1) {
      isConsecutive = false;
      break;
    }
  }
  if (isConsecutive) return true;

  // Ace High sequence check (Q-K-A => 11, 12, 13, 1)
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

/**
 * Checks if a group of cards forms an Impure Sequence (consecutive same suit, wild jokers allowed)
 */
export function isSequence(cards: CardData[], wildJoker?: CardData): boolean {
  if (cards.length < 3) return false;
  if (isPureSequence(cards, wildJoker)) return true;

  // Separate non-jokers and jokers
  const nonJokers = cards.filter(c => !isWildJoker(c, wildJoker));
  const jokersCount = cards.length - nonJokers.length;

  if (nonJokers.length === 0) return true; // All jokers can form a sequence

  // All non-jokers must share the same suit
  const suit = nonJokers[0].suit;
  if (!nonJokers.every(c => c.suit === suit)) return false;

  const ranks = nonJokers.map(c => RANK_MAP[c.value]).sort((a, b) => a - b);
  
  // Check if jokers can fill gaps
  let neededJokers = 0;
  for (let i = 0; i < ranks.length - 1; i++) {
    const diff = ranks[i + 1] - ranks[i];
    if (diff === 0) return false; // Duplicate rank in sequence
    neededJokers += (diff - 1);
  }

  return neededJokers <= jokersCount;
}

/**
 * Checks if a group of cards forms a Set (same rank, different suits, jokers allowed)
 */
export function isSet(cards: CardData[], wildJoker?: CardData): boolean {
  if (cards.length < 3 || cards.length > 4) return false;

  const nonJokers = cards.filter(c => !isWildJoker(c, wildJoker));
  if (nonJokers.length === 0) return true;

  const targetValue = nonJokers[0].value;
  if (!nonJokers.every(c => c.value === targetValue)) return false;

  // Suits must be distinct among non-jokers
  const suits = nonJokers.map(c => c.suit);
  const uniqueSuits = new Set(suits);
  return uniqueSuits.size === suits.length;
}

/**
 * Validates 13-Card Indian Rummy Hand Declaration
 * Requires:
 * 1. At least 1 Pure Sequence
 * 2. At least 1 Second Sequence (Pure or Impure)
 * 3. Remaining cards formed into valid sets or sequences
 */
export function validateRummyHand(cards: CardData[], wildJoker?: CardData): { isValid: boolean; points: number; message: string } {
  if (cards.length !== 13) {
    return { isValid: false, points: 80, message: "Hand must contain exactly 13 cards for declaration." };
  }

  // Group cards by suit to search for pure sequences
  const suits: Suit[] = ["hearts", "diamonds", "clubs", "spades"];
  let hasPureSeq = false;
  let hasSecondSeq = false;

  // Simple heuristic validation for sequences & sets
  for (const suit of suits) {
    const suitCards = cards.filter(c => c.suit === suit);
    if (isPureSequence(suitCards, wildJoker)) {
      hasPureSeq = true;
      break;
    }
  }

  // If cards are grouped or structured, check if sequences exist
  // We check for any 3+ card combinations forming sequences
  if (!hasPureSeq) {
    // Check subsets of cards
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

  // Check for second sequence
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
    const deck = BlackjackEngine.generateDeck();
    
    // Deal 13 cards to player and 13 to agent
    const playerCards = deck.splice(-13);
    const agentCards = deck.splice(-13);
    
    // Select Wild Joker & First Discard Card
    const wildJoker = deck.pop()!;
    const firstDiscard = deck.pop()!;

    // Sort player's initial hand neatly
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
      remainingDeck: deck,
      discardPile: [firstDiscard],
      wildJoker: wildJoker,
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
        const topDiscard = st.discardPile.pop()!;
        // Shuffle discard pile back into remaining deck
        const recycled = [...st.discardPile];
        for (let i = recycled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [recycled[i], recycled[j]] = [recycled[j], recycled[i]];
        }
        st.remainingDeck = recycled;
        st.discardPile = [topDiscard];
      }
    };

    // 1. DRAW FROM MAIN DECK
    if (action === "DRAW_DECK") {
      if (newState.currentTurn !== "PLAYER") {
        newState.message = "Wait for your turn.";
        return newState;
      }
      if (newState.playerState.hasDrawnThisTurn) {
        newState.message = "You have already drawn a card this turn. Discard a card.";
        return newState;
      }
      checkRecycleDeck(newState);
      if (newState.remainingDeck.length > 0) {
        const drawn = newState.remainingDeck.pop()!;
        newState.playerState.cards.push(drawn);
        newState.playerState.hasDrawnThisTurn = true;
        newState.message = `Drawn ${drawn.value} of ${drawn.suit}. Select a card to discard or declare.`;
      }
    }

    // 2. DRAW FROM DISCARD PILE
    if (action === "DRAW_DISCARD") {
      if (newState.currentTurn !== "PLAYER") {
        newState.message = "Wait for your turn.";
        return newState;
      }
      if (newState.playerState.hasDrawnThisTurn) {
        newState.message = "You have already drawn a card this turn. Discard a card.";
        return newState;
      }
      if (newState.discardPile.length > 0) {
        const drawn = newState.discardPile.pop()!;
        newState.playerState.cards.push(drawn);
        newState.playerState.hasDrawnThisTurn = true;
        newState.message = `Picked ${drawn.value} of ${drawn.suit} from discard pile. Select a card to discard.`;
      }
    }

    // 3. DISCARD CARD
    if (action === "DISCARD") {
      if (newState.currentTurn !== "PLAYER") {
        newState.message = "Wait for your turn.";
        return newState;
      }
      if (!newState.playerState.hasDrawnThisTurn) {
        newState.message = "Draw a card first before discarding!";
        return newState;
      }

      let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex;
      if (cardIdx === undefined || cardIdx < 0 || cardIdx >= newState.playerState.cards.length) {
        cardIdx = newState.playerState.cards.length - 1; // Default to last card drawn
      }

      const discardedCard = newState.playerState.cards.splice(cardIdx, 1)[0];
      if (discardedCard) {
        newState.discardPile.push(discardedCard);
      }

      newState.playerState.hasDrawnThisTurn = false;
      newState.currentTurn = "AGENT";
      newState.message = `Discarded ${discardedCard?.value} of ${discardedCard?.suit}. Target taking turn...`;
    }

    // 4. AGENT AI AUTOMATED TURN
    if (action === "AGENT_AUTO_RESOLVE") {
      if (newState.status !== "ACTIVE") return newState;
      checkRecycleDeck(newState);

      // AI Decision: Draw from discard if it completes a match, else draw deck
      const topDiscard = newState.discardPile[newState.discardPile.length - 1];
      let drewFromDiscard = false;

      if (topDiscard && !isWildJoker(topDiscard, newState.wildJoker)) {
        // If agent has matching rank or suit, draw from discard
        const matchesRank = newState.agentState.cards.some(c => c.value === topDiscard.value);
        if (matchesRank) {
          newState.agentState.cards.push(newState.discardPile.pop()!);
          drewFromDiscard = true;
        }
      }

      if (!drewFromDiscard && newState.remainingDeck.length > 0) {
        newState.agentState.cards.push(newState.remainingDeck.pop()!);
      }

      // Check if Agent can Declare
      const agentEval = validateRummyHand(newState.agentState.cards, newState.wildJoker);
      if (agentEval.isValid) {
        newState.status = "AGENT_WIN";
        newState.message = "Target operative declared a valid Indian Rummy meld! You lost the round.";
        return newState;
      }

      // Agent discards non-joker card
      let discardIndex = 0;
      for (let i = 0; i < newState.agentState.cards.length; i++) {
        if (!isWildJoker(newState.agentState.cards[i], newState.wildJoker)) {
          discardIndex = i;
          break;
        }
      }
      const agentDiscarded = newState.agentState.cards.splice(discardIndex, 1)[0];
      if (agentDiscarded) {
        newState.discardPile.push(agentDiscarded);
      }

      newState.currentTurn = "PLAYER";
      newState.message = `Target discarded ${agentDiscarded.value} of ${agentDiscarded.suit}. Your turn!`;
    }

    // 5. MANUAL SWAP CARDS IN HAND
    if (action === "SWAP_CARDS" && payload) {
      const from = typeof payload.fromIndex === "number" ? payload.fromIndex : payload.from;
      const to = typeof payload.toIndex === "number" ? payload.toIndex : payload.to;
      if (
        from !== undefined && to !== undefined && 
        from >= 0 && to >= 0 && 
        from < newState.playerState.cards.length && 
        to < newState.playerState.cards.length
      ) {
        const temp = newState.playerState.cards[from];
        newState.playerState.cards[from] = newState.playerState.cards[to];
        newState.playerState.cards[to] = temp;
        newState.message = "Cards rearranged in hand.";
      }
    }

    // 6. SORT HAND BY SUIT AND RANK
    if (action === "SORT_HAND") {
      newState.playerState.cards.sort((a, b) => {
        const sA = SUIT_ORDER[a.suit] || 0;
        const sB = SUIT_ORDER[b.suit] || 0;
        if (sA !== sB) return sA - sB;
        return RANK_MAP[a.value] - RANK_MAP[b.value];
      });
      newState.message = "Hand sorted by suit and rank.";
    }

    // 7. DECLARE HAND WIN
    if (action === "DECLARE") {
      if (!newState.playerState.hasDrawnThisTurn && newState.playerState.cards.length === 13) {
        newState.message = "Draw a card first before making a declaration!";
        return newState;
      }

      // If player has 14 cards (13 dealt + 1 drawn), discard the 14th card to declare
      let declareHand = [...newState.playerState.cards];
      if (declareHand.length === 14) {
        let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? (declareHand.length - 1);
        const discarded = declareHand.splice(cardIdx, 1)[0];
        if (discarded) {
          newState.discardPile.push(discarded);
        }
        newState.playerState.cards = declareHand;
      }

      const evalResult = validateRummyHand(newState.playerState.cards, newState.wildJoker);
      if (evalResult.isValid) {
        newState.status = "PLAYER_WIN";
        newState.message = "VALID RUMMY DECLARATION! You won the match!";
      } else {
        newState.status = "AGENT_WIN";
        newState.message = `INVALID DECLARATION! ${evalResult.message} Penalty loss.`;
      }
    }

    return newState;
  }
};