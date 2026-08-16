import { CardData, Suit } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type HeartsAction = "PASS_CARDS" | "PLAY_CARD" | "AGENT_AUTO_RESOLVE";

export interface HeartsState extends UniversalGameState {
  gameType: "HEARTS";
  phase: "PASSING" | "PLAYING" | "SCORING";
  passDirection: "LEFT" | "RIGHT" | "ACROSS" | "KEEP";
  heartsBroken: boolean;
  currentTrick: { player: string; card: CardData }[];
  hands: Record<string, CardData[]>;
  scores: Record<string, number>;
  roundPenalty: Record<string, number>;
  currentTurn: string;
  playerState: { cards: CardData[]; points: number };
  agentState: { cards: CardData[]; points: number };
}

const getVal = (v: string): number => {
  if (v === "A") return 14;
  if (v === "K") return 13;
  if (v === "Q") return 12;
  if (v === "J") return 11;
  return parseInt(v, 10) || 2;
};

const getPenaltyPoints = (card: CardData): number => {
  if (card.suit === "hearts") return 1;
  if (card.suit === "spades" && card.value === "Q") return 13;
  return 0;
};

export const HeartsEngine = {
  generateInitialState: (issuerId: string, tier: string): HeartsState => {
    const deck = BlackjackEngine.generateDeck();
    const p1 = deck.splice(-13);
    const p2 = deck.splice(-13);
    const p3 = deck.splice(-13);
    const p4 = deck.splice(-13);

    return {
      gameType: "HEARTS",
      status: "ACTIVE",
      phase: "PASSING",
      potTotal: 1000,
      message: "Select 3 cards to pass LEFT.",
      passDirection: "LEFT",
      heartsBroken: false,
      currentTrick: [],
      hands: { P1: p1, P2: p2, P3: p3, P4: p4 },
      scores: { P1: 0, P2: 0, P3: 0, P4: 0 },
      roundPenalty: { P1: 0, P2: 0, P3: 0, P4: 0 },
      currentTurn: "P1",
      player1: issuerId,
      playerState: { cards: p1, points: 0 },
      agentState: { cards: p2, points: 0 }
    };
  },

  processAction: (state: HeartsState, action: HeartsAction, payload?: any): HeartsState => {
    let nextState: HeartsState = JSON.parse(JSON.stringify(state));

    if (!nextState.hands) {
      const deck = BlackjackEngine.generateDeck();
      nextState.hands = { P1: deck.splice(-13), P2: deck.splice(-13), P3: deck.splice(-13), P4: deck.splice(-13) };
    }

    const resolveTrick = () => {
      const trick = nextState.currentTrick;
      const leadCard = trick[0].card;

      let winningPlay = trick[0];
      let trickPenalty = 0;

      for (let i = 0; i < trick.length; i++) {
        const play = trick[i];
        const penalty = getPenaltyPoints(play.card);
        trickPenalty += penalty;

        if (play.card.suit === "hearts") nextState.heartsBroken = true;

        if (i === 0) continue;
        if (play.card.suit === leadCard.suit && getVal(play.card.value) > getVal(winningPlay.card.value)) {
          winningPlay = play;
        }
      }

      const winner = winningPlay.player;
      nextState.roundPenalty[winner] = (nextState.roundPenalty[winner] || 0) + trickPenalty;
      nextState.currentTurn = winner;
      nextState.currentTrick = [];
      nextState.message = `${winner} took the trick (+${trickPenalty} penalty pts).`;

      // Check Round Completion (13 tricks played)
      if (nextState.hands.P1.length === 0 && nextState.hands.P2.length === 0) {
        nextState.phase = "SCORING";
        
        // Shoot the Moon Check: if one player took all 26 penalty points
        const moonShooter = Object.keys(nextState.roundPenalty).find(p => nextState.roundPenalty[p] === 26);
        if (moonShooter) {
          Object.keys(nextState.scores).forEach(p => {
            if (p === moonShooter) nextState.scores[p] += 0;
            else nextState.scores[p] += 26;
          });
          nextState.message = `🚀 SHOOT THE MOON! ${moonShooter} took all 26 points! Opponents gain 26 penalty pts.`;
        } else {
          Object.keys(nextState.scores).forEach(p => {
            nextState.scores[p] += (nextState.roundPenalty[p] || 0);
          });
          nextState.message = `Round Over. P1: ${nextState.scores.P1}, P2: ${nextState.scores.P2}, P3: ${nextState.scores.P3}, P4: ${nextState.scores.P4}`;
        }

        // Lowest score wins Hearts
        const lowestScore = Math.min(...Object.values(nextState.scores));
        if (nextState.scores.P1 === lowestScore) {
          nextState.status = "PLAYER_WIN";
        } else {
          nextState.status = "AGENT_WIN";
        }
      }
    };

    switch (action) {
      case "PASS_CARDS":
        if (nextState.phase === "PASSING") {
          const passIndices: number[] = payload?.cardIndices || [0, 1, 2];
          const p1Hand = nextState.hands.P1;
          
          if (p1Hand && p1Hand.length >= 3) {
            const passed = passIndices.map(i => p1Hand[i]).filter(Boolean);
            nextState.hands.P1 = p1Hand.filter((_, i) => !passIndices.includes(i));
            
            // Give 3 cards to P2 and receive 3 cards from P4
            const p4Cards = nextState.hands.P4.splice(0, 3);
            nextState.hands.P2.push(...passed);
            nextState.hands.P1.push(...p4Cards);
          }

          nextState.phase = "PLAYING";
          
          // Player holding 2 of Clubs leads opening trick
          let starter = "P1";
          Object.keys(nextState.hands).forEach(p => {
            if (nextState.hands[p].some(c => c.suit === "clubs" && c.value === "2")) {
              starter = p;
            }
          });
          nextState.currentTurn = starter;
          nextState.message = `Cards passed. ${starter} holds 2 of Clubs and leads.`;
        }
        return nextState;

      case "PLAY_CARD":
        if (nextState.phase === "PLAYING" && nextState.currentTurn === "P1") {
          let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
          if (cardIdx < 0 || cardIdx >= nextState.hands.P1.length) cardIdx = 0;

          const playedCard = nextState.hands.P1.splice(cardIdx, 1)[0];
          if (playedCard.suit === "hearts") nextState.heartsBroken = true;

          nextState.currentTrick.push({ player: "P1", card: playedCard });

          if (nextState.currentTrick.length === 4) {
            resolveTrick();
          } else {
            const rotation = ["P1", "P2", "P3", "P4"];
            nextState.currentTurn = rotation[(rotation.indexOf("P1") + 1) % 4];
          }
        }
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.phase === "PLAYING" && nextState.currentTurn !== "P1") {
          const botKey = nextState.currentTurn;
          const hand = nextState.hands[botKey];
          
          if (hand && hand.length > 0) {
            // ✅ FIX: Prefer safe (non-penalty) cards. Avoid Hearts and Q♠ when possible.
            const isPenalty = (c: any) => c.suit === "hearts" || (c.suit === "spades" && c.value === "Q");
            const safeCards = hand.filter((c: any) => !isPenalty(c));
            const cardPool = safeCards.length > 0 ? safeCards : hand;
            // Play the lowest card from the safe pool
            cardPool.sort((a: any, b: any) => {
              const W: Record<string, number> = { "2":2,"3":3,"4":4,"5":5,"6":6,"7":7,"8":8,"9":9,"10":10,"J":11,"Q":12,"K":13,"A":14 };
              return (W[a.value] ?? 2) - (W[b.value] ?? 2);
            });
            const chosenCard = cardPool[0];
            const chosenIdx = hand.findIndex((c: any) => c.suit === chosenCard.suit && c.value === chosenCard.value);
            const playedCard = hand.splice(chosenIdx === -1 ? 0 : chosenIdx, 1)[0];
            if (playedCard.suit === "hearts") nextState.heartsBroken = true;

            nextState.currentTrick.push({ player: botKey, card: playedCard });

            if (nextState.currentTrick.length === 4) {
              resolveTrick();
            } else {
              const rotation = ["P1", "P2", "P3", "P4"];
              nextState.currentTurn = rotation[(rotation.indexOf(botKey) + 1) % 4];
            }
          }
        }
        return nextState;
    }

    return nextState;
  }
};
