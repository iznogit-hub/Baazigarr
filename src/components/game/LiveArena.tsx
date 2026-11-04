"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useGameStore } from "@/store/gameStore";
import { useAuth } from "@/lib/context/auth-context";

import PhysicsCard from "@/components/game/PhysicsCard";
import PlayerNode from "@/components/game/PlayerNode";
import TablePot from "@/components/game/TablePot";
import ActionConsole from "@/components/game/ActionConsole";
import { StoryDialogueModal } from "@/components/game/StoryDialogueModal";
import ProvablyFairModal from "@/components/game/ProvablyFairModal";
import TacticalRadar from "@/components/game/TacticalRadar";
import LiveArenaHandChartModal from "@/components/game/LiveArenaHandChartModal";
import TacticalAdvisorModal from "@/components/game/TacticalAdvisorModal";
import { ShieldCheck, Keyboard, Trophy, Lightbulb } from "lucide-react";

import AIEmoteEngine from "@/components/game/AIEmoteEngine";
import BossVocalizer from "@/components/game/BossVocalizer";
import { HackerText } from "@/components/ui/hacker-text";

export function LiveArena() {
  // Syncing with the global game store
  const store = useGameStore((state: any) => state) as any;
  const { currentMatch, executeAction, setViewState } = store;
  const { isVIP, recordDeploymentWin, userData } = useAuth() as any;
  const { play } = useSfx();

  const processedWinRef = React.useRef(false);
  const [showStoryModal, setShowStoryModal] = useState(false);
  const [showProvablyFairModal, setShowProvablyFairModal] = useState(false);
  const [showHandChartModal, setShowHandChartModal] = useState(false);
  const [showHintModal, setShowHintModal] = useState(false);
  const [tableTheme, setTableTheme] = useState<"emerald" | "crimson" | "cobalt" | "obsidian">("emerald");
  const [lastPlayerAction, setLastPlayerAction] = useState<string | null>(null);
  const [activeEmote, setActiveEmote] = useState<string | null>(null);
  const [selectedCardIndices, setSelectedCardIndices] = useState<number[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("baazi_table_theme") as any;
      if (saved && ["emerald", "crimson", "cobalt", "obsidian"].includes(saved)) {
        setTableTheme(saved);
      }
    }
  }, []);

  const handleThemeChange = (theme: "emerald" | "crimson" | "cobalt" | "obsidian") => {
    setTableTheme(theme);
    triggerHaptic("tap");
    if (typeof window !== "undefined") {
      localStorage.setItem("baazi_table_theme", theme);
    }
  };

  useEffect(() => {
    processedWinRef.current = false;
  }, [currentMatch?.id]);

  const isPvP = Boolean(currentMatch?.isPvP);
  const isHost = Boolean(store.isHost);

  const gameState = currentMatch?.gameState || {};
  const {
    gameType = "TEEN_PATTI",
    playerState = { cards: [] },
    agentState = { cards: [] },
    communityCards = [],
    potTotal = 0,
    currentTurn = "PLAYER",
    status = "ACTIVE",
    message = "Awaiting deployment..."
  } = gameState;

  // Active player's own perspective vs opponent's perspective
  const myState = isPvP && !isHost ? (agentState || playerState) : playerState;
  const oppState = isPvP && !isHost ? playerState : agentState;

  const PLAYER_TURN_IDS = React.useMemo(() => new Set([
    "PLAYER", "SOUTH", "HUMAN", "player", "south", "human",
    "PLAYER_1", "P1", "USER"
  ]), []);

  const isMyTurn = React.useMemo(() => {
    if (!currentTurn) return true; // Fail-safe: if currentTurn is missing, enable buttons!
    
    // Direct UID match
    if (store.user?.uid && currentTurn === store.user.uid) return true;
    if (myState?.id && currentTurn === myState.id) return true;
    if (myState?.uid && currentTurn === myState.uid) return true;

    if (!isPvP) {
      return (
        PLAYER_TURN_IDS.has(currentTurn) || 
        currentTurn.startsWith("PLAYER") || 
        currentTurn.startsWith("USER") || 
        currentTurn === "HOST" ||
        currentTurn === "SOUTH"
      );
    }

    if (isHost) {
      return (
        ["PLAYER", "PLAYER_1", "P1", "HOST", "SOUTH", "USER", "HUMAN", "player", "host", "p1"].includes(currentTurn) ||
        (store.user?.uid && currentTurn === store.user.uid) ||
        currentTurn === "HOST_OPERATIVE" ||
        currentTurn === "host"
      );
    } else {
      return (
        ["AGENT", "PLAYER_2", "P2", "GUEST", "NORTH", "OPPONENT", "RIVAL", "agent", "guest", "p2"].includes(currentTurn) ||
        (store.user?.uid && currentTurn === store.user.uid) ||
        currentTurn === "GUEST_RIVAL" ||
        currentTurn === "guest"
      );
    }
  }, [currentTurn, isPvP, isHost, PLAYER_TURN_IDS, store.user?.uid, myState?.id, myState?.uid]);

  const isAgentTurn = !isMyTurn;

  // ⚡ AUTO-UNSTICK WATCHDOG: If game is ACTIVE and turn gets stuck for >5s in bot match, automatically unstick
  useEffect(() => {
    if (status === "ACTIVE" && !isMyTurn && !isPvP) {
      const watchdog = setTimeout(() => {
        executeAction("AGENT_AUTO_RESOLVE");
      }, 5000);
      return () => clearTimeout(watchdog);
    }
  }, [status, isMyTurn, isPvP, executeAction]);

  const postMatchTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (postMatchTimerRef.current) {
        clearTimeout(postMatchTimerRef.current);
      }
    };
  }, []);

  // ⚡ WATCH FOR MATCH END AND TRIGGER WIN/LOSS FEEDBACK & STORY DIALOGUE
  useEffect(() => {
    const isTerminal = 
      status === "PLAYER_WIN" || 
      status === "AGENT_WIN" || 
      status === "DRAW" || 
      status === "PLAYER_BUST" || 
      status === "AGENT_BUST";

    if (isTerminal) {
      if (!processedWinRef.current) {
        processedWinRef.current = true;

        const isWin = status === "PLAYER_WIN" || status === "AGENT_BUST";
        const isLoss = status === "AGENT_WIN" || status === "PLAYER_BUST";

        if (isWin) {
          play("win");
          triggerHaptic("win");
          toast.success("VICTORY!", {
            description: `You defeated ${currentMatch?.opponentName || 'opponent'} and claimed the pot!`,
          });
          if (recordDeploymentWin) {
            recordDeploymentWin(potTotal, currentMatch?.agentId);
          }
        } else if (isLoss) {
          play("loss");
          triggerHaptic("heavy");
          toast.error("DEFEAT!", {
            description: `${currentMatch?.opponentName || 'Opponent'} won the round.`,
          });
        } else {
          play("click");
          triggerHaptic("tap");
          toast.info("PUSH / DRAW", {
            description: "Stakes returned to players.",
          });
        }
      }

      // Guaranteed transition to POST_MATCH without timer cancellation drops
      if (!postMatchTimerRef.current) {
        postMatchTimerRef.current = setTimeout(() => {
          postMatchTimerRef.current = null;
          setViewState("POST_MATCH");
        }, 2800);
      }
    } else if (status === "ACTIVE") {
      processedWinRef.current = false;
      if (postMatchTimerRef.current) {
        clearTimeout(postMatchTimerRef.current);
        postMatchTimerRef.current = null;
      }
    }
  }, [status, setViewState, play, currentMatch?.opponentName, currentMatch?.agentId, potTotal, recordDeploymentWin]);

  const isMatchEnded = status === "PLAYER_WIN" || status === "AGENT_WIN" || status === "PLAYER_BUST" || status === "AGENT_BUST";

  // 🔔 CRISP AUDIO & HAPTIC CHIME ON TURN SHIFT
  const prevTurnRef = React.useRef(isMyTurn);
  useEffect(() => {
    if (status === "ACTIVE" && isMyTurn && !prevTurnRef.current) {
      play("card_deal");
      triggerHaptic("tap");
      toast.info("YOUR TURN!", {
        description: "It is your turn to place a bet or play a card.",
        duration: 2200,
      });
    }
    prevTurnRef.current = isMyTurn;
  }, [isMyTurn, status, play]);

  // 📖 DYNAMIC SIMPLE ENGLISH TURN GUIDANCE
  const turnGuidance = React.useMemo(() => {
    if (status !== "ACTIVE") {
      if (status === "PLAYER_WIN" || status === "AGENT_BUST") {
        return `VICTORY! You claimed the ${potTotal.toLocaleString()} PopCoin pot!`;
      } else if (status === "AGENT_WIN" || status === "PLAYER_BUST") {
        return `ROUND COMPLETE. ${currentMatch?.opponentName || 'Opponent'} took the pot.`;
      }
      return "Combat clash complete. Sector rewards allocated.";
    }

    if (isMyTurn) {
      if (gameType === "TEEN_PATTI") {
        return myState?.isBlind 
          ? "⚡ YOUR TURN (Blind Stance) — Strike at half rate with 'Blind Rush', or tap 'Focus Stance' to engage 2x Overdrive."
          : `⚡ YOUR TURN (Focused Stance) — Tap 'Kinetic Strike' to match clash stakes, 'Execution Clash' to duel, or 'Disengage'.`;
      }
      if (gameType === "POKER") {
        return "⚡ YOUR TURN — 'Hold Stance' to pass, 'Match Line' to hold battleline, 'Overdrive Surge' to push, or 'Retreat Squad'.";
      }
      if (gameType === "BLACKJACK") {
        return `⚡ YOUR TURN (Frequency: ${myState?.score || 0}) — 'Beat-Drop Strike' to attack on 128 BPM, 'Lock Frequency' to hold, or 'Limit Break'.`;
      }
      if (gameType === "RUMMY") {
        return !myState?.hasDrawnThisTurn 
          ? "⚡ YOUR TURN — Summon 1 Arcana Seal from Occult Pool or harvest from the Slag Pile."
          : "⚡ YOUR TURN — Select a seal to purge, or tap 'Domain Expansion' when your 13-seal formation is complete.";
      }
      if (gameType === "HI_LO") {
        return "⚡ YOUR TURN — Predict if the next kinetic burst will exceed current frequency.";
      }
      if (gameType === "ANDAR_BAHAR") {
        return "⚡ YOUR TURN — Select Assault Stance or Counter Stance for the next clash.";
      }
      if (gameType === "WAR") {
        return gameState?.isInWar 
          ? "🔥 ALL-OUT OVERDRIVE! Double down to push through, or Disengage."
          : "⚡ YOUR TURN — Deploy your vanguard kinetic strike.";
      }
      return "⚡ YOUR TURN — Choose your action below to resolve your move.";
    } else {
      const opp = currentMatch?.opponentName || (isPvP ? "Rival Operative" : "Agent");
      return `⏳ WAITING FOR ${opp.toUpperCase()} — Opponent is reviewing the table and deciding their move...`;
    }
  }, [status, isMyTurn, gameType, myState, potTotal, currentMatch?.opponentName, isPvP, gameState?.isInWar]);

  // Unified action dispatcher sent to the ActionConsole
  const handleAction = (action: string, payload?: any) => {
    setLastPlayerAction(action.replace("_", " "));
    setTimeout(() => setLastPlayerAction(null), 2200);
    executeAction(action, payload);
  };

  const playerCards = myState?.cards || myState?.hand || (isPvP && !isHost ? (gameState?.agentCards || gameState?.opponentCards || gameState?.playerCards) : (gameState?.playerCards)) || [];
  const agentCards = oppState?.cards || oppState?.hand || (isPvP && !isHost ? (gameState?.playerCards) : (gameState?.agentCards || gameState?.opponentCards)) || [];

  const toggleCardSelection = (index: number) => {
    if (gameType === "RUMMY" && selectedCardIndices.length === 1 && !selectedCardIndices.includes(index)) {
      const firstIdx = selectedCardIndices[0];
      executeAction("SWAP_CARDS", { fromIndex: firstIdx, toIndex: index });
      setSelectedCardIndices([]);
      return;
    }
    setSelectedCardIndices(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const handleThrowEmote = (emoji: string) => {
    triggerHaptic("tap");
    setActiveEmote(emoji);
    if (store.sendEmote) {
      store.sendEmote(emoji);
    }
    toast.success("EMOTE SENT", { description: `You threw ${emoji} on the table!` });
    setTimeout(() => setActiveEmote(null), 2200);
  };

  // 📡 REAL-TIME REMOTE OPPONENT EMOTE LISTENER
  useEffect(() => {
    const handleRemoteEmote = (e: any) => {
      const detail = e.detail;
      if (detail?.emoji) {
        triggerHaptic("heavy");
        setActiveEmote(detail.emoji);
        if (!detail.isSelf) {
          toast.info("RIVAL EMOTE", {
            description: `${detail.senderName || "Rival Operative"} threw ${detail.emoji}!`,
            duration: 2500,
          });
        }
        setTimeout(() => setActiveEmote(null), 2500);
      }
    };

    window.addEventListener("baazi-remote-emote", handleRemoteEmote);
    return () => window.removeEventListener("baazi-remote-emote", handleRemoteEmote);
  }, []);

  // ⌨️ DESKTOP PRO KEYBOARD SHORTCUTS
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) return;
      if (isMatchEnded || isAgentTurn || status === "REVEALING") return;

      const emotesList = ["🔥", "💰", "👑", "🍾", "🚀", "💥"];
      if (["1", "2", "3", "4", "5", "6"].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (emotesList[idx]) handleThrowEmote(emotesList[idx]);
        return;
      }

      if (e.key === "p" || e.key === "P") {
        setShowProvablyFairModal(prev => !prev);
        return;
      }

      if (e.key === "h" || e.key === "H") {
        setShowHandChartModal(prev => !prev);
        return;
      }

      if (e.key === "i" || e.key === "I" || e.key === "?") {
        setShowHintModal(prev => !prev);
        return;
      }

      if (e.code === "Space") {
        e.preventDefault();
        if (gameType === "TEEN_PATTI") {
          handleAction(myState?.isBlind ? "BLIND" : "CHAAL");
        } else if (gameType === "BLACKJACK") {
          handleAction("HIT");
        } else if (gameType === "POKER") {
          handleAction("CALL");
        } else if (gameType === "HI_LO") {
          handleAction("GUESS_HIGHER");
        } else if (gameType === "ANDAR_BAHAR") {
          handleAction("BET_ANDAR");
        } else if (gameType === "BACCARAT") {
          handleAction("BET_PLAYER");
        } else if (gameType === "WAR") {
          handleAction(gameState?.isInWar ? "GO_TO_WAR" : "PLAY_CARD");
        } else if (gameType === "RUMMY") {
          if (!myState?.hasDrawnThisTurn) handleAction("DRAW_DECK");
          else handleAction("DISCARD", { cardIndex: selectedCardIndices?.[0] ?? 0 });
        } else {
          handleAction("PLAY_CARD", { cardIndex: selectedCardIndices?.[0] ?? 0 });
        }
      } else if (e.key === "f" || e.key === "F") {
        if (gameType === "TEEN_PATTI") handleAction("PACK");
        else if (gameType === "POKER") handleAction("FOLD");
        else if (gameType === "WAR") handleAction("SURRENDER");
        else if (gameType === "BLUFF") handleAction("CALL_BLUFF");
      } else if (e.key === "s" || e.key === "S") {
        if (gameType === "TEEN_PATTI") {
          if (myState?.isBlind) handleAction("SEE_CARDS");
          else handleAction("SHOW");
        } else if (gameType === "BLACKJACK") {
          handleAction("STAND");
        } else if (gameType === "POKER") {
          handleAction("CHECK");
        } else if (gameType === "RUMMY") {
          handleAction("SORT_HAND");
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gameType, myState, isMatchEnded, isAgentTurn, status, selectedCardIndices, gameState?.isInWar]);

  if (!currentMatch) {
    return (
      <div className="relative w-full h-[100dvh] flex items-center justify-center bg-[#070A10] text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-[#00F0FF] border-t-transparent rounded-full animate-spin" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#00F0FF]">
            INITIALIZING LIVE ARENA...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[100dvh] max-h-[100dvh] flex flex-col justify-between overflow-hidden font-sans select-none pt-[max(0.75rem,env(safe-area-inset-top))] sm:pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(0.25rem,env(safe-area-inset-bottom))] px-2 sm:px-4">
      
      {/* 🚀 LIVE ANIMATED EMOTE BUBBLE */}
      <AnimatePresence>
        {activeEmote && (
          <motion.div
            initial={{ scale: 0, y: 60, opacity: 0 }}
            animate={{ scale: 1.6, y: -40, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[300] text-7xl pointer-events-none drop-shadow-[0_0_35px_rgba(234,179,8,0.9)]"
          >
            {activeEmote}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🛑 ROUND INTERMISSION OVERLAY */}
      <AnimatePresence>
        {status === "ROUND_INTERMISSION" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[250] bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-[#00F0FF]/10 border-2 border-[#00F0FF]/60 flex items-center justify-center mb-4 animate-pulse">
              <span className="text-2xl font-black text-[#00F0FF] font-mono">VS</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-widest text-[#00F0FF] uppercase mb-2">
              ROUND COMPLETE
            </h2>
            <p className="text-xs sm:text-sm font-mono text-neutral-300 max-w-md mb-6 leading-relaxed">
              {message}
            </p>
            <div className="flex items-center gap-6 px-6 py-3 bg-[#070A10] border border-[#00F0FF]/30 font-mono text-sm tracking-widest">
              <span className="text-[#00F0FF] font-bold">OPERATIVE: {currentMatch?.seriesScore?.playerWins || 0}</span>
              <span className="text-[#94a3b8] font-bold">-</span>
              <span className="text-red-500 font-bold">TARGET: {currentMatch?.seriesScore?.agentWins || 0}</span>
            </div>
          </motion.div>
        )}

        {/* 🎆 VICTORY PARTICLE BURST OVERLAY */}
        {(status === "PLAYER_WIN" || status === "AGENT_BUST") && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none z-50 overflow-hidden"
          >
            {Array.from({ length: 24 }).map((_, i) => (
              <motion.div
                key={`confetti-${i}`}
                initial={{
                  x: "50vw",
                  y: "50vh",
                  scale: 0,
                  opacity: 1,
                  rotate: 0
                }}
                animate={{
                  x: `${(Math.random() - 0.5) * 90}vw`,
                  y: `${(Math.random() - 0.5) * 90}vh`,
                  scale: [0, 1.5, 0.8],
                  opacity: [1, 1, 0],
                  rotate: Math.random() * 720
                }}
                transition={{
                  duration: 2.2 + Math.random() * 0.8,
                  ease: "easeOut",
                  repeat: Infinity,
                  repeatDelay: 0.5
                }}
                className="absolute w-3 h-3 bg-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.9)] [clip-path:polygon(50%_0%,100%_50%,50%_100%,0%_50%)]"
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🌐 HOLOGRAPHIC FELT: Grid & Depth */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        {/* Heavy Terminal Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.025)_1px,transparent_1px)] bg-[size:40px_40px]" />
        
        {/* Center Glow Focus */}
        <div className="absolute w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] rounded-full blur-[100px] pointer-events-none" style={{ background: "radial-gradient(circle, rgba(0,240,255,0.06) 0%, transparent 70%)" }} />
        
        {/* Table Edges (Vignette) */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#070A10_100%)]" />
      </div>

      {/* 🎰 THE CASINO ARENA FELT TABLE */}
      <motion.div 
        animate={status === "PLAYER_WIN" || status === "AGENT_BUST" ? {
          x: [0, -6, 6, -5, 5, -2, 2, 0],
          y: [0, -4, 4, -2, 2, 0]
        } : {}}
        transition={{ duration: 0.55, ease: "easeInOut" }}
        className={cn(
          "relative z-10 w-full max-w-4xl mx-auto flex-1 flex flex-col justify-between items-center my-0.5 sm:my-1 rounded-[24px] sm:rounded-[40px] p-2 sm:p-4 pb-4 sm:pb-6 overflow-hidden transition-all duration-700 backdrop-blur-md",
          tableTheme === "emerald" && "bg-[radial-gradient(ellipse_at_center,#0e4d31_0%,#062417_70%,#03140c_100%)] border-2 border-emerald-500/50 shadow-[inset_0_0_90px_rgba(14,77,49,0.8),0_0_50px_rgba(0,0,0,0.9)]",
          tableTheme === "crimson" && "bg-[radial-gradient(ellipse_at_center,#4a0e19_0%,#26050b_70%,#120205_100%)] border-2 border-red-500/50 shadow-[inset_0_0_90px_rgba(74,14,25,0.8),0_0_50px_rgba(0,0,0,0.9)]",
          tableTheme === "cobalt" && "bg-[radial-gradient(ellipse_at_center,#0e2c5e_0%,#051533_70%,#020919_100%)] border-2 border-cyan-400/50 shadow-[inset_0_0_90px_rgba(14,44,94,0.8),0_0_50px_rgba(0,0,0,0.9)]",
          tableTheme === "obsidian" && "bg-[#0C1017]/95 border-2 border-[#00F0FF]/30 shadow-[inset_0_0_60px_rgba(0,240,255,0.06),0_0_40px_rgba(0,0,0,0.9)]"
        )}
      >
        
        {/* 🎮 SELECTED PROTOCOL TITLE HEADING, FAIR PLAY BADGE & FELT THEME SWITCHER */}
        <div className="w-full flex items-center justify-between py-1 px-3 bg-black/90 border-b border-[#00F0FF]/25 mb-1 text-xs sm:text-sm font-mono uppercase tracking-widest shadow-[0_0_15px_rgba(0,240,255,0.3)]">
          <span className="text-[#00F0FF] font-black tracking-[0.2em] flex items-center gap-1.5">
            <span>♠ {gameType.replace(/_/g, " ")}</span>
          </span>

          <div className="flex items-center gap-2">
            {/* TACTICAL HINT & EXPERT ADVISOR BUTTON */}
            <button
              onClick={() => { play("click"); triggerHaptic("tap"); setShowHintModal(true); }}
              title="Get Tactical Expert Suggestion & Probability (Press I or ?)"
              className="flex items-center gap-1 bg-[#00F0FF]/15 hover:bg-[#00F0FF]/30 border border-[#00F0FF]/45 text-[#00F0FF] px-2 py-0.5 text-[9px] font-mono font-black uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_10px_rgba(0,240,255,0.25)]"
            >
              <Lightbulb size={11} className="text-amber-400 animate-pulse" />
              <span className="hidden sm:inline">HINT</span>
            </button>

            {/* COMBAT FORMATIONS & STANCE CHART BUTTON */}
            <button
              onClick={() => { play("click"); triggerHaptic("tap"); setShowHandChartModal(true); }}
              title="Inspect Stance Hierarchy & Combat Formations (Press H)"
              className="flex items-center gap-1 bg-[#00F0FF]/15 hover:bg-[#00F0FF]/30 border border-[#00F0FF]/45 text-[#00F0FF] px-2 py-0.5 text-[9px] font-mono font-black uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_10px_rgba(0,240,255,0.25)]"
            >
              <Trophy size={11} className="text-[#00F0FF]" />
              <span className="hidden sm:inline">FORMATIONS</span>
            </button>

            {/* PROVABLY FAIR BUTTON */}
            <button
              onClick={() => { play("click"); setShowProvablyFairModal(true); }}
              title="Inspect SHA-256 Provably Fair Proof"
              className="flex items-center gap-1 bg-[#00F0FF]/10 hover:bg-[#00F0FF]/25 border border-[#00F0FF]/40 text-[#00F0FF] px-2 py-0.5 text-[9px] font-mono font-black uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_10px_rgba(0,240,255,0.2)]"
            >
              <ShieldCheck size={11} className="text-emerald-400" />
              <span className="hidden sm:inline">FAIR PLAY</span>
            </button>

            {/* FELT COLOR THEME SELECTOR PILL */}
            <div className="flex items-center gap-1 bg-black/80 p-0.5 border border-white/15 rounded-full">
              <button
                onClick={() => handleThemeChange("emerald")}
                title="Vegas Emerald Green"
                className={cn("w-4 h-4 rounded-full bg-emerald-600 border transition-all cursor-pointer", tableTheme === "emerald" ? "border-white scale-110 shadow-[0_0_8px_rgba(16,185,129,0.9)]" : "border-transparent opacity-60 hover:opacity-100")}
              />
              <button
                onClick={() => handleThemeChange("crimson")}
                title="Macau Ruby Red"
                className={cn("w-4 h-4 rounded-full bg-red-700 border transition-all cursor-pointer", tableTheme === "crimson" ? "border-white scale-110 shadow-[0_0_8px_rgba(239,68,68,0.9)]" : "border-transparent opacity-60 hover:opacity-100")}
              />
              <button
                onClick={() => handleThemeChange("cobalt")}
                title="Monaco Sapphire Blue"
                className={cn("w-4 h-4 rounded-full bg-cyan-600 border transition-all cursor-pointer", tableTheme === "cobalt" ? "border-white scale-110 shadow-[0_0_8px_rgba(6,182,212,0.9)]" : "border-transparent opacity-60 hover:opacity-100")}
              />
              <button
                onClick={() => handleThemeChange("obsidian")}
                title="Obsidian Cyber Pink"
                className={cn("w-4 h-4 rounded-full bg-[#00F0FF] border transition-all cursor-pointer", tableTheme === "obsidian" ? "border-white scale-110 shadow-[0_0_8px_rgba(0,240,255,0.9)]" : "border-transparent opacity-60 hover:opacity-100")}
              />
            </div>
          </div>
        </div>

        {/* 🏆 BEST OF 3 SERIES SCORE BANNER */}
        <div className="w-full flex items-center justify-between px-3 py-1 bg-black/60 border-b border-[#00F0FF]/12 mb-1 text-[9px] sm:text-xs font-mono uppercase tracking-widest text-[#94a3b8]">
          <div className="flex items-center gap-1.5">
            <span className="text-[#00F0FF] font-black">OPERATIVE:</span>
            <div className="flex gap-1">
              {Array.from({ length: 2 }).map((_, i) => (
                <div 
                  key={`p-win-${i}`} 
                  className={cn(
                    "w-3 h-3 rounded-full border border-[#00F0FF]/40 transition-all duration-500",
                    i < (currentMatch?.seriesScore?.playerWins || 0) ? "bg-[#00F0FF] shadow-[0_0_10px_rgba(0,240,255,0.8)]" : "bg-black/80"
                  )} 
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1 text-[#00F0FF] font-black">
            <span>BO3 SERIES</span>
            <span className="text-neutral-500">•</span>
            <span className="text-yellow-400">ROUND {currentMatch?.seriesScore?.currentRound || 1}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="flex gap-1">
              {Array.from({ length: 2 }).map((_, i) => (
                <div 
                  key={`a-win-${i}`} 
                  className={cn(
                    "w-3 h-3 rounded-full border border-red-500/50 transition-all duration-500",
                    i < (currentMatch?.seriesScore?.agentWins || 0) ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.9)]" : "bg-black/80"
                  )} 
                />
              ))}
            </div>
            <span className="text-red-400 font-black">TARGET:</span>
          </div>
        </div>
        {/* 📡 TOP SECTOR: The Agent */}
        <div className="w-full flex flex-col items-center shrink-0">
          <AIEmoteEngine />
          <BossVocalizer isActive={isAgentTurn} text={isAgentTurn ? "Processing logic..." : undefined} />
          
          <PlayerNode
            name={currentMatch.opponentName || (isPvP ? "Rival Operative" : "Agent")}
            avatar={currentMatch.opponentAvatar}
            tokens={oppState?.currentStake || 0}
            isActive={isAgentTurn}
            isBlind={oppState?.isBlind}
            hasPacked={oppState?.hasFolded || oppState?.hasPacked}
            variant="boss"
          />

          {/* Agent Cards (Hidden unless SHOWDOWN or Match Over - NO SCROLLBARS) */}
          <div className="flex justify-center -space-x-8 sm:-space-x-12 md:-space-x-14 mt-2 max-w-full overflow-visible py-1">
            {agentCards.map((card: any, idx: number) => {
              const count = agentCards.length;
              const rotate = (idx - (count - 1) / 2) * (count > 5 ? 1.5 : 5);
              const translateY = Math.abs(idx - (count - 1) / 2) * (count > 5 ? 1 : 3);
              
              return (
                <motion.div 
                  key={`agent-card-${card.suit}-${card.value}-${idx}`} 
                  initial={{ opacity: 0, y: -60, scale: 0.5 }}
                  animate={{ opacity: 1, y: translateY, scale: 1, rotate: rotate }}
                  transition={{ delay: idx * 0.07, type: "spring", stiffness: 300, damping: 22 }}
                  style={{ zIndex: idx }}
                >
                  <PhysicsCard
                    suit={card.suit}
                    value={card.value}
                    isRevealed={status !== "ACTIVE"}
                    isFolded={oppState?.hasFolded || oppState?.hasPacked}
                    position="opponent"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 🎯 MIDDLE SECTOR: The Pot & Community */}
        <div className="flex-1 flex flex-col items-center justify-center my-1 shrink-0 relative">
          
          {/* FLOATING TABLE EMOTE ANIMATION */}
          <AnimatePresence>
            {activeEmote && (
              <motion.div
                initial={{ scale: 0.2, y: 30, opacity: 0 }}
                animate={{ scale: 1.25, y: -20, opacity: 1 }}
                exit={{ scale: 0.2, opacity: 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 16 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none flex flex-col items-center justify-center drop-shadow-[0_0_35px_rgba(252,238,10,0.9)]"
              >
                {activeEmote === "🃏" ? (
                  <div className="w-24 h-24 border-2 border-black bg-black overflow-hidden shadow-[4px_4px_0px_#000]">
                    <img src="/kaigif/kai_attack.gif" alt="Kai Card Strike" className="w-full h-full object-cover" />
                  </div>
                ) : activeEmote === "🛡️" ? (
                  <div className="w-24 h-24 border-2 border-black bg-black overflow-hidden shadow-[4px_4px_0px_#000]">
                    <img src="/kaigif/kai_dodge.gif" alt="Kai Evasive Dodge" className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <span className="text-7xl sm:text-8xl select-none animate-bounce">{activeEmote}</span>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {lastPlayerAction && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.8 }}
                className="mb-2 bg-[#00F0FF] text-[#070A10] font-mono font-black text-[10px] uppercase tracking-widest px-3 py-1 border border-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.6)] [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)] z-30"
              >
                ⚡ TURN PLAYED: {lastPlayerAction}
              </motion.div>
            )}
          </AnimatePresence>

          <TablePot total={potTotal} pulse={status !== "ACTIVE"} />
          
          {/* 🎮 INTERACTIVE TURN DIRECTOR & SIMPLE ENGLISH GUIDANCE BANNER */}
          <div className="mt-2 sm:mt-3 w-full max-w-lg mx-auto text-center px-3 py-1.5 bg-black/90 border border-[#00F0FF]/20 backdrop-blur-md shadow-[0_0_25px_rgba(0,0,0,0.85)] [clip-path:polygon(8px_0,100%_0,calc(100%-8px)_100%,0_100%)]">
            <div className="flex items-center justify-between gap-2 mb-1 pb-1 border-b border-white/10 text-[9px] sm:text-[10px] font-mono">
              <span className={cn(
                "flex items-center gap-1.5 font-black uppercase tracking-wider",
                isMatchEnded ? "text-emerald-400" : isMyTurn ? "text-[#00F0FF] animate-pulse" : "text-yellow-400"
              )}>
                <span className={cn("w-2 h-2 rounded-full", isMatchEnded ? "bg-emerald-400" : isMyTurn ? "bg-[#00F0FF]" : "bg-yellow-400")} />
                <span>{isMatchEnded ? "SHOWDOWN RESOLUTION" : isMyTurn ? "YOUR TURN TO ACT" : "WAITING FOR OPPONENT"}</span>
              </span>

              {status === "ACTIVE" && (
                <button
                  type="button"
                  onClick={() => executeAction("AGENT_AUTO_RESOLVE")}
                  title="Resync table state with server/rival"
                  className="text-[8px] uppercase tracking-wider text-neutral-400 hover:text-white flex items-center gap-1 bg-white/5 px-2 py-0.5 border border-white/10 rounded cursor-pointer active:scale-95"
                >
                  <span>Sync</span> ⚡
                </button>
              )}
            </div>

            <p className="text-[10px] sm:text-xs font-sans text-neutral-200 leading-snug font-medium">
              {turnGuidance}
            </p>
          </div>

          {/* Community Cards (Poker / Texas Hold'em / Baccarat - NO SCROLLBARS) */}
          {communityCards && communityCards.length > 0 && gameType !== "ANDAR_BAHAR" && (
            <div className="flex justify-center -space-x-3 sm:-space-x-2 mt-3 sm:mt-4 max-w-full overflow-visible py-1">
              {communityCards.map((card: any, idx: number) => (
                <div key={`comm-${idx}`} className="transform hover:-translate-y-2 transition-transform">
                  <PhysicsCard suit={card.suit} value={card.value} isRevealed={true} isNeon={isVIP} />
                </div>
              ))}
            </div>
          )}
          
          {/* Game-Specific Piles (Bluff Center Pile) */}
          {gameType === "BLUFF" && gameState.centerPile && gameState.centerPile.length > 0 && (
             <div className="mt-2 flex flex-col items-center">
               <div className="relative w-12 h-18 sm:w-16 sm:h-24">
                 {gameState.centerPile.map((c: any, idx: number) => (
                    <div key={`pile-${idx}`} className="absolute top-0 left-0" style={{ transform: `rotate(${(idx * 7) % 360}deg) translate(${idx % 5}px, ${idx % 5}px)` }}>
                       <PhysicsCard suit={c.suit} value={c.value} isRevealed={false} position="center" />
                    </div>
                 ))}
               </div>
               <span className="text-[9px] font-mono text-[#00F0FF]/60 uppercase mt-2 bg-black/60 px-2 py-0.5 border border-[#00F0FF]/15">Center Pile: {gameState.centerPile.length}</span>
             </div>
          )}

          {/* Game-Specific Piles (Rummy Wild Joker / Discard / Deck) */}
          {gameType === "RUMMY" && (
             <div className="mt-2 flex items-center gap-4 sm:gap-8">
               {gameState.wildJoker && (
                 <div className="flex flex-col items-center">
                    <span className="text-[8px] font-black text-[#00F0FF] uppercase tracking-widest mb-1 drop-shadow-md">
                      Wild Joker
                    </span>
                    <PhysicsCard 
                      suit={gameState.wildJoker.suit} 
                      value={gameState.wildJoker.value} 
                      isRevealed={true} 
                      position="center" 
                    />
                 </div>
               )}
               {gameState.discardPile && gameState.discardPile.length > 0 && (
                 <div 
                   className="flex flex-col items-center cursor-pointer hover:scale-105 active:scale-95 transition-all group" 
                   onClick={() => {
                     if (!playerState?.hasDrawnThisTurn) {
                       handleAction("DRAW_DISCARD");
                     }
                   }}
                 >
                    <span className="text-[8px] font-black text-[#00F0FF] uppercase tracking-widest mb-1 group-hover:text-[#ffd4e2]">
                      Discard Pile {!playerState?.hasDrawnThisTurn && "(Tap to Pick)"}
                    </span>
                    <PhysicsCard 
                      suit={gameState.discardPile[gameState.discardPile.length - 1].suit} 
                      value={gameState.discardPile[gameState.discardPile.length - 1].value} 
                      isRevealed={true} 
                      position="center" 
                    />
                 </div>
               )}
               <div 
                 className="flex flex-col items-center cursor-pointer hover:scale-105 active:scale-95 transition-all group"
                 onClick={() => {
                   if (!playerState?.hasDrawnThisTurn) {
                     handleAction("DRAW_DECK");
                   }
                 }}
               >
                  <span className="text-[8px] font-black text-[#00F0FF]/70 uppercase tracking-widest mb-1 group-hover:text-[#00F0FF]">
                    Main Deck {!playerState?.hasDrawnThisTurn && "(Tap to Pick)"}
                  </span>
                  <PhysicsCard suit="spades" value="A" isRevealed={false} position="center" />
               </div>
             </div>
          )}

          {/* Game-Specific Piles (Andar Bahar) */}
          {gameType === "ANDAR_BAHAR" && gameState.jokerCard && (
             <div className="mt-2 flex flex-col items-center gap-2">
                <div className="flex flex-col items-center">
                   <span className="text-[8px] font-black text-[#00F0FF]/60 uppercase tracking-widest mb-1 drop-shadow-md">Target Joker</span>
                   <PhysicsCard suit={gameState.jokerCard.suit} value={gameState.jokerCard.value} isRevealed={true} position="center" />
                </div>
                <div className="flex w-full justify-around gap-8 sm:gap-16 px-4 mt-2">
                  <div className="flex flex-col items-center">
                     <span className="text-[10px] font-black text-[#00F0FF] uppercase tracking-widest mb-1 drop-shadow-md">Andar</span>
                     <div className="flex -space-x-6">
                       {gameState.andarCards?.map((c: any, i: number) => (
                         <div key={`andar-${i}`} style={{ zIndex: i }}>
                           <PhysicsCard suit={c.suit} value={c.value} isRevealed={true} position="center" />
                         </div>
                       ))}
                     </div>
                  </div>
                  <div className="flex flex-col items-center">
                     <span className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-1 drop-shadow-md">Bahar</span>
                     <div className="flex -space-x-6">
                       {gameState.baharCards?.map((c: any, i: number) => (
                         <div key={`bahar-${i}`} style={{ zIndex: i }}>
                           <PhysicsCard suit={c.suit} value={c.value} isRevealed={true} position="center" />
                         </div>
                       ))}
                     </div>
                  </div>
                </div>
             </div>
          )}

          {/* Game-Specific Piles (Spite & Malice Center Stacks & Pay-Off Piles) */}
          {gameType === "SPITE_AND_MALICE" && (
            <div className="mt-2 flex flex-col items-center gap-2">
              <span className="text-[9px] font-black text-[#00F0FF] uppercase tracking-widest bg-black/60 px-3.5 py-0.5 border border-[#00F0FF]/20 rounded-full shadow-[0_0_10px_rgba(0,240,255,0.2)]">
                Spite & Malice 4 Center Stacks (Ace ➔ Queen)
              </span>
              <div className="flex gap-2 sm:gap-4 justify-center">
                {(gameState.centerStacks || [[], [], [], []]).map((stack: any[], idx: number) => {
                  const topCard = stack.length > 0 ? stack[stack.length - 1] : null;
                  return (
                    <div 
                      key={`center-stack-${idx}`}
                      onClick={() => handleAction("PLAY_TO_CENTER", { cardIndex: selectedCardIndices?.[0] ?? 0, stackIndex: idx })}
                      className="flex flex-col items-center cursor-pointer hover:scale-105 transition-all group"
                    >
                      <span className="text-[8px] font-mono font-bold text-[#94a3b8] group-hover:text-[#00F0FF] uppercase mb-1">
                        Stack #{idx + 1} ({stack.length}/12)
                      </span>
                      {topCard ? (
                        <PhysicsCard suit={topCard.suit} value={topCard.value} isRevealed={true} position="center" />
                      ) : (
                        <div className="w-[58px] h-[86px] sm:w-[74px] sm:h-[108px] border-2 border-dashed border-[#00F0FF]/30 rounded-xl flex items-center justify-center font-mono text-xs text-[#00F0FF]/50 group-hover:border-[#00F0FF]">
                          A
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Pay-Off Piles Indicator */}
              <div className="flex justify-between w-full px-6 mt-1 text-[10px] font-mono font-bold uppercase text-[#00F0FF]">
                <span>Pay-Off Pile: {playerState?.payOffPile?.length || 0} cards left</span>
                <span>Agent Pay-Off: {agentState?.payOffPile?.length || 0} cards left</span>
              </div>
            </div>
          )}
        </div>

        {/* 🔫 BOTTOM SECTOR: The Player & Cards */}
        <div className="w-full flex flex-col items-center shrink-0 relative z-30 pb-1 sm:pb-2">
          
          {/* Tactical Probability & Hand Strength Radar */}
          <TacticalRadar
            gameType={gameType}
            playerCards={playerCards}
            communityCards={communityCards}
            isBlind={playerState.isBlind && status === "ACTIVE"}
            status={status}
            className="mb-1.5"
            onOpenHint={() => setShowHintModal(true)}
          />

          {/* Player Status & Companion / Blind indicator */}
          <div className="flex items-center gap-2.5 mb-1">
            {/* Active Companion / Kai Avatar Badge */}
            <div className="flex items-center gap-1.5 bg-[#101216] border border-black px-2 py-0.5 shadow-[1px_1px_0px_#000]">
              <div className="w-4 h-4 border border-black bg-black overflow-hidden shrink-0">
                <img 
                  src={
                    status === "PLAYER_WIN" 
                      ? "/kaigif/kai_victory.gif" 
                      : (myState?.hasFolded || myState?.hasPacked) 
                        ? "/kaigif/kai_defeat.gif" 
                        : (userData?.avatar?.includes("kai") ? userData.avatar : "/kaigif/kai_idle.gif")
                  } 
                  alt="Kai Companion" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-[8px] font-mono font-black text-[#FCEE0A] uppercase tracking-wider">
                {userData?.username || "OPERATIVE"}
              </span>
            </div>

            <span className="text-[9px] sm:text-[10px] font-black uppercase text-neutral-300 tracking-widest font-mono">
              STAKE: <span className="text-[#FCEE0A]">{myState?.currentStake || 0} PTS</span>
            </span>
            {myState?.isBlind && status === "ACTIVE" && (
              <span className="bg-[#FCEE0A] text-black text-[8px] font-black uppercase px-2 py-0.5 border border-black shadow-[2px_2px_0px_#000]">
                PLAYING BLIND
              </span>
            )}
          </div>

          {/* Player Cards (NO SCROLLBARS) */}
          <div className="flex justify-center -space-x-8 sm:-space-x-12 md:-space-x-14 mb-1 max-w-full overflow-visible py-2 sm:py-3">
            {playerCards.map((card: any, idx: number) => {
              const count = playerCards.length;
              const rotate = (idx - (count - 1) / 2) * (count > 5 ? 1.5 : 4);
              const translateY = Math.abs(idx - (count - 1) / 2) * (count > 5 ? 1 : 3);
              
              return (
                <motion.div 
                  key={`player-card-${card.suit}-${card.value}-${idx}`} 
                  initial={{ opacity: 0, y: 60, scale: 0.5 }}
                  animate={{ opacity: 1, y: translateY, scale: 1, rotate: rotate }}
                  transition={{ delay: idx * 0.07, type: "spring", stiffness: 300, damping: 22 }}
                  style={{ zIndex: idx }}
                >
                  <PhysicsCard
                    suit={card.suit}
                    value={card.value}
                    isRevealed={status !== "ACTIVE" || (myState?.isBlind !== undefined ? !myState?.isBlind : true)}
                    isFolded={myState?.hasFolded || myState?.hasPacked}
                    position="player"
                    isNeon={isVIP}
                    isSelected={selectedCardIndices.includes(idx)}
                    onClick={() => toggleCardSelection(idx)}
                    onReveal={() => {
                      if (myState?.isBlind && status === "ACTIVE" && !isAgentTurn) {
                        handleAction("SEE_CARDS");
                      }
                    }}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

      </motion.div>

      {/* 🎮 BOTTOM HARDWARE TERMINAL CONSOLE & LIVE EMOTE BAR */}
      <div className="relative z-20 w-full max-w-2xl mx-auto shrink-0">
        <div className="bg-[#070A10]/97 backdrop-blur-2xl border-t-2 border-x-2 border-[#00F0FF]/20 p-1 sm:p-2 shadow-[0_-20px_60px_rgba(0,0,0,0.9)] [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]">
          
          {/* LIVE EMOTE & KAI REACTION BAR */}
          <div className="flex items-center justify-between px-2 mb-1 py-1 border-b border-black bg-[#101216]">
            <div className="flex items-center gap-1">
              <span className="text-[8px] font-mono font-black text-[#FCEE0A] uppercase tracking-wider hidden sm:inline">
                EMOTES:
              </span>
              {["🔥", "💰", "👑", "🍾", "🚀", "💥"].map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => handleThrowEmote(emoji)}
                  className="hover:scale-125 transition-transform text-sm sm:text-base px-1.5 py-0.5 rounded hover:bg-white/10 active:scale-95"
                >
                  {emoji}
                </button>
              ))}
            </div>

            {/* Kai Quick Tactical Stance Triggers */}
            <div className="flex items-center gap-1">
              <span className="text-[8px] font-mono font-black text-[#00F0FF] uppercase tracking-wider hidden sm:inline">
                KAI:
              </span>
              <button
                type="button"
                onClick={() => handleThrowEmote("🃏")}
                title="Kai Card Strike"
                className="px-1.5 py-0.5 bg-[#0C0D12] hover:bg-[#FCEE0A] hover:text-black text-[#FCEE0A] text-[8px] font-mono font-black uppercase border border-black shadow-[1px_1px_0px_#000] cursor-pointer"
              >
                STRIKE 🎴
              </button>
              <button
                type="button"
                onClick={() => handleThrowEmote("🛡️")}
                title="Kai Evasive Dodge"
                className="px-1.5 py-0.5 bg-[#0C0D12] hover:bg-[#00F0FF] hover:text-black text-[#00F0FF] text-[8px] font-mono font-black uppercase border border-black shadow-[1px_1px_0px_#000] cursor-pointer"
              >
                DODGE ⚡
              </button>
            </div>
          </div>

          {/* ACTION CONSOLE: Inject Protocol-Specific Game Actions */}
          <ActionConsole 
            gameType={gameType}
            gameState={gameState}
            onAction={handleAction}
            disabled={isMatchEnded || isAgentTurn || status === "REVEALING"}
            isMatchEnded={isMatchEnded}
            onViewReport={() => setViewState("POST_MATCH")}
            selectedCardIndices={selectedCardIndices}
            setSelectedCardIndices={setSelectedCardIndices}
          />
        </div>
      </div>

      <StoryDialogueModal 
        isOpen={showStoryModal} 
        onClose={() => setShowStoryModal(false)} 
        agentName={currentMatch?.opponentName || "Don Vikrant"} 
        agentAvatar={currentMatch?.opponentAvatar || "/agents/agent (1).jpg"}
        isWin={status === "PLAYER_WIN" || status === "AGENT_BUST"}
      />

      <ProvablyFairModal
        isOpen={showProvablyFairModal}
        onClose={() => setShowProvablyFairModal(false)}
        serverSeedHash={gameState.serverSeedHash || gameState.provablyFair?.serverSeedHash}
        clientSeed={gameState.provablyFair?.clientSeed || "baazi_client_seed_live"}
        nonce={gameState.provablyFair?.nonce || 1}
      />

      <LiveArenaHandChartModal
        isOpen={showHandChartModal}
        onClose={() => setShowHandChartModal(false)}
        gameType={gameType}
      />

      <TacticalAdvisorModal
        isOpen={showHintModal}
        onClose={() => setShowHintModal(false)}
        gameType={gameType}
        playerCards={playerCards}
        communityCards={communityCards}
        gameState={gameState}
        isBlind={myState?.isBlind}
        onOpenHandChart={() => setShowHandChartModal(true)}
      />
    </div>
  );
}

export default LiveArena;
