"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  RotateCw, Gift, Crown,
  Swords, Play, Zap, Coins, Spade,
  ArrowUpRight, SplitSquareHorizontal, Layers, ShieldAlert,
  Shuffle, EyeOff, ListOrdered, Grid, Sparkles, Target, Trophy, Flame,
  Instagram, Check, Edit3, Gamepad2, Users, BookOpen
} from "lucide-react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { toast } from "sonner";
import { useAuth } from "@/lib/context/auth-context";
import { useGameStore } from "@/store/gameStore";
import { DailyBonusModal } from "@/components/game/DailyBonusModal";
import { WatchAdWidget } from "@/components/game/WatchAdWidget";
import RoomLobbyModal from "@/components/game/RoomLobbyModal";
import { HowToPlayModal } from "@/components/game/HowToPlayModal";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { useLanguage } from "@/lib/context/language-context";
import { ParallaxHero } from "@/components/ui/parallax-hero";
import { AdSenseBanner } from "@/components/ui/adsense-banner";
import { cn } from "@/lib/utils";

const ALL_PROTOCOLS = [
  { id: "TEEN_PATTI",     name: "Teen Patti",       icon: Swords, img: "/images/casino (1).jpg", badge: "POPULAR", category: "popular", color: "text-[#FFB6CC]" },
  { id: "POKER",          name: "Texas Hold'em",    icon: Spade, img: "/images/casino (2).jpg", badge: "HIGH STAKES", category: "popular", color: "text-amber-400" },
  { id: "BLACKJACK",      name: "Blackjack 21",     icon: Crown, img: "/images/casino (3).jpg", badge: "ALGO 21", category: "popular", color: "text-indigo-400" },
  { id: "HI_LO",         name: "Hi-Lo Arcade",     icon: ArrowUpRight, img: "/images/casino (4).jpg", badge: "RAPID", category: "popular", color: "text-pink-400" },
  { id: "ANDAR_BAHAR",    name: "Andar Bahar",      icon: SplitSquareHorizontal, img: "/images/casino (5).jpg", badge: "50/50 ODDS", category: "casino", color: "text-emerald-400" },
  { id: "RUMMY",          name: "Indian Rummy",     icon: Layers, img: "/images/casino (6).jpg", badge: "MELDS", category: "popular", color: "text-purple-400" },
  { id: "BACCARAT",       name: "Baccarat 9",       icon: Coins, img: "/images/casino (7).jpg", badge: "WHALE", category: "casino", color: "text-yellow-300" },
  { id: "WAR",            name: "Casino War",       icon: ShieldAlert, img: "/images/casino (8).jpg", badge: "BRUTAL", category: "casino", color: "text-red-400" },
  { id: "CALL_BREAK",     name: "Call Break",       icon: Shuffle, img: "/images/casino (9).jpg", badge: "TRICKS", category: "tricks", color: "text-sky-400" },
  { id: "BLUFF",          name: "Bluff Master",     icon: EyeOff, img: "/images/casino (10).jpg", badge: "DECEPTION", category: "melds", color: "text-orange-400" },
  { id: "SATTE_PE_SATTA", name: "Satte Pe Satta",   icon: ListOrdered, img: "/images/casino (11).jpg", badge: "CHAIN 7", category: "casino", color: "text-teal-300" },
  { id: "TEEN_DO_PAANCH", name: "Teen Do Paanch",   icon: Grid, img: "/images/casino (12).jpg", badge: "3-2-5", category: "tricks", color: "text-violet-400" },
  { id: "BRIDGE",         name: "Contract Bridge", icon: Crown, img: "/images/casino (13).jpg", badge: "ELITE", category: "tricks", color: "text-yellow-400" },
  { id: "TWENTY_EIGHT",   name: "28 Card Game",    icon: Target, img: "/images/casino (14).jpg", badge: "POINTS", category: "tricks", color: "text-[#FFB6CC]" },
  { id: "HEARTS",         name: "Hearts",          icon: Flame, img: "/images/casino (15).jpg", badge: "MOON", category: "tricks", color: "text-rose-400" },
  { id: "CASINO",         name: "Casino",          icon: Grid, img: "/images/casino (16).jpg", badge: "PAIRS", category: "casino", color: "text-cyan-400" },
  { id: "CRIBBAGE",       name: "Cribbage",        icon: Sparkles, img: "/images/casino (17).jpg", badge: "PEG 31", category: "melds", color: "text-amber-400" },
  { id: "BIG_TWO",        name: "Big Two",         icon: Crown, img: "/images/casino (18).jpg", badge: "DEUCES", category: "melds", color: "text-emerald-400" },
  { id: "SIXTY_SIX",      name: "Sixty-Six",       icon: Trophy, img: "/images/casino (19).jpg", badge: "66 PTS", category: "casino", color: "text-[#FFB6CC]" },
  { id: "SPITE_AND_MALICE", name: "Spite & Malice", icon: Swords, img: "/images/casino (20).jpg", badge: "WILD K", category: "melds", color: "text-violet-400" },
  { id: "CANASTA",        name: "Canasta",         icon: Layers, img: "/images/casino (21).jpg", badge: "108 CARDS", category: "melds", color: "text-pink-400" },
  { id: "EUCHRE",         name: "Euchre",          icon: ShieldAlert, img: "/images/casino (22).jpg", badge: "BOWERS", category: "tricks", color: "text-blue-400" },
  { id: "GIN_RUMMY",      name: "Gin Rummy",       icon: Sparkles, img: "/images/casino (23).jpg", badge: "KNOCK", category: "melds", color: "text-[#FFB6CC]" },
];

