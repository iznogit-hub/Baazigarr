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
// 3. TEEN PATTI STATE MACHINE
// ==========================================
export const TeenPattiEngine = {
  
  generateInitialState: (issuerId: string, tier: string) => {
    const deck = generateShuffledDeck();
    const pCards = deck.slice(0, 3);
    const aCards = deck.slice(3, 6);
    const basePot = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    
    return {
      tier,
      player1: issuerId,       
      player2: "AGENT",           
      status: 'ACTIVE', 
      potTotal: basePot, 
      currentTurn: "PLAYER", 
      
      playerState: {
        cards: pCards,
        hasPacked: false,
        isBlind: true,         
        currentStake: basePot / 2
      },
      agentState: {
        cards: aCards,
        hasPacked: false,
        isBlind: true,
        currentStake: basePot / 2
      },
      player1State: {
        cards: pCards,
        hasPacked: false,
        isBlind: true,         
        currentStake: basePot / 2
      },
      opponentState: {
        cards: aCards,
        hasPacked: false,
        isBlind: true,
        currentStake: basePot / 2
      },
      
      remainingDeck: deck.slice(6),
      log: 'Teen Patti match initialized. Place your bets or see your cards.',
      createdAt: Date.now()
    };
  },

  processAction: (currentState: any, action: string, payload?: any) => {
    const nextState = JSON.parse(JSON.stringify(currentState)); 
    
    if (!nextState.playerState) {
      nextState.playerState = nextState.player1State || { cards: [], isBlind: true, hasPacked: false, currentStake: 0 };
    }
    if (!nextState.agentState) {
      nextState.agentState = nextState.opponentState || { cards: [], isBlind: true, hasPacked: false, currentStake: 0 };
    }

    const baseStake = 100; 
    const getBetAmount = (isBlind: boolean) => isBlind ? baseStake : baseStake * 2;

    if (nextState.status !== "ACTIVE") return nextState;

    switch (action) {
      case "SEE_CARDS":
        nextState.playerState.isBlind = false;
        if (nextState.player1State) nextState.player1State.isBlind = false;
        nextState.message = "Cards revealed. Your required stake is now 2x Chaal.";
        break;

      case "PACK":
        nextState.playerState.hasPacked = true;
        if (nextState.player1State) nextState.player1State.hasPacked = true;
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
        
        const playerHand = evaluateHand(nextState.playerState.cards);
        const agentHand = evaluateHand(nextState.agentState.cards);
        
        nextState.status = "SHOWDOWN";
        
        if (playerHand.score > agentHand.score) {
          nextState.status = "PLAYER_WIN";
          nextState.message = `SHOWDOWN VICTORY! Your ${playerHand.name} beats Agent's ${agentHand.name}.`;
        } else if (agentHand.score > playerHand.score) {
          nextState.status = "AGENT_WIN";
          nextState.message = `SHOWDOWN DEFEAT! Agent's ${agentHand.name} beats your ${playerHand.name}.`;
        } else {
          nextState.status = "AGENT_WIN";
          nextState.message = "Exact tie! Initiator loses.";
        }
        break;

      case "AGENT_AUTO_RESOLVE":
        // === SMART TEEN PATTI AGENT DECISION ENGINE ===
        
        // 1. Agent decision to see cards if currently blind
        if (nextState.agentState.isBlind) {
          // If pot > 800 or 50% random chance, Agent sees cards!
          if (nextState.potTotal >= 800 || Math.random() < 0.5) {
            nextState.agentState.isBlind = false;
            if (nextState.opponentState) nextState.opponentState.isBlind = false;
          }
        }

        // 2. If agent is STILL blind (early game blind bet)
        if (nextState.agentState.isBlind) {
          const blindCost = getBetAmount(true);
          nextState.agentState.currentStake += blindCost;
          nextState.potTotal += blindCost;
          nextState.currentTurn = "PLAYER";
          nextState.message = "Agent played Blind.";
          break;
        }

        // 3. Agent has SEEN cards -> Evaluate hand rank!
        const evaluated = evaluateHand(nextState.agentState.cards);
        const rank = evaluated.rank;

        if (rank === "TRAIL" || rank === "PURE_SEQUENCE" || rank === "SEQUENCE") {
          // Monster hand: Chaal or Showdown
          if (nextState.potTotal > 1500 && Math.random() < 0.3) {
            const pHand = evaluateHand(nextState.playerState.cards);
            const aHand = evaluated;
            nextState.status = "SHOWDOWN";
            if (aHand.score > pHand.score) {
              nextState.status = "AGENT_WIN";
              nextState.message = `Agent called SHOWDOWN and won with ${aHand.name}!`;
            } else {
              nextState.status = "PLAYER_WIN";
              nextState.message = `Agent called SHOWDOWN but your ${pHand.name} defeated Agent's ${aHand.name}!`;
            }
          } else {
            const chaalCost = getBetAmount(false);
            nextState.agentState.currentStake += chaalCost;
            nextState.potTotal += chaalCost;
            nextState.currentTurn = "PLAYER";
            nextState.message = `Agent saw their cards and played Chaal (${evaluated.name})!`;
          }
        } else if (rank === "COLOR" || rank === "PAIR") {
          // Good hand: Chaal or Showdown
          if (nextState.potTotal > 2200 && Math.random() < 0.35) {
            const pHand = evaluateHand(nextState.playerState.cards);
            const aHand = evaluated;
            nextState.status = "SHOWDOWN";
            if (aHand.score > pHand.score) {
              nextState.status = "AGENT_WIN";
              nextState.message = `Agent called SHOWDOWN and won with ${aHand.name}!`;
            } else {
              nextState.status = "PLAYER_WIN";
              nextState.message = `Agent called SHOWDOWN but your ${pHand.name} beat Agent's ${aHand.name}!`;
            }
          } else {
            const chaalCost = getBetAmount(false);
            nextState.agentState.currentStake += chaalCost;
            nextState.potTotal += chaalCost;
            nextState.currentTurn = "PLAYER";
            nextState.message = `Agent played Chaal (${evaluated.name}).`;
          }
        } else {
          // High Card: Weak hand
          const highCardScore = evaluated.score % 1000000;
          const topCardWeight = Math.floor(highCardScore / 10000);

          if (topCardWeight < 11 && nextState.potTotal > 700 && Math.random() < 0.6) {
            // Weak High Card: Agent packs!
            nextState.agentState.hasPacked = true;
            if (nextState.opponentState) nextState.opponentState.hasPacked = true;
            nextState.status = "PLAYER_WIN";
            nextState.message = "Agent saw their weak cards and packed. You win the pot!";
          } else if (nextState.potTotal > 1800 && Math.random() < 0.35) {
            // Force showdown if pot is growing
            const pHand = evaluateHand(nextState.playerState.cards);
            const aHand = evaluated;
            nextState.status = "SHOWDOWN";
            if (aHand.score > pHand.score) {
              nextState.status = "AGENT_WIN";
              nextState.message = `Agent called SHOWDOWN and won with High Card!`;
            } else {
              nextState.status = "PLAYER_WIN";
              nextState.message = `Agent called SHOWDOWN with High Card, but your ${pHand.name} won!`;
            }
          } else {
            const chaalCost = getBetAmount(false);
            nextState.agentState.currentStake += chaalCost;
            nextState.potTotal += chaalCost;
            nextState.currentTurn = "PLAYER";
            nextState.message = "Agent played Chaal.";
          }
        }
        break;
    }

    if (nextState.playerState) nextState.player1State = nextState.playerState;
    if (nextState.agentState) nextState.opponentState = nextState.agentState;

    return nextState;
  }
};