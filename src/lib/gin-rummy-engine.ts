import { CardData, CardValue } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type GinRummyAction = "DRAW_STOCK" | "DRAW_DISCARD" | "DISCARD" | "KNOCK" | "AGENT_AUTO_RESOLVE";

export interface GinRummyState extends UniversalGameState {
  gameType: "GIN_RUMMY";
  phase: "DRAWING" | "DISCARDING" | "SCORING";
  stockPile: CardData[];
  discardPile: CardData[];
  playerState: { hand: CardData[]; isKnocked: boolean; deadwood: number; score: number };
  agentState: { hand: CardData[]; isKnocked: boolean; deadwood: number; score: number };
  currentTurn: string;
}

const getDeadwoodValue = (val: CardValue): number => {
  if (["10", "J", "Q", "K"].includes(val)) return 10;
  if (val === "A") return 1;
  return parseInt(val, 10) || 1;
};

const calculateHandDeadwood = (hand: CardData[]): number => {
  if (!hand || hand.length === 0) return 0;
  // Calculate total unmelded card points
  return hand.reduce((sum, c) => sum + getDeadwoodValue(c.value), 0);
};

export const GinRummyEngine = {
  generateInitialState: (issuerId: string, tier: string): GinRummyState => {
    const deck = BlackjackEngine.generateDeck();
    const pHand = deck.splice(-10);
    const aHand = deck.splice(-10);
    const startDiscard = deck.pop()!;

    return {
      gameType: "GIN_RUMMY",
      status: "ACTIVE",
      phase: "DRAWING",
      potTotal: 1000,
      message: "Draw from stock or discard pile.",
      stockPile: deck,
      discardPile: [startDiscard],
      playerState: { hand: pHand, isKnocked: false, deadwood: calculateHandDeadwood(pHand), score: 0 },
      agentState: { hand: aHand, isKnocked: false, deadwood: calculateHandDeadwood(aHand), score: 0 },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: GinRummyState, action: GinRummyAction, payload?: any): GinRummyState => {
    let nextState: GinRummyState = JSON.parse(JSON.stringify(state));

    if (!nextState.playerState) nextState.playerState = { hand: [], isKnocked: false, deadwood: 0, score: 0 };
    if (!nextState.agentState) nextState.agentState = { hand: [], isKnocked: false, deadwood: 0, score: 0 };

    const resolveKnockOrGin = (knocker: "PLAYER" | "AGENT") => {
      nextState.phase = "SCORING";
      const pDeadwood = calculateHandDeadwood(nextState.playerState.hand);
      const aDeadwood = calculateHandDeadwood(nextState.agentState.hand);

      nextState.playerState.deadwood = pDeadwood;
      nextState.agentState.deadwood = aDeadwood;

      if (knocker === "PLAYER") {
        if (pDeadwood === 0) {
          // GIN! +25 bonus points
          nextState.playerState.score += (aDeadwood + 25);
          nextState.status = "PLAYER_WIN";
          nextState.message = `GIN! Zero deadwood! Won +${aDeadwood + 25} points.`;
        } else if (pDeadwood < aDeadwood) {
          // Successful Knock
          const diff = aDeadwood - pDeadwood;
          nextState.playerState.score += diff;
          nextState.status = "PLAYER_WIN";
          nextState.message = `Knock Successful! Won +${diff} points (Deadwood ${pDeadwood} vs ${aDeadwood}).`;
        } else {
          // Undercut penalty: Agent scores difference + 25 bonus
          const diff = (pDeadwood - aDeadwood) + 25;
          nextState.agentState.score += diff;
          nextState.status = "AGENT_WIN";
          nextState.message = `UNDERCUT! Agent had lower deadwood (${aDeadwood} vs ${pDeadwood}). Agent gains +${diff} pts.`;
        }
      } else {
        if (aDeadwood === 0) {
          nextState.agentState.score += (pDeadwood + 25);
          nextState.status = "AGENT_WIN";
          nextState.message = `Agent achieved GIN! Agent gains +${pDeadwood + 25} points.`;
        } else if (aDeadwood < pDeadwood) {
          const diff = pDeadwood - aDeadwood;
          nextState.agentState.score += diff;
          nextState.status = "AGENT_WIN";
          nextState.message = `Agent Knocked! Agent gains +${diff} points.`;
        } else {
          const diff = (aDeadwood - pDeadwood) + 25;
          nextState.playerState.score += diff;
          nextState.status = "PLAYER_WIN";
          nextState.message = `UNDERCUT! You had lower deadwood than Agent! You gain +${diff} pts.`;
        }
      }
    };

    switch (action) {
      case "DRAW_STOCK":
        if (nextState.currentTurn === "PLAYER" && nextState.stockPile.length > 0) {
          const drawn = nextState.stockPile.pop()!;
          nextState.playerState.hand.push(drawn);
          nextState.phase = "DISCARDING";
          nextState.message = `Drawn ${drawn.value} of ${drawn.suit}. Discard or Knock.`;
        }
        return nextState;

      case "DRAW_DISCARD":
        if (nextState.currentTurn === "PLAYER" && nextState.discardPile.length > 0) {
          const drawn = nextState.discardPile.pop()!;
          nextState.playerState.hand.push(drawn);
          nextState.phase = "DISCARDING";
          nextState.message = `Picked ${drawn.value} of ${drawn.suit} from discard. Discard or Knock.`;
        }
        return nextState;

      case "DISCARD":
        if (nextState.currentTurn === "PLAYER") {
          let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
          if (cardIdx < 0 || cardIdx >= nextState.playerState.hand.length) cardIdx = 0;

          const discarded = nextState.playerState.hand.splice(cardIdx, 1)[0];
          if (discarded) nextState.discardPile.push(discarded);

          nextState.playerState.deadwood = calculateHandDeadwood(nextState.playerState.hand);
          nextState.currentTurn = "AGENT";
          nextState.phase = "DRAWING";
          nextState.message = `Discarded ${discarded?.value}. Agent's turn.`;
        }
        return nextState;

      case "KNOCK":
        if (nextState.currentTurn === "PLAYER") {
          const dw = calculateHandDeadwood(nextState.playerState.hand);
          if (dw > 10) {
            nextState.message = `Cannot Knock! Deadwood is ${dw} pts (must be 10 or less).`;
            return nextState;
          }
          resolveKnockOrGin("PLAYER");
        }
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.currentTurn === "AGENT" && nextState.stockPile.length > 0) {
          const drawn = nextState.stockPile.pop()!;
          nextState.agentState.hand.push(drawn);

          const agentDw = calculateHandDeadwood(nextState.agentState.hand);
          if (agentDw <= 10) {
            resolveKnockOrGin("AGENT");
          } else {
            // ✅ FIX: Discard highest-value card (most deadwood) instead of index 0
            const GIN_WEIGHTS: Record<string, number> = {
              "A": 1, "2": 2, "3": 3, "4": 4, "5": 5, "6": 6,
              "7": 7, "8": 8, "9": 9, "10": 10, "J": 10, "Q": 10, "K": 10
            };
            let highestIdx = 0;
            let highestW = -1;
            nextState.agentState.hand.forEach((c, i) => {
              const w = GIN_WEIGHTS[c.value] ?? 10;
              if (w > highestW) { highestW = w; highestIdx = i; }
            });
            const discarded = nextState.agentState.hand.splice(highestIdx, 1)[0];
            nextState.discardPile.push(discarded);
            nextState.currentTurn = "PLAYER";
            nextState.phase = "DRAWING";
            nextState.message = `Agent drawn & discarded ${discarded.value} of ${discarded.suit}.`;
          }
        }
        return nextState;
    }

    return nextState;
  }
};
