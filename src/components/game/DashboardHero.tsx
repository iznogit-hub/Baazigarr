"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  RotateCw, Gift, Crown, 
  Swords, Play, Zap, Coins, Spade, 
  ArrowUpRight, SplitSquareHorizontal, Layers, ShieldAlert, 
  Shuffle, EyeOff, ListOrdered, Grid
} from "lucide-react";
import { useAuth } from "@/lib/context/auth-context";
import { useGameStore } from "@/store/gameStore";
import { DailyBonusModal } from "@/components/game/DailyBonusModal";
import { WatchAdWidget } from "@/components/game/WatchAdWidget";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { useLanguage } from "@/lib/context/language-context";

import { ParallaxHero } from "@/components/ui/parallax-hero";

import { AdSenseBanner } from "@/components/ui/adsense-banner";

const ALL_PROTOCOLS = [
  { id: "TEEN_PATTI",     name: "Teen Patti",       icon: Swords, img: "/images/casino (1).jpg" },
  { id: "POKER",          name: "Texas Hold'em",    icon: Spade, img: "/images/casino (2).jpg" },
  { id: "BLACKJACK",      name: "Blackjack",        icon: Crown, img: "/images/casino (3).jpg" },
  { id: "HI_LO",         name: "Hi-Lo Arcade",     icon: ArrowUpRight, img: "/images/casino (4).jpg" },
  { id: "ANDAR_BAHAR",    name: "Andar Bahar",      icon: SplitSquareHorizontal, img: "/images/casino (5).jpg" },
  { id: "RUMMY",          name: "Rummy",            icon: Layers, img: "/images/casino (6).jpg" },
  { id: "BACCARAT",       name: "Baccarat",         icon: Coins, img: "/images/casino (7).jpg" },
  { id: "WAR",            name: "Casino War",       icon: ShieldAlert, img: "/images/casino (8).jpg" },
  { id: "CALL_BREAK",     name: "Call Break",       icon: Shuffle, img: "/images/casino (9).jpg" },
  { id: "BLUFF",          name: "Bluff",            icon: EyeOff, img: "/images/casino (10).jpg" },
  { id: "SATTE_PE_SATTA", name: "Satte Pe Satta",   icon: ListOrdered, img: "/images/casino (11).jpg" },
  { id: "TEEN_DO_PAANCH", name: "Teen Do Paanch",   icon: Grid, img: "/images/casino (12).jpg" },
  { id: "BRIDGE",         name: "Duplicate Bridge", icon: Crown, img: "/images/casino (13).jpg" }
];

