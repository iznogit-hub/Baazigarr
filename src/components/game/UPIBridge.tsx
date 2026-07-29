"use client";

import React, { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { useAuth } from "@/lib/context/auth-context";

// ==========================================
// 1. CRITICAL PATH (instant load)
// ==========================================
import { TrojanAuthModal } from "@/components/game/TrojanAuthModal";
import AtmosphereLoop from "@/components/game/AtmosphereLoop";
import { SyndicateWire } from "@/components/game/SyndicateWire";
import Killfeed from "@/components/game/KillFeed";
import GrudgeMatchPing from "@/components/game/GrudgeMatchPing";
import BankruptModal from "@/components/game/BankruptModal";
import { GlobalHUD } from "@/components/game/GlobalHUD";

// ==========================================
// 2. HEAVY ASSETS (dynamic)
// ==========================================
const RadarSweep = dynamic<any>(
  () => import("@/components/game/RadarSweep").then((mod: any) => mod.default || mod.RadarSweep),
  { ssr: false }
);
const MatchupSplash = dynamic<any>(
  () => import("@/components/game/MatchupSplash").then((mod: any) => mod.default || mod.MatchupSplash),
  { ssr: false }
);
const LiveArena = dynamic<any>(
  () => import("@/components/game/LiveArena").then((mod: any) => mod.default || mod.LiveArena),
  { ssr: false }
);
const PostMatchReport = dynamic<any>(
  () => import("@/components/game/PostMatchReport").then((mod: any) => mod.default || mod.PostMatchReport),
  { ssr: false }
);
const CommandCenter = dynamic<any>(
  () => import("@/components/game/CommandCenter").then((mod: any) => mod.default || mod.CommandCenter),
  { ssr: false }
);
const TournamentForge = dynamic<any>(
  () => import("@/components/game/TournamentForge").then((mod: any) => mod.default || mod.TournamentForge),
  { ssr: false }
);
const FlexCamDrop = dynamic<any>(
  () => import("@/components/game/FlexCamDrop").then((mod: any) => mod.default || mod.FlexCamDrop),
  { ssr: false }
);
const BlackMarket = dynamic<any>(
  () => import("@/components/game/BlackMarket").then((mod: any) => mod.default || mod.BlackMarket),
  { ssr: false }
);
const DossierNetwork = dynamic<any>(
  () => import("@/components/game/DossierNetwork").then((mod: any) => mod.default || mod.DossierNetwork),
  { ssr: false }
);

// Smooth page transitions
const pageTransition = {
  initial: { opacity: 0, scale: 0.98 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.02 },
  transition: { duration: 0.4, ease: "easeInOut" as const },
};

export default function MasterLandingPage() {
  // ==========================================
  // ATOMIC SELECTORS (unchanged)
  // ==========================================
  const viewState = useGameStore((state) => state.viewState);
  const setViewState = useGameStore((state) => state.setViewState);
  const currentMatch = useGameStore((state) => state.currentMatch);
  const startBotMatch = useGameStore((state) => state.startBotMatch);

  const { isGuest, userData } = useAuth() as any;

  const [hasPassedGate, setHasPassedGate] = useState(false);
  const [showFlexCam, setShowFlexCam] = useState(false);

  // ==========================================
  // FLOW HANDLERS (same signatures, richer UX)
  // ==========================================
  const handleBypassComplete = useCallback(() => {
    setHasPassedGate(true);
    // Real-game feel: drop straight into matchmaking against Agent 1
    startBotMatch(1);
  }, [startBotMatch]);

  const handleRadarComplete = useCallback(() => {
    setViewState("MATCH_SPLASH");
  }, [setViewState]);

  const handleSplashComplete = useCallback(() => {
    setViewState("ARENA");
  }, [setViewState]);

  const handlePostMatchExit = useCallback(() => {
    setShowFlexCam(false);
    setViewState("LOBBY");
  }, [setViewState]);

  const handleRematch = useCallback(() => {
    setShowFlexCam(false);
    startBotMatch(1);
  }, [startBotMatch]);

  // Trigger FlexCam only on wins
  React.useEffect(() => {
    if (
      viewState === "POST_MATCH" &&
      currentMatch?.gameState?.status?.includes("WIN")
    ) {
      // small delay so the report is visible first
      const t = setTimeout(() => setShowFlexCam(true), 1800);
      return () => clearTimeout(t);
    } else {
      setShowFlexCam(false);
    }
  }, [viewState, currentMatch]);

  // Hide GlobalHUD on full-screen gates
  const showGlobalHUD =
    hasPassedGate &&
    !["MATCHMAKING", "MATCH_SPLASH"].includes(viewState) &&
    !showFlexCam;

  return (
    <main className="relative w-full h-[100dvh] bg-[#030306] overflow-hidden font-sans select-none text-white overscroll-none">
      {/* Persistent atmosphere */}
      <AtmosphereLoop />

      {/* Top ticker (always on) */}
      <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <SyndicateWire />
      </div>

      {/* Global HUD (wallet + identity) */}
      {showGlobalHUD && (
        <div className="fixed top-0 left-0 right-0 z-[55] pointer-events-auto">
          <GlobalHUD />
        </div>
      )}

      {/* Overlay layer (killfeed, warrants, bankrupt) */}
      <div className="fixed inset-0 z-40 pointer-events-none">
        <Killfeed />
        <GrudgeMatchPing />
        <BankruptModal />
      </div>

      {/* ==========================================
          THE REAL-GAME PIPELINE
          ========================================== */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <AnimatePresence mode="wait">
          {/* 1. AUTH GATE */}
          {!hasPassedGate && (
            <motion.div
              key="auth-modal"
              {...pageTransition}
              className="absolute inset-0 flex items-center justify-center"
            >
              <TrojanAuthModal onBypassComplete={handleBypassComplete} />
            </motion.div>
          )}

          {/* 2. MATCHMAKING */}
          {hasPassedGate && viewState === "MATCHMAKING" && (
            <motion.div key="radar-sweep" {...pageTransition} className="absolute inset-0">
              <RadarSweep onSweepComplete={handleRadarComplete} />
            </motion.div>
          )}

          {/* 3. MATCHUP SPLASH */}
          {hasPassedGate && viewState === "MATCH_SPLASH" && (
            <motion.div key="matchup-splash" {...pageTransition} className="absolute inset-0">
              <MatchupSplash
                userHandle={userData?.username || "GHOST_OPERATIVE"}
                userAvatar={userData?.avatar || "/avatars/tourist.jpg"}
                opponentHandle={currentMatch?.opponentName || "Agent 1"}
                opponentAvatar={
                  currentMatch?.opponentAvatar || "/avatars/agent (1).jpg"
                }
                onAnimationComplete={handleSplashComplete}
              />
            </motion.div>
          )}

          {/* 4. LIVE ARENA */}
          {hasPassedGate && viewState === "ARENA" && (
            <motion.div key="live-arena" {...pageTransition} className="absolute inset-0">
              <LiveArena />
            </motion.div>
          )}

          {/* 5. POST MATCH */}
          {hasPassedGate && viewState === "POST_MATCH" && (
            <motion.div key="post-match" {...pageTransition} className="absolute inset-0">
              <PostMatchReport
                status={
                  currentMatch?.gameState?.status?.includes("WIN") ? "WIN" : "LOSS"
                }
                opponentHandle={currentMatch?.opponentName || "Agent 1"}
                tokensExchanged={
                  currentMatch?.potTotal
                    ? Math.floor(currentMatch.potTotal / 2)
                    : 500
                }
                onRematch={handleRematch}
                onExit={handlePostMatchExit}
              />
            </motion.div>
          )}

          {/* 6. FLEX CAM (win share) */}
          {hasPassedGate && showFlexCam && (
            <motion.div
              key="flex-cam"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-[160]"
            >
              <FlexCamDrop />
            </motion.div>
          )}

          {/* 7. LOBBY / COMMAND CENTER */}
          {hasPassedGate && viewState === "LOBBY" && (
            <motion.div key="lobby" {...pageTransition} className="absolute inset-0">
              <CommandCenter />
            </motion.div>
          )}

          {/* 8. TOURNAMENT FORGE */}
          {hasPassedGate && viewState === "TOURNAMENT_FORGE" && (
            <motion.div
              key="tournament-forge"
              {...pageTransition}
              className="absolute inset-0"
            >
              <TournamentForge />
            </motion.div>
          )}

          {/* 9. STORE / BLACK MARKET */}
          {hasPassedGate && viewState === "STORE" && (
            <motion.div key="store" {...pageTransition} className="absolute inset-0">
              <BlackMarket />
            </motion.div>
          )}

          {/* 10. DOSSIER */}
          {hasPassedGate && viewState === "DOSSIER" && (
            <motion.div key="dossier" {...pageTransition} className="absolute inset-0">
              <DossierNetwork />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}