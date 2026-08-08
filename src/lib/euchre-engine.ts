import { CardData, Suit } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type EuchreAction = "ORDER_UP" | "PASS_BID" | "SET_TRUMP" | "PLAY_CARD" | "AGENT_AUTO_RESOLVE";

export interface EuchreState extends UniversalGameState {
  gameType: "EUCHRE";
  phase: "ORDERING" | "PLAYING" | "SCORING";
  trumpSuit: Suit | null;
  maker: string | null;
  currentTrick: { player: string; card: CardData }[];
  hands: Record<string, CardData[]>;
  tricksWon: { teamNS: number; teamEW: number };
  currentTurn: string;
  playerState: { cards: CardData[]; tricksWon: number };
  agentState: { cards: CardData[]; tricksWon: number };
}

const getSameColorSuit = (suit: Suit): Suit => {
  if (suit === "hearts") return "diamonds";
  if (suit === "diamonds") return "hearts";
  if (suit === "spades") return "clubs";
  return "spades";
};

const getEuchreCardValue = (card: CardData, trumpSuit: Suit | null): number => {
  if (!trumpSuit) return 0;
  const leftBowerSuit = getSameColorSuit(trumpSuit);

  // Right Bower (Jack of Trump) = 100
  if (card.suit === trumpSuit && card.value === "J") return 100;
  // Left Bower (Jack of same-color suit) = 95
  if (card.suit === leftBowerSuit && card.value === "J") return 95;

  const baseVal: Record<string, number> = { "A": 14, "K": 13, "Q": 12, "J": 11, "10": 10, "9": 9 };
  const val = baseVal[card.value] || 0;

  if (card.suit === trumpSuit) return val + 50;
  return val;
};

