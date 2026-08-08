import { CardData } from "@/components/ui/playing-card";

export type GameType = 
  | "TEEN_PATTI" 
  | "BLACKJACK" 
  | "POKER" 
  | "RUMMY" 
  | "ANDAR_BAHAR" 
  | "CALL_BREAK" 
  | "BLUFF"
  | "SATTE_PE_SATTA"
  | "TEEN_DO_PAANCH"
  | "BRIDGE"
  | "HI_LO"
  | "WAR"
  | "BACCARAT"
  | "TWENTY_EIGHT"
  | "HEARTS"
  | "CASINO"
  | "CRIBBAGE"
  | "BIG_TWO"
  | "SIXTY_SIX"
  | "SPITE_AND_MALICE"
  | "CANASTA"
  | "EUCHRE"
  | "GIN_RUMMY";

export interface UniversalGameState {
  gameType: GameType;
  status: "ACTIVE" | "SHOWDOWN" | "PLAYER_WIN" | "AGENT_WIN" | "DRAW" | "PLAYER_BUST" | "AGENT_BUST" | "REVEALING";
  potTotal: number;
  message: string;
  remainingDeck?: CardData[];
  playerState?: {
    cards?: CardData[];
    score?: number;
    currentStake?: number;
    isSeen?: boolean;
    isStanding?: boolean;
    hasFolded?: boolean;
    hasPacked?: boolean;
    bid?: number;
    tricksWon?: number;
    [key: string]: any;
  };
  agentState?: {
    cards?: CardData[];
    score?: number;
    currentStake?: number;
    isSeen?: boolean;
    isStanding?: boolean;
    hasFolded?: boolean;
    hasPacked?: boolean;
    bid?: number;
    tricksWon?: number;
    [key: string]: any;
  };
  communityCards?: CardData[];
  currentCard?: CardData;
  jokerCard?: CardData | null;
  streak?: number;
  multiplier?: number;
  phase?: string;
  currentBetToMatch?: number;
  // Index signature to allow game-specific custom keys without breaking TypeScript
  [key: string]: any;
}

export interface GameEngine {
  generateInitialState: (baseStake?: number) => UniversalGameState;
  processAction: (state: any, action: string, payload?: any) => UniversalGameState;
}