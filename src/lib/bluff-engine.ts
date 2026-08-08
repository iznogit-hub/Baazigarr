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

    if (action === "PLAY_CARDS") {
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
        newState.message = `You claimed ${playedCards.length} ${claimVal}s. Agent is thinking...`;
      }
    }

    if (action === "CALL_BLUFF") {
      if (newState.centerPile.length > 0 && newState.lastPlayedCardsCount > 0) {
        const lastCards = newState.centerPile.slice(-newState.lastPlayedCardsCount);
        const isBluff = lastCards.some((c: CardData) => c.value !== newState.currentClaimValue);

        if (isBluff) {
          newState.message = "Bluff caught! Target takes the pile.";
          newState.agentState.cards.push(...newState.centerPile);
        } else {
          newState.message = "Target told the truth. You take the pile.";
          newState.playerState.cards.push(...newState.centerPile);
        }
        newState.centerPile = [];
        newState.currentClaimValue = null;
        newState.currentTurn = "PLAYER";
      }
    }

    if (action === "PASS") {
      newState.currentTurn = "AGENT";
      newState.message = "You passed. Target taking turn...";
    }

    if (action === "AGENT_AUTO_RESOLVE") {
      if (newState.centerPile.length > 0 && newState.currentClaimValue) {
        // Agent AI decision to call bluff or pass/play
        if (Math.random() < 0.35) {
          // Agent calls bluff!
          const lastCards = newState.centerPile.slice(-newState.lastPlayedCardsCount);
          const isBluff = lastCards.some((c: CardData) => c.value !== newState.currentClaimValue);

          if (isBluff) {
            newState.message = "Agent called BLUFF and caught you! You take the pile.";
            newState.playerState.cards.push(...newState.centerPile);
          } else {
            newState.message = "Agent called BLUFF on your truthful play! Agent takes the pile.";
            newState.agentState.cards.push(...newState.centerPile);
          }
          newState.centerPile = [];
          newState.currentClaimValue = null;
        } else {
          // Agent plays cards
          if (newState.agentState.cards.length > 0) {
            const playedCount = Math.min(2, newState.agentState.cards.length);
            const agentPlayed = newState.agentState.cards.splice(0, playedCount);
            newState.centerPile.push(...agentPlayed);
            newState.currentClaimValue = agentPlayed[0].value;
            newState.lastPlayedCardsCount = agentPlayed.length;
            newState.message = `Agent played ${playedCount} card(s) and claimed ${agentPlayed[0].value}s. Your move!`;
          }
        }
      } else {
        // Center pile empty, Agent plays first
        if (newState.agentState.cards.length > 0) {
          const playedCount = Math.min(2, newState.agentState.cards.length);
          const agentPlayed = newState.agentState.cards.splice(0, playedCount);
          newState.centerPile.push(...agentPlayed);
          newState.currentClaimValue = agentPlayed[0].value;
          newState.lastPlayedCardsCount = agentPlayed.length;
          newState.message = `Agent played ${playedCount} card(s) and claimed ${agentPlayed[0].value}s.`;
        }
      }

      newState.currentTurn = "PLAYER";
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