"use client";

import React, { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useGameStore } from "@/store/gameStore";
import { LiveArena } from "@/components/game/LiveArena";
import { CinematicShowdownArena } from "@/components/game/CinematicShowdownArena";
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
  const roomIdParam = searchParams.get("roomId");
  const joinCodeParam = searchParams.get("joinCode");
  const roomCodeParam = searchParams.get("roomCode");
  const isHostParam = searchParams.get("isHost");
  const joinPvPRoom = useGameStore((state) => state.joinPvPRoom);
  const reconnectRoom = useGameStore((state) => state.reconnectRoom);

  useEffect(() => {
    const targetRoom = roomIdParam || joinCodeParam || roomCodeParam;

    if (targetRoom) {
      if (!currentMatch || currentMatch.id !== targetRoom) {
        if (joinCodeParam && !roomIdParam && !roomCodeParam) {
          joinPvPRoom(joinCodeParam).then((ok) => {
            if (!ok) reconnectRoom(joinCodeParam, isHostParam === "true");
          });
        } else {
          reconnectRoom(targetRoom, isHostParam === "true");
        }
      }
      return;
    }

    // Check localStorage fallback for page refresh resilience
    if (!currentMatch && typeof window !== "undefined") {
      const saved = localStorage.getItem("baazi_active_room");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.roomId) {
            reconnectRoom(parsed.roomId, parsed.isHost);
            return;
          }
        } catch {}
      }
    }

    if (!currentMatch) {
      startBotMatch(1, protocolParam);
    }
  }, [currentMatch, startBotMatch, protocolParam, roomIdParam, joinCodeParam, roomCodeParam, isHostParam, joinPvPRoom, reconnectRoom]);

  const handleRematch = () => {
    if (currentMatch?.isPvP && (roomIdParam || currentMatch?.id)) {
      reconnectRoom(roomIdParam || currentMatch.id, isHostParam === "true");
      setViewState("ARENA");
      return;
    }
    setViewState("MATCHMAKING");
    startBotMatch(1, protocolParam);
  };

  const handleExit = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("baazi_active_room");
    }
    setViewState("LOBBY");
    window.location.href = "/dashboard";
  };

  // PvP matches bypass single-player splash and enter Live Arena immediately
  if (currentMatch?.isPvP && (viewState === "MATCHMAKING" || viewState === "MATCH_SPLASH" || viewState === "LOBBY")) {
    return (
      <div className="w-full flex-1 flex flex-col min-h-0">
        <LiveArena />
      </div>
    );
  }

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
    <div className="w-full flex-1 flex flex-col items-center justify-center min-h-0 pt-6 pb-6 px-2 sm:px-4">
      <CinematicShowdownArena
        bossName={currentMatch?.opponentName || "Min-Jun (Gangnam Trainee)"}
        bossAvatar={currentMatch?.opponentAvatar || "/agents/agent (1).jpg"}
        bossMaxHp={4500}
        onVictory={() => setViewState("POST_MATCH")}
        onDefeat={() => setViewState("POST_MATCH")}
      />
    </div>
  );
}
