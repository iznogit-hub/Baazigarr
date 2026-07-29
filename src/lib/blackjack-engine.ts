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
  // Global deck generator used by Poker, Rummy, etc.
  generateDeck: (): CardData[] => {
    const suits: Suit[] = ["hearts", "spades", "diamonds", "clubs"];
    const values: CardValue[] = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
    const deck = suits.flatMap((suit) => values.map((value) => ({ suit, value })));
    for (let i = deck.length - 1; i > 0; i--) {
      // Note: Upgrade to getSecureRandomInt() here later if used in production PvP
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  },

  calculateScore: (cards: CardData[]): number => {
    let score = 0, aces = 0;
    cards.forEach(card => {
      if (card.value === "A") {
        aces += 1;
        score += 11;
      } else if (["K", "Q", "J", "10"].includes(card.value)) {
        score += 10;
      } else {
        score += parseInt(card.value, 10);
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
    
    // Deal 2 cards each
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
    let newState = JSON.parse(JSON.stringify(state));

    if (action === "HIT") {
      newState.playerState.cards.push(newState.remainingDeck.pop()!);
      newState.playerState.score = BlackjackEngine.calculateScore(newState.playerState.cards);
      if (newState.playerState.score > 21) {
        newState.status = "AGENT_WIN";
        newState.message = "Bust! Agent takes the pot.";
        return newState;
      }
    }

    if (action === "STAND" || action === "DOUBLE_DOWN") {
      if (action === "DOUBLE_DOWN") {
        newState.potTotal *= 2;
        newState.playerState.cards.push(newState.remainingDeck.pop()!);
        newState.playerState.score = BlackjackEngine.calculateScore(newState.playerState.cards);
        if (newState.playerState.score > 21) {
          newState.status = "AGENT_WIN";
          newState.message = "Double Down Bust!";
          return newState;
        }
      }
      
      // Agent AI: Hits until 17
      while (newState.agentState.score < 17) {
        newState.agentState.cards.push(newState.remainingDeck.pop()!);
        newState.agentState.score = BlackjackEngine.calculateScore(newState.agentState.cards);
      }

      if (newState.agentState.score > 21 || newState.playerState.score > newState.agentState.score) {
        newState.status = "PLAYER_WIN";
        newState.message = "You beat the house score.";
      } else if (newState.playerState.score < newState.agentState.score) {
        newState.status = "AGENT_WIN";
        newState.message = "House wins.";
      } else {
        newState.status = "DRAW";
        newState.message = "Push. Stakes refunded.";
      }
    }

    return newState;
  }
};