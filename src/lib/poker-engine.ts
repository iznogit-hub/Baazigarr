import { CardData, Suit, CardValue } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type PokerAction = "CHECK" | "CALL" | "RAISE" | "FOLD" | "AGENT_AUTO_RESOLVE";
export type PokerPhase = "PRE_FLOP" | "FLOP" | "TURN" | "RIVER" | "SHOWDOWN";

export interface PokerState extends UniversalGameState {
  gameType: "POKER";
  phase: PokerPhase;
  communityCards: CardData[];
  remainingDeck: CardData[];
  playerState: { cards: CardData[]; currentStake: number; hasFolded: boolean };
  agentState: { cards: CardData[]; currentStake: number; hasFolded: boolean };
  currentTurn: string;
}

const CARD_WEIGHTS: Record<string, number> = {
  "A": 14, "K": 13, "Q": 12, "J": 11,
  "10": 10, "9": 9, "8": 8, "7": 7, "6": 6, "5": 5, "4": 4, "3": 3, "2": 2
};

const getWeight = (v: string) => CARD_WEIGHTS[v] || parseInt(v, 10) || 2;

export const evaluate5CardHand = (cards: CardData[]): number => {
  if (!cards || cards.length < 5) return 0;
  
  const safeCards = cards.slice(0, 5).map(c => ({
    suit: c?.suit || 'spades',
    value: c?.value || '2'
  }));

  const sorted = [...safeCards].sort((a, b) => getWeight(b.value) - getWeight(a.value));
  const weights = sorted.map(c => getWeight(c.value));
  const suits = sorted.map(c => c.suit);

  const isFlush = suits.every(s => s === suits[0]);
  
  let isStraight = false;
  if (weights[0] - 4 === weights[4] && new Set(weights).size === 5) {
    isStraight = true;
  } else if (weights[0] === 14 && weights[1] === 5 && weights[2] === 4 && weights[3] === 3 && weights[4] === 2) {
    isStraight = true;
    weights[0] = 5; weights[1] = 4; weights[2] = 3; weights[3] = 2; weights[4] = 1;
  }

  const counts: Record<number, number> = {};
  weights.forEach(w => counts[w] = (counts[w] || 0) + 1);

  const freqEntries = Object.entries(counts).map(([w, count]) => ({ weight: Number(w), count }));
  freqEntries.sort((a, b) => b.count - a.count || b.weight - a.weight);

  const tieBreaker = weights.reduce((acc, w, i) => acc + w * Math.pow(15, 4 - i), 0);

  if (isStraight && isFlush && weights[0] === 14) return 9e10 + tieBreaker; // Royal Flush
  if (isStraight && isFlush) return 8e10 + tieBreaker; // Straight Flush
  if (freqEntries[0]?.count === 4) return 7e10 + freqEntries[0].weight * 1e5 + (freqEntries[1]?.weight || 0); // 4 of a Kind
  if (freqEntries[0]?.count === 3 && freqEntries[1]?.count === 2) return 6e10 + freqEntries[0].weight * 1e5 + freqEntries[1].weight; // Full House
  if (isFlush) return 5e10 + tieBreaker; // Flush
  if (isStraight) return 4e10 + tieBreaker; // Straight
  if (freqEntries[0]?.count === 3) return 3e10 + freqEntries[0].weight * 1e5 + tieBreaker; // 3 of a Kind
  if (freqEntries[0]?.count === 2 && freqEntries[1]?.count === 2) return 2e10 + freqEntries[0].weight * 1e5 + (freqEntries[1]?.weight || 0) * 1e3 + tieBreaker; // Two Pair
  if (freqEntries[0]?.count === 2) return 1e10 + freqEntries[0].weight * 1e5 + tieBreaker; // One Pair
  return tieBreaker; // High Card
};

export const evaluate7CardHand = (all7Cards: CardData[]): number => {
  if (!all7Cards || all7Cards.length < 5) return 0;
  let bestScore = 0;

  for (let i = 0; i < all7Cards.length; i++) {
    for (let j = i + 1; j < all7Cards.length; j++) {
      const hand5 = all7Cards.filter((_, idx) => idx !== i && idx !== j);
      const score = evaluate5CardHand(hand5);
      if (score > bestScore) bestScore = score;
    }
  }

  return bestScore;
};

