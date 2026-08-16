import { CardData, Suit, CardValue } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type BigTwoAction = "PLAY_COMBINATION" | "PASS" | "AGENT_AUTO_RESOLVE";

export interface BigTwoState extends UniversalGameState {
  gameType: "BIG_TWO";
  phase: "PLAYING" | "SCORING";
  currentTableCards: { owner: string; cards: CardData[]; comboType: string } | null;
  passCount: number;
  playerState: { cards: CardData[]; points: number };
  agent1State: { cards: CardData[]; points: number };
  agent2State: { cards: CardData[]; points: number };
  agent3State: { cards: CardData[]; points: number };
  currentTurn: string;
}

const RANK_HIERARCHY: Record<CardValue, number> = {
  "2": 15, "A": 14, "K": 13, "Q": 12, "J": 11, "10": 10,
  "9": 9, "8": 8, "7": 7, "6": 6, "5": 5, "4": 4, "3": 3
};

const SUIT_HIERARCHY: Record<Suit, number> = {
  "spades": 4, "hearts": 3, "clubs": 2, "diamonds": 1
};

const getBigTwoRank = (card: CardData): number => {
  const r = RANK_HIERARCHY[card.value] || 0;
  const s = SUIT_HIERARCHY[card.suit] || 0;
  return r * 10 + s;
};

