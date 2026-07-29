"use client";

import React, { useEffect, useState } from "react";
import { HackerText } from "@/components/ui/hacker-text";
import { Progress } from "@/components/ui/progress";
import { useGameStore } from "@/store/gameStore";
import { cn } from "@/lib/utils";
import {
  Swords,
  ArrowUpRight,
  Spade,
  SplitSquareHorizontal,
  Crown,
  Layers,
  Coins,
  ShieldAlert,
  Shuffle,
  EyeOff,
  ListOrdered,
  Grid,
  ShieldCheck,
  Play,
  Trophy,
} from "lucide-react";

interface MatchupSplashProps {
  userHandle: string;
  userAvatar: string;
  opponentHandle: string;
  opponentAvatar: string;
  onAnimationComplete: () => void;
}

const ALL_PROTOCOLS = [
  { id: "TEEN_PATTI", name: "Teen Patti", icon: Swords, color: "text-cyan-400" },
  { id: "POKER", name: "Texas Hold'em", icon: Spade, color: "text-yellow-400" },
  { id: "BLACKJACK", name: "Blackjack", icon: Crown, color: "text-indigo-400" },
  { id: "HI_LO", name: "Hi-Lo Arcade", icon: ArrowUpRight, color: "text-pink-400" },
  { id: "ANDAR_BAHAR", name: "Andar Bahar", icon: SplitSquareHorizontal, color: "text-emerald-400" },
  { id: "RUMMY", name: "Rummy", icon: Layers, color: "text-purple-400" },
  { id: "BACCARAT", name: "Baccarat", icon: Coins, color: "text-amber-400" },
  { id: "WAR", name: "Casino War", icon: ShieldAlert, color: "text-red-400" },
  { id: "CALL_BREAK", name: "Call Break", icon: Shuffle, color: "text-blue-400" },
  { id: "BLUFF", name: "Bluff", icon: EyeOff, color: "text-orange-400" },
  { id: "SATTE_PE_SATTA", name: "Satte Pe Satta", icon: ListOrdered, color: "text-teal-400" },
  { id: "TEEN_DO_PAANCH", name: "Teen Do Paanch", icon: Grid, color: "text-violet-400" },
];

