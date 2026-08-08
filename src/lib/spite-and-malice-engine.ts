import { CardData } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type SpiteAction = "PLAY_TO_CENTER" | "DISCARD_TO_SIDE" | "AGENT_AUTO_RESOLVE";

export interface SpiteAndMaliceState extends UniversalGameState {
  gameType: "SPITE_AND_MALICE";
  sharedStock: CardData[];
  centerStacks: CardData[][];
  playerState: { hand: CardData[]; payOffPile: CardData[]; sideStacks: CardData[][] };
  agentState: { hand: CardData[]; payOffPile: CardData[]; sideStacks: CardData[][] };
  currentTurn: string;
}

const getVal = (v: string): number => {
  if (v === "A") return 1;
  if (v === "K") return 13; // Wild King
  if (v === "Q") return 12;
  if (v === "J") return 11;
  return parseInt(v, 10) || 1;
};

export const SpiteAndMaliceEngine = {
  generateInitialState: (issuerId: string, tier: string): SpiteAndMaliceState => {
    const doubleDeck = [...BlackjackEngine.generateDeck(), ...BlackjackEngine.generateDeck()];
    
    const pHand = doubleDeck.splice(-5);
    const pPayoff = doubleDeck.splice(-20);
    
    const aHand = doubleDeck.splice(-5);
    const aPayoff = doubleDeck.splice(-20);

    return {
      gameType: "SPITE_AND_MALICE",
      status: "ACTIVE",
      potTotal: 2000,
      message: "Empty your pay-off pile to win.",
      sharedStock: doubleDeck,
      centerStacks: [[], [], [], []],
      playerState: { hand: pHand, payOffPile: pPayoff, sideStacks: [[], [], [], []] },
      agentState: { hand: aHand, payOffPile: aPayoff, sideStacks: [[], [], [], []] },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: SpiteAndMaliceState, action: SpiteAction, payload?: any): SpiteAndMaliceState => {
    let nextState: SpiteAndMaliceState = JSON.parse(JSON.stringify(state));

    if (!nextState.playerState) nextState.playerState = { hand: [], payOffPile: [], sideStacks: [[], [], [], []] };
    if (!nextState.agentState) nextState.agentState = { hand: [], payOffPile: [], sideStacks: [[], [], [], []] };
    if (!nextState.centerStacks) nextState.centerStacks = [[], [], [], []];

    const checkWinCondition = () => {
      if (nextState.playerState.payOffPile.length === 0) {
        nextState.status = "PLAYER_WIN";
        nextState.message = "VICTORY! Emptied your pay-off pile!";
      } else if (nextState.agentState.payOffPile.length === 0) {
        nextState.status = "AGENT_WIN";
        nextState.message = "DEFEAT. Agent emptied their pay-off pile!";
      }
    };

    switch (action) {
      case "PLAY_TO_CENTER":
        if (nextState.currentTurn === "PLAYER" && nextState.playerState.hand.length > 0) {
          let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
          let stackIdx = payload?.stackIndex ?? 0;

          if (cardIdx < 0 || cardIdx >= nextState.playerState.hand.length) cardIdx = 0;
          if (stackIdx < 0 || stackIdx >= 4) stackIdx = 0;

          const card = nextState.playerState.hand.splice(cardIdx, 1)[0];
          if (card) {
            nextState.centerStacks[stackIdx].push(card);
            nextState.message = `Played ${card.value} of ${card.suit} to center stack #${stackIdx + 1}.`;
            
            // Refill center stack if completed up to Queen (12 cards)
            if (nextState.centerStacks[stackIdx].length >= 12) {
              nextState.centerStacks[stackIdx] = [];
              nextState.message += " Stack cleared!";
            }
          }
          checkWinCondition();
        }
        return nextState;

      case "DISCARD_TO_SIDE":
        if (nextState.currentTurn === "PLAYER") {
          let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
          let sideIdx = payload?.sideIndex ?? 0;

          if (cardIdx < 0 || cardIdx >= nextState.playerState.hand.length) cardIdx = 0;
          if (sideIdx < 0 || sideIdx >= 4) sideIdx = 0;

          const card = nextState.playerState.hand.splice(cardIdx, 1)[0];
          if (card) {
            nextState.playerState.sideStacks[sideIdx].push(card);
          }

          // Discarding to side stack ends turn
          nextState.currentTurn = "AGENT";
          nextState.message = "Discarded to side stack. Agent's turn.";

          // Refill player hand to 5 cards if stock remains
          while (nextState.playerState.hand.length < 5 && nextState.sharedStock.length > 0) {
            nextState.playerState.hand.push(nextState.sharedStock.pop()!);
          }
        }
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.currentTurn === "AGENT") {
          if (nextState.agentState.hand.length > 0) {
            const card = nextState.agentState.hand.splice(0, 1)[0];
            nextState.agentState.sideStacks[0].push(card);
            nextState.message = `Agent discarded ${card.value} of ${card.suit} to side stack.`;
          }

          // Refill agent hand to 5 cards if stock remains
          while (nextState.agentState.hand.length < 5 && nextState.sharedStock.length > 0) {
            nextState.agentState.hand.push(nextState.sharedStock.pop()!);
          }

          nextState.currentTurn = "PLAYER";
          checkWinCondition();
        }
        return nextState;
    }

    return nextState;
  }
};
