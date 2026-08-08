import { CardData } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type CasinoAction = "TRAIL" | "PAIR" | "COMBINE" | "BUILD" | "AGENT_AUTO_RESOLVE";

export interface CasinoState extends UniversalGameState {
  gameType: "CASINO";
  tableCards: CardData[];
  builds: { owner: string; cards: CardData[]; targetValue: number }[];
  remainingDeck: CardData[];
  playerState: { cards: CardData[]; captured: CardData[]; spadesCount: number; points: number };
  agentState: { cards: CardData[]; captured: CardData[]; spadesCount: number; points: number };
  lastCaptureBy: string | null;
  currentTurn: string;
}

const getVal = (v: string): number => {
  if (v === "A") return 1;
  if (v === "K") return 13;
  if (v === "Q") return 12;
  if (v === "J") return 11;
  return parseInt(v, 10) || 1;
};

// Calculate Casino point scoring for captured cards
const calculateCasinoPoints = (captured: CardData[], sweepsCount: number): { points: number; spades: number } => {
  let pts = sweepsCount;
  let spades = 0;

  captured.forEach(c => {
    if (c.suit === "spades") spades += 1;
    if (c.suit === "diamonds" && c.value === "10") pts += 2; // Big Casino = 2 pts
    if (c.suit === "spades" && c.value === "2") pts += 1;    // Little Casino = 1 pt
    if (c.value === "A") pts += 1;                          // Aces = 1 pt each
  });

  return { points: pts, spades };
};

export const CasinoEngine = {
  generateInitialState: (issuerId: string, tier: string): CasinoState => {
    const deck = BlackjackEngine.generateDeck();
    const tableCards = deck.splice(-4);
    const pCards = deck.splice(-4);
    const aCards = deck.splice(-4);

    return {
      gameType: "CASINO",
      status: "ACTIVE",
      potTotal: 500,
      message: "Trail, Pair, Combine, or Build.",
      tableCards: tableCards,
      builds: [],
      remainingDeck: deck,
      playerState: { cards: pCards, captured: [], spadesCount: 0, points: 0 },
      agentState: { cards: aCards, captured: [], spadesCount: 0, points: 0 },
      lastCaptureBy: null,
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: CasinoState, action: CasinoAction, payload?: any): CasinoState => {
    let nextState: CasinoState = JSON.parse(JSON.stringify(state));

    if (!nextState.playerState) nextState.playerState = { cards: [], captured: [], spadesCount: 0, points: 0 };
    if (!nextState.agentState) nextState.agentState = { cards: [], captured: [], spadesCount: 0, points: 0 };
    if (!nextState.tableCards) nextState.tableCards = [];

    const checkRefill = () => {
      if (nextState.playerState.cards.length === 0 && nextState.agentState.cards.length === 0) {
        if (nextState.remainingDeck.length >= 8) {
          nextState.playerState.cards = nextState.remainingDeck.splice(-4);
          nextState.agentState.cards = nextState.remainingDeck.splice(-4);
          nextState.message = "4 cards dealt to each player.";
        } else {
          // Final Tally
          if (nextState.lastCaptureBy === "PLAYER") {
            nextState.playerState.captured.push(...nextState.tableCards);
          } else if (nextState.lastCaptureBy === "AGENT") {
            nextState.agentState.captured.push(...nextState.tableCards);
          }
          nextState.tableCards = [];

          const pScore = calculateCasinoPoints(nextState.playerState.captured, 0);
          const aScore = calculateCasinoPoints(nextState.agentState.captured, 0);

          let pPts = pScore.points + (nextState.playerState.captured.length > nextState.agentState.captured.length ? 3 : 0);
          pPts += (pScore.spades > aScore.spades ? 2 : 0);

          let aPts = aScore.points + (nextState.agentState.captured.length > nextState.playerState.captured.length ? 3 : 0);
          aPts += (aScore.spades > pScore.spades ? 2 : 0);

          nextState.playerState.points = pPts;
          nextState.agentState.points = aPts;

          if (pPts >= aPts) {
            nextState.status = "PLAYER_WIN";
            nextState.message = `VICTORY! You scored ${pPts} pts against House's ${aPts} pts.`;
          } else {
            nextState.status = "AGENT_WIN";
            nextState.message = `DEFEAT. House scored ${aPts} pts against your ${pPts} pts.`;
          }
        }
      }
    };

    switch (action) {
      case "TRAIL":
        if (nextState.currentTurn === "PLAYER") {
          let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
          if (cardIdx < 0 || cardIdx >= nextState.playerState.cards.length) cardIdx = 0;

          const card = nextState.playerState.cards.splice(cardIdx, 1)[0];
          if (card) nextState.tableCards.push(card);

          nextState.currentTurn = "AGENT";
          nextState.message = `You trailed ${card?.value} of ${card?.suit}. Agent's turn.`;
          checkRefill();
        }
        return nextState;

      case "PAIR":
      case "COMBINE":
        if (nextState.currentTurn === "PLAYER") {
          let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
          if (cardIdx < 0 || cardIdx >= nextState.playerState.cards.length) cardIdx = 0;

          const card = nextState.playerState.cards.splice(cardIdx, 1)[0];
          if (card) {
            const playedVal = getVal(card.value);
            const matchingIdx = nextState.tableCards.findIndex(tc => getVal(tc.value) === playedVal);

            if (matchingIdx !== -1) {
              const capturedCard = nextState.tableCards.splice(matchingIdx, 1)[0];
              nextState.playerState.captured.push(card, capturedCard);
              nextState.lastCaptureBy = "PLAYER";
              nextState.message = `Captured ${capturedCard.value} of ${capturedCard.suit}!`;
            } else {
              nextState.tableCards.push(card);
              nextState.message = `No match on table. Trailed ${card.value}.`;
            }
          }

          nextState.currentTurn = "AGENT";
          checkRefill();
        }
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.currentTurn === "AGENT" && nextState.agentState.cards.length > 0) {
          const card = nextState.agentState.cards.splice(0, 1)[0];
          const playedVal = getVal(card.value);
          const matchingIdx = nextState.tableCards.findIndex(tc => getVal(tc.value) === playedVal);

          if (matchingIdx !== -1) {
            const capturedCard = nextState.tableCards.splice(matchingIdx, 1)[0];
            nextState.agentState.captured.push(card, capturedCard);
            nextState.lastCaptureBy = "AGENT";
            nextState.message = `Agent captured ${capturedCard.value} of ${capturedCard.suit}!`;
          } else {
            nextState.tableCards.push(card);
            nextState.message = `Agent trailed ${card.value} of ${card.suit}.`;
          }

          nextState.currentTurn = "PLAYER";
          checkRefill();
        }
        return nextState;
    }

    return nextState;
  }
};
