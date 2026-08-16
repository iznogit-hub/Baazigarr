import { CardData, Suit } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type TwentyEightAction = "BID" | "SET_TRUMP" | "PLAY_CARD" | "REVEAL_TRUMP" | "AGENT_AUTO_RESOLVE";

export interface TwentyEightState extends UniversalGameState {
  gameType: "TWENTY_EIGHT";
  phase: "BIDDING" | "PLAYING" | "SCORING";
  hiddenTrump: { suit: Suit; card: CardData; isRevealed: boolean } | null;
  currentTrick: { player: string; card: CardData }[];
  bidState: { highestBid: number; bidder: string | null; consecutivePasses: number };
  teams: { NS: { score: number; tricks: CardData[] }; EW: { score: number; tricks: CardData[] } };
  hands: Record<string, CardData[]>;
  currentTurn: string;
  playerState: { cards: CardData[]; points: number };
  agentState: { cards: CardData[]; points: number };
}

const POINT_VALUES: Record<string, number> = { "J": 3, "9": 2, "A": 1, "10": 1, "K": 0, "Q": 0, "8": 0, "7": 0 };
const RANK_ORDER: Record<string, number> = { "J": 8, "9": 7, "A": 6, "10": 5, "K": 4, "Q": 3, "8": 2, "7": 1 };

const getCardPoint = (value: string): number => POINT_VALUES[value] || 0;
const getCardRank = (value: string): number => RANK_ORDER[value] || 0;

