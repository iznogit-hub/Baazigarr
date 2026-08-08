import { CardData } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type CribbageAction = "DISCARD_TO_CRIB" | "PLAY_PEG" | "AGENT_AUTO_RESOLVE";

export interface CribbageState extends UniversalGameState {
  gameType: "CRIBBAGE";
  phase: "DISCARDING" | "PEGGING" | "SHOWING";
  turnUpCard: CardData | null;
  crib: CardData[];
  peggingCount: number;
  peggingHistory: CardData[];
  playerState: { hand: CardData[]; score: number };
  agentState: { hand: CardData[]; score: number };
  dealer: "PLAYER" | "AGENT";
  currentTurn: string;
}

const getPegValue = (val: string): number => {
  if (["10", "J", "Q", "K"].includes(val)) return 10;
  if (val === "A") return 1;
  return parseInt(val, 10) || 1;
};

export const CribbageEngine = {
  generateInitialState: (issuerId: string, tier: string): CribbageState => {
    const deck = BlackjackEngine.generateDeck();
    const pHand = deck.splice(-6);
    const aHand = deck.splice(-6);

    return {
      gameType: "CRIBBAGE",
      status: "ACTIVE",
      phase: "DISCARDING",
      potTotal: 1000,
      message: "Select 2 cards to toss into the Crib.",
      turnUpCard: null,
      crib: [],
      peggingCount: 0,
      peggingHistory: [],
      playerState: { hand: pHand, score: 0 },
      agentState: { hand: aHand, score: 0 },
      dealer: "AGENT",
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: CribbageState, action: CribbageAction, payload?: any): CribbageState => {
    let nextState: CribbageState = JSON.parse(JSON.stringify(state));

    if (!nextState.playerState) nextState.playerState = { hand: [], score: 0 };
    if (!nextState.agentState) nextState.agentState = { hand: [], score: 0 };
    if (!nextState.crib) nextState.crib = [];

    const checkWinCondition = () => {
      if (nextState.playerState.score >= 121) {
        nextState.status = "PLAYER_WIN";
        nextState.message = `VICTORY! Reached ${nextState.playerState.score} pegging points!`;
      } else if (nextState.agentState.score >= 121) {
        nextState.status = "AGENT_WIN";
        nextState.message = `DEFEAT. Agent reached ${nextState.agentState.score} pegging points!`;
      }
    };

    switch (action) {
      case "DISCARD_TO_CRIB":
        if (nextState.phase === "DISCARDING") {
          const discards: number[] = payload?.cardIndices || [0, 1];
          if (nextState.playerState.hand.length >= 6) {
            const tossed = discards.map(i => nextState.playerState.hand[i]).filter(Boolean);
            nextState.playerState.hand = nextState.playerState.hand.filter((_, i) => !discards.includes(i));
            nextState.crib.push(...tossed);

            // Agent discards 2 cards to crib automatically
            const agentTossed = nextState.agentState.hand.splice(0, 2);
            nextState.crib.push(...agentTossed);
          }

          nextState.phase = "PEGGING";
          nextState.peggingCount = 0;
          nextState.peggingHistory = [];
          nextState.currentTurn = "PLAYER";
          nextState.message = "Pegging phase! Play cards without exceeding 31.";
        }
        return nextState;

      case "PLAY_PEG":
        if (nextState.phase === "PEGGING" && nextState.currentTurn === "PLAYER") {
          let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
          if (cardIdx < 0 || cardIdx >= nextState.playerState.hand.length) cardIdx = 0;

          const card = nextState.playerState.hand[cardIdx];
          if (card) {
            const val = getPegValue(card.value);
            if (nextState.peggingCount + val > 31) {
              nextState.message = `Cannot play ${card.value}. Would exceed 31!`;
              return nextState;
            }

            nextState.playerState.hand.splice(cardIdx, 1);
            nextState.peggingCount += val;
            nextState.peggingHistory.push(card);

            // Scoring: 15 count (2 pts), 31 count (2 pts)
            if (nextState.peggingCount === 15 || nextState.peggingCount === 31) {
              nextState.playerState.score += 2;
              nextState.message = `Pegged ${nextState.peggingCount}! +2 points.`;
            } else {
              nextState.message = `Pegged count at ${nextState.peggingCount}.`;
            }

            checkWinCondition();

            if (nextState.peggingCount === 31) {
              nextState.peggingCount = 0;
              nextState.peggingHistory = [];
            }
          }

          nextState.currentTurn = "AGENT";
        }
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.phase === "PEGGING" && nextState.currentTurn === "AGENT") {
          const validCardIdx = nextState.agentState.hand.findIndex(c => (nextState.peggingCount + getPegValue(c.value)) <= 31);
          
          if (validCardIdx !== -1) {
            const card = nextState.agentState.hand.splice(validCardIdx, 1)[0];
            const val = getPegValue(card.value);
            nextState.peggingCount += val;
            nextState.peggingHistory.push(card);

            if (nextState.peggingCount === 15 || nextState.peggingCount === 31) {
              nextState.agentState.score += 2;
              nextState.message = `Agent pegged ${nextState.peggingCount}! +2 pts to Agent.`;
            } else {
              nextState.message = `Agent played ${card.value}. Count: ${nextState.peggingCount}.`;
            }

            checkWinCondition();

            if (nextState.peggingCount === 31) {
              nextState.peggingCount = 0;
              nextState.peggingHistory = [];
            }
          } else {
            // "Go" point to Player
            nextState.playerState.score += 1;
            nextState.message = "Agent said 'Go'! +1 pt to you. Count reset.";
            nextState.peggingCount = 0;
            nextState.peggingHistory = [];
            checkWinCondition();
          }

          nextState.currentTurn = "PLAYER";
        }
        return nextState;
    }

    return nextState;
  }
};