export const EuchreEngine = {
  generateInitialState: (issuerId: string, tier: string): EuchreState => {
    const full = BlackjackEngine.generateDeck();
    // Euchre uses a 24-card deck (9 through Ace)
    const deck24 = full.filter(c => !["2", "3", "4", "5", "6", "7", "8"].includes(c.value));
    
    const southCards = deck24.splice(-5);
    const westCards = deck24.splice(-5);
    const northCards = deck24.splice(-5);
    const eastCards = deck24.splice(-5);

    return {
      gameType: "EUCHRE",
      status: "ACTIVE",
      phase: "ORDERING",
      potTotal: 1500,
      message: "Order up the turned-up card or pass.",
      trumpSuit: null,
      maker: null,
      currentTrick: [],
      hands: { SOUTH: southCards, WEST: westCards, NORTH: northCards, EAST: eastCards },
      tricksWon: { teamNS: 0, teamEW: 0 },
      currentTurn: "SOUTH",
      player1: issuerId,
      playerState: { cards: southCards, tricksWon: 0 },
      agentState: { cards: westCards, tricksWon: 0 }
    };
  },

  processAction: (state: EuchreState, action: EuchreAction, payload?: any): EuchreState => {
    let nextState: EuchreState = JSON.parse(JSON.stringify(state));

    if (!nextState.hands) {
      const full = BlackjackEngine.generateDeck();
      const deck24 = full.filter(c => !["2", "3", "4", "5", "6", "7", "8"].includes(c.value));
      nextState.hands = { SOUTH: deck24.splice(-5), WEST: deck24.splice(-5), NORTH: deck24.splice(-5), EAST: deck24.splice(-5) };
    }

    const resolveTrick = () => {
      const trick = nextState.currentTrick;
      const leadCard = trick[0].card;

      let winningPlay = trick[0];
      for (let i = 1; i < trick.length; i++) {
        const play = trick[i];
        const playVal = getEuchreCardValue(play.card, nextState.trumpSuit);
        const winVal = getEuchreCardValue(winningPlay.card, nextState.trumpSuit);

        if (playVal > winVal) {
          winningPlay = play;
        } else if (playVal === winVal && play.card.suit === leadCard.suit) {
          winningPlay = play;
        }
      }

      const winnerTeam = (winningPlay.player === "SOUTH" || winningPlay.player === "NORTH") ? "teamNS" : "teamEW";
      nextState.tricksWon[winnerTeam] += 1;
      
      nextState.playerState.tricksWon = nextState.tricksWon.teamNS;
      nextState.agentState.tricksWon = nextState.tricksWon.teamEW;

      nextState.currentTurn = winningPlay.player;
      nextState.currentTrick = [];
      nextState.message = `${winningPlay.player} won the trick!`;

      // End of 5 tricks
      if (nextState.hands.SOUTH.length === 0 && nextState.hands.WEST.length === 0) {
        nextState.phase = "SCORING";
        const makerTeam = (nextState.maker === "SOUTH" || nextState.maker === "NORTH") ? "teamNS" : "teamEW";
        const defenderTeam = makerTeam === "teamNS" ? "teamEW" : "teamNS";

        const makerTricks = nextState.tricksWon[makerTeam];
        if (makerTricks >= 3) {
          nextState.status = makerTeam === "teamNS" ? "PLAYER_WIN" : "AGENT_WIN";
          const points = makerTricks === 5 ? 2 : 1;
          nextState.message = `VICTORY! ${makerTeam} ordered up and won ${makerTricks} tricks (+${points} pts).`;
        } else {
          // Euchred! Defenders win 2 points
          nextState.status = defenderTeam === "teamNS" ? "PLAYER_WIN" : "AGENT_WIN";
          nextState.message = `EUCHRED! ${makerTeam} failed to win 3 tricks! ${defenderTeam} scores 2 penalty pts.`;
        }
      }
    };

    switch (action) {
      case "ORDER_UP":
      case "SET_TRUMP":
        if (nextState.phase === "ORDERING") {
          const trump = payload?.suit || "spades";
          nextState.trumpSuit = trump;
          nextState.maker = nextState.currentTurn;
          nextState.phase = "PLAYING";
          nextState.message = `Trump ordered up: ${trump.toUpperCase()} by ${nextState.currentTurn}. Lead first card.`;
        }
        return nextState;

      case "PASS_BID":
        if (nextState.phase === "ORDERING") {
          const ROTATION = ["SOUTH", "WEST", "NORTH", "EAST"];
          nextState.currentTurn = ROTATION[(ROTATION.indexOf(nextState.currentTurn) + 1) % 4];
          nextState.message = `${nextState.currentTurn} passed bid.`;
        }
        return nextState;

      case "PLAY_CARD":
        if (nextState.phase === "PLAYING") {
          const pKey = nextState.currentTurn;
          const hand = nextState.hands[pKey];
          if (!hand || hand.length === 0) return nextState;

          let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
          if (cardIdx < 0 || cardIdx >= hand.length) cardIdx = 0;

          const playedCard = hand.splice(cardIdx, 1)[0];
          nextState.currentTrick.push({ player: pKey, card: playedCard });

          if (nextState.currentTrick.length === 4) {
            resolveTrick();
          } else {
            const ROTATION = ["SOUTH", "WEST", "NORTH", "EAST"];
            nextState.currentTurn = ROTATION[(ROTATION.indexOf(pKey) + 1) % 4];
          }
        }
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.phase === "ORDERING") {
          nextState.trumpSuit = "spades";
          nextState.maker = "WEST";
          nextState.phase = "PLAYING";
          nextState.message = "Agent ordered up Spades as Trump.";
          return nextState;
        }

        if (nextState.phase === "PLAYING" && nextState.currentTurn !== "SOUTH") {
          const aKey = nextState.currentTurn;
          const hand = nextState.hands[aKey];
          
          if (hand && hand.length > 0) {
            const playedCard = hand.splice(0, 1)[0];
            nextState.currentTrick.push({ player: aKey, card: playedCard });

            if (nextState.currentTrick.length === 4) {
              resolveTrick();
            } else {
              const ROTATION = ["SOUTH", "WEST", "NORTH", "EAST"];
              nextState.currentTurn = ROTATION[(ROTATION.indexOf(aKey) + 1) % 4];
            }
          }
        }
        return nextState;
    }

    return nextState;
  }
};
