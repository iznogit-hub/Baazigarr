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
  { id: "TEEN_PATTI",     name: "Threefold Pact (Teen Patti)", icon: Swords, img: "/images/casino (1).jpg", badge: "POPULAR", category: "popular", color: "text-[#FCEE0A]" },
  { id: "POKER",          name: "Abyssal River (Poker)",       icon: Spade, img: "/images/casino (2).jpg", badge: "HIGH STAKES", category: "popular", color: "text-[#00F0FF]" },
  { id: "BLACKJACK",      name: "21st Execution (Blackjack)",  icon: Crown, img: "/images/casino (3).jpg", badge: "ALGO 21", category: "popular", color: "text-[#FCEE0A]" },
  { id: "HI_LO",         name: "Ascendant's Fall (Hi-Lo)",    icon: ArrowUpRight, img: "/images/casino (4).jpg", badge: "RAPID", category: "popular", color: "text-[#FF2A4D]" },
  { id: "ANDAR_BAHAR",    name: "Within & Without (Andar)",    icon: SplitSquareHorizontal, img: "/images/casino (5).jpg", badge: "50/50 ODDS", category: "casino", color: "text-[#39FF14]" },
  { id: "RUMMY",          name: "13-Card Ritual (Rummy)",      icon: Layers, img: "/images/casino (6).jpg", badge: "MELDS", category: "popular", color: "text-[#00F0FF]" },
  { id: "BACCARAT",       name: "Banker's Toll (Baccarat)",    icon: Coins, img: "/images/casino (7).jpg", badge: "WHALE", category: "casino", color: "text-[#FCEE0A]" },
  { id: "WAR",            name: "Total War (War Duel)",        icon: ShieldAlert, img: "/images/casino (8).jpg", badge: "BRUTAL", category: "casino", color: "text-[#FF2A4D]" },
  { id: "CALL_BREAK",     name: "Spade's Requiem (Call Break)",icon: Shuffle, img: "/images/casino (9).jpg", badge: "TRICKS", category: "tricks", color: "text-[#00F0FF]" },
  { id: "BLUFF",          name: "Liar's Paradox (Bluff)",      icon: EyeOff, img: "/images/casino (10).jpg", badge: "DECEPTION", category: "melds", color: "text-[#FF7700]" },
  { id: "SATTE_PE_SATTA", name: "Seventh Seal (Satte Pe Satta)",icon: ListOrdered, img: "/images/casino (11).jpg", badge: "CHAIN 7", category: "casino", color: "text-[#39FF14]" },
  { id: "TEEN_DO_PAANCH", name: "3-2-5 Tribunal",             icon: Grid, img: "/images/casino (12).jpg", badge: "3-2-5", category: "tricks", color: "text-[#00F0FF]" },
  { id: "BRIDGE",         name: "Void Bridge (Bridge)",        icon: Crown, img: "/images/casino (13).jpg", badge: "ELITE", category: "tricks", color: "text-[#FCEE0A]" },
  { id: "TWENTY_EIGHT",   name: "28th Sigil (Twenty-Eight)",   icon: Target, img: "/images/casino (14).jpg", badge: "POINTS", category: "tricks", color: "text-[#FCEE0A]" },
  { id: "HEARTS",         name: "Broken Heart (Hearts)",       icon: Flame, img: "/images/casino (15).jpg", badge: "MOON", category: "tricks", color: "text-[#FF2A4D]" },
  { id: "CASINO",         name: "Scavenger's Catch (Casino)",  icon: Grid, img: "/images/casino (16).jpg", badge: "PAIRS", category: "casino", color: "text-[#00F0FF]" },
  { id: "CRIBBAGE",       name: "Pegging Board (Cribbage)",    icon: Sparkles, img: "/images/casino (17).jpg", badge: "PEG 31", category: "melds", color: "text-[#FCEE0A]" },
  { id: "BIG_TWO",        name: "Deuce's Reign (Big Two)",     icon: Crown, img: "/images/casino (18).jpg", badge: "DEUCES", category: "melds", color: "text-[#39FF14]" },
  { id: "SIXTY_SIX",      name: "66th Hex (Sixty-Six)",        icon: Trophy, img: "/images/casino (19).jpg", badge: "66 PTS", category: "casino", color: "text-[#FCEE0A]" },
  { id: "SPITE_AND_MALICE", name: "Spite & Malice (Cat & Mouse)",icon: Swords, img: "/images/casino (20).jpg", badge: "WILD K", category: "melds", color: "text-[#FF7700]" },
  { id: "CANASTA",        name: "Crimson Meld (Canasta)",      icon: Layers, img: "/images/casino (21).jpg", badge: "108 CARDS", category: "melds", color: "text-[#FF2A4D]" },
  { id: "EUCHRE",         name: "Bower's Gambit (Euchre)",     icon: ShieldAlert, img: "/images/casino (22).jpg", badge: "BOWERS", category: "tricks", color: "text-[#00F0FF]" },
  { id: "GIN_RUMMY",      name: "Gin Harvest (Gin Rummy)",     icon: Sparkles, img: "/images/casino (23).jpg", badge: "KNOCK", category: "melds", color: "text-[#39FF14]" },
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
    <div className="w-full space-y-4 select-none font-sans mb-6 text-foreground">

      {/* 👑 AGENCY OVERWATCH & IDLE SOUL SLAG BANNER (DEMON IDOL SPEC V5.0) */}
      <div className="w-full bg-[#101216] border-2 border-black p-4 sm:p-5 shadow-[4px_4px_0px_#000] [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,16px_100%,0_calc(100%-16px))] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-[#FCEE0A]/10 to-transparent pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3.5">
            {/* Female Idol Commander */}
            <div className="relative shrink-0">
              <div className="w-13 h-13 sm:w-15 sm:h-15 border-2 border-black bg-black overflow-hidden shadow-[2px_2px_0px_#000]">
                <img src="/avatars/assassin_1.jpg" alt="Idol Commander" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-[#FCEE0A] text-black font-mono font-black text-[8px] px-1.5 py-0.5 border border-black shadow">
                STAGE 1
              </div>
            </div>

            {/* Vanguard Shikigami: Kai (The Fool - Major Arcana 0) */}
            <div className="relative shrink-0 hidden sm:block">
              <div className="w-13 h-13 sm:w-15 sm:h-15 border-2 border-black bg-black overflow-hidden shadow-[2px_2px_0px_#000]">
                <img src="/kaigif/kai_idle.gif" alt="Kai Shikigami Vanguard" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-[#00F0FF] text-black font-mono font-black text-[8px] px-1 py-0.5 border border-black shadow font-bold">
                KAI (0)
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="bg-[#FCEE0A] text-black font-black text-[9px] font-orbitron px-2 py-0.5 border border-black shadow-[1px_1px_0px_#000] uppercase">
                  FEMALE IDOL COMMANDER
                </span>
                <span className="text-[10px] font-mono text-[#00F0FF] font-bold flex items-center gap-1">
                  <Sparkles size={11} /> 22 SHIKIGAMI PACTS
                </span>
              </div>
              <h2 className="text-sm sm:text-base font-black text-white font-orbitron tracking-wide mt-1 uppercase">
                AGENCY OVERWATCH &bull; <span className="text-[#FCEE0A]">UNDERWORLD EXTRACTION</span>
              </h2>
              <div className="flex items-center gap-3 text-[10px] font-mono text-neutral-300 mt-0.5">
                <span className="flex items-center gap-1 text-[#39FF14] font-black">
                  <Coins size={11} /> +140 SOUL SLAG / MIN (IDLE)
                </span>
                <span className="text-neutral-500">&bull;</span>
                <span className="text-[#00F0FF]">INTIMACY: LV. 4</span>
              </div>
            </div>
          </div>

          {/* Quick Tactical Launch CTA */}
          <div className="flex items-center gap-2.5 w-full lg:w-auto shrink-0 justify-end">
            <button
              onClick={() => {
                play("bet");
                triggerHaptic("heavy");
                router.push("/demon-idol");
              }}
              className="w-full lg:w-auto bg-[#FCEE0A] hover:bg-[#FFE600] text-black font-black text-xs font-orbitron uppercase tracking-wider px-5 py-2.5 border-2 border-black shadow-[3px_3px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] cursor-pointer flex items-center justify-center gap-2 transition-transform"
            >
              <Swords size={16} /> ENTER 3V3 DEMON BATTLE
            </button>
          </div>
        </div>
      </div>

      {/* 📱 MOBILE OPERATIVE GAME HUD HEADER (BORDERLANDS 3 CEL-SHADED STATUS BAR) */}
      <div className="lg:hidden w-full bg-[#101216] border-2 border-black p-3.5 shadow-[4px_4px_0px_#000] relative overflow-hidden [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]">
        <div className="flex items-center justify-between gap-3 relative z-10">
          {/* Avatar & Level Progress */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative shrink-0">
              <div className="w-12 h-12 border-2 border-black bg-black overflow-hidden shadow-[2px_2px_0px_#000]">
                <img src={userAvatar} alt="avatar" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-[#FCEE0A] text-black font-mono font-black text-[8px] px-1.5 py-0.5 border border-black shadow">
                L{level}
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-black text-white font-orbitron truncate">{username}</span>
                {isVIP && (
                  <span className="text-[8px] font-mono font-black px-1.5 py-0.2 bg-[#FCEE0A] text-black border border-black shrink-0">
                    VIP
                  </span>
                )}
              </div>
              <div className="text-[9px] font-mono text-neutral-400 truncate mt-0.5">
                {level <= 10 ? "Mumbai Operative" : level <= 20 ? "Delhi Fixer" : level <= 30 ? "Goa High Roller" : level <= 40 ? "Tech Architect" : "Kolkata Sovereign"}
              </div>
            </div>
          </div>

          {/* Quick PopCoins Badge & Daily Bonus Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5 bg-[#0C0D12] border-2 border-black px-2.5 py-1 shadow-[2px_2px_0px_#000]">
              <span className="w-4 h-4 bg-[#FCEE0A] text-black font-black text-[9px] flex items-center justify-center border border-black">₮</span>
              <span className="text-xs font-black font-mono text-[#FCEE0A]">{tokens.toLocaleString()}</span>
            </div>

            <button
              onClick={() => {
                play("click");
                triggerHaptic("win");
                setShowBonusModal(true);
              }}
              className="w-9 h-9 bg-[#FCEE0A] text-black border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] transition-transform cursor-pointer"
              title="Daily Spin Drop"
            >
              <Gift size={16} className="animate-bounce" />
            </button>
          </div>
        </div>

        {/* Level XP Progress Bar */}
        <div className="mt-2.5 pt-2 border-t-2 border-black/40 flex items-center justify-between gap-3 text-[9px] font-mono">
          <span className="text-neutral-400 uppercase font-black">TAKEOVER PROGRESS</span>
          <div className="flex-1 h-2 bg-black overflow-hidden border border-black">
            <div
              className="h-full bg-[#FCEE0A]"
              style={{ width: `${Math.max(5, Math.min(100, Math.floor((defeatedAgents.length / 50) * 100)))}%` }}
            />
          </div>
          <span className="text-[#FCEE0A] font-black">{Math.min(100, Math.floor((defeatedAgents.length / 50) * 100))}%</span>
        </div>
      </div>

      {/* 🎰 CATEGORIZED CASINO GAME MATRIX (CEL-SHADED BORDERLANDS 3 GRID) */}
      <div className="w-full bg-[#101216] border-2 border-black p-4 sm:p-6 shadow-[4px_4px_0px_#000] relative overflow-hidden [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)] mb-6">

        {/* Header & Category Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5 border-b-2 border-black/50 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#FCEE0A] border-2 border-black flex items-center justify-center text-black shadow-[2px_2px_0px_#000]">
              <Gamepad2 size={20} />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black uppercase text-white tracking-wider font-orbitron">
                OCCULT COMBAT PROTOCOLS <span className="text-[#FCEE0A]">(23 DOMAINS)</span>
              </h3>
              <p className="text-[10px] font-mono text-neutral-400">
                Turn-Based RPG Engines &bull; Live Arena &bull; PvP Best of 3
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
                    "px-3 py-1.5 text-[10px] font-mono font-black uppercase tracking-wider transition-all duration-150 cursor-pointer shrink-0 flex items-center gap-1.5 border-2 border-black shadow-[2px_2px_0px_#000] font-orbitron",
                    isActive
                      ? "bg-[#FCEE0A] text-black active:translate-x-[1px] active:translate-y-[1px]"
                      : "bg-[#0C0D12] text-neutral-400 hover:text-white hover:border-[#FCEE0A]"
                  )}
                >
                  <CatIcon size={12} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Vertical Responsive Grid (Borderlands 3 Cel-Shaded) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-4.5">
          {filteredProtocols.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.id}
                className="group relative w-full aspect-[3/4] bg-[#0C0D12] border-2 border-black p-3 flex flex-col justify-between items-start transition-all duration-200 hover:scale-[1.03] shadow-[4px_4px_0px_#000] hover:shadow-[6px_6px_0px_#FCEE0A] text-left overflow-hidden [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]"
              >
                {/* Background Image Artwork */}
                <img
                  src={p.img}
                  alt={p.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:opacity-85 group-hover:scale-105 transition-all duration-300 pointer-events-none filter contrast-125"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0D12] via-[#0C0D12]/60 to-transparent pointer-events-none" />

                {/* Top Badge & Icon */}
                <div className="relative z-10 w-full flex items-center justify-between">
                  <div className="p-1.5 bg-[#0C0D12] text-[#FCEE0A] border-2 border-black shadow-[2px_2px_0px_#000]">
                    <Icon size={15} />
                  </div>
                  <span className="text-[8px] font-mono font-black px-2 py-0.5 uppercase tracking-wider bg-[#FCEE0A] text-black border border-black shadow-[1px_1px_0px_#000]">
                    {p.badge}
                  </span>
                </div>

                {/* Bottom Game Title & Action Buttons */}
                <div className="relative z-10 w-full mt-auto pt-1.5 space-y-1.5">
                  <h4 className="text-xs sm:text-sm font-black text-white group-hover:text-[#FCEE0A] transition-colors font-orbitron truncate tracking-wide leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,1)]">
                    {p.name}
                  </h4>
                  
                  {/* Primary 1-Tap Play Action */}
                  <div className="grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        play("bet");
                        triggerHaptic("heavy");
                        startBotMatch(level, p.id);
                        router.push(`/arena?protocol=${p.id}`);
                      }}
                      className="py-1 px-1.5 bg-[#FCEE0A] hover:bg-[#FFE600] text-black font-black text-[9px] uppercase tracking-wider flex items-center justify-center gap-1 border-2 border-black shadow-[2px_2px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] font-orbitron cursor-pointer transition-transform"
                    >
                      <Play size={10} className="fill-black" /> PLAY
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        play("win");
                        triggerHaptic("heavy");
                        router.push(`/demon-idol?domain=${p.id}`);
                      }}
                      className="py-1 px-1.5 bg-[#FF2A4D] hover:bg-[#ff4d6a] text-white font-black text-[9px] uppercase tracking-wider flex items-center justify-center gap-1 border-2 border-black shadow-[2px_2px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] font-orbitron cursor-pointer transition-transform"
                      title="Fight as Occult Domain in 3v3 RPG Arena"
                    >
                      <Swords size={10} /> 3V3 RPG
                    </button>
                  </div>

                  {/* Dual Secondary Actions: How to Play & Invite */}
                  <div className="grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        play("click");
                        triggerHaptic("tap");
                        setHowToPlayGameId(p.id);
                      }}
                      className="py-1 px-1 bg-[#101216] hover:bg-[#1a1f29] text-[#00F0FF] border-2 border-black shadow-[2px_2px_0px_#000] font-black text-[8px] uppercase tracking-wider flex items-center justify-center gap-1 active:translate-x-[1px] active:translate-y-[1px] font-orbitron cursor-pointer transition-transform"
                    >
                      <BookOpen size={9} /> HOW TO
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleInviteFriend(p.id);
                      }}
                      className="py-1 px-1 bg-[#101216] hover:bg-[#1a1f29] text-neutral-300 hover:text-white border-2 border-black shadow-[2px_2px_0px_#000] font-black text-[8px] uppercase tracking-wider flex items-center justify-center gap-1 active:translate-x-[1px] active:translate-y-[1px] font-orbitron cursor-pointer transition-transform"
                    >
                      <Users size={9} /> INVITE
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 👑 BRAND AMBASSADOR HERO STRIP: NAINA SINGH (@NONABERRRY) */}
      <ParallaxHero imageSrc="/images/casino (1).jpg" height="h-auto md:h-auto" className="p-3.5 sm:p-5 border-2 border-black shadow-[4px_4px_0px_#000]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 relative z-20 w-full">
          <div className="flex items-center gap-3 sm:gap-4 z-10 w-full sm:flex-1 min-w-0">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-black p-0.5 border-2 border-black shadow-[2px_2px_0px_#000] shrink-0 overflow-hidden">
              <img src="/avatars/assassin_1.jpg" alt="Naina Singh" className="w-full h-full object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest px-2 py-0.5 bg-[#FCEE0A] text-black border border-black shadow-[1px_1px_0px_#000] shrink-0 font-orbitron">
                  BRAND AMBASSADOR
                </span>
                <span className="text-[10px] font-mono text-[#00F0FF] font-bold">@NONABERRRY</span>
              </div>
              <h2 className="text-sm sm:text-lg font-black text-white tracking-tight mt-1 leading-snug font-orbitron drop-shadow-md">
                NAINA SINGH &mdash; <span className="text-[#FCEE0A]">FAMOUS SOCIETY QUEEN</span>
              </h2>
              <p className="text-[10px] sm:text-xs font-mono text-neutral-300 mt-0.5 leading-tight drop-shadow-sm">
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
            className="w-full sm:w-auto bg-[#FCEE0A] hover:bg-[#FFE600] text-black font-black text-[11px] sm:text-xs px-4 py-2.5 sm:py-3 border-2 border-black shadow-[3px_3px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] transition-transform flex items-center justify-center gap-2 cursor-pointer shrink-0 font-orbitron"
          >
            <span>{isEn ? "FOLLOW @NONABERRRY ON IG" : "@NONABERRRY ON IG FOLLOW KARO"}</span>
          </a>
        </div>
      </ParallaxHero>

      {/* 📸 INSTAGRAM HANDLE CONNECT CARD (CEL-SHADED BORDERLANDS 3) */}
      <div className="relative w-full bg-[#101216] border-2 border-black p-4 sm:p-5 shadow-[4px_4px_0px_#000] flex flex-col sm:flex-row items-center justify-between gap-4 overflow-hidden [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)]">
        <div className="flex items-center gap-3.5 z-10 w-full sm:flex-1 min-w-0">
          <div className="w-11 h-11 sm:w-12 sm:h-12 bg-[#0C0D12] border-2 border-black flex items-center justify-center text-[#FCEE0A] font-black shrink-0 shadow-[2px_2px_0px_#000]">
            <Instagram size={24} className="text-[#FCEE0A]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest px-2 py-0.5 bg-[#00F0FF] text-black border border-black shadow-[1px_1px_0px_#000] font-orbitron shrink-0">
                PLAY WITH FRIENDS
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono text-[#39FF14] font-bold flex items-center gap-1">
                <Sparkles size={11} /> +5,000 POPCOINS BONUS
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-black text-white tracking-tight font-orbitron">
              {boundIG && !isEditingIG ? (
                <span>INSTAGRAM LINKED: <span className="text-[#FCEE0A]">@{boundIG}</span></span>
              ) : (
                <span>LINK INSTAGRAM HANDLE &mdash; <span className="text-[#FCEE0A]">PLAY WITH FRIENDS</span></span>
              )}
            </h3>
            <p className="text-[10px] sm:text-xs font-mono text-neutral-400 mt-0.5">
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
              className="w-full sm:w-auto bg-[#0C0D12] hover:bg-[#1a1f29] border-2 border-black text-[#00F0FF] font-black text-xs px-4 py-2.5 shadow-[2px_2px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] cursor-pointer font-orbitron flex items-center justify-center gap-1.5 transition-transform"
            >
              <Edit3 size={14} /> EDIT HANDLE
            </button>
          ) : (
            <form onSubmit={handleSaveInstagramHandle} className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-48">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#FCEE0A] font-mono font-bold text-xs">@</span>
                <input
                  type="text"
                  required
                  placeholder="your_handle"
                  value={igInput}
                  onChange={(e) => setIgInput(e.target.value)}
                  className="w-full pl-7 pr-3 py-2 bg-[#0C0D12] border-2 border-black text-white font-mono text-xs focus:border-[#FCEE0A] outline-none shadow-[2px_2px_0px_#000]"
                />
              </div>
              <button
                type="submit"
                disabled={isSavingIG}
                className="bg-[#FCEE0A] hover:bg-[#FFE600] text-black font-black text-xs px-4 py-2 border-2 border-black shadow-[2px_2px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] cursor-pointer font-orbitron whitespace-nowrap shrink-0 transition-transform"
              >
                {isSavingIG ? "SAVING..." : "LINK (+5K POPS)"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* 🎯 DAILY SYNDICATE MISSIONS CHECKLIST */}
      <div className="w-full bg-[#101216] border-2 border-black p-4 sm:p-5 shadow-[4px_4px_0px_#000] mb-4 [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)]">
        <div className="flex items-center justify-between border-b-2 border-black/40 pb-3 mb-3.5">
          <div className="flex items-center gap-2">
            <Target size={18} className="text-[#FCEE0A] animate-pulse" />
            <h3 className="text-xs sm:text-sm font-black uppercase text-white tracking-widest font-orbitron">
              DAILY SYNDICATE MISSIONS
            </h3>
          </div>
          <span className="text-[9px] font-mono font-black text-black bg-[#FCEE0A] px-2 py-0.5 border border-black shadow-[1px_1px_0px_#000]">
            RESETS IN 24H
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Mission 1 */}
          <div className="bg-[#0C0D12] border-2 border-black p-3 shadow-[2px_2px_0px_#000] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center text-[9px] font-mono text-neutral-400 uppercase mb-1 font-bold">
                <span>BOUNTY #1</span>
                <span className="text-[#FCEE0A] font-black">+5,000 POPS</span>
              </div>
              <p className="text-xs font-black text-white mb-2 leading-tight font-orbitron">
                Win 2 Table Matches ({(userData?.reputation?.successfulDeployments || 0)}/2)
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="w-full h-2 bg-black border border-black overflow-hidden">
                <div className="h-full bg-[#FCEE0A]" style={{ width: `${Math.min(100, (((userData?.reputation?.successfulDeployments || 0) / 2) * 100))}%` }} />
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
                  "w-full py-1 text-[9px] font-mono font-black uppercase border-2 border-black shadow-[2px_2px_0px_#000] transition-all",
                  (userData?.reputation?.successfulDeployments || 0) >= 2
                    ? "bg-[#FCEE0A] hover:bg-[#FFE600] text-black cursor-pointer active:translate-x-[1px] active:translate-y-[1px]"
                    : "bg-[#101216] text-neutral-500 cursor-not-allowed border-black"
                )}
              >
                {(userData?.reputation?.successfulDeployments || 0) >= 2 ? "CLAIM +5,000" : "LOCKED (PLAY 2 MATCHES)"}
              </button>
            </div>
          </div>

          {/* Mission 2 */}
          <div className="bg-[#0C0D12] border-2 border-black p-3 shadow-[2px_2px_0px_#000] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center text-[9px] font-mono text-neutral-400 uppercase mb-1 font-bold">
                <span>BOUNTY #2</span>
                <span className="text-[#00F0FF] font-black">+7,500 POPS</span>
              </div>
              <p className="text-xs font-black text-white mb-2 leading-tight font-orbitron">
                Win 5 Table Matches ({(userData?.reputation?.successfulDeployments || 0)}/5)
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="w-full h-2 bg-black border border-black overflow-hidden">
                <div className="h-full bg-[#00F0FF]" style={{ width: `${Math.min(100, (((userData?.reputation?.successfulDeployments || 0) / 5) * 100))}%` }} />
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
                  "w-full py-1 text-[9px] font-mono font-black uppercase border-2 border-black shadow-[2px_2px_0px_#000] transition-all",
                  (userData?.reputation?.successfulDeployments || 0) >= 5
                    ? "bg-[#00F0FF] hover:bg-cyan-300 text-black cursor-pointer active:translate-x-[1px] active:translate-y-[1px]"
                    : "bg-[#101216] text-neutral-500 cursor-not-allowed border-black"
                )}
              >
                {(userData?.reputation?.successfulDeployments || 0) >= 5 ? "CLAIM +7,500" : "LOCKED (PLAY 5 MATCHES)"}
              </button>
            </div>
          </div>

          {/* Mission 3 */}
          <div className="bg-[#0C0D12] border-2 border-black p-3 shadow-[2px_2px_0px_#000] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center text-[9px] font-mono text-neutral-400 uppercase mb-1 font-bold">
                <span>BOUNTY #3</span>
                <span className="text-[#FF2A4D] font-black">+10,000 POPS</span>
              </div>
              <p className="text-xs font-black text-white mb-2 leading-tight font-orbitron">
                Defeat a Hit List Boss ({defeatedAgents.length}/1)
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="w-full h-2 bg-black border border-black overflow-hidden">
                <div className="h-full bg-[#FF2A4D]" style={{ width: `${defeatedAgents.length > 0 ? 100 : 0}%` }} />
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
                  "w-full py-1 text-[9px] font-mono font-black uppercase border-2 border-black shadow-[2px_2px_0px_#000] transition-all",
                  defeatedAgents.length >= 1
                    ? "bg-[#FF2A4D] hover:bg-[#ff4d6a] text-white cursor-pointer active:translate-x-[1px] active:translate-y-[1px]"
                    : "bg-[#101216] text-neutral-500 cursor-not-allowed border-black"
                )}
              >
                {defeatedAgents.length >= 1 ? "CLAIM +10,000" : "LOCKED (DEFEAT BOSS)"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 🎁 DAILY BONUS BANNER */}
      <div className="relative w-full bg-[#101216] border-2 border-black p-4 sm:p-5 shadow-[4px_4px_0px_#000] flex flex-col sm:flex-row items-center justify-between gap-4 overflow-hidden [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)]">
        <div className="absolute right-0 top-0 w-64 h-full bg-gradient-to-l from-[#FCEE0A]/10 to-transparent pointer-events-none" />

        <div className="flex items-center gap-3 sm:gap-3.5 z-10 w-full sm:flex-1 min-w-0">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0C0D12] border-2 border-black flex items-center justify-center text-[#FCEE0A] font-black shrink-0 shadow-[2px_2px_0px_#000]">
            <Gift size={20} className="sm:w-6 sm:h-6 animate-bounce text-[#FCEE0A]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest px-2 py-0.5 bg-[#FCEE0A] text-black border border-black shadow-[1px_1px_0px_#000] font-orbitron shrink-0">
                FAMOUS SOCIETY DROP
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono text-neutral-400">{isEn ? "DAILY REWARD" : "DAILY INAM"}</span>
            </div>
            <h2 className="text-sm sm:text-lg font-black text-white tracking-tight mt-0.5 leading-snug font-orbitron">
              LUCKY SPIN WHEEL &mdash; <span className="text-[#FCEE0A]">{isEn ? "WIN UP TO 50,000 POPS" : "50,000 POPS TAK JEETO"}</span>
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
            className="w-full sm:w-auto bg-[#FCEE0A] hover:bg-[#FFE600] text-black font-black text-[11px] sm:text-xs px-4 py-2 sm:py-2.5 border-2 border-black shadow-[3px_3px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] transition-transform flex items-center justify-center gap-2 cursor-pointer font-orbitron"
          >
            <RotateCw size={15} className="animate-spin text-black" style={{ animationDuration: "6s" }} />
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

