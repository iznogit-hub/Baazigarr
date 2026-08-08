import { CardData, Suit } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type BridgeAction = "BID" | "PLAY_CARD" | "AGENT_AUTO_RESOLVE";

export interface BridgeState extends UniversalGameState {
  gameType: "BRIDGE";
  phase: "BIDDING" | "PLAYING";
  currentTrick: CardData[];
  contract: { suit: string; level: number } | null;
  playerState: { cards: CardData[]; tricksWon: number; bid: number };
  agentState: { cards: CardData[]; tricksWon: number; bid: number };
  currentTurn: string;
}

const getVal = (v: string): number => {
  if (v === "A") return 14;
  if (v === "K") return 13;
  if (v === "Q") return 12;
  if (v === "J") return 11;
  return parseInt(v, 10) || 2;
};

export const BridgeEngine = {
  generateInitialState: (issuerId: string, tier: string): BridgeState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    
    const playerCards = deck.splice(-13);
    const agentCards = deck.splice(-13);

    return {
      gameType: "BRIDGE",
      status: "ACTIVE",
      phase: "BIDDING",
      potTotal: baseStake * 2,
      message: "Place your contract bid.",
      currentTrick: [],
      contract: null,
      playerState: { cards: playerCards, tricksWon: 0, bid: 3 },
      agentState: { cards: agentCards, tricksWon: 0, bid: 2 },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: BridgeState, action: BridgeAction, payload?: any): BridgeState => {
    let nextState: BridgeState = JSON.parse(JSON.stringify(state));

    if (!nextState.playerState) nextState.playerState = { cards: [], tricksWon: 0, bid: 3 };
    if (!nextState.agentState) nextState.agentState = { cards: [], tricksWon: 0, bid: 2 };
    if (!nextState.currentTrick) nextState.currentTrick = [];

    switch (action) {
      case "BID":
        if (nextState.phase === "BIDDING" && payload) {
          nextState.contract = { level: payload.level || 3, suit: payload.suit || "spades" };
          nextState.phase = "PLAYING";
          nextState.message = `Contract set at ${nextState.contract.level} ${nextState.contract.suit}. Play your card.`;
        }
        return nextState;

      case "PLAY_CARD":
        if (nextState.phase === "PLAYING") {
          let idx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
          if (idx < 0 || idx >= nextState.playerState.cards.length) idx = 0;

          if (nextState.playerState.cards.length > 0) {
            const playedCard = nextState.playerState.cards.splice(idx, 1)[0];
            nextState.currentTrick = [playedCard];

            let agentIdx = nextState.agentState.cards.findIndex(c => c.suit === playedCard.suit);
            if (agentIdx === -1 && nextState.contract?.suit) {
              agentIdx = nextState.agentState.cards.findIndex(c => c.suit === nextState.contract?.suit);
            }
            if (agentIdx === -1) agentIdx = 0;

            if (nextState.agentState.cards.length > 0) {
              const agentCard = nextState.agentState.cards.splice(agentIdx, 1)[0];
              nextState.currentTrick.push(agentCard);

              const pVal = getVal(playedCard.value);
              const aVal = getVal(agentCard.value);
              const trumpSuit = nextState.contract?.suit;

              let playerWins = false;
              if (playedCard.suit === trumpSuit && agentCard.suit !== trumpSuit) {
                playerWins = true;
              } else if (agentCard.suit === trumpSuit && playedCard.suit !== trumpSuit) {
                playerWins = false;
              } else if (playedCard.suit === agentCard.suit) {
                playerWins = pVal > aVal;
              } else {
                playerWins = true;
              }

              if (playerWins) {
                nextState.playerState.tricksWon += 1;
                nextState.message = `You won the trick! Your tricks: ${nextState.playerState.tricksWon}`;
              } else {
                nextState.agentState.tricksWon += 1;
                nextState.message = `Target won the trick. Agent tricks: ${nextState.agentState.tricksWon}`;
              }
            }

            nextState.currentTrick = [];

            if (nextState.playerState.cards.length === 0) {
              const metContract = nextState.playerState.tricksWon >= (nextState.contract?.level || 1);
              nextState.status = metContract ? "PLAYER_WIN" : "AGENT_WIN";
              nextState.message = metContract ? "Contract fulfilled! You win the pot." : "Contract failed. House wins.";
            }
          }
        }
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.phase === "BIDDING") {
          nextState.contract = { level: 3, suit: "spades" };
          nextState.phase = "PLAYING";
          nextState.message = "Agent set Contract at 3 Spades. Play a card.";
        }
        return nextState;
    }

    return nextState;
  }
};