"use client";

import React, { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useGameStore } from "@/store/gameStore";
import { LiveArena } from "@/components/game/LiveArena";
import PostMatchReport from "@/components/game/PostMatchReport";
import MatchupSplash from "@/components/game/MatchupSplash";
import RadarSweep from "@/components/game/RadarSweep";

export default function ArenaPage() {
  const searchParams = useSearchParams();
  const protocolParam = searchParams.get("protocol") || "TEEN_PATTI";

  const viewState = useGameStore((state) => state.viewState);
  const setViewState = useGameStore((state) => state.setViewState);
  const startBotMatch = useGameStore((state) => state.startBotMatch);
  const currentMatch = useGameStore((state) => state.currentMatch);

  useEffect(() => {
    if (!currentMatch) {
      startBotMatch(1, protocolParam);
    }
  }, [currentMatch, startBotMatch, protocolParam]);

  const handleRematch = () => {
    setViewState("MATCHMAKING");
    startBotMatch(1, protocolParam);
  };

  const handleExit = () => {
    setViewState("LOBBY");
    window.location.href = "/dashboard";
  };

  if (viewState === "MATCHMAKING") {
    return <RadarSweep onSweepComplete={() => setViewState("MATCH_SPLASH")} />;
  }

  if (viewState === "MATCH_SPLASH") {
    return (
      <MatchupSplash
        userHandle="Operative"
        userAvatar="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"
        opponentHandle={currentMatch?.opponentName || "Syndicate Agent"}
        opponentAvatar={currentMatch?.opponentAvatar || "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&auto=format&fit=crop&q=80"}
        onAnimationComplete={() => setViewState("ARENA")}
      />
    );
  }

  if (viewState === "POST_MATCH") {
    const gameStateStatus = currentMatch?.gameState?.status;
    const status = 
      gameStateStatus === "PLAYER_WIN" || gameStateStatus === "AGENT_BUST" 
        ? "WIN" 
        : gameStateStatus === "DRAW" 
          ? "DRAW" 
          : "LOSS";
    return (
      <PostMatchReport
        status={status}
        opponentHandle={currentMatch?.opponentName || "Agent"}
        tokensExchanged={currentMatch?.gameState?.potTotal || 500}
        onRematch={handleRematch}
        onExit={handleExit}
      />
    );
  }

  return (
    <div className="w-full flex-1 flex flex-col min-h-0">
      <LiveArena />
    </div>
  );
}
