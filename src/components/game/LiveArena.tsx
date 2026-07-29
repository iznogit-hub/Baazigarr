"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useGameStore } from "@/store/gameStore";
import { useAuth } from "@/lib/context/auth-context";

import { PlayingCard } from "@/components/ui/playing-card";
import { Background } from "@/components/ui/background";
import { HudHeader } from "@/components/ui/hud-header";
import { Swords, Shield, Coins } from "lucide-react";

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

  const isPlayerTurn = status === "ACTIVE" && !isAgentTurn;

  return (
    <div className="relative w-full h-[100dvh] bg-[#08060a] overflow-hidden flex flex-col overscroll-y-none touch-none selection:bg-[#ffb185]/20 animate-in fade-in duration-700">

      {/* Deep noir atmosphere */}
      <Background />

      {/* Subtle scan-line + grain overlay */}
      <div className="pointer-events-none absolute inset-0 z-[1] opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* ─── TABLE FELT — the oval that makes this read as a card table ─── */}
      <div
        className="pointer-events-none absolute left-1/2 top-[16%] -translate-x-1/2 w-[94%] max-w-2xl h-[68%] rounded-[50%] z-0 transition-all duration-700"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(26,14,10,0.92) 0%, rgba(12,8,10,0.96) 55%, rgba(8,6,10,0) 100%)",
          boxShadow: `inset 0 0 140px rgba(0,0,0,0.65), 0 0 90px ${
            isAgentTurn ? "rgba(239,68,68,0.10)" : "rgba(255,140,90,0.10)"
          }`,
          border: `1px solid ${isAgentTurn ? "rgba(239,68,68,0.14)" : "rgba(255,177,133,0.14)"}`,
        }}
      />
      {/* Overhead spotlight, casino-style */}
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[70%] h-[38%] z-0 bg-[radial-gradient(ellipse_at_top,rgba(255,177,133,0.08)_0%,transparent_70%)]" />

      {/* Top HUD */}
      <HudHeader
        title={`${String(gameType).replace(/_/g, " ")} PROTOCOL`}
        icon={Swords}
        telemetry={
          <div className="flex items-center gap-2">
            <Shield size={12} className="text-[#ffb185]/70" />
            <span className="text-[10px] tracking-[0.25em] text-[#ffb185]/80">SECURE_NODE</span>
          </div>
        }
      />

      {/* Turn banner */}
      <div className="absolute top-[13%] left-1/2 -translate-x-1/2 z-20 pointer-events-none">
        <div
          className={cn(
            "px-3.5 py-1 rounded-full border text-[9px] font-mono font-black uppercase tracking-[0.25em] backdrop-blur-sm transition-colors duration-500",
            isAgentTurn
              ? "bg-red-950/50 border-red-500/40 text-red-300"
              : "bg-[#ff8c5a]/15 border-[#ffb185]/40 text-[#ffb185]"
          )}
        >
          {isAgentTurn ? "House is deciding…" : isPlayerTurn ? "Your move" : "Round resolving"}
        </div>
      </div>

      {/* ─── AGENT TERRITORY ─── */}
      <div className="w-full pt-20 sm:pt-24 px-4 flex flex-col items-center relative z-10">
        <div
          className={cn(
            "rounded-full transition-all duration-500",
            isAgentTurn && "ring-2 ring-red-500/70 ring-offset-4 ring-offset-[#08060a] shadow-[0_0_24px_rgba(239,68,68,0.35)] animate-pulse"
          )}
        >
          <PlayerNode
            name={currentMatch.opponentName || "The House"}
            avatar={currentMatch.opponentAvatar || "/avatars/boss.jpg"}
            tokens={agentState?.currentStake || currentMatch.opponentTokens || 50000}
            isActive={isAgentTurn}
            hasPacked={Boolean(agentState?.hasPacked)}
            variant="boss"
          />
        </div>

        {isBotThinking && <AIEmoteEngine />}
        <BossVocalizer isActive={isAgentTurn} text={message} />

        {/* Boss cards – tighter, more cinematic spacing */}
        <div className="mt-5 flex justify-center perspective-[1400px] z-10">
          {(agentState?.cards || gameState.agentHand || []).map((card: any, i: number) => (
            <div
              key={`agent-card-${i}-${card?.suit}-${card?.value}`}
              className={cn(
                "relative w-14 h-20 sm:w-16 sm:h-24 transition-all duration-500 drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]",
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
      <div className="flex-1 flex flex-col items-center justify-center relative z-10 mt-1">
        {/* Soft peach table glow beneath the pot */}
        <div className="absolute w-[130%] h-[55%] bg-[#ff8c5a]/8 blur-[120px] rounded-[100%] rotate-x-60 pointer-events-none" />

        {/* Pot, dressed as a chip stack on the felt */}
        <div className="relative flex flex-col items-center gap-1.5">
          <div className="flex items-end gap-[3px] h-3 opacity-90">
            {[0, 1, 2].map((n) => (
              <span
                key={n}
                className="block w-2.5 h-2.5 rounded-full border border-[#ffb185]/50 bg-gradient-to-b from-[#ff8c5a] to-[#c8532f]"
                style={{ transform: `translateY(-${n * 2}px)` }}
              />
            ))}
          </div>
          <TablePot total={potTotal} />
        </div>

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
            <div className="w-24 h-36 drop-shadow-[0_0_30px_rgba(255,177,133,0.3)]">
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
              <span className="text-[9px] text-[#ffb185]/90 font-mono tracking-[0.35em] uppercase bg-black/70 px-3.5 py-1 rounded-full border border-[#ffb185]/25">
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
                  <div className="text-[11px] font-mono font-bold text-[#ffb185]">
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
        {/* Turn ring wraps the hand when it's the player's move */}
        <div
          className={cn(
            "flex justify-center mb-7 relative px-3 perspective-[1400px] rounded-[2.5rem] transition-all duration-500",
            isPlayerTurn && "shadow-[0_0_0_1px_rgba(255,177,133,0.18),0_-8px_40px_rgba(255,140,90,0.12)]"
          )}
        >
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

        {/* Action Console – casino rail with a brass-peach top edge */}
        <div className="w-full max-w-md mx-auto mb-5 relative">
          <div className="absolute -top-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#ffb185]/50 to-transparent" />
          <div className="bg-black/55 backdrop-blur-xl border-t border-white/10 pt-4 rounded-t-[1.75rem] shadow-[0_-12px_40px_rgba(0,0,0,0.65)]">
            <ActionConsole
              gameType={gameType}
              gameState={gameState}
              onAction={handleAction}
              disabled={isAgentTurn || status !== "ACTIVE"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}