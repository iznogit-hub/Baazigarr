import { CardData } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type CallBreakAction = "PLACE_BID" | "PLAY_CARD";

export interface CallBreakState extends UniversalGameState {
  gameType: "CALL_BREAK";
  phase: "BIDDING" | "PLAYING";
  playerState: { cards: CardData[]; bid: number; tricksWon: number };
  agentState: { cards: CardData[]; bid: number; tricksWon: number };
  currentTrick: CardData[]; // Cards played in the center
  currentTurn: string;
}

const getVal = (v: string): number => {
  if (v === "A") return 14;
  if (v === "K") return 13;
  if (v === "Q") return 12;
  if (v === "J") return 11;
  return parseInt(v, 10);
};

const isSpade = (s: string) => s === "spades" || s === "♠";

export const CallBreakEngine = {
  generateInitialState: (issuerId: string, tier: string): CallBreakState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    
    // In a 1v1 scenario, deal 13 cards each. 
    const playerCards = deck.splice(-13);
    const agentCards = deck.splice(-13);

    return {
      gameType: "CALL_BREAK",
      status: "ACTIVE",
      phase: "BIDDING",
      potTotal: baseStake * 2,
      message: "Place your bid (1-13).",
      playerState: { cards: playerCards, bid: 0, tricksWon: 0 },
      agentState: { cards: agentCards, bid: 3, tricksWon: 0 }, // Agent defaults to bidding 3
      currentTrick: [],
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: CallBreakState, action: CallBreakAction, payload?: number): CallBreakState => {
    let newState: CallBreakState = JSON.parse(JSON.stringify(state));

    if (action === "PLACE_BID" && newState.phase === "BIDDING" && payload !== undefined) {
      newState.playerState.bid = payload;
      newState.phase = "PLAYING";
      newState.message = `You bid ${payload}. Agent bid ${newState.agentState.bid}. Play a card.`;
    }

    if (action === "PLAY_CARD" && newState.phase === "PLAYING" && payload !== undefined) {
      let cardIdx = payload;
      if (cardIdx < 0 || cardIdx >= newState.playerState.cards.length) cardIdx = 0;

      const playedCard = newState.playerState.cards.splice(cardIdx, 1)[0];
      newState.currentTrick = [playedCard];
      
      // Agent plays a card (prefer matching led suit or playing spade)
      let agentCardIdx = newState.agentState.cards.findIndex(c => c.suit === playedCard.suit);
      if (agentCardIdx === -1) {
        agentCardIdx = newState.agentState.cards.findIndex(c => isSpade(c.suit));
      }
      if (agentCardIdx === -1) {
        agentCardIdx = 0;
      }

      const agentPlayedCard = newState.agentState.cards.splice(agentCardIdx, 1)[0];
      newState.currentTrick.push(agentPlayedCard);
      
      // Evaluate trick winner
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
        // Neither is spade
        if (agentPlayedCard.suit === playedCard.suit) {
          playerWinsTrick = getVal(playedCard.value) > getVal(agentPlayedCard.value);
        } else {
          playerWinsTrick = true; // Agent failed to match led suit or trump
        }
      }

      if (playerWinsTrick) {
        newState.playerState.tricksWon += 1;
        newState.message = `You won the trick with ${playedCard.value} of ${playedCard.suit}!`;
      } else {
        newState.agentState.tricksWon += 1;
        newState.message = `Target won the trick with ${agentPlayedCard.value} of ${agentPlayedCard.suit}!`;
      }
      
      if (newState.playerState.cards.length === 0) {
        const playerMet = newState.playerState.tricksWon >= newState.playerState.bid;
        const agentMet = newState.agentState.tricksWon >= newState.agentState.bid;

        if (playerMet && (!agentMet || newState.playerState.tricksWon >= newState.agentState.tricksWon)) {
          newState.status = "PLAYER_WIN";
          newState.message = `Call Break victory! You won ${newState.playerState.tricksWon}/${newState.playerState.bid} tricks.`;
        } else {
          newState.status = "AGENT_WIN";
          newState.message = `Call Break defeat! You won ${newState.playerState.tricksWon}/${newState.playerState.bid} tricks.`;
        }
      }
    }

    return newState;
  }
};