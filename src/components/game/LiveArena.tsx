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
import AIEmoteEngine from "@/components/game/AIEmoteEngine";
import BossVocalizer from "@/components/game/BossVocalizer";
import { HackerText } from "@/components/ui/hacker-text";

export function LiveArena() {
  // Syncing with the global game store
  const store = useGameStore((state: any) => state) as any;
  const { currentMatch, executeAction, setViewState } = store;
  const { isVIP } = useAuth() as any;

  const { play } = useSfx();

  // ⚡ WATCH FOR MATCH END AND TRIGGER WIN/LOSS FEEDBACK
  useEffect(() => {
    if (
      status === "PLAYER_WIN" || 
      status === "AGENT_WIN" || 
      status === "DRAW" || 
      status === "PLAYER_BUST" || 
      status === "AGENT_BUST"
    ) {
      const isWin = status === "PLAYER_WIN" || status === "AGENT_BUST";
      const isLoss = status === "AGENT_WIN" || status === "PLAYER_BUST";

      if (isWin) {
        play("win");
        triggerHaptic("win");
        toast.success("VICTORY!", {
          description: `You defeated ${currentMatch?.opponentName || 'opponent'} and claimed the pot!`,
        });
      } else if (isLoss) {
        play("loss");
        triggerHaptic("heavy");
        toast.error("DEFEAT!", {
          description: `${currentMatch?.opponentName || 'Opponent'} took the wager pot.`,
        });
      } else {
        play("click");
        triggerHaptic("tap");
        toast.info("PUSH / DRAW", {
          description: "Stakes returned to players.",
        });
      }

      // Give player 3.5 seconds to read final showdown before post match report
      const timer = setTimeout(() => {
        setViewState("POST_MATCH");
      }, 3500); 
      return () => clearTimeout(timer);
    }
  }, [status, setViewState, play, currentMatch]);

  if (!currentMatch) return null;

  const gameState = currentMatch.gameState || {};
  const {
    gameType = "TEEN_PATTI",
    playerState = { cards: [] },
    agentState = { cards: [] },
    communityCards = [],
    potTotal = 0,
    currentTurn = "PLAYER",
    message = "Awaiting deployment..."
  } = gameState;

  const isAgentTurn = currentTurn === "AGENT" && status === "ACTIVE";

  // Unified action dispatcher sent to the ActionConsole
  const handleAction = (action: string, payload?: any) => {
    executeAction(action, payload);
  };

  const playerCards = playerState?.cards || playerState?.hand || gameState?.playerCards || [];
  const agentCards = agentState?.cards || agentState?.hand || gameState?.agentCards || [];

  const [activeEmote, setActiveEmote] = useState<string | null>(null);

  const handleThrowEmote = (emoji: string) => {
    triggerHaptic("tap");
    setActiveEmote(emoji);
    toast.success("EMOTE SENT", { description: `You threw ${emoji} on the table!` });
    setTimeout(() => setActiveEmote(null), 2200);
  };

  return (
    <div className="relative w-full h-[100dvh] max-h-[100dvh] flex flex-col justify-between overflow-hidden font-sans select-none pt-[max(3rem,env(safe-area-inset-top))] pb-[max(0.5rem,env(safe-area-inset-bottom))] px-2 sm:px-4">
      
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

      {/* 🌐 HOLOGRAPHIC FELT: Grid & Depth */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        {/* Heavy Terminal Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
        
        {/* Center Glow Focus */}
        <div className="absolute w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] bg-cyan-900/10 rounded-full blur-[100px] pointer-events-none" />
        
        {/* Table Edges (Vignette) */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#030306_100%)]" />
      </div>

      {/* 🎰 THE CASINO ARENA FELT TABLE */}
      <div className="relative z-10 w-full max-w-4xl mx-auto flex-1 flex flex-col justify-between items-center my-1 bg-[#050f14]/85 backdrop-blur-md border-2 border-cyan-500/30 rounded-[28px] sm:rounded-[48px] p-2.5 sm:p-5 shadow-[inset_0_0_60px_rgba(6,182,212,0.15),0_0_40px_rgba(0,0,0,0.8)] overflow-hidden">
        
        {/* 📡 TOP SECTOR: The Agent */}
        <div className="w-full flex flex-col items-center shrink-0">
          <AIEmoteEngine />
          <BossVocalizer isActive={isAgentTurn} text={isAgentTurn ? "Processing logic..." : undefined} />
          
          <PlayerNode
            name={currentMatch.opponentName || "Agent"}
            avatar={currentMatch.opponentAvatar}
            tokens={agentState.currentStake || 0}
            isActive={isAgentTurn}
            isBlind={agentState.isBlind}
            hasPacked={agentState.hasFolded || agentState.hasPacked}
            variant="boss"
          />

          {/* Agent Cards (Hidden unless SHOWDOWN or Match Over - NO SCROLLBARS) */}
          <div className="flex justify-center -space-x-8 sm:-space-x-12 md:-space-x-14 mt-2 max-w-full overflow-visible py-1">
            {agentCards.map((card: any, idx: number) => {
              const count = agentCards.length;
              const rotate = (idx - (count - 1) / 2) * (count > 5 ? 1.5 : 5);
              const translateY = Math.abs(idx - (count - 1) / 2) * (count > 5 ? 1 : 3);
              
              return (
                <div key={`agent-card-${idx}`} style={{ transform: `rotate(${rotate}deg) translateY(${translateY}px)`, zIndex: idx }}>
                  <PhysicsCard
                    suit={card.suit}
                    value={card.value}
                    isRevealed={status !== "ACTIVE"}
                    isFolded={agentState.hasFolded || agentState.hasPacked}
                    position="opponent"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* 🎯 MIDDLE SECTOR: The Pot & Community */}
        <div className="flex-1 flex flex-col items-center justify-center my-1 shrink-0">
          <TablePot total={potTotal} pulse={status !== "ACTIVE"} />
          
          {/* Status Broadcast Terminal */}
          <div className="mt-2 sm:mt-4 text-center px-4 py-1.5 bg-black/90 border border-white/10 backdrop-blur-md shadow-[0_0_20px_rgba(0,0,0,0.8)] [clip-path:polygon(10px_0,100%_0,calc(100%-10px)_100%,0_100%)]">
            <p className={cn(
              "text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] transition-colors duration-500",
              status.includes("WIN") ? "text-green-400 drop-shadow-[0_0_8px_rgba(74,222,128,0.8)]" : 
              status.includes("BUST") || status.includes("LOSS") ? "text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" : 
              "text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]"
            )}>
              <HackerText text={message} speed={25} />
            </p>
          </div>

          {/* Community Cards (Poker / Texas Hold'em / Baccarat - NO SCROLLBARS) */}
          {communityCards && communityCards.length > 0 && (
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
               <span className="text-[9px] font-mono text-cyan-500 uppercase mt-2 bg-black/60 px-2 py-0.5 border border-white/10">Center Pile: {gameState.centerPile.length}</span>
             </div>
          )}

          {/* Game-Specific Piles (Rummy Discard/Deck) */}
          {gameType === "RUMMY" && gameState.discardPile && gameState.discardPile.length > 0 && (
             <div className="mt-2 flex items-center gap-4 sm:gap-8">
               <div className="flex flex-col items-center">
                  <span className="text-[8px] font-black text-neutral-500 uppercase tracking-widest mb-1">Discard Pile</span>
                  <PhysicsCard 
                    suit={gameState.discardPile[gameState.discardPile.length - 1].suit} 
                    value={gameState.discardPile[gameState.discardPile.length - 1].value} 
                    isRevealed={true} 
                    position="center" 
                  />
               </div>
               <div className="flex flex-col items-center">
                  <span className="text-[8px] font-black text-neutral-500 uppercase tracking-widest mb-1">Main Deck</span>
                  <PhysicsCard suit="spades" value="A" isRevealed={false} position="center" />
               </div>
             </div>
          )}
        </div>

        {/* 🔫 BOTTOM SECTOR: The Player & Cards */}
        <div className="w-full flex flex-col items-center shrink-0">
          
          {/* Player Status / Blind indicator */}
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[9px] sm:text-[10px] font-black uppercase text-cyan-500 tracking-widest">
              Stake: {playerState.currentStake || 0} PTS
            </span>
            {playerState.isBlind && status === "ACTIVE" && (
              <span className="bg-yellow-500 text-black text-[8px] font-black uppercase px-2 py-0.5 border border-yellow-200 shadow-[0_0_10px_rgba(234,179,8,0.8)] [clip-path:polygon(0_0,calc(100%-4px)_0,100%_4px,100%_100%,4px_100%,0_calc(100%-4px))]">
                PLAYING BLIND
              </span>
            )}
          </div>

          {/* Player Cards (NO SCROLLBARS) */}
          <div className="flex justify-center -space-x-8 sm:-space-x-12 md:-space-x-14 mb-2 max-w-full overflow-visible py-1">
            {playerCards.map((card: any, idx: number) => {
              const count = playerCards.length;
              const rotate = (idx - (count - 1) / 2) * (count > 5 ? 1.5 : 4);
              const translateY = Math.abs(idx - (count - 1) / 2) * (count > 5 ? 1 : 3);
              
              return (
                <div key={`player-card-${idx}`} style={{ transform: `rotate(${rotate}deg) translateY(${translateY}px)`, zIndex: idx }}>
                  <PhysicsCard
                    suit={card.suit}
                    value={card.value}
                    isRevealed={playerState.isBlind !== undefined ? !playerState.isBlind : true}
                    isFolded={playerState.hasFolded || playerState.hasPacked}
                    position="player"
                    isNeon={isVIP}
                    onReveal={() => {
                      if (playerState.isBlind && status === "ACTIVE" && !isAgentTurn) {
                        handleAction("SEE_CARDS");
                      }
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* 🎮 BOTTOM HARDWARE TERMINAL CONSOLE & LIVE EMOTE BAR */}
      <div className="relative z-20 w-full max-w-2xl mx-auto shrink-0">
        <div className="bg-[#030306]/95 backdrop-blur-2xl border-t-2 border-x-2 border-cyan-500/30 p-1 sm:p-2 shadow-[0_-20px_60px_rgba(0,0,0,0.9)] [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]">
          
          {/* LIVE EMOTE BAR */}
          <div className="flex justify-center gap-2 mb-1 py-1 border-b border-white/10 bg-black/60">
            {["🔥", "💰", "👑", "🍾", "🚀", "💥"].map((emoji) => (
              <button
                key={emoji}
                onClick={() => handleThrowEmote(emoji)}
                className="hover:scale-125 transition-transform text-base sm:text-lg px-2 py-0.5 rounded hover:bg-white/10"
              >
                {emoji}
              </button>
            ))}
          </div>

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