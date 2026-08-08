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
  currentStake: number;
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
      currentStake: baseStake,
      message: "Place your bet: Player, Banker, or Tie.",
      remainingDeck: BlackjackEngine.generateDeck(), // Use 6-deck shoe from Blackjack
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

        // Natural 8 or 9 ends the drawing phase immediately
        if (playerScore < 8 && bankerScore < 8) {
          let playerDrew = false;
          let pThirdVal = -1;

          // Player Third Card Rule
          if (playerScore <= 5 && nextState.remainingDeck.length > 0) {
            const pCard = nextState.remainingDeck.pop()!;
            nextState.playerHand.push(pCard);
            playerDrew = true;
            pThirdVal = BaccaratEngine.calculateScore([pCard]);
            playerScore = BaccaratEngine.calculateScore(nextState.playerHand);
          }

          // Strict Banker Third Card Matrix
          let bankerDraws = false;
          if (!playerDrew) {
            if (bankerScore <= 5) bankerDraws = true;
          } else {
            if (bankerScore <= 2) bankerDraws = true;
            else if (bankerScore === 3 && pThirdVal !== 8) bankerDraws = true;
            else if (bankerScore === 4 && pThirdVal >= 2 && pThirdVal <= 7) bankerDraws = true;
            else if (bankerScore === 5 && pThirdVal >= 4 && pThirdVal <= 7) bankerDraws = true;
            else if (bankerScore === 6 && (pThirdVal === 6 || pThirdVal === 7)) bankerDraws = true;
          }

          if (bankerDraws && nextState.remainingDeck.length > 0) {
            nextState.bankerHand.push(nextState.remainingDeck.pop()!);
            bankerScore = BaccaratEngine.calculateScore(nextState.bankerHand);
          }
        }

        let actualWinner: BaccaratAction = "BET_TIE";
        if (playerScore > bankerScore) actualWinner = "BET_PLAYER";
        if (bankerScore > playerScore) actualWinner = "BET_BANKER";

        nextState.playerState = { cards: nextState.playerHand };
        nextState.agentState = { cards: nextState.bankerHand };

        if (nextState.playerBet === actualWinner) {
          nextState.status = "PLAYER_WIN";
          if (actualWinner === "BET_TIE") {
            nextState.potTotal = nextState.currentStake * 8;
            nextState.message = "Tie predicted correctly! Payout 8x.";
          } else if (actualWinner === "BET_BANKER") {
            // 5% Commission on Banker Wins to preserve house edge
            nextState.potTotal = nextState.currentStake * 1.95;
            nextState.message = "Banker wins! Payout 1.95x (5% commission).";
          } else {
            nextState.potTotal = nextState.currentStake * 2;
            nextState.message = "Player wins! Payout 2x.";
          }
        } else {
          nextState.status = "AGENT_WIN";
          nextState.potTotal = 0;
          nextState.message = `${actualWinner.replace('BET_', '')} won. House takes your bet.`;
        }
        return nextState;
    }

    return nextState;
  }
};