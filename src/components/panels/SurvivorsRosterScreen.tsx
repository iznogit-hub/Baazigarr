"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, Users, Tent, ChevronDown, Swords, Shield, Zap, 
  Flame, Heart, Trophy, Sparkles, Plus, Check, Award
} from "lucide-react";
import { LOBBY_AVATARS, LobbyAvatar, KAI_ANIMATIONS } from "@/lib/rpg/assets-manifest";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { MediaDirector } from "@/lib/media/MediaDirector";
import { usePerformance } from "@/lib/performance/PerformanceContext";
import { KaiCharacterShowcaseModal } from "@/components/fighter/KaiCharacterShowcaseModal";

export interface SurvivorOperative {
  id: string;
  name: string;
  codename: string;
  tier: "SS" | "S" | "A" | "B" | "C";
  tierColor: string;
  tierBorder: string;
  tierBg: string;
  stars: number;
  maxStars: number;
  role: string;
  weaponType: string;
  powerScore: number;
  damage: number;
  kdRatio: number;
  soulSlag: number;
  intimacy: number;
  isLeader?: boolean;
  avatar: string;
  gif?: string;
  video?: string;
  weaponName: string;
  weaponLevel: number;
  weaponMaxLevel: number;
  weaponUpgradeCost: number;
  subWeaponName: string;
  subWeaponLevel: number;
  subWeaponMaxLevel: number;
  subWeaponUpgradeCost: number;
}

