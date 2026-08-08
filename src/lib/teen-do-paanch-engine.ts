import { CardData, Suit } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type TDPAction = "PLAY_CARD" | "SET_TRUMP" | "AGENT_AUTO_RESOLVE";

export interface TDPState extends UniversalGameState {
  gameType: "TEEN_DO_PAANCH";
  trumpSuit: Suit | null;
  currentTrick: CardData[];
  playerState: { cards: CardData[]; tricksWon: number; targetQuota: number };
  agentState: { cards: CardData[]; tricksWon: number; targetQuota: number };
  currentTurn: string;
}

const getVal = (v: string): number => {
  if (v === "A") return 14;
  if (v === "K") return 13;
  if (v === "Q") return 12;
  if (v === "J") return 11;
  return parseInt(v, 10) || 2;
};

export const TDPEngine = {
  generateInitialState: (issuerId: string, tier: string): TDPState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    
    const playerCards = deck.splice(-10);
    const agentCards = deck.splice(-10);

    return {
      gameType: "TEEN_DO_PAANCH",
      status: "ACTIVE",
      potTotal: baseStake * 2,
      message: "Set the Trump suit to begin.",
      trumpSuit: null,
      currentTrick: [],
      playerState: { cards: playerCards, tricksWon: 0, targetQuota: 5 },
      agentState: { cards: agentCards, tricksWon: 0, targetQuota: 3 },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: TDPState, action: TDPAction, payload?: any): TDPState => {
    let nextState: TDPState = JSON.parse(JSON.stringify(state));

    if (!nextState.playerState) nextState.playerState = { cards: [], tricksWon: 0, targetQuota: 5 };
    if (!nextState.agentState) nextState.agentState = { cards: [], tricksWon: 0, targetQuota: 3 };
    if (!nextState.currentTrick) nextState.currentTrick = [];

    switch (action) {
      case "SET_TRUMP":
        if (payload?.suit) {
          nextState.trumpSuit = payload.suit;
          nextState.message = `Trump set to ${payload.suit}. Play your card.`;
        }
        return nextState;

      case "PLAY_CARD":
        let idx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
        if (idx < 0 || idx >= nextState.playerState.cards.length) idx = 0;

        if (nextState.playerState.cards.length > 0) {
          const card = nextState.playerState.cards.splice(idx, 1)[0];
          nextState.currentTrick = [card];
          
          let agentCardIdx = nextState.agentState.cards.findIndex(c => c.suit === card.suit);
          if (agentCardIdx === -1 && nextState.trumpSuit) {
            agentCardIdx = nextState.agentState.cards.findIndex(c => c.suit === nextState.trumpSuit);
          }
          if (agentCardIdx === -1) agentCardIdx = 0;

          if (nextState.agentState.cards.length > 0) {
            const agentCard = nextState.agentState.cards.splice(agentCardIdx, 1)[0];
            nextState.currentTrick.push(agentCard);

            const pVal = getVal(card.value);
            const aVal = getVal(agentCard.value);
            const trump = nextState.trumpSuit;

            let playerWins = false;
            if (card.suit === trump && agentCard.suit !== trump) {
              playerWins = true;
            } else if (agentCard.suit === trump && card.suit !== trump) {
              playerWins = false;
            } else if (card.suit === agentCard.suit) {
              playerWins = pVal > aVal;
            } else {
              playerWins = true;
            }

            if (playerWins) {
              nextState.playerState.tricksWon += 1;
              nextState.message = `You won the trick! (${nextState.playerState.tricksWon}/${nextState.playerState.targetQuota})`;
            } else {
              nextState.agentState.tricksWon += 1;
              nextState.message = `Target won the trick with ${agentCard.value} of ${agentCard.suit}.`;
            }
          }

          nextState.currentTrick = [];

          if (nextState.playerState.cards.length === 0) {
            const metQuota = nextState.playerState.tricksWon >= nextState.playerState.targetQuota;
            nextState.status = metQuota ? "PLAYER_WIN" : "AGENT_WIN";
            nextState.message = metQuota ? "Quota met! You win the match." : "Quota failed. House takes the pot.";
          }
        }
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (!nextState.trumpSuit) {
          nextState.trumpSuit = "hearts";
          nextState.message = "Agent set Trump to Hearts. Play your card.";
        }
        return nextState;
    }

    return nextState;
  }
};