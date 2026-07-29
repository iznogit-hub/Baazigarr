"use client";

import React, { useState, useCallback } from "react";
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
const LiveArena = dynamic<any>(() => import("@/components/game/LiveArena").then((mod: any) => mod.default || mod.LiveArena), { ssr: false });
const PostMatchReport = dynamic<any>(() => import("@/components/game/PostMatchReport").then((mod: any) => mod.default || mod.PostMatchReport), { ssr: false });
const CommandCenter = dynamic<any>(() => import("@/components/game/CommandCenter").then((mod: any) => mod.default || mod.CommandCenter), { ssr: false });
const TournamentForge = dynamic<any>(() => import("@/components/game/TournamentForge").then((mod: any) => mod.default || mod.TournamentForge), { ssr: false });

// Framer Motion transition preset for smooth crossfades between views
const pageTransition = {
  initial: { opacity: 0, scale: 0.98 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.02 },
  transition: { duration: 0.4, ease: "easeInOut" as const } 
};

export default function MasterLandingPage() {
  // ==========================================
  // ATOMIC SELECTORS
  // ==========================================
  const viewState = useGameStore((state) => state.viewState);
  const setViewState = useGameStore((state) => state.setViewState);
  const currentMatch = useGameStore((state) => state.currentMatch);
  const startBotMatch = useGameStore((state) => state.startBotMatch);
  
  const { isGuest, userData } = useAuth() as any; 
  
  const [hasPassedGate, setHasPassedGate] = useState(false);

  // Triggers immediately after user clears the TrojanAuthModal
  const handleBypassComplete = useCallback(() => {
    setHasPassedGate(true);
    startBotMatch(1); // Instantly boots the match against Agent 1
  }, [startBotMatch]);

  const handleRadarComplete = useCallback(() => {
    setViewState("MATCH_SPLASH");
  }, [setViewState]);

  const handleSplashComplete = useCallback(() => {
    setViewState("ARENA");
  }, [setViewState]);

  const handlePostMatchExit = useCallback(() => {
    setViewState("LOBBY");
  }, [setViewState]);

  const handleRematch = useCallback(() => {
    startBotMatch(1);
  }, [startBotMatch]);

  return (
    <main className="relative w-full h-[100dvh] bg-neutral-950 overflow-hidden font-sans select-none text-white overscroll-none">
      
      <AtmosphereLoop />
      
      {/* HUD Layer - Completely untouchable to prevent blocking game clicks */}
      <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <SyndicateWire />
      </div>

      <div className="fixed inset-0 z-40 pointer-events-none">
        <Killfeed />
        <GrudgeMatchPing />
        <BankruptModal />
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
            <motion.div key="live-arena" {...pageTransition} className="absolute inset-0">
              <LiveArena />
            </motion.div>
          )}

          {hasPassedGate && viewState === "POST_MATCH" && (
            <motion.div key="post-match" {...pageTransition} className="absolute inset-0">
              <PostMatchReport 
                status={currentMatch?.gameState?.status?.includes("WIN") ? "WIN" : "LOSS"}
                opponentHandle={currentMatch?.opponentName || "Agent 1"}
                tokensExchanged={currentMatch?.potTotal ? Math.floor(currentMatch.potTotal / 2) : 500}
                onRematch={handleRematch}
                onExit={handlePostMatchExit}
              />
            </motion.div>
          )}

          {hasPassedGate && viewState === "LOBBY" && (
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