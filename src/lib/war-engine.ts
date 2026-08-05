import { CardData } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";
import { HiLoEngine } from "./hilo-engine"; 

export type WarAction = "PLAY_CARD" | "SURRENDER" | "GO_TO_WAR" | "AGENT_AUTO_RESOLVE";

export interface WarState extends UniversalGameState {
  gameType: "WAR";
  remainingDeck: CardData[];
  playerCard: CardData | null;
  agentCard: CardData | null;
  isInWar: boolean;
  baseStake: number;
  currentTurn: string;
  playerState: { cards: CardData[] };
  agentState: { cards: CardData[] };
}

export const WarEngine = {
  generateInitialState: (issuerId: string, tier: string): WarState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    
    return {
      gameType: "WAR",
      status: "ACTIVE",
      potTotal: baseStake * 2,
      baseStake: baseStake,
      message: "Draw your weapon.",
      remainingDeck: BlackjackEngine.generateDeck(),
      playerCard: null,
      agentCard: null,
      isInWar: false,
      currentTurn: "PLAYER",
      player1: issuerId,
      playerState: { cards: [] },
      agentState: { cards: [] }
    };
  },

  processAction: (state: WarState, action: WarAction): WarState => {
    let newState: WarState = JSON.parse(JSON.stringify(state));

    if (action === "AGENT_AUTO_RESOLVE") {
      return newState;
    }

    if (action === "SURRENDER" && newState.isInWar) {
      newState.status = "AGENT_WIN";
      newState.message = "You surrendered. Target takes half the pot.";
      return newState;
    }

    if (action === "PLAY_CARD" || action === "GO_TO_WAR") {
      if (action === "GO_TO_WAR") {
        newState.potTotal += (newState.baseStake * 2);
        newState.isInWar = false;
        newState.remainingDeck.splice(-6); 
      }

      if (newState.remainingDeck.length < 2) {
        newState.remainingDeck = BlackjackEngine.generateDeck();
      }

      newState.playerCard = newState.remainingDeck.pop()!;
      newState.agentCard = newState.remainingDeck.pop()!;

      newState.playerState = { cards: [newState.playerCard] };
      newState.agentState = { cards: [newState.agentCard] };

      const playerRank = HiLoEngine.getRank(newState.playerCard.value);
      const agentRank = HiLoEngine.getRank(newState.agentCard.value);

      if (playerRank > agentRank) {
        newState.status = "PLAYER_WIN";
        newState.message = `Your ${newState.playerCard.value} beats Agent's ${newState.agentCard.value}. You win.`;
      } else if (agentRank > playerRank) {
        newState.status = "AGENT_WIN";
        newState.message = `Agent's ${newState.agentCard.value} beats your ${newState.playerCard.value}. You lose.`;
      } else {
        newState.isInWar = true;
        newState.message = `Tie! Both drew ${newState.playerCard.value}. Go to War or Surrender?`;
      }
    }

    return newState;
  }
};