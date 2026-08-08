import { CardData, Suit } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type CallBreakAction = "PLACE_BID" | "PLAY_CARD" | "AGENT_AUTO_RESOLVE";

export interface CallBreakState extends UniversalGameState {
  gameType: "CALL_BREAK";
  phase: "BIDDING" | "PLAYING" | "SCORING";
  playerState: { cards: CardData[]; bid: number; tricksWon: number; score: number };
  agentState: { cards: CardData[]; bid: number; tricksWon: number; score: number };
  currentTrick: { card: CardData; owner: "PLAYER" | "AGENT" }[];
  trickLeader: "PLAYER" | "AGENT";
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
  
  // Strict Call Break rule: Must follow suit. Must play higher if possible. Must trump if void.
  getValidMoves: (hand: CardData[], leadCard?: CardData): CardData[] => {
    if (!leadCard) return hand; // Can lead with anything
    
    const leadSuit = leadCard.suit;
    const leadVal = getVal(leadCard.value);
    
    const sameSuit = hand.filter(c => c.suit === leadSuit);
    if (sameSuit.length > 0) {
      const higherSameSuit = sameSuit.filter(c => getVal(c.value) > leadVal);
      // Must play a higher card of the same suit to win, if possible
      return higherSameSuit.length > 0 ? higherSameSuit : sameSuit;
    }
    
    // Void in lead suit: MUST play a spade if you have one
    const spades = hand.filter(c => isSpade(c.suit));
    if (spades.length > 0) {
      return spades;
    }
    
    // Void in lead suit and no spades: play any remaining card
    return hand;
  },

  generateInitialState: (issuerId: string, tier: string): CallBreakState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    
    const playerCards = deck.splice(-13);
    const agentCards = deck.splice(-13);

    // Initial AI Bidding estimation
    let agentBid = 0;
    agentCards.forEach(c => {
      if (c.value === "A") agentBid += 1;
      if (c.value === "K") agentBid += 1;
      if (isSpade(c.suit) && getVal(c.value) >= 10) agentBid += 1;
    });

