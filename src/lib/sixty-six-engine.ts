import { CardData } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type SixtySixAction = "PLAY_CARD" | "DECLARE_MARRIAGE" | "CLOSE_GAME" | "AGENT_AUTO_RESOLVE";

export interface SixtySixState extends UniversalGameState {
  gameType: "SIXTY_SIX";
  phase: "PLAYING" | "SCORING";
  remainingDeck: CardData[];
  trumpCard: CardData;
  isClosed: boolean;
  currentTrick: { player: string; card: CardData }[];
  playerState: { cards: CardData[]; trickPoints: number; gamePoints: number };
  agentState: { cards: CardData[]; trickPoints: number; gamePoints: number };
  currentTurn: string;
}

const POINT_VALUES: Record<string, number> = {
  "A": 11, "10": 10, "K": 4, "Q": 3, "J": 2, "9": 0
};

const getVal = (v: string): number => POINT_VALUES[v] || 0;

export const SixtySixEngine = {
  generateInitialState: (issuerId: string, tier: string): SixtySixState => {
    const fullDeck = BlackjackEngine.generateDeck();
    // 24-card deck (9 to Ace)
    const deck24 = fullDeck.filter(c => !["2", "3", "4", "5", "6", "7", "8"].includes(c.value));
    
    const pCards = deck24.splice(-6);
    const aCards = deck24.splice(-6);
    const trump = deck24.pop()!;

    return {
      gameType: "SIXTY_SIX",
      status: "ACTIVE",
      phase: "PLAYING",
      potTotal: 1000,
      message: `Trump is ${trump.value} of ${trump.suit}. First to 66 points wins the round.`,
      remainingDeck: deck24,
      trumpCard: trump,
      isClosed: false,
      currentTrick: [],
      playerState: { cards: pCards, trickPoints: 0, gamePoints: 0 },
      agentState: { cards: aCards, trickPoints: 0, gamePoints: 0 },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: SixtySixState, action: SixtySixAction, payload?: any): SixtySixState => {
    let nextState: SixtySixState = JSON.parse(JSON.stringify(state));

    if (!nextState.playerState) nextState.playerState = { cards: [], trickPoints: 0, gamePoints: 0 };
    if (!nextState.agentState) nextState.agentState = { cards: [], trickPoints: 0, gamePoints: 0 };

    const checkRefillCards = () => {
      if (!nextState.isClosed && nextState.remainingDeck.length >= 2) {
        nextState.playerState.cards.push(nextState.remainingDeck.pop()!);
        nextState.agentState.cards.push(nextState.remainingDeck.pop()!);
      }
    };

    const check66Winner = () => {
      if (nextState.playerState.trickPoints >= 66) {
        nextState.phase = "SCORING";
        nextState.status = "PLAYER_WIN";
        nextState.message = `VICTORY! You reached ${nextState.playerState.trickPoints} points in Sixty-Six!`;
      } else if (nextState.agentState.trickPoints >= 66) {
        nextState.phase = "SCORING";
        nextState.status = "AGENT_WIN";
        nextState.message = `DEFEAT. Agent reached ${nextState.agentState.trickPoints} points in Sixty-Six!`;
      }
    };

    const resolveTrick = () => {
      const trick = nextState.currentTrick;
      const leadCard = trick[0].card;
      const followCard = trick[1].card;
      const trumpSuit = nextState.trumpCard.suit;

      let leadWins = true;
      if (followCard.suit === leadCard.suit) {
        if (getVal(followCard.value) > getVal(leadCard.value)) leadWins = false;
      } else if (followCard.suit === trumpSuit) {
        leadWins = false;
      }

      const winner = leadWins ? trick[0].player : trick[1].player;
      const pts = getVal(leadCard.value) + getVal(followCard.value);

      if (winner === "PLAYER") {
        nextState.playerState.trickPoints += pts;
      } else {
        nextState.agentState.trickPoints += pts;
      }

      nextState.currentTurn = winner;
      nextState.currentTrick = [];
      nextState.message = `${winner} won the trick (+${pts} pts).`;

      check66Winner();

      if (nextState.status === "ACTIVE") {
        checkRefillCards();
      }
    };

    switch (action) {
      case "DECLARE_MARRIAGE":
        if (nextState.currentTurn === "PLAYER") {
          const suit = payload?.suit || "hearts";
          const isTrumpMarriage = suit === nextState.trumpCard.suit;
          const marriagePoints = isTrumpMarriage ? 40 : 20;

          nextState.playerState.trickPoints += marriagePoints;
          nextState.message = `MARRIAGE DECLARED! +${marriagePoints} points in ${suit.toUpperCase()}.`;
          check66Winner();
        }
        return nextState;

      case "CLOSE_GAME":
        nextState.isClosed = true;
        nextState.message = "Game Closed! No more card draws.";
        return nextState;

      case "PLAY_CARD":
        if (nextState.currentTurn === "PLAYER") {
          let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
          if (cardIdx < 0 || cardIdx >= nextState.playerState.cards.length) cardIdx = 0;

          const playedCard = nextState.playerState.cards.splice(cardIdx, 1)[0];
          nextState.currentTrick.push({ player: "PLAYER", card: playedCard });

          if (nextState.currentTrick.length === 2) {
            resolveTrick();
          } else {
            nextState.currentTurn = "AGENT";
            nextState.message = `You played ${playedCard.value} of ${playedCard.suit}. Agent's turn.`;
          }
        }
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.currentTurn === "AGENT" && nextState.agentState.cards.length > 0) {
          // ✅ FIX: Trump-aware play. If following, try to beat with same suit or trump.
          const trumpSuit = nextState.trumpCard?.suit;
          const leadEntry = nextState.currentTrick[0];
          let chosenCard: CardData;

          if (leadEntry) {
            const leadSuit = leadEntry.card.suit;
            const leadVal = getVal(leadEntry.card.value);
            // Try to win with same suit
            const sameSuit = nextState.agentState.cards.filter(c => c.suit === leadSuit);
            const winning = sameSuit.filter(c => getVal(c.value) > leadVal);
            if (winning.length > 0) {
              // Play highest winning same-suit card
              chosenCard = winning.sort((a, b) => getVal(b.value) - getVal(a.value))[0];
            } else if (sameSuit.length > 0) {
              // Must follow suit even if losing
              chosenCard = sameSuit.sort((a, b) => getVal(b.value) - getVal(a.value))[0];
            } else {
              // Void in lead suit: play highest trump if available
              const trumpCards = nextState.agentState.cards.filter(c => c.suit === trumpSuit);
              chosenCard = trumpCards.length > 0
                ? trumpCards.sort((a, b) => getVal(b.value) - getVal(a.value))[0]
                : nextState.agentState.cards[0];
            }
          } else {
            // Agent leads: play highest trump or highest card overall
            const trumpCards = nextState.agentState.cards.filter(c => c.suit === trumpSuit);
            const pool = trumpCards.length > 0 ? trumpCards : nextState.agentState.cards;
            chosenCard = pool.sort((a, b) => getVal(b.value) - getVal(a.value))[0];
          }

          const agentIdx = nextState.agentState.cards.findIndex(c => c.suit === chosenCard.suit && c.value === chosenCard.value);
          const playedCard = nextState.agentState.cards.splice(agentIdx === -1 ? 0 : agentIdx, 1)[0];
          nextState.currentTrick.push({ player: "AGENT", card: playedCard });

          if (nextState.currentTrick.length === 2) {
            resolveTrick();
          } else {
            nextState.currentTurn = "PLAYER";
            nextState.message = `Agent played ${playedCard.value} of ${playedCard.suit}. Your turn.`;
          }
        }
        return nextState;
    }

    return nextState;
  }
};
