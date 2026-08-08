"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  RotateCw, Gift, Crown, 
  Swords, Play, Zap, Coins, Spade, 
  ArrowUpRight, SplitSquareHorizontal, Layers, ShieldAlert, 
  Shuffle, EyeOff, ListOrdered, Grid, Sparkles, Target, Trophy, Flame,
  Instagram, Check, Edit3
} from "lucide-react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { toast } from "sonner";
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
  { id: "TEEN_PATTI",     name: "Teen Patti",       icon: Swords, img: "/images/casino (1).jpg", badge: "POPULAR", color: "text-[#FFB6CC]" },
  { id: "POKER",          name: "Texas Hold'em",    icon: Spade, img: "/images/casino (2).jpg", badge: "HIGH STAKES", color: "text-amber-400" },
  { id: "BLACKJACK",      name: "Blackjack 21",     icon: Crown, img: "/images/casino (3).jpg", badge: "ALGO 21", color: "text-indigo-400" },
  { id: "HI_LO",         name: "Hi-Lo Arcade",     icon: ArrowUpRight, img: "/images/casino (4).jpg", badge: "RAPID", color: "text-pink-400" },
  { id: "ANDAR_BAHAR",    name: "Andar Bahar",      icon: SplitSquareHorizontal, img: "/images/casino (5).jpg", badge: "50/50 ODDS", color: "text-emerald-400" },
  { id: "RUMMY",          name: "Indian Rummy",     icon: Layers, img: "/images/casino (6).jpg", badge: "MELDS", color: "text-purple-400" },
  { id: "BACCARAT",       name: "Baccarat 9",       icon: Coins, img: "/images/casino (7).jpg", badge: "WHALE", color: "text-yellow-300" },
  { id: "WAR",            name: "Casino War",       icon: ShieldAlert, img: "/images/casino (8).jpg", badge: "BRUTAL", color: "text-red-400" },
  { id: "CALL_BREAK",     name: "Call Break",       icon: Shuffle, img: "/images/casino (9).jpg", badge: "TRICKS", color: "text-sky-400" },
  { id: "BLUFF",          name: "Bluff Master",     icon: EyeOff, img: "/images/casino (10).jpg", badge: "DECEPTION", color: "text-orange-400" },
  { id: "SATTE_PE_SATTA", name: "Satte Pe Satta",   icon: ListOrdered, img: "/images/casino (11).jpg", badge: "CHAIN 7", color: "text-teal-300" },
  { id: "TEEN_DO_PAANCH", name: "Teen Do Paanch",   icon: Grid, img: "/images/casino (12).jpg", badge: "3-2-5", color: "text-violet-400" },
  { id: "BRIDGE",         name: "Contract Bridge", icon: Crown, img: "/images/casino (13).jpg", badge: "ELITE", color: "text-yellow-400" },
  { id: "TWENTY_EIGHT",   name: "28 Card Game",    icon: Target, img: "/images/casino (1).jpg", badge: "POINTS", color: "text-[#FFB6CC]" },
  { id: "HEARTS",         name: "Hearts",          icon: Flame, img: "/images/casino (2).jpg", badge: "MOON", color: "text-rose-400" },
  { id: "CASINO",         name: "Casino",          icon: Grid, img: "/images/casino (3).jpg", badge: "PAIRS", color: "text-cyan-400" },
  { id: "CRIBBAGE",       name: "Cribbage",        icon: Sparkles, img: "/images/casino (4).jpg", badge: "PEG 31", color: "text-amber-400" },
  { id: "BIG_TWO",        name: "Big Two",         icon: Crown, img: "/images/casino (5).jpg", badge: "DEUCES", color: "text-emerald-400" },
  { id: "SIXTY_SIX",      name: "Sixty-Six",       icon: Trophy, img: "/images/casino (6).jpg", badge: "66 PTS", color: "text-[#FFB6CC]" },
  { id: "SPITE_AND_MALICE", name: "Spite & Malice", icon: Swords, img: "/images/casino (7).jpg", badge: "WILD K", color: "text-violet-400" },
  { id: "CANASTA",        name: "Canasta",         icon: Layers, img: "/images/casino (8).jpg", badge: "108 CARDS", color: "text-pink-400" },
  { id: "EUCHRE",         name: "Euchre",          icon: ShieldAlert, img: "/images/casino (9).jpg", badge: "BOWERS", color: "text-blue-400" },
  { id: "GIN_RUMMY",      name: "Gin Rummy",       icon: Sparkles, img: "/images/casino (10).jpg", badge: "KNOCK", color: "text-[#FFB6CC]" },
];