export function DashboardHero() {
  const router = useRouter();
  const { userData, user, isVIP, isAdmin, addPoints } = useAuth() as any;
  const { play } = useSfx();
  const { language } = useLanguage();
  const isEn = language === "en";
  const startBotMatch = useGameStore((state) => state.startBotMatch);
  const createPvPRoom = useGameStore((state: any) => state.createPvPRoom);
  const joinPvPRoom = useGameStore((state: any) => state.joinPvPRoom);
  const [showBonusModal, setShowBonusModal] = useState(false);
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
  const [howToPlayGameId, setHowToPlayGameId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");

  const filteredProtocols = activeCategory === "ALL"
    ? ALL_PROTOCOLS
    : ALL_PROTOCOLS.filter(p => p.category === activeCategory);

  const CATEGORIES = [
    { id: "ALL", label: "ALL GAMES (23)", icon: Gamepad2 },
    { id: "popular", label: "🔥 HOT PICKS", icon: Flame },
    { id: "tricks", label: "♠ TRICK-TAKING", icon: Swords },
    { id: "casino", label: "🎰 CASINO TABLES", icon: Coins },
    { id: "melds", label: "🃏 MELDS & SETS", icon: Layers },
  ];

  const handleInviteFriend = async (gameId: string) => {
    play("click");
    triggerHaptic("heavy");
    if (createPvPRoom) {
      const res = await createPvPRoom(gameId, "beach");
      if (res?.code) {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(res.code);
        }
        toast.success("PVP ROOM CREATED!", {
          description: `6-Digit Code: ${res.code} copied to clipboard! Share with your friend to play!`,
        });
        setIsRoomModalOpen(true);
      }
    }
  };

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

      {/* 🎰 CATEGORIZED CASINO GAME MATRIX (ZERO HORIZONTAL SCROLL) */}
      <div className="w-full bg-[#0d0b0e]/95 border-2 border-[#FFB6CC]/30 p-4 sm:p-6 shadow-[0_0_30px_rgba(255,182,204,0.12)] backdrop-blur-xl relative overflow-hidden [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)] mb-6">

        {/* Header & Category Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FFB6CC]/15 border border-[#FFB6CC]/40 flex items-center justify-center text-[#FFB6CC]">
              <Gamepad2 size={20} />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black uppercase text-white tracking-wider font-orbitron">
                CASINO GAME PROTOCOLS <span className="text-[#FFB6CC]">(23 GAMES)</span>
              </h3>
              <p className="text-[10px] font-mono text-[#8a7076]">
                Instant 1-Tap Play • Live Arena & PvP Rooms • Best of 3 Series
              </p>
            </div>
          </div>

          {/* Filter Pills Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {CATEGORIES.map((cat) => {
              const CatIcon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    play("click");
                    triggerHaptic("tap");
                    setActiveCategory(cat.id);
                  }}
                  className={cn(
                    "px-3 py-1.5 text-[10px] font-mono font-black uppercase tracking-wider transition-all duration-300 cursor-pointer shrink-0 flex items-center gap-1.5 rounded-full border",
                    isActive
                      ? "bg-[#FFB6CC] text-[#080508] border-[#FFB6CC] shadow-[0_0_12px_rgba(255,182,204,0.6)] scale-105"
                      : "bg-black/60 text-[#8a7076] border-white/10 hover:border-[#FFB6CC]/40 hover:text-white"
                  )}
                >
                  <CatIcon size={12} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Vertical Responsive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-4.5">
          {filteredProtocols.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.id}
                className="group relative w-full aspect-[3/4] bg-[#080508] border-2 border-[#FFB6CC]/20 hover:border-[#FFB6CC] p-3 flex flex-col justify-between items-start transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_0_25px_rgba(255,182,204,0.35)] text-left overflow-hidden rounded-2xl"
              >
                {/* Background Image Artwork */}
                <img
                  src={p.img}
                  alt={p.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:opacity-85 group-hover:scale-110 transition-all duration-500 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080508] via-[#080508]/45 to-transparent pointer-events-none" />

                {/* Top Badge & Icon */}
                <div className="relative z-10 w-full flex items-center justify-between">
                  <div className="p-1.5 rounded-lg bg-[#080508]/85 text-[#FFB6CC] border border-[#FFB6CC]/40 backdrop-blur-md shadow-md">
                    <Icon size={16} />
                  </div>
                  <span className="text-[8px] font-mono font-black px-2 py-0.5 rounded-full uppercase tracking-wider bg-[#FFB6CC] text-[#080508] shadow-[0_0_8px_rgba(255,182,204,0.7)]">
                    {p.badge}
                  </span>
                </div>

                {/* Bottom Game Title & Action Buttons */}
                <div className="relative z-10 w-full mt-auto pt-1.5 space-y-1.5">
                  <h4 className="text-xs sm:text-sm font-black text-white group-hover:text-[#FFB6CC] transition-colors font-orbitron truncate tracking-wide leading-tight">
                    {p.name}
                  </h4>
                  
                  {/* Primary 1-Tap Play Action */}
                  <button
                    type="button"
                    onClick={() => {
                      play("bet");
                      triggerHaptic("heavy");
                      startBotMatch(level, p.id);
                      router.push(`/arena?protocol=${p.id}`);
                    }}
                    className="w-full py-1.5 px-2 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-[10px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-[0_0_10px_rgba(255,182,204,0.6)] active:scale-95 font-orbitron cursor-pointer rounded-lg"
                  >
                    <Play size={11} className="fill-[#080508]" /> PLAY
                  </button>

                  {/* Dual Secondary Actions: How to Play & Invite */}
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        play("click");
                        triggerHaptic("tap");
                        setHowToPlayGameId(p.id);
                      }}
                      className="py-1 px-1 bg-[#1a1214]/90 hover:bg-[#251a1e] text-[#FFB6CC] border border-[#FFB6CC]/40 hover:border-[#FFB6CC] font-black text-[8px] sm:text-[9px] uppercase tracking-wider flex items-center justify-center gap-1 transition-all active:scale-95 font-orbitron cursor-pointer rounded-lg backdrop-blur-md"
                    >
                      <BookOpen size={10} /> HOW TO
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleInviteFriend(p.id);
                      }}
                      className="py-1 px-1 bg-[#080508]/90 hover:bg-[#1a1214] text-[#8a7076] hover:text-white border border-white/15 hover:border-[#FFB6CC]/40 font-black text-[8px] sm:text-[9px] uppercase tracking-wider flex items-center justify-center gap-1 transition-all active:scale-95 font-orbitron cursor-pointer rounded-lg backdrop-blur-md"
                    >
                      <Users size={10} /> INVITE
                    </button>
                  </div>
                </div>
              </div>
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

      {/* 🎯 DAILY SYNDICATE MISSIONS CHECKLIST */}
      <div className="w-full bg-[#0d0b0e]/95 border-2 border-[#FFB6CC]/30 p-4 sm:p-5 rounded-xl shadow-xl backdrop-blur-xl mb-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3.5">
          <div className="flex items-center gap-2">
            <Target size={18} className="text-[#FFB6CC] animate-pulse" />
            <h3 className="text-xs sm:text-sm font-black uppercase text-white tracking-widest font-orbitron">
              DAILY SYNDICATE MISSIONS
            </h3>
          </div>
          <span className="text-[9px] font-mono text-[#FFB6CC] bg-[#FFB6CC]/10 px-2 py-0.5 rounded border border-[#FFB6CC]/20">
            RESETS IN 24H
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Mission 1 */}
          <div className="bg-black/60 border border-white/10 p-3 rounded-lg flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center text-[9px] font-mono text-[#8a7076] uppercase mb-1">
                <span>BOUNTY #1</span>
                <span className="text-yellow-400 font-bold">+5,000 POPS</span>
              </div>
              <p className="text-xs font-bold text-white mb-2 leading-tight">
                Win 2 Table Matches ({(userData?.reputation?.successfulDeployments || 0)}/2)
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden border border-white/10">
                <div className="h-full bg-[#FFB6CC]" style={{ width: `${Math.min(100, (((userData?.reputation?.successfulDeployments || 0) / 2) * 100))}%` }} />
              </div>
              <button
                disabled={(userData?.reputation?.successfulDeployments || 0) < 2}
                onClick={async () => {
                  if ((userData?.reputation?.successfulDeployments || 0) < 2) {
                    toast.error("MISSION LOCKED", { description: "You must win at least 2 table matches first!" });
                    return;
                  }
                  play("win");
                  triggerHaptic("win");
                  await addPoints?.(5000);
                  toast.success("MISSION BOUNTY CLAIMED!", { description: "+5,000 PopCoins credited!" });
                }}
                className={cn(
                  "w-full py-1 text-[9px] font-mono font-black uppercase rounded transition-all",
                  (userData?.reputation?.successfulDeployments || 0) >= 2
                    ? "bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] cursor-pointer shadow-[0_0_10px_rgba(255,182,204,0.4)]"
                    : "bg-neutral-800/60 text-neutral-500 cursor-not-allowed border border-white/5"
                )}
              >
                {(userData?.reputation?.successfulDeployments || 0) >= 2 ? "CLAIM +5,000" : "LOCKED (PLAY 2 MATCHES)"}
              </button>
            </div>
          </div>

          {/* Mission 2 */}
          <div className="bg-black/60 border border-white/10 p-3 rounded-lg flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center text-[9px] font-mono text-[#8a7076] uppercase mb-1">
                <span>BOUNTY #2</span>
                <span className="text-yellow-400 font-bold">+7,500 POPS</span>
              </div>
              <p className="text-xs font-bold text-white mb-2 leading-tight">
                Win 5 Table Matches ({(userData?.reputation?.successfulDeployments || 0)}/5)
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden border border-white/10">
                <div className="h-full bg-cyan-400" style={{ width: `${Math.min(100, (((userData?.reputation?.successfulDeployments || 0) / 5) * 100))}%` }} />
              </div>
              <button
                disabled={(userData?.reputation?.successfulDeployments || 0) < 5}
                onClick={async () => {
                  if ((userData?.reputation?.successfulDeployments || 0) < 5) {
                    toast.error("MISSION LOCKED", { description: "You must win at least 5 table matches first!" });
                    return;
                  }
                  play("win");
                  triggerHaptic("win");
                  await addPoints?.(7500);
                  toast.success("MISSION BOUNTY CLAIMED!", { description: "+7,500 PopCoins credited!" });
                }}
                className={cn(
                  "w-full py-1 text-[9px] font-mono font-black uppercase rounded transition-all",
                  (userData?.reputation?.successfulDeployments || 0) >= 5
                    ? "bg-cyan-400 hover:bg-cyan-300 text-[#080508] cursor-pointer shadow-[0_0_10px_rgba(34,211,238,0.4)]"
                    : "bg-neutral-800/60 text-neutral-500 cursor-not-allowed border border-white/5"
                )}
              >
                {(userData?.reputation?.successfulDeployments || 0) >= 5 ? "CLAIM +7,500" : "LOCKED (PLAY 5 MATCHES)"}
              </button>
            </div>
          </div>

          {/* Mission 3 */}
          <div className="bg-black/60 border border-white/10 p-3 rounded-lg flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center text-[9px] font-mono text-[#8a7076] uppercase mb-1">
                <span>BOUNTY #3</span>
                <span className="text-yellow-400 font-bold">+10,000 POPS</span>
              </div>
              <p className="text-xs font-bold text-white mb-2 leading-tight">
                Defeat a Hit List Boss ({defeatedAgents.length}/1)
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden border border-white/10">
                <div className="h-full bg-yellow-400" style={{ width: `${defeatedAgents.length > 0 ? 100 : 0}%` }} />
              </div>
              <button
                disabled={defeatedAgents.length < 1}
                onClick={async () => {
                  if (defeatedAgents.length < 1) {
                    toast.error("MISSION LOCKED", { description: "Defeat a boss in the Hit List first!" });
                    return;
                  }
                  play("win");
                  triggerHaptic("win");
                  await addPoints?.(10000);
                  toast.success("MISSION BOUNTY CLAIMED!", { description: "+10,000 PopCoins credited!" });
                }}
                className={cn(
                  "w-full py-1 text-[9px] font-mono font-black uppercase rounded transition-all",
                  defeatedAgents.length >= 1
                    ? "bg-yellow-400 hover:bg-yellow-300 text-[#080508] cursor-pointer shadow-[0_0_10px_rgba(250,204,21,0.4)]"
                    : "bg-neutral-800/60 text-neutral-500 cursor-not-allowed border border-white/5"
                )}
              >
                {defeatedAgents.length >= 1 ? "CLAIM +10,000" : "LOCKED (DEFEAT BOSS)"}
              </button>
            </div>
          </div>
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
      <WatchAdWidget onCoinsEarned={(amount) => addPoints?.(amount)} />

      {/* SPONSORED AD BANNER (HIDDEN FOR VIPs) */}
      <AdSenseBanner adSlot="dashboard_hero_slot" />

      <DailyBonusModal isOpen={showBonusModal} onClose={() => setShowBonusModal(false)} />
      <RoomLobbyModal isOpen={isRoomModalOpen} onClose={() => setIsRoomModalOpen(false)} onCreateRoom={createPvPRoom} onJoinRoom={joinPvPRoom} />
      <HowToPlayModal isOpen={Boolean(howToPlayGameId)} onClose={() => setHowToPlayGameId(null)} initialProtocol={howToPlayGameId || "TEEN_PATTI"} />
    </div>
  );
}

