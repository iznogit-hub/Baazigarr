import { create } from 'zustand';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { UserData, ViewState, Tier, SyndicateWarrant, WinCondition } from '@/lib/syndicate-types';

// ==========================================
// IMPORT ALL 13 AVAILABLE GAME ENGINES
// ==========================================
import { TeenPattiEngine } from '@/lib/teen-patti-engine';
import { HiLoEngine } from '@/lib/hilo-engine';
import { PokerEngine } from '@/lib/poker-engine';
import { AndarBaharEngine } from '@/lib/andar-bahar-engine';
import { RummyEngine } from '@/lib/rummy-engine';
import { BlackjackEngine } from '@/lib/blackjack-engine';
import { BaccaratEngine } from '@/lib/baccarat-engine';
import { WarEngine } from '@/lib/war-engine';
import { CallBreakEngine } from '@/lib/call-break-engine';
import { SPSEngine } from '@/lib/satte-pe-satta-engine';
import { BluffEngine } from '@/lib/bluff-engine';
import { TDPEngine } from '@/lib/teen-do-paanch-engine';
import { BridgeEngine } from '@/lib/bridge-engine'; // Fully integrated 13th engine

// DISPATCHER: Routes any of the 13 protocol strings to the correct math engine
const getEngine = (protocolId: string) => {
  switch (protocolId) {
    case "TEEN_PATTI": return TeenPattiEngine;
    case "HI_LO": return HiLoEngine;
    case "POKER": return PokerEngine;
    case "ANDAR_BAHAR": return AndarBaharEngine;
    case "RUMMY": return RummyEngine;
    case "BLACKJACK": return BlackjackEngine;
    case "BACCARAT": return BaccaratEngine;
    case "WAR": return WarEngine;
    case "CALL_BREAK": return CallBreakEngine;
    case "SATTE_PE_SATTA": return SPSEngine;
    case "BLUFF": return BluffEngine;
    case "TEEN_DO_PAANCH": return TDPEngine;
    case "BRIDGE": return BridgeEngine;
    default: return TeenPattiEngine; 
  }
};

interface GameState {
  user: UserData | null;
  viewState: ViewState | 'ENTRY' | any;
  currentTier: Tier;
  currentMatch: any | null;
  matchResult: any | null;
  incomingWarrant: SyndicateWarrant | null;
  
  getPotTotal: () => number;

  setViewState: (view: ViewState | 'ENTRY' | any) => void;
  setCurrentTier: (tier: Tier) => void;
  setCurrentMatch: (match: any) => void;
  setIncomingWarrant: (warrant: SyndicateWarrant | null) => void;
  
  startBotMatch: (agentId?: number, protocolId?: string) => void;
  executeAction: (action: string, payload?: any) => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  user: null,
  viewState: 'ENTRY',
  currentTier: 'beach',
  currentMatch: null,
  matchResult: null,
  incomingWarrant: null,

  getPotTotal: () => {
    const match = get().currentMatch;
    return match?.potTotal || match?.gameState?.potTotal || 0;
  },

  setViewState: (view) => set({ viewState: view }),
  setCurrentTier: (tier) => set({ currentTier: tier }),
  setCurrentMatch: (match) => set({ currentMatch: match }),
  setIncomingWarrant: (warrant) => set({ incomingWarrant: warrant }),

  startBotMatch: (agentId = 1, protocolId = "TEEN_PATTI") => {
    const state = get();
    const issuerId = state.user?.uid || "GHOST_OPERATIVE";
    
    const GameEngine = getEngine(protocolId);
    
    // Cast to 'any' to safely support disparate engine state shapes across all 13 games
    const initialGameState: any = GameEngine 
      ? GameEngine.generateInitialState(issuerId, state.currentTier) 
      : { 
          player1State: { cards: [] }, 
          opponentState: { cards: [] }, 
          potTotal: 0,
          status: "ACTIVE",
          message: "Engine offline."
        };

    const newMatch = {
      id: `bot_match_${Date.now()}`,
      isBotTurn: false,
      agentId,
      opponentName: `Agent ${agentId}`,
      opponentAvatar: `/agents/agent (${agentId}).jpg`,
      opponentTokens: 50000,
      potTotal: initialGameState.potTotal || 0,
      
      // The gameState object parsed by LiveArena.tsx
      gameState: {
        ...initialGameState, 
        gameType: protocolId, 
        status: initialGameState.status || "ACTIVE",
        playerState: initialGameState.player1State || initialGameState.playerState || { cards: [] },
        agentState: initialGameState.opponentState || initialGameState.agentState || { cards: [] },
        potTotal: initialGameState.potTotal || 0,
        message: initialGameState.message || initialGameState.log || "Let's see what you've got." 
      }
    };

    set({ 
      currentMatch: newMatch,
      viewState: "MATCHMAKING"
    });
  },

  executeAction: (action, payload) => {
    const state = get();
    const currentMatch = state.currentMatch;
    if (!currentMatch) return;

    const protocolId = currentMatch.gameState.gameType;
    const GameEngine = getEngine(protocolId) as any;
    
    let nextState = currentMatch.gameState;

    if (typeof GameEngine.processAction === 'function') {
      nextState = GameEngine.processAction(currentMatch.gameState, action, payload);
    }

    set({
      currentMatch: {
        ...currentMatch,
        potTotal: nextState.potTotal,
        isBotTurn: nextState.currentTurn === "AGENT",
        gameState: nextState
      }
    });
  }
}));

let unsubscribeSnapshot: (() => void) | undefined;

onAuthStateChanged(auth, (firebaseUser) => {
  if (unsubscribeSnapshot) {
    unsubscribeSnapshot();
    unsubscribeSnapshot = undefined;
  }
  if (firebaseUser) {
    const userRef = doc(db, 'users', firebaseUser.uid);
    unsubscribeSnapshot = onSnapshot(userRef, (docSnap) => {
      if (docSnap.exists()) {
        useGameStore.setState({ user: docSnap.data() as UserData });
      }
    });
  } else {
    useGameStore.setState({ user: null });
  }
});