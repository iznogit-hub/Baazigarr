"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  MapPin, Crown, Swords, ShieldAlert, Award, 
  Coins, Zap, Play, ChevronRight, Lock, CheckCircle2 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/context/auth-context";
import { useGameStore } from "@/store/gameStore";
import { ParallaxHero } from "@/components/ui/parallax-hero";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";

const SECTORS = [
  {
    id: "sec_mumbai",
    name: "Mumbai Marine Drive Docks",
    city: "Mumbai",
    bossName: "Don Vikrant",
    bossAvatar: "/agents/agent (1).jpg",
    protocol: "TEEN_PATTI",
    threatLevel: "EXTREME",
    minMmr: 0,
    loot: "+25,000 PopCoins & Marine Drive Crest",
    desc: "Offshore container yards where Mumbai's highest stakes Teen Patti games take place.",
    isUnlocked: true,
    coords: { top: "58%", left: "28%" },
  },
  {
    id: "sec_delhi",
    name: "Delhi Connaught Place Hub",
    city: "New Delhi",
    bossName: "Enforcer Rawat",
    bossAvatar: "/agents/agent (11).jpg",
    protocol: "POKER",
    threatLevel: "HIGH",
    minMmr: 500,
    loot: "+50,000 PopCoins & Cyber Deck",
    desc: "Underground cyber parlors handling political bets and Texas Hold'em high-rollers.",
    isUnlocked: true,
    coords: { top: "32%", left: "42%" },
  },
  {
    id: "sec_goa",
    name: "Goa Mandovi Floating Casino",
    city: "Goa",
    bossName: "Casino King D'Souza",
    bossAvatar: "/agents/agent (21).jpg",
    protocol: "BLACKJACK",
    threatLevel: "BOSS",
    minMmr: 1200,
    loot: "+100,000 PopCoins & 24k Gold Deck",
    desc: "Luxury cruise liner anchored in Mandovi river. High-stakes Blackjack and Baccarat.",
    isUnlocked: true,
    coords: { top: "72%", left: "34%" },
  },
  {
    id: "sec_bangalore",
    name: "Bangalore Electronic City Vault",
    city: "Bangalore",
    bossName: "Tech Lord Srinivas",
    bossAvatar: "/agents/agent (31).jpg",
    protocol: "RUMMY",
    threatLevel: "CRITICAL",
    minMmr: 2000,
    loot: "+150,000 PopCoins & Bot Warrant",
    desc: "Algorithmic automated gambling servers and high-speed Indian Rummy tables.",
    isUnlocked: true,
    coords: { top: "78%", left: "46%" },
  },
  {
    id: "sec_kolkata",
    name: "Kolkata Park Street Syndicate",
    city: "Kolkata",
    bossName: "Queen Supriya",
    bossAvatar: "/agents/agent (41).jpg",
    protocol: "CALL_BREAK",
    threatLevel: "ELITE",
    minMmr: 3000,
    loot: "+250,000 PopCoins & Royal Avatar",
    desc: "Colonial mansions turned midnight gambling dens hosting Call Break and Bridge.",
    isUnlocked: true,
    coords: { top: "50%", left: "75%" },
  },
  {
    id: "sec_sovereign",
    name: "Sovereign Apex Underground HQ",
    city: "Sovereign Turf",
    bossName: "Naina Singh (@nonaberrry)",
    bossAvatar: "/avatars/assassin_1.jpg",
    protocol: "TEEN_PATTI",
    threatLevel: "SOVEREIGN APEX",
    minMmr: 4500,
    loot: "+1,000,000 PopCoins & Sovereign Crown",
    desc: "The supreme seat of Famous Society. Only VIP legends dare enter.",
    isUnlocked: true,
    coords: { top: "45%", left: "50%" },
  },
];

