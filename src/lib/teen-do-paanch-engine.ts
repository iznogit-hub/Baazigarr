import { CardData, Suit } from "@/components/ui/playing-card";
import { UniversalGameState } from "./engine-types";
import { BlackjackEngine } from "./blackjack-engine";

export type TDPPhase = "TRUMP_SELECTION" | "EXCHANGE" | "PLAYING" | "SCORING";
export type TDPAction = "SET_TRUMP" | "PASS_EXCHANGE" | "PLAY_CARD" | "ADVANCE_ROUND" | "AGENT_AUTO_RESOLVE";

export interface TDPPlayerState {
  id: "PLAYER" | "AGENT1" | "AGENT2" | "FRIEND";
  name?: string;
  avatar?: string;
  isHuman?: boolean;
  cards: CardData[];
  tricksWon: number;
  targetQuota: number;
  score: number;
  exchangeBalance: number; // Positive = gets to pass cards, Negative = must receive
}

export interface TDPState extends UniversalGameState {
  gameType: "TEEN_DO_PAANCH";
  phase: TDPPhase;
  trumpSuit: Suit | null;
  kitty: CardData[];
  currentTrick: { card: CardData; ownerId: string }[];
  trickLeader: string;
  currentTurn: string;
  dealerId: string;
  playerState: TDPPlayerState;
  agent1State: TDPPlayerState;
  agent2State: TDPPlayerState;
}

const getVal = (v: string): number => {
  if (v === "A") return 14;
  if (v === "K") return 13;
  if (v === "Q") return 12;
  if (v === "J") return 11;
  return parseInt(v, 10) || 2;
};

const getValidMoves = (hand: CardData[], leadCard?: CardData): CardData[] => {
  if (!leadCard || !hand || hand.length === 0) return hand || [];
  const sameSuit = hand.filter(c => c.suit === leadCard.suit);
  return sameSuit.length > 0 ? sameSuit : hand; // Must follow suit if possible
};

