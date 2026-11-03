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
import { cn } from "@/lib/utils";
import { AdSenseBanner } from "@/components/ui/adsense-banner";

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
    <div className="w-full flex-1 flex flex-col max-w-6xl mx-auto p-3 sm:p-5 text-white select-none space-y-5">
      
      {/* HEADER HERO (BORDERLANDS 3 CEL-SHADED CAMPAIGN MAP) */}
      <ParallaxHero imageSrc="/images/casino (24).jpg" height="h-auto" className="p-4 sm:p-6 border-2 border-black shadow-[4px_4px_0px_#000]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-20 w-full">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#0C0D12] border-2 border-black flex items-center justify-center text-[#FCEE0A] shadow-[2px_2px_0px_#000]">
              <MapPin size={24} />
            </div>
            <div>
              <div className="text-[10px] font-mono text-[#00F0FF] tracking-[0.25em] uppercase font-bold">49-DISTRICT UNDERWORLD TURF // PINCER ASSAULTS</div>
              <h1 className="text-xl sm:text-2xl font-black uppercase tracking-wider text-white font-orbitron">
                UNDERWORLD <span className="text-[#FCEE0A]">CAMPAIGN SECTORS</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-2 border-black bg-[#FCEE0A] text-black text-[9px] font-mono font-black px-3 py-1 uppercase tracking-wider shadow-[2px_2px_0px_#000]">
              {isVIP ? "👑 VIP UNLIMITED CLEARANCE" : "🕹️ RECRUIT CAMPAIGN"}
            </Badge>
          </div>
        </div>
      </ParallaxHero>

      {/* QUICK SECTOR SELECTOR TABS (CEL-SHADED BORDERLANDS 3) */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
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
              className={cn(
                "px-3.5 py-2 text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer font-orbitron shrink-0 border-2 border-black shadow-[2px_2px_0px_#000]",
                isSelected
                  ? "bg-[#FCEE0A] text-black active:translate-x-[1px] active:translate-y-[1px]"
                  : "bg-[#101216] text-neutral-400 hover:text-white hover:border-[#FCEE0A]"
              )}
            >
              <MapPin size={14} className={isSelected ? "text-black" : "text-[#FCEE0A]"} />
              <span>{sec.city}</span>
              <span className="text-[8px] font-mono bg-black/40 text-neutral-200 px-1.5 py-0.5 border border-black/30">
                {sec.protocol}
              </span>
            </button>
          );
        })}
      </div>

      {/* MAIN SECTOR CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* LEFT 7 COLS: MAP CANVAS */}
        <div className="lg:col-span-7 bg-[#101216] border-2 border-black p-4 relative min-h-[380px] flex flex-col justify-between shadow-[4px_4px_0px_#000] [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)]">
          <div className="relative z-10 flex items-center justify-between mb-2">
            <span className="text-[9px] font-mono text-[#FCEE0A] tracking-widest uppercase font-black">
              // TURF TACTICAL RADAR (49 DISTRICTS)
            </span>
            <span className="text-[9px] font-mono text-neutral-400">
              TAP TURF TO INSPECT
            </span>
          </div>

          {/* MAP CANVAS */}
          <div className="relative w-full flex-1 bg-black border-2 border-black overflow-hidden my-2 flex items-center justify-center p-4">
            <img
              src="/images/casino (9).jpg"
              alt="Underworld Map"
              className="absolute inset-0 w-full h-full object-cover opacity-25 filter contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            {/* SECTOR PINS */}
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
                    className={`w-9 h-9 flex items-center justify-center border-2 border-black transition-all shadow-[2px_2px_0px_#000] ${
                      isSelected
                        ? "bg-[#FCEE0A] text-black shadow-[3px_3px_0px_#000]"
                        : "bg-[#0C0D12] text-[#FCEE0A]"
                    }`}
                  >
                    <MapPin size={18} />
                  </div>
                  <span className="text-[9px] font-mono font-black uppercase px-2 py-0.5 bg-black text-[#FCEE0A] mt-1 border-2 border-black whitespace-nowrap shadow-[1px_1px_0px_#000]">
                    {sec.city}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-neutral-400">
            <span>6 SECTORS READY FOR INFILTRATION</span>
            <span className="text-[#FCEE0A] font-bold">ACTIVE PROTOCOL: {selectedSector.protocol}</span>
          </div>
        </div>

        {/* RIGHT 5 COLS: STREAMLINED SECTOR BRIEFING */}
        <div className="lg:col-span-5 bg-[#101216] border-2 border-black p-5 flex flex-col justify-between shadow-[4px_4px_0px_#000] space-y-4 [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)]">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b-2 border-black/40 pb-3">
              <div>
                <span className="text-[9px] font-mono text-[#00F0FF] uppercase tracking-widest font-black">SECTOR DOSSIER</span>
                <h2 className="text-lg font-black text-white font-orbitron uppercase mt-0.5">
                  {selectedSector.name}
                </h2>
              </div>
              <Badge className="bg-[#FF2A4D] text-white border-2 border-black shadow-[1px_1px_0px_#000] text-[9px] font-mono font-black px-2 py-0.5">
                {selectedSector.threatLevel}
              </Badge>
            </div>

            {/* BOSS PROFILE */}
            <div className="flex items-center gap-3.5 bg-[#0C0D12] border-2 border-black p-3.5 shadow-[2px_2px_0px_#000]">
              <div className="w-12 h-12 border-2 border-black bg-black shrink-0 overflow-hidden shadow">
                <img src={selectedSector.bossAvatar} alt={selectedSector.bossName} className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-[9px] font-mono text-neutral-400 uppercase font-bold">SECTOR BOSS</div>
                <div className="text-sm font-black text-white font-orbitron">{selectedSector.bossName}</div>
                <div className="text-[10px] font-mono text-[#FCEE0A] mt-0.5 flex items-center gap-1 font-bold">
                  <span>Protocol:</span>
                  <span className="bg-[#FCEE0A] text-black px-1.5 py-0.5 border border-black font-black">{selectedSector.protocol}</span>
                </div>
              </div>
            </div>

            {/* DESCRIPTION */}
            <p className="text-xs font-mono text-neutral-400 leading-relaxed">
              {selectedSector.desc}
            </p>

            {/* SECTOR LOOT */}
            <div className="bg-[#0C0D12] border-2 border-black p-3.5 shadow-[2px_2px_0px_#000]">
              <div className="text-[9px] font-mono text-[#FCEE0A] uppercase font-black flex items-center gap-1 mb-1">
                <Award size={12} /> SECTOR BOUNTY DROP
              </div>
              <div className="text-xs font-black text-white font-orbitron">
                {selectedSector.loot}
              </div>
            </div>
          </div>

          {/* DUAL LAUNCH ASSAULT BUTTONS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
            <Button
              onClick={() => handleLaunchAssault(selectedSector)}
              className="w-full h-11 bg-[#FCEE0A] hover:bg-[#FFE600] text-black font-black text-xs uppercase tracking-wider font-orbitron border-2 border-black shadow-[2px_2px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] flex items-center justify-center gap-2 cursor-pointer transition-transform"
            >
              <Swords size={15} /> TABLE DUEL
            </Button>
            <Button
              onClick={() => {
                play("win");
                triggerHaptic("heavy");
                router.push(`/demon-idol?domain=${selectedSector.protocol}`);
              }}
              className="w-full h-11 bg-[#FF2A4D] hover:bg-[#ff4d6a] text-white font-black text-xs uppercase tracking-wider font-orbitron border-2 border-black shadow-[2px_2px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] flex items-center justify-center gap-2 cursor-pointer transition-transform"
            >
              <Swords size={15} /> 3V3 DEMON BATTLE
            </Button>
          </div>

        </div>

      </div>

      {/* SPONSORED AD BANNER */}
      <AdSenseBanner adSlot="sectormap_page_slot" className="mt-6 max-w-6xl mx-auto" />

    </div>
  );
}
