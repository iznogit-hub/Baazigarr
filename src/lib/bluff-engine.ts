import { CardData, CardValue } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine"; 

export type BluffAction = "PLAY_CARDS" | "CALL_BLUFF" | "PASS" | "AGENT_AUTO_RESOLVE";

export interface BluffState extends UniversalGameState {
  gameType: "BLUFF";
  centerPile: CardData[];
  currentClaimValue: CardValue | null;
  lastPlayedCardsCount: number;
  playerState: { cards: CardData[] };
  agentState: { cards: CardData[] };
  currentTurn: string;
}

// Utility to rank cards so the Agent knows which ones are "cheap" to lose when bluffing
const CARD_WEIGHTS: Record<string, number> = {
  "A": 14, "K": 13, "Q": 12, "J": 11,
  "10": 10, "9": 9, "8": 8, "7": 7, "6": 6, "5": 5, "4": 4, "3": 3, "2": 2
};

export const BluffEngine = {
  generateInitialState: (issuerId: string, tier: string): BluffState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    const playerCards = deck.splice(-26);
    const agentCards = deck.splice(-26);

    return {
      gameType: "BLUFF",
      status: "ACTIVE",
      potTotal: baseStake * 2,
      message: "Your turn. Play cards and make a claim.",
      centerPile: [],
      currentClaimValue: null,
      lastPlayedCardsCount: 0,
      playerState: { cards: playerCards },
      agentState: { cards: agentCards },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: BluffState, action: BluffAction, payload?: any): BluffState => {
    let newState: BluffState = JSON.parse(JSON.stringify(state));

    if (!newState.playerState) newState.playerState = { cards: [] };
    if (!newState.agentState) newState.agentState = { cards: [] };
    if (!newState.centerPile) newState.centerPile = [];

    if (action === "PLAY_CARDS" && newState.currentTurn === "PLAYER") {
      const indices: number[] = payload?.cardIndices || payload?.cardsIndex || (newState.playerState.cards.length > 0 ? [0] : []);
      const validIndices = indices.filter(i => typeof i === "number" && i >= 0 && i < newState.playerState.cards.length);
      
      const playedCards = validIndices.length > 0 
        ? validIndices.map(index => newState.playerState.cards[index]).filter(Boolean)
        : (newState.playerState.cards.length > 0 ? [newState.playerState.cards[0]] : []);

      if (playedCards.length > 0) {
        newState.playerState.cards = newState.playerState.cards.filter((_, i) => !validIndices.includes(i));
        newState.centerPile.push(...playedCards);
        
        const claimVal: CardValue = payload?.claim || playedCards[0].value;
        newState.currentClaimValue = claimVal;
        newState.lastPlayedCardsCount = playedCards.length;
        
        newState.currentTurn = "AGENT";
        newState.message = `You claimed ${playedCards.length} ${claimVal}s. Target is evaluating...`;
      }
    }

    if (action === "CALL_BLUFF" && newState.currentTurn === "PLAYER") {
      if (newState.centerPile.length > 0 && newState.lastPlayedCardsCount > 0) {
        const lastCards = newState.centerPile.slice(-newState.lastPlayedCardsCount);
        const isBluff = lastCards.some((c: CardData) => c.value !== newState.currentClaimValue);

        if (isBluff) {
          newState.message = "Bluff caught! Target takes the pile. Your turn to lead.";
          newState.agentState.cards.push(...newState.centerPile);
        } else {
          newState.message = "Target told the truth. You take the pile. Target's turn to lead.";
          newState.playerState.cards.push(...newState.centerPile);
          newState.currentTurn = "AGENT";
        }
        newState.centerPile = [];
        newState.currentClaimValue = null;
      }
    }

    if (action === "PASS" && newState.currentTurn === "PLAYER") {
      newState.currentTurn = "AGENT";
      newState.message = "You passed. Target taking turn...";
    }

    if (action === "AGENT_AUTO_RESOLVE" && newState.currentTurn === "AGENT") {
      
      // SCENARIO 1: Agent is responding to the Player's play
      if (newState.centerPile.length > 0 && newState.currentClaimValue) {
        
        // --- CUTTHROAT CARD COUNTING AI ---
        const agentCardsMatchingClaim = newState.agentState.cards.filter(c => c.value === newState.currentClaimValue).length;
        
        // If player claims X cards, and Agent holds Y cards, and X + Y > 4, it is mathematically impossible.
        const isMathematicallyImpossible = (agentCardsMatchingClaim + newState.lastPlayedCardsCount) > 4;

        // The Agent will always call a mathematically impossible bluff. Otherwise, it calls randomly 20% of the time,
        // or 40% of the time if the center pile is dangerously large (over 10 cards).
        const pileIsHuge = newState.centerPile.length > 10;
        const randomCallThreshold = pileIsHuge ? 0.40 : 0.20;

        if (isMathematicallyImpossible || Math.random() < randomCallThreshold) {
          // Agent calls bluff!
          const lastCards = newState.centerPile.slice(-newState.lastPlayedCardsCount);
          const isBluff = lastCards.some((c: CardData) => c.value !== newState.currentClaimValue);

          if (isBluff) {
            newState.message = isMathematicallyImpossible 
              ? `Target counted cards and KNEW you were bluffing on those ${newState.currentClaimValue}s! You take the pile.`
              : `Target called BLUFF and caught you! You take the pile.`;
            newState.playerState.cards.push(...newState.centerPile);
            newState.currentTurn = "AGENT";
          } else {
            newState.message = "Target called BLUFF on your truthful play! Target takes the pile. Your lead.";
            newState.agentState.cards.push(...newState.centerPile);
            newState.currentTurn = "PLAYER";
          }
          newState.centerPile = [];
          newState.currentClaimValue = null;
        } 
        else {
          // Agent decides to play cards instead of calling bluff
          const truthfulCards = newState.agentState.cards.filter(c => c.value === newState.currentClaimValue);
          let cardsToPlay: CardData[] = [];

          if (truthfulCards.length > 0) {
            const playCount = Math.min(truthfulCards.length, 2);
            for (let i = 0; i < playCount; i++) {
              const idx = newState.agentState.cards.findIndex(c => c.suit === truthfulCards[i].suit && c.value === truthfulCards[i].value);
              cardsToPlay.push(newState.agentState.cards.splice(idx, 1)[0]);
            }
          } else {
            newState.agentState.cards.sort((a, b) => (CARD_WEIGHTS[a.value] || 0) - (CARD_WEIGHTS[b.value] || 0));
            cardsToPlay.push(newState.agentState.cards.splice(0, 1)[0]);
          }

          newState.centerPile.push(...cardsToPlay);
          newState.lastPlayedCardsCount = cardsToPlay.length;
          newState.message = `Target played ${cardsToPlay.length} card(s) claiming ${newState.currentClaimValue}s. Your move!`;
          newState.currentTurn = "PLAYER";
        }
      } 
      // SCENARIO 2: Center pile is empty, Agent is leading
      else {
        if (newState.agentState.cards.length > 0) {
          const counts: Record<string, CardData[]> = {};
          newState.agentState.cards.forEach(c => {
            if (!counts[c.value]) counts[c.value] = [];
            counts[c.value].push(c);
          });
          
          const sortedGroups = Object.values(counts).sort((a, b) => b.length - a.length);
          const bestGroupToPlay = sortedGroups[0];
          
          const playCount = Math.min(bestGroupToPlay.length, 3);
          const agentPlayed: CardData[] = [];

          for (let i = 0; i < playCount; i++) {
            const targetCard = bestGroupToPlay[i];
            const idx = newState.agentState.cards.findIndex(c => c.suit === targetCard.suit && c.value === targetCard.value);
            agentPlayed.push(newState.agentState.cards.splice(idx, 1)[0]);
          }

          newState.centerPile.push(...agentPlayed);
          newState.currentClaimValue = agentPlayed[0].value;
          newState.lastPlayedCardsCount = agentPlayed.length;
          newState.message = `Target led ${agentPlayed.length} card(s) claiming ${agentPlayed[0].value}s.`;
        }
        newState.currentTurn = "PLAYER";
      }
    }

    if (newState.playerState.cards.length === 0) {
      newState.status = "PLAYER_WIN";
      newState.message = "Hand empty! You win the pot.";
    } else if (newState.agentState.cards.length === 0) {
      newState.status = "AGENT_WIN";
      newState.message = "Target emptied their hand! House wins.";
    }

    return newState;
  }
};