export const BigTwoEngine = {
  generateInitialState: (issuerId: string, tier: string): BigTwoState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    
    const pCards = deck.splice(-13);
    const a1Cards = deck.splice(-13);
    const a2Cards = deck.splice(-13);
    const a3Cards = deck.splice(-13);

    // Auto-detect 3 of Clubs holder
    let startingTurn = "PLAYER";
    if (a1Cards.some(c => c.suit === "clubs" && c.value === "3")) startingTurn = "AGENT1";
    if (a2Cards.some(c => c.suit === "clubs" && c.value === "3")) startingTurn = "AGENT2";
    if (a3Cards.some(c => c.suit === "clubs" && c.value === "3")) startingTurn = "AGENT3";

    return {
      gameType: "BIG_TWO",
      status: "ACTIVE",
      phase: "PLAYING",
      potTotal: baseStake * 4,
      message: `${startingTurn === "PLAYER" ? "You have" : startingTurn + " has"} 3 of Clubs and starts.`,
      currentTableCards: null,
      passCount: 0,
      playerState: { cards: pCards, points: 0 },
      agent1State: { cards: a1Cards, points: 0 },
      agent2State: { cards: a2Cards, points: 0 },
      agent3State: { cards: a3Cards, points: 0 },
      currentTurn: startingTurn,
      player1: issuerId
    };
  },

  processAction: (state: BigTwoState, action: BigTwoAction, payload?: any): BigTwoState => {
    let nextState: BigTwoState = JSON.parse(JSON.stringify(state));

    if (!nextState.playerState) nextState.playerState = { cards: [], points: 0 };
    if (!nextState.agent1State) nextState.agent1State = { cards: [], points: 0 };
    if (!nextState.agent2State) nextState.agent2State = { cards: [], points: 0 };
    if (!nextState.agent3State) nextState.agent3State = { cards: [], points: 0 };

    const ROTATION = ["PLAYER", "AGENT1", "AGENT2", "AGENT3"];

    const getPlayerHand = (id: string): CardData[] => {
      if (id === "PLAYER") return nextState.playerState.cards;
      if (id === "AGENT1") return nextState.agent1State.cards;
      if (id === "AGENT2") return nextState.agent2State.cards;
      return nextState.agent3State.cards;
    };

    const checkWinCondition = () => {
      const winner = ROTATION.find(p => getPlayerHand(p).length === 0);
      if (winner) {
        nextState.phase = "SCORING";
        nextState.status = winner === "PLAYER" ? "PLAYER_WIN" : "AGENT_WIN";
        
        // Calculate penalty points (1 pt per card held, 2x if holding 10+ cards, 39 pts if all 13 cards held)
        const calcPenalty = (cards: CardData[]) => {
          if (cards.length === 13) return 39;
          if (cards.length >= 10) return cards.length * 2;
          return cards.length;
        };

        nextState.playerState.points = calcPenalty(nextState.playerState.cards);
        nextState.agent1State.points = calcPenalty(nextState.agent1State.cards);
        nextState.agent2State.points = calcPenalty(nextState.agent2State.cards);
        nextState.agent3State.points = calcPenalty(nextState.agent3State.cards);

        nextState.message = `${winner} emptied their hand! Big Two Match Victory.`;
      }
    };

    switch (action) {
      case "PLAY_COMBINATION":
        if (nextState.currentTurn === "PLAYER") {
          const cardIndices: number[] = payload?.cardIndices || [0];
          const hand = nextState.playerState.cards;
          
          if (hand.length > 0) {
            const selected = cardIndices.map(i => hand[i]).filter(Boolean);
            if (selected.length === 0) selected.push(hand[0]);

            nextState.playerState.cards = hand.filter((_, i) => !cardIndices.includes(i));
            nextState.currentTableCards = { owner: "PLAYER", cards: selected, comboType: selected.length === 1 ? "SINGLE" : "PAIR" };
            nextState.passCount = 0;
            
            checkWinCondition();
            
            if (nextState.status === "ACTIVE") {
              nextState.currentTurn = "AGENT1";
              nextState.message = `You played ${selected.length} card(s). Agent 1's turn.`;
            }
          }
        }
        return nextState;

      case "PASS":
        nextState.passCount += 1;
        if (nextState.passCount >= 3) {
          nextState.currentTableCards = null;
          nextState.passCount = 0;
        }
        const nextIdx = (ROTATION.indexOf(nextState.currentTurn) + 1) % 4;
        nextState.currentTurn = ROTATION[nextIdx];
        nextState.message = `${nextState.currentTurn} passed turn.`;
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.currentTurn !== "PLAYER" && nextState.status === "ACTIVE") {
          const currentBot = nextState.currentTurn;
          const hand = getPlayerHand(currentBot);

          if (hand && hand.length > 0) {
            // ✅ FIX: Only play a card that BEATS the current table cards.
            // Sort hand by rank ascending; find the lowest card that beats the table.
            const tableRank = nextState.currentTableCards
              ? getBigTwoRank(nextState.currentTableCards.cards[0])
              : -1;
            
            const sortedHand = [...hand].sort((a, b) => getBigTwoRank(a) - getBigTwoRank(b));
            const beatableCard = sortedHand.find(c => getBigTwoRank(c) > tableRank);
            
            if (beatableCard || tableRank === -1) {
              const cardToPlay = beatableCard || sortedHand[0];
              const idx = hand.findIndex(c => c.suit === cardToPlay.suit && c.value === cardToPlay.value);
              const played = hand.splice(idx, 1);
              nextState.currentTableCards = { owner: currentBot, cards: played, comboType: "SINGLE" };
              nextState.passCount = 0;
              
              checkWinCondition();

              if (nextState.status === "ACTIVE") {
                const nextIdx = (ROTATION.indexOf(currentBot) + 1) % 4;
                nextState.currentTurn = ROTATION[nextIdx];
                nextState.message = `${currentBot} played ${played[0].value} of ${played[0].suit}.`;
              }
            } else {
              // ✅ Agent passes when it can't beat the table
              nextState.passCount = (nextState.passCount || 0) + 1;
              const nextIdx = (ROTATION.indexOf(currentBot) + 1) % 4;
              nextState.currentTurn = ROTATION[nextIdx];
              nextState.message = `${currentBot} passed.`;
              if (nextState.passCount >= 3) {
                nextState.currentTableCards = null;
                nextState.passCount = 0;
              }
            }
          }
        }
        return nextState;
    }

    return nextState;
  }
};