export function DashboardHero() {
  const router = useRouter();
  const { userData } = useAuth() as any;
  const { play } = useSfx();
  const { language } = useLanguage();
  const isEn = language === "en";
  const startBotMatch = useGameStore((state) => state.startBotMatch);
  const [showBonusModal, setShowBonusModal] = useState(false);


  const tokens = userData?.wallet?.popCoins ?? userData?.wallet?.credits ?? 245500;

  return (
    <div className="w-full space-y-4 select-none font-sans mb-6 text-white">
      
      {/* 🚀 QUICK GAME PROTOCOL LAUNCHER CAROUSEL (HINGLISH LEAN) */}
      <div className="w-full">
        <div className="flex items-center justify-between mb-2.5 px-1">
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-[#FFB6CC] animate-pulse" />
            <span className="text-xs font-black uppercase tracking-widest text-[#FFB6CC]">
              DIRECT GAME LAUNCHER — 13 PROTOCOLS
            </span>
          </div>
          <span className="text-[10px] font-mono text-[#8a7076] uppercase">1-TAP MEIN START KARO</span>
        </div>

        <div className="flex gap-2.5 sm:gap-3 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth touch-pan-x overscroll-x-contain">
          {ALL_PROTOCOLS.map((p) => {
            const Icon = p.icon;
            return (
              <button
                key={p.id}
                onClick={() => {
                  play("bet");
                  triggerHaptic("heavy");
                  startBotMatch(1, p.id);
                  router.push(`/arena?protocol=${p.id}`);
                }}
                className="group relative shrink-0 w-32 sm:w-36 h-22 sm:h-24 rounded-2xl bg-[#0d0b0e]/90 border border-[#FFB6CC]/20 hover:border-[#FFB6CC]/50 p-2.5 sm:p-3 flex flex-col justify-between items-start cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,182,204,0.15)] active:scale-95 text-left overflow-hidden"
              >
                {/* Background Image Thumbnail */}
                <img
                  src={p.img}
                  alt={p.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:opacity-45 group-hover:scale-110 transition-all duration-500 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080508] via-[#080508]/60 to-transparent pointer-events-none" />

                <div className="relative z-10 w-full flex items-center justify-between">
                  <div className="p-1 sm:p-1.5 rounded-lg bg-[#FFB6CC]/20 text-[#FFB6CC] border border-[#FFB6CC]/30 backdrop-blur-md">
                    <Icon size={14} className="sm:w-4 sm:h-4" />
                  </div>
                  <Play size={12} className="text-white/60 group-hover:text-[#FFB6CC] group-hover:translate-x-0.5 transition-all" />
                </div>
                <div className="relative z-10">
                  <h4 className="text-[11px] sm:text-xs font-black text-white group-hover:text-[#FFB6CC] transition-colors font-orbitron truncate max-w-[110px]">
                    {p.name}
                  </h4>
                  <span className="text-[8px] sm:text-[9px] font-mono text-[#8a7076] group-hover:text-[#FFB6CC]/90 block">
                    BO3 Series Match
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 👑 BRAND AMBASSADOR HERO STRIP: NAINA SINGH (@NONABERRRY) (HINGLISH) */}
      <ParallaxHero imageSrc="/images/casino (1).jpg" height="h-auto md:h-auto" className="p-3.5 sm:p-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 relative z-20 w-full">
          <div className="flex items-center gap-3 sm:gap-4 z-10 w-full sm:flex-1 min-w-0">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#1a1214]/90 p-0.5 shadow-[0_0_20px_rgba(255,182,204,0.2)] shrink-0 overflow-hidden border border-[#FFB6CC]/40 backdrop-blur-md">
              <img src="/avatars/assassin_1.jpg" alt="Naina Singh" className="w-full h-full object-cover rounded-[14px]" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-[#FFB6CC]/20 text-[#FFB6CC] border border-[#FFB6CC]/35 shrink-0 backdrop-blur-md">
                  BRAND AMBASSADOR
                </span>
                <span className="text-[10px] font-mono text-[#FFB6CC]/80 font-bold">@NONABERRRY</span>
              </div>
              <h2 className="text-sm sm:text-lg font-black text-white tracking-tight mt-1 leading-snug font-orbitron drop-shadow-md">
                NAINA SINGH — <span className="text-[#FFB6CC]">FAMOUS SOCIETY QUEEN</span>
              </h2>
              <p className="text-[10px] sm:text-xs font-mono text-[#8a7076] mt-0.5 leading-tight drop-shadow-sm">
                {isEn
                  ? "Follow @nonaberrry on Instagram and win 100,000 PopCoin drops!"
                  : "Instagram par @nonaberrry ko follow karo aur 100,000 PopCoin drops jeeto!"}
              </p>

            </div>
          </div>

          <a
            href="https://instagram.com/nonaberrry"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              play("win");
              triggerHaptic("heavy");
            }}
            className="w-full sm:w-auto bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-[11px] sm:text-xs px-4 py-2.5 sm:py-3 rounded-xl shadow-[0_0_20px_rgba(255,182,204,0.3)] transition-all hover:scale-105 flex items-center justify-center gap-2 cursor-pointer shrink-0 font-orbitron"
          >
            <span>{isEn ? "FOLLOW @NONABERRRY ON IG" : "@NONABERRRY ON IG FOLLOW KARO"}</span>
          </a>
        </div>
      </ParallaxHero>

      {/* 🎁 DAILY BONUS BANNER */}
      <div className="relative w-full bg-[#0d0b0e]/95 border-2 border-[#FFB6CC]/35 p-4 sm:p-5 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl overflow-hidden">
        
        {/* Subtle background glow */}
        <div className="absolute right-0 top-0 w-64 h-full bg-gradient-to-l from-[#FFB6CC]/08 to-transparent pointer-events-none" />

        {/* Left Side: Callout text */}
        <div className="flex items-center gap-3 sm:gap-3.5 z-10 w-full sm:flex-1 min-w-0">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#FFB6CC]/15 flex items-center justify-center text-[#FFB6CC] font-black shrink-0 border border-[#FFB6CC]/35 shadow-[0_0_15px_rgba(255,182,204,0.2)]">
            <Gift size={20} className="sm:w-6 sm:h-6 animate-bounce text-[#FFB6CC]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-[#FFB6CC]/10 text-[#FFB6CC] border border-[#FFB6CC]/25 shrink-0">
                FAMOUS SOCIETY DROP
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono text-[#8a7076]">{isEn ? "DAILY REWARD" : "DAILY INAM"}</span>
            </div>
            <h2 className="text-sm sm:text-lg font-black text-white tracking-tight mt-0.5 leading-snug">
              LUCKY SPIN WHEEL — <span className="text-[#FFB6CC]">{isEn ? "WIN UP TO 50,000 POPS" : "50,000 POPS TAK JEETO"}</span>
            </h2>
          </div>
        </div>

        {/* Right Side: Quick Action Spin Button */}
        <div className="flex items-center gap-3 z-10 w-full sm:w-auto shrink-0 justify-end">
          <button
            onClick={() => {
              play("click");
              triggerHaptic("win");
              setShowBonusModal(true);
            }}
            className="w-full sm:w-auto bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-[11px] sm:text-xs px-4 py-2 sm:py-2.5 rounded-xl shadow-[0_0_15px_rgba(255,182,204,0.3)] transition-all hover:scale-105 flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCw size={15} className="animate-spin text-[#080508]" style={{ animationDuration: "6s" }} />
            <span>{isEn ? "SPIN WHEEL NOW" : "WHEEL SPIN KARO ABHI"}</span>
          </button>
        </div>

      </div>

      {/* WATCH AD EARN COINS COMPACT WIDGET */}
      <WatchAdWidget />

      {/* SPONSORED AD BANNER (HIDDEN FOR VIPs) */}
      <AdSenseBanner adSlot="dashboard_hero_slot" />

      <DailyBonusModal isOpen={showBonusModal} onClose={() => setShowBonusModal(false)} />


    </div>
  );
}
