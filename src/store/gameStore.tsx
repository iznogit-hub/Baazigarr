import { create } from 'zustand';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { UserData, ViewState, Tier, SyndicateWarrant, WinCondition } from '@/lib/syndicate-types';
import { logGameStart, logGameEnd } from '@/lib/analytics';

// ==========================================
// IMPORT ALL 23 AVAILABLE GAME ENGINES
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
import { BridgeEngine } from '@/lib/bridge-engine';
import { TwentyEightEngine } from '@/lib/twenty-eight-engine';
import { HeartsEngine } from '@/lib/hearts-engine';
import { CasinoEngine } from '@/lib/casino-engine';
import { CribbageEngine } from '@/lib/cribbage-engine';
import { BigTwoEngine } from '@/lib/big-two-engine';
import { SixtySixEngine } from '@/lib/sixty-six-engine';
import { SpiteAndMaliceEngine } from '@/lib/spite-and-malice-engine';
import { CanastaEngine } from '@/lib/canasta-engine';
import { EuchreEngine } from '@/lib/euchre-engine';
import { GinRummyEngine } from '@/lib/gin-rummy-engine';

// DISPATCHER: Routes any of the 23 protocol strings to the correct math engine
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
    case "TWENTY_EIGHT": return TwentyEightEngine;
    case "HEARTS": return HeartsEngine;
    case "CASINO": return CasinoEngine;
    case "CRIBBAGE": return CribbageEngine;
    case "BIG_TWO": return BigTwoEngine;
    case "SIXTY_SIX": return SixtySixEngine;
    case "SPITE_AND_MALICE": return SpiteAndMaliceEngine;
    case "CANASTA": return CanastaEngine;
    case "EUCHRE": return EuchreEngine;
    case "GIN_RUMMY": return GinRummyEngine;
    default: return TeenPattiEngine; 
  }
};

import { RoomService, PvPRoomData } from '@/lib/room-service';

// Module-level flag: prevents AGENT_AUTO_RESOLVE from firing twice if executeAction
// is called concurrently (e.g. rapid re-renders or stale closures).
let isBotResolvePending = false;

interface GameState {
  user: UserData | null;
  viewState: ViewState | 'ENTRY' | any;
  currentTier: Tier;
  currentMatch: any | null;
  matchResult: any | null;
  incomingWarrant: SyndicateWarrant | null;

  activeRoomId: string | null;
  roomCode: string | null;
  isHost: boolean;
  
  getPotTotal: () => number;

  setViewState: (view: ViewState | 'ENTRY' | any) => void;
  setCurrentTier: (tier: Tier) => void;
  setCurrentMatch: (match: any) => void;
  setIncomingWarrant: (warrant: SyndicateWarrant | null) => void;
  
  createPvPRoom: (gameType?: string, tier?: string) => Promise<{ code: string } | null>;
  joinPvPRoom: (code: string) => Promise<boolean>;
  reconnectRoom: (roomIdOrCode: string, asHost?: boolean) => Promise<boolean>;
  startBotMatch: (agentId?: number, protocolId?: string) => void;
  executeAction: (action: string, payload?: any) => void;
  sendEmote: (emoji: string) => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  user: null,
  viewState: 'ENTRY',
  currentTier: 'beach',
  currentMatch: null,
  matchResult: null,
  incomingWarrant: null,

  activeRoomId: null,
  roomCode: null,
  isHost: false,

  getPotTotal: () => {
    const match = get().currentMatch;
    return match?.potTotal || match?.gameState?.potTotal || 0;
  },

  setViewState: (view) => set({ viewState: view }),
  setCurrentTier: (tier) => set({ currentTier: tier }),
  setCurrentMatch: (match) => set({ currentMatch: match }),
  setIncomingWarrant: (warrant) => set({ incomingWarrant: warrant }),

