"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useGameStore } from "@/store/gameStore";
import { useAuth } from "@/lib/context/auth-context";

import { PlayingCard } from "@/components/ui/playing-card";
import { Background } from "@/components/ui/background";
import { HudHeader } from "@/components/ui/hud-header";
import { Swords, Shield } from "lucide-react";

import PlayerNode from "@/components/game/PlayerNode";
import TablePot from "@/components/game/TablePot";
import ActionConsole from "@/components/game/ActionConsole";
import AIEmoteEngine from "@/components/game/AIEmoteEngine";
import BossVocalizer from "@/components/game/BossVocalizer";

export function LiveArena() {
  const currentMatch = useGameStore((state) => state.currentMatch);
  const setViewState = useGameStore((state) => state.setViewState);
  const executeAction = useGameStore((state) => state.executeAction);

  const { userData } = useAuth() as any;
  const [isBotThinking, setIsBotThinking] = useState(false);

  if (!currentMatch) return null;

  const gameState = currentMatch.gameState || {};
  const {
    gameType = "TEEN_PATTI",
    status = "ACTIVE",
    playerState = { cards: [] },
    agentState = { cards: [] },
    potTotal = 0,
    message = "",
  } = gameState;

  const isAgentTurn = currentMatch.isBotTurn;

  useEffect(() => {
    if (isAgentTurn && status === "ACTIVE") {
      setIsBotThinking(true);
      const botTimer = setTimeout(() => {
        setIsBotThinking(false);
        executeAction("AGENT_AUTO_RESOLVE");
      }, 2500);
      return () => clearTimeout(botTimer);
    }
  }, [isAgentTurn, status, executeAction]);

  useEffect(() => {
    if (
      ["PLAYER_WIN", "AGENT_WIN", "DRAW", "SHOWDOWN", "PLAYER_BUST", "AGENT_BUST"].includes(
        status
      )
    ) {
      const endTimer = setTimeout(() => {
        setViewState("POST_MATCH");
      }, 3000);
      return () => clearTimeout(endTimer);
    }
  }, [status, setViewState]);

  const handleAction = (action: string, payload?: any) => {
    if (isAgentTurn) return;
    executeAction(action, payload);
  };

  const isVip = userData?.membership?.isVIP || Number(userData?.membership?.tier || 0) > 0;
  const playerSkinImage = isVip ? "/images/sectors/thumb (20).jpg" : undefined;

  return (
    <div className="relative w-full h-[100dvh] bg-[#050508] overflow-hidden flex flex-col overscroll-y-none touch-none selection:bg-cyan-500/20 animate-in fade-in duration-700">
      
      {/* Deep noir atmosphere */}
      <Background />
      
      {/* Subtle scan-line + grain overlay */}
      <div className="pointer-events-none absolute inset-0 z-[1] opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Top HUD */}
      <HudHeader
        title={`${String(gameType).replace(/_/g, " ")} PROTOCOL`}
        icon={Swords}
        telemetry={
          <div className="flex items-center gap-2">
            <Shield size={12} className="text-cyan-500/70" />
            <span className="text-[10px] tracking-[0.25em] text-cyan-400/80">SECURE_NODE</span>
          </div>
        }
      />

      {/* ─── AGENT TERRITORY ─── */}
      <div className="w-full pt-20 sm:pt-24 px-4 flex flex-col items-center relative z-10">
        <PlayerNode
          name={currentMatch.opponentName || "The House"}
          avatar={currentMatch.opponentAvatar || "/avatars/boss.jpg"}
          tokens={agentState?.currentStake || currentMatch.opponentTokens || 50000}
          isActive={isAgentTurn}
          hasPacked={Boolean(agentState?.hasPacked)}
          variant="boss"
        />

        {isBotThinking && <AIEmoteEngine />}
        <BossVocalizer isActive={isAgentTurn} text={message} />

        {/* Boss cards – tighter, more cinematic spacing */}
        <div className="mt-5 flex justify-center perspective-[1400px] z-10">
          {(agentState?.cards || gameState.agentHand || []).map((card: any, i: number) => (
            <div
              key={`agent-card-${i}-${card?.suit}-${card?.value}`}
              className={cn(
                "relative w-14 h-20 sm:w-16 sm:h-24 transition-all duration-500",
                i !== 0 && "-ml-5 sm:-ml-6"
              )}
              style={{
                transform: `rotate(${(i - 1) * 4}deg) translateY(${Math.abs(i - 1) * 2}px)`,
              }}
            >
              <PlayingCard
                suit={card?.suit?.toLowerCase() || "spades"}
                value={card?.value || "A"}
                isFlipped={
                  status === "SHOWDOWN" ||
                  ["PLAYER_WIN", "AGENT_WIN", "DRAW"].includes(status)
                }
                isNeon={true}
                variant="premium"
                onClick={() => {}}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ─── CENTER TABLE ─── */}
      <div className="flex-1 flex flex-col items-center justify-center relative z-0 mt-1">
        {/* Soft cyan table glow */}
        <div className="absolute w-[130%] h-[55%] bg-cyan-900/8 blur-[120px] rounded-[100%] rotate-x-60 pointer-events-none" />
        
        <TablePot total={potTotal} />

        <div className="mt-6 flex flex-col items-center justify-center gap-3 relative z-10">
          {/* Poker community */}
          {gameType === "POKER" && (
            <div className="flex gap-2.5">
              {gameState.communityCards?.map((card: any, i: number) => (
                <div key={`comm-${i}`} className="w-14 h-20 sm:w-16 sm:h-24">
                  <PlayingCard
                    suit={card.suit?.toLowerCase()}
                    value={card.value}
                    isFlipped={true}
                    size="sm"
                    isNeon={true}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Hi-Lo */}
          {gameType === "HI_LO" && gameState.currentCard && (
            <div className="w-24 h-36 drop-shadow-[0_0_30px_rgba(6,182,212,0.25)]">
              <PlayingCard
                suit={gameState.currentCard.suit?.toLowerCase()}
                value={gameState.currentCard.value}
                isFlipped={true}
                size="md"
                isNeon={true}
              />
            </div>
          )}

          {/* Andar Bahar */}
          {gameType === "ANDAR_BAHAR" && gameState.jokerCard && (
            <div className="flex flex-col items-center gap-2">
              <span className="text-[9px] text-cyan-400/90 font-mono tracking-[0.35em] uppercase bg-black/70 px-3.5 py-1 rounded-full border border-cyan-500/25">
                Target Joker
              </span>
              <div className="w-16 h-24">
                <PlayingCard
                  suit={gameState.jokerCard.suit?.toLowerCase()}
                  value={gameState.jokerCard.value}
                  isFlipped={true}
                  size="sm"
                  isNeon={true}
                />
              </div>
            </div>
          )}

          {/* War */}
          {gameType === "WAR" && (
            <div className="flex gap-6 items-center">
              {gameState.playerCard && (
                <div className="w-16 h-24">
                  <PlayingCard
                    suit={gameState.playerCard.suit?.toLowerCase()}
                    value={gameState.playerCard.value}
                    isFlipped={true}
                    size="sm"
                  />
                </div>
              )}
              {gameState.agentCard && (
                <div className="w-16 h-24">
                  <PlayingCard
                    suit={gameState.agentCard.suit?.toLowerCase()}
                    value={gameState.agentCard.value}
                    isFlipped={true}
                    size="sm"
                    isNeon={true}
                  />
                </div>
              )}
            </div>
          )}

          {/* Rummy discard */}
          {gameType === "RUMMY" && gameState.discardPile?.length > 0 && (
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-[9px] font-mono text-purple-400/80 uppercase tracking-[0.3em]">
                Discard
              </span>
              <div className="w-16 h-24">
                <PlayingCard
                  suit={gameState.discardPile[gameState.discardPile.length - 1].suit?.toLowerCase()}
                  value={gameState.discardPile[gameState.discardPile.length - 1].value}
                  isFlipped={true}
                  size="sm"
                />
              </div>
            </div>
          )}

          {/* Bluff center */}
          {gameType === "BLUFF" && (
            <div className="text-center font-mono text-[11px] text-orange-400/90 bg-orange-950/30 border border-orange-500/25 px-5 py-2.5 rounded-2xl backdrop-blur-sm">
              Center Stack:{" "}
              <span className="text-white font-bold">
                {gameState.centerPile?.length || 0}
              </span>{" "}
              | Claim:{" "}
              <span className="text-white font-bold">
                {gameState.currentClaimValue || "None"}
              </span>
            </div>
          )}

          {/* Satte Pe Satta */}
          {gameType === "SATTE_PE_SATTA" && gameState.tableCards && (
            <div className="flex gap-2.5">
              {Object.entries(gameState.tableCards).map(([suit, values]: [string, any]) => (
                <div
                  key={suit}
                  className="bg-black/50 border border-white/8 p-2.5 rounded-xl text-center min-w-[58px]"
                >
                  <div className="text-[8px] uppercase font-mono text-neutral-500 mb-1 tracking-wider">
                    {suit}
                  </div>
                  <div className="text-[11px] font-mono font-bold text-cyan-400">
                    {values.length > 0 ? values.join(", ") : "—"}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Trick-taking */}
          {["CALL_BREAK", "BRIDGE", "TEEN_DO_PAANCH"].includes(gameType) &&
            gameState.currentTrick && (
              <div className="flex gap-3">
                {gameState.currentTrick.map((card: any, idx: number) => (
                  <div key={idx} className="w-16 h-24">
                    <PlayingCard
                      suit={card.suit?.toLowerCase()}
                      value={card.value}
                      isFlipped={true}
                      size="sm"
                    />
                  </div>
                ))}
              </div>
            )}
        </div>
      </div>

      {/* ─── PLAYER HAND ─── */}
      <div className="w-full pb-safe flex flex-col items-center justify-end z-20">
        <div className="flex justify-center mb-7 relative px-3 perspective-[1400px]">
          {(playerState?.cards || gameState.playerHand || []).map((card: any, index: number) => {
            const total = (playerState?.cards || gameState.playerHand || []).length;
            const angle = (index - (total - 1) / 2) * 9;
            return (
              <div
                key={`player-card-${index}-${card?.suit}-${card?.value}`}
                className={cn(
                  "relative w-[76px] h-[108px] sm:w-24 sm:h-36 transition-all duration-500 ease-out hover:-translate-y-8 hover:scale-[1.06] cursor-pointer drop-shadow-2xl",
                  index !== 0 ? "-ml-5 sm:-ml-7" : ""
                )}
                style={{
                  transform: `rotate(${angle}deg) translateY(${Math.abs(angle) * 0.9}px)`,
                  zIndex: index,
                }}
              >
                <PlayingCard
                  suit={card?.suit?.toLowerCase() || "spades"}
                  value={card?.value || "A"}
                  isFlipped={
                    playerState.isBlind !== undefined ? !playerState.isBlind : true
                  }
                  size="md"
                  isNeon={isVip}
                  variant={isVip ? "premium" : "standard"}
                  skinImage={playerSkinImage}
                  onClick={() => {
                    if (playerState.isBlind && status === "ACTIVE" && !isAgentTurn) {
                      handleAction("SEE_CARDS");
                    }
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Action Console – elevated glass bar */}
        <div className="w-full max-w-md mx-auto mb-5 bg-black/55 backdrop-blur-xl border-t border-white/10 pt-4 rounded-t-[1.75rem] shadow-[0_-12px_40px_rgba(0,0,0,0.65)]">
          <ActionConsole
            gameType={gameType}
            gameState={gameState}
            onAction={handleAction}
            disabled={isAgentTurn || status !== "ACTIVE"}
          />
        </div>
      </div>
    </div>
  );
}