export default function SectorMapPage() {
  const router = useRouter();
  const { play } = useSfx();
  const { userData, isVIP } = useAuth() as any;
  const startBotMatch = useGameStore((state) => state.startBotMatch);

  const [selectedSector, setSelectedSector] = useState(SECTORS[0]);

  const handleLaunchAssault = (sector: typeof SECTORS[0]) => {
    play("click");
    triggerHaptic("heavy");
    startBotMatch(1, sector.protocol);
    toast.success(`SECTOR ASSAULT INITIATED!`, {
      description: `Infiltrating ${sector.name} against ${sector.bossName}...`,
    });
    router.push("/arena");
  };

  return (
    <div className="w-full flex-1 flex flex-col max-w-6xl mx-auto p-4 text-white select-none">
      
      {/* HEADER HERO */}
      <ParallaxHero imageSrc="/images/casino (24).jpg" height="h-auto" className="mb-6 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-20 w-full">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#1a1214]/90 border border-[#FFB6CC]/40 flex items-center justify-center text-[#FFB6CC] shadow-[0_0_25px_rgba(255,182,204,0.15)] [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]">
              <MapPin size={24} />
            </div>
            <div>
              <div className="text-[10px] font-mono text-[#FFB6CC] tracking-[0.3em] uppercase">INDIAN UNDERWORLD MAP</div>
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-widest text-white font-orbitron">
                SECTOR CAMPAIGN MAP
              </h1>
            </div>
          </div>

          <Badge variant="outline" className="border-[#FFB6CC]/40 text-[#FFB6CC] text-[10px] font-mono px-3 py-1 uppercase tracking-widest">
            {isVIP ? "👑 VIP UNLIMITED CLEARANCE" : "🕹️ RECRUIT CAMPAIGN"}
          </Badge>
        </div>
      </ParallaxHero>

      {/* MAP & SECTOR DETAILS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT 7 COLS: INTERACTIVE INDIAN MAP DISPLAY */}
        <div className="lg:col-span-7 bg-[#0d0b0e]/95 border-2 border-[#FFB6CC]/30 p-4 relative min-h-[420px] rounded-xl overflow-hidden flex flex-col justify-between shadow-2xl">
          <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#FFB6CC_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <div className="relative z-10 flex items-center justify-between mb-2">
            <span className="text-[9px] font-mono text-[#FFB6CC] tracking-widest uppercase">
              // INDIAN UNDERWORLD RAILWAY & CASINO TURFS
            </span>
            <span className="text-[9px] font-mono text-neutral-400">
              SELECT SECTOR TO INSPECT
            </span>
          </div>

          {/* MAP CANVAS REPRESENTATION WITH SECTOR PINS */}
          <div className="relative w-full flex-1 bg-[#120e12] border border-[#FFB6CC]/20 rounded-lg overflow-hidden my-2 flex items-center justify-center p-4">
            <img
              src="/images/casino (9).jpg"
              alt="Underworld Map"
              className="absolute inset-0 w-full h-full object-cover opacity-30 filter contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            {/* SECTOR PINS OVERLAY */}
            {SECTORS.map((sec) => {
              const isSelected = selectedSector.id === sec.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => {
                    play("click");
                    triggerHaptic("tap");
                    setSelectedSector(sec);
                  }}
                  style={{ top: sec.coords.top, left: sec.coords.left }}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer transition-all z-20 ${
                    isSelected ? "scale-125 z-30" : "hover:scale-110"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all shadow-lg ${
                      isSelected
                        ? "bg-[#FFB6CC] text-[#080508] border-white shadow-[0_0_20px_#FFB6CC]"
                        : "bg-[#1a1214] text-[#FFB6CC] border-[#FFB6CC]/50"
                    }`}
                  >
                    <MapPin size={16} />
                  </div>
                  <span className="text-[8px] font-mono font-black uppercase px-1.5 py-0.5 rounded bg-black/80 text-white mt-1 border border-white/20 whitespace-nowrap">
                    {sec.city}
                  </span>
                </button>
              );
            })}
          </div>

          {/* BOTTOM QUICK STATUS */}
          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-neutral-400">
            <span>6 SECTORS ACTIVE</span>
            <span className="text-[#FFB6CC] font-bold">CLICK PINS TO ASSAULT</span>
          </div>
        </div>

        {/* RIGHT 5 COLS: SELECTED SECTOR DOSSIER & LOOT BRIEFING */}
        <div className="lg:col-span-5 bg-[#0d0b0e]/95 border-2 border-[#FFB6CC]/30 p-5 rounded-xl flex flex-col justify-between shadow-2xl">
          <div>
            <div className="flex items-center justify-between border-b border-[#FFB6CC]/20 pb-3 mb-4">
              <div>
                <span className="text-[9px] font-mono text-[#FFB6CC] uppercase tracking-widest">SELECTED DOSSIER</span>
                <h2 className="text-lg font-black text-white font-orbitron uppercase mt-0.5">
                  {selectedSector.name}
                </h2>
              </div>
              <Badge className="bg-red-950 text-red-400 border border-red-500/40 text-[9px] font-mono font-bold">
                {selectedSector.threatLevel}
              </Badge>
            </div>

            {/* BOSS PROFILE */}
            <div className="flex items-center gap-3 bg-[#1a1214] border border-[#FFB6CC]/20 p-3 mb-4 rounded-lg">
              <div className="w-12 h-12 rounded-lg overflow-hidden border border-[#FFB6CC]/40 bg-black shrink-0">
                <img src={selectedSector.bossAvatar} alt={selectedSector.bossName} className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-[9px] font-mono text-[#8a7076] uppercase">SECTOR BOSS</div>
                <div className="text-sm font-black text-white font-orbitron">{selectedSector.bossName}</div>
                <div className="text-[10px] font-mono text-[#FFB6CC] mt-0.5">
                  Protocol: <span className="font-bold">{selectedSector.protocol}</span>
                </div>
              </div>
            </div>

            {/* DESCRIPTION */}
            <p className="text-xs font-mono text-[#8a7076] mb-4 leading-relaxed">
              {selectedSector.desc}
            </p>

            {/* SECTOR LOOT */}
            <div className="bg-[#1a1214]/60 border border-[#FFB6CC]/15 p-3 mb-4 rounded-lg">
              <div className="text-[9px] font-mono text-yellow-400 uppercase font-bold flex items-center gap-1 mb-1">
                <Award size={12} /> SECTOR ASSAULT LOOT DROP
              </div>
              <div className="text-xs font-black text-white font-orbitron">
                {selectedSector.loot}
              </div>
            </div>
          </div>

          {/* LAUNCH BUTTON */}
          <Button
            onClick={() => handleLaunchAssault(selectedSector)}
            className="w-full h-12 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest rounded-xl font-orbitron shadow-[0_0_20px_rgba(255,182,204,0.3)] flex items-center justify-center gap-2 cursor-pointer mt-4"
          >
            <Swords size={16} /> LAUNCH SECTOR ASSAULT <ChevronRight size={14} />
          </Button>

        </div>

      </div>

    </div>
  );
}
