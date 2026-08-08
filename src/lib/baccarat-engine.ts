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
    if (!cards || !Array.isArray(cards)) return 0;
    let score = 0;
    cards.forEach(card => {
      if (!card) return;
      if (["10", "J", "Q", "K"].includes(card.value)) {
        score += 0;
      } else if (card.value === "A") {
        score += 1;
      } else {
        score += parseInt(card.value, 10) || 0;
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
    let nextState: BaccaratState = JSON.parse(JSON.stringify(state));

    if (!nextState.remainingDeck || nextState.remainingDeck.length < 6) {
      nextState.remainingDeck = BlackjackEngine.generateDeck();
    }

    switch (action) {
      case "AGENT_AUTO_RESOLVE":
        return nextState;

      case "BET_PLAYER":
      case "BET_BANKER":
      case "BET_TIE":
        nextState.playerBet = action;
        nextState.playerHand = [nextState.remainingDeck.pop()!, nextState.remainingDeck.pop()!].filter(Boolean);
        nextState.bankerHand = [nextState.remainingDeck.pop()!, nextState.remainingDeck.pop()!].filter(Boolean);

        let playerScore = BaccaratEngine.calculateScore(nextState.playerHand);
        let bankerScore = BaccaratEngine.calculateScore(nextState.bankerHand);

        // Baccarat Third Card Rules
        if (playerScore <= 5 && nextState.remainingDeck.length > 0) {
          const card = nextState.remainingDeck.pop();
          if (card) nextState.playerHand.push(card);
          playerScore = BaccaratEngine.calculateScore(nextState.playerHand);
        }
        if (bankerScore <= 5 && nextState.remainingDeck.length > 0) {
          const card = nextState.remainingDeck.pop();
          if (card) nextState.bankerHand.push(card);
          bankerScore = BaccaratEngine.calculateScore(nextState.bankerHand);
        }

        let actualWinner: BaccaratAction = "BET_TIE";
        if (playerScore > bankerScore) actualWinner = "BET_PLAYER";
        if (bankerScore > playerScore) actualWinner = "BET_BANKER";

        nextState.playerState = { cards: nextState.playerHand };
        nextState.agentState = { cards: nextState.bankerHand };

        if (nextState.playerBet === actualWinner) {
          nextState.status = "PLAYER_WIN";
          if (actualWinner === "BET_TIE") {
            nextState.potTotal *= 8;
            nextState.message = "Tie predicted correctly! Payout 8x.";
          } else {
            nextState.potTotal *= 2;
            nextState.message = `${actualWinner.replace('BET_', '')} wins! You took the pot.`;
          }
        } else {
          nextState.status = "AGENT_WIN";
          nextState.message = `${actualWinner.replace('BET_', '')} won. Target takes your bet.`;
        }
        return nextState;
    }

    return nextState;
  }
};