  createPvPRoom: async (gameType = "TEEN_PATTI", tier = "beach") => {
    const state = get();
    const guestUid = typeof window !== "undefined" 
      ? (localStorage.getItem("baazi_ghost_uid") || `guest_${Math.random().toString(36).substr(2, 6)}`) 
      : `guest_${Date.now()}`;
    const guestName = typeof window !== "undefined" 
      ? (localStorage.getItem("baazi_ghost_name") || "Guest Operative") 
      : "Guest Operative";

    if (typeof window !== "undefined") {
      localStorage.setItem("baazi_ghost_uid", guestUid);
      localStorage.setItem("baazi_ghost_name", guestName);
    }

    const user = state.user || { uid: guestUid, username: guestName, avatar: "/avatars/tourist.jpg" };
    
    const GameEngine = getEngine(gameType);
    const initialGS: any = GameEngine ? GameEngine.generateInitialState(user.uid || "HOST", tier) : {};

    const room = await RoomService.createRoom(
      { uid: user.uid, username: user.username, avatar: user.avatar },
      gameType,
      tier,
      initialGS
    );

    if (!room) return null;

    set({
      activeRoomId: room.id,
      roomCode: room.code,
      isHost: true
    });

    // Subscribe to Firestore room updates
    let lastHostEmoteTs = 0;
    RoomService.subscribeToRoom(room.id, (updatedRoom) => {
      const current = get().currentMatch;
      
      // Real-time emote sync from guest
      if (updatedRoom.lastEmote && updatedRoom.lastEmote.timestamp > lastHostEmoteTs) {
        lastHostEmoteTs = updatedRoom.lastEmote.timestamp;
        const currentUid = get().user?.uid;
        if (updatedRoom.lastEmote.senderUid !== currentUid && typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("baazi-remote-emote", {
            detail: {
              emoji: updatedRoom.lastEmote.emoji,
              senderName: updatedRoom.lastEmote.senderName || updatedRoom.guest?.username || "Rival Operative",
              isSelf: false,
              timestamp: updatedRoom.lastEmote.timestamp
            }
          }));
        }
      }

      if (updatedRoom.status === "ACTIVE") {
        const pvpMatch = {
          id: updatedRoom.id,
          isPvP: true,
          opponentName: updatedRoom.guest?.username || "Rival Operative",
          opponentAvatar: updatedRoom.guest?.avatar || "/agents/agent (1).jpg",
          gameState: updatedRoom.gameState
        };
        set({
          activeRoomId: updatedRoom.id,
          roomCode: updatedRoom.code,
          isHost: true,
          currentMatch: pvpMatch,
          viewState: "ARENA"
        });

        // Store active session in localStorage for rock-solid reload resilience
        if (typeof window !== "undefined") {
          localStorage.setItem("baazi_active_room", JSON.stringify({
            roomId: updatedRoom.id,
            roomCode: updatedRoom.code,
            isHost: true,
            protocol: updatedRoom.gameType || "TEEN_PATTI"
          }));

          if (!window.location.pathname.startsWith("/arena")) {
            window.location.href = `/arena?roomId=${updatedRoom.id}&roomCode=${updatedRoom.code}&isHost=true&protocol=${updatedRoom.gameType || "TEEN_PATTI"}&pvp=true`;
          }
        }
      } else if (current && updatedRoom.gameState) {
        set({
          currentMatch: {
            ...current,
            gameState: updatedRoom.gameState
          }
        });
      }
    });

