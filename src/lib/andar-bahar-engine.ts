import { CardData } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type AndarBaharAction = "BET_ANDAR" | "BET_BAHAR" | "AGENT_AUTO_RESOLVE";

export interface AndarBaharState extends UniversalGameState {
  gameType: "ANDAR_BAHAR";
  remainingDeck: CardData[];
  jokerCard: CardData | null;
  andarCards: CardData[];
  baharCards: CardData[];
  playerBetSide: "ANDAR" | "BAHAR" | null;
  currentStake: number;
  currentTurn: string;
  playerState: { cards: CardData[] };
  agentState: { cards: CardData[] };
}

export const AndarBaharEngine = {
  generateInitialState: (issuerId: string, tier: string): AndarBaharState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck(); // Use standard deck for AB
    const joker = deck.pop()!;

    return {
      gameType: "ANDAR_BAHAR",
      status: "ACTIVE",
      potTotal: baseStake,
      message: `Target Joker is ${joker.value} (${joker.suit}). Bet Andar or Bahar.`,
      remainingDeck: deck,
      jokerCard: joker,
      andarCards: [],
      baharCards: [],
      playerBetSide: null,
      currentStake: baseStake,
      currentTurn: "PLAYER",
      player1: issuerId,
      playerState: { cards: [] },
      agentState: { cards: [] }
    };
  },

  processAction: (state: AndarBaharState, action: AndarBaharAction): AndarBaharState => {
    let newState: AndarBaharState = JSON.parse(JSON.stringify(state));
    
    if (action === "AGENT_AUTO_RESOLVE") {
      return newState;
    }

    newState.playerBetSide = action === "BET_ANDAR" ? "ANDAR" : "BAHAR";
    if (!newState.jokerCard) newState.jokerCard = { suit: "spades", value: "A" };
    if (!newState.remainingDeck || newState.remainingDeck.length === 0) {
      newState.remainingDeck = BlackjackEngine.generateDeck();
    }

    let matchFound = false;
    let turn: "ANDAR" | "BAHAR" = "ANDAR";

    while (!matchFound && newState.remainingDeck.length > 0) {
      const drawnCard = newState.remainingDeck.pop()!;
      if (turn === "ANDAR") {
        newState.andarCards.push(drawnCard);
      } else {
        newState.baharCards.push(drawnCard);
      }

      if (drawnCard.value === newState.jokerCard.value) {
        matchFound = true;
        const winningSide = turn; 
        
        if (newState.playerBetSide === winningSide) {
          newState.status = "PLAYER_WIN";
          // Strict House Edge Protection
          const multiplier = winningSide === "ANDAR" ? 1.9 : 2.0; 
          newState.potTotal = newState.currentStake * multiplier;
          newState.message = `Match found! ${winningSide} wins. Payout ${multiplier}x.`;
        } else {
          newState.status = "AGENT_WIN";
          newState.potTotal = 0;
          newState.message = `Match found on ${winningSide}. House wins.`;
        }
      }
      
      turn = turn === "ANDAR" ? "BAHAR" : "ANDAR";
    }

    if (!matchFound) {
      newState.status = "DRAW";
      newState.message = "Deck exhausted without match. Stakes returned.";
    }

    return newState;
  }
};