export const PokerEngine = {
  generateInitialState(issuerId: string, tier: string): PokerState {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    
    return {
      gameType: "POKER",
      status: "ACTIVE",
      phase: "PRE_FLOP",
      potTotal: baseStake * 2,
      message: "Pre-flop betting. Check, Call or Raise.",
      communityCards: [],
      remainingDeck: deck,
      playerState: { cards: [deck.pop()!, deck.pop()!], currentStake: baseStake, hasFolded: false },
      agentState: { cards: [deck.pop()!, deck.pop()!], currentStake: baseStake, hasFolded: false },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction(state: PokerState, action: PokerAction, payload?: any): PokerState {
    let nextState: PokerState = JSON.parse(JSON.stringify(state));

    if (!nextState.playerState) {
      nextState.playerState = { cards: [], currentStake: 0, hasFolded: false };
    }
    if (!nextState.agentState) {
      nextState.agentState = { cards: [], currentStake: 0, hasFolded: false };
    }
    if (!nextState.communityCards) {
      nextState.communityCards = [];
    }

    switch (action) {
      case "FOLD":
        nextState.playerState.hasFolded = true;
        nextState.status = "AGENT_WIN";
        nextState.message = "You folded. Agent takes the pot.";
        return nextState;

      case "CHECK":
      case "CALL":
      case "RAISE":
        if (action === "RAISE") {
          let raiseAmount = 200;
          if (payload?.preset === "MIN") raiseAmount = 100;
          else if (payload?.preset === "2X" || payload?.preset === "HALF POT") raiseAmount = Math.max(200, Math.floor(nextState.potTotal * 0.5));
          else if (payload?.preset === "ALL-IN") raiseAmount = Math.max(500, nextState.potTotal);
          else if (payload?.betAmount) raiseAmount = payload.betAmount;

          nextState.potTotal += raiseAmount;
          nextState.playerState.currentStake = (nextState.playerState.currentStake || 0) + raiseAmount;
          nextState.message = `You raised +${raiseAmount} PTS. Agent is calculating...`;
        } else if (action === "CALL") {
          const callWager = 100;
          nextState.potTotal += callWager;
          nextState.playerState.currentStake = (nextState.playerState.currentStake || 0) + callWager;
          nextState.message = "You called the wager. Agent is calculating...";
        } else {
          nextState.message = "You checked. Agent is calculating...";
        }

        nextState.currentTurn = "AGENT";
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (!nextState.remainingDeck || nextState.remainingDeck.length < 5) {
          nextState.remainingDeck = BlackjackEngine.generateDeck();
        }

        const agentId = (state as any).agentId || 1;
        const isBoss = agentId % 10 === 0;
        const agentNature = isBoss ? "BOSS" : agentId % 3 === 1 ? "AGGRESSIVE" : agentId % 3 === 2 ? "TACTICAL" : "BLUFF_KING";

        const agentHand = [...(nextState.agentState.cards || []), ...(nextState.communityCards || [])];
        const handScore = agentHand.length >= 5 ? evaluate7CardHand(agentHand) : 10;

        // Agent decision to fold under high stakes
        if (handScore < 15 && nextState.potTotal > 1500 && (agentNature === "TACTICAL" || Math.random() < 0.25)) {
          nextState.agentState.hasFolded = true;
          nextState.status = "PLAYER_WIN";
          nextState.message = `🏳️ Agent #${agentId} (${agentNature}) folded under high stakes. You win the pot!`;
          return nextState;
        }

        let agentActionMsg = "";
        if (handScore > 40 || isBoss) {
          const betRaise = 200 * (isBoss ? 2 : 1);
          nextState.potTotal += betRaise;
          nextState.agentState.currentStake = (nextState.agentState.currentStake || 0) + betRaise;
          agentActionMsg = `⚡ Agent #${agentId} (${agentNature}) raised (+₹${betRaise})!`;
        } else {
          const matchWager = 100;
          nextState.potTotal += matchWager;
          nextState.agentState.currentStake = (nextState.agentState.currentStake || 0) + matchWager;
          agentActionMsg = `⚔️ Agent #${agentId} (${agentNature}) matched your wager.`;
        }

        // Advance Poker Phase
        switch (nextState.phase) {
          case "PRE_FLOP":
            nextState.phase = "FLOP";
            nextState.communityCards = [
              nextState.remainingDeck.pop()!,
              nextState.remainingDeck.pop()!,
              nextState.remainingDeck.pop()!
            ].filter(Boolean);
            nextState.currentTurn = "PLAYER";
            nextState.message = `${agentActionMsg} Flop dealt. Check, Call or Raise.`;
            break;

          case "FLOP":
            nextState.phase = "TURN";
            const turnCard = nextState.remainingDeck.pop();
            if (turnCard) nextState.communityCards.push(turnCard);
            nextState.currentTurn = "PLAYER";
            nextState.message = `${agentActionMsg} Turn card dealt. Check, Call or Raise.`;
            break;

          case "TURN":
            nextState.phase = "RIVER";
            const riverCard = nextState.remainingDeck.pop();
            if (riverCard) nextState.communityCards.push(riverCard);
            nextState.currentTurn = "PLAYER";
            nextState.message = `${agentActionMsg} River card dealt. Final betting round.`;
            break;

          case "RIVER":
          case "SHOWDOWN":
            nextState.phase = "SHOWDOWN";
            const pCards = [...(nextState.playerState.cards || []), ...(nextState.communityCards || [])];
            const aCards = [...(nextState.agentState.cards || []), ...(nextState.communityCards || [])];

            const playerScore = evaluate7CardHand(pCards);
            const agentScore = evaluate7CardHand(aCards);

            if (playerScore > agentScore) {
              nextState.status = "PLAYER_WIN";
              nextState.message = `${agentActionMsg} SHOWDOWN! Your hand beats the Agent!`;
            } else if (agentScore > playerScore) {
              nextState.status = "AGENT_WIN";
              nextState.message = `${agentActionMsg} SHOWDOWN! Agent's hand beats yours.`;
            } else {
              nextState.status = "DRAW";
              nextState.message = `${agentActionMsg} SHOWDOWN Push! Equal hands.`;
            }
            break;
        }

        return nextState;
    }

    return nextState;
  }
};