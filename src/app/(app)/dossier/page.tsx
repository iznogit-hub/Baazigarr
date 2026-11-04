"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import {
  ArrowLeft, LogOut, ShieldCheck, Crown, 
  Swords, Zap, Flame, User, Activity, Layers, 
  Sliders, Plus, Check
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MediaDirector } from "@/lib/media/MediaDirector";
import { usePerformance } from "@/lib/performance/PerformanceContext";
import { SurvivorsRosterScreen } from "@/components/panels/SurvivorsRosterScreen";

// 5-TIER OCCULT ROSTER
const DEFAULT_SQUAD_TIERS = [
  { id: "tier_1", name: "Fanatics", role: "Swarm Cannon Fodder", count: 480, max: 1000, color: "text-zinc-300", bg: "bg-zinc-800", icon: "💀" },
  { id: "tier_2", name: "Trainees", role: "Speed Infiltrators", count: 120, max: 300, color: "text-[#00F0FF]", bg: "bg-cyan-950", icon: "⚡" },
  { id: "tier_3", name: "Ciphers", role: "Techwear Hype Conduits", count: 45, max: 100, color: "text-[#FCEE0A]", bg: "bg-yellow-950", icon: "🔮" },
  { id: "tier_4", name: "Titans", role: "Frontline Bruisers", count: 12, max: 30, color: "text-[#FF7700]", bg: "bg-orange-950", icon: "🛡️" },
  { id: "tier_5", name: "Apex", role: "Contract-Bound Beast", count: 1, max: 3, color: "text-[#FF2A4D]", bg: "bg-red-950", icon: "👹" },
];

// TAROT MEMORY CARDS
const TAROT_MEMORIES = [
  { id: "chariot", name: "The Chariot (Foil)", effect: "+25% Squad Fortitude, +15% Overdrive Gain", tier: "SSR", icon: "⚔️" },
  { id: "hermit", name: "The Hermit (Glitch)", effect: "+200ms Beat-Drop Rhythm Window", tier: "SR", icon: "⏱️" },
  { id: "tower", name: "The Tower (Cursed)", effect: "+50% Crit Strike Damage on Perfect Beats", tier: "SSR", icon: "⚡" },
];

