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
    let nextState: WarState = JSON.parse(JSON.stringify(state));

    switch (action) {
      case "AGENT_AUTO_RESOLVE":
        return nextState;

      case "SURRENDER":
        if (nextState.isInWar) {
          nextState.status = "AGENT_WIN";
          // Player forfeits half their stake, house takes the rest
          nextState.potTotal = nextState.baseStake; 
          nextState.message = "You surrendered. House takes half your wager.";
        }
        return nextState;

      case "PLAY_CARD":
      case "GO_TO_WAR":
        if (action === "GO_TO_WAR") {
          if (!nextState.isInWar) return nextState;
          
          nextState.potTotal += (nextState.baseStake * 2);
          nextState.isInWar = false;
          
          // Burn 3 cards for both Player and Agent (6 total)
          if (nextState.remainingDeck.length < 8) {
             nextState.remainingDeck = [...nextState.remainingDeck, ...BlackjackEngine.generateDeck()];
          }
          nextState.remainingDeck.splice(-6); // Burn cards
        }

        if (!nextState.remainingDeck || nextState.remainingDeck.length < 2) {
          nextState.remainingDeck = BlackjackEngine.generateDeck();
        }

        // Draw the battle cards
        nextState.playerCard = nextState.remainingDeck.pop()!;
        nextState.agentCard = nextState.remainingDeck.pop()!;

        nextState.playerState = { cards: [nextState.playerCard] };
        nextState.agentState = { cards: [nextState.agentCard] };

        const playerRank = HiLoEngine.getRank(nextState.playerCard.value);
        const agentRank = HiLoEngine.getRank(nextState.agentCard.value);

        if (playerRank > agentRank) {
          nextState.status = "PLAYER_WIN";
          nextState.message = `Your ${nextState.playerCard.value} beats the House's ${nextState.agentCard.value}. You win the pot!`;
        } else if (agentRank > playerRank) {
          nextState.status = "AGENT_WIN";
          nextState.potTotal = 0;
          nextState.message = `House's ${nextState.agentCard.value} beats your ${nextState.playerCard.value}. House wins.`;
        } else {
          nextState.isInWar = true;
          nextState.message = `TIE! Both drew ${nextState.playerCard.value}. Go to War or Surrender?`;
        }
        return nextState;
    }

    return nextState;
  }
};