export const TDPEngine = {
  generateInitialState: (issuerId: string, tier: string, friendData?: { name: string; avatar: string }): TDPState => {
    const baseStake = tier === 'yacht' ? 5000 : tier === 'cabana' ? 1000 : 500;

    // 52-card deck, 16 cards per player, 4 kitty
    const deck = BlackjackEngine.generateDeck();
    const playerCards = deck.splice(-16);
    const agent1Cards = deck.splice(-16);
    const agent2Cards = deck.splice(-16);
    const kitty = deck.splice(-4);

    return {
      gameType: "TEEN_DO_PAANCH",
      status: "ACTIVE",
      phase: "TRUMP_SELECTION",
      potTotal: baseStake * 3,
      message: "You are the Dealer. Select Trump to start the 8-5-3 match.",
      trumpSuit: null,
      kitty: kitty,
      currentTrick: [],
      trickLeader: "PLAYER",
      currentTurn: "PLAYER",
      dealerId: "PLAYER",

      // Initial Quotas: Dealer (8), Left (5), Third (3)
      playerState: { id: "PLAYER", isHuman: true, cards: playerCards, tricksWon: 0, targetQuota: 8, score: 0, exchangeBalance: 0 },
      agent1State: { id: "AGENT1", name: "Operative Agent", isHuman: false, cards: agent1Cards, tricksWon: 0, targetQuota: 5, score: 0, exchangeBalance: 0 },
      agent2State: {
        id: friendData ? "FRIEND" : "AGENT2",
        name: friendData?.name || "Target Syndicate",
        avatar: friendData?.avatar,
        isHuman: !!friendData,
        cards: agent2Cards,
        tricksWon: 0,
        targetQuota: 3,
        score: 0,
        exchangeBalance: 0
      }
    };
  },

  processAction: (state: TDPState, action: TDPAction, payload?: any): TDPState => {
    let nextState: TDPState = JSON.parse(JSON.stringify(state));

    if (!nextState.playerState) nextState.playerState = { id: "PLAYER", cards: [], tricksWon: 0, targetQuota: 8, score: 0, exchangeBalance: 0 };
    if (!nextState.agent1State) nextState.agent1State = { id: "AGENT1", cards: [], tricksWon: 0, targetQuota: 5, score: 0, exchangeBalance: 0 };
    if (!nextState.agent2State) nextState.agent2State = { id: "AGENT2", cards: [], tricksWon: 0, targetQuota: 3, score: 0, exchangeBalance: 0 };
    if (!nextState.currentTrick) nextState.currentTrick = [];

    const getPlayerObj = (id: string): TDPPlayerState => {
      if (id === "PLAYER") return nextState.playerState;
      if (id === "AGENT1") return nextState.agent1State;
      return nextState.agent2State;
    };

    // Helper: Resolves a 3-card trick based on 8-5-3 rules
    const resolveTrick = () => {
      const lead = nextState.currentTrick[0];
      let winningCard = lead.card;
      let trickWinnerId = lead.ownerId;

      for (let i = 1; i < nextState.currentTrick.length; i++) {
        const played = nextState.currentTrick[i];
        const isNewTrump = played.card.suit === nextState.trumpSuit && winningCard.suit !== nextState.trumpSuit;
        const isHigherTrump = played.card.suit === nextState.trumpSuit && winningCard.suit === nextState.trumpSuit && getVal(played.card.value) > getVal(winningCard.value);
        const isHigherLead = played.card.suit === lead.card.suit && winningCard.suit === lead.card.suit && getVal(played.card.value) > getVal(winningCard.value);

        if (isNewTrump || isHigherTrump || isHigherLead) {
          winningCard = played.card;
          trickWinnerId = played.ownerId;
        }
      }

      const winnerObj = getPlayerObj(trickWinnerId);
      winnerObj.tricksWon += 1;

      nextState.trickLeader = trickWinnerId;
      nextState.currentTurn = trickWinnerId;
      nextState.currentTrick = [];

      const winnerName = winnerObj.name || (trickWinnerId === "PLAYER" ? "You" : trickWinnerId);
      nextState.message = `${winnerName} won the trick!`;

      // Check end of hand (16 tricks played)
      if (nextState.playerState.cards.length === 0 && nextState.agent1State.cards.length === 0 && nextState.agent2State.cards.length === 0) {
        nextState.phase = "SCORING";

        // Calculate scores: +/- 1 point per trick over/under target quota
        const pDiff = nextState.playerState.tricksWon - nextState.playerState.targetQuota;
        const a1Diff = nextState.agent1State.tricksWon - nextState.agent1State.targetQuota;
        const a2Diff = nextState.agent2State.tricksWon - nextState.agent2State.targetQuota;

        nextState.playerState.score += pDiff;
        nextState.agent1State.score += a1Diff;
        nextState.agent2State.score += a2Diff;

        nextState.message = `Hand over! Scores: You (${nextState.playerState.score}), ${nextState.agent1State.name || 'Agent 1'} (${nextState.agent1State.score}), ${nextState.agent2State.name || 'Agent 2'} (${nextState.agent2State.score}).`;

        if (nextState.playerState.score >= 16 || nextState.playerState.tricksWon >= 12) nextState.status = "PLAYER_WIN";
        if (nextState.agent1State.score >= 16 || nextState.agent2State.score >= 16) nextState.status = "AGENT_WIN";
      }
    };

    switch (action) {
      case "SET_TRUMP":
        if (nextState.phase === "TRUMP_SELECTION" || !nextState.trumpSuit) {
          const trumpSuit = payload?.suit || "hearts";
          nextState.trumpSuit = trumpSuit;

          const dealerObj = getPlayerObj(nextState.dealerId);
          // If discards provided in payload, remove them; otherwise remove top 4
          const discards: number[] = payload?.discards ? [...payload.discards].sort((a: number, b: number) => b - a) : [3, 2, 1, 0];
          discards.forEach(idx => {
            if (dealerObj.cards.length > idx) dealerObj.cards.splice(idx, 1);
          });

          // Add 4 kitty cards to dealer hand
          if (nextState.kitty && nextState.kitty.length > 0) {
            dealerObj.cards.push(...nextState.kitty);
            nextState.kitty = [];
          }

          nextState.phase = "PLAYING";
          nextState.message = `Trump set to ${trumpSuit}. ${nextState.trickLeader === 'PLAYER' ? 'Your' : nextState.trickLeader + "'s"} opening lead.`;
        }
        return nextState;

      case "PLAY_CARD":
        if (nextState.phase === "PLAYING" && (nextState.currentTurn === "PLAYER" || getPlayerObj(nextState.currentTurn)?.isHuman)) {
          let cardIdx = typeof payload === "number" ? payload : payload?.cardIndex ?? 0;
          const activePlayer = getPlayerObj(nextState.currentTurn);

          if (cardIdx < 0 || cardIdx >= activePlayer.cards.length) cardIdx = 0;

          const leadCard = nextState.currentTrick.length > 0 ? nextState.currentTrick[0].card : undefined;
          const validMoves = getValidMoves(activePlayer.cards, leadCard);
          let selectedCard = activePlayer.cards[cardIdx];

          // Strict Follow Suit Enforcement fallback
          if (selectedCard && !validMoves.find(c => c.suit === selectedCard.suit && c.value === selectedCard.value)) {
            selectedCard = validMoves[0];
            cardIdx = activePlayer.cards.findIndex(c => c.suit === selectedCard.suit && c.value === selectedCard.value);
          }

          if (activePlayer.cards.length > 0) {
            const playedCard = activePlayer.cards.splice(cardIdx, 1)[0];
            nextState.currentTrick.push({ card: playedCard, ownerId: nextState.currentTurn });

            if (nextState.currentTrick.length >= 3) {
              resolveTrick();
            } else {
              // Pass turn to next player in clockwise rotation (Player -> Ag1 -> Ag2 -> Player)
              if (nextState.currentTurn === "PLAYER") nextState.currentTurn = "AGENT1";
              else if (nextState.currentTurn === "AGENT1") nextState.currentTurn = nextState.agent2State.id;
              else nextState.currentTurn = "PLAYER";

              nextState.message = `${activePlayer.name || 'Player'} played ${playedCard.value} of ${playedCard.suit}. ${nextState.currentTurn}'s turn...`;
            }
          }
        }
        return nextState;

      case "PASS_EXCHANGE":
        // Implements Cutthroat Card Stealing logic between rounds
        if (nextState.phase === "EXCHANGE") {
          const activePlayer = getPlayerObj(nextState.currentTurn);
          const targetAgentId = payload?.targetId || "AGENT1";
          const passedCardIdx = payload?.cardIndex ?? 0;

          if (activePlayer.cards.length > passedCardIdx) {
            const targetObj = getPlayerObj(targetAgentId);
            const passedCard = activePlayer.cards.splice(passedCardIdx, 1)[0];

            // Target MUST return the highest-ranking card in the same suit
            const sameSuit = targetObj.cards.filter(c => c.suit === passedCard.suit);
            let returnedCard: CardData;

            if (sameSuit.length > 0) {
              sameSuit.sort((a, b) => getVal(b.value) - getVal(a.value));
              const highestMatch = sameSuit[0];
              const tIdx = targetObj.cards.findIndex(c => c.suit === highestMatch.suit && c.value === highestMatch.value);
              returnedCard = targetObj.cards.splice(tIdx, 1)[0];
            } else {
              returnedCard = passedCard;
            }

            targetObj.cards.push(passedCard);
            if (returnedCard !== passedCard) {
              activePlayer.cards.push(returnedCard);
            }

            activePlayer.exchangeBalance -= 1;
            targetObj.exchangeBalance += 1;
            nextState.message = `Exchanged ${passedCard.value} of ${passedCard.suit} for ${returnedCard.value} of ${returnedCard.suit}.`;

            if (nextState.playerState.exchangeBalance === 0) nextState.phase = "PLAYING";
          }
        }
        return nextState;

      case "AGENT_AUTO_RESOLVE":
        if (nextState.phase === "TRUMP_SELECTION" && !nextState.trumpSuit) {
          nextState.trumpSuit = "hearts";
          nextState.phase = "PLAYING";
          nextState.message = "Agent set Trump to Hearts. Play your card.";
          return nextState;
        }

        if (nextState.phase === "PLAYING" && !getPlayerObj(nextState.currentTurn)?.isHuman) {
          const currentAgentId = nextState.currentTurn;
          const agentObj = getPlayerObj(currentAgentId);

          if (agentObj.cards.length > 0) {
            const leadCard = nextState.currentTrick.length > 0 ? nextState.currentTrick[0].card : undefined;
            const validMoves = getValidMoves(agentObj.cards, leadCard);

            validMoves.sort((a, b) => getVal(a.value) - getVal(b.value));
            const chosenCard = validMoves[validMoves.length - 1];

            const agentCardIdx = agentObj.cards.findIndex(c => c.suit === chosenCard.suit && c.value === chosenCard.value);
            const agentPlayedCard = agentObj.cards.splice(agentCardIdx, 1)[0];

            nextState.currentTrick.push({ card: agentPlayedCard, ownerId: currentAgentId });

            if (nextState.currentTrick.length >= 3) {
              resolveTrick();
            } else {
              if (currentAgentId === "AGENT1") nextState.currentTurn = nextState.agent2State.id;
              else if (currentAgentId === nextState.agent2State.id) nextState.currentTurn = "PLAYER";
              else nextState.currentTurn = "AGENT1";

              nextState.message = `${agentObj.name || currentAgentId} played ${agentPlayedCard.value} of ${agentPlayedCard.suit}.`;
            }
          }
        }
        return nextState;

      case "ADVANCE_ROUND":
        if (nextState.phase === "SCORING") {
          nextState.dealerId = nextState.dealerId === "PLAYER" ? "AGENT1" : nextState.dealerId === "AGENT1" ? "AGENT2" : "PLAYER";

          nextState.playerState.exchangeBalance = nextState.playerState.tricksWon - nextState.playerState.targetQuota;
          nextState.agent1State.exchangeBalance = nextState.agent1State.tricksWon - nextState.agent1State.targetQuota;
          nextState.agent2State.exchangeBalance = nextState.agent2State.tricksWon - nextState.agent2State.targetQuota;

          if (payload?.reshuffledDeck) {
            const deck = payload.reshuffledDeck;
            nextState.playerState.cards = deck.splice(-16);
            nextState.agent1State.cards = deck.splice(-16);
            nextState.agent2State.cards = deck.splice(-16);
            nextState.kitty = deck.splice(-4);
          }

          const quotaOrder = [8, 5, 3];
          const dealerIdx = nextState.dealerId === "PLAYER" ? 0 : nextState.dealerId === "AGENT1" ? 1 : 2;

          nextState.playerState.targetQuota = quotaOrder[(0 - dealerIdx + 3) % 3];
          nextState.agent1State.targetQuota = quotaOrder[(1 - dealerIdx + 3) % 3];
          nextState.agent2State.targetQuota = quotaOrder[(2 - dealerIdx + 3) % 3];

          nextState.playerState.tricksWon = 0;
          nextState.agent1State.tricksWon = 0;
          nextState.agent2State.tricksWon = 0;

          nextState.phase = "EXCHANGE";
          nextState.message = "Round advanced. Proceeding to Card Exchange phase.";
        }
        return nextState;
    }

    return nextState;
  }
};