export default function MatchupSplash({
  userHandle,
  userAvatar,
  opponentHandle,
  opponentAvatar,
  onAnimationComplete,
}: MatchupSplashProps) {
  const [loadProgress, setLoadProgress] = useState(0);
  const currentMatch = useGameStore((state) => state.currentMatch);
  const startBotMatch = useGameStore((state) => state.startBotMatch);

  const [selectedProtocol, setSelectedProtocol] = useState(
    currentMatch?.gameState?.gameType || "TEEN_PATTI"
  );

  const [agentThumb] = useState(() => Math.floor(Math.random() * 58) + 1);
  const [sectorThumb] = useState(() => Math.floor(Math.random() * 23) + 1);

  useEffect(() => {
    const duration = 7000;
    const interval = 50;
    let current = 0;

    const timer = setInterval(() => {
      current += (interval / duration) * 100;
      setLoadProgress(Math.min(current, 100));
    }, interval);

    const completeTimer = setTimeout(() => {
      clearInterval(timer);
      onAnimationComplete();
    }, duration);

    return () => {
      clearInterval(timer);
      clearTimeout(completeTimer);
    };
  }, [onAnimationComplete]);

  const handleProtocolChange = (protocolId: string) => {
    setSelectedProtocol(protocolId);
    startBotMatch(agentThumb, protocolId);
  };

  return (
    <div className="fixed inset-0 z-[150] bg-[#030306] flex flex-col font-sans overflow-hidden select-none animate-in fade-in duration-400">
      {/* Split background */}
      <div className="absolute inset-0 flex flex-col pointer-events-none opacity-[0.18]">
        <div className="flex-1 relative overflow-hidden">
          <img
            src={`/images/sectors/thumb (${sectorThumb}).jpg`}
            alt=""
            className="w-full h-full object-cover filter contrast-125"
          />
        </div>
        <div className="flex-1 relative overflow-hidden">
          <img
            src="/images/dashboard-bg.jpg"
            alt=""
            className="w-full h-full object-cover filter contrast-125"
          />
        </div>
      </div>

      {/* TOP – Target Agent */}
      <div className="relative flex-1 bg-red-950/25 flex flex-col items-center justify-end pb-7 border-b border-red-600/40">
        <div className="flex flex-col items-center gap-2 text-center z-10">
          <div className="w-16 h-16 sm:w-[76px] sm:h-[76px] rounded-full overflow-hidden border-2 border-red-500 shadow-[0_0_28px_rgba(239,68,68,0.45)]">
            <img
              src={`/agents/agent (${agentThumb}).jpg`}
              alt="Target Agent"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="text-red-400 font-mono text-[9px] font-black tracking-[0.3em] uppercase mb-0.5">
              Target Operative
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tighter">
              Agent #{agentThumb}
            </h2>
          </div>
        </div>
      </div>

      {/* CENTER modal */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-[92%] max-w-md bg-neutral-950/95 backdrop-blur-2xl border border-white/12 rounded-3xl p-5 sm:p-6 shadow-[0_0_60px_rgba(0,0,0,0.85)] flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-white/8 pb-2.5">
          <div className="text-[11px] font-black uppercase tracking-widest text-cyan-400 flex items-center gap-1.5">
            <ShieldCheck size={14} /> Mission Briefing
          </div>
          <span className="text-[10px] font-mono text-neutral-400">
            LAUNCHING IN {Math.ceil(7 - loadProgress / 14.2)}S
          </span>
        </div>

        <div className="bg-cyan-950/30 border border-cyan-500/25 rounded-xl p-3 text-xs text-neutral-300 flex items-start gap-2.5">
          <Trophy size={17} className="text-yellow-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed text-[11px]">
            Defeat Agent #{agentThumb} in your chosen game below to win up to{" "}
            <span className="text-cyan-400 font-bold">1,000 PopCoins</span>! Choose your
            protocol to begin.
          </p>
        </div>

        <div>
          <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-[0.25em] mb-1.5">
            Select Game Protocol
          </div>
          <div className="grid grid-cols-2 gap-1.5 max-h-36 overflow-y-auto pr-1 hide-scrollbar">
            {ALL_PROTOCOLS.map((p) => {
              const Icon = p.icon;
              const isSelected = selectedProtocol === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => handleProtocolChange(p.id)}
                  className={cn(
                    "flex items-center gap-2 p-2 rounded-xl border text-left transition-all",
                    isSelected
                      ? "bg-cyan-500/20 border-cyan-400 text-white shadow-[0_0_14px_rgba(6,182,212,0.25)]"
                      : "bg-black/40 border-white/6 text-neutral-400 hover:bg-white/5"
                  )}
                >
                  <Icon size={13} className={p.color} />
                  <span className="text-[10px] font-black uppercase tracking-wider">
                    {p.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={onAnimationComplete}
          className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-black uppercase tracking-widest py-3 rounded-xl shadow-[0_0_22px_rgba(6,182,212,0.35)] transition-all flex items-center justify-center gap-2 text-xs"
        >
          <Play size={14} /> Engage Arena Now
        </button>
      </div>

      {/* BOTTOM – User */}
      <div className="relative flex-1 bg-cyan-950/25 flex flex-col items-center justify-start pt-7">
        <div className="flex flex-col items-center gap-2 text-center z-10">
          <div className="w-16 h-16 sm:w-[76px] sm:h-[76px] rounded-full overflow-hidden border-2 border-cyan-400 shadow-[0_0_28px_rgba(6,182,212,0.45)]">
            <img
              src={userAvatar || "/avatars/cyber_1.jpg"}
              alt="User Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tighter">
              @{userHandle}
            </h2>
            <div className="text-cyan-400 font-mono text-[9px] font-black tracking-[0.3em] uppercase mt-0.5">
              Syndicate Operative
            </div>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="absolute bottom-5 left-0 right-0 px-8 z-20 flex flex-col items-center w-full max-w-sm mx-auto pointer-events-none">
        <Progress value={loadProgress} className="h-1 bg-neutral-900 w-full" />
      </div>
    </div>
  );
}