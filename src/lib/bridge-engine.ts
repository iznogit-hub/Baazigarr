import { CardData, Suit } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type BridgePlayer = "SOUTH" | "WEST" | "NORTH" | "EAST";
export type BidSuit = "clubs" | "diamonds" | "hearts" | "spades" | "NT";
export type BridgeAction = "BID" | "PLAY_CARD" | "AGENT_AUTO_RESOLVE";

export interface BidCall {
  type: "PASS" | "BID" | "DOUBLE" | "REDOUBLE";
  level?: number;
  suit?: BidSuit;
}

export interface BridgeState extends UniversalGameState {
  gameType: "BRIDGE";
  phase: "AUCTION" | "PLAYING" | "SCORING";
  hands: Record<BridgePlayer, CardData[]>;
  auction: {
    history: { bidder: BridgePlayer; call: BidCall }[];
    highestBid: { level: number; suit: BidSuit; bidder: BridgePlayer } | null;
    consecutivePasses: number;
  };
  contract: {
    level: number;
    suit: BidSuit;
    declarer: BridgePlayer;
    dummy: BridgePlayer;
  } | null;
  play: {
    currentTrick: { player: BridgePlayer; card: CardData }[];
    trickLeader: BridgePlayer;
    tricksWon: { NS: number; EW: number };
  };
  currentTurn: BridgePlayer;
  playerState: { cards: CardData[]; tricksWon: number };
  agentState: { cards: CardData[]; tricksWon: number };
}

// Order of play
const ROTATION: BridgePlayer[] = ["SOUTH", "WEST", "NORTH", "EAST"];
const getNextTurn = (current: BridgePlayer) => ROTATION[(ROTATION.indexOf(current) + 1) % 4];
const getPartner = (player: BridgePlayer) => ROTATION[(ROTATION.indexOf(player) + 2) % 4];

// Suit rankings for the Auction (Clubs = lowest, NT = highest)
const SUIT_RANK: Record<BidSuit, number> = { clubs: 1, diamonds: 2, hearts: 3, spades: 4, NT: 5 };

const getVal = (v: string): number => {
  if (v === "A") return 14;
  if (v === "K") return 13;
  if (v === "Q") return 12;
  if (v === "J") return 11;
  return parseInt(v, 10) || 2;
};

// Calculate High Card Points (HCP) for AI Bidding
const calculateHCP = (hand: CardData[]): number => {
  return hand.reduce((sum, card) => {
    if (card.value === "A") return sum + 4;
    if (card.value === "K") return sum + 3;
    if (card.value === "Q") return sum + 2;
    if (card.value === "J") return sum + 1;
    return sum;
  }, 0);
};

// Enforce strict following of the lead suit
const getValidBridgeMoves = (hand: CardData[], leadCard?: CardData): CardData[] => {
  if (!leadCard || !hand || hand.length === 0) return hand || [];
  const sameSuit = hand.filter(c => c.suit === leadCard.suit);
  return sameSuit.length > 0 ? sameSuit : hand; 
};

