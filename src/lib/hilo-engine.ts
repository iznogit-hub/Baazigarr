import { CardData, CardValue } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine"; 

export type HiLoAction = "GUESS_HIGHER" | "GUESS_LOWER" | "CASHOUT" | "RESOLVE_REVEAL" | "AGENT_AUTO_RESOLVE";

export interface HiLoState extends UniversalGameState {
  gameType: "HI_LO";
  remainingDeck: CardData[];
  currentCard: CardData;
  streak: number;
  multiplier: number;
  currentTurn: string;
  pendingCard?: CardData;
  isCorrect?: boolean;
  playerState: { cards: CardData[] };
  agentState: { cards: CardData[] };
}

export const HiLoEngine = {
  getRank: (value: CardValue): number => {
    if (value === "A") return 14;
    if (value === "K") return 13;
    if (value === "Q") return 12;
    if (value === "J") return 11;
    return parseInt(value, 10) || 2;
  },

  generateInitialState: (issuerId: string, tier: string): HiLoState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    const startCard = deck.pop()!;

    return {
      gameType: "HI_LO",
      status: "ACTIVE",
      potTotal: baseStake,
      message: `Card is ${startCard.value}. Higher or Lower?`,
      remainingDeck: deck,
      currentCard: startCard,
      streak: 0,
      multiplier: 1.0,
      currentTurn: "PLAYER",
      player1: issuerId,
      playerState: { cards: [startCard] },
      agentState: { cards: [] }
    };
  },

  processAction: (state: HiLoState, action: HiLoAction): HiLoState => {
    let newState: HiLoState = JSON.parse(JSON.stringify(state));

    if (!newState.remainingDeck || newState.remainingDeck.length === 0) {
      newState.remainingDeck = BlackjackEngine.generateDeck();
    }
    if (!newState.currentCard) {
      newState.currentCard = newState.remainingDeck.pop()!;
    }

    if (action === "AGENT_AUTO_RESOLVE") {
      return newState;
    }

    if (action === "CASHOUT") {
      newState.status = "PLAYER_WIN";
      newState.potTotal = Math.floor(newState.potTotal * newState.multiplier);
      newState.message = `Cashed out successfully. Target eliminated.`;
      return newState;
    }

    if (action === "RESOLVE_REVEAL" && newState.pendingCard !== undefined) {
      newState.currentCard = newState.pendingCard;
      newState.playerState = { cards: [newState.currentCard] };

      if (newState.isCorrect) {
        newState.streak += 1;
        newState.multiplier += 0.5; 
        newState.message = `Correct! Next card is ${newState.currentCard.value}. Current Multiplier: ${newState.multiplier}x.`;
        newState.status = "ACTIVE";
      } else {
        newState.status = "AGENT_WIN";
        newState.message = `Incorrect. Card was ${newState.currentCard.value}. Target takes the pot.`;
      }
      delete newState.pendingCard;
      delete newState.isCorrect;
      return newState;
    }

    if (action === "GUESS_HIGHER" || action === "GUESS_LOWER") {
      const nextCard = newState.remainingDeck.pop()!;
      const currentRank = HiLoEngine.getRank(newState.currentCard.value);
      const nextRank = HiLoEngine.getRank(nextCard.value);

      let isCorrect = false;
      if (action === "GUESS_HIGHER" && nextRank > currentRank) isCorrect = true;
      if (action === "GUESS_LOWER" && nextRank < currentRank) isCorrect = true;

      newState.pendingCard = nextCard;
      newState.isCorrect = isCorrect;
      newState.status = "REVEALING";
      newState.message = "Revealing...";
    }

    return newState;
  }
};