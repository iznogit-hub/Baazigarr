import { CardData, Suit, CardValue } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type PokerAction = "CHECK" | "CALL" | "RAISE" | "FOLD" | "AGENT_AUTO_RESOLVE";

export interface PokerState extends UniversalGameState {
  gameType: "POKER";
  phase: "PRE_FLOP" | "FLOP" | "TURN" | "RIVER" | "SHOWDOWN";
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

const getWeight = (v: string) => CARD_WEIGHTS[v] || parseInt(v, 10);

const evaluate5CardHand = (cards: CardData[]): number => {
  const sorted = [...cards].sort((a, b) => getWeight(b.value) - getWeight(a.value));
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
  if (freqEntries[0].count === 4) return 7e10 + freqEntries[0].weight * 1e5 + freqEntries[1].weight; // 4 of a Kind
  if (freqEntries[0].count === 3 && freqEntries[1]?.count === 2) return 6e10 + freqEntries[0].weight * 1e5 + freqEntries[1].weight; // Full House
  if (isFlush) return 5e10 + tieBreaker; // Flush
  if (isStraight) return 4e10 + tieBreaker; // Straight
  if (freqEntries[0].count === 3) return 3e10 + freqEntries[0].weight * 1e5 + tieBreaker; // 3 of a Kind
  if (freqEntries[0].count === 2 && freqEntries[1]?.count === 2) return 2e10 + freqEntries[0].weight * 1e5 + freqEntries[1].weight * 1e3 + tieBreaker; // Two Pair
  if (freqEntries[0].count === 2) return 1e10 + freqEntries[0].weight * 1e5 + tieBreaker; // One Pair
  return tieBreaker; // High Card
};

const evaluate7CardHand = (all7Cards: CardData[]): number => {
  if (all7Cards.length < 5) return 0;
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
  generateInitialState: (issuerId: string, tier: string): PokerState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    const playerCards = [deck.pop()!, deck.pop()!];
    const agentCards = [deck.pop()!, deck.pop()!];

    return {
      gameType: "POKER",
      status: "ACTIVE",
      phase: "PRE_FLOP",
      potTotal: baseStake * 2,
      message: "Pre-flop betting. Call or Raise.",
      communityCards: [],
      remainingDeck: deck,
      playerState: { cards: playerCards, currentStake: baseStake, hasFolded: false },
      agentState: { cards: agentCards, currentStake: baseStake, hasFolded: false },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: PokerState, action: PokerAction): PokerState => {
    let newState: PokerState = JSON.parse(JSON.stringify(state));

    if (action === "FOLD") {
      newState.status = "AGENT_WIN";
      newState.message = "You folded. Agent takes the pot.";
      return newState;
    }

    if (action === "AGENT_AUTO_RESOLVE") {
      const agentId = (state as any).agentId || 1;
      const isBoss = agentId % 10 === 0;
      const agentNature = isBoss ? "BOSS" : agentId % 3 === 1 ? "AGGRESSIVE" : agentId % 3 === 2 ? "TACTICAL" : "BLUFF_KING";

      const agentHand = [...newState.agentState.cards, ...newState.communityCards];
      const handScore = agentHand.length >= 3 ? evaluate7CardHand(agentHand) : 10;
      
      if (handScore < 15 && newState.potTotal > 1500 && (agentNature === "TACTICAL" || Math.random() < 0.25)) {
        newState.agentState.hasFolded = true;
        newState.status = "PLAYER_WIN";
        newState.message = `🏳️ Agent #${agentId} (${agentNature}) folded under high stakes. You win the pot!`;
        return newState;
      } else if (handScore > 40 || isBoss) {
        const betRaise = 200 * (isBoss ? 2 : 1);
        newState.potTotal += betRaise;
        newState.currentTurn = "PLAYER";
        newState.message = `⚡ Agent #${agentId} (${agentNature}) raised bet (+₹${betRaise})!`;
        return newState;
      } else {
        newState.currentTurn = "PLAYER";
        newState.message = `⚔️ Agent #${agentId} (${agentNature}) matched your wager. Your turn.`;
        return newState;
      }
    }

    // Advance Phase Loop
    if (newState.phase === "PRE_FLOP") {
      newState.phase = "FLOP";
      newState.communityCards = [newState.remainingDeck.pop()!, newState.remainingDeck.pop()!, newState.remainingDeck.pop()!];
      newState.message = "Flop dealt. Check, Call or Fold.";
    } else if (newState.phase === "FLOP") {
      newState.phase = "TURN";
      newState.communityCards.push(newState.remainingDeck.pop()!);
      newState.message = "Turn card dealt.";
    } else if (newState.phase === "TURN") {
      newState.phase = "RIVER";
      newState.communityCards.push(newState.remainingDeck.pop()!);
      newState.message = "River card dealt. Final betting round.";
    } else if (newState.phase === "RIVER") {
      newState.phase = "SHOWDOWN";
      
      const playerScore = evaluate7CardHand([...newState.playerState.cards, ...newState.communityCards]);
      const agentScore = evaluate7CardHand([...newState.agentState.cards, ...newState.communityCards]);

      if (playerScore > agentScore) {
        newState.status = "PLAYER_WIN";
        newState.message = "Showdown! Your hand beats the Target.";
      } else if (agentScore > playerScore) {
        newState.status = "AGENT_WIN";
        newState.message = "Showdown! Target's hand beats yours.";
      } else {
        newState.status = "DRAW";
        newState.message = "Showdown Push! Equal 5-card hands.";
      }
    }

    return newState;
  }
};