export const BridgeEngine = {
  generateInitialState: (issuerId: string, tier: string): BridgeState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();

    const southCards = deck.splice(-13);
    const westCards = deck.splice(-13);
    const northCards = deck.splice(-13);
    const eastCards = deck.splice(-13);

    return {
      gameType: "BRIDGE",
      status: "ACTIVE",
      phase: "AUCTION",
      potTotal: baseStake * 4,
      message: "The Auction begins. Place your bid or pass.",
      hands: {
        SOUTH: southCards,
        WEST: westCards,
        NORTH: northCards,
        EAST: eastCards
      },
      auction: { history: [], highestBid: null, consecutivePasses: 0 },
      contract: null,
      play: { currentTrick: [], trickLeader: "SOUTH", tricksWon: { NS: 0, EW: 0 } },
      currentTurn: "SOUTH",
      player1: issuerId,
      playerState: { cards: southCards, tricksWon: 0 },
      agentState: { cards: westCards, tricksWon: 0 }
    };
  },

  processAction: (state: BridgeState, action: BridgeAction, payload?: any): BridgeState => {
    let nextState: BridgeState = JSON.parse(JSON.stringify(state));

    if (!nextState.hands) {
      const deck = BlackjackEngine.generateDeck();
      nextState.hands = {
        SOUTH: deck.splice(-13),
        WEST: deck.splice(-13),
        NORTH: deck.splice(-13),
        EAST: deck.splice(-13)
      };
    }
    if (!nextState.playerState) nextState.playerState = { cards: nextState.hands.SOUTH || [], tricksWon: 0 };
    if (!nextState.agentState) nextState.agentState = { cards: nextState.hands.WEST || [], tricksWon: 0 };

    const resolveTrick = () => {
      const trick = nextState.play.currentTrick;
      const leadCard = trick[0].card;
      const trumpSuit = nextState.contract?.suit;

      let winningPlay = trick[0];
      
      for (let i = 1; i < trick.length; i++) {
        const play = trick[i];
        const isNewTrump = trumpSuit && trumpSuit !== "NT" && play.card.suit === trumpSuit && winningPlay.card.suit !== trumpSuit;
        const isHigherTrump = trumpSuit && trumpSuit !== "NT" && play.card.suit === trumpSuit && winningPlay.card.suit === trumpSuit && getVal(play.card.value) > getVal(winningPlay.card.value);
        const isHigherLead = play.card.suit === leadCard.suit && winningPlay.card.suit === leadCard.suit && getVal(play.card.value) > getVal(winningPlay.card.value);

        if (isNewTrump || isHigherTrump || isHigherLead) {
          winningPlay = play;
        }
      }

      if (winningPlay.player === "NORTH" || winningPlay.player === "SOUTH") {
        nextState.play.tricksWon.NS += 1;
        nextState.playerState.tricksWon = nextState.play.tricksWon.NS;
      } else {
        nextState.play.tricksWon.EW += 1;
        nextState.agentState.tricksWon = nextState.play.tricksWon.EW;
      }

      nextState.play.trickLeader = winningPlay.player;
      nextState.currentTurn = winningPlay.player;
      nextState.play.currentTrick = [];
      nextState.message = `${winningPlay.player} won the trick!`;

      // Match End Logic (13 Tricks Played)
      if (nextState.hands.SOUTH.length === 0 && nextState.hands.WEST.length === 0) {
        nextState.phase = "SCORING";
        const contract = nextState.contract!;
        const requiredTricks = contract.level + 6;
        const declarerTeam = (contract.declarer === "NORTH" || contract.declarer === "SOUTH") ? "NS" : "EW";
        const tricksWon = declarerTeam === "NS" ? nextState.play.tricksWon.NS : nextState.play.tricksWon.EW;

        if (tricksWon >= requiredTricks) {
          nextState.status = declarerTeam === "NS" ? "PLAYER_WIN" : "AGENT_WIN";
          nextState.message = `${declarerTeam} made the contract of ${contract.level} ${contract.suit}!`;
        } else {
          nextState.status = declarerTeam === "NS" ? "AGENT_WIN" : "PLAYER_WIN";
          nextState.message = `${declarerTeam} failed the contract (down ${requiredTricks - tricksWon}).`;
        }
      }
    };

    switch (action) {
      case "BID":
        if (nextState.phase === "AUCTION") {
          const call: BidCall = typeof payload === "object" && payload?.type ? payload : { type: "BID", level: payload?.level || 1, suit: payload?.suit || "spades" };
          
          if (call.type === "PASS") {
            nextState.auction.consecutivePasses += 1;
            nextState.auction.history.push({ bidder: nextState.currentTurn, call });
            nextState.message = `${nextState.currentTurn} passes.`;
          } else if (call.type === "BID" && call.level && call.suit) {
            const currentHighest = nextState.auction.highestBid;
            let isValid = true;
            if (currentHighest) {
              if (call.level < currentHighest.level) isValid = false;
              if (call.level === currentHighest.level && SUIT_RANK[call.suit] <= SUIT_RANK[currentHighest.suit]) isValid = false;
            }

            if (!isValid) {
              nextState.message = "Bid must be higher than the current contract.";
              return nextState;
            }

            nextState.auction.highestBid = { level: call.level, suit: call.suit, bidder: nextState.currentTurn };
            nextState.auction.consecutivePasses = 0;
            nextState.auction.history.push({ bidder: nextState.currentTurn, call });
            nextState.message = `${nextState.currentTurn} bids ${call.level} ${call.suit}.`;
          }

          if (nextState.auction.consecutivePasses === 3 && nextState.auction.highestBid) {
            const finalBid = nextState.auction.highestBid;
            const team = (finalBid.bidder === "NORTH" || finalBid.bidder === "SOUTH") ? ["NORTH", "SOUTH"] : ["EAST", "WEST"];
            const declarerHistory = nextState.auction.history.find(h => team.includes(h.bidder) && h.call.suit === finalBid.suit);
            const declarer = declarerHistory ? declarerHistory.bidder : finalBid.bidder;
            
            nextState.contract = {
              level: finalBid.level,
              suit: finalBid.suit,
              declarer: declarer,
              dummy: getPartner(declarer)
            };

            nextState.phase = "PLAYING";
            nextState.currentTurn = getNextTurn(declarer); // LHO leads
            nextState.play.trickLeader = nextState.currentTurn;
            nextState.message = `Contract is ${finalBid.level} ${finalBid.suit} by ${declarer}. ${nextState.currentTurn} to lead.`;
            return nextState;
          } else if (nextState.auction.consecutivePasses === 4) {
            nextState.status = "DRAW";
            nextState.message = "Passed out. Redeal required.";
            return nextState;
          }

          nextState.currentTurn = getNextTurn(nextState.currentTurn);
        }
        return nextState;

      case "PLAY_CARD":
        if (nextState.phase === "PLAYING") {
          const actingPlayer = nextState.currentTurn;
          if (actingPlayer !== "SOUTH" && actingPlayer !== "NORTH") return nextState;
          if (actingPlayer === "NORTH" && nextState.contract?.dummy !== "NORTH") return nextState;

          let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
          const hand = nextState.hands[actingPlayer];
          if (!hand || hand.length === 0) return nextState;

          if (cardIdx < 0 || cardIdx >= hand.length) cardIdx = 0;

          const leadCard = nextState.play.currentTrick.length > 0 ? nextState.play.currentTrick[0].card : undefined;
          const validMoves = getValidBridgeMoves(hand, leadCard);
          let selectedCard = hand[cardIdx];

          if (!validMoves.find(c => c.suit === selectedCard.suit && c.value === selectedCard.value)) {
            selectedCard = validMoves[0];
            cardIdx = hand.findIndex(c => c.suit === selectedCard.suit && c.value === selectedCard.value);
          }

          const playedCard = hand.splice(cardIdx, 1)[0];
          nextState.play.currentTrick.push({ player: actingPlayer, card: playedCard });

          if (nextState.play.currentTrick.length === 4) {
            resolveTrick();
          } else {
            nextState.currentTurn = getNextTurn(actingPlayer);
          }
        }
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        const agent = nextState.currentTurn;
        if (agent === "SOUTH") return nextState;
        
        if (agent === "NORTH" && nextState.contract?.dummy === "NORTH") return nextState; 

        if (nextState.phase === "AUCTION") {
          const hcp = calculateHCP(nextState.hands[agent]);
          if (hcp >= 12 && !nextState.auction.highestBid) {
            nextState.auction.highestBid = { level: 1, suit: "spades", bidder: agent };
            nextState.auction.consecutivePasses = 0;
            nextState.auction.history.push({ bidder: agent, call: { type: "BID", level: 1, suit: "spades" } });
            nextState.message = `${agent} opens 1 Spades.`;
          } else {
            nextState.auction.consecutivePasses += 1;
            nextState.auction.history.push({ bidder: agent, call: { type: "PASS" } });
            nextState.message = `${agent} passes.`;
          }

          if (nextState.auction.consecutivePasses === 3 && nextState.auction.highestBid) {
            const finalBid = nextState.auction.highestBid;
            const team = (finalBid.bidder === "NORTH" || finalBid.bidder === "SOUTH") ? ["NORTH", "SOUTH"] : ["EAST", "WEST"];
            const declarerHistory = nextState.auction.history.find(h => team.includes(h.bidder) && h.call.suit === finalBid.suit);
            const declarer = declarerHistory ? declarerHistory.bidder : finalBid.bidder;
            
            nextState.contract = { level: finalBid.level, suit: finalBid.suit, declarer: declarer, dummy: getPartner(declarer) };
            nextState.phase = "PLAYING";
            nextState.currentTurn = getNextTurn(declarer);
            nextState.play.trickLeader = nextState.currentTurn;
            nextState.message = `Contract is ${finalBid.level} ${finalBid.suit} by ${declarer}. ${nextState.currentTurn} to lead.`;
            return nextState;
          }
          nextState.currentTurn = getNextTurn(agent);
          return nextState;
        }

        if (nextState.phase === "PLAYING") {
          const hand = nextState.hands[agent];
          if (!hand || hand.length === 0) return nextState;

          const leadCard = nextState.play.currentTrick.length > 0 ? nextState.play.currentTrick[0].card : undefined;
          const validMoves = getValidBridgeMoves(hand, leadCard);
          
          validMoves.sort((a, b) => getVal(a.value) - getVal(b.value));
          const chosenCard = validMoves[0];
          
          const cIdx = hand.findIndex(c => c.suit === chosenCard.suit && c.value === chosenCard.value);
          const playedCard = hand.splice(cIdx, 1)[0];

          nextState.play.currentTrick.push({ player: agent, card: playedCard });

          if (nextState.play.currentTrick.length === 4) {
            resolveTrick();
          } else {
            nextState.currentTurn = getNextTurn(agent);
          }
        }
        return nextState;
    }

    return nextState;
  }
};