export default function ProfilePage() {
  const { play } = useSfx();
  const { userData, user, loading, logout, addPoints } = useAuth() as any;
  const router = useRouter();
  const { isPotato } = usePerformance();

  const [squadTiers, setSquadTiers] = useState(DEFAULT_SQUAD_TIERS);
  const [kaiLevel, setKaiLevel] = useState(14);
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [isRosterModalOpen, setIsRosterModalOpen] = useState(false);

  const kaiVideoRef = React.useRef<HTMLVideoElement | null>(null);

  React.useEffect(() => {
    const video = kaiVideoRef.current;
    if (video && !isPotato) {
      const unregister = MediaDirector.register(video);
      video.play().catch(() => {});
      return () => {
        unregister();
      };
    }
  }, [isPotato]);

  const soulSlag = userData?.wallet?.popCoins ?? 245500;
  const bloodDiamonds = userData?.wallet?.diamonds ?? 1250;
  const username = userData?.username || "GHOST_HUNTER";
  const hunterLevel = Math.max(1, Math.min(50, ((userData?.defeatedAgents?.length || 0) + 1)));

  // Upgrade Kai
  const handleUpgradeKai = async () => {
    const cost = kaiLevel * 2500;
    if (soulSlag < cost) {
      toast.error("INSUFFICIENT SOUL SLAG", { description: `Need ${cost.toLocaleString()} 🪙 to level up Kai.` });
      return;
    }
    triggerHaptic("win");
    play("win");
    setIsUpgrading(true);

    if (addPoints) {
      await addPoints(-cost);
    }

    setTimeout(() => {
      setKaiLevel(k => k + 1);
      setIsUpgrading(false);
      toast.success("VANGUARD KAI ASCENDED!", {
        description: `Level ${kaiLevel + 1} unlocked! +320 Base ATK, +650 Squad HP.`,
      });
    }, 400);
  };

  // Recruit more units for a tier
  const handleRecruitUnits = (tierId: string) => {
    triggerHaptic("heavy");
    play("click");
    setSquadTiers(prev => prev.map(t => {
      if (t.id === tierId && t.count < t.max) {
        return { ...t, count: Math.min(t.max, t.count + 20) };
      }
      return t;
    }));
    toast.success("REINFORCEMENTS RECRUITED", { description: "+20 units added to vanguard squad." });
  };

  return (
    <div className="w-full flex-1 flex flex-col p-3 sm:p-6 max-w-5xl mx-auto min-h-full text-foreground select-none">
      
      {/* =========================================================================
          TOP COMMANDER HEADER
          ========================================================================= */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-black">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              triggerHaptic("tap");
              router.back();
            }}
            className="w-9 h-9 flex items-center justify-center bg-[#14161F] border-2 border-black hover:bg-[#1B1E2B] text-zinc-300 shadow-[2px_2px_0px_#000]"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <div className="text-[8px] font-mono text-[#00F0FF] uppercase tracking-widest font-black">
              ECHO SYSTEM // HUNTER DOSSIER
            </div>
            <h1 className="text-xl sm:text-2xl font-mono font-black uppercase text-white tracking-tight">
              SQUAD FORMATION & VANGUARD
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              play("click");
              triggerHaptic("heavy");
              setIsRosterModalOpen(true);
            }}
            className="px-3 py-1.5 bg-[#00F0FF] hover:bg-cyan-300 text-black font-mono font-black text-xs uppercase border-2 border-black shadow-[2px_2px_0px_#000] flex items-center gap-1.5 cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
          >
            <User size={14} className="text-black" />
            <span className="hidden sm:inline">OPERATIVE ROSTER</span>
            <span className="sm:hidden">ROSTER</span>
          </button>

          {user && (
            <button
              onClick={() => {
                triggerHaptic("heavy");
                logout();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF2A4D] hover:bg-red-600 text-white font-mono font-black text-xs uppercase border-2 border-black shadow-[2px_2px_0px_#000]"
            >
              <LogOut size={13} /> DISCONNECT
            </button>
          )}
        </div>
      </div>

      {/* =========================================================================
          SECTION 1: HERO VANGUARD (KAI: THE FOOL)
          ========================================================================= */}
      <div 
        className="w-full bg-[#10121A] border-2 border-black p-4 sm:p-5 shadow-[4px_4px_0px_#000] mb-5 relative overflow-hidden"
        style={{ clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))" }}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 relative z-10">
          
          <div className="flex items-center gap-4">
            {/* 1080P MP4 KAI VIDEO PREVIEW NODE */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 border-cyan-500/50 bg-black shrink-0 relative overflow-hidden shadow-lg">
              {!isPotato ? (
                <video
                  ref={kaiVideoRef}
                  src="/kaivid/kai_idle_1080p.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover scale-105"
                />
              ) : (
                <img 
                  src="/avatars/tourist.jpg" 
                  alt="Kai The Fool" 
                  className="w-full h-full object-cover" 
                />
              )}
              <div className="absolute top-1 left-1 px-1.5 py-0.5 bg-[#FCEE0A] text-black font-mono font-black text-[7px] rounded">
                ARCANA 0
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono font-black text-lg text-white uppercase">
                  KAI // THE FOOL
                </span>
                <span className="text-[8px] font-mono px-2 py-0.2 bg-[#00F0FF] text-black font-black border border-black">
                  LV.{kaiLevel} VANGUARD
                </span>
              </div>
              
              <p className="text-[10px] sm:text-xs font-mono text-zinc-400 mb-2">
                Wildcard shikigami with 11-emotion combat matrix and 1080p Domain Expansion finisher.
              </p>

              {/* Stats Bar */}
              <div className="flex items-center gap-4 text-[9px] font-mono">
                <div>
                  <span className="text-zinc-500 block">BASE ATK</span>
                  <span className="font-black text-[#FCEE0A] text-xs">{(kaiLevel * 140).toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block">SQUAD HP</span>
                  <span className="font-black text-[#00F0FF] text-xs">{(kaiLevel * 650).toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block">BEAT SYNC</span>
                  <span className="font-black text-[#39FF14] text-xs">128 BPM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Level Up Button */}
          <button
            onClick={handleUpgradeKai}
            disabled={isUpgrading}
            className="w-full md:w-auto px-5 py-3 bg-[#FCEE0A] hover:bg-yellow-300 text-black border-2 border-black font-mono font-black text-xs uppercase shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
          >
            <Zap size={16} className="text-black" />
            <div className="flex flex-col text-left leading-none">
              <span className="text-[8px] text-black/70 font-mono">ASCEND VANGUARD</span>
              <span className="text-xs font-black">LEVEL UP ({(kaiLevel * 2500).toLocaleString()} 🪙)</span>
            </div>
          </button>

        </div>
      </div>

      {/* =========================================================================
          SECTION 2: 5-TIER OCCULT SQUAD ALLOCATION
          ========================================================================= */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#00F0FF] border border-black" />
            <h2 className="font-mono font-black text-sm uppercase text-white">
              5-TIER OCCULT SQUAD FORMATION
            </h2>
          </div>
          <span className="text-[9px] font-mono text-zinc-400">
            TOTAL UNITS: {squadTiers.reduce((acc, t) => acc + t.count, 0)} TROOPS
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
          {squadTiers.map((tier) => (
            <div 
              key={tier.id}
              className="bg-[#10121A] border-2 border-black p-3 shadow-[2px_2px_0px_#000] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-base">{tier.icon}</span>
                  <span className="text-[8px] font-mono px-1 py-0.2 bg-black text-zinc-400 border border-zinc-700">
                    {tier.count}/{tier.max}
                  </span>
                </div>
                <div className={`font-mono font-black text-xs ${tier.color}`}>
                  {tier.name}
                </div>
                <div className="text-[8px] font-mono text-zinc-400 mb-2 line-clamp-1">
                  {tier.role}
                </div>
              </div>

              {/* Recruitment progress bar */}
              <div className="w-full bg-black h-1.5 border border-black overflow-hidden mb-2">
                <div 
                  className={`h-full ${tier.bg}`} 
                  style={{ width: `${(tier.count / tier.max) * 100}%` }}
                />
              </div>

              <button
                onClick={() => handleRecruitUnits(tier.id)}
                className="w-full py-1 bg-[#14161F] hover:bg-[#1B1E2B] text-zinc-200 border border-black text-[8px] font-mono font-bold uppercase transition-colors"
              >
                + RECRUIT (+20)
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================================
          SECTION 3: TAROT MEMORY LOADOUTS (3 SLOTS)
          ========================================================================= */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#FF2A4D] border border-black" />
            <h2 className="font-mono font-black text-sm uppercase text-white">
              TAROT MEMORY LOADOUTS (3 SLOTS EQUIPPED)
            </h2>
          </div>
          <span className="text-[9px] font-mono text-[#FCEE0A]">
            ACTIVE COMBAT BUFFS: 3
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {TAROT_MEMORIES.map((card, idx) => (
            <div 
              key={card.id}
              className="bg-[#10121A] border-2 border-black p-3.5 shadow-[3px_3px_0px_#000] flex items-start gap-3"
            >
              <div className="w-10 h-10 bg-black border-2 border-black flex items-center justify-center text-lg shrink-0 shadow-[1px_1px_0px_#000]">
                {card.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-[8px] font-mono text-[#00F0FF] uppercase">
                    SLOT 0{idx + 1}
                  </span>
                  <span className="text-[7px] font-mono px-1 py-0.2 bg-[#FCEE0A] text-black font-black">
                    {card.tier}
                  </span>
                </div>
                <div className="font-mono font-black text-xs text-white">
                  {card.name}
                </div>
                <p className="text-[9px] font-mono text-zinc-400 mt-1">
                  {card.effect}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FULL OPERATIVE ROSTER SCREEN (SCREENSHOT 975D2FB4) */}
      <SurvivorsRosterScreen
        isOpen={isRosterModalOpen}
        onClose={() => setIsRosterModalOpen(false)}
      />

    </div>
  );
}
