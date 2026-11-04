export interface ExampleCard {
  suit: '♠' | '♥' | '♦' | '♣' | 'spades' | 'hearts' | 'diamonds' | 'clubs';
  value: string;
}

export interface HandRankItem {
  rank: number;
  name: string;
  nameHi?: string;
  description: string;
  descriptionHi?: string;
  payoutOrOdds?: string;
  exampleCards: ExampleCard[];
  badge?: string;
}

export interface SuitRankInfo {
  order: Array<{
    suit: 'spades' | 'hearts' | 'diamonds' | 'clubs';
    symbol: '♠' | '♥' | '♦' | '♣';
    name: string;
    rank: number;
    color: string;
    description?: string;
  }>;
  explanation: string;
  trumpRule?: string;
}

export interface GameRuleData {
  id: string;
  name: string;
  tagline: string;
  category: 'popular' | 'tricks' | 'casino' | 'melds';
  badge: string;
  color: string;
  deckSize: string;
  playerCount: string;
  overview: string;
  overviewHi?: string;
  howToPlay: Array<{
    step: number;
    title: string;
    desc: string;
  }>;
  suitRanking: SuitRankInfo;
  handRankings: HandRankItem[];
  scoringSummary?: Array<{
    item: string;
    points: string;
    desc: string;
  }>;
  proTips: string[];
}

