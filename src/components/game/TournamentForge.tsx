"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/store/gameStore";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { 
  Bot, User, Swords, 
  Spade, Crown, Flame, Gamepad2, Sparkles, Trophy, ShieldAlert 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { HackerText } from "@/components/ui/hacker-text";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { ParallaxHero } from "@/components/ui/parallax-hero";
import { AdSenseBanner } from "@/components/ui/adsense-banner";

const PROTOCOLS = [
  { id: "TEEN_PATTI", name: "Teen Patti", icon: Swords, color: "text-[#FFB6CC]" },
  { id: "BLACKJACK", name: "Blackjack", icon: Spade, color: "text-[#FFB6CC]" },
  { id: "POKER", name: "Texas Hold'em", icon: Crown, color: "text-[#FFB6CC]" },
  { id: "HI_LO", name: "Hi-Lo Arcade", icon: Flame, color: "text-[#FFB6CC]" },
  { id: "ANDAR_BAHAR", name: "Andar Bahar", icon: Gamepad2, color: "text-[#FFB6CC]" },
  { id: "RUMMY", name: "Indian Rummy", icon: Sparkles, color: "text-[#FFB6CC]" },
  { id: "BACCARAT", name: "Baccarat 9", icon: Sparkles, color: "text-[#FFB6CC]" },
  { id: "WAR", name: "Casino War", icon: ShieldAlert, color: "text-[#FFB6CC]" },
  { id: "CALL_BREAK", name: "Call Break", icon: Swords, color: "text-[#FFB6CC]" },
  { id: "BLUFF", name: "Bluff Master", icon: Gamepad2, color: "text-[#FFB6CC]" },
  { id: "SATTE_PE_SATTA", name: "Satte Pe Satta", icon: Trophy, color: "text-[#FFB6CC]" },
  { id: "TEEN_DO_PAANCH", name: "Teen Do Paanch", icon: Swords, color: "text-[#FFB6CC]" },
  { id: "BRIDGE", name: "Contract Bridge", icon: Crown, color: "text-[#FFB6CC]" },
  { id: "TWENTY_EIGHT", name: "28 Card Game", icon: Trophy, color: "text-[#FFB6CC]" },
  { id: "HEARTS", name: "Hearts", icon: Flame, color: "text-[#FFB6CC]" },
  { id: "CASINO", name: "Casino", icon: Gamepad2, color: "text-[#FFB6CC]" },
  { id: "CRIBBAGE", name: "Cribbage", icon: Sparkles, color: "text-[#FFB6CC]" },
  { id: "BIG_TWO", name: "Big Two", icon: Crown, color: "text-[#FFB6CC]" },
  { id: "SIXTY_SIX", name: "Sixty-Six", icon: Trophy, color: "text-[#FFB6CC]" },
  { id: "SPITE_AND_MALICE", name: "Spite & Malice", icon: Swords, color: "text-[#FFB6CC]" },
  { id: "CANASTA", name: "Canasta", icon: Sparkles, color: "text-[#FFB6CC]" },
  { id: "EUCHRE", name: "Euchre", icon: ShieldAlert, color: "text-[#FFB6CC]" },
  { id: "GIN_RUMMY", name: "Gin Rummy", icon: Gamepad2, color: "text-[#FFB6CC]" },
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
    <div className="w-full flex-1 flex flex-col items-center justify-center p-4 min-h-0 py-8 text-white">
      <div className="relative z-10 w-full max-w-2xl bg-[#0d0b0e]/95 border border-[#FFB6CC]/30 p-6 md:p-8 shadow-[0_0_60px_rgba(255,182,204,0.1)] [clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,24px_100%,0_calc(100%-24px))] flex flex-col">
        
        {/* HEADER */}
        <ParallaxHero imageSrc="/images/casino (18).jpg" height="h-auto" className="mb-6 p-4">
          <div className="flex items-center gap-3 relative z-20">
            <div className="w-12 h-12 bg-[#1a1214]/90 border border-[#FFB6CC]/40 flex items-center justify-center shrink-0 backdrop-blur-md [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
              <Trophy size={24} className="text-[#FFB6CC]" />
            </div>
            <div>
              <h2 className="text-2xl font-black uppercase text-white tracking-widest leading-none font-orbitron drop-shadow-md">
                <HackerText text="TOURNAMENT FORGE" />
              </h2>
              <div className="text-[10px] text-[#FFB6CC] font-mono tracking-[0.2em] uppercase mt-1 drop-shadow-sm">
                CONFIGURE CUSTOM BRACKET & BOT ENGINE
              </div>
            </div>
          </div>
        </ParallaxHero>

        {/* 1. PROTOCOL SELECTION */}
        <div className="mb-6">
          <label className="text-[10px] font-black uppercase tracking-widest text-[#8a7076] mb-2.5 block font-mono">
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
                    "p-3 border flex items-center gap-2.5 transition-all text-left text-xs font-black uppercase tracking-wider",
                    "[clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]",
                    isSelected ? "bg-[#1a1214] border-[#FFB6CC] text-white shadow-[0_0_15px_rgba(255,182,204,0.3)]" : "bg-[#080508] border-[#FFB6CC]/15 text-[#8a7076] hover:border-[#FFB6CC]/40"
                  )}
                >
                  <Icon size={16} className={isSelected ? "text-[#FFB6CC]" : "text-[#8a7076]"} />
                  <span className="truncate">{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. BOT ENGINE & CAPACITY */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-[#8a7076] mb-2.5 block font-mono">
              2. OPPONENT MODE
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setIncludeBots(true)}
                className={cn(
                  "p-3 border flex items-center justify-center gap-2 font-mono text-xs font-bold uppercase transition-all",
                  "[clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]",
                  includeBots ? "bg-[#1a1214] border-[#FFB6CC] text-[#FFB6CC]" : "bg-[#080508] border-[#FFB6CC]/15 text-[#8a7076]"
                )}
              >
                <Bot size={16} /> WITH BOTS
              </button>
              <button
                onClick={() => setIncludeBots(false)}
                className={cn(
                  "p-3 border flex items-center justify-center gap-2 font-mono text-xs font-bold uppercase transition-all",
                  "[clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]",
                  !includeBots ? "bg-[#1a1214] border-[#FFB6CC] text-[#FFB6CC]" : "bg-[#080508] border-[#FFB6CC]/15 text-[#8a7076]"
                )}
              >
                <User size={16} /> PVP ONLY
              </button>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-[#8a7076] mb-2.5 block font-mono">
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
                    maxPlayers === count ? "bg-[#FFB6CC] text-[#080508] border-[#FFB6CC] font-black" : "bg-[#080508] border-[#FFB6CC]/15 text-[#8a7076]"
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
          <label className="text-[10px] font-black uppercase tracking-widest text-[#8a7076] mb-2.5 block font-mono">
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
                    ? "bg-[#1a1214] border-[#FFB6CC] text-white" 
                    : "bg-[#080508] border-[#FFB6CC]/15 text-[#8a7076] hover:border-[#FFB6CC]/30"
                )}
              >
                <div className="font-black text-xs uppercase tracking-wider mb-1 flex items-center justify-between font-mono">
                  {key.replace(/_/g, " ")}
                  {winCondition === key && <Badge className="text-[8px] py-0 px-2 h-4 bg-[#FFB6CC] text-[#080508] font-black">SELECTED</Badge>}
                </div>
                <div className="font-mono text-[9px] opacity-70 leading-relaxed">{ruleDescriptions[key]}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. STAKE & VAULT */}
        <div className="mb-6 p-5 bg-[#080508] border border-[#FFB6CC]/20 [clip-path:polygon(0_0,100%_0,100%_calc(100%-12px),calc(100%-12px)_100%,0_100%)]">
          <div className="flex justify-between items-end mb-3">
            <div>
              <label className="text-[#8a7076] text-[10px] font-black uppercase tracking-widest font-mono">Entry Fee Stake</label>
              <div className="text-xs font-mono text-[#FFB6CC] font-bold">TOTAL VAULT: {totalPot.toLocaleString()} POPS</div>
            </div>
            <span className="text-[#FFB6CC] font-black text-xl tabular-nums tracking-tighter font-mono">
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
            className="w-full h-1.5 bg-[#1a1214] appearance-none cursor-pointer accent-[#FFB6CC] mb-2"
          />
          <div className="flex justify-between text-[9px] text-[#8a7076] font-mono uppercase">
            <span>1,000 MIN</span>
            <span>100,000 MAX</span>
          </div>
        </div>

        <Button 
          size="lg" 
          onClick={handleLaunch} 
          className="w-full h-14 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest rounded-none shadow-[0_0_25px_rgba(255,182,204,0.3)]"
        >
          <ShieldAlert size={18} className="mr-2" /> FORGE & LAUNCH TOURNAMENT
        </Button>

        {/* SPONSORED AD BANNER */}
        <AdSenseBanner adSlot="tournaments_forge_slot" className="mt-6" />

      </div>
    </div>
  );
}