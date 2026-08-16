import { CardData, Suit } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type CanastaAction = "DRAW_STOCK" | "TAKE_DISCARD_PILE" | "MELD_CARDS" | "DISCARD" | "AGENT_AUTO_RESOLVE";

export interface CanastaState extends UniversalGameState {
  gameType: "CANASTA";
  phase: "DRAWING" | "MELDING" | "DISCARDING" | "SCORING";
  stockPile: CardData[];
  discardPile: CardData[];
  isFrozen: boolean;
  playerState: { hand: CardData[]; melds: CardData[][]; score: number; redThreesCount: number };
  agentState: { hand: CardData[]; melds: CardData[][]; score: number; redThreesCount: number };
  currentTurn: string;
}

export const CanastaEngine = {
  generateInitialState: (issuerId: string, tier: string): CanastaState => {
    // Canasta uses two full decks plus jokers (108 cards total)
    const deck = [...BlackjackEngine.generateDeck(), ...BlackjackEngine.generateDeck()];
    const pHand = deck.splice(-15);
    const aHand = deck.splice(-15);

    // Auto-detect Red Threes in player initial hand
    const pRedThrees = pHand.filter(c => c.value === "3" && (c.suit === "hearts" || c.suit === "diamonds")).length;
    const aRedThrees = aHand.filter(c => c.value === "3" && (c.suit === "hearts" || c.suit === "diamonds")).length;

    return {
      gameType: "CANASTA",
      status: "ACTIVE",
      phase: "DRAWING",
      potTotal: 3000,
      message: "Draw from the stock or pick up the discard pile.",
      stockPile: deck,
      discardPile: [],
      isFrozen: false,
      playerState: { hand: pHand, melds: [], score: pRedThrees * 100, redThreesCount: pRedThrees },
      agentState: { hand: aHand, melds: [], score: aRedThrees * 100, redThreesCount: aRedThrees },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: CanastaState, action: CanastaAction, payload?: any): CanastaState => {
    let nextState: CanastaState = JSON.parse(JSON.stringify(state));

    if (!nextState.playerState) nextState.playerState = { hand: [], melds: [], score: 0, redThreesCount: 0 };
    if (!nextState.agentState) nextState.agentState = { hand: [], melds: [], score: 0, redThreesCount: 0 };
    if (!nextState.stockPile) nextState.stockPile = BlackjackEngine.generateDeck();

    const checkWinCondition = () => {
      if (nextState.playerState.score >= 5000) {
        nextState.phase = "SCORING";
        nextState.status = "PLAYER_WIN";
        nextState.message = `CANASTA VICTORY! Reached ${nextState.playerState.score} points!`;
      } else if (nextState.agentState.score >= 5000) {
        nextState.phase = "SCORING";
        nextState.status = "AGENT_WIN";
        nextState.message = `CANASTA DEFEAT! Agent reached ${nextState.agentState.score} points!`;
      }
    };

    switch (action) {
      case "DRAW_STOCK":
        if (nextState.currentTurn === "PLAYER" && nextState.stockPile.length > 0) {
          const drawn = nextState.stockPile.pop()!;
          nextState.playerState.hand.push(drawn);

          if (drawn.value === "3" && (drawn.suit === "hearts" || drawn.suit === "diamonds")) {
            nextState.playerState.redThreesCount += 1;
            nextState.playerState.score += 100; // Red Three bonus = +100 pts
            nextState.message = `Drawn Red Three bonus! (+100 pts).`;
          } else {
            nextState.message = `Drawn ${drawn.value} of ${drawn.suit}. Meld or Discard.`;
          }
          nextState.phase = "DISCARDING";
        }
        return nextState;

      case "TAKE_DISCARD_PILE":
        if (nextState.currentTurn === "PLAYER" && nextState.discardPile.length > 0 && !nextState.isFrozen) {
          const pile = nextState.discardPile.splice(0);
          nextState.playerState.hand.push(...pile);
          nextState.phase = "DISCARDING";
          nextState.message = `Picked up discard pile (${pile.length} cards).`;
        }
        return nextState;

      case "MELD_CARDS":
        if (nextState.currentTurn === "PLAYER" && nextState.playerState.hand.length >= 3) {
          const indices: number[] = payload?.cardIndices || [0, 1, 2];
          const melded = indices.map(i => nextState.playerState.hand[i]).filter(Boolean);

          if (melded.length >= 3) {
            nextState.playerState.hand = nextState.playerState.hand.filter((_, i) => !indices.includes(i));
            nextState.playerState.melds.push(melded);

            // Canasta scoring (7-card meld)
            if (melded.length >= 7) {
              const isNatural = melded.every(c => c.value !== "2" && c.value !== "A");
              const bonus = isNatural ? 500 : 300; // Natural = 500, Mixed = 300
              nextState.playerState.score += bonus;
              nextState.message = `CANASTA MELD! ${isNatural ? "Natural (500 pts)" : "Mixed (300 pts)"}`;
            } else {
              nextState.playerState.score += 100;
              nextState.message = `Melded ${melded.length} cards. (+100 pts).`;
            }
            checkWinCondition();
          }
        }
        return nextState;

      case "DISCARD":
        if (nextState.currentTurn === "PLAYER") {
          let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
          if (cardIdx < 0 || cardIdx >= nextState.playerState.hand.length) cardIdx = 0;

          const discarded = nextState.playerState.hand.splice(cardIdx, 1)[0];
          if (discarded) {
            nextState.discardPile.push(discarded);
            if (discarded.value === "2" || discarded.value === "3") nextState.isFrozen = true;
          }

          nextState.currentTurn = "AGENT";
          nextState.phase = "DRAWING";
          nextState.message = `Discarded ${discarded?.value}. Agent's turn.`;

          if (nextState.playerState.hand.length === 0) {
            nextState.playerState.score += 100; // Going out bonus
            checkWinCondition();
          }
        }
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.currentTurn === "AGENT" && nextState.stockPile.length > 0) {
          const drawn = nextState.stockPile.pop()!;
          nextState.agentState.hand.push(drawn);

          // ✅ FIX: Try to meld groups of 3+ same-value cards before discarding
          const valCounts: Record<string, number[]> = {};
          nextState.agentState.hand.forEach((c: any, i: number) => {
            if (!valCounts[c.value]) valCounts[c.value] = [];
            valCounts[c.value].push(i);
          });
          let meldedCount = 0;
          for (const [val, indices] of Object.entries(valCounts)) {
            if (indices.length >= 3) {
              // Add to agent melds
              if (!nextState.agentState.melds || !Array.isArray(nextState.agentState.melds)) nextState.agentState.melds = [];
              const toMeld = indices.slice(0, indices.length).map(i => nextState.agentState.hand[i]);
              nextState.agentState.melds.push(toMeld);
              // Remove melded cards from hand (in reverse index order)
              indices.slice().reverse().forEach((i: number) => nextState.agentState.hand.splice(i, 1));
              meldedCount += toMeld.length;
              break; // One meld per turn
            }
          }

          if (nextState.agentState.hand.length > 0) {
            // Discard lowest-value non-wild card
            const W: Record<string, number> = { "2":2,"3":3,"4":4,"5":5,"6":6,"7":7,"8":8,"9":9,"10":10,"J":11,"Q":12,"K":13,"A":14 };
            let lowestIdx = 0;
            let lowestW = Infinity;
            nextState.agentState.hand.forEach((c: any, i: number) => {
              const w = W[c.value] ?? 2;
              if (w < lowestW) { lowestW = w; lowestIdx = i; }
            });
            const discarded = nextState.agentState.hand.splice(lowestIdx, 1)[0];
            nextState.discardPile.push(discarded);
            nextState.message = meldedCount > 0
              ? `Agent melded ${meldedCount} cards & discarded ${discarded.value} of ${discarded.suit}.`
              : `Agent drawn & discarded ${discarded.value} of ${discarded.suit}.`;
          }

          nextState.currentTurn = "PLAYER";
          nextState.phase = "DRAWING";

          if (nextState.agentState.hand.length === 0) {
            nextState.agentState.score += 100;
            checkWinCondition();
          }
        }
        return nextState;
    }

    return nextState;
  }
};
