import { CardData, Suit, CardValue } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type SPSAction = "PLAY_CARD" | "PASS" | "AGENT_AUTO_RESOLVE";

export interface SPSState extends UniversalGameState {
  gameType: "SATTE_PE_SATTA";
  tableCards: Record<Suit, CardValue[]>; 
  playerState: { cards: CardData[] };
  agentState: { cards: CardData[] };
  currentTurn: string;
}

export const SPSEngine = {
  generateInitialState: (issuerId: string, tier: string): SPSState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    const deck = BlackjackEngine.generateDeck();
    const playerCards = deck.splice(-26);
    const agentCards = deck.splice(-26);

    return {
      gameType: "SATTE_PE_SATTA",
      status: "ACTIVE",
      potTotal: baseStake * 2,
      message: "Whoever has the 7 of Hearts starts. Expand the card chains!",
      tableCards: { hearts: [], spades: [], diamonds: [], clubs: [] },
      playerState: { cards: playerCards },
      agentState: { cards: agentCards },
      currentTurn: "PLAYER",
      player1: issuerId
    };
  },

  processAction: (state: SPSState, action: SPSAction, payload?: any): SPSState => {
    let nextState: SPSState = JSON.parse(JSON.stringify(state));

    if (!nextState.playerState) nextState.playerState = { cards: [] };
    if (!nextState.agentState) nextState.agentState = { cards: [] };

    switch (action) {
      case "PLAY_CARD":
        let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
        if (cardIdx < 0 || cardIdx >= nextState.playerState.cards.length) cardIdx = 0;

        if (nextState.playerState.cards.length > 0) {
          const cardToPlay = nextState.playerState.cards.splice(cardIdx, 1)[0];
          if (cardToPlay) {
            nextState.tableCards[cardToPlay.suit].push(cardToPlay.value);
            nextState.message = `You played ${cardToPlay.value} of ${cardToPlay.suit}.`;
          }
        }

        nextState.currentTurn = "AGENT";

        if (nextState.playerState.cards.length === 0) {
          nextState.status = "PLAYER_WIN";
          nextState.message = "You emptied your hand! Satte Pe Satta victory.";
        }
        return nextState;

      case "PASS":
        nextState.currentTurn = "AGENT";
        nextState.message = "You passed your turn. Target is moving.";
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.agentState.cards.length > 0) {
          const agentCardIndex = Math.floor(Math.random() * nextState.agentState.cards.length);
          const cardToPlay = nextState.agentState.cards.splice(agentCardIndex, 1)[0];
          if (cardToPlay) {
            nextState.tableCards[cardToPlay.suit].push(cardToPlay.value);
            nextState.message = `Target played ${cardToPlay.value} of ${cardToPlay.suit}. Your turn!`;
          }
        }

        nextState.currentTurn = "PLAYER";

        if (nextState.agentState.cards.length === 0) {
          nextState.status = "AGENT_WIN";
          nextState.message = "Target emptied their hand! House wins.";
        }
        return nextState;
    }

    return nextState;
  }
};