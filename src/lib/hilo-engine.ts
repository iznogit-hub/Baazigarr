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

  // Dynamic True Odds Calculator
  calculateDynamicMultiplier: (currentRank: number, guess: "HIGHER" | "LOWER"): number => {
    // There are 13 ranks total (2 through 14).
    const ranksAbove = 14 - currentRank;
    const ranksBelow = currentRank - 2;
    
    let winningProbability = 0;
    if (guess === "HIGHER") winningProbability = ranksAbove / 13;
    if (guess === "LOWER") winningProbability = ranksBelow / 13;

    // If probability is 0 (guessing higher on an Ace), return 1x (no gain, auto-lose handled later)
    if (winningProbability === 0) return 1.0;

    // True odds = 1 / probability. We apply a 5% House Edge (0.95).
    const trueOdds = 1 / winningProbability;
    const payout = trueOdds * 0.95; 

    // Cap the minimum multiplier addition to 1.05x to prevent static growth, max to 10x for extreme risk
    return Math.min(Math.max(payout, 1.05), 10.0);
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
      newState.message = `Cashed out at ${newState.multiplier.toFixed(2)}x! You won ${newState.potTotal} PTS.`;
      return newState;
    }

    if (action === "RESOLVE_REVEAL" && newState.pendingCard !== undefined) {
      const prevRank = HiLoEngine.getRank(newState.currentCard.value);
      newState.currentCard = newState.pendingCard;
      newState.playerState = { cards: [newState.currentCard] };

      if (newState.isCorrect) {
        newState.streak += 1;
        // Apply the mathematically sound dynamic multiplier
        const guess = HiLoEngine.getRank(newState.currentCard.value) > prevRank ? "HIGHER" : "LOWER";
        const oddsToAdd = HiLoEngine.calculateDynamicMultiplier(prevRank, guess);
        
        // Convert from (e.g.) 1.25x to adding +0.25 to the global multiplier
        newState.multiplier += (oddsToAdd - 1);
        
        newState.message = `Correct! Next card is ${newState.currentCard.value}. Multiplier jumps to ${newState.multiplier.toFixed(2)}x.`;
        newState.status = "ACTIVE";
      } else {
        newState.status = "AGENT_WIN";
        newState.potTotal = 0;
        newState.message = `Incorrect. Card was ${newState.currentCard.value}. House takes the pot.`;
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