    return { code: room.code };
  },

  joinPvPRoom: async (code: string) => {
    const state = get();
    const guestUid = typeof window !== "undefined" 
      ? (localStorage.getItem("baazi_ghost_uid") || `guest_${Math.random().toString(36).substr(2, 6)}`) 
      : `guest_${Date.now()}`;
    const guestName = typeof window !== "undefined" 
      ? (localStorage.getItem("baazi_ghost_name") || "Guest Rival") 
      : "Guest Rival";

    if (typeof window !== "undefined") {
      localStorage.setItem("baazi_ghost_uid", guestUid);
      localStorage.setItem("baazi_ghost_name", guestName);
    }

    const user = state.user || { uid: guestUid, username: guestName, avatar: "/agents/agent (1).jpg" };

    const room = await RoomService.joinRoom(code, {
      uid: user.uid,
      username: user.username,
      avatar: user.avatar
    });

    if (!room) return false;

    const pvpMatch = {
      id: room.id,
      isPvP: true,
      opponentName: room.host.username,
      opponentAvatar: room.host.avatar,
      gameState: room.gameState
    };

    set({
      activeRoomId: room.id,
      roomCode: room.code,
      isHost: false,
      currentMatch: pvpMatch,
      viewState: "ARENA"
    });

    // Store active session in localStorage for rock-solid reload resilience
    if (typeof window !== "undefined") {
      localStorage.setItem("baazi_active_room", JSON.stringify({
        roomId: room.id,
        roomCode: room.code,
        isHost: false,
        protocol: room.gameType || "TEEN_PATTI"
      }));
    }

    // Subscribe to live room updates
    let lastGuestEmoteTs = 0;
    RoomService.subscribeToRoom(room.id, (updatedRoom) => {
      const current = get().currentMatch;

      // Real-time emote sync from host
      if (updatedRoom.lastEmote && updatedRoom.lastEmote.timestamp > lastGuestEmoteTs) {
        lastGuestEmoteTs = updatedRoom.lastEmote.timestamp;
        const currentUid = get().user?.uid;
        if (updatedRoom.lastEmote.senderUid !== currentUid && typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("baazi-remote-emote", {
            detail: {
              emoji: updatedRoom.lastEmote.emoji,
              senderName: updatedRoom.lastEmote.senderName || updatedRoom.host?.username || "Host Operative",
              isSelf: false,
              timestamp: updatedRoom.lastEmote.timestamp
            }
          }));
        }
      }

      if (current && updatedRoom.gameState) {
        set({
          currentMatch: {
            ...current,
            gameState: updatedRoom.gameState
          }
        });
      }
    });

    // Auto-navigate Guest to Arena with full room parameters
    if (typeof window !== "undefined" && !window.location.pathname.startsWith("/arena")) {
      window.location.href = `/arena?roomId=${room.id}&roomCode=${room.code}&isHost=false&protocol=${room.gameType || "TEEN_PATTI"}&pvp=true`;
    }

    return true;
  },

  reconnectRoom: async (roomIdOrCode: string, asHost = false) => {
    const state = get();
    let room = await RoomService.getRoom(roomIdOrCode);
    if (!room) {
      room = await RoomService.getRoomByCode(roomIdOrCode);
    }
    if (!room) return false;

    const isUserHost = asHost || (state.user?.uid && room.host?.uid === state.user.uid);
    const opponent = isUserHost ? (room.guest || { username: "Rival Operative", avatar: "/agents/agent (1).jpg" }) : room.host;

    const pvpMatch = {
      id: room.id,
      isPvP: true,
      opponentName: opponent?.username || "Rival Operative",
      opponentAvatar: opponent?.avatar || "/agents/agent (1).jpg",
      gameState: room.gameState
    };

    set({
      activeRoomId: room.id,
      roomCode: room.code,
      isHost: Boolean(isUserHost),
      currentMatch: pvpMatch,
      viewState: "ARENA"
    });

    // Subscribe to live room updates
    RoomService.subscribeToRoom(room.id, (updatedRoom) => {
      const current = get().currentMatch;
      if (current && updatedRoom.gameState) {
        set({
          currentMatch: {
            ...current,
            gameState: updatedRoom.gameState
          }
        });
      }
    });

    return true;
  },

  leaveRoom: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("baazi_active_room");
    }
    set({
      activeRoomId: null,
      roomCode: null,
      isHost: false,
      currentMatch: null,
      viewState: "ENTRY"
    });
  },

  sendEmote: (emoji: string) => {
    const state = get();
    const user = state.user || { uid: "GHOST_OPERATIVE", username: "Operative" };
    if (state.activeRoomId) {
      RoomService.sendRoomEmote(
        state.activeRoomId,
        user.uid || "GHOST_OPERATIVE",
        emoji,
        user.username || "Operative"
      );
    }
  },

  createTournament: (
    tier: string = "beach", 
    winCondition: string = "LAST_MAN_STANDING", 
    entryFee: number = 5000, 
    protocolId: string = "TEEN_PATTI", 
    includeBots: boolean = true, 
    maxPlayers: number = 4
  ) => {
    const state = get();
    const issuerId = state.user?.uid || "GHOST_OPERATIVE";

    const tournamentId = `tourney_${Date.now()}`;
    const botOpponents = includeBots ? Array.from({ length: maxPlayers - 1 }).map((_, i) => ({
      id: i + 1,
      name: `Agent ${String(i + 1).padStart(2, '0')}`,
      avatar: `/agents/agent (${(i % 10) + 1}).jpg`
    })) : [];

    const newTournamentMatch = {
      id: tournamentId,
      isTournament: true,
      winCondition,
      entryFee,
      includeBots,
      maxPlayers,
      botOpponents,
      opponentName: includeBots ? `Agent 01` : "Awaiting PvP Rivals...",
      opponentAvatar: includeBots ? `/agents/agent (1).jpg` : "/avatars/tourist.jpg",
      potTotal: entryFee * maxPlayers,
      gameState: {
        gameType: protocolId,
        status: "ACTIVE",
        potTotal: entryFee * maxPlayers,
        playerState: { cards: [], currentStake: entryFee },
        agentState: { cards: [], currentStake: entryFee },
        message: includeBots 
          ? `Tournament ${tournamentId.slice(-6)} initiated with Bots!` 
          : `PvP Lobby ${tournamentId.slice(-6)} created. Awaiting human rivals...`
      }
    };

    set({
      currentMatch: newTournamentMatch,
      viewState: "MATCHMAKING"
    });
  },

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
      
      seriesScore: {
        playerWins: 0,
        agentWins: 0,
        currentRound: 1,
        maxWins: 2
      },
      
      // Normalized gameState object parsed by LiveArena.tsx across all 13 game engines
      gameState: {
        ...initialGameState, 
        gameType: protocolId, 
        agentId,
        opponentName: `Agent ${agentId}`,
        status: initialGameState.status || "ACTIVE",
        playerState: initialGameState.playerState || initialGameState.player1State || initialGameState.player || { cards: initialGameState.playerCards || [] },
        agentState: initialGameState.agentState || initialGameState.opponentState || initialGameState.player2State || initialGameState.agent || { cards: initialGameState.opponentCards || [] },
        communityCards: initialGameState.communityCards || (initialGameState.currentCard ? [initialGameState.currentCard] : initialGameState.jokerCard ? [initialGameState.jokerCard, ...initialGameState.andarCards, ...initialGameState.baharCards] : []),
        potTotal: initialGameState.potTotal || 0,
        message: initialGameState.message || initialGameState.log || "Best of 3 Series Initiated. Win 2 rounds to claim bounty." 
      }
    };

    logGameStart(protocolId, initialGameState.potTotal || 1000, `bot_agent_${agentId}`);

    set({ 
      currentMatch: newMatch,
      viewState: "MATCHMAKING"
    });
  },

  executeAction: async (action, payload) => {
    const state = get();
    const currentMatch = state.currentMatch;
    if (!currentMatch) return;

    const protocolId = currentMatch.gameState.gameType;
    let nextState = currentMatch.gameState;

    // 1. Dispatch action to Server-Authoritative API
    try {
      const res = await fetch("/api/game/action", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gameType: protocolId,
          action,
          payload,
          currentState: currentMatch.gameState,
          userId: state.user?.uid,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.state) {
          nextState = {
            ...data.state,
            agentId: currentMatch.agentId,
            opponentName: currentMatch.opponentName,
            playerState: data.state.playerState || data.state.player1State || data.state.player || { cards: data.state.playerCards || [] },
            agentState: data.state.agentState || data.state.opponentState || data.state.player2State || data.state.agent || { cards: data.state.opponentCards || [] },
            communityCards: data.state.communityCards || (data.state.currentCard ? [data.state.currentCard] : data.state.jokerCard ? [data.state.jokerCard, ...data.state.andarCards, ...data.state.baharCards] : []),
          };
        }
      } else {
        const GameEngine = getEngine(protocolId) as any;
        if (typeof GameEngine.processAction === 'function') {
          const rawState = GameEngine.processAction({ ...currentMatch.gameState, agentId: currentMatch.agentId, opponentName: currentMatch.opponentName }, action, payload);
          nextState = {
            ...rawState,
            agentId: currentMatch.agentId,
            opponentName: currentMatch.opponentName,
            playerState: rawState.playerState || rawState.player1State || rawState.player || { cards: rawState.playerCards || [] },
            agentState: rawState.agentState || rawState.opponentState || rawState.player2State || rawState.agent || { cards: rawState.opponentCards || [] },
            communityCards: rawState.communityCards || (rawState.currentCard ? [rawState.currentCard] : rawState.jokerCard ? [rawState.jokerCard, ...rawState.andarCards, ...rawState.baharCards] : []),
          };
        }
      }
    } catch {
      // Local engine fallback if offline or unreachable
      const GameEngine = getEngine(protocolId) as any;
      if (typeof GameEngine.processAction === 'function') {
        const rawState = GameEngine.processAction({ ...currentMatch.gameState, agentId: currentMatch.agentId, opponentName: currentMatch.opponentName }, action, payload);
        nextState = {
          ...rawState,
          agentId: currentMatch.agentId,
          opponentName: currentMatch.opponentName,
          playerState: rawState.playerState || rawState.player1State || rawState.player || { cards: rawState.playerCards || [] },
          agentState: rawState.agentState || rawState.opponentState || rawState.player2State || rawState.agent || { cards: rawState.opponentCards || [] },
          communityCards: rawState.communityCards || (rawState.currentCard ? [rawState.currentCard] : rawState.jokerCard ? [rawState.jokerCard, ...rawState.andarCards, ...rawState.baharCards] : []),
        };
      }
    }

    if (state.activeRoomId) {
      RoomService.updateRoomState(state.activeRoomId, nextState);
    }

    const prevStatus = currentMatch.gameState?.status;
    const newStatus = nextState.status;

    // Check if round just completed
    const isMatchEndingStatus = ["PLAYER_WIN", "AGENT_WIN", "PLAYER_BUST", "AGENT_BUST", "DRAW"].includes(newStatus);
    if (!["PLAYER_WIN", "AGENT_WIN", "PLAYER_BUST", "AGENT_BUST", "DRAW", "ROUND_INTERMISSION"].includes(prevStatus) && isMatchEndingStatus) {
      const isPlayerRoundWin = newStatus === "PLAYER_WIN" || newStatus === "AGENT_BUST";
      const isPlayerRoundLoss = newStatus === "AGENT_WIN" || newStatus === "PLAYER_BUST";

      const currentSeries = currentMatch.seriesScore || { playerWins: 0, agentWins: 0, currentRound: 1, maxWins: 2 };
      let newPlayerWins = currentSeries.playerWins;
      let newAgentWins = currentSeries.agentWins;

      if (isPlayerRoundWin) newPlayerWins += 1;
      if (isPlayerRoundLoss) newAgentWins += 1;

      const seriesOver = newPlayerWins >= currentSeries.maxWins || newAgentWins >= currentSeries.maxWins;

      if (!seriesOver) {
        // Round Over, Series Continues -> 1. Show revealed cards first, 2. Intermission modal after delay
        const updatedSeries = {
          ...currentSeries,
          playerWins: newPlayerWins,
          agentWins: newAgentWins,
          currentRound: currentSeries.currentRound + 1
        };

        const winnerMsg = isPlayerRoundWin ? "ROUND WON!" : isPlayerRoundLoss ? "ROUND LOST!" : "ROUND DRAW!";

        // 1. Show revealed outcome on table first (cards stay visible and clear)
        set({
          currentMatch: {
            ...currentMatch,
            seriesScore: currentSeries,
            gameState: nextState
          }
        });

        // 2. Pop up ROUND_INTERMISSION modal after 2.5s card inspection delay
        setTimeout(() => {
          const m1 = get().currentMatch;
          if (!m1) return;

          set({
            currentMatch: {
              ...m1,
              seriesScore: updatedSeries,
              gameState: {
                ...m1.gameState,
                status: "ROUND_INTERMISSION",
                message: `${winnerMsg} SERIES SCORE: ${newPlayerWins} - ${newAgentWins}. PREPARING ROUND ${updatedSeries.currentRound}...`
              }
            }
          });

          // 3. Auto-start next round after 2s intermission display
          setTimeout(() => {
            const m2 = get().currentMatch;
            if (!m2) return;
            const Engine = getEngine(m2.gameState.gameType);
            const issuerId = state.user?.uid || "GHOST_OPERATIVE";
            const freshInit: any = Engine ? Engine.generateInitialState(issuerId, state.currentTier) : {};
            
            const freshState = {
              ...freshInit,
              gameType: m2.gameState.gameType,
              status: "ACTIVE",
              // ✅ FIX: Carry agentId + opponentName into the new round so
              // AGENT_AUTO_RESOLVE keeps the correct personality in round 2+.
              agentId: m2.gameState.agentId || m2.agentId,
              opponentName: m2.gameState.opponentName || m2.opponentName,
              playerState: freshInit.playerState || freshInit.player1State || freshInit.player || { cards: freshInit.playerCards || [] },
              agentState: freshInit.agentState || freshInit.opponentState || freshInit.player2State || freshInit.agent || { cards: freshInit.opponentCards || [] },
              communityCards: freshInit.communityCards || (freshInit.currentCard ? [freshInit.currentCard] : freshInit.jokerCard ? [freshInit.jokerCard, ...freshInit.andarCards, ...freshInit.baharCards] : []),
              potTotal: m2.potTotal,
              message: `Round ${m2.seriesScore?.currentRound || 2} Active. Series Score: ${m2.seriesScore?.playerWins || 0} - ${m2.seriesScore?.agentWins || 0}.`
            };

            set({
              currentMatch: {
                ...m2,
                isBotTurn: false,
                gameState: freshState
              }
            });
          }, 2000);

        }, 2500);

        return;
      }

      // Series is completely finished!
      const isOverallPlayerWin = newPlayerWins >= currentSeries.maxWins;

      const currentUser: any = state.user || {
        uid: "guest",
        username: "GHOST_OPERATIVE",
        handle: "ghost",
        avatar: "/avatars/tourist.jpg",
        membership: { tier: "beach", isVIP: false },
        wallet: { popCoins: 2500 },
        stats: { wins: 0, losses: 0, reputation: 0 },
        reputation: { successfulDeployments: 0 }
      };

      const currentPopCoins = currentUser.wallet?.popCoins ?? 2500;
      const currentDeployments = currentUser.reputation?.successfulDeployments ?? 0;
      const potAmount = nextState.potTotal || currentMatch.potTotal || 5000;

      let updatedPopCoins = currentPopCoins;
      let updatedDeployments = currentDeployments;

      if (isOverallPlayerWin) {
        updatedPopCoins = currentPopCoins + Math.max(1000, potAmount);
        updatedDeployments = currentDeployments + 1;
      } else {
        updatedPopCoins = Math.max(0, currentPopCoins - Math.max(500, Math.floor(potAmount / 2)));
      }

      const updatedUser: UserData = {
        ...currentUser,
        wallet: {
          ...currentUser.wallet,
          popCoins: updatedPopCoins
        },
        reputation: {
          ...currentUser.reputation,
          successfulDeployments: updatedDeployments
        }
      };

      nextState.status = isOverallPlayerWin ? "PLAYER_WIN" : "AGENT_WIN";
      nextState.message = isOverallPlayerWin ? `SERIES VICTORY! (${newPlayerWins}-${newAgentWins}) Bounty claimed!` : `SERIES DEFEAT! (${newPlayerWins}-${newAgentWins}) House takes the pot.`;

      logGameEnd(
        protocolId,
        isOverallPlayerWin ? "win" : "loss",
        isOverallPlayerWin ? potAmount : 0,
        currentSeries.currentRound || 1
      );

      set({
        user: updatedUser,
        currentMatch: {
          ...currentMatch,
          seriesScore: {
            ...currentSeries,
            playerWins: newPlayerWins,
            agentWins: newAgentWins
          },
          potTotal: nextState.potTotal,
          isBotTurn: false,
          gameState: nextState
        }
      });
    }

    // 🤖 AUTOMATIC BOT TURN AUTO-RESOLVE LOOP FOR BOT MATCHES
    // All known "human player" turn identifiers across all 23 engines:
    const PLAYER_TURN_IDS = new Set([
      "PLAYER", "SOUTH", "HUMAN", "player", "south", "human",
      "PLAYER_1", "P1", "USER"
    ]);

    const isBotTurn = nextState.currentTurn &&
                      !PLAYER_TURN_IDS.has(nextState.currentTurn) &&
                      !currentMatch?.isPvP; // Never auto-resolve in live PvP rooms

    // ✅ FIX: isBotResolvePending flag ensures only ONE AGENT_AUTO_RESOLVE fires per
    // agent turn, guarding against duplicate fires from stale closures or rapid re-renders.
    if (nextState.status === "ACTIVE" && isBotTurn && !isBotResolvePending) {
      isBotResolvePending = true;
      setTimeout(() => {
        isBotResolvePending = false;
        const match = get().currentMatch;
        if (!match || match.gameState?.status !== "ACTIVE") return;
        const turn = match.gameState?.currentTurn;
        if (turn && !PLAYER_TURN_IDS.has(turn)) {
          get().executeAction("AGENT_AUTO_RESOLVE");
        }
      }, 750);
    }

    // 🕒 AUTOMATIC REVEALING AUTO-RESOLVE LOOP (e.g. Hi-Lo feedback delay)
    if (nextState.status === "REVEALING") {
      setTimeout(() => {
        get().executeAction("RESOLVE_REVEAL");
      }, 700);
    }

    // 🔄 UPDATE MATCH STATE for normal mid-game actions (bet, call, draw, play card, etc.)
    // Round-ending statuses are handled by the block above (which returns early or sets its own state).
    if (!isMatchEndingStatus) {
      set({
        currentMatch: {
          ...currentMatch,
          isBotTurn: Boolean(isBotTurn),
          gameState: nextState
        }
      });
    }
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