export const GAME_RULES_DATA: Record<string, GameRuleData> = {
  TEEN_PATTI: {
    id: "TEEN_PATTI",
    name: "Tactical Blade Duel (3-Strike)",
    tagline: "Kai's 3-Strike Kinetic Combat Protocol",
    category: "popular",
    badge: "CORE ARENA",
    color: "text-[#00F0FF]",
    deckSize: "3 Kinetic Blade Charges",
    playerCount: "1v1 Head-to-Head Clash",
    overview: "Tactical Blade Duel is Kai's signature combat protocol. Strike with dual obsidian daggers in rapid 3-beat sequences. Switch between Blind Stance (unfocused 1x overdrive) and Focused Stance (2x hype concentration) before triggering the final execution clash.",
    overviewHi: "Kai ka signature 3-strike kinetic protocol: Blind Stance me half overdrive se strike karein ya Focused Stance me 2x hype deploy karein.",
    howToPlay: [
      { step: 1, title: "Combat Ante", desc: "Both operatives deposit equal combat stakes into the central domain pool." },
      { step: 2, title: "Blade Charging", desc: "Each operative primes 3 kinetic blade strike charges." },
      { step: 3, title: "Blind vs Focused Stance", desc: "Strike without target lock ('BLIND RUSH' at 1x cost) or focus tactical sight ('FOCUSED STANCE' at 2x cost)." },
      { step: 4, title: "Combat Exchanges", desc: "Escalate kinetic force, match strikes, or 'DISENGAGE' to preserve Soul Slag." },
      { step: 5, title: "Execution Clash", desc: "When clash resolves, compare 3-strike formation rankings. Superior formation claims the sector bounty." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Spades (Hukam)", rank: 1, color: "text-[#00F0FF]", description: "Highest in tie-breaker comparisons" },
        { suit: "hearts", symbol: "♥", name: "Hearts (Paan)", rank: 2, color: "text-rose-500", description: "Second highest suit" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds (Eent)", rank: 3, color: "text-amber-400", description: "Third highest suit" },
        { suit: "clubs", symbol: "♣", name: "Clubs (Chidi)", rank: 4, color: "text-indigo-400", description: "Fourth suit" }
      ],
      explanation: "Card rank order is A (High) > K > Q > J > 10 > 9 > 8 > 7 > 6 > 5 > 4 > 3 > 2 (Low). When ranks are identical, suit hierarchy (♠ > ♥ > ♦ > ♣) acts as a tie-breaker.",
      trumpRule: "No trump suit in standard Teen Patti."
    },
    handRankings: [
      {
        rank: 1,
        name: "Trail / Trio (Three of a Kind)",
        nameHi: "Teen Ekke / Trio",
        description: "Three cards of identical numerical rank. A-A-A is the absolute highest, followed by K-K-K down to 2-2-2.",
        payoutOrOdds: "0.24% • Highest Rank",
        badge: "GOD TIER",
        exampleCards: [{ suit: "♠", value: "A" }, { suit: "♥", value: "A" }, { suit: "♦", value: "A" }]
      },
      {
        rank: 2,
        name: "Pure Sequence (Straight Flush / Pakki Rohn)",
        nameHi: "Pure Sequence / Pakki Rohn",
        description: "Three consecutive cards of the identical suit. A-K-Q is highest, A-2-3 is second highest, 4-3-2 is lowest.",
        payoutOrOdds: "0.22% • Ultra Rare",
        badge: "ELITE",
        exampleCards: [{ suit: "♠", value: "A" }, { suit: "♠", value: "K" }, { suit: "♠", value: "Q" }]
      },
      {
        rank: 3,
        name: "Sequence (Regular Straight / Normal Rohn)",
        nameHi: "Sequence / Straight",
        description: "Three consecutive cards not all in the same suit. (e.g., A♠ - K♥ - Q♦).",
        payoutOrOdds: "3.26% • Strong",
        badge: "HIGH",
        exampleCards: [{ suit: "♠", value: "A" }, { suit: "♥", value: "K" }, { suit: "♦", value: "Q" }]
      },
      {
        rank: 4,
        name: "Color / Flush (Rang)",
        nameHi: "Color / Flush",
        description: "Three cards of the same suit that are not in sequence. Higher card values take priority.",
        payoutOrOdds: "4.96% • Medium-High",
        badge: "STRONG",
        exampleCards: [{ suit: "♥", value: "K" }, { suit: "♥", value: "J" }, { suit: "♥", value: "8" }]
      },
      {
        rank: 5,
        name: "Pair (Joda / Double)",
        nameHi: "Pair / Joda",
        description: "Two cards of the same rank plus one kicker card. A-A-K is highest pair, 2-2-3 is lowest.",
        payoutOrOdds: "16.94% • Common",
        badge: "MID",
        exampleCards: [{ suit: "♠", value: "K" }, { suit: "♦", value: "K" }, { suit: "♣", value: "9" }]
      },
      {
        rank: 6,
        name: "High Card (Matha / Top Card)",
        nameHi: "High Card / Matha",
        description: "Three mixed cards with no matching ranks or suits. Comparison begins with highest single card.",
        payoutOrOdds: "74.39% • Basic",
        badge: "BASIC",
        exampleCards: [{ suit: "♠", value: "A" }, { suit: "♦", value: "J" }, { suit: "♣", value: "4" }]
      }
    ],
    proTips: [
      "Play Blind for 2-3 rounds when stack is healthy to force Seen opponents to pay double.",
      "If you hold an Ace High card with no pair, Pack early if opponent raises high.",
      "Pure Sequence A-2-3 beats K-Q-J in Indian standard rules."
    ]
  },

  POKER: {
    id: "POKER",
    name: "Occult Army Clash (5-Tier)",
    tagline: "5-Tier Occult Squad Clash with K-Pop Rhythm QTE",
    category: "popular",
    badge: "5-TIER SQUAD",
    color: "text-amber-400",
    deckSize: "5-Tier Squad Formations",
    playerCount: "1v1 Head-to-Head Clash",
    overview: "Occult Army Clash pits your 5-tier agency squad (Fanatics, Trainees, Ciphers, Titans, Apex Sub-Bosses) against rogue Shikigami bosses. Assemble cohesive strike formations to break the enemy frontline.",
    howToPlay: [
      { step: 1, title: "Frontline Stakes", desc: "Small & Big Overdrive stakes are committed to the battlefield." },
      { step: 2, title: "Squad Priming", desc: "Each commander primes 2 private operative seals." },
      { step: 3, title: "The Frontline Clash", desc: "3 community tactical battlefield zones are revealed. First formation response round." },
      { step: 4, title: "The Overdrive Surge", desc: "4th and 5th battlefield frequencies deploy. Match lines, surge overdrive, or fall back." },
      { step: 5, title: "Final Resolution", desc: "Best 5-unit formation from 7 deployed seals breaches the enemy line." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Spades", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "In Texas Hold'em, suits are equally ranked in standard pot distribution. Split pot occurs if card values match perfectly.",
      trumpRule: "No trump suit."
    },
    handRankings: [
      {
        rank: 1,
        name: "Royal Flush",
        description: "A, K, Q, J, 10 all in the identical suit. The unbeatable hand.",
        payoutOrOdds: "1 in 649,740",
        badge: "IMMORTAL",
        exampleCards: [{ suit: "♠", value: "A" }, { suit: "♠", value: "K" }, { suit: "♠", value: "Q" }, { suit: "♠", value: "J" }, { suit: "♠", value: "10" }]
      },
      {
        rank: 2,
        name: "Straight Flush",
        description: "Five consecutive cards of the same suit (e.g., 9-8-7-6-5 of Hearts).",
        payoutOrOdds: "1 in 72,192",
        badge: "MYTHIC",
        exampleCards: [{ suit: "♥", value: "9" }, { suit: "♥", value: "8" }, { suit: "♥", value: "7" }, { suit: "♥", value: "6" }, { suit: "♥", value: "5" }]
      },
      {
        rank: 3,
        name: "Four of a Kind (Quads)",
        description: "Four cards of identical numerical rank plus one kicker.",
        payoutOrOdds: "1 in 4,165",
        badge: "LEGENDARY",
        exampleCards: [{ suit: "♠", value: "K" }, { suit: "♥", value: "K" }, { suit: "♦", value: "K" }, { suit: "♣", value: "K" }, { suit: "♠", value: "A" }]
      },
      {
        rank: 4,
        name: "Full House (Boat)",
        description: "Three cards of one rank combined with a pair of another rank.",
        payoutOrOdds: "1 in 694",
        badge: "ELITE",
        exampleCards: [{ suit: "♠", value: "J" }, { suit: "♥", value: "J" }, { suit: "♦", value: "J" }, { suit: "♣", value: "8" }, { suit: "♦", value: "8" }]
      },
      {
        rank: 5,
        name: "Flush",
        description: "Any 5 cards of the same suit, not in sequence.",
        payoutOrOdds: "1 in 508",
        badge: "HIGH",
        exampleCards: [{ suit: "♦", value: "A" }, { suit: "♦", value: "J" }, { suit: "♦", value: "9" }, { suit: "♦", value: "5" }, { suit: "♦", value: "2" }]
      },
      {
        rank: 6,
        name: "Straight",
        description: "Five consecutive cards of mixed suits.",
        payoutOrOdds: "1 in 254",
        badge: "STRONG",
        exampleCards: [{ suit: "♠", value: "10" }, { suit: "♥", value: "9" }, { suit: "♦", value: "8" }, { suit: "♣", value: "7" }, { suit: "♠", value: "6" }]
      },
      {
        rank: 7,
        name: "Three of a Kind (Set / Trips)",
        description: "Three cards of the same rank plus two unrelated kickers.",
        payoutOrOdds: "1 in 47",
        badge: "MID",
        exampleCards: [{ suit: "♠", value: "Q" }, { suit: "♥", value: "Q" }, { suit: "♦", value: "Q" }, { suit: "♣", value: "7" }, { suit: "♠", value: "3" }]
      },
      {
        rank: 8,
        name: "Two Pair",
        description: "Two distinct pairs of cards plus one kicker.",
        payoutOrOdds: "1 in 21",
        badge: "MID",
        exampleCards: [{ suit: "♠", value: "10" }, { suit: "♥", value: "10" }, { suit: "♦", value: "6" }, { suit: "♣", value: "6" }, { suit: "♠", value: "K" }]
      },
      {
        rank: 9,
        name: "One Pair",
        description: "Two cards of matching rank plus three kickers.",
        payoutOrOdds: "1 in 2.4",
        badge: "COMMON",
        exampleCards: [{ suit: "♠", value: "A" }, { suit: "♦", value: "A" }, { suit: "♣", value: "K" }, { suit: "♥", value: "8" }, { suit: "♠", value: "4" }]
      },
      {
        rank: 10,
        name: "High Card",
        description: "No pair or combination; highest card determines hand power.",
        payoutOrOdds: "1 in 1.99",
        badge: "LOW",
        exampleCards: [{ suit: "♠", value: "A" }, { suit: "♥", value: "Q" }, { suit: "♦", value: "9" }, { suit: "♣", value: "6" }, { suit: "♠", value: "2" }]
      }
    ],
    proTips: [
      "Pocket Pairs (e.g. AA, KK, QQ) give a huge pre-flop equity advantage.",
      "Calculate pot odds before calling all-in raises on flush draws."
    ]
  },

  BLACKJACK: {
    id: "BLACKJACK",
    name: "128 BPM Rhythm Assault",
    tagline: "Limit Break 21: High-Frequency Beat-Drop Combat",
    category: "popular",
    badge: "128 BPM",
    color: "text-indigo-400",
    deckSize: "Demonic Rhythm Frequency",
    playerCount: "1 Commander vs Sector Boss",
    overview: "Aim for a harmonic frequency score closest to 21 without overloading your demonic core (overcharging). Sync beat-drop strikes with the 128 BPM K-Pop anthem to maximize damage.",
    howToPlay: [
      { step: 1, title: "Combat Ante", desc: "Commit Soul Slag stakes to initialize the rhythm clash." },
      { step: 2, title: "Opening Frequency", desc: "You receive 2 initial frequency charges; the sector boss shows 1 active charge." },
      { step: 3, title: "Combat Actions", desc: "Beat-Drop Strike (trigger extra frequency pulse), Lock Frequency (store charge), or Limit Break 2x (double down for final blow)." },
      { step: 4, title: "Boss Retaliation", desc: "Sector boss charges frequency until reaching threshold 17." },
      { step: 5, title: "Climax Resolution", desc: "Perfect 21 Limit Break triggers instant critical overdrive." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Spades", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "Suits do not impact hand rank or card values in Blackjack 21.",
      trumpRule: "None"
    },
    handRankings: [
      {
        rank: 1,
        name: "Natural Blackjack (2-Card 21)",
        description: "Ace + any 10-point card (10, J, Q, K). Pays 3:2 payout.",
        payoutOrOdds: "3:2 Payout (1.5x)",
        badge: "NATURAL 21",
        exampleCards: [{ suit: "♠", value: "A" }, { suit: "♠", value: "K" }]
      },
      {
        rank: 2,
        name: "Multi-Card 21",
        description: "3 or more cards summing exactly to 21 points.",
        payoutOrOdds: "1:1 Payout",
        badge: "PERFECT 21",
        exampleCards: [{ suit: "♥", value: "7" }, { suit: "♦", value: "8" }, { suit: "♣", value: "6" }]
      },
      {
        rank: 3,
        name: "Hard 20 (Ten-Ten)",
        description: "Two 10-value cards (e.g., K-Q, 10-J). Very high win percentage.",
        payoutOrOdds: "1:1 Payout",
        badge: "STRONG",
        exampleCards: [{ suit: "♠", value: "K" }, { suit: "♥", value: "Q" }]
      },
      {
        rank: 4,
        name: "Soft 18 - 20 (Ace hands)",
        description: "Hands containing an Ace counting as 11 (e.g. A-8, A-9).",
        payoutOrOdds: "1:1 Payout",
        badge: "FLEXIBLE",
        exampleCards: [{ suit: "♦", value: "A" }, { suit: "♣", value: "8" }]
      },
      {
        rank: 5,
        name: "Hard 17 - 19",
        description: "Standard solid totals where Standing is recommended against weak dealer cards.",
        payoutOrOdds: "1:1 Payout",
        badge: "STAND READY",
        exampleCards: [{ suit: "♠", value: "10" }, { suit: "♦", value: "8" }]
      },
      {
        rank: 6,
        name: "Bust (> 21)",
        description: "Hand total exceeds 21. Automatic loss.",
        payoutOrOdds: "Loss",
        badge: "BUSTED",
        exampleCards: [{ suit: "♠", value: "10" }, { suit: "♥", value: "8" }, { suit: "♦", value: "6" }]
      }
    ],
    proTips: [
      "Always Stand on Hard 17 or higher.",
      "Double down on 11 when dealer shows 2 through 10.",
      "Never take insurance; the house edge is mathematically too high."
    ]
  },

  HI_LO: {
    id: "HI_LO",
    name: "Hi-Lo Arcade",
    tagline: "Rapid-Fire Card Prediction Multiplier",
    category: "popular",
    badge: "RAPID",
    color: "text-pink-400",
    deckSize: "52 Cards",
    playerCount: "1 Player vs Table",
    overview: "A card is revealed on the table. Predict whether the next mystery card will have a Higher or Lower rank to climb score multipliers.",
    howToPlay: [
      { step: 1, title: "Base Card Dealt", desc: "A starting face-up card appears on the table." },
      { step: 2, title: "Make Prediction", desc: "Click HIGHER or LOWER before timer runs out." },
      { step: 3, title: "Card Flip", desc: "Next card is dealt. If your guess is correct, you win and multi-streak increases." },
      { step: 4, title: "Cash Out or Push", desc: "Collect your accumulated winnings or continue streak for exponential bonus." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Spades", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "Card values rank: King (13) > Queen (12) > Jack (11) > 10 > 9 > 8 > 7 > 6 > 5 > 4 > 3 > 2 > Ace (1). Equal ranks result in a tie push.",
      trumpRule: "None"
    },
    handRankings: [
      {
        rank: 1,
        name: "King (Top High)",
        description: "Highest rank in Hi-Lo. Safest 'LOWER' prediction on board.",
        payoutOrOdds: "Safe Lower",
        badge: "CEILING",
        exampleCards: [{ suit: "♠", value: "K" }]
      },
      {
        rank: 2,
        name: "Face Cards (Q, J, 10)",
        description: "High probability for 'LOWER' predictions.",
        payoutOrOdds: "High Odds",
        badge: "HIGH RANGE",
        exampleCards: [{ suit: "♥", value: "Q" }, { suit: "♦", value: "J" }]
      },
      {
        rank: 3,
        name: "Mid Cards (6, 7, 8)",
        description: "The 50/50 danger zone offering higher risk and reward multipliers.",
        payoutOrOdds: "High Multiplier",
        badge: "50/50 DANGER",
        exampleCards: [{ suit: "♠", value: "7" }]
      },
      {
        rank: 4,
        name: "Low Cards (2, 3, 4)",
        description: "High probability for 'HIGHER' predictions.",
        payoutOrOdds: "High Odds",
        badge: "LOW RANGE",
        exampleCards: [{ suit: "♣", value: "3" }]
      },
      {
        rank: 5,
        name: "Ace (Floor Low)",
        description: "Lowest rank in Hi-Lo. Safest 'HIGHER' prediction on board.",
        payoutOrOdds: "Safe Higher",
        badge: "FLOOR",
        exampleCards: [{ suit: "♦", value: "A" }]
      }
    ],
    proTips: [
      "When card is 2 or 3, betting HIGHER has over 85% statistical win probability.",
      "When card is King, betting LOWER has over 90% statistical probability."
    ]
  },

  ANDAR_BAHAR: {
    id: "ANDAR_BAHAR",
    name: "Andar Bahar",
    tagline: "Classic 50/50 Desi Match Point",
    category: "casino",
    badge: "50/50 ODDS",
    color: "text-emerald-400",
    deckSize: "52 Cards",
    playerCount: "1 Player vs Table",
    overview: "A single 'Joker' card is dealt face-up in the center. Players bet on whether a matching rank card will land on 'Andar' (Inside) or 'Bahar' (Outside).",
    howToPlay: [
      { step: 1, title: "Joker Card Revealed", desc: "Dealer cuts and shows the central Joker target card." },
      { step: 2, title: "Place Bet", desc: "Select ANDAR or BAHAR and set your stake." },
      { step: 3, title: "Alternating Deal", desc: "Cards are dealt one by one alternately to Andar then Bahar." },
      { step: 4, title: "Rank Match Victory", desc: "First side to receive any card with matching rank wins the round!" }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Spades", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "Suit does not matter in Andar Bahar; only matching the numerical rank of the Joker card triggers victory.",
      trumpRule: "First dealt side gets a slight mathematical edge (Andar starts if Joker is black suit; Bahar if red suit)."
    },
    handRankings: [
      {
        rank: 1,
        name: "Target Joker Match",
        description: "Any card that shares the same face value / rank as the central Joker card.",
        payoutOrOdds: "1:1 Payout",
        badge: "WINNING HIT",
        exampleCards: [{ suit: "♠", value: "8" }, { suit: "♥", value: "8" }]
      },
      {
        rank: 2,
        name: "First 5 Cards Match",
        description: "Matching the Joker within the first 5 dealt cards yields rapid round resolution.",
        payoutOrOdds: "Fast Payout",
        badge: "EARLY HIT",
        exampleCards: [{ suit: "♦", value: "K" }, { suit: "♣", value: "K" }]
      },
      {
        rank: 3,
        name: "Deep Deal Match (15+ Cards)",
        description: "When the deck goes deep before matching, suspense and excitement peaks.",
        payoutOrOdds: "1:1 Payout",
        badge: "LONG RUN",
        exampleCards: [{ suit: "♠", value: "3" }, { suit: "♥", value: "3" }]
      }
    ],
    proTips: [
      "Andar has roughly 51.5% win rate when it receives the first card of the deal.",
      "Bet consistently on the side that receives the first card."
    ]
  },

  RUMMY: {
    id: "RUMMY",
    name: "Shikigami Domain Purge",
    tagline: "13-Arcana Seal Formation & Domain Expansion",
    category: "popular",
    badge: "DOMAIN PURGE",
    color: "text-purple-400",
    deckSize: "Occult Arcana Deck",
    playerCount: "1v1 Head-to-Head Clash",
    overview: "Cleanse corrupted demonic frequency zones by aligning pure sequences of Arcana seals. Assemble a full 13-seal formation to trigger the reality-warping Domain Expansion finisher.",
    howToPlay: [
      { step: 1, title: "13 Seals Primed", desc: "Each commander receives 13 occult seals; wild Arcana Joker is drawn." },
      { step: 2, title: "Draw Seal", desc: "On your turn, summon one seal from the occult pool or harvest from the slag pile." },
      { step: 3, title: "Form Sequences", desc: "Align seals into Pure Sequences and harmonic Arcana sets." },
      { step: 4, title: "Domain Expansion", desc: "Purge 1 unaligned seal and trigger the 13-seal Domain Expansion finisher." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Spades", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "Suits are equal in Rummy. The focus is on matching suits for Sequences and different suits for Sets.",
      trumpRule: "Wild Joker card substitutes for any card in impure sequences and sets."
    },
    handRankings: [
      {
        rank: 1,
        name: "Pure Sequence (Mandatory 1st Life)",
        description: "3 or 4 consecutive cards of identical suit without any wild Joker substitute.",
        payoutOrOdds: "Mandatory",
        badge: "1ST LIFE",
        exampleCards: [{ suit: "♠", value: "4" }, { suit: "♠", value: "5" }, { suit: "♠", value: "6" }]
      },
      {
        rank: 2,
        name: "Second Sequence (2nd Life)",
        description: "Can be Pure OR Impure (utilizing a Wild Joker card to complete consecutive run).",
        payoutOrOdds: "Mandatory",
        badge: "2ND LIFE",
        exampleCards: [{ suit: "♥", value: "8" }, { suit: "♥", value: "9" }, { suit: "♥", value: "10" }]
      },
      {
        rank: 3,
        name: "Set (3 or 4 Same Rank Different Suits)",
        description: "Group of 3 or 4 cards with same numerical rank in distinct suits (e.g. 7♠-7♥-7♦).",
        payoutOrOdds: "Valid Meld",
        badge: "SET",
        exampleCards: [{ suit: "♠", value: "7" }, { suit: "♥", value: "7" }, { suit: "♦", value: "7" }]
      },
      {
        rank: 4,
        name: "4-Card Sequence",
        description: "A longer sequence of 4 consecutive cards in the same suit.",
        payoutOrOdds: "Valid Run",
        badge: "4-CARD RUN",
        exampleCards: [{ suit: "♦", value: "9" }, { suit: "♦", value: "10" }, { suit: "♦", value: "J" }, { suit: "♦", value: "Q" }]
      }
    ],
    proTips: [
      "Prioritize making a Pure Sequence before anything else; without it, all other melds count as full deadwood points.",
      "Discard high-value unmelded cards (A, K, Q, J = 10 pts each) early to minimize penalty on opponent declare."
    ]
  },

  BACCARAT: {
    id: "BACCARAT",
    name: "Baccarat 9",
    tagline: "Macau High Roller Baccarat 9",
    category: "casino",
    badge: "WHALE",
    color: "text-yellow-300",
    deckSize: "52 Cards (8-Deck Shoe)",
    playerCount: "1 Player vs Table",
    overview: "Bet on Player, Banker, or Tie. Two 2-card hands are dealt; hand value closest to 9 points wins. 10s and Face cards are 0 points.",
    howToPlay: [
      { step: 1, title: "Place Bet", desc: "Wager on Player (1:1), Banker (0.95:1), or Tie (8:1)." },
      { step: 2, title: "Initial 2-Card Deal", desc: "Player and Banker receive 2 cards each." },
      { step: 3, title: "Point Calculation", desc: "Sum card values modulo 10 (e.g., 7 + 8 = 15 ➔ 5 points)." },
      { step: 4, title: "Natural Win / 3rd Card Rule", desc: "Natural 8 or 9 ends round immediately with a win." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Spades", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "Suits do not impact Baccarat scoring.",
      trumpRule: "None"
    },
    handRankings: [
      {
        rank: 1,
        name: "Natural 9 (Highest Possible Hand)",
        description: "First two cards totaling exactly 9 points (e.g. 5+4, 9+0).",
        payoutOrOdds: "Top Rank",
        badge: "NATURAL 9",
        exampleCards: [{ suit: "♠", value: "5" }, { suit: "♥", value: "4" }]
      },
      {
        rank: 2,
        name: "Natural 8",
        description: "First two cards totaling 8 points (e.g. 8+K).",
        payoutOrOdds: "Strong",
        badge: "NATURAL 8",
        exampleCards: [{ suit: "♦", value: "8" }, { suit: "♣", value: "K" }]
      },
      {
        rank: 3,
        name: "Hand Total 7",
        description: "Solid standing score after 2 or 3 cards.",
        payoutOrOdds: "1:1 Payout",
        badge: "STAND",
        exampleCards: [{ suit: "♠", value: "4" }, { suit: "♦", value: "3" }]
      },
      {
        rank: 4,
        name: "Hand Total 6",
        description: "Player stands on 6 or 7.",
        payoutOrOdds: "1:1 Payout",
        badge: "MID",
        exampleCards: [{ suit: "♥", value: "6" }, { suit: "♣", value: "Q" }]
      },
      {
        rank: 5,
        name: "Baccarat / Zero (0 Points)",
        description: "Cards total ending in 0 (e.g., 10+K = 0, 4+6 = 0).",
        payoutOrOdds: "Lowest Total",
        badge: "ZERO PTS",
        exampleCards: [{ suit: "♠", value: "10" }, { suit: "♥", value: "K" }]
      }
    ],
    proTips: [
      "Banker bet has the lowest house edge (1.06%) in the entire casino.",
      "Tie bets have high payouts (8:1) but high house edge (14.4%)."
    ]
  },

  WAR: {
    id: "WAR",
    name: "Casino War",
    tagline: "Single Card High-Rank Warfare",
    category: "casino",
    badge: "BRUTAL",
    color: "text-red-400",
    deckSize: "52 Cards",
    playerCount: "1 Player vs Dealer",
    overview: "Both player and dealer are dealt 1 card. Highest card rank wins. On tie, you can Surrender or GO TO WAR for double stakes.",
    howToPlay: [
      { step: 1, title: "Place Bet", desc: "Wager your chips on the battle table." },
      { step: 2, title: "Card Deal", desc: "Player and dealer get 1 card face-up." },
      { step: 3, title: "Single Card Showdown", desc: "A > K > Q > J > 10... > 2. Higher rank wins 1:1." },
      { step: 4, title: "War on Tie", desc: "If ranks tie, Surrender (lose half) or Go To War (double bet, 3 burn cards + battle card)." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Spades", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "Ace is the absolute highest card, followed by King down to 2.",
      trumpRule: "None"
    },
    handRankings: [
      {
        rank: 1,
        name: "Ace (Supreme Warrior)",
        description: "Highest possible single card in Casino War.",
        payoutOrOdds: "1:1 Payout",
        badge: "SUPREME",
        exampleCards: [{ suit: "♠", value: "A" }]
      },
      {
        rank: 2,
        name: "King & Queen (Royalty)",
        description: "High cards winning against >80% of opponent cards.",
        payoutOrOdds: "1:1 Payout",
        badge: "HIGH TIER",
        exampleCards: [{ suit: "♥", value: "K" }]
      },
      {
        rank: 3,
        name: "Jack & 10",
        description: "Above average battle cards.",
        payoutOrOdds: "1:1 Payout",
        badge: "SOLID",
        exampleCards: [{ suit: "♦", value: "J" }]
      },
      {
        rank: 4,
        name: "Low Cards (2, 3, 4)",
        description: "Vulnerable to most opponent cards.",
        payoutOrOdds: "Low Odds",
        badge: "LOW",
        exampleCards: [{ suit: "♣", value: "2" }]
      }
    ],
    proTips: [
      "Always choose 'GO TO WAR' on ties instead of surrendering to maximize expected value."
    ]
  },

  CALL_BREAK: {
    id: "CALL_BREAK",
    name: "Call Break",
    tagline: "Strategic Trick-Taking with Spades as Trump",
    category: "tricks",
    badge: "TRICKS",
    color: "text-sky-400",
    deckSize: "52 Cards",
    playerCount: "2-4 Players",
    overview: "A strategic trick-taking game. Spades ♠ is the permanent trump suit. Players bid ('call') expected tricks and must win at least that number.",
    howToPlay: [
      { step: 1, title: "Bid / Call Phase", desc: "Players bid the number of tricks they expect to win (e.g. 3 tricks)." },
      { step: 2, title: "Leading Tricks", desc: "Lead player plays a card. Other players MUST follow suit if they hold it." },
      { step: 3, title: "Trump Power", desc: "If you have no cards in the led suit, you can play a Spade ♠ (Trump) to win the trick." },
      { step: 4, title: "Scoring", desc: "Making your bid gives +Points (equal to bid + 0.1 per extra trick). Failing bid gives -Points." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Spades (Permanent Trump)", rank: 1, color: "text-[#00F0FF]", description: "Beats any non-trump suit card regardless of rank" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "Spades ♠ is permanent Trump. In any non-trump trick, Ace is highest (A > K > Q > J > 10... > 2).",
      trumpRule: "Spades always cut non-trump suits."
    },
    handRankings: [
      {
        rank: 1,
        name: "Ace of Spades (Supreme Trump)",
        description: "The highest card in the entire Call Break game. Guaranteed trick winner.",
        payoutOrOdds: "Guaranteed Trick",
        badge: "SUPREME TRUMP",
        exampleCards: [{ suit: "♠", value: "A" }]
      },
      {
        rank: 2,
        name: "High Spades (K♠, Q♠, J♠)",
        description: "Powerful trump cards for cutting opponents' high off-suit leads.",
        payoutOrOdds: "Trump Cut",
        badge: "TRUMP",
        exampleCards: [{ suit: "♠", value: "K" }, { suit: "♠", value: "Q" }]
      },
      {
        rank: 3,
        name: "Off-suit Aces (A♥, A♦, A♣)",
        description: "Highest rank in led suit. Wins trick unless trumped by a Spade.",
        payoutOrOdds: "High Off-Suit",
        badge: "BOSS LEAD",
        exampleCards: [{ suit: "♥", value: "A" }, { suit: "♦", value: "A" }]
      },
      {
        rank: 4,
        name: "Low Off-suit Cards",
        description: "Used to follow suit safely or discard when unable to win.",
        payoutOrOdds: "Fodder",
        badge: "LOW",
        exampleCards: [{ suit: "♣", value: "3" }]
      }
    ],
    proTips: [
      "Always lead Aces of long off-suits early before opponents run out of cards in that suit and trump your lead.",
      "Bid conservatively; falling short by even 1 trick penalizes you heavily."
    ]
  },

  BLUFF: {
    id: "BLUFF",
    name: "Bluff Master (Cheat)",
    tagline: "Psychological Deception & Card Shedding",
    category: "melds",
    badge: "DECEPTION",
    color: "text-orange-400",
    deckSize: "52 Cards",
    playerCount: "2 Players",
    overview: "Shed all cards from your hand first. Play cards face-down declaring their rank. Your opponent can accept or call 'BLUFF!'.",
    howToPlay: [
      { step: 1, title: "Deal Hand", desc: "Cards are dealt equally between players." },
      { step: 2, title: "Play Face-Down", desc: "Select 1 to 4 cards and declare a rank (e.g., 'Three Kings')." },
      { step: 3, title: "Call Bluff or Pass", desc: "Opponent either plays or calls 'BLUFF!'. If caught lying, take whole center pile. If true, caller takes pile." },
      { step: 4, title: "Victory", desc: "First player to empty their hand completely wins." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Spades", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "Suit does not matter in Bluff. Any cards can be played under any declared rank.",
      trumpRule: "None"
    },
    handRankings: [
      {
        rank: 1,
        name: "Quad Truth Play (4 Matching Cards)",
        description: "Playing 4 real cards of declared rank. If challenged, opponent takes huge pile penalty.",
        payoutOrOdds: "Max Impact",
        badge: "QUAD TRUTH",
        exampleCards: [{ suit: "♠", value: "K" }, { suit: "♥", value: "K" }, { suit: "♦", value: "K" }, { suit: "♣", value: "K" }]
      },
      {
        rank: 2,
        name: "Sneak Bluff (Trash Disposal)",
        description: "Sneaking 2-3 mismatched cards under a believable single rank declaration.",
        payoutOrOdds: "High Risk",
        badge: "DECEPTION",
        exampleCards: [{ suit: "♠", value: "2" }, { suit: "♦", value: "7" }]
      },
      {
        rank: 3,
        name: "Final Card Finish",
        description: "Discarding your last remaining card to trigger victory.",
        payoutOrOdds: "Game Win",
        badge: "WINNING DROP",
        exampleCards: [{ suit: "♠", value: "A" }]
      }
    ],
    proTips: [
      "Tell the truth when the center pile is large to bait the opponent into calling a false bluff.",
      "Bluff when the pile is small so the risk is low if caught."
    ]
  },

  SATTE_PE_SATTA: {
    id: "SATTE_PE_SATTA",
    name: "Satte Pe Satta (7 of Hearts)",
    tagline: "Sequential 7s Chain Reaction",
    category: "casino",
    badge: "CHAIN 7",
    color: "text-teal-300",
    deckSize: "52 Cards",
    playerCount: "2-4 Players",
    overview: "Play cards in 4 suit rows branching out from 7s (7 ➔ 8 ➔ 9 ➔ 10 ➔ J ➔ Q ➔ K upwards and 7 ➔ 6 ➔ 5 ➔ 4 ➔ 3 ➔ 2 ➔ A downwards).",
    howToPlay: [
      { step: 1, title: "7 of Hearts Opens", desc: "Player holding 7♥ must play it to initiate table." },
      { step: 2, title: "Expand Rows", desc: "Players can play other 7s or adjacent ranks (6 or 8 of established suit)." },
      { step: 3, title: "Block & Pass", desc: "If you cannot play a valid adjacent card, you must PASS." },
      { step: 4, title: "First Empty Hand Wins", desc: "First player to shed all cards claims victory." }
    ],
    suitRanking: {
      order: [
        { suit: "hearts", symbol: "♥", name: "Hearts (7♥ Initiator)", rank: 1, color: "text-rose-500", description: "First row to open" },
        { suit: "spades", symbol: "♠", name: "Spades", rank: 2, color: "text-[#00F0FF]" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "7 is the central pivot card. Sequences build up to King and down to Ace.",
      trumpRule: "None"
    },
    handRankings: [
      {
        rank: 1,
        name: "The Four 7s (Pivots)",
        description: "7♥, 7♠, 7♦, 7♣ are the gateway cards required to open suit rows.",
        payoutOrOdds: "Row Starters",
        badge: "PIVOT 7",
        exampleCards: [{ suit: "♥", value: "7" }, { suit: "♠", value: "7" }]
      },
      {
        rank: 2,
        name: "Kings & Aces (End Caps)",
        description: "The outer ends of each suit chain. Once played, that branch closes.",
        payoutOrOdds: "Cap Cards",
        badge: "END CAPS",
        exampleCards: [{ suit: "♠", value: "K" }, { suit: "♠", value: "A" }]
      },
      {
        rank: 3,
        name: "Connecting Straights (6-8, 5-9)",
        description: "Cards that open or block subsequent plays for opponents.",
        payoutOrOdds: "Chain Flow",
        badge: "CONNECTOR",
        exampleCards: [{ suit: "♥", value: "6" }, { suit: "♥", value: "8" }]
      }
    ],
    proTips: [
      "Hold back 7s of suits where you hold no other cards to trap opponents.",
      "Play cards in suits where you hold long chains (e.g. 8-9-10-J-Q-K) to clear your hand rapidly."
    ]
  },

  TEEN_DO_PAANCH: {
    id: "TEEN_DO_PAANCH",
    name: "Teen Do Paanch (3-2-5)",
    tagline: "30-Card Indian Trick-Taking Duel",
    category: "tricks",
    badge: "3-2-5",
    color: "text-violet-400",
    deckSize: "30 Cards (7s to Aces + 7♥ & 7♠)",
    playerCount: "2-3 Players",
    overview: "30-card classic Indian trick game. Dealer must win 5 tricks, lead player must win 3 tricks, trump maker must win 2 tricks.",
    howToPlay: [
      { step: 1, title: "Choose Trump (Hukam)", desc: "Trump chooser inspects cards and designates trump suit." },
      { step: 2, title: "Play Tricks", desc: "Follow lead suit. If void, play Trump to win the trick." },
      { step: 3, title: "Reach Quota", desc: "Win target tricks (3, 2, or 5). Excess tricks let you pull cards from opponent in next match!" }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Trump Suit", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "7♠ and 7♥ are the only 7s in the deck. Card rank: A > K > Q > J > 10 > 9 > 8 > 7.",
      trumpRule: "Trump suit cuts all off-suits."
    },
    handRankings: [
      {
        rank: 1,
        name: "Trump Ace (A of Hukam)",
        description: "Highest card in the selected trump suit.",
        payoutOrOdds: "Unbeatable",
        badge: "TRUMP ACE",
        exampleCards: [{ suit: "♠", value: "A" }]
      },
      {
        rank: 2,
        name: "7 of Spades / 7 of Hearts (Special 7s)",
        description: "Unique lowest cards in their respective suits.",
        payoutOrOdds: "Special 7s",
        badge: "EXCLUSIVE 7",
        exampleCards: [{ suit: "♠", value: "7" }, { suit: "♥", value: "7" }]
      },
      {
        rank: 3,
        name: "Off-suit Aces & Kings",
        description: "High trick earners when trump is exhausted.",
        payoutOrOdds: "Trick Winner",
        badge: "HIGH OFF-SUIT",
        exampleCards: [{ suit: "♦", value: "A" }, { suit: "♣", value: "K" }]
      }
    ],
    proTips: [
      "Select your longest and strongest suit as Trump.",
      "Draw out opponents' trumps early so your off-suit Aces can safely score."
    ]
  },

  BRIDGE: {
    id: "BRIDGE",
    name: "Contract Bridge",
    tagline: "The Pinnacle of Mind Sports & Card Bidding",
    category: "tricks",
    badge: "ELITE",
    color: "text-yellow-400",
    deckSize: "52 Cards",
    playerCount: "2-4 Players",
    overview: "Contract Bridge combines auction bidding with precise trick-taking. High Card Points (HCP) determine contract contracts: No-Trump, Spades, Hearts, Diamonds, Clubs.",
    howToPlay: [
      { step: 1, title: "Auction Bidding", desc: "Bid contract level (1-7) and suit (NT > ♠ > ♥ > ♦ > ♣)." },
      { step: 2, title: "Lead & Dummy", desc: "Opening lead played; partner's hand (Dummy) laid face-up on table." },
      { step: 3, title: "Play 13 Tricks", desc: "Follow suit; highest card in led suit or highest trump takes trick." },
      { step: 4, title: "Contract Fulfillment", desc: "Making contract yields bonus points; failing incurs penalty." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "No Trump (Highest Bidding)", rank: 0, color: "text-cyan-400" },
        { suit: "spades", symbol: "♠", name: "Spades (Major Suit)", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts (Major Suit)", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds (Minor Suit)", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs (Minor Suit)", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "HCP values: Ace=4, King=3, Queen=2, Jack=1 (40 total HCP in deck).",
      trumpRule: "Contract suit becomes Trump."
    },
    handRankings: [
      {
        rank: 1,
        name: "Grand Slam (All 13 Tricks)",
        description: "Bidding and winning all 13 tricks in the deal.",
        payoutOrOdds: "Max Bonus",
        badge: "GRAND SLAM",
        exampleCards: [{ suit: "♠", value: "A" }, { suit: "♠", value: "K" }, { suit: "♠", value: "Q" }]
      },
      {
        rank: 2,
        name: "Small Slam (12 Tricks)",
        description: "Bidding and winning 12 out of 13 tricks.",
        payoutOrOdds: "Huge Bonus",
        badge: "SMALL SLAM",
        exampleCards: [{ suit: "♥", value: "A" }, { suit: "♥", value: "K" }]
      },
      {
        rank: 3,
        name: "Game Contract (3NT, 4♠, 4♥, 5♦, 5♣)",
        description: "Standard game score benchmark providing major game bonus.",
        payoutOrOdds: "Game Bonus",
        badge: "GAME",
        exampleCards: [{ suit: "♦", value: "A" }, { suit: "♦", value: "K" }, { suit: "♦", value: "Q" }]
      }
    ],
    proTips: [
      "25+ combined High Card Points between partners guarantees Game Contract potential."
    ]
  },

  TWENTY_EIGHT: {
    id: "TWENTY_EIGHT",
    name: "28 Card Game",
    tagline: "South Asian 32-Card Point Trick Duel",
    category: "tricks",
    badge: "POINTS",
    color: "text-[#00F0FF]",
    deckSize: "32 Cards (J, 9, A, 10, K, Q, 8, 7)",
    playerCount: "2-4 Players",
    overview: "32-card South Asian trick game with point values: Jack (3 pts), 9 (2 pts), Ace (1 pt), 10 (1 pt). Total 28 points in deck. Highest bidder selects hidden trump.",
    howToPlay: [
      { step: 1, title: "Bidding (14-28)", desc: "Bid points you can capture (minimum 14, maximum 28)." },
      { step: 2, title: "Hidden Trump Set", desc: "Bid winner places trump card face-down." },
      { step: 3, title: "Play Tricks & Reveal Trump", desc: "Trick order: J (High) > 9 > A > 10 > K > Q > 8 > 7. Trump revealed when player cannot follow suit." },
      { step: 4, title: "Tally Point Cards", desc: "Score point cards in captured tricks to fulfill bid." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Trump Suit (Hidden)", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "Unique card hierarchy: Jack (3 pts) > 9 (2 pts) > Ace (1 pt) > 10 (1 pt) > King (0) > Queen (0) > 8 (0) > 7 (0).",
      trumpRule: "Hidden trump beats all off-suit cards once revealed."
    },
    handRankings: [
      {
        rank: 1,
        name: "Jack of Trump (3 Points)",
        description: "The most powerful card in the game.",
        payoutOrOdds: "3 Points • Supreme",
        badge: "KINGPIN JACK",
        exampleCards: [{ suit: "♠", value: "J" }]
      },
      {
        rank: 2,
        name: "Nine of Trump (2 Points)",
        description: "Second highest card, beating Aces and Tens.",
        payoutOrOdds: "2 Points • Elite",
        badge: "NINE",
        exampleCards: [{ suit: "♠", value: "9" }]
      },
      {
        rank: 3,
        name: "Aces & Tens (1 Point each)",
        description: "Vital point-scoring cards for fulfilling the 28-point contract.",
        payoutOrOdds: "1 Point each",
        badge: "POINT SCORER",
        exampleCards: [{ suit: "♥", value: "A" }, { suit: "♦", value: "10" }]
      }
    ],
    proTips: [
      "Jacks and 9s account for 20 of the 28 total points in the deck; track them carefully!"
    ]
  },

  HEARTS: {
    id: "HEARTS",
    name: "Hearts",
    tagline: "Evade the Black Maria & Shoot the Moon",
    category: "tricks",
    badge: "MOON",
    color: "text-rose-400",
    deckSize: "52 Cards",
    playerCount: "2-4 Players",
    overview: "Trick-avoidance game. Avoid taking penalty points: each Heart ♥ is 1 penalty point, and Queen of Spades ♠ (Black Maria) is 13 penalty points! Or capture ALL 26 to 'Shoot the Moon'.",
    howToPlay: [
      { step: 1, title: "Card Passing", desc: "Pass 3 cards to your opponent before play starts." },
      { step: 2, title: "2 of Clubs Leads", desc: "Player holding 2♣ leads the first trick." },
      { step: 3, title: "Avoid Penalty Cards", desc: "Do not take tricks containing ♥ or Q♠." },
      { step: 4, title: "Shoot the Moon", desc: "If you win ALL 13 Hearts + Q♠ (26 pts), your opponent receives 26 penalty points instead!" }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Queen of Spades (13 Pts Penalty)", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts (1 Pt Penalty each)", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds (Safe Suit)", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs (2♣ Opener)", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "No Trump suit. Rank in trick: A (High) > K > Q > J > 10... > 2.",
      trumpRule: "No trump suit in Hearts."
    },
    handRankings: [
      {
        rank: 1,
        name: "Queen of Spades (Black Maria)",
        description: "Worth 13 penalty points. Dump this on opponent whenever you void a led suit.",
        payoutOrOdds: "13 Penalty Pts",
        badge: "BLACK MARIA",
        exampleCards: [{ suit: "♠", value: "Q" }]
      },
      {
        rank: 2,
        name: "Shoot the Moon Set (All 13 Hearts + Q♠)",
        description: "Capturing all 26 penalty points inflicts 26 points on all opponents!",
        payoutOrOdds: "Shoot the Moon",
        badge: "SHOOT THE MOON",
        exampleCards: [{ suit: "♠", value: "Q" }, { suit: "♥", value: "A" }, { suit: "♥", value: "K" }]
      },
      {
        rank: 3,
        name: "Safe Low Cards (2-5 of Clubs/Diamonds)",
        description: "Safe cards to duck under tricks and avoid winning penalty cards.",
        payoutOrOdds: "Safe Play",
        badge: "SAFE DUCK",
        exampleCards: [{ suit: "♣", value: "2" }, { suit: "♦", value: "3" }]
      }
    ],
    proTips: [
      "Void Spades or Hearts early so you can dump Q♠ or high hearts onto opponent's Ace leads."
    ]
  },

  CASINO: {
    id: "CASINO",
    name: "Casino",
    tagline: "Classic Card Fishing & Capture Arena",
    category: "casino",
    badge: "PAIRS",
    color: "text-cyan-400",
    deckSize: "52 Cards",
    playerCount: "2 Players",
    overview: "A fishing card game where players capture face-up table cards by matching ranks or adding up card combinations from their hand (e.g. play an 8 to take a 3 and 5).",
    howToPlay: [
      { step: 1, title: "4 Table Cards Dealt", desc: "4 cards placed face-up in center; 4 cards to each player." },
      { step: 2, title: "Capture, Build, or Trail", desc: "Match single rank, capture sum total, create build pile, or trail 1 card to table." },
      { step: 3, title: "Sweep Bonus", desc: "Clearing all table cards awards a +1 Sweep bonus." },
      { step: 4, title: "Point Scoring", desc: "Most cards (3), Most spades (1), 10♦ Big Casino (2), 2♠ Little Casino (1), Aces (1 each)." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Spades (Most Spades = 1 Pt)", rank: 1, color: "text-[#00F0FF]" },
        { suit: "diamonds", symbol: "♦", name: "Big Casino (10♦ = 2 Pts)", rank: 2, color: "text-amber-400" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 3, color: "text-rose-500" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "Key bonus cards: 10♦ (Big Casino - 2 pts), 2♠ (Little Casino - 1 pt), Aces (1 pt each).",
      trumpRule: "None"
    },
    handRankings: [
      {
        rank: 1,
        name: "Big Casino (10 of Diamonds)",
        description: "Capturing 10♦ yields +2 bonus game points.",
        payoutOrOdds: "2 Bonus Points",
        badge: "BIG CASINO",
        exampleCards: [{ suit: "♦", value: "10" }]
      },
      {
        rank: 2,
        name: "Little Casino (2 of Spades)",
        description: "Capturing 2♠ yields +1 bonus game point and helps win Most Spades.",
        payoutOrOdds: "1 Bonus Point",
        badge: "LITTLE CASINO",
        exampleCards: [{ suit: "♠", value: "2" }]
      },
      {
        rank: 3,
        name: "The 4 Aces (1 Point each)",
        description: "Each captured Ace provides +1 bonus game point.",
        payoutOrOdds: "1 Pt each",
        badge: "ACE BONUS",
        exampleCards: [{ suit: "♠", value: "A" }, { suit: "♥", value: "A" }]
      }
    ],
    proTips: [
      "Prioritize capturing the 10♦ and 2♠ above all other individual card plays."
    ]
  },

  CRIBBAGE: {
    id: "CRIBBAGE",
    name: "Cribbage",
    tagline: "Pegging, 15s, Runs & The Crib Board",
    category: "melds",
    badge: "PEG 31",
    color: "text-amber-400",
    deckSize: "52 Cards",
    playerCount: "2 Players",
    overview: "Play cards alternately counting up to 31. Score points for 15s, Pairs, Runs, Flushes, and 'His Nobs' in both Hand and Crib.",
    howToPlay: [
      { step: 1, title: "Deal & Discard to Crib", desc: "Each player receives 6 cards and discards 2 into the Crib." },
      { step: 2, title: "Cut Starter Card", desc: "Starter card cut from deck. Jack on cut scores +2 ('His Heels')." },
      { step: 3, title: "Pegging to 31", desc: "Play cards alternately scoring 15s (2 pts), 31 (2 pts), Pairs (2-12 pts), and Runs." },
      { step: 4, title: "Count Hands", desc: "Count points in player hand, opponent hand, and dealer's crib." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Spades", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "K, Q, J are all 10 points. Ace is 1 point. Flush requires 4+ cards of same suit.",
      trumpRule: "None"
    },
    handRankings: [
      {
        rank: 1,
        name: "29-Point Hand (The Holy Grail)",
        description: "Three 5s and a Jack with starter card 5 of matching Jack suit.",
        payoutOrOdds: "Max Hand • 29 Pts",
        badge: "HOLY GRAIL",
        exampleCards: [{ suit: "♠", value: "J" }, { suit: "♥", value: "5" }, { suit: "♦", value: "5" }, { suit: "♣", value: "5" }]
      },
      {
        rank: 2,
        name: "Fifteen Twos (Any combo = 15)",
        description: "Every combination of cards adding to 15 scores 2 points.",
        payoutOrOdds: "2 Pts per 15",
        badge: "FIFTEEN",
        exampleCards: [{ suit: "♠", value: "10" }, { suit: "♥", value: "5" }]
      },
      {
        rank: 3,
        name: "Double Run of Four",
        description: "Two matching cards with 3+ consecutive ranks.",
        payoutOrOdds: "8-16 Pts",
        badge: "RUNS",
        exampleCards: [{ suit: "♠", value: "7" }, { suit: "♥", value: "7" }, { suit: "♦", value: "8" }, { suit: "♣", value: "9" }]
      }
    ],
    proTips: [
      "5s are the most flexible cards in Cribbage; combine with 10-value cards for instant 15s."
    ]
  },

  BIG_TWO: {
    id: "BIG_TWO",
    name: "Big Two (Deuces)",
    tagline: "Asian High-Stakes Shedding & 2s Hierarchy",
    category: "melds",
    badge: "DEUCES",
    color: "text-emerald-400",
    deckSize: "52 Cards",
    playerCount: "2-4 Players",
    overview: "Fast shedding card game popular across Asia. 2 is the highest single rank (2 > A > K > Q... > 3). Spades ♠ is the highest suit.",
    howToPlay: [
      { step: 1, title: "3 of Diamonds Opens", desc: "Player holding 3♦ leads first trick." },
      { step: 2, title: "Match Combination Type", desc: "Follow with higher single, pair, triple, or 5-card poker hand (Straight, Flush, Full House, Quads, Straight Flush)." },
      { step: 3, title: "Pass & Control", desc: "Pass if you cannot beat previous play. Last player to play gains table control." },
      { step: 4, title: "First to Zero Cards Wins", desc: "First player to empty hand scores bounty based on opponents' remaining cards." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Spades (Highest Suit)", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 2, color: "text-rose-500" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 3, color: "text-indigo-400" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds (Lowest Suit)", rank: 4, color: "text-amber-400" }
      ],
      explanation: "Card rank order: 2 (Highest) > A > K > Q > J > 10 > 9 > 8 > 7 > 6 > 5 > 4 > 3 (Lowest). 2 of Spades is the single most powerful card.",
      trumpRule: "None"
    },
    handRankings: [
      {
        rank: 1,
        name: "2 of Spades (Big Boss Deuce)",
        description: "The absolute highest single card in the game.",
        payoutOrOdds: "Unbeatable Single",
        badge: "DEUCE SUPREME",
        exampleCards: [{ suit: "♠", value: "2" }]
      },
      {
        rank: 2,
        name: "Straight Flush / Royal Flush",
        description: "Five consecutive cards of same suit. Highest 5-card combo.",
        payoutOrOdds: "Top 5-Card",
        badge: "ROYAL COMBO",
        exampleCards: [{ suit: "♠", value: "2" }, { suit: "♠", value: "A" }, { suit: "♠", value: "K" }, { suit: "♠", value: "Q" }, { suit: "♠", value: "J" }]
      },
      {
        rank: 3,
        name: "Four of a Kind + 1 (Bomb)",
        description: "Four cards of same rank plus 1 kicker.",
        payoutOrOdds: "Beats Full House",
        badge: "BOMB",
        exampleCards: [{ suit: "♠", value: "A" }, { suit: "♥", value: "A" }, { suit: "♦", value: "A" }, { suit: "♣", value: "A" }, { suit: "♦", value: "3" }]
      },
      {
        rank: 4,
        name: "Full House (Boat)",
        description: "Triple + Pair (e.g. K-K-K-8-8).",
        payoutOrOdds: "Strong 5-Card",
        badge: "FULL HOUSE",
        exampleCards: [{ suit: "♠", value: "K" }, { suit: "♥", value: "K" }, { suit: "♦", value: "K" }, { suit: "♣", value: "8" }, { suit: "♦", value: "8" }]
      }
    ],
    proTips: [
      "Use 2♠ to regain control of the table whenever an opponent tries to run out of cards."
    ]
  },

  SIXTY_SIX: {
    id: "SIXTY_SIX",
    name: "Sixty-Six (Schnapsen)",
    tagline: "Central European 24-Card 66-Point Duel",
    category: "casino",
    badge: "66 PTS",
    color: "text-[#00F0FF]",
    deckSize: "24 Cards (A, 10, K, Q, J, 9)",
    playerCount: "2 Players",
    overview: "Central European trick game. First player to accumulate 66 card points wins the round. Card points: Ace (11), 10 (10), King (4), Queen (3), Jack (2), 9 (0).",
    howToPlay: [
      { step: 1, title: "Deal 6 Cards & Set Trump", desc: "Each player receives 6 cards; bottom deck card sets Trump suit." },
      { step: 2, title: "Play Tricks & Draw", desc: "Win tricks to capture card points. Both players draw 1 card after each trick." },
      { step: 3, title: "Marriages (20/40 Pts)", desc: "Holding King + Queen of same suit scores 20 pts (40 pts if Trump suit)." },
      { step: 4, title: "Close Talon & Declare 66", desc: "Declare 66 points to win the hand immediately." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Trump Suit", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "Card rank in trick: Ace (11 pts) > 10 (10 pts) > King (4 pts) > Queen (3 pts) > Jack (2 pts) > 9 (0 pts).",
      trumpRule: "Trump suit cuts off-suits."
    },
    handRankings: [
      {
        rank: 1,
        name: "Royal Marriage (Trump K + Q = 40 Pts)",
        description: "Declaring King and Queen of the trump suit scores +40 points instantly.",
        payoutOrOdds: "40 Points",
        badge: "ROYAL 40",
        exampleCards: [{ suit: "♠", value: "K" }, { suit: "♠", value: "Q" }]
      },
      {
        rank: 2,
        name: "Standard Marriage (Off-Suit K + Q = 20 Pts)",
        description: "Declaring King and Queen of any non-trump suit scores +20 points.",
        payoutOrOdds: "20 Points",
        badge: "MARRIAGE 20",
        exampleCards: [{ suit: "♥", value: "K" }, { suit: "♥", value: "Q" }]
      },
      {
        rank: 3,
        name: "Ace + 10 Capture (21 Points)",
        description: "Winning a trick with an Ace and Ten captures 21 points in a single trick.",
        payoutOrOdds: "21 Trick Pts",
        badge: "POWER TRICK",
        exampleCards: [{ suit: "♠", value: "A" }, { suit: "♥", value: "10" }]
      }
    ],
    proTips: [
      "A Trump Marriage (40 pts) combined with one Ace capture (11 pts + 10 pts = 21 pts) exceeds 66 points immediately."
    ]
  },

  SPITE_AND_MALICE: {
    id: "SPITE_AND_MALICE",
    name: "Spite & Malice (Cat & Mouse)",
    tagline: "Competitive Solitaire Duel with Wild Kings",
    category: "melds",
    badge: "WILD K",
    color: "text-violet-400",
    deckSize: "104 Cards (2 Decks)",
    playerCount: "2 Players",
    overview: "Competitive card builder. First player to empty their Pay-Off pile onto 4 shared center building stacks (Ace up to Queen: A-2-3-4-5-6-7-8-9-10-J-Q) wins. Kings are WILD.",
    howToPlay: [
      { step: 1, title: "Pay-Off Piles Dealt", desc: "Players receive 20-card Pay-Off piles with top card face-up." },
      { step: 2, title: "Build Center Stacks", desc: "Play cards sequentially (A up to Q) on 4 center stacks from hand, discard, or pay-off pile." },
      { step: 3, title: "Wild Kings", desc: "Kings are wild cards and can represent any rank needed." },
      { step: 4, title: "End Turn & Win", desc: "Discard 1 card to end turn. First to empty Pay-Off pile wins." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Spades", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "Suits do not matter in Spite & Malice; only numerical sequential rank (A to Q) matters.",
      trumpRule: "Kings are 100% Wild."
    },
    handRankings: [
      {
        rank: 1,
        name: "Wild King (Any Rank)",
        description: "King acts as a wild card to complete any center stack rank.",
        payoutOrOdds: "Wild Joker",
        badge: "WILD KING",
        exampleCards: [{ suit: "♠", value: "K" }]
      },
      {
        rank: 2,
        name: "Stack Opener (Ace)",
        description: "Aces open new center building stacks.",
        payoutOrOdds: "Stack Opener",
        badge: "ACE OPENER",
        exampleCards: [{ suit: "♥", value: "A" }]
      },
      {
        rank: 3,
        name: "Stack Finisher (Queen)",
        description: "Playing a Queen completes the 12-card stack (A-Q) and clears it from table.",
        payoutOrOdds: "Stack Clear",
        badge: "QUEEN CLEAR",
        exampleCards: [{ suit: "♦", value: "Q" }]
      }
    ],
    proTips: [
      "Avoid playing cards that let your opponent play their top Pay-Off card on their next turn."
    ]
  },

  CANASTA: {
    id: "CANASTA",
    name: "Canasta",
    tagline: "108-Card Rummy Melds & 7-Card Canastas",
    category: "melds",
    badge: "108 CARDS",
    color: "text-pink-400",
    deckSize: "108 Cards (2 Decks + 4 Jokers)",
    playerCount: "2 Players",
    overview: "Classic Rummy-family game. Form melds of 7 cards of the same rank to make a 'Canasta' (Natural Canasta = 500 bonus pts; Mixed Canasta with wildcards = 300 bonus pts).",
    howToPlay: [
      { step: 1, title: "15 Cards Dealt", desc: "Each player receives 15 cards; discard pile starts with 1 upcard." },
      { step: 2, title: "Draw & Meld", desc: "Draw 2 cards. Meld groups of 3+ cards of same rank (with max 3 wildcards)." },
      { step: 3, title: "Make Canastas", desc: "Build a 7-card meld to create a Canasta." },
      { step: 4, title: "Go Out", desc: "Going out requires at least one Canasta. First to 5,000 points wins match." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Jokers (50 Pts Wildcard)", rank: 0, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Twos (20 Pts Wildcard)", rank: 1, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Red 3s (100 Pts Bonus)", rank: 2, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Black 3s (5 Pts Stop Card)", rank: 3, color: "text-indigo-400" }
      ],
      explanation: "Wildcards: Jokers (50 pts) & 2s (20 pts). Red 3s are bonus cards (+100 pts).",
      trumpRule: "Jokers and 2s can replace any natural rank."
    },
    handRankings: [
      {
        rank: 1,
        name: "Natural Canasta (7 Natural Cards No Wilds)",
        description: "7 matching natural cards without wildcards. Scores +500 bonus points.",
        payoutOrOdds: "500 Bonus Pts",
        badge: "NATURAL CANASTA",
        exampleCards: [{ suit: "♠", value: "K" }, { suit: "♥", value: "K" }, { suit: "♦", value: "K" }, { suit: "♣", value: "K" }]
      },
      {
        rank: 2,
        name: "Mixed Canasta (With Wildcards)",
        description: "7 matching cards containing 1 to 3 wildcards. Scores +300 bonus points.",
        payoutOrOdds: "300 Bonus Pts",
        badge: "MIXED CANASTA",
        exampleCards: [{ suit: "♠", value: "8" }, { suit: "♥", value: "8" }, { suit: "♦", value: "8" }, { suit: "♣", value: "2" }]
      },
      {
        rank: 3,
        name: "Red 3s (+100 Bonus Pts each)",
        description: "Laid down immediately for +100 points each (+800 for all four).",
        payoutOrOdds: "100 Pts each",
        badge: "RED 3 BONUS",
        exampleCards: [{ suit: "♥", value: "3" }, { suit: "♦", value: "3" }]
      }
    ],
    proTips: [
      "Natural Canastas (500 pts) score substantially higher than Mixed Canastas (300 pts)."
    ]
  },

  EUCHRE: {
    id: "EUCHRE",
    name: "Euchre",
    tagline: "Right Bower & Left Bower Trump Showdown",
    category: "tricks",
    badge: "BOWERS",
    color: "text-blue-400",
    deckSize: "24 Cards (9, 10, J, Q, K, A)",
    playerCount: "2-4 Players",
    overview: "Fast-paced 24-card trick game. The Jack of the trump suit is the 'Right Bower' (highest card in game), and the Jack of the same color is the 'Left Bower' (second highest card).",
    howToPlay: [
      { step: 1, title: "5 Cards Dealt", desc: "Each player receives 5 cards; top upcard turned for Trump bidding." },
      { step: 2, title: "Order Up or Pass", desc: "Accept proposed suit as Trump or name a different suit." },
      { step: 3, title: "Play 5 Tricks", desc: "Right Bower (J of Trump) > Left Bower (J of same color) > A > K > Q > 10 > 9." },
      { step: 4, title: "Scoring", desc: "Winning 3-4 tricks = 1 pt. Winning all 5 tricks = 2 pts. Failing bid gets 'Euchred' (opponent gets 2 pts)." }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Right Bower (Jack of Trump)", rank: 1, color: "text-[#00F0FF]", description: "Highest card in entire game" },
        { suit: "clubs", symbol: "♣", name: "Left Bower (Jack of Same Color)", rank: 2, color: "text-indigo-400", description: "Second highest card (becomes trump suit)" },
        { suit: "hearts", symbol: "♥", name: "Ace of Trump", rank: 3, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Off-Suits (A > K > Q > 10 > 9)", rank: 4, color: "text-amber-400" }
      ],
      explanation: "When Spades ♠ is Trump, Jack of Spades is Right Bower (#1) and Jack of Clubs ♣ becomes Left Bower (#2).",
      trumpRule: "Right and Left Bowers beat all other cards."
    },
    handRankings: [
      {
        rank: 1,
        name: "Right Bower (Jack of Trump Suit)",
        description: "The supreme card in Euchre. Beats every other card in the deck.",
        payoutOrOdds: "Highest Card",
        badge: "RIGHT BOWER",
        exampleCards: [{ suit: "♠", value: "J" }]
      },
      {
        rank: 2,
        name: "Left Bower (Jack of Same Color)",
        description: "The Jack sharing the same color as the trump suit. Second most powerful card.",
        payoutOrOdds: "2nd Highest Card",
        badge: "LEFT BOWER",
        exampleCards: [{ suit: "♣", value: "J" }]
      },
      {
        rank: 3,
        name: "Trump Ace & King",
        description: "Dominant trick-winning cards behind the two Bowers.",
        payoutOrOdds: "Elite Trump",
        badge: "TRUMP BOSS",
        exampleCards: [{ suit: "♠", value: "A" }, { suit: "♠", value: "K" }]
      }
    ],
    proTips: [
      "If you hold both Right and Left Bowers plus an Ace, you are virtually guaranteed to win at least 3 tricks."
    ]
  },

  GIN_RUMMY: {
    id: "GIN_RUMMY",
    name: "Gin Rummy",
    tagline: "10-Card Knock, Undercut & Big Gin Showdown",
    category: "melds",
    badge: "KNOCK",
    color: "text-[#00F0FF]",
    deckSize: "52 Cards",
    playerCount: "2 Players (Heads-Up)",
    overview: "Fast 2-player Rummy game. Meld 10 cards into Sets and Runs. Knock when your unmelded cards (Deadwood) total 10 points or less, or achieve 'GIN' (0 deadwood) for big bonuses!",
    howToPlay: [
      { step: 1, title: "10 Cards Dealt", desc: "Each player receives 10 cards; 1 upcard starts discard pile." },
      { step: 2, title: "Draw & Meld", desc: "Draw from deck or discard; form 3-4 card Sets (same rank) and Runs (consecutive same suit)." },
      { step: 3, title: "Knock or Gin", desc: "Knock if deadwood <= 10 pts. Go Gin if deadwood = 0." },
      { step: 4, title: "Scoring & Undercut", desc: "Gin earns +25 bonus pts. If defender has equal or less deadwood, they score an Undercut bonus (+25 pts)!" }
    ],
    suitRanking: {
      order: [
        { suit: "spades", symbol: "♠", name: "Spades", rank: 1, color: "text-[#00F0FF]" },
        { suit: "hearts", symbol: "♥", name: "Hearts", rank: 2, color: "text-rose-500" },
        { suit: "diamonds", symbol: "♦", name: "Diamonds", rank: 3, color: "text-amber-400" },
        { suit: "clubs", symbol: "♣", name: "Clubs", rank: 4, color: "text-indigo-400" }
      ],
      explanation: "Aces count as 1 point deadwood; Face cards (K, Q, J) count as 10 points; number cards are face value.",
      trumpRule: "None"
    },
    handRankings: [
      {
        rank: 1,
        name: "Big Gin (11 Cards Melded)",
        description: "All 10 cards in hand plus drawn 11th card form complete melds with 0 deadwood.",
        payoutOrOdds: "31 Bonus Pts",
        badge: "BIG GIN",
        exampleCards: [{ suit: "♠", value: "7" }, { suit: "♥", value: "7" }, { suit: "♦", value: "7" }, { suit: "♣", value: "7" }]
      },
      {
        rank: 2,
        name: "Gin (10 Cards Melded / 0 Deadwood)",
        description: "All 10 cards form valid Sets and Runs with 0 deadwood.",
        payoutOrOdds: "25 Bonus Pts",
        badge: "GIN 25",
        exampleCards: [{ suit: "♠", value: "J" }, { suit: "♠", value: "Q" }, { suit: "♠", value: "K" }]
      },
      {
        rank: 3,
        name: "Knock (Deadwood <= 10 Points)",
        description: "Ending the round when unmelded deadwood is 10 points or less.",
        payoutOrOdds: "Standard Win",
        badge: "KNOCK",
        exampleCards: [{ suit: "♥", value: "A" }, { suit: "♦", value: "2" }]
      }
    ],
    proTips: [
      "Keep low deadwood cards (Aces, 2s, 3s) so you can Knock early before your opponent builds Gin."
    ]
  }
};
