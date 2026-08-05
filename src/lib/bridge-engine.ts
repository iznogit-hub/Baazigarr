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
  return parseInt(v, 10);
};

export const BridgeEngine = {
  generateInitialState: (issuerId: string, tier: string): BridgeState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    
    // Deal 13 cards each for the 1v1 Contract Bridge protocol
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

  processAction: (state: BridgeState, action: BridgeAction, payload?: { level: number; suit: string; cardIndex?: number }): BridgeState => {
    let newState: BridgeState = JSON.parse(JSON.stringify(state));

    if (action === "BID" && newState.phase === "BIDDING" && payload) {
      newState.contract = { level: payload.level, suit: payload.suit };
      newState.phase = "PLAYING";
      newState.message = `Contract set at ${payload.level} ${payload.suit}. Play your card.`;
    }

    if (action === "PLAY_CARD" && newState.phase === "PLAYING" && payload?.cardIndex !== undefined) {
      let idx = payload.cardIndex;
      if (idx < 0 || idx >= newState.playerState.cards.length) idx = 0;

      const playedCard = newState.playerState.cards.splice(idx, 1)[0];
      newState.currentTrick = [playedCard];

      // Agent plays a card from its hand (prefer matching suit or trump)
      let agentIdx = newState.agentState.cards.findIndex(c => c.suit === playedCard.suit);
      if (agentIdx === -1 && newState.contract?.suit) {
        agentIdx = newState.agentState.cards.findIndex(c => c.suit === newState.contract?.suit);
      }
      if (agentIdx === -1) agentIdx = 0;

      const agentCard = newState.agentState.cards.splice(agentIdx, 1)[0];
      newState.currentTrick.push(agentCard);

      // Evaluate trick winner based on card rank & trump suit
      const pVal = getVal(playedCard.value);
      const aVal = getVal(agentCard.value);
      const trumpSuit = newState.contract?.suit;

      let playerWins = false;
      if (playedCard.suit === trumpSuit && agentCard.suit !== trumpSuit) {
        playerWins = true;
      } else if (agentCard.suit === trumpSuit && playedCard.suit !== trumpSuit) {
        playerWins = false;
      } else if (playedCard.suit === agentCard.suit) {
        playerWins = pVal > aVal;
      } else {
        playerWins = true; // Agent failed to match led suit or trump
      }

      if (playerWins) {
        newState.playerState.tricksWon += 1;
        newState.message = `You won the trick! Your tricks: ${newState.playerState.tricksWon}`;
      } else {
        newState.agentState.tricksWon += 1;
        newState.message = `Target won the trick. Agent tricks: ${newState.agentState.tricksWon}`;
      }

      newState.currentTrick = [];

      if (newState.playerState.cards.length === 0) {
        const metContract = newState.playerState.tricksWon >= (newState.contract?.level || 1);
        newState.status = metContract ? "PLAYER_WIN" : "AGENT_WIN";
        newState.message = metContract ? "Contract fulfilled! You win the pot." : "Contract failed. House wins.";
      }
    }

    if (action === "AGENT_AUTO_RESOLVE") {
      if (newState.phase === "BIDDING") {
        newState.contract = { level: 3, suit: "spades" };
        newState.phase = "PLAYING";
        newState.message = "Agent set Contract at 3 Spades. Play a card.";
      }
    }

    return newState;
  }
};