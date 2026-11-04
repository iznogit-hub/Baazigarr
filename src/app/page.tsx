"use client";

import React, { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { useAuth } from "@/lib/context/auth-context";

// ==========================================
// 1. CRITICAL PATH (Loads instantly for the Zero-Friction Drop)
// ==========================================
import { TrojanAuthModal } from "@/components/game/TrojanAuthModal";
import AtmosphereLoop from "@/components/game/AtmosphereLoop";
import { SyndicateWire } from "@/components/game/SyndicateWire";
import Killfeed from "@/components/game/KillFeed";
import GrudgeMatchPing from "@/components/game/GrudgeMatchPing";
import BankruptModal from "@/components/game/BankruptModal";

// ==========================================
// 2. HEAVY ASSETS (Defensive Dynamic Imports with TS bypass)
// ==========================================
// The <any> cast prevents TypeScript from throwing IntrinsicAttributes errors on props.
const RadarSweep = dynamic<any>(() => import("@/components/game/RadarSweep").then((mod: any) => mod.default || mod.RadarSweep), { ssr: false });
const MatchupSplash = dynamic<any>(() => import("@/components/game/MatchupSplash").then((mod: any) => mod.default || mod.MatchupSplash), { ssr: false });
const CinematicShowdownArena = dynamic<any>(() => import("@/components/game/CinematicShowdownArena").then((mod: any) => mod.CinematicShowdownArena), { ssr: false });
const PostMatchReport = dynamic<any>(() => import("@/components/game/PostMatchReport").then((mod: any) => mod.default || mod.PostMatchReport), { ssr: false });
const CommandCenter = dynamic<any>(() => import("@/components/game/CommandCenter").then((mod: any) => mod.default || mod.CommandCenter), { 
  ssr: false,
  loading: () => <div className="min-h-screen flex items-center justify-center font-mono text-cyan-400 text-xs tracking-widest animate-pulse">CONNECTING TO COMMAND CENTER...</div> 
});
const TournamentForge = dynamic<any>(() => import("@/components/game/TournamentForge").then((mod: any) => mod.default || mod.TournamentForge), { ssr: false });

// Framer Motion transition preset for smooth crossfades between views
const pageTransition = {
  initial: { opacity: 0, scale: 0.98 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.02 },
  transition: { duration: 0.4, ease: "easeInOut" as const } 
};

export default function MasterLandingPage() {
  const router = useRouter();
  // ==========================================
  // ATOMIC SELECTORS
  // ==========================================
  const viewState = useGameStore((state) => state.viewState);
  const setViewState = useGameStore((state) => state.setViewState);
  const currentMatch = useGameStore((state) => state.currentMatch);
  const startBotMatch = useGameStore((state) => state.startBotMatch);
  
  const { user, userData } = useAuth() as any; 
  
  const [hasPassedGate, setHasPassedGate] = useState(false);

  // ONLY Google-authenticated users (user !== null) landing on root automatically route to /dashboard
  useEffect(() => {
    if (user && (!currentMatch || viewState === "LOBBY" || viewState === "ENTRY" || viewState === "UNAUTHENTICATED")) {
      router.replace("/dashboard");
    }
  }, [user, currentMatch, viewState, router]);

  // Auto-pass gate ONLY IF an active match is in progress and viewState is MATCHMAKING/ARENA/SPLASH
  useEffect(() => {
    if (currentMatch && (viewState === "MATCHMAKING" || viewState === "ARENA" || viewState === "MATCH_SPLASH" || viewState === "POST_MATCH")) {
      setHasPassedGate(true);
    }
  }, [currentMatch, viewState]);

  // Auto-detect Instagram Grudge Match challenge link on load
  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const inviteCode = urlParams.get("inviteCode") || urlParams.get("warrant");
      if (inviteCode) {
        setHasPassedGate(true);
        startBotMatch(1, "TEEN_PATTI");
      }
    }
  }, [startBotMatch]);

  // Triggers immediately after unauthenticated user clicks Ghost Entry
  const handleBypassComplete = useCallback(() => {
    setHasPassedGate(true);
    if (!currentMatch) {
      startBotMatch(1, "TEEN_PATTI");
    } else {
      setViewState("MATCHMAKING");
    }
  }, [currentMatch, startBotMatch, setViewState]);

  const handleRadarComplete = useCallback(() => {
    setViewState("MATCH_SPLASH");
  }, [setViewState]);

  const handleSplashComplete = useCallback(() => {
    setViewState("ARENA");
  }, [setViewState]);

  const handlePostMatchExit = useCallback(() => {
    setViewState("LOBBY");
    router.push("/dashboard");
  }, [router, setViewState]);

  const handleRematch = useCallback(() => {
    const protocol = currentMatch?.gameState?.gameType || "TEEN_PATTI";
    const agentId = currentMatch?.agentId || 1;
    setViewState("MATCHMAKING");
    startBotMatch(agentId, protocol);
  }, [currentMatch, startBotMatch, setViewState]);

  return (
    <main className="relative w-full h-[100dvh] bg-background text-foreground overflow-hidden font-sans select-none overscroll-none transition-colors duration-300">
      
      <AtmosphereLoop />
      
      {/* HUD Layer - Completely untouchable to prevent blocking game clicks */}
      <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <SyndicateWire />
      </div>

      <div className="fixed inset-0 z-40 pointer-events-none">
        <Killfeed />
        <GrudgeMatchPing />
      </div>

      {/* ==========================================
          THE PIPELINE (Animated State Machine)
          ========================================== */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        
        <AnimatePresence mode="wait">
          
          {!hasPassedGate && (
            <motion.div key="auth-modal" {...pageTransition} className="absolute inset-0 flex items-center justify-center">
              <TrojanAuthModal onBypassComplete={handleBypassComplete} />
            </motion.div>
          )}

          {hasPassedGate && viewState === "MATCHMAKING" && (
            <motion.div key="radar-sweep" {...pageTransition} className="absolute inset-0">
              <RadarSweep onSweepComplete={handleRadarComplete} />
            </motion.div>
          )}

          {hasPassedGate && viewState === "MATCH_SPLASH" && (
            <motion.div key="matchup-splash" {...pageTransition} className="absolute inset-0">
              <MatchupSplash 
                userHandle={userData?.username || "GHOST_OPERATIVE"}
                userAvatar={userData?.avatar || "/avatars/tourist.jpg"}
                opponentHandle={currentMatch?.opponentName || "Agent 1"}
                opponentAvatar={currentMatch?.opponentAvatar || "/avatars/agent (1).jpg"}
                onAnimationComplete={handleSplashComplete}
              />
            </motion.div>
          )}

          {hasPassedGate && viewState === "ARENA" && (
            <motion.div key="cinematic-arena" {...pageTransition} className="absolute inset-0 flex items-center justify-center pt-10 pb-6 px-2 sm:px-4">
              <CinematicShowdownArena 
                bossName={currentMatch?.opponentName || "Min-Jun (Gangnam Trainee)"}
                bossAvatar={currentMatch?.opponentAvatar || "/agents/agent (1).jpg"}
                bossMaxHp={4500}
                onVictory={() => setViewState("POST_MATCH")}
                onDefeat={() => setViewState("POST_MATCH")}
              />
            </motion.div>
          )}

          {hasPassedGate && viewState === "POST_MATCH" && (
            <motion.div key="post-match" {...pageTransition} className="absolute inset-0">
              <PostMatchReport 
                status={
                  currentMatch?.gameState?.status === "PLAYER_WIN" || currentMatch?.gameState?.status === "AGENT_BUST" 
                    ? "WIN" 
                    : currentMatch?.gameState?.status === "DRAW"
                      ? "DRAW"
                      : "LOSS"
                }
                opponentHandle={currentMatch?.opponentName || "Agent 1"}
                tokensExchanged={currentMatch?.potTotal ? Math.floor(currentMatch.potTotal / 2) : 500}
                onRematch={handleRematch}
                onExit={handlePostMatchExit}
              />
            </motion.div>
          )}

          {hasPassedGate && (viewState === "LOBBY" || viewState === "ENTRY" || viewState === "UNAUTHENTICATED" || !viewState) && (
            <motion.div key="lobby" {...pageTransition} className="absolute inset-0">
              <CommandCenter />
            </motion.div>
          )}

          {hasPassedGate && viewState === "TOURNAMENT_FORGE" && (
            <motion.div key="tournament-forge" {...pageTransition} className="absolute inset-0">
              <TournamentForge />
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </main>
  );
}