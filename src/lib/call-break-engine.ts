import { CardData } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type CallBreakAction = "PLACE_BID" | "PLAY_CARD" | "AGENT_AUTO_RESOLVE";

export interface CallBreakState extends UniversalGameState {
  gameType: "CALL_BREAK";
  phase: "BIDDING" | "PLAYING";
  playerState: { cards: CardData[]; bid: number; tricksWon: number };
  agentState: { cards: CardData[]; bid: number; tricksWon: number };
  currentTrick: CardData[];
  currentTurn: string;
}

const getVal = (v: string): number => {
  if (v === "A") return 14;
  if (v === "K") return 13;
  if (v === "Q") return 12;
  if (v === "J") return 11;
  return parseInt(v, 10) || 2;
};

const isSpade = (s: string) => s === "spades" || s === "♠";

export const CallBreakEngine = {
  generateInitialState: (issuerId: string, tier: string): CallBreakState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    
    const playerCards = deck.splice(-13);
    const agentCards = deck.splice(-13);

    return {
      gameType: "CALL_BREAK",
      status: "ACTIVE",
      phase: "BIDDING",
      potTotal: baseStake * 2,
      message: "Place your bid (1-13).",
      playerState: { cards: playerCards, bid: 0, tricksWon: 0 },
      agentState: { cards: agentCards, bid: 3, tricksWon: 0 },
      currentTrick: [],
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: CallBreakState, action: CallBreakAction, payload?: any): CallBreakState => {
    let nextState: CallBreakState = JSON.parse(JSON.stringify(state));

    if (!nextState.playerState) nextState.playerState = { cards: [], bid: 0, tricksWon: 0 };
    if (!nextState.agentState) nextState.agentState = { cards: [], bid: 3, tricksWon: 0 };
    if (!nextState.currentTrick) nextState.currentTrick = [];

    switch (action) {
      case "PLACE_BID":
        if (nextState.phase === "BIDDING") {
          const bidVal = typeof payload === "number" ? payload : payload?.bid ?? 3;
          nextState.playerState.bid = bidVal;
          nextState.phase = "PLAYING";
          nextState.message = `You bid ${bidVal}. Agent bid ${nextState.agentState.bid}. Play a card.`;
        }
        return nextState;

      case "PLAY_CARD":
        if (nextState.phase === "PLAYING") {
          let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
          if (cardIdx < 0 || cardIdx >= nextState.playerState.cards.length) cardIdx = 0;

          if (nextState.playerState.cards.length > 0) {
            const playedCard = nextState.playerState.cards.splice(cardIdx, 1)[0];
            nextState.currentTrick = [playedCard];
            
            let agentCardIdx = nextState.agentState.cards.findIndex(c => c.suit === playedCard.suit);
            if (agentCardIdx === -1) {
              agentCardIdx = nextState.agentState.cards.findIndex(c => isSpade(c.suit));
            }
            if (agentCardIdx === -1) {
              agentCardIdx = 0;
            }

            if (nextState.agentState.cards.length > 0) {
              const agentPlayedCard = nextState.agentState.cards.splice(agentCardIdx, 1)[0];
              nextState.currentTrick.push(agentPlayedCard);
              
              const pIsSpade = isSpade(playedCard.suit);
              const aIsSpade = isSpade(agentPlayedCard.suit);

              let playerWinsTrick = false;
              if (pIsSpade && !aIsSpade) {
                playerWinsTrick = true;
              } else if (!pIsSpade && aIsSpade) {
                playerWinsTrick = false;
              } else if (pIsSpade && aIsSpade) {
                playerWinsTrick = getVal(playedCard.value) > getVal(agentPlayedCard.value);
              } else {
                if (agentPlayedCard.suit === playedCard.suit) {
                  playerWinsTrick = getVal(playedCard.value) > getVal(agentPlayedCard.value);
                } else {
                  playerWinsTrick = true;
                }
              }

              if (playerWinsTrick) {
                nextState.playerState.tricksWon += 1;
                nextState.message = `You won the trick with ${playedCard.value} of ${playedCard.suit}!`;
              } else {
                nextState.agentState.tricksWon += 1;
                nextState.message = `Target won the trick with ${agentPlayedCard.value} of ${agentPlayedCard.suit}!`;
              }
            }
            
            if (nextState.playerState.cards.length === 0) {
              const playerMet = nextState.playerState.tricksWon >= nextState.playerState.bid;
              const agentMet = nextState.agentState.tricksWon >= nextState.agentState.bid;

              if (playerMet && (!agentMet || nextState.playerState.tricksWon >= nextState.agentState.tricksWon)) {
                nextState.status = "PLAYER_WIN";
                nextState.message = `Call Break victory! You won ${nextState.playerState.tricksWon}/${nextState.playerState.bid} tricks.`;
              } else {
                nextState.status = "AGENT_WIN";
                nextState.message = `Call Break defeat! You won ${nextState.playerState.tricksWon}/${nextState.playerState.bid} tricks.`;
              }
            }
          }
        }
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.phase === "BIDDING") {
          nextState.agentState.bid = 3;
          nextState.phase = "PLAYING";
          nextState.message = "Agent bid 3 tricks. Play a card to start!";
        }
        return nextState;
    }

    return nextState;
  }
};