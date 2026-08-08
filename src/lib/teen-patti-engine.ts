import { CardData } from "@/components/ui/playing-card";

// ==========================================
// 1. EVALUATION MATH & CONSTANTS
// ==========================================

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
  const safeHand = (hand || []).map(c => ({
    suit: c?.suit || 'spades',
    value: c?.value || '2'
  }));
  while (safeHand.length < 3) {
    safeHand.push({ suit: 'spades', value: '2' });
  }

  const sorted = [...safeHand].sort((a, b) => getValueWeight(b.value) - getValueWeight(a.value));
  const weights = sorted.map(c => getValueWeight(c.value));
  const suits = sorted.map(c => c.suit);

  const [w1, w2, w3] = weights;
  const [s1, s2, s3] = suits;

  const isFlush = s1 === s2 && s2 === s3;
  const isTrail = w1 === w2 && w2 === w3;
  const isPair = w1 === w2 || w2 === w3;
  
  // A-2-3 (Straight) handling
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
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    
    return {
      tier,
      player1: issuerId,       
      player2: "AGENT",           
      status: 'ACTIVE', 
      potTotal: baseStake * 2, 
      currentTurn: "PLAYER", 
      
      playerState: {
        cards: pCards,
        hasPacked: false,
        isBlind: true,         
        currentStake: baseStake / 2
      },
      agentState: {
        cards: aCards,
        hasPacked: false,
        isBlind: true,
        currentStake: baseStake / 2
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

    const tier = nextState.tier || "default";
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;
    
    const getBetAmount = (isBlind: boolean) => isBlind ? baseStake / 2 : baseStake;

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
      case "SIDE_SHOW":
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
        const agentId = currentState.agentId || nextState.agentId || 1;
        const isBoss = agentId % 10 === 0;
        const agentNature = isBoss
          ? "BOSS"
          : agentId % 3 === 1
            ? "AGGRESSIVE"
            : agentId % 3 === 2
              ? "TACTICAL"
              : "BLUFF_KING";

        nextState.agentState.turnsPlayed = (nextState.agentState.turnsPlayed || 0) + 1;
        const turns = nextState.agentState.turnsPlayed;

        if (nextState.agentState.isBlind) {
          if (agentNature === "BOSS" || agentNature === "AGGRESSIVE" || turns >= 2 || nextState.potTotal >= (baseStake * 3)) {
            nextState.agentState.isBlind = false;
            if (nextState.opponentState) nextState.opponentState.isBlind = false;
          }
        }

        if (nextState.agentState.isBlind) {
          const blindCost = getBetAmount(true);
          nextState.agentState.currentStake += blindCost;
          nextState.potTotal += blindCost;
          nextState.currentTurn = "PLAYER";
          nextState.message = `Agent #${agentId} played Blind.`;
          break;
        }

        // Agent has seen cards -> Calculate Mathematical Pot Odds
        const evaluated = evaluateHand(nextState.agentState.cards);
        const rank = evaluated.rank;
        const agentName = nextState.opponentName || `Agent ${agentId}`;
        const callCost = getBetAmount(false);
        const potOdds = callCost / (nextState.potTotal + callCost);

        if (rank === "TRAIL" || rank === "PURE_SEQUENCE" || rank === "SEQUENCE") {
          // MONSTER HAND: Pot Odds make Showdown mandatory when pot is high
          if (potOdds < 0.15 || nextState.potTotal >= (baseStake * 6)) {
            const pHand = evaluateHand(nextState.playerState.cards);
            const aHand = evaluated;
            nextState.status = "SHOWDOWN";
            if (aHand.score > pHand.score) {
              nextState.status = "AGENT_WIN";
              nextState.message = `🔥 SHOWDOWN! ${agentName} (${agentNature}) claimed pot with ${aHand.name}!`;
            } else {
              nextState.status = "PLAYER_WIN";
              nextState.message = `⚔️ SHOWDOWN! Your ${pHand.name} defeated ${agentName}'s ${aHand.name}!`;
            }
          } else {
            const chaalCost = callCost * (isBoss ? 2 : 1);
            nextState.agentState.currentStake += chaalCost;
            nextState.potTotal += chaalCost;
            nextState.currentTurn = "PLAYER";
            nextState.message = `⚡ ${agentName} (${agentNature}) raised Chaal (+₹${chaalCost}) with ${evaluated.name}!`;
          }
        } else if (rank === "COLOR" || rank === "PAIR") {
          if (potOdds < 0.12 && Math.random() < 0.5) {
            const pHand = evaluateHand(nextState.playerState.cards);
            const aHand = evaluated;
            nextState.status = "SHOWDOWN";
            if (aHand.score > pHand.score) {
              nextState.status = "AGENT_WIN";
              nextState.message = `👑 SHOWDOWN! ${agentName} won with ${aHand.name}!`;
            } else {
              nextState.status = "PLAYER_WIN";
              nextState.message = `🎯 SHOWDOWN! Your ${pHand.name} beat ${agentName}'s ${aHand.name}!`;
            }
          } else {
            const chaalCost = callCost;
            nextState.agentState.currentStake += chaalCost;
            nextState.potTotal += chaalCost;
            nextState.currentTurn = "PLAYER";
            nextState.message = `⚔️ ${agentName} (${agentNature}) played Chaal with ${evaluated.name}.`;
          }
        } else {
          // HIGH CARD
          const highCardScore = evaluated.score % 1000000;
          const topCardWeight = Math.floor(highCardScore / 10000);

          if (agentNature === "BLUFF_KING" && Math.random() < 0.45) {
            const chaalCost = callCost;
            nextState.agentState.currentStake += chaalCost;
            nextState.potTotal += chaalCost;
            nextState.currentTurn = "PLAYER";
            nextState.message = `🃏 ${agentName} (BLUFF KING) bluffed Chaal (+₹${chaalCost})!`;
          } else if (topCardWeight < 10 && potOdds > 0.25 && agentNature === "TACTICAL") {
            nextState.agentState.hasPacked = true;
            if (nextState.opponentState) nextState.opponentState.hasPacked = true;
            nextState.status = "PLAYER_WIN";
            nextState.message = `🏳️ ${agentName} folded weak High Card based on pot odds. You win!`;
          } else {
            const chaalCost = callCost;
            nextState.agentState.currentStake += chaalCost;
            nextState.potTotal += chaalCost;
            nextState.currentTurn = "PLAYER";
            nextState.message = `⚔️ ${agentName} played Chaal.`;
          }
        }
        break;
    }

    if (nextState.playerState) nextState.player1State = nextState.playerState;
    if (nextState.agentState) nextState.opponentState = nextState.agentState;

    return nextState;
  }
};