export function DashboardHero() {
  const router = useRouter();
  const { userData, user, isVIP, isAdmin, addPoints } = useAuth() as any;
  const { play } = useSfx();
  const { language } = useLanguage();
  const isEn = language === "en";
  const startBotMatch = useGameStore((state) => state.startBotMatch);
  const [showBonusModal, setShowBonusModal] = useState(false);

  const [igInput, setIgInput] = useState(userData?.instagramHandle || "");
  const [isSavingIG, setIsSavingIG] = useState(false);
  const [isEditingIG, setIsEditingIG] = useState(false);

  const tokens = userData?.wallet?.popCoins ?? userData?.wallet?.credits ?? 245500;
  const defeatedAgents = userData?.defeatedAgents || [];
  const level = Math.max(1, Math.min(50, defeatedAgents.length + 1));
  const userAvatar = userData?.avatar || "/agents/agent (1).jpg";
  const username = userData?.username || userData?.handle || "Operative";
  const boundIG = userData?.instagramHandle;

  const handleSaveInstagramHandle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!igInput.trim()) return;

    triggerHaptic("heavy");
    setIsSavingIG(true);
    const cleanHandle = igInput.replace("@", "").trim();

    try {
      if (user?.uid) {
        const userRef = doc(db, "users", user.uid);
        await updateDoc(userRef, { instagramHandle: cleanHandle });
      }
      if (addPoints && !boundIG) {
        await addPoints(5000);
      }
      play("win");
      triggerHaptic("win");
      toast.success("INSTAGRAM HANDLE BOUND!", {
        description: `@${cleanHandle} linked! +5,000 PopCoins reward added to your wallet!`,
      });
      setIsEditingIG(false);
    } catch {
      toast.error("LINKING FAILED", { description: "Handshake error. Try again!" });
    } finally {
      setIsSavingIG(false);
    }
  };

  return (
    <div className="w-full space-y-4 select-none font-sans mb-6 text-white">
      
      {/* 📱 MOBILE OPERATIVE GAME HUD HEADER (COMPACT TACTICAL STATUS BAR) */}
      <div className="lg:hidden w-full bg-[#0d0b0e]/95 border border-[#FFB6CC]/30 p-3.5 rounded-2xl shadow-[0_0_20px_rgba(255,182,204,0.12)] relative overflow-hidden backdrop-blur-xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFB6CC]/08 blur-2xl pointer-events-none" />
        
        <div className="flex items-center justify-between gap-3 relative z-10">
          {/* Avatar & Level Progress */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative shrink-0">
              <div className="w-12 h-12 rounded-xl border border-[#FFB6CC]/40 bg-[#1a1214] overflow-hidden p-0.5 shadow-[0_0_12px_rgba(255,182,204,0.3)]">
                <img src={userAvatar} alt="avatar" className="w-full h-full object-cover rounded-lg" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-[#FFB6CC] text-[#080508] font-mono font-black text-[8px] px-1.5 py-0.5 rounded-md shadow-md">
                L{level}
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-black text-white font-orbitron truncate">{username}</span>
                {isVIP && (
                  <span className="text-[8px] font-mono font-bold px-1.5 py-0.2 rounded bg-[#FFB6CC]/20 text-[#FFB6CC] border border-[#FFB6CC]/40 shrink-0">
                    VIP
                  </span>
                )}
              </div>
              <div className="text-[9px] font-mono text-[#8a7076] truncate mt-0.5">
                {level <= 10 ? "Mumbai Operative" : level <= 20 ? "Delhi Fixer" : level <= 30 ? "Goa High Roller" : level <= 40 ? "Tech Architect" : "Kolkata Sovereign"}
              </div>
            </div>
          </div>

          {/* Quick PopCoins Badge & Daily Bonus Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5 bg-[#1a1214] border border-[#FFB6CC]/35 px-2.5 py-1 rounded-xl">
              <span className="w-4 h-4 rounded-full bg-[#FFB6CC] text-[#080508] font-black text-[9px] flex items-center justify-center">₮</span>
              <span className="text-xs font-black font-mono text-white">{tokens.toLocaleString()}</span>
            </div>

            <button
              onClick={() => {
                play("click");
                triggerHaptic("win");
                setShowBonusModal(true);
              }}
              className="w-9 h-9 rounded-xl bg-[#FFB6CC] text-[#080508] flex items-center justify-center shadow-[0_0_12px_rgba(255,182,204,0.4)] active:scale-95 transition-transform cursor-pointer"
              title="Daily Spin Drop"
            >
              <Gift size={16} className="animate-bounce" />
            </button>
          </div>
        </div>

        {/* Level XP Progress Bar */}
        <div className="mt-2.5 pt-2 border-t border-[#FFB6CC]/15 flex items-center justify-between gap-3 text-[9px] font-mono">
          <span className="text-[#8a7076] uppercase font-bold">TAKEOVER PROGRESS</span>
          <div className="flex-1 h-1.5 bg-[#080508] rounded-full overflow-hidden border border-[#FFB6CC]/20">
            <div
              className="h-full bg-gradient-to-r from-[#c9839a] to-[#FFB6CC] shadow-[0_0_8px_rgba(255,182,204,0.8)]"
              style={{ width: `${Math.max(5, Math.min(100, Math.floor((defeatedAgents.length / 50) * 100)))}%` }}
            />
          </div>
          <span className="text-[#FFB6CC] font-bold">{Math.min(100, Math.floor((defeatedAgents.length / 50) * 100))}%</span>
        </div>
      </div>

      {/* 🚀 QUICK GAME PROTOCOL LAUNCHER CAROUSEL (GAMIFIED MOBILE MATRIX) */}
      <div className="w-full">
        <div className="flex items-center justify-between mb-2.5 px-1">
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-[#FFB6CC] animate-pulse" />
            <span className="text-xs font-black uppercase tracking-widest text-[#FFB6CC] font-orbitron">
              GAME PROTOCOL MATRIX
            </span>
          </div>
          <span className="text-[10px] font-mono text-[#FFB6CC]/70 font-bold uppercase">1-TAP ARENA</span>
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
                  startBotMatch(level, p.id);
                  router.push(`/arena?protocol=${p.id}`);
                }}
                className="group relative shrink-0 w-36 sm:w-40 h-26 sm:h-28 rounded-2xl bg-[#0d0b0e]/95 border border-[#FFB6CC]/25 hover:border-[#FFB6CC]/60 p-3 flex flex-col justify-between items-start cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,182,204,0.2)] active:scale-95 text-left overflow-hidden [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]"
              >
                {/* Background Image Thumbnail */}
                <img
                  src={p.img}
                  alt={p.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-55 group-hover:scale-110 transition-all duration-500 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080508] via-[#080508]/60 to-transparent pointer-events-none" />

                <div className="relative z-10 w-full flex items-center justify-between">
                  <div className="p-1.5 rounded-lg bg-[#FFB6CC]/20 text-[#FFB6CC] border border-[#FFB6CC]/35 backdrop-blur-md">
                    <Icon size={14} />
                  </div>
                  <span className="text-[8px] font-mono font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider bg-[#080508]/80 text-[#FFB6CC] border border-[#FFB6CC]/30">
                    {p.badge}
                  </span>
                </div>

                <div className="relative z-10 w-full mt-auto">
                  <h4 className="text-xs font-black text-white group-hover:text-[#FFB6CC] transition-colors font-orbitron truncate">
                    {p.name}
                  </h4>
                  <div className="flex items-center justify-between text-[9px] font-mono text-[#8a7076] group-hover:text-[#FFB6CC]/90 mt-0.5">
                    <span>BO3 Series</span>
                    <Play size={10} className="text-[#FFB6CC]" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 👑 BRAND AMBASSADOR HERO STRIP: NAINA SINGH (@NONABERRRY) */}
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

      {/* 📸 INSTAGRAM HANDLE CONNECT CARD (EASY FRIEND PLAY & BONUS) */}
      <div className="relative w-full bg-[#0d0b0e]/95 border-2 border-[#FFB6CC]/40 p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_0_25px_rgba(255,182,204,0.12)] overflow-hidden backdrop-blur-xl">
        <div className="flex items-center gap-3.5 z-10 w-full sm:flex-1 min-w-0">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#1a1214] border border-[#FFB6CC]/40 flex items-center justify-center text-[#FFB6CC] font-black shrink-0 shadow-[0_0_15px_rgba(255,182,204,0.25)]">
            <Instagram size={24} className="text-[#FFB6CC]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-[#FFB6CC]/20 text-[#FFB6CC] border border-[#FFB6CC]/35 shrink-0">
                PLAY WITH FRIENDS
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1">
                <Sparkles size={11} /> +5,000 POPCOINS BONUS
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-black text-white tracking-tight font-orbitron">
              {boundIG && !isEditingIG ? (
                <span>INSTAGRAM LINKED: <span className="text-[#FFB6CC]">@{boundIG}</span></span>
              ) : (
                <span>LINK INSTAGRAM HANDLE — <span className="text-[#FFB6CC]">PLAY WITH FRIENDS</span></span>
              )}
            </h3>
            <p className="text-[10px] sm:text-xs font-mono text-[#8a7076] mt-0.5">
              {boundIG && !isEditingIG 
                ? "Your Instagram handle is connected. Friends can challenge you to direct match wagers!"
                : "Enter your Instagram username to accept match wagers & receive +5,000 PopCoins instantly."}
            </p>
          </div>
        </div>

        {/* Action / Form */}
        <div className="z-10 w-full sm:w-auto shrink-0">
          {boundIG && !isEditingIG ? (
            <button
              onClick={() => setIsEditingIG(true)}
              className="w-full sm:w-auto bg-[#1a1214] hover:bg-[#251b20] border border-[#FFB6CC]/40 text-[#FFB6CC] font-black text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer font-orbitron flex items-center justify-center gap-1.5"
            >
              <Edit3 size={14} /> EDIT HANDLE
            </button>
          ) : (
            <form onSubmit={handleSaveInstagramHandle} className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-48">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#FFB6CC] font-mono font-bold text-xs">@</span>
                <input
                  type="text"
                  required
                  placeholder="your_handle"
                  value={igInput}
                  onChange={(e) => setIgInput(e.target.value)}
                  className="w-full pl-7 pr-3 py-2 bg-[#080508] border border-[#FFB6CC]/40 text-white font-mono text-xs rounded-xl focus:border-[#FFB6CC] outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={isSavingIG}
                className="bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs px-4 py-2 rounded-xl shadow-[0_0_15px_rgba(255,182,204,0.35)] transition-transform active:scale-95 cursor-pointer font-orbitron whitespace-nowrap shrink-0"
              >
                {isSavingIG ? "SAVING..." : "LINK (+5K POPS)"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* 🎁 DAILY BONUS BANNER */}
      <div className="relative w-full bg-[#0d0b0e]/95 border-2 border-[#FFB6CC]/35 p-4 sm:p-5 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-full bg-gradient-to-l from-[#FFB6CC]/08 to-transparent pointer-events-none" />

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

        <div className="flex items-center gap-3 z-10 w-full sm:w-auto shrink-0 justify-end">
          <button
            onClick={() => {
              play("click");
              triggerHaptic("win");
              setShowBonusModal(true);
            }}
            className="w-full sm:w-auto bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-[11px] sm:text-xs px-4 py-2 sm:py-2.5 rounded-xl shadow-[0_0_15px_rgba(255,182,204,0.3)] transition-all hover:scale-105 flex items-center justify-center gap-2 cursor-pointer font-orbitron"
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