export const SURVIVORS_DATA: SurvivorOperative[] = [
  {
    id: "kai",
    name: "Kai",
    codename: "The Fool // Arcana 0",
    tier: "SS",
    tierColor: "text-[#FF2A4D]",
    tierBorder: "border-[#FF2A4D]",
    tierBg: "bg-[#FF2A4D]/20",
    stars: 5,
    maxStars: 5,
    role: "Dual Kinetic Blades",
    weaponType: "Blades",
    powerScore: 84200,
    damage: 380,
    kdRatio: 8.42,
    soulSlag: 45,
    intimacy: 88,
    isLeader: true,
    avatar: "/avatars/tourist.jpg",
    gif: "/kaigif/kai_idle.gif",
    video: "/kaivid/kai_idle_1080p.mp4",
    weaponName: "Twin Obsidian Daggers",
    weaponLevel: 7,
    weaponMaxLevel: 10,
    weaponUpgradeCost: 350,
    subWeaponName: "Arcana Void Seals",
    subWeaponLevel: 4,
    subWeaponMaxLevel: 5,
    subWeaponUpgradeCost: 120,
  },
  {
    id: "aoi",
    name: "Sovereign Aoi",
    codename: "Overwatch Core",
    tier: "SS",
    tierColor: "text-[#FF2A4D]",
    tierBorder: "border-[#FF2A4D]",
    tierBg: "bg-[#FF2A4D]/20",
    stars: 5,
    maxStars: 5,
    role: "Gauntlet Brawler",
    weaponType: "Gauntlets",
    powerScore: 78500,
    damage: 340,
    kdRatio: 7.95,
    soulSlag: 38,
    intimacy: 95,
    avatar: "/avatars/assassin_1.jpg",
    gif: "/kaigif/kai_idle.gif",
    video: "/kaivid/avatar_gauntlet_1080p.mp4",
    weaponName: "Heavy Eridium Fists",
    weaponLevel: 6,
    weaponMaxLevel: 10,
    weaponUpgradeCost: 300,
    subWeaponName: "Stage Hype Barrier",
    subWeaponLevel: 3,
    subWeaponMaxLevel: 5,
    subWeaponUpgradeCost: 100,
  },
  {
    id: "trickster",
    name: "Neon Cipher",
    codename: "Arcana I // Trickster",
    tier: "S",
    tierColor: "text-[#FCEE0A]",
    tierBorder: "border-[#FCEE0A]",
    tierBg: "bg-[#FCEE0A]/20",
    stars: 4,
    maxStars: 5,
    role: "Arcana Infiltrator",
    weaponType: "Seals",
    powerScore: 62100,
    damage: 280,
    kdRatio: 6.20,
    soulSlag: 28,
    intimacy: 64,
    avatar: "/agents/agent (3).jpg",
    video: "/kaivid/avatar_trickster_1080p.mp4",
    weaponName: "Cyber Deck of Seals",
    weaponLevel: 5,
    weaponMaxLevel: 10,
    weaponUpgradeCost: 240,
    subWeaponName: "Glitch Smoke",
    subWeaponLevel: 2,
    subWeaponMaxLevel: 5,
    subWeaponUpgradeCost: 80,
  },
  {
    id: "alchemist",
    name: "Flame Alchemist",
    codename: "Pyro Catalyst",
    tier: "A",
    tierColor: "text-[#B026FF]",
    tierBorder: "border-[#B026FF]",
    tierBg: "bg-[#B026FF]/20",
    stars: 3,
    maxStars: 5,
    role: "Burst Ignition",
    weaponType: "Igniter",
    powerScore: 48900,
    damage: 240,
    kdRatio: 5.10,
    soulSlag: 22,
    intimacy: 50,
    avatar: "/agents/agent (4).jpg",
    video: "/kaivid/avatar_alchemist_1080p.mp4",
    weaponName: "Napalm Spark Snap",
    weaponLevel: 4,
    weaponMaxLevel: 10,
    weaponUpgradeCost: 180,
    subWeaponName: "Combustion Seal",
    subWeaponLevel: 2,
    subWeaponMaxLevel: 5,
    subWeaponUpgradeCost: 60,
  },
  {
    id: "berserker",
    name: "Bio Berserker",
    codename: "Titan Slammer",
    tier: "A",
    tierColor: "text-[#B026FF]",
    tierBorder: "border-[#B026FF]",
    tierBg: "bg-[#B026FF]/20",
    stars: 3,
    maxStars: 5,
    role: "Heavy Armor Crush",
    weaponType: "Hammer",
    powerScore: 45000,
    damage: 310,
    kdRatio: 4.80,
    soulSlag: 30,
    intimacy: 42,
    avatar: "/agents/agent (5).jpg",
    video: "/kaivid/avatar_berserker_1080p.mp4",
    weaponName: "Crusher Mallet",
    weaponLevel: 3,
    weaponMaxLevel: 10,
    weaponUpgradeCost: 160,
    subWeaponName: "Spike Shield",
    subWeaponLevel: 1,
    subWeaponMaxLevel: 5,
    subWeaponUpgradeCost: 50,
  },
  {
    id: "minjun",
    name: "Min-Jun",
    codename: "Gangnam Trainee",
    tier: "B",
    tierColor: "text-[#00F0FF]",
    tierBorder: "border-[#00F0FF]",
    tierBg: "bg-[#00F0FF]/20",
    stars: 2,
    maxStars: 5,
    role: "Shadow Trainee",
    weaponType: "Cleaver",
    powerScore: 28400,
    damage: 160,
    kdRatio: 3.20,
    soulSlag: 15,
    intimacy: 30,
    avatar: "/agents/agent (1).jpg",
    video: "/kaivid/kai_sprint_1080p.mp4",
    weaponName: "Steel Cleaver",
    weaponLevel: 2,
    weaponMaxLevel: 10,
    weaponUpgradeCost: 90,
    subWeaponName: "Trainee Stun Mic",
    subWeaponLevel: 1,
    subWeaponMaxLevel: 5,
    subWeaponUpgradeCost: 40,
  },
];

interface SurvivorsRosterScreenProps {
  isOpen: boolean;
  onClose: () => void;
  onDeploySurvivor?: (survivor: SurvivorOperative) => void;
  initialMode?: "ROSTER" | "SELECT_SURVIVOR";
}

