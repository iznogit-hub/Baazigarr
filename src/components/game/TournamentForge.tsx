"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/store/gameStore";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { 
  Zap, ShieldAlert, Bot, User, Users, Swords, 
  Spade, Crown, Flame, Gamepad2, Sparkles, Trophy, Check 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { HackerText } from "@/components/ui/hacker-text";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const PROTOCOLS = [
  { id: "TEEN_PATTI", name: "Teen Patti", icon: Swords, color: "text-[#ffb185]" },
  { id: "BLACKJACK", name: "Blackjack", icon: Spade, color: "text-indigo-400" },
  { id: "POKER", name: "Texas Hold'em", icon: Crown, color: "text-yellow-400" },
  { id: "HI_LO", name: "Hi-Lo Arcade", icon: Flame, color: "text-pink-400" },
  { id: "ANDAR_BAHAR", name: "Andar Bahar", icon: Gamepad2, color: "text-emerald-400" },
  { id: "RUMMY", name: "Indian Rummy", icon: Sparkles, color: "text-purple-400" },
];

export default function TournamentForge() {
  const router = useRouter();
  const { play } = useSfx();
  const store = useGameStore((state: any) => state) as any;
  const { createTournament, currentTier } = store;

  const [selectedProtocol, setSelectedProtocol] = useState<string>("TEEN_PATTI");
  const [winCondition, setWinCondition] = useState<string>("LAST_MAN_STANDING");
  const [entryFee, setEntryFee] = useState<number>(5000);
  const [includeBots, setIncludeBots] = useState<boolean>(true);
  const [maxPlayers, setMaxPlayers] = useState<number>(4);

  const ruleDescriptions: Record<string, string> = {
    LAST_MAN_STANDING: "Survival rules. Outlast all opponents until you consume the table's entire bankroll.",
    BLITZ_10K: "High-speed format. First hand to clear a combined total of 10,000 PopCoins claims victory.",
    TIMED_HEIST: "Strict 15-minute timer. Highest stack when the timeline clears steals the tournament vault.",
  };

  const handleLaunch = () => {
    play("click");
    triggerHaptic("heavy");

    createTournament(
      currentTier || "beach",
      winCondition,
      entryFee,
      selectedProtocol,
      includeBots,
      maxPlayers
    );

    toast.success("TOURNAMENT FORGED", {
      description: `${includeBots ? "Bot AI Bracket" : "PvP Bracket"} initialized for ${selectedProtocol}.`
    });

    router.push("/");
  };

  const totalPot = entryFee * maxPlayers;

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center p-4 min-h-0 py-8">
      <div className="relative z-10 w-full max-w-2xl bg-[#030306]/95 border-2 border-cyan-500/40 p-6 md:p-8 shadow-[0_0_60px_rgba(6,182,212,0.15)] [clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,24px_100%,0_calc(100%-24px))] flex flex-col">
        
        {/* HEADER */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
          <div className="w-12 h-12 bg-cyan-950 border border-cyan-500 flex items-center justify-center shrink-0 [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
            <Trophy size={24} className="text-cyan-400" />
          </div>
          <div>
            <h2 className="text-2xl font-black uppercase text-white tracking-widest leading-none font-orbitron">
              <HackerText text="TOURNAMENT FORGE" />
            </h2>
            <div className="text-[10px] text-cyan-400 font-mono tracking-[0.2em] uppercase mt-1">
              CONFIGURE CUSTOM BRACKET & BOT ENGINE
            </div>
          </div>
        </div>

        {/* 1. PROTOCOL SELECTION */}
        <div className="mb-6">
          <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2.5 block font-mono">
            1. CHOOSE GAME PROTOCOL
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {PROTOCOLS.map((p) => {
              const Icon = p.icon;
              const isSelected = selectedProtocol === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedProtocol(p.id)}
                  className={cn(
                    "p-3 border flex items-center gap-2.5 transition-all text-left font-orbitron text-xs font-black uppercase tracking-wider",
                    "[clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]",
                    isSelected ? "bg-cyan-950/40 border-cyan-400 text-white shadow-[0_0_15px_rgba(6,182,212,0.3)]" : "bg-black border-white/10 text-neutral-500 hover:border-white/25"
                  )}
                >
                  <Icon size={16} className={isSelected ? p.color : "text-neutral-500"} />
                  <span className="truncate">{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. BOT ENGINE & CAPACITY */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2.5 block font-mono">
              2. OPPONENT MODE
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setIncludeBots(true)}
                className={cn(
                  "p-3 border flex items-center justify-center gap-2 font-mono text-xs font-bold uppercase transition-all",
                  "[clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]",
                  includeBots ? "bg-cyan-950/40 border-cyan-400 text-cyan-300" : "bg-black border-white/10 text-neutral-500"
                )}
              >
                <Bot size={16} /> WITH BOTS
              </button>
              <button
                onClick={() => setIncludeBots(false)}
                className={cn(
                  "p-3 border flex items-center justify-center gap-2 font-mono text-xs font-bold uppercase transition-all",
                  "[clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]",
                  !includeBots ? "bg-pink-950/40 border-pink-500 text-pink-300" : "bg-black border-white/10 text-neutral-500"
                )}
              >
                <User size={16} /> PVP ONLY
              </button>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2.5 block font-mono">
              3. BRACKET CAPACITY
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[2, 4, 6, 8].map((count) => (
                <button
                  key={count}
                  onClick={() => setMaxPlayers(count)}
                  className={cn(
                    "p-3 border text-center font-mono text-xs font-bold uppercase transition-all",
                    "[clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]",
                    maxPlayers === count ? "bg-yellow-950/40 border-yellow-500 text-yellow-400" : "bg-black border-white/10 text-neutral-500"
                  )}
                >
                  {count}P
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3. VICTORY CONDITION */}
        <div className="mb-6">
          <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2.5 block font-mono">
            4. VICTORY CONDITION
          </label>
          <div className="grid grid-cols-1 gap-2">
            {Object.keys(ruleDescriptions).map((key) => (
              <div 
                key={key}
                onClick={() => setWinCondition(key)}
                className={cn(
                  "p-3 border cursor-pointer transition-all [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]",
                  winCondition === key 
                    ? "bg-cyan-950/30 border-cyan-400 text-white" 
                    : "bg-black border-white/10 text-neutral-400 hover:border-white/30"
                )}
              >
                <div className="font-black text-xs uppercase tracking-wider mb-1 flex items-center justify-between font-orbitron">
                  {key.replace(/_/g, " ")}
                  {winCondition === key && <Badge variant="default" className="text-[8px] py-0 px-2 h-4 bg-cyan-500 text-black font-black">SELECTED</Badge>}
                </div>
                <div className="font-mono text-[9px] opacity-70 leading-relaxed">{ruleDescriptions[key]}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. STAKE & VAULT */}
        <div className="mb-6 p-5 bg-black border border-white/10 [clip-path:polygon(0_0,100%_0,100%_calc(100%-12px),calc(100%-12px)_100%,0_100%)]">
          <div className="flex justify-between items-end mb-3">
            <div>
              <label className="text-neutral-500 text-[10px] font-black uppercase tracking-widest font-mono">Entry Fee Stake</label>
              <div className="text-xs font-mono text-cyan-400 font-bold">TOTAL VAULT: {totalPot.toLocaleString()} POPS</div>
            </div>
            <span className="text-yellow-400 font-black text-xl tabular-nums tracking-tighter font-mono">
              {entryFee.toLocaleString()} POPS
            </span>
          </div>
          
          <input
            type="range"
            min="1000"
            max="100000"
            step="1000"
            value={entryFee}
            onChange={(e) => setEntryFee(Number(e.target.value))}
            className="w-full h-1.5 bg-neutral-800 appearance-none cursor-pointer accent-yellow-500 mb-2"
          />
          <div className="flex justify-between text-[9px] text-neutral-500 font-mono uppercase">
            <span>1,000 MIN</span>
            <span>100,000 MAX</span>
          </div>
        </div>

        <Button 
          size="lg" 
          onClick={handleLaunch} 
          className="w-full h-14 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-widest rounded-none shadow-[0_0_25px_rgba(6,182,212,0.4)]"
        >
          <ShieldAlert size={18} className="mr-2" /> FORGE & LAUNCH TOURNAMENT
        </Button>

      </div>
    </div>
  );
}