    return {
      gameType: "CALL_BREAK",
      status: "ACTIVE",
      phase: "BIDDING",
      potTotal: baseStake * 2,
      message: "Place your bid (1-13 tricks).",
      playerState: { cards: playerCards, bid: 0, tricksWon: 0, score: 0 },
      agentState: { cards: agentCards, bid: Math.max(1, Math.min(agentBid, 6)), tricksWon: 0, score: 0 },
      currentTrick: [],
      trickLeader: "PLAYER",
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: CallBreakState, action: CallBreakAction, payload?: any): CallBreakState => {
    let nextState: CallBreakState = JSON.parse(JSON.stringify(state));

    if (!nextState.playerState) nextState.playerState = { cards: [], bid: 0, tricksWon: 0, score: 0 };
    if (!nextState.agentState) nextState.agentState = { cards: [], bid: 3, tricksWon: 0, score: 0 };
    if (!nextState.currentTrick) nextState.currentTrick = [];

    // Helper: Evaluates standard Spades/Call Break trick 
    const resolveTrick = () => {
      const lead = nextState.currentTrick[0];
      const follow = nextState.currentTrick[1];

      const leadVal = getVal(lead.card.value);
      const followVal = getVal(follow.card.value);

      let leadWins = true;
      if (follow.card.suit === lead.card.suit) {
        if (followVal > leadVal) leadWins = false;
      } else if (isSpade(follow.card.suit)) {
        leadWins = false; // Follower trumped the trick
      }

      const trickWinner = leadWins ? lead.owner : follow.owner;
      
      if (trickWinner === "PLAYER") {
        nextState.playerState.tricksWon += 1;
        nextState.trickLeader = "PLAYER";
        nextState.currentTurn = "PLAYER";
        nextState.message = `You won the trick! You have ${nextState.playerState.tricksWon} tricks. Your lead.`;
      } else {
        nextState.agentState.tricksWon += 1;
        nextState.trickLeader = "AGENT";
        nextState.currentTurn = "AGENT";
        nextState.message = `Agent won the trick! Agent has ${nextState.agentState.tricksWon} tricks. Agent's lead.`;
      }

      nextState.currentTrick = [];

      // End of Match Scoring
      if (nextState.playerState.cards.length === 0 && nextState.agentState.cards.length === 0) {
        nextState.phase = "SCORING";
        
        const pTricks = nextState.playerState.tricksWon;
        const pBid = nextState.playerState.bid;
        nextState.playerState.score = pTricks >= pBid ? pBid + ((pTricks - pBid) * 0.1) : -pBid;

        const aTricks = nextState.agentState.tricksWon;
        const aBid = nextState.agentState.bid;
        nextState.agentState.score = aTricks >= aBid ? aBid + ((aTricks - aBid) * 0.1) : -aBid;

        if (nextState.playerState.score > nextState.agentState.score) {
          nextState.status = "PLAYER_WIN";
          nextState.message = `Victory! You scored ${nextState.playerState.score.toFixed(1)} against Agent's ${nextState.agentState.score.toFixed(1)}.`;
        } else {
          nextState.status = "AGENT_WIN";
          nextState.message = `Defeat. Agent scored ${nextState.agentState.score.toFixed(1)} against your ${nextState.playerState.score.toFixed(1)}.`;
        }
      }
    };

    switch (action) {
      case "PLACE_BID":
        if (nextState.phase === "BIDDING") {
          const bidVal = typeof payload === "number" ? payload : payload?.bid ?? 3;
          nextState.playerState.bid = bidVal;
          nextState.phase = "PLAYING";
          nextState.message = `You bid ${bidVal}. Agent bid ${nextState.agentState.bid}. You have the opening lead.`;
        }
        return nextState;

      case "PLAY_CARD":
        if (nextState.phase === "PLAYING" && nextState.currentTurn === "PLAYER") {
          let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
          if (cardIdx < 0 || cardIdx >= nextState.playerState.cards.length) cardIdx = 0;

          const leadCard = nextState.currentTrick.length > 0 ? nextState.currentTrick[0].card : undefined;
          const validMoves = CallBreakEngine.getValidMoves(nextState.playerState.cards, leadCard);
          let selectedCard = nextState.playerState.cards[cardIdx];

          // UI should prevent illegal moves, but fallback to valid card if needed
          if (!validMoves.find(c => c.suit === selectedCard.suit && c.value === selectedCard.value)) {
            selectedCard = validMoves[0];
            cardIdx = nextState.playerState.cards.findIndex(c => c.suit === selectedCard.suit && c.value === selectedCard.value);
          }

          const playedCard = nextState.playerState.cards.splice(cardIdx, 1)[0];
          nextState.currentTrick.push({ card: playedCard, owner: "PLAYER" });

          if (nextState.currentTrick.length === 2) {
            resolveTrick(); // Player followed, resolve trick
          } else {
            nextState.currentTurn = "AGENT"; // Player led, pass turn to Agent
            nextState.message = `You led ${playedCard.value} of ${playedCard.suit}. Agent is deciding...`;
          }
        }
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.phase === "BIDDING") {
          let agentBid = 0;
          nextState.agentState.cards.forEach(c => {
            if (c.value === "A") agentBid += 1;
            if (c.value === "K" && Math.random() > 0.4) agentBid += 1;
            if (isSpade(c.suit) && getVal(c.value) >= 11) agentBid += 1;
          });
          nextState.agentState.bid = Math.max(1, Math.min(agentBid, 8));
          return nextState;
        }

        if (nextState.phase === "PLAYING" && nextState.currentTurn === "AGENT") {
          const leadCard = nextState.currentTrick.length > 0 ? nextState.currentTrick[0].card : undefined;
          const validMoves = CallBreakEngine.getValidMoves(nextState.agentState.cards, leadCard);
          
          validMoves.sort((a, b) => getVal(a.value) - getVal(b.value));
          const chosenCard = validMoves[validMoves.length - 1]; 
          
          const agentCardIdx = nextState.agentState.cards.findIndex(c => c.suit === chosenCard.suit && c.value === chosenCard.value);
          const agentPlayedCard = nextState.agentState.cards.splice(agentCardIdx, 1)[0];

          nextState.currentTrick.push({ card: agentPlayedCard, owner: "AGENT" });

          if (nextState.currentTrick.length === 2) {
            resolveTrick(); // Agent followed, resolve trick
          } else {
            nextState.currentTurn = "PLAYER"; // Agent led, pass turn to Player
            nextState.message = `Agent led ${agentPlayedCard.value} of ${agentPlayedCard.suit}. Your turn.`;
          }
        }
        return nextState;
    }

    return nextState;
  }
};