export const TwentyEightEngine = {
  generateInitialState: (issuerId: string, tier: string): TwentyEightState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    
    // Generate 32-card deck (7 to Ace)
    const fullDeck = BlackjackEngine.generateDeck();
    const deck32 = fullDeck.filter(c => !["2", "3", "4", "5", "6"].includes(c.value));
    
    const southCards = deck32.splice(-8);
    const westCards = deck32.splice(-8);
    const northCards = deck32.splice(-8);
    const eastCards = deck32.splice(-8);

    return {
      gameType: "TWENTY_EIGHT",
      status: "ACTIVE",
      phase: "BIDDING",
      potTotal: baseStake * 4,
      message: "Bidding phase. Minimum bid is 14.",
      hiddenTrump: null,
      currentTrick: [],
      bidState: { highestBid: 13, bidder: null, consecutivePasses: 0 },
      teams: { NS: { score: 0, tricks: [] }, EW: { score: 0, tricks: [] } },
      hands: {
        SOUTH: southCards,
        WEST: westCards,
        NORTH: northCards,
        EAST: eastCards
      },
      currentTurn: "SOUTH",
      player1: issuerId,
      playerState: { cards: southCards, points: 0 },
      agentState: { cards: westCards, points: 0 }
    };
  },

  processAction: (state: TwentyEightState, action: TwentyEightAction, payload?: any): TwentyEightState => {
    let nextState: TwentyEightState = JSON.parse(JSON.stringify(state));

    if (!nextState.hands) {
      const fullDeck = BlackjackEngine.generateDeck();
      const deck32 = fullDeck.filter(c => !["2", "3", "4", "5", "6"].includes(c.value));
      nextState.hands = {
        SOUTH: deck32.splice(-8),
        WEST: deck32.splice(-8),
        NORTH: deck32.splice(-8),
        EAST: deck32.splice(-8)
      };
    }

    const resolveTrick = () => {
      const trick = nextState.currentTrick;
      const leadCard = trick[0].card;
      const trumpSuit = nextState.hiddenTrump?.isRevealed ? nextState.hiddenTrump.suit : null;

      let winningPlay = trick[0];
      let totalPts = 0;

      for (let i = 0; i < trick.length; i++) {
        const play = trick[i];
        totalPts += getCardPoint(play.card.value);
        if (i === 0) continue;

        const isNewTrump = trumpSuit && play.card.suit === trumpSuit && winningPlay.card.suit !== trumpSuit;
        const isHigherTrump = trumpSuit && play.card.suit === trumpSuit && winningPlay.card.suit === trumpSuit && getCardRank(play.card.value) > getCardRank(winningPlay.card.value);
        const isHigherLead = play.card.suit === leadCard.suit && winningPlay.card.suit === leadCard.suit && getCardRank(play.card.value) > getCardRank(winningPlay.card.value);

        if (isNewTrump || isHigherTrump || isHigherLead) {
          winningPlay = play;
        }
      }

      const winnerTeam = (winningPlay.player === "SOUTH" || winningPlay.player === "NORTH") ? "NS" : "EW";
      nextState.teams[winnerTeam].score += totalPts;
      nextState.teams[winnerTeam].tricks.push(...trick.map(t => t.card));

      if (winnerTeam === "NS") {
        nextState.playerState.points = nextState.teams.NS.score;
      } else {
        nextState.agentState.points = nextState.teams.EW.score;
      }

      nextState.currentTurn = winningPlay.player;
      nextState.currentTrick = [];
      nextState.message = `${winningPlay.player} won the trick (+${totalPts} pts)!`;

      // End of 8 tricks (32 cards total played)
      if (nextState.hands.SOUTH.length === 0 && nextState.hands.WEST.length === 0) {
        nextState.phase = "SCORING";
        const bidderTeam = (nextState.bidState.bidder === "SOUTH" || nextState.bidState.bidder === "NORTH") ? "NS" : "EW";
        const requiredPts = nextState.bidState.highestBid;
        const scoredPts = nextState.teams[bidderTeam].score;

        if (scoredPts >= requiredPts) {
          nextState.status = bidderTeam === "NS" ? "PLAYER_WIN" : "AGENT_WIN";
          nextState.message = `${bidderTeam} made their 28-card bid of ${requiredPts}! Scored ${scoredPts} pts.`;
        } else {
          nextState.status = bidderTeam === "NS" ? "AGENT_WIN" : "PLAYER_WIN";
          nextState.message = `${bidderTeam} failed their bid of ${requiredPts} (scored ${scoredPts} pts).`;
        }
      }
    };

    switch (action) {
      case "BID":
        if (nextState.phase === "BIDDING") {
          const bidVal = typeof payload === "number" ? payload : payload?.bid ?? 14;
          if (bidVal > nextState.bidState.highestBid) {
            nextState.bidState.highestBid = bidVal;
            nextState.bidState.bidder = nextState.currentTurn;
            nextState.bidState.consecutivePasses = 0;
            nextState.message = `${nextState.currentTurn} bid ${bidVal}.`;
          } else {
            nextState.bidState.consecutivePasses += 1;
            nextState.message = `${nextState.currentTurn} passed bid.`;
          }

          if (nextState.bidState.consecutivePasses >= 3 && nextState.bidState.bidder) {
            nextState.phase = "PLAYING";
            nextState.currentTurn = nextState.bidState.bidder;
            nextState.message = `Bid won by ${nextState.bidState.bidder} at ${nextState.bidState.highestBid}. Select a card for hidden trump.`;
          } else {
            const rotation = ["SOUTH", "WEST", "NORTH", "EAST"];
            nextState.currentTurn = rotation[(rotation.indexOf(nextState.currentTurn) + 1) % 4];
          }
        }
        return nextState;

      case "SET_TRUMP":
        if (nextState.phase === "PLAYING" && !nextState.hiddenTrump) {
          const trumpCard = nextState.hands[nextState.currentTurn]?.[0] || { suit: "hearts", value: "J" };
          nextState.hiddenTrump = { suit: trumpCard.suit, card: trumpCard, isRevealed: false };
          nextState.message = `Hidden Trump set. Lead first card.`;
        }
        return nextState;

      case "REVEAL_TRUMP":
        if (nextState.hiddenTrump && !nextState.hiddenTrump.isRevealed) {
          nextState.hiddenTrump.isRevealed = true;
          nextState.message = `Trump revealed: ${nextState.hiddenTrump.suit.toUpperCase()}!`;
        }
        return nextState;

      case "PLAY_CARD":
        if (nextState.phase === "PLAYING") {
          const playerKey = nextState.currentTurn;
          const hand = nextState.hands[playerKey];
          if (!hand || hand.length === 0) return nextState;

          let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
          if (cardIdx < 0 || cardIdx >= hand.length) cardIdx = 0;

          const playedCard = hand.splice(cardIdx, 1)[0];
          nextState.currentTrick.push({ player: playerKey, card: playedCard });

          if (nextState.currentTrick.length === 4) {
            resolveTrick();
          } else {
            const rotation = ["SOUTH", "WEST", "NORTH", "EAST"];
            nextState.currentTurn = rotation[(rotation.indexOf(playerKey) + 1) % 4];
          }
        }
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.phase === "BIDDING") {
          const currentBid = nextState.bidState.highestBid || 14;
          // ✅ FIX: Agent bids ~50% of the time (instead of always passing),
          // raising by 1-3 above current highest bid, up to a cap of 28.
          // This ensures the bidding phase can always resolve to PLAYING.
          const shouldBid = !nextState.bidState.highestBid || Math.random() > 0.5;
          if (shouldBid && currentBid < 28) {
            const raise = Math.floor(Math.random() * 3) + 1;
            const newBid = Math.min(28, currentBid + raise);
            nextState.bidState.highestBid = newBid;
            nextState.bidState.bidder = nextState.currentTurn;
            nextState.bidState.consecutivePasses = 0;
            nextState.message = `${nextState.currentTurn} bids ${newBid}.`;
          } else {
            nextState.bidState.consecutivePasses += 1;
            nextState.message = `${nextState.currentTurn} passed bid.`;
          }

          if (nextState.bidState.consecutivePasses >= 3 && nextState.bidState.bidder) {
            nextState.phase = "PLAYING";
            nextState.currentTurn = nextState.bidState.bidder;
            nextState.message = `Bid won by ${nextState.bidState.bidder} at ${nextState.bidState.highestBid}.`;
          } else {
            const rotation = ["SOUTH", "WEST", "NORTH", "EAST"];
            nextState.currentTurn = rotation[(rotation.indexOf(nextState.currentTurn) + 1) % 4];
          }
          return nextState;
        }

        if (nextState.phase === "PLAYING" && nextState.currentTurn !== "SOUTH") {
          const agentKey = nextState.currentTurn;
          if (!nextState.hiddenTrump) {
            const agentHand = nextState.hands[agentKey];
            const trumpCard = agentHand?.[0] || { suit: "spades", value: "J" };
            nextState.hiddenTrump = { suit: trumpCard.suit, card: trumpCard, isRevealed: false };
          }

          const hand = nextState.hands[agentKey];
          if (hand && hand.length > 0) {
            const playedCard = hand.splice(0, 1)[0];
            nextState.currentTrick.push({ player: agentKey, card: playedCard });

            if (nextState.currentTrick.length === 4) {
              resolveTrick();
            } else {
              const rotation = ["SOUTH", "WEST", "NORTH", "EAST"];
              nextState.currentTurn = rotation[(rotation.indexOf(agentKey) + 1) % 4];
            }
          }
        }
        return nextState;
    }

    return nextState;
  }
};
