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
    const deck = BlackjackEngine.generateDeck();
    const joker = deck.pop()!;

    return {
      gameType: "ANDAR_BAHAR",
      status: "ACTIVE",
      potTotal: baseStake * 2,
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
    if (!newState.jokerCard) {
      newState.jokerCard = { suit: "spades", value: "A" };
    }
    if (!newState.remainingDeck || newState.remainingDeck.length === 0) {
      newState.remainingDeck = BlackjackEngine.generateDeck();
    }

    let matchFound = false;
    let turn: "ANDAR" | "BAHAR" = "ANDAR";

    // Auto-resolve the game by drawing cards until the Joker is matched
    while (!matchFound && newState.remainingDeck.length > 0) {
      const drawnCard = newState.remainingDeck.pop()!;
      if (turn === "ANDAR") {
        newState.andarCards.push(drawnCard);
        turn = "BAHAR";
      } else {
        newState.baharCards.push(drawnCard);
        turn = "ANDAR";
      }

      if (drawnCard.value === newState.jokerCard.value) {
        matchFound = true;
        const winningSide = turn === "ANDAR" ? "BAHAR" : "ANDAR"; 
        if (newState.playerBetSide === winningSide) {
          newState.status = "PLAYER_WIN";
          newState.message = `Match found! ${winningSide} wins the pot.`;
        } else {
          newState.status = "AGENT_WIN";
          newState.message = `Match found on ${winningSide}. House wins.`;
        }
      }
    }

    if (!matchFound) {
      newState.status = "DRAW";
      newState.message = "Deck exhausted without match. Stakes returned.";
    }

    if (!newState.playerState) newState.playerState = { cards: [] };
    if (!newState.agentState) newState.agentState = { cards: [] };

    return newState;
  }
};