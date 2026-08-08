import { CardData, Suit, CardValue } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";

export type BlackjackAction = "HIT" | "STAND" | "DOUBLE_DOWN";

export interface BlackjackState extends UniversalGameState {
  gameType: "BLACKJACK";
  remainingDeck: CardData[];
  playerState: { cards: CardData[]; score: number; isStanding: boolean; currentStake: number; };
  agentState: { cards: CardData[]; score: number; isStanding: boolean; };
  currentTurn: string;
}

export const BlackjackEngine = {
  // Global deck generator used across protocol engines (6-deck shoe = 312 cards)
  generateDeck: (): CardData[] => {
    const suits: Suit[] = ["hearts", "spades", "diamonds", "clubs"];
    const values: CardValue[] = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
    const deck: CardData[] = [];
    for (let deckNum = 0; deckNum < 6; deckNum++) {
      for (const suit of suits) {
        for (const value of values) {
          deck.push({ suit, value });
        }
      }
    }
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  },

  calculateScore: (cards: CardData[]): number => {
    if (!cards || !Array.isArray(cards)) return 0;
    let score = 0, aces = 0;
    cards.forEach(card => {
      if (!card) return;
      if (card.value === "A") {
        aces += 1;
        score += 11;
      } else if (["K", "Q", "J", "10"].includes(card.value)) {
        score += 10;
      } else {
        score += parseInt(card.value, 10) || 2;
      }
    });
    while (score > 21 && aces > 0) {
      score -= 10;
      aces -= 1;
    }
    return score;
  },

  generateInitialState: (issuerId: string, tier: string): BlackjackState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    
    const playerCards = [deck.pop()!, deck.pop()!];
    const agentCards = [deck.pop()!, deck.pop()!];
    
    return {
      gameType: "BLACKJACK",
      status: "ACTIVE",
      potTotal: baseStake * 2,
      message: "Hit or Stand.",
      remainingDeck: deck,
      currentTurn: "PLAYER",
      player1: issuerId,
      playerState: { cards: playerCards, score: BlackjackEngine.calculateScore(playerCards), isStanding: false, currentStake: baseStake },
      agentState: { cards: agentCards, score: BlackjackEngine.calculateScore(agentCards), isStanding: false }
    };
  },

  processAction: (state: BlackjackState, action: BlackjackAction): BlackjackState => {
    let nextState: BlackjackState = JSON.parse(JSON.stringify(state));

    if (!nextState.remainingDeck || nextState.remainingDeck.length < 5) {
      nextState.remainingDeck = BlackjackEngine.generateDeck();
    }
    if (!nextState.playerState) nextState.playerState = { cards: [], score: 0, isStanding: false, currentStake: 0 };
    if (!nextState.agentState) nextState.agentState = { cards: [], score: 0, isStanding: false };

    switch (action) {
      case "HIT":
        const hitCard = nextState.remainingDeck.pop();
        if (hitCard) nextState.playerState.cards.push(hitCard);
        nextState.playerState.score = BlackjackEngine.calculateScore(nextState.playerState.cards);

        if (nextState.playerState.score > 21) {
          nextState.status = "AGENT_WIN";
          nextState.message = "Bust! House takes the pot.";
        }
        return nextState;

      case "DOUBLE_DOWN":
        nextState.playerState.currentStake *= 2;
        nextState.potTotal *= 2;
        const doubleCard = nextState.remainingDeck.pop();
        if (doubleCard) nextState.playerState.cards.push(doubleCard);
        nextState.playerState.score = BlackjackEngine.calculateScore(nextState.playerState.cards);
        if (nextState.playerState.score > 21) {
          nextState.status = "AGENT_WIN";
          nextState.message = "Double Down Bust! House takes the pot.";
          return nextState;
        }
        /* fallthrough */

      case "STAND":
        while (nextState.agentState.score < 17 && nextState.remainingDeck.length > 0) {
          const dealerCard = nextState.remainingDeck.pop();
          if (dealerCard) nextState.agentState.cards.push(dealerCard);
          nextState.agentState.score = BlackjackEngine.calculateScore(nextState.agentState.cards);
        }

        if (nextState.agentState.score > 21 || nextState.playerState.score > nextState.agentState.score) {
          nextState.status = "PLAYER_WIN";
          const isNaturalBlackjack = nextState.playerState.cards.length === 2 && nextState.playerState.score === 21;
          const payoutMultiplier = isNaturalBlackjack ? 2.5 : 2;
          nextState.potTotal = nextState.playerState.currentStake * payoutMultiplier;
          nextState.message = isNaturalBlackjack ? "BLACKJACK 21! 2.5x Payout!" : "You beat the house score!";
        } else if (nextState.playerState.score < nextState.agentState.score) {
          nextState.status = "AGENT_WIN";
          nextState.message = "House wins.";
        } else {
          nextState.status = "DRAW";
          nextState.message = "Push. Stakes refunded.";
        }
        return nextState;
    }

    return nextState;
  }
};