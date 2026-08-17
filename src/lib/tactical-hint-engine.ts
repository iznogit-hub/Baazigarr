import { CardData } from "@/components/ui/playing-card";
import { evaluateHand as evaluateTeenPatti } from "@/lib/teen-patti-engine";
import { evaluate7CardHand as evaluatePoker } from "@/lib/poker-engine";
import { BlackjackEngine } from "@/lib/blackjack-engine";

export interface TacticalAdvice {
  gameType: string;
  gameName: string;
  expertName: string;
  expertTitle: string;
  recommendedAction: string;
  actionType: "AGGRESSIVE" | "CONSERVATIVE" | "CAUTIOUS" | "NEUTRAL" | "DEFENSIVE";
  confidenceScore: number; // 0 - 100
  riskLevel: "LOW" | "BALANCED" | "ELEVATED" | "HIGH";
  strategicRationale: string;
  statisticalInsight: string;
  proTip: string;
}

export function generateTacticalHint(
  gameType: string,
  playerCards: CardData[] = [],
  communityCards: CardData[] = [],
  gameState: any = {},
  isBlind: boolean = false
): TacticalAdvice {
  const normalizedGame = gameType || "TEEN_PATTI";

  // 1. BLIND STATE (Teen Patti / Blind Mode)
  if (isBlind && normalizedGame === "TEEN_PATTI") {
    return {
      gameType: normalizedGame,
      gameName: "Teen Patti",
      expertName: "Vikrant 'The Ghost' Roy",
      expertTitle: "Syndicate High-Roller Strategist",
      recommendedAction: "STAY BLIND FOR 1-2 ROUNDS OR SEE CARDS",
      actionType: "CAUTIOUS",
      confidenceScore: 78,
      riskLevel: "BALANCED",
      strategicRationale: "Playing blind costs 50% less chips than seen players (1x vs 2x). Staying blind for 2 rounds exerts psychological and financial pressure on seen opponents.",
      statisticalInsight: "Seen players pay double stake every turn. If your bankroll is comfortable, force them to pay the premium before seeing your cards.",
      proTip: "If opponent raises aggressively more than 2x, click 'SEE CARDS' immediately to evaluate your true hand strength."
    };
  }

  // 2. PROTOCOL SPECIFIC ADVISORY MATRIX
  switch (normalizedGame) {
    case "TEEN_PATTI": {
      if (!playerCards || playerCards.length < 3) {
        return getDefaultAdvice(normalizedGame, "Teen Patti");
      }
      const evalRes = evaluateTeenPatti(playerCards);
      const isGod = evalRes.rank === "TRAIL" || evalRes.rank === "PURE_SEQUENCE";
      const isStrong = evalRes.rank === "SEQUENCE" || evalRes.rank === "COLOR";
      const isPair = evalRes.rank === "PAIR";
      const isHighCard = evalRes.rank === "HIGH_CARD";

      if (isGod) {
        return {
          gameType: normalizedGame,
          gameName: "Teen Patti",
          expertName: "Vikrant 'The Ghost' Roy",
          expertTitle: "Syndicate High-Roller Strategist",
          recommendedAction: "AGGRESSIVE CHAAL / RAISE (MAX POT)",
          actionType: "AGGRESSIVE",
          confidenceScore: 98,
          riskLevel: "LOW",
          strategicRationale: `You hold a ${evalRes.name}! This hand ranks in the top 0.5% of all possible Teen Patti 3-card distributions.`,
          statisticalInsight: "Winning probability heads-up is over 96.8%. Build the pot with Chaal/Raises while avoiding scaring the opponent into an early pack.",
          proTip: "Pace your raises so the opponent continues matching stakes into the pot."
        };
      }

      if (isStrong) {
        return {
          gameType: normalizedGame,
          gameName: "Teen Patti",
          expertName: "Naina 'The Queen' Singh",
          expertTitle: "GTO Probability Analyst",
          recommendedAction: "SOLID CHAAL / CONTROL POT",
          actionType: "AGGRESSIVE",
          confidenceScore: 84,
          riskLevel: "BALANCED",
          strategicRationale: `You hold a strong ${evalRes.name}. In standard heads-up play, Sequences and Colors beat over 82% of opponent starting hands.`,
          statisticalInsight: "Expected Value (EV+) is distinctly positive against standard opponent ranges.",
          proTip: "Match opponent bets and consider requesting a Showdown once pot reaches healthy size."
        };
      }

      if (isPair) {
        const pairRank = playerCards[0]?.value;
        const isHighPair = ["A", "K", "Q", "J", "10"].includes(pairRank);
        return {
          gameType: normalizedGame,
          gameName: "Teen Patti",
          expertName: "Naina 'The Queen' Singh",
          expertTitle: "GTO Probability Analyst",
          recommendedAction: isHighPair ? "CHAAL / CAUTIOUS CALL" : "SMALL CHAAL OR PACK ON HEAVY RAISE",
          actionType: isHighPair ? "CAUTIOUS" : "DEFENSIVE",
          confidenceScore: isHighPair ? 72 : 58,
          riskLevel: isHighPair ? "BALANCED" : "ELEVATED",
          strategicRationale: `You hold ${evalRes.name}. Pairs win approximately 55-65% of random heads-up showdowns, but remain vulnerable to flushes and straights.`,
          statisticalInsight: "Against passive opponents, a high pair is profitable. Against heavy re-raises, pot odds deteriorate.",
          proTip: "Do not over-invest if opponent makes multiple max-limit raises."
        };
      }

      // High card
      const highVal = playerCards[0]?.value;
      const isAceHigh = highVal === "A" || playerCards.some(c => c?.value === "A");
      return {
        gameType: normalizedGame,
        gameName: "Teen Patti",
        expertName: "Vikrant 'The Ghost' Roy",
        expertTitle: "Syndicate High-Roller Strategist",
        recommendedAction: isAceHigh ? "1-ROUND BLUFF OR CHEAP SHOW / PACK" : "PACK (MINIMIZE LOSS)",
        actionType: "DEFENSIVE",
        confidenceScore: isAceHigh ? 45 : 30,
        riskLevel: "HIGH",
        strategicRationale: `You hold ${evalRes.name}. High cards lose to any pair, color, or straight. Pack early to preserve your chip stack.`,
        statisticalInsight: "High Card wins less than 25% of showdowns when opponent has called multiple rounds.",
        proTip: "Folding weak high cards is the cornerstone of long-term bankroll growth."
      };
    }

    case "BLACKJACK": {
      const score = BlackjackEngine.calculateScore(playerCards);
      const is21 = score === 21;
      const isBust = score > 21;
      const isSoft = playerCards.some(c => c?.value === "A") && score <= 21;

      if (isBust) {
        return {
          gameType: normalizedGame,
          gameName: "Blackjack 21",
          expertName: "Dr. Kabir Rao",
          expertTitle: "MIT Blackjack Card Counting Coach",
          recommendedAction: "ROUND CONCLUDED (BUST)",
          actionType: "DEFENSIVE",
          confidenceScore: 100,
          riskLevel: "HIGH",
          strategicRationale: "Hand total exceeded 21 points.",
          statisticalInsight: "Always observe optimal basic strategy chart limits on 12-16.",
          proTip: "Review basic strategy tables: Stand on Hard 17+ regardless of dealer upcard."
        };
      }

      if (is21) {
        return {
          gameType: normalizedGame,
          gameName: "Blackjack 21",
          expertName: "Dr. Kabir Rao",
          expertTitle: "MIT Blackjack Card Counting Coach",
          recommendedAction: "STAND (MAXIMUM 21)",
          actionType: "CONSERVATIVE",
          confidenceScore: 100,
          riskLevel: "LOW",
          strategicRationale: "You hold 21 points! The pinnacle of Blackjack scoring.",
          statisticalInsight: "Dealer can at best tie with another 21.",
          proTip: "Lock in your total with Stand."
        };
      }

      if (score >= 17) {
        return {
          gameType: normalizedGame,
          gameName: "Blackjack 21",
          expertName: "Dr. Kabir Rao",
          expertTitle: "MIT Blackjack Card Counting Coach",
          recommendedAction: "STAND (LOCK TOTAL)",
          actionType: "CONSERVATIVE",
          confidenceScore: 92,
          riskLevel: "LOW",
          strategicRationale: `Total Count is ${score}. Hitting on 17+ has an 76%+ mathematical probability of busting.`,
          statisticalInsight: "Basic Strategy dictates a strict STAND on all Hard 17, 18, 19, and 20 hands.",
          proTip: "Let the dealer take the risk of busting."
        };
      }

      if (score >= 12 && score <= 16) {
        return {
          gameType: normalizedGame,
          gameName: "Blackjack 21",
          expertName: "Dr. Kabir Rao",
          expertTitle: "MIT Blackjack Card Counting Coach",
          recommendedAction: isSoft ? "HIT / DOUBLE DOWN" : "STAND IF DEALER SHOWS 4-6, HIT IF 7-A",
          actionType: "CAUTIOUS",
          confidenceScore: 80,
          riskLevel: "ELEVATED",
          strategicRationale: `Total Count is ${score} (The Stiff Zone). If dealer shows weak upcard (4, 5, 6), they have ~42% bust rate. If dealer shows 7-Ace, you must hit.`,
          statisticalInsight: "12 vs Dealer 4-6: Stand. 12 vs Dealer 2-3 or 7+: Hit.",
          proTip: "Never hit Hard 13-16 when dealer shows a 5 or 6."
        };
      }

      if (score === 10 || score === 11) {
        return {
          gameType: normalizedGame,
          gameName: "Blackjack 21",
          expertName: "Dr. Kabir Rao",
          expertTitle: "MIT Blackjack Card Counting Coach",
          recommendedAction: "DOUBLE DOWN / HIT",
          actionType: "AGGRESSIVE",
          confidenceScore: 90,
          riskLevel: "LOW",
          strategicRationale: `Total Count is ${score}. One 10-value card (30.8% of shoe) immediately yields 20 or 21!`,
          statisticalInsight: "10 and 11 offer the highest mathematical expected value for Doubling Down in Blackjack.",
          proTip: "Double down on 11 whenever dealer shows less than an Ace."
        };
      }

      return {
        gameType: normalizedGame,
        gameName: "Blackjack 21",
        expertName: "Dr. Kabir Rao",
        expertTitle: "MIT Blackjack Card Counting Coach",
        recommendedAction: "HIT (SAFE DRAW)",
        actionType: "AGGRESSIVE",
        confidenceScore: 95,
        riskLevel: "LOW",
        strategicRationale: `Current total is ${score}. You cannot bust with a single hit (lowest remaining cards cannot exceed 21).`,
        statisticalInsight: "Zero bust probability on totals 11 and below.",
        proTip: "Hit freely to build hand total."
      };
    }

    case "POKER": {
      const fullCards = [...playerCards, ...communityCards];
      const score = evaluatePoker(fullCards);
      
      if (score >= 60) {
        return {
          gameType: normalizedGame,
          gameName: "Texas Hold'em",
          expertName: "Zara 'Ace Hunter' Chen",
          expertTitle: "WSOP High-Stakes Pro",
          recommendedAction: "VALUE BET / RAISE (MAX EXTRACT)",
          actionType: "AGGRESSIVE",
          confidenceScore: 94,
          riskLevel: "LOW",
          strategicRationale: "You have formulated a premium poker combination (Flush or better). Your hand is far ahead of standard drawing ranges.",
          statisticalInsight: "Pot equity exceeds 88% against random distributions.",
          proTip: "Bet roughly 50-75% of the pot size to entice calls from weaker pairs and two pairs."
        };
      }

      if (score >= 30) {
        return {
          gameType: normalizedGame,
          gameName: "Texas Hold'em",
          expertName: "Zara 'Ace Hunter' Chen",
          expertTitle: "WSOP High-Stakes Pro",
          recommendedAction: "CALL / CONTROLLED RAISE",
          actionType: "AGGRESSIVE",
          confidenceScore: 78,
          riskLevel: "BALANCED",
          strategicRationale: "You hold Two Pair or Three of a Kind. Strong showdown value, but remain alert for potential straight or flush boards.",
          statisticalInsight: "Strong favorite on paired or dry rainbow boards.",
          proTip: "Check-call on dangerous wet boards with 3 cards of the same suit."
        };
      }

      if (score >= 20) {
        return {
          gameType: normalizedGame,
          gameName: "Texas Hold'em",
          expertName: "Zara 'Ace Hunter' Chen",
          expertTitle: "WSOP High-Stakes Pro",
          recommendedAction: "CHECK / CAUTIOUS CALL",
          actionType: "CAUTIOUS",
          confidenceScore: 62,
          riskLevel: "ELEVATED",
          strategicRationale: "You hold One Pair. Decent marginal holding; best played via pot control (checking or calling small bets).",
          statisticalInsight: "Calling large bets with top pair weak kicker is statistically negative EV over time.",
          proTip: "Do not inflate the pot with weak one-pair hands."
        };
      }

      return {
        gameType: normalizedGame,
        gameName: "Texas Hold'em",
        expertName: "Zara 'Ace Hunter' Chen",
        expertTitle: "WSOP High-Stakes Pro",
        recommendedAction: "CHECK / FOLD TO HEAVY BETS",
        actionType: "DEFENSIVE",
        confidenceScore: 50,
        riskLevel: "HIGH",
        strategicRationale: "High Card holding with no made pair. Unless holding a 4-card flush or open-ended straight draw with strong pot odds, folding is recommended.",
        statisticalInsight: "Unimproved high card has less than 15% showdown win rate post-flop.",
        proTip: "Count your outs (e.g. 9 outs for flush draw = ~36% equity with 2 cards to come)."
      };
    }

    case "HI_LO": {
      const topCard = playerCards[playerCards.length - 1];
      const valMap: Record<string, number> = { "A": 1, "2": 2, "3": 3, "4": 4, "5": 5, "6": 6, "7": 7, "8": 8, "9": 9, "10": 10, "J": 11, "Q": 12, "K": 13 };
      const num = valMap[topCard?.value] || 7;
      const higherOdds = Math.round(((13 - num) / 12) * 100);
      const lowerOdds = 100 - higherOdds;
      const pickHigher = higherOdds > lowerOdds;
      const bestOdds = Math.max(higherOdds, lowerOdds);

      return {
        gameType: normalizedGame,
        gameName: "Hi-Lo Arcade",
        expertName: "Karan 'The Quant' Varma",
        expertTitle: "Algorithmic Odds Architect",
        recommendedAction: pickHigher ? `PREDICT HIGHER (${higherOdds}% ODDS)` : `PREDICT LOWER (${lowerOdds}% ODDS)`,
        actionType: bestOdds >= 75 ? "AGGRESSIVE" : "CAUTIOUS",
        confidenceScore: bestOdds,
        riskLevel: bestOdds >= 75 ? "LOW" : "ELEVATED",
        strategicRationale: `Current card is ${topCard?.value || "7"} (Rank ${num} of 13). Statistical odds favor ${pickHigher ? "HIGHER" : "LOWER"} at ${bestOdds}%.`,
        statisticalInsight: `${13 - num} remaining ranks are higher; ${num - 1} remaining ranks are lower.`,
        proTip: "When base card is 6, 7, or 8, odds hover near 50/50. Consider cashing out your streak."
      };
    }

    case "ANDAR_BAHAR": {
      return {
        gameType: normalizedGame,
        gameName: "Andar Bahar",
        expertName: "Pandit Radhe",
        expertTitle: "Vedic Cards & Math Specialist",
        recommendedAction: "BET ON THE FIRST-DEALT SIDE (ANDAR / BAHAR)",
        actionType: "NEUTRAL",
        confidenceScore: 70,
        riskLevel: "BALANCED",
        strategicRationale: "Andar Bahar has nearly even 50/50 odds, but the side receiving the very first card holds a slight theoretical edge (approx 51.5% probability).",
        statisticalInsight: "Black Joker starts on Andar; Red Joker starts on Bahar in standard table rules.",
        proTip: "Maintain disciplined bankroll unit sizing since rounds resolve rapidly."
      };
    }

    case "RUMMY": {
      return {
        gameType: normalizedGame,
        gameName: "Indian Rummy",
        expertName: "Siddharth 'Pure Run' Joshi",
        expertTitle: "National Rummy Federation Grandmaster",
        recommendedAction: "SECURE PURE SEQUENCE FIRST • DISCARD HIGH UNMELDED CARDS",
        actionType: "CAUTIOUS",
        confidenceScore: 88,
        riskLevel: "BALANCED",
        strategicRationale: "A valid declaration strictly requires a Pure Sequence without Jokers. Without it, all your cards count as full penalty points.",
        statisticalInsight: "Discard high unmelded face cards (A, K, Q, J = 10 pts) early to reduce risk if opponent declares unexpectedly.",
        proTip: "Hold wild Jokers in reserve to complete your 2nd sequence or sets."
      };
    }

    case "BACCARAT": {
      return {
        gameType: normalizedGame,
        gameName: "Baccarat 9",
        expertName: "Mr. Jean-Luc Macau",
        expertTitle: "Monte Carlo Casino Consultant",
        recommendedAction: "BET ON BANKER (LOWEST HOUSE EDGE: 1.06%)",
        actionType: "CONSERVATIVE",
        confidenceScore: 85,
        riskLevel: "LOW",
        strategicRationale: "Statistically, the Banker bet wins 45.86% of rounds (excluding ties) vs Player at 44.62%. It has the mathematically lowest casino advantage.",
        statisticalInsight: "Avoid Tie bets (14.4% house edge) despite the alluring 8:1 payout.",
        proTip: "Banker bet remains the gold standard in optimal Baccarat play."
      };
    }

    case "CALL_BREAK": {
      return {
        gameType: normalizedGame,
        gameName: "Call Break",
        expertName: "Captain Arjun Thapa",
        expertTitle: "Himalayan Trick-Taking Champion",
        recommendedAction: "HOLD SPADES (TRUMP) • LEAD OFF-SUIT ACES EARLY",
        actionType: "AGGRESSIVE",
        confidenceScore: 86,
        riskLevel: "BALANCED",
        strategicRationale: "Spades ♠ is permanent Trump. Cash in off-suit Aces early before opponents void the suit and trump your high cards.",
        statisticalInsight: "Save high Spades (A♠, K♠) to win crucial target trick counts near end of round.",
        proTip: "Never underbid to play safe; bid accurately based on guaranteed Aces and Trump count."
      };
    }

    case "BLUFF": {
      return {
        gameType: normalizedGame,
        gameName: "Bluff Master",
        expertName: "Vikram 'Poker Face' Malhotra",
        expertTitle: "Psychological Game Theorist",
        recommendedAction: "TELL TRUTH ON LARGE PILES • BLUFF DISCARD ON SMALL PILES",
        actionType: "CAUTIOUS",
        confidenceScore: 75,
        riskLevel: "BALANCED",
        strategicRationale: "When the center pile is huge, opponents expect you to bluff. Playing the truth baits them into calling false bluffs and taking the entire pile.",
        statisticalInsight: "Only bluff single trash cards when the penalty pile is small.",
        proTip: "Track the ranks opponent declared earlier to catch them repeating ranks they cannot hold."
      };
    }

    case "BIG_TWO": {
      return {
        gameType: normalizedGame,
        gameName: "Big Two",
        expertName: "Master Kenji Lee",
        expertTitle: "Asian Card Arena Sovereign",
        recommendedAction: "HOLD 2♠ TO REGAIN TABLE CONTROL",
        actionType: "AGGRESSIVE",
        confidenceScore: 90,
        riskLevel: "LOW",
        strategicRationale: "The 2 of Spades is the single highest card in the game. Use it strategically to break opponent streaks and dictate the combination type.",
        statisticalInsight: "5-card poker combinations (Full House, Flush, Straight) shed cards far faster than singles.",
        proTip: "Shed high card triples and pairs first when you have control."
      };
    }

    case "GIN_RUMMY": {
      return {
        gameType: normalizedGame,
        gameName: "Gin Rummy",
        expertName: "Nadia 'Knockout' Green",
        expertTitle: "Las Vegas Gin Master",
        recommendedAction: "KNOCK EARLY IF DEADWOOD <= 6 • TARGET GIN ON MULTIPLE RUNS",
        actionType: "AGGRESSIVE",
        confidenceScore: 82,
        riskLevel: "BALANCED",
        strategicRationale: "Knocking early (turns 4-6) catches opponents holding high unmelded deadwood (20-40 pts).",
        statisticalInsight: "Holding pairs that connect with runs creates 2-way draw triangles.",
        proTip: "Dump 10-point cards early to minimize undercut vulnerability."
      };
    }

    case "EUCHRE": {
      return {
        gameType: normalizedGame,
        gameName: "Euchre",
        expertName: "Col. Thomas Miller",
        expertTitle: "Midwest Euchre Tournament Director",
        recommendedAction: "LEAD TRUMP IF HOLDING BOTH BOWERS",
        actionType: "AGGRESSIVE",
        confidenceScore: 92,
        riskLevel: "LOW",
        strategicRationale: "Right Bower (J of Trump) and Left Bower (J of same color) are unbeatable. Leading them extracts opponent trumps immediately.",
        statisticalInsight: "Securing 3 tricks fulfills the contract for points.",
        proTip: "If you call Trump, take responsibility for winning at least 2 of the 3 required tricks."
      };
    }

    case "SIXTY_SIX": {
      return {
        gameType: normalizedGame,
        gameName: "Sixty-Six",
        expertName: "Baron Von Schneider",
        expertTitle: "Viennese Schnapsen Grandmaster",
        recommendedAction: "DECLARE ROYAL MARRIAGE (40 PTS) OR CASH ACES (11 PTS)",
        actionType: "AGGRESSIVE",
        confidenceScore: 88,
        riskLevel: "BALANCED",
        strategicRationale: "First to 66 points wins. A Trump Marriage (40 pts) plus winning one trick with an Ace (11 pts + 10 pts = 21 pts) reaches 61 points instantly.",
        statisticalInsight: "Tens are worth 10 points and rank higher than Kings (4 pts) in trick power.",
        proTip: "Close the talon when you can count guaranteed 66 points from your hand."
      };
    }

    case "SPITE_AND_MALICE": {
      return {
        gameType: normalizedGame,
        gameName: "Spite & Malice",
        expertName: "Elena 'The Solver' Petrova",
        expertTitle: "Combinatorial Puzzle Master",
        recommendedAction: "PLAY FROM PAY-OFF PILE FIRST • SAVE WILD KINGS FOR HIGHER RANKS",
        actionType: "AGGRESSIVE",
        confidenceScore: 85,
        riskLevel: "BALANCED",
        strategicRationale: "Winning requires emptying your 20-card Pay-Off pile. Always prioritize plays that clear the top Pay-Off card over hand plays.",
        statisticalInsight: "Avoid playing intermediate cards if it immediately unlocks your opponent's top Pay-Off card.",
        proTip: "Use discard piles to organize cards in reverse rank (e.g. Q, J, 10) for cascading plays."
      };
    }

    case "CANASTA": {
      return {
        gameType: normalizedGame,
        gameName: "Canasta",
        expertName: "Maria 'Canasta' Del Sol",
        expertTitle: "South American Melds Specialist",
        recommendedAction: "BUILD NATURAL CANASTA (500 PTS) • ACCUMULATE DISCARD PILE",
        actionType: "AGGRESSIVE",
        confidenceScore: 84,
        riskLevel: "BALANCED",
        strategicRationale: "Natural Canastas (7 matching cards with zero wildcards) score 500 bonus points versus 300 for mixed.",
        statisticalInsight: "Picking up a large frozen discard pile swings the game score decisively.",
        proTip: "Freeze the discard pile with Wildcards or Black 3s when opponent has low cards in hand."
      };
    }

    default: {
      return getDefaultAdvice(normalizedGame, normalizedGame.replace(/_/g, " "));
    }
  }
}

function getDefaultAdvice(gameType: string, gameName: string): TacticalAdvice {
  return {
    gameType,
    gameName,
    expertName: "Syndicate AI Tactician",
    expertTitle: "Autonomous Probability Engine",
    recommendedAction: "MAINTAIN DISCIPLINED BET SIZING & OBSERVE SUIT HIERARCHY",
    actionType: "NEUTRAL",
    confidenceScore: 75,
    riskLevel: "BALANCED",
    strategicRationale: `Evaluate current card combinations and trump hierarchy in ${gameName}. Protect your stack and seize positive expectation opportunities.`,
    statisticalInsight: "Consistency and bankroll management yield over 65% long-term edge in heads-up matches.",
    proTip: "Press 'H' at any time to inspect the full Suit Hierarchy & Hand Rankings chart."
  };
}
