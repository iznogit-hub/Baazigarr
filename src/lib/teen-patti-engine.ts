import { CardData } from "@/components/ui/playing-card";

// ==========================================
// 1. EVALUATION MATH & CONSTANTS
// ==========================================

// Optimized O(1) lookup map for card weights
const CARD_WEIGHTS: Record<string, number> = {
  "A": 14, "K": 13, "Q": 12, "J": 11,
  "10": 10, "9": 9, "8": 8, "7": 7, "6": 6, "5": 5, "4": 4, "3": 3, "2": 2
};

const getValueWeight = (value: string): number => CARD_WEIGHTS[value] || parseInt(value, 10);

export type HandRank = 
  | "TRAIL"           
  | "PURE_SEQUENCE"   
  | "SEQUENCE"        
  | "COLOR"           
  | "PAIR"            
  | "HIGH_CARD";

export interface EvaluatedHand {
  rank: HandRank;
  score: number; 
  name: string;
}

export const evaluateHand = (hand: CardData[]): EvaluatedHand => {
  if (!hand || hand.length !== 3) {
    throw new Error("Invalid hand: Teen Patti evaluation requires exactly 3 cards.");
  }

  const sorted = [...hand].sort((a, b) => getValueWeight(b.value) - getValueWeight(a.value));
  const weights = sorted.map(c => getValueWeight(c.value));
  const suits = sorted.map(c => c.suit);

  const [w1, w2, w3] = weights;
  const [s1, s2, s3] = suits;

  const isFlush = s1 === s2 && s2 === s3;
  const isTrail = w1 === w2 && w2 === w3;
  const isPair = w1 === w2 || w2 === w3;
  
  const isA23 = w1 === 14 && w2 === 3 && w3 === 2;
  const isStraight = (w1 - 1 === w2 && w2 - 1 === w3) || isA23;

  const tieBreaker = (w1 * 10000) + (w2 * 100) + w3;

  if (isTrail) return { rank: "TRAIL", name: "Trail (Trio)", score: 6000000 + tieBreaker };
  if (isStraight && isFlush) return { rank: "PURE_SEQUENCE", name: "Pure Sequence", score: 5000000 + tieBreaker };
  if (isStraight) return { rank: "SEQUENCE", name: "Sequence", score: 4000000 + tieBreaker };
  if (isFlush) return { rank: "COLOR", name: "Color (Flush)", score: 3000000 + tieBreaker };
  if (isPair) {
    const pairWeight = w1 === w2 ? w1 : w2;
    const kicker = w1 === w2 ? w3 : w1;
    const pairTieBreaker = (pairWeight * 10000) + kicker;
    return { rank: "PAIR", name: "Pair", score: 2000000 + pairTieBreaker };
  }
  
  return { rank: "HIGH_CARD", name: "High Card", score: 1000000 + tieBreaker };
};

// ==========================================
// 2. CORE GAME ENGINE (DEALER & STATE)
// ==========================================

// Helper to get a cryptographically secure random integer
const getSecureRandomInt = (maxExclusive: number): number => {
  const cryptoObj = typeof window !== "undefined" ? window.crypto : (typeof globalThis !== "undefined" ? globalThis.crypto : null);
  
  if (cryptoObj && cryptoObj.getRandomValues) {
    const randomBuffer = new Uint32Array(1);
    cryptoObj.getRandomValues(randomBuffer);
    return randomBuffer[0] % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
};

const generateShuffledDeck = (): CardData[] => {
  const suits = ['spades', 'hearts', 'diamonds', 'clubs'];
  const values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  const deck: CardData[] = [];
  
  for (const suit of suits) {
    for (const value of values) {
      deck.push({ suit, value } as CardData);
    }
  }
  
  for (let i = deck.length - 1; i > 0; i--) {
    const j = getSecureRandomInt(i + 1);
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  
  return deck;
};

// ==========================================
// 3. STATE MACHINE
// ==========================================
export const TeenPattiEngine = {
  
  generateInitialState: (issuerId: string, tier: string) => {
    const deck = generateShuffledDeck();
    
    return {
      tier,
      player1: issuerId,       
      player2: null,           
      status: 'ACTIVE', 
      potTotal: tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500, 
      currentTurn: "PLAYER", 
      
      player1State: {
        cards: deck.slice(0, 3),
        hasPacked: false,
        isBlind: true,         
        currentStake: 0
      },
      opponentState: {
        cards: deck.slice(3, 6),
        hasPacked: false,
        isBlind: true,
        currentStake: 0
      },
      
      remainingDeck: deck.slice(6),
      log: 'Match initialized. Awaiting operative.',
      createdAt: Date.now()
    };
  },

  processAction: (currentState: any, action: string, payload?: any) => {
    // Clone state to avoid mutating the React store directly
    const nextState = JSON.parse(JSON.stringify(currentState)); 
    
    const baseStake = 100; 
    
    // Helper to calculate cost based on blind status
    const getBetAmount = (isBlind: boolean) => isBlind ? baseStake : baseStake * 2;

    if (nextState.status !== "ACTIVE") return nextState;

    switch (action) {
      case "SEE_CARDS":
        nextState.playerState.isBlind = false;
        nextState.message = "Cards revealed. Your stake required is now doubled.";
        break;

      case "PACK":
        nextState.playerState.hasPacked = true;
        nextState.status = "AGENT_WIN";
        nextState.message = "You packed. The House takes the pot.";
        break;

      case "BLIND":
      case "CHAAL":
        const cost = getBetAmount(nextState.playerState.isBlind);
        nextState.playerState.currentStake += cost;
        nextState.potTotal += cost;
        nextState.currentTurn = "AGENT";
        nextState.message = nextState.playerState.isBlind ? "You played Blind." : "You played Chaal.";
        break;

      case "SHOW":
        const showCost = getBetAmount(nextState.playerState.isBlind);
        nextState.potTotal += showCost;
        
        // Evaluate both hands
        const playerHand = evaluateHand(nextState.playerState.cards);
        const agentHand = evaluateHand(nextState.agentState.cards);
        
        nextState.status = "SHOWDOWN";
        
        if (playerHand.score > agentHand.score) {
            nextState.status = "PLAYER_WIN";
            nextState.message = `You win with ${playerHand.name}!`;
        } else if (agentHand.score > playerHand.score) {
            nextState.status = "AGENT_WIN";
            nextState.message = `Agent wins with ${agentHand.name}.`;
        } else {
            // In Teen Patti, exact ties go to the player who was asked to show
            nextState.status = "AGENT_WIN";
            nextState.message = "Exact tie! The initiator loses.";
        }
        break;

      case "AGENT_AUTO_RESOLVE":
        // Extremely basic Agent AI
        if (nextState.potTotal > 2000 && Math.random() > 0.9) {
            nextState.agentState.hasPacked = true;
            nextState.status = "PLAYER_WIN";
            nextState.message = "Agent got spooked and packed. You win the pot!";
        } else {
            const agentCost = getBetAmount(nextState.agentState.isBlind);
            nextState.agentState.currentStake += agentCost;
            nextState.potTotal += agentCost;
            nextState.currentTurn = "PLAYER";
            nextState.message = "Agent matched the bet. Your move.";
        }
        break;
    }

    return nextState;
  }
};