export function SurvivorsRosterScreen({
  isOpen,
  onClose,
  onDeploySurvivor,
  initialMode = "ROSTER",
}: SurvivorsRosterScreenProps) {
  const { play } = useSfx();
  const { isPotato } = usePerformance();
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [viewMode, setViewMode] = useState<"ROSTER" | "SELECT_SURVIVOR">(initialMode);
  const [activeSideTab, setActiveSideTab] = useState<"CAMP" | "SURVIVORS">("SURVIVORS");
  const [selectedSort, setSelectedSort] = useState<"Grade" | "Power" | "Rarity">("Grade");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string>("kai");
  const [activeDetailTab, setActiveDetailTab] = useState<"STATS" | "SKILL">("STATS");
  const [isKaiSpriteLabOpen, setIsKaiSpriteLabOpen] = useState(false);

  // Selected card index for "SELECT YOUR SURVIVOR" carousel mode (matching 115b6541)
  const [selectedCardIndex, setSelectedCardIndex] = useState<number>(2); // Alpha by default

  React.useEffect(() => {
    const video = videoRef.current;
    if (isOpen && video && !isPotato) {
      const cleanup = MediaDirector.register(video);
      video.play().catch(() => {});
      return () => {
        cleanup();
        MediaDirector.unregister(video);
      };
    }
  }, [isOpen, selectedId, isPotato, viewMode]);

  const squadCards = [
    {
      id: "zeta",
      tier: "C",
      tierColor: "from-amber-600 to-orange-700",
      tierBadgeColor: "border-orange-500 text-orange-400 bg-orange-950/60",
      role: "Bully",
      name: "Zeta",
      rarity: "NORMAL",
      stars: 2,
      maxStars: 5,
      avatar: "/agents/agent (4).jpg",
    },
    {
      id: "john",
      tier: "A",
      tierColor: "from-blue-600 to-indigo-700",
      tierBadgeColor: "border-blue-500 text-blue-400 bg-blue-950/60",
      role: "Policeman",
      name: "John",
      rarity: "RARE",
      stars: 3,
      maxStars: 5,
      avatar: "/avatars/tourist.jpg",
    },
    {
      id: "alpha",
      tier: "S",
      tierColor: "from-fuchsia-600 to-purple-800",
      tierBadgeColor: "border-purple-500 text-purple-400 bg-purple-950/60",
      role: "Soldier",
      name: "Alpha",
      rarity: "UNIQUE",
      stars: 5,
      maxStars: 5,
      avatar: "/avatars/cyber_1.jpg",
    },
  ];

  if (!isOpen) return null;

  const selectedSurvivor =
    SURVIVORS_DATA.find((s) => s.id === selectedId) || SURVIVORS_DATA[0];

  // Sorting
  const sortedSurvivors = [...SURVIVORS_DATA].sort((a, b) => {
    if (selectedSort === "Power") return b.powerScore - a.powerScore;
    if (selectedSort === "Rarity") return b.stars - a.stars;
    // Grade order: SS > S > A > B > C
    const gradeWeight = { SS: 5, S: 4, A: 3, B: 2, C: 1 };
    return gradeWeight[b.tier] - gradeWeight[a.tier];
  });

  const handlePromote = () => {
    triggerHaptic("win");
    play("win");
    toast.success(`${selectedSurvivor.name.toUpperCase()} PROMOTED!`, {
      description: `Combat power increased to ${(selectedSurvivor.powerScore + 1500).toLocaleString()} CP!`,
    });
  };

  const handleUpgradeWeapon = (isSub = false) => {
    triggerHaptic("heavy");
    play("click");
    toast.success(`${isSub ? selectedSurvivor.subWeaponName : selectedSurvivor.weaponName} UPGRADED!`, {
      description: `Weapon level increased by +1!`,
    });
  };

  const handleDeploy = () => {
    triggerHaptic("heavy");
    play("click");
    toast.success(`${selectedSurvivor.name.toUpperCase()} DEPLOYED AS LEAD VANGUARD!`);
    if (onDeploySurvivor) onDeploySurvivor(selectedSurvivor);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#0A0D14] text-foreground select-none font-mono overflow-hidden">
      
      {/* =========================================================================
          1. TOP NAVIGATION HEADER (MATCHING SCREENSHOT 975d2fb4 & 115b6541)
          ========================================================================= */}
      <div className="w-full h-14 bg-[#111622] border-b border-white/10 px-4 flex items-center justify-between shrink-0">
        {/* Back Button & Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              play("click");
              onClose();
            }}
            className="w-9 h-9 rounded-xl bg-black/60 border border-white/20 flex items-center justify-center text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-baseline gap-2">
            <h1 className="text-sm sm:text-base font-black tracking-wide text-white uppercase font-orbitron">
              {viewMode === "SELECT_SURVIVOR" ? "SELECT YOUR SURVIVOR" : "SURVIVORS ROSTER"}
            </h1>
            <span className="text-xs text-zinc-400 font-bold">5 / 7</span>
          </div>
        </div>

        {/* View Mode Switcher Toggle */}
        <div className="flex items-center gap-1 bg-black/60 p-1 rounded-xl border border-white/10">
          <button
            onClick={() => {
              play("click");
              setViewMode("ROSTER");
            }}
            className={`px-3 py-1 rounded-lg text-[10px] sm:text-xs font-black transition-all ${
              viewMode === "ROSTER"
                ? "bg-[#00F0FF] text-black shadow-[0_0_12px_rgba(0,240,255,0.6)]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            ROSTER
          </button>
          <button
            onClick={() => {
              play("click");
              setViewMode("SELECT_SURVIVOR");
            }}
            className={`px-3 py-1 rounded-lg text-[10px] sm:text-xs font-black transition-all ${
              viewMode === "SELECT_SURVIVOR"
                ? "bg-[#00F0FF] text-black shadow-[0_0_12px_rgba(0,240,255,0.6)]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            SELECT SQUAD
          </button>
        </div>

        {/* Currency Top Badges */}
        <div className="hidden sm:flex items-center gap-2 sm:gap-4 text-xs font-black">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 border border-amber-500/30 text-[#FCEE0A]">
            <span>🪙 9,999,999</span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 border border-cyan-500/30 text-[#00F0FF]">
            <span>💎 999,999</span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 border border-rose-500/30 text-rose-400">
            <span>⛽ 999</span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          2. MAIN BODY CONDITIONAL: SELECT YOUR SURVIVOR (115b6541) vs ROSTER (975d2fb4)
          ========================================================================= */}
      {viewMode === "SELECT_SURVIVOR" ? (
        <div className="flex-1 flex flex-col justify-between items-center p-4 sm:p-6 bg-gradient-to-b from-[#0B0F19] to-[#06080E] overflow-y-auto">
          {/* Top Cyber Bracket Header */}
          <div className="relative flex items-center justify-center my-2 shrink-0">
            <div className="h-[2px] w-12 sm:w-24 bg-gradient-to-r from-transparent to-[#00F0FF]/40" />
            <div className="px-6 py-1 border-t-2 border-b-2 border-[#00F0FF]/40 text-[#00F0FF] font-black font-orbitron tracking-widest text-xs sm:text-sm uppercase">
              SELECT YOUR SURVIVOR
            </div>
            <div className="h-[2px] w-12 sm:w-24 bg-gradient-to-l from-transparent to-[#00F0FF]/40" />
          </div>

          {/* Cards Row */}
          <div className="flex-1 w-full max-w-5xl flex items-center justify-center gap-3 sm:gap-6 py-4 overflow-x-auto">
            {squadCards.map((card, index) => {
              const isSelected = selectedCardIndex === index;
              return (
                <div
                  key={card.id}
                  onClick={() => {
                    play("click");
                    triggerHaptic("tap");
                    setSelectedCardIndex(index);
                  }}
                  className={`relative w-48 sm:w-60 h-[340px] sm:h-[400px] rounded-3xl p-3 sm:p-4 flex flex-col justify-between transition-all duration-300 cursor-pointer overflow-hidden border-2 shrink-0 ${
                    isSelected
                      ? "border-[#00F0FF] bg-[#101726] shadow-[0_0_30px_rgba(0,240,255,0.4)] scale-105 z-10"
                      : "border-slate-800 bg-[#0E131E]/90 hover:border-slate-600 hover:scale-[1.02]"
                  }`}
                >
                  {/* Hexagon Tier Badge */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center font-black font-orbitron text-xs sm:text-sm text-white shadow-lg bg-gradient-to-br ${card.tierColor} border border-white/30`}
                      style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
                    >
                      {card.tier}
                    </div>

                    {isSelected && (
                      <div className="px-2 py-0.5 rounded-full bg-[#00F0FF] text-black text-[9px] font-black uppercase tracking-wider">
                        ACTIVE
                      </div>
                    )}
                  </div>

                  {/* Character Illustration / Avatar */}
                  <div className="relative flex-1 my-2 sm:my-3 rounded-2xl overflow-hidden border border-white/10 bg-black/40">
                    <img
                      src={card.avatar}
                      alt={card.name}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E131E] via-transparent to-transparent" />
                  </div>

                  {/* Bottom Character Info */}
                  <div className="relative z-10 flex flex-col gap-0.5 sm:gap-1">
                    {/* Star Rating */}
                    <div className="flex items-center gap-0.5 text-[#FCEE0A] text-xs">
                      {Array.from({ length: card.maxStars }).map((_, i) => (
                        <span key={i} className={i < card.stars ? "text-[#FCEE0A]" : "text-zinc-600"}>
                          ★
                        </span>
                      ))}
                    </div>

                    {/* Role & Name */}
                    <div className="text-[10px] uppercase font-bold text-zinc-400">{card.role}</div>
                    <div className="text-lg sm:text-xl font-black font-orbitron text-white uppercase tracking-wider">
                      {card.name}
                    </div>

                    {/* Rarity Pill Badge */}
                    <div className="mt-0.5">
                      <span className={`inline-block px-2 py-0.5 rounded-md border text-[9px] font-black uppercase ${card.tierBadgeColor}`}>
                        {card.rarity}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* + ADD Slot Card */}
            <div
              onClick={() => {
                triggerHaptic("heavy");
                play("click");
                toast("SLOT LOCKED", {
                  description: "Reach Agency Level 10 or Sector 3 to unlock 4th Strike Operative slot!",
                });
              }}
              className="relative w-48 sm:w-60 h-[340px] sm:h-[400px] rounded-3xl p-6 flex flex-col items-center justify-center gap-4 border-2 border-dashed border-slate-700 bg-slate-900/40 hover:border-slate-500 hover:bg-slate-900/60 transition-all cursor-pointer shrink-0"
            >
              <div className="w-12 h-12 rounded-full border-2 border-slate-600 flex items-center justify-center text-slate-400 text-2xl font-light">
                +
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-slate-400">
                ADD
              </span>
            </div>
          </div>

          {/* Bottom Confirm [ SELECT ] CTA */}
          <div className="my-2 sm:my-4 flex flex-col items-center gap-1.5 shrink-0">
            <button
              onClick={() => {
                triggerHaptic("heavy");
                play("win");
                const chosen = squadCards[selectedCardIndex];
                toast.success(`${chosen.name.toUpperCase()} ASSIGNED TO COMBAT DECK!`);
                if (onDeploySurvivor) {
                  const mapped = SURVIVORS_DATA.find((s) => s.name.toLowerCase() === chosen.name.toLowerCase()) || SURVIVORS_DATA[0];
                  onDeploySurvivor(mapped);
                }
                onClose();
              }}
              className="px-14 sm:px-20 py-3 rounded-2xl bg-gradient-to-r from-[#00F0FF] via-cyan-400 to-blue-500 text-black font-black font-orbitron text-sm sm:text-base tracking-widest uppercase shadow-[0_0_30px_rgba(0,240,255,0.7)] hover:brightness-110 active:scale-95 transition-all cursor-pointer"
            >
              SELECT
            </button>
            <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest">
              DEPLOY CURRENT OPERATIVE INTO ARENA
            </span>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex overflow-hidden">
        
        {/* --- LEFT NAVIGATION RAIL (CAMP vs SURVIVORS) --- */}
        <div className="w-18 sm:w-22 bg-[#0E121C] border-r border-white/10 flex flex-col py-3 shrink-0">
          <button
            onClick={() => {
              play("click");
              setActiveSideTab("CAMP");
            }}
            className={`flex flex-col items-center gap-1 py-3 px-1 transition-all ${
              activeSideTab === "CAMP"
                ? "text-cyan-400 bg-cyan-950/30 border-l-2 border-cyan-400"
                : "text-zinc-500 hover:text-white"
            }`}
          >
            <Tent className="w-5 h-5" />
            <span className="text-[9px] font-black uppercase tracking-wider">CAMP</span>
          </button>

          <button
            onClick={() => {
              play("click");
              setActiveSideTab("SURVIVORS");
            }}
            className={`flex flex-col items-center gap-1 py-3 px-1 transition-all ${
              activeSideTab === "SURVIVORS"
                ? "text-cyan-400 bg-cyan-950/40 border-l-2 border-cyan-400 shadow-[inset_0_0_15px_rgba(0,240,255,0.15)]"
                : "text-zinc-500 hover:text-white"
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="text-[9px] font-black uppercase tracking-wider">SURVIVORS</span>
          </button>
        </div>

        {/* --- LEFT CARD GRID (OPERATIVES LIST WITH SORTING) --- */}
        <div className="w-72 sm:w-88 bg-[#111622]/80 border-r border-white/10 flex flex-col p-3 overflow-hidden shrink-0">
          
          {/* Sorting Dropdown */}
          <div className="relative mb-3 z-30">
            <button
              onClick={() => setIsSortOpen((prev) => !prev)}
              className="w-full py-1.5 px-3 rounded-xl bg-black/60 border border-white/20 text-xs text-white font-bold flex items-center justify-between"
            >
              <span>SORT: {selectedSort.toUpperCase()}</span>
              <ChevronDown className="w-4 h-4 text-zinc-400" />
            </button>

            {isSortOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 rounded-xl bg-black/95 border border-white/20 shadow-xl overflow-hidden">
                {(["Grade", "Power", "Rarity"] as const).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      setSelectedSort(opt);
                      setIsSortOpen(false);
                    }}
                    className={`w-full py-2 px-3 text-left text-xs font-bold transition-colors ${
                      selectedSort === opt ? "text-[#00F0FF] bg-cyan-950/40" : "text-zinc-300 hover:bg-white/10"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 2-Column Operative Cards */}
          <div className="flex-1 grid grid-cols-2 gap-2.5 overflow-y-auto pr-1">
            {sortedSurvivors.map((s) => {
              const isSelected = s.id === selectedId;
              return (
                <div
                  key={s.id}
                  onClick={() => {
                    play("click");
                    triggerHaptic("tap");
                    setSelectedId(s.id);
                  }}
                  className={`relative p-2 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between overflow-hidden ${
                    isSelected
                      ? "border-[#00F0FF] bg-[#141C2B] shadow-[0_0_20px_rgba(0,240,255,0.3)]"
                      : "border-white/10 bg-[#121622]/90 hover:border-white/30"
                  }`}
                  style={{ minHeight: "135px" }}
                >
                  {/* Hexagon Tier Badge (Top-Left) */}
                  <div
                    className={`absolute top-2 left-2 w-6 h-6 rounded-md border flex items-center justify-center font-black text-[10px] ${s.tierColor} ${s.tierBorder} ${s.tierBg}`}
                  >
                    {s.tier}
                  </div>

                  {/* Character Avatar Preview */}
                  <div className="w-full h-20 rounded-xl overflow-hidden bg-black/60 flex items-center justify-center mb-1">
                    <img
                      src={s.avatar}
                      alt={s.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* Name & Stars */}
                  <div>
                    <div className="text-xs font-black text-white truncate">{s.name}</div>
                    <div className="flex items-center text-[9px] text-[#FCEE0A]">
                      {"★".repeat(s.stars)}{"☆".repeat(s.maxStars - s.stars)}
                    </div>
                  </div>

                  {/* Power Rating Tag */}
                  <div className="mt-1 flex items-center justify-between text-[9px] font-mono text-zinc-400">
                    <span>{s.weaponType}</span>
                    <span className="font-bold text-[#00F0FF]">{(s.powerScore / 1000).toFixed(1)}k</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* --- RIGHT DETAILED INSPECTOR PANEL (MATCHING SCREENSHOT 975d2fb4) --- */}
        <div className="flex-1 bg-[#0A0D15] flex flex-col p-4 sm:p-6 overflow-y-auto">
          
          {/* Top Inspector Header: Hex Badge + Leader + Name + Stars + Promote Button */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              {/* Giant Hexagon Tier Badge */}
              <div
                className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center font-black text-xl font-orbitron shadow-lg ${selectedSurvivor.tierColor} ${selectedSurvivor.tierBorder} ${selectedSurvivor.tierBg}`}
              >
                {selectedSurvivor.tier}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg sm:text-2xl font-black text-white tracking-wide uppercase">
                    {selectedSurvivor.name}
                  </span>
                  {selectedSurvivor.isLeader && (
                    <span className="text-[9px] font-black px-2 py-0.5 rounded bg-amber-500/20 text-[#FCEE0A] border border-amber-500/50 uppercase tracking-wider">
                      LEADER
                    </span>
                  )}
                </div>
                {/* 5-Star Row */}
                <div className="flex items-center text-xs text-[#FCEE0A] mt-0.5">
                  {"★".repeat(selectedSurvivor.stars)}{"☆".repeat(selectedSurvivor.maxStars - selectedSurvivor.stars)}
                  <span className="text-zinc-500 text-[10px] ml-2">LEVEL 21</span>
                </div>
              </div>
            </div>

            {/* PROMOTE & DEPLOY BUTTONS */}
            <div className="flex items-center gap-2">
              {selectedSurvivor.id === "kai" && (
                <button
                  onClick={() => {
                    play("click");
                    triggerHaptic("heavy");
                    setIsKaiSpriteLabOpen(true);
                  }}
                  className="px-3 py-2.5 rounded-xl bg-cyan-950/90 border border-[#00F0FF] text-[#00F0FF] font-black text-xs uppercase tracking-wider hover:bg-[#00F0FF]/20 active:translate-y-[2px] transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)] flex items-center gap-1.5 cursor-pointer"
                  title="Inspect all 16 sprite sheet actions"
                >
                  <span>🥋</span>
                  <span>SPRITE LAB</span>
                </button>
              )}
              <button
                onClick={handlePromote}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-black text-xs uppercase tracking-wider hover:brightness-110 active:translate-y-[2px] transition-all shadow-[0_0_20px_rgba(0,240,255,0.4)] cursor-pointer"
              >
                PROMOTE
              </button>
              <button
                onClick={handleDeploy}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-[#FCEE0A] text-black font-black text-xs uppercase tracking-wider hover:brightness-110 active:translate-y-[2px] transition-all shadow-[0_0_20px_rgba(252,238,10,0.4)] cursor-pointer"
              >
                DEPLOY
              </button>
            </div>
          </div>

          {/* Operative 1080p Cinematic Showcase Viewport */}
          <div className="relative w-full h-44 sm:h-52 rounded-2xl overflow-hidden border border-white/10 bg-black/60 shadow-[0_0_20px_rgba(0,0,0,0.6)] my-4 shrink-0 group">
            {selectedSurvivor.video && !isPotato ? (
              <video
                ref={videoRef}
                key={selectedSurvivor.video}
                src={selectedSurvivor.video}
                poster={selectedSurvivor.avatar}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <img
                src={selectedSurvivor.avatar}
                alt={selectedSurvivor.name}
                className="w-full h-full object-cover object-top"
              />
            )}

            {/* Scanline + Cyber Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D15] via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none" />

            {/* HUD Badges */}
            <div className="absolute top-2 left-3 flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/70 border border-[#00F0FF]/40 text-[9px] font-mono text-[#00F0FF] uppercase tracking-wider backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping" />
                1080P SAKUGA // {isPotato ? "POTATO 2D" : "60 FPS FEED"}
              </div>
            </div>

            {selectedSurvivor.id === "kai" && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  play("click");
                  triggerHaptic("heavy");
                  setIsKaiSpriteLabOpen(true);
                }}
                className="absolute top-2 right-3 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/85 border border-[#00F0FF] text-[9px] font-orbitron font-black text-[#00F0FF] hover:bg-[#00F0FF]/20 active:scale-95 transition-all shadow-[0_0_12px_rgba(0,240,255,0.4)] cursor-pointer"
              >
                <span>🥋</span>
                <span>16-ACTION LAB</span>
              </button>
            )}

            <div className="absolute bottom-2 right-3 text-right">
              <div className="text-[10px] font-orbitron font-black text-white/80 tracking-wider">
                {selectedSurvivor.codename}
              </div>
              <div className="text-[8px] font-mono text-zinc-400">
                TACTICAL ID: {selectedSurvivor.id.toUpperCase()}-00{selectedSurvivor.stars}
              </div>
            </div>
          </div>

          {/* Sub-Tabs: STATS vs SKILL */}
          <div className="flex items-center gap-4 my-4 border-b border-white/10 pb-1">
            <button
              onClick={() => {
                play("click");
                setActiveDetailTab("STATS");
              }}
              className={`text-xs font-black tracking-wider uppercase pb-2 transition-all cursor-pointer ${
                activeDetailTab === "STATS"
                  ? "text-[#00F0FF] border-b-2 border-[#00F0FF]"
                  : "text-zinc-500 hover:text-white"
              }`}
            >
              STATS
            </button>
            <button
              onClick={() => {
                play("click");
                setActiveDetailTab("SKILL");
              }}
              className={`text-xs font-black tracking-wider uppercase pb-2 transition-all cursor-pointer ${
                activeDetailTab === "SKILL"
                  ? "text-[#00F0FF] border-b-2 border-[#00F0FF]"
                  : "text-zinc-500 hover:text-white"
              }`}
            >
              SKILLS & BUFFS
            </button>
          </div>

          {/* Middle Body: Stats List (Left) + Weapon Equipment Cards (Right) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
            
            {/* STATS LIST (Matching exact numbers from 975d2fb4) */}
            <div className="space-y-3 p-4 rounded-2xl bg-[#111622]/80 border border-white/10">
              <div className="flex justify-between items-center text-xs pb-2 border-b border-white/5">
                <span className="text-zinc-400">DAMAGE</span>
                <span className="font-black text-white font-mono">{selectedSurvivor.damage}</span>
              </div>
              <div className="flex justify-between items-center text-xs pb-2 border-b border-white/5">
                <span className="text-zinc-400">KILL / DEATH RATE</span>
                <span className="font-black text-white font-mono">{selectedSurvivor.kdRatio}</span>
              </div>
              <div className="flex justify-between items-center text-xs pb-2 border-b border-white/5">
                <span className="text-zinc-400">POWER</span>
                <span className="font-black text-[#FCEE0A] font-mono">{selectedSurvivor.powerScore.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-xs pb-2 border-b border-white/5">
                <span className="text-zinc-400">SOUL SLAG / STAMINA</span>
                <span className="font-black text-rose-400 font-mono">{selectedSurvivor.soulSlag}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-400">INTIMACY / HYPE</span>
                <span className="font-black text-[#00F0FF] font-mono">{selectedSurvivor.intimacy}%</span>
              </div>
            </div>

            {/* WEAPON CARDS WITH SEGMENTED UPGRADE NOTCHES */}
            <div className="space-y-3">
              
              {/* PRIMARY WEAPON CARD */}
              <div className="p-4 rounded-2xl bg-[#111622]/80 border border-white/10 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-black text-white">{selectedSurvivor.weaponName}</span>
                  <span className="text-[10px] font-black text-[#00F0FF] uppercase">{selectedSurvivor.weaponType}</span>
                </div>

                {/* Level Notches Progress Bar */}
                <div className="flex items-center justify-between gap-3 my-2">
                  <div className="flex items-center gap-1.5 flex-1">
                    <span className="text-[10px] font-mono font-bold text-zinc-400">
                      LV {selectedSurvivor.weaponLevel}
                    </span>
                    <div className="flex-1 flex gap-1 h-2.5 bg-black/60 rounded-full p-0.5 border border-white/10">
                      {Array.from({ length: selectedSurvivor.weaponMaxLevel }).map((_, i) => (
                        <div
                          key={i}
                          className={`flex-1 rounded-sm ${
                            i < selectedSurvivor.weaponLevel ? "bg-cyan-400 shadow-[0_0_6px_#00F0FF]" : "bg-white/10"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => handleUpgradeWeapon(false)}
                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-black text-[10px] uppercase hover:brightness-110 active:scale-95 transition-all shadow-md shrink-0 cursor-pointer"
                  >
                    UPGRADE ({selectedSurvivor.weaponUpgradeCost} 🪙)
                  </button>
                </div>
              </div>

              {/* SECONDARY WEAPON CARD */}
              <div className="p-4 rounded-2xl bg-[#111622]/80 border border-white/10 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-black text-white">{selectedSurvivor.subWeaponName}</span>
                  <span className="text-[10px] font-black text-zinc-400 uppercase">SUB-RELIC</span>
                </div>

                {/* Level Notches Progress Bar */}
                <div className="flex items-center justify-between gap-3 my-2">
                  <div className="flex items-center gap-1.5 flex-1">
                    <span className="text-[10px] font-mono font-bold text-zinc-400">
                      LV {selectedSurvivor.subWeaponLevel}
                    </span>
                    <div className="flex-1 flex gap-1 h-2.5 bg-black/60 rounded-full p-0.5 border border-white/10">
                      {Array.from({ length: selectedSurvivor.subWeaponMaxLevel }).map((_, i) => (
                        <div
                          key={i}
                          className={`flex-1 rounded-sm ${
                            i < selectedSurvivor.subWeaponLevel ? "bg-emerald-400 shadow-[0_0_6px_#39FF14]" : "bg-white/10"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => handleUpgradeWeapon(true)}
                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-black text-[10px] uppercase hover:brightness-110 active:scale-95 transition-all shadow-md shrink-0 cursor-pointer"
                  >
                    UPGRADE ({selectedSurvivor.subWeaponUpgradeCost} 🪙)
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
      )}

      {/* Kai 16-Action Sprite Showcase Modal */}
      <KaiCharacterShowcaseModal
        isOpen={isKaiSpriteLabOpen}
        onClose={() => setIsKaiSpriteLabOpen(false)}
      />
    </div>
  );
}

export default SurvivorsRosterScreen;
