import { CardData } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type BaccaratAction = "BET_PLAYER" | "BET_BANKER" | "BET_TIE" | "AGENT_AUTO_RESOLVE";

export interface BaccaratState extends UniversalGameState {
  gameType: "BACCARAT";
  remainingDeck: CardData[];
  playerHand: CardData[];
  bankerHand: CardData[];
  playerBet: BaccaratAction | null;
  currentTurn: string;
  playerState: { cards: CardData[] };
  agentState: { cards: CardData[] };
}

export const BaccaratEngine = {
  calculateScore: (cards: CardData[]): number => {
    let score = 0;
    cards.forEach(card => {
      if (["10", "J", "Q", "K"].includes(card.value)) {
        score += 0;
      } else if (card.value === "A") {
        score += 1;
      } else {
        score += parseInt(card.value, 10);
      }
    });
    return score % 10;
  },

  generateInitialState: (issuerId: string, tier: string): BaccaratState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    return {
      gameType: "BACCARAT",
      status: "ACTIVE",
      potTotal: baseStake,
      message: "Place your bet: Player, Banker, or Tie.",
      remainingDeck: BlackjackEngine.generateDeck(),
      playerHand: [],
      bankerHand: [],
      playerBet: null,
      currentTurn: "PLAYER",
      player1: issuerId,
      playerState: { cards: [] },
      agentState: { cards: [] }
    };
  },

  processAction: (state: BaccaratState, action: BaccaratAction): BaccaratState => {
    let newState: BaccaratState = JSON.parse(JSON.stringify(state));

    if (action === "AGENT_AUTO_RESOLVE") {
      return newState;
    }

    newState.playerBet = action;

    newState.playerHand = [newState.remainingDeck.pop()!, newState.remainingDeck.pop()!];
    newState.bankerHand = [newState.remainingDeck.pop()!, newState.remainingDeck.pop()!];

    let playerScore = BaccaratEngine.calculateScore(newState.playerHand);
    let bankerScore = BaccaratEngine.calculateScore(newState.bankerHand);

    // Baccarat Third Card Rules
    if (playerScore <= 5) {
      newState.playerHand.push(newState.remainingDeck.pop()!);
      playerScore = BaccaratEngine.calculateScore(newState.playerHand);
    }
    if (bankerScore <= 5) {
      newState.bankerHand.push(newState.remainingDeck.pop()!);
      bankerScore = BaccaratEngine.calculateScore(newState.bankerHand);
    }

    let actualWinner: BaccaratAction = "BET_TIE";
    if (playerScore > bankerScore) actualWinner = "BET_PLAYER";
    if (bankerScore > playerScore) actualWinner = "BET_BANKER";

    newState.playerState = { cards: newState.playerHand };
    newState.agentState = { cards: newState.bankerHand };

    if (newState.playerBet === actualWinner) {
      newState.status = "PLAYER_WIN";
      if (actualWinner === "BET_TIE") {
        newState.potTotal *= 8;
        newState.message = "Tie predicted correctly! Payout 8x.";
      } else {
        newState.potTotal *= 2;
        newState.message = `${actualWinner.replace('BET_', '')} wins! You took the pot.`;
      }
    } else {
      newState.status = "AGENT_WIN";
      newState.message = `${actualWinner.replace('BET_', '')} won. Target takes your bet.`;
    }

    return newState;
  }
};