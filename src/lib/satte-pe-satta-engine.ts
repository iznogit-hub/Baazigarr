import { CardData, Suit, CardValue } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type SPSAction = "PLAY_CARD" | "PASS" | "AGENT_AUTO_RESOLVE";

export interface SPSState extends UniversalGameState {
  gameType: "SATTE_PE_SATTA";
  tableCards: Record<Suit, CardValue[]>; 
  playerState: { cards: CardData[] };
  agentState: { cards: CardData[] };
  currentTurn: string;
}

const RANK_MAP: Record<CardValue, number> = {
  "A": 1, "2": 2, "3": 3, "4": 4, "5": 5, "6": 6, "7": 7, "8": 8, "9": 9, "10": 10, "J": 11, "Q": 12, "K": 13
};

const REVERSE_RANK_MAP: Record<number, CardValue> = Object.fromEntries(
  Object.entries(RANK_MAP).map(([k, v]) => [v, k as CardValue])
);

// Engine Helper: Strictly calculates what cards are legally playable on the board right now
const getPlayableCards = (tableCards: Record<Suit, CardValue[]>): { suit: Suit; value: CardValue }[] => {
  const playable: { suit: Suit; value: CardValue }[] = [];

  // Rule 1: The game MUST start with the 7 of Hearts
  if (!tableCards.hearts || tableCards.hearts.length === 0) {
    return [{ suit: "hearts", value: "7" }];
  }

  const suits: Suit[] = ["hearts", "spades", "diamonds", "clubs"];
  for (const suit of suits) {
    const played = tableCards[suit] || [];
    if (played.length === 0) {
      playable.push({ suit, value: "7" }); // Can start a new suit chain with any 7
    } else {
      const ranks = played.map(v => RANK_MAP[v]);
      const min = Math.min(...ranks);
      const max = Math.max(...ranks);

      // Can build downwards to Ace or upwards to King
      if (min > 1) playable.push({ suit, value: REVERSE_RANK_MAP[min - 1] });
      if (max < 13) playable.push({ suit, value: REVERSE_RANK_MAP[max + 1] });
    }
  }
  return playable;
};

export const SPSEngine = {
  generateInitialState: (issuerId: string, tier: string): SPSState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    const playerCards = deck.splice(-26);
    const agentCards = deck.splice(-26);

    // Auto-detect who holds the 7 of Hearts to enforce the opening rule
    const playerHas7Hearts = playerCards.some(c => c.suit === "hearts" && c.value === "7");
    const startingTurn = playerHas7Hearts ? "PLAYER" : "AGENT";

    return {
      gameType: "SATTE_PE_SATTA",
      status: "ACTIVE",
      potTotal: baseStake * 2,
      message: `${startingTurn === "PLAYER" ? "You have" : "Target has"} the 7 of Hearts and will start.`,
      tableCards: { hearts: [], spades: [], diamonds: [], clubs: [] },
      playerState: { cards: playerCards },
      agentState: { cards: agentCards },
      currentTurn: startingTurn,
      player1: issuerId
    };
  },

  processAction: (state: SPSState, action: SPSAction, payload?: any): SPSState => {
    let nextState: SPSState = JSON.parse(JSON.stringify(state));

    if (!nextState.playerState) nextState.playerState = { cards: [] };
    if (!nextState.agentState) nextState.agentState = { cards: [] };
    if (!nextState.tableCards) nextState.tableCards = { hearts: [], spades: [], diamonds: [], clubs: [] };

    const playableNow = getPlayableCards(nextState.tableCards);

    switch (action) {
      case "PLAY_CARD":
        if (nextState.currentTurn !== "PLAYER") return nextState;

        let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
        if (cardIdx < 0 || cardIdx >= nextState.playerState.cards.length) cardIdx = 0;

        let attemptedCard = nextState.playerState.cards[cardIdx];
        
        // Strict Validation: Is this card in the allowed playable array?
        const isLegal = attemptedCard && playableNow.some(p => p.suit === attemptedCard.suit && p.value === attemptedCard.value);
        if (!isLegal) {
          // If attempted card is illegal, try finding any legal card in hand
          const legalCardInHand = nextState.playerState.cards.find(c => playableNow.some(p => p.suit === c.suit && p.value === c.value));
          if (legalCardInHand) {
            cardIdx = nextState.playerState.cards.findIndex(c => c.suit === legalCardInHand.suit && c.value === legalCardInHand.value);
            attemptedCard = legalCardInHand;
          } else {
            nextState.message = `No legal moves available. Pass your turn.`;
            return nextState;
          }
        }

        const cardToPlay = nextState.playerState.cards.splice(cardIdx, 1)[0];
        nextState.tableCards[cardToPlay.suit].push(cardToPlay.value);
        nextState.message = `You played ${cardToPlay.value} of ${cardToPlay.suit}. Target's turn.`;
        nextState.currentTurn = "AGENT";

        if (nextState.playerState.cards.length === 0) {
          nextState.status = "PLAYER_WIN";
          nextState.message = "You emptied your hand! Satte Pe Satta victory.";
        }
        return nextState;

      case "PASS":
        if (nextState.currentTurn !== "PLAYER") return nextState;

        // Anti-Pass Check: allow pass if explicitly forced or if no valid move
        const hasValidCard = nextState.playerState.cards.some(c => 
          playableNow.some(p => p.suit === c.suit && p.value === c.value)
        );

        if (hasValidCard && !payload?.force) {
          nextState.message = "You hold a playable card and must play it!";
          return nextState;
        }

        nextState.currentTurn = "AGENT";
        nextState.message = "Turn passed. Target is moving.";
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.currentTurn !== "AGENT") return nextState;

        // Find all legal moves the Agent can make
        const agentValidMoves = nextState.agentState.cards.filter(c => 
          playableNow.some(p => p.suit === c.suit && p.value === c.value)
        );

        if (agentValidMoves.length > 0) {
          // AI Strategy: Prioritize playing 8s and 6s before playing fresh 7s to block opponents
          agentValidMoves.sort((a, b) => RANK_MAP[a.value] === 7 ? 1 : -1); 
          const chosenCard = agentValidMoves[0];

          const agentCardIndex = nextState.agentState.cards.findIndex(c => c.suit === chosenCard.suit && c.value === chosenCard.value);
          const cardToPlay = nextState.agentState.cards.splice(agentCardIndex, 1)[0];
          
          nextState.tableCards[cardToPlay.suit].push(cardToPlay.value);
          nextState.message = `Target played ${cardToPlay.value} of ${cardToPlay.suit}. Your turn!`;
        } else {
          // Agent must pass
          nextState.message = "Target had no legal moves and passed. Your turn!";
        }

        nextState.currentTurn = "PLAYER";

        if (nextState.agentState.cards.length === 0) {
          nextState.status = "AGENT_WIN";
          nextState.message = "Target emptied their hand! House wins.";
        }
        return nextState;
    }

    return nextState;
  }
};