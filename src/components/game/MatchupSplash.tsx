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
  Zap,
} from "lucide-react";

interface MatchupSplashProps {
  userHandle: string;
  userAvatar: string;
  opponentHandle: string;
  opponentAvatar: string;
  onAnimationComplete: () => void;
}

const ALL_PROTOCOLS = [
  { id: "TEEN_PATTI", name: "Teen Patti", icon: Swords, color: "text-[#ffb185]" },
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

  const secondsLeft = Math.ceil(7 - loadProgress / 14.2);

  return (
    <div className="fixed inset-0 z-[150] bg-[#08060a] flex flex-col font-sans overflow-hidden select-none animate-in fade-in duration-400">
      {/* Split background */}
      <div className="absolute inset-0 flex flex-col pointer-events-none opacity-[0.16]">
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

      {/* Overhead spotlight on the target, mirrored underlight on the player — same device as LiveArena */}
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[65%] h-[34%] z-0 bg-[radial-gradient(ellipse_at_top,rgba(239,68,68,0.10)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 w-[65%] h-[34%] z-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,177,133,0.10)_0%,transparent_70%)]" />

      {/* TOP – Target Agent */}
      <div className="relative flex-1 bg-gradient-to-b from-red-950/35 via-[#08060a]/60 to-[#08060a] flex flex-col items-center justify-end pb-9 border-b border-red-600/30">
        <div className="flex flex-col items-center gap-2 text-center z-10">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-red-500 shadow-[0_0_28px_rgba(239,68,68,0.4)] ring-4 ring-red-950/40">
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

      {/* VS divider badge, sits behind the center modal */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
        <div className="relative w-16 h-16 rounded-full bg-[#08060a] flex items-center justify-center opacity-95">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: "conic-gradient(from 0deg, rgba(239,68,68,0.55) 0deg 180deg, rgba(255,177,133,0.55) 180deg 360deg)",
              padding: "1.5px",
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
            }}
          />
          <div className="w-[calc(100%-6px)] h-[calc(100%-6px)] rounded-full bg-[#0a0709] shadow-[0_0_30px_rgba(255,177,133,0.2)] flex items-center justify-center">
            <Zap size={20} className="text-[#ffb185]" />
          </div>
        </div>
      </div>

      {/* CENTER modal */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-[92%] max-w-md bg-neutral-950/95 backdrop-blur-2xl border border-[#ffb185]/15 rounded-3xl p-5 sm:p-6 shadow-[0_0_60px_rgba(0,0,0,0.85)] flex flex-col gap-4">
        {/* Brass-peach rail trim, same device as the LiveArena action console */}
        <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#ffb185]/60 to-transparent" />

        <div className="flex items-center justify-between border-b border-white/8 pb-2.5">
          <div className="text-[11px] font-black uppercase tracking-widest text-[#ffb185] flex items-center gap-1.5">
            <ShieldCheck size={14} /> Mission Briefing
          </div>
          <span className="text-[10px] font-mono text-neutral-400 tabular-nums">
            LAUNCHING IN {Math.max(secondsLeft, 0)}S
          </span>
        </div>

        <div className="bg-[#ff7a59]/10 border border-[#ff7a59]/25 rounded-xl p-3 text-xs text-neutral-300 flex items-start gap-2.5">
          <Trophy size={17} className="text-yellow-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed text-[11px]">
            Defeat Agent #{agentThumb} in your chosen game below to win up to{" "}
            <span className="text-[#ffb185] font-bold">1,000 PopCoins</span>! Choose your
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
                      ? "bg-[#ff8c5a]/20 border-[#ffb185] text-white shadow-[0_0_14px_rgba(255,177,133,0.25)]"
                      : "bg-black/40 border-white/6 text-neutral-400 hover:bg-white/5 hover:border-white/12"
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
          className="w-full bg-gradient-to-r from-[#ff8c5a] to-[#ff7a59] hover:from-[#ffb185] hover:to-[#ff8c5a] text-[#1a0d06] font-black uppercase tracking-widest py-3 rounded-xl shadow-[0_0_22px_rgba(255,140,90,0.4)] transition-all flex items-center justify-center gap-2 text-xs"
        >
          <Play size={14} /> Engage Arena Now
        </button>
      </div>

      {/* BOTTOM – User */}
      <div className="relative flex-1 bg-gradient-to-t from-[#2a1206]/50 via-[#08060a]/60 to-[#08060a] flex flex-col items-center justify-start pt-9">
        <div className="flex flex-col items-center gap-2 text-center z-10">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-[#ffb185] shadow-[0_0_28px_rgba(255,177,133,0.4)] ring-4 ring-[#ff8c5a]/15">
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
            <div className="text-[#ffb185] font-mono text-[9px] font-black tracking-[0.3em] uppercase mt-0.5">
              Syndicate Operative
            </div>
          </div>
        </div>
      </div>

      {/* Progress — dressed as a loading chip rail with tick marks */}
      <div className="absolute bottom-5 left-0 right-0 px-8 z-20 flex flex-col items-center gap-1.5 w-full max-w-sm mx-auto pointer-events-none">
        <div className="w-full relative">
          <Progress
            value={loadProgress}
            className="h-1.5 bg-neutral-900 w-full rounded-full [&>div]:bg-gradient-to-r [&>div]:from-[#ff8c5a] [&>div]:to-[#ffb185] [&>div]:rounded-full"
          />
          <div className="absolute inset-0 flex justify-between px-[2px]">
            {Array.from({ length: 7 }).map((_, i) => (
              <span key={i} className="w-px h-1.5 bg-black/40" />
            ))}
          </div>
        </div>
        <span className="text-[8px] font-mono text-neutral-600 uppercase tracking-[0.3em]">
          Calibrating protocol
        </span>
      </div>
    </div>
  );
}