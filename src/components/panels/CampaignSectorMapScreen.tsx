"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, MapPin, Fuel, Gem, Coins, Star, ShieldAlert, 
  Swords, Zap, Crosshair, Sparkles, Award, Lock, CheckCircle2,
  ChevronRight, RefreshCw, Flame, AlertTriangle
} from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export interface MapDistrictNode {
  id: string;
  number: number;
  name: string;
  district: string;
  level: number;
  recommendedCp: number;
  danger: "SAFE" | "NORMAL" | "HIGH" | "EXTREME" | "BOSS";
  dangerColor: string;
  dangerBg: string;
  stars: number;
  maxStars: number;
  isLocked: boolean;
  isCleared: boolean;
  isCurrent: boolean;
  bossName?: string;
  bossTitle?: string;
  staminaCost: number;
  coords: { x: number; y: number }; // percentage 0-100 on map
  loot: {
    name: string;
    icon: string;
    rarity: "common" | "rare" | "epic" | "legendary";
    amount: string;
  }[];
  briefing: string;
}

export const CAMPAIGN_CHAPTER_1_NODES: MapDistrictNode[] = [
  {
    id: "node_1",
    number: 1,
    name: "Gangnam Gas Station",
    district: "Sector 01 - Seoul Grid",
    level: 1,
    recommendedCp: 1200,
    danger: "NORMAL",
    dangerColor: "text-emerald-400",
    dangerBg: "bg-emerald-500/20 border-emerald-500/50",
    stars: 3,
    maxStars: 3,
    isLocked: false,
    isCleared: true,
    isCurrent: false,
    staminaCost: 10,
    coords: { x: 18, y: 72 },
    loot: [
      { name: "PopCoins", icon: "🪙", rarity: "common", amount: "1,500" },
      { name: "Soul Slag", icon: "🔥", rarity: "rare", amount: "12" },
      { name: "Food Ration", icon: "🥫", rarity: "common", amount: "3" },
    ],
    briefing: "First wave of rogue trainees reported looting fuel cells. Neutralize low-level poltergeists.",
  },
  {
    id: "node_2",
    number: 2,
    name: "Abandoned Hospital",
    district: "Sector 01 - Seoul Grid",
    level: 3,
    recommendedCp: 3200,
    danger: "HIGH",
    dangerColor: "text-amber-400",
    dangerBg: "bg-amber-500/20 border-amber-500/50",
    stars: 2,
    maxStars: 3,
    isLocked: false,
    isCleared: false,
    isCurrent: true,
    staminaCost: 10,
    coords: { x: 38, y: 48 },
    loot: [
      { name: "Demon Diamonds", icon: "💎", rarity: "rare", amount: "60" },
      { name: "Medical Kit", icon: "💉", rarity: "rare", amount: "2" },
      { name: "Obsidian Scrap", icon: "⚙️", rarity: "epic", amount: "4" },
    ],
    briefing: "Cursed medical androids haunting surgical ward B. Heavy spectral interference detected.",
  },
  {
    id: "node_3",
    number: 3,
    name: "Metro Station Concourse",
    district: "Sector 01 - Seoul Grid",
    level: 5,
    recommendedCp: 6500,
    danger: "HIGH",
    dangerColor: "text-amber-400",
    dangerBg: "bg-amber-500/20 border-amber-500/50",
    stars: 0,
    maxStars: 3,
    isLocked: false,
    isCleared: false,
    isCurrent: false,
    staminaCost: 10,
    coords: { x: 60, y: 62 },
    loot: [
      { name: "Eridium Core", icon: "🔮", rarity: "epic", amount: "1" },
      { name: "PopCoins", icon: "🪙", rarity: "common", amount: "3,200" },
      { name: "Combat Stunner", icon: "⚡", rarity: "rare", amount: "1" },
    ],
    briefing: "Subway tunnels occupied by mutant dance crew. Expect high-velocity sweep attacks.",
  },
  {
    id: "node_4",
    number: 4,
    name: "Cursed Shopping Mall",
    district: "Sector 01 - Seoul Grid",
    level: 7,
    recommendedCp: 12800,
    danger: "EXTREME",
    dangerColor: "text-rose-400",
    dangerBg: "bg-rose-500/20 border-rose-500/50",
    stars: 0,
    maxStars: 3,
    isLocked: true,
    isCleared: false,
    isCurrent: false,
    staminaCost: 15,
    coords: { x: 75, y: 32 },
    loot: [
      { name: "SS Shard Cache", icon: "🎴", rarity: "legendary", amount: "5" },
      { name: "Demon Diamonds", icon: "💎", rarity: "rare", amount: "120" },
      { name: "Arcana Alloy", icon: "🛡️", rarity: "epic", amount: "8" },
    ],
    briefing: "Glass atrium infested with Grade 1 Siren. Ear protection and hyper-armor recommended.",
  },
  {
    id: "node_5",
    number: 5,
    name: "Agency Penthouse [BOSS]",
    district: "Sector 01 - Seoul Grid",
    level: 10,
    recommendedCp: 24000,
    danger: "BOSS",
    dangerColor: "text-[#FF2A4D]",
    dangerBg: "bg-[#FF2A4D]/25 border-[#FF2A4D]",
    stars: 0,
    maxStars: 3,
    isLocked: true,
    isCleared: false,
    isCurrent: false,
    bossName: "Overlord Min-Jun",
    bossTitle: "Seoul Special Grade Archon",
    staminaCost: 20,
    coords: { x: 86, y: 18 },
    loot: [
      { name: "Overlord Crown", icon: "👑", rarity: "legendary", amount: "1" },
      { name: "SS Ticket", icon: "🎫", rarity: "legendary", amount: "1" },
      { name: "Demon Diamonds", icon: "💎", rarity: "rare", amount: "300" },
      { name: "Soul Slag", icon: "🔥", rarity: "epic", amount: "150" },
    ],
    briefing: "The CEO of Hell Entertainment. 4-bar hyper meter, unblockable phase transitions, and frame-trap sweeps.",
  },
];

interface CampaignSectorMapScreenProps {
  isOpen: boolean;
  onClose: () => void;
  onDeployClash?: (node: MapDistrictNode) => void;
}

export function CampaignSectorMapScreen({
  isOpen,
  onClose,
  onDeployClash,
}: CampaignSectorMapScreenProps) {
  const { play } = useSfx();
  const [selectedNodeId, setSelectedNodeId] = useState<string>("node_2");
  const [stamina, setStamina] = useState(48);
  const maxStamina = 50;

  if (!isOpen) return null;

  const selectedNode = CAMPAIGN_CHAPTER_1_NODES.find(n => n.id === selectedNodeId) || CAMPAIGN_CHAPTER_1_NODES[1];
  const totalStars = CAMPAIGN_CHAPTER_1_NODES.reduce((acc, curr) => acc + curr.stars, 0);
  const maxChapterStars = CAMPAIGN_CHAPTER_1_NODES.reduce((acc, curr) => acc + curr.maxStars, 0);

  const handleSelectNode = (node: MapDistrictNode) => {
    if (node.isLocked) {
      play("error");
      triggerHaptic("heavy");
      toast.error("DISTRICT LOCKED", {
        description: `Clear previous stages to unlock ${node.name}.`,
      });
      return;
    }
    triggerHaptic("tap");
    play("click");
    setSelectedNodeId(node.id);
  };

  const handleSweep = () => {
    if (stamina < selectedNode.staminaCost) {
      play("error");
      toast.error("INSUFFICIENT STAMINA", { description: "Wait for fuel replenishment or recharge." });
      return;
    }
    triggerHaptic("win");
    play("win");
    setStamina(prev => prev - selectedNode.staminaCost);
    toast.success("RAID / SWEEP SUCCESSFUL! ⚡", {
      description: `Harvested: +${selectedNode.loot[0].amount} ${selectedNode.loot[0].name} and +${selectedNode.loot[1].amount} ${selectedNode.loot[1].name}`,
    });
  };

  const handleExplore = () => {
    if (stamina < selectedNode.staminaCost) {
      play("error");
      toast.error("INSUFFICIENT STAMINA", { description: "Recharge fuel to deploy." });
      return;
    }
    triggerHaptic("win");
    play("win");
    setStamina(prev => prev - selectedNode.staminaCost);
    if (onDeployClash) {
      onDeployClash(selectedNode);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 select-none font-mono"
      >
        {/* Main Tactical Slate Window */}
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-6xl h-[94vh] max-h-[860px] bg-[#0c1017] border-2 border-slate-700/80 rounded-2xl flex flex-col overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)]"
          style={{
            clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))",
          }}
        >
          {/* =========================================================================
              1. TOP HEADER BAR: Back Button + District Name + Currency Ticker
              ========================================================================= */}
          <div className="relative z-20 flex items-center justify-between px-4 sm:px-6 py-3 bg-[#131923] border-b border-slate-800">
            {/* Back Button & Title */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  play("click");
                  triggerHaptic("tap");
                  onClose();
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-600 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">RETURN</span>
              </button>

              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black text-[#00F0FF] uppercase tracking-widest">
                    CAMPAIGN OPERATION
                  </span>
                  <span className="text-xs text-slate-500 font-bold">/</span>
                  <span className="text-xs font-black text-white uppercase tracking-wider">
                    SELECT LOCATION
                  </span>
                </div>
                <div className="text-[11px] text-slate-400">
                  Chapter 1: The Outbreak • {totalStars}/{maxChapterStars} ★
                </div>
              </div>
            </div>

            {/* Currency Badges */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Stamina / Fuel */}
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-bold">
                <Fuel className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-amber-400 font-black">{stamina}</span>
                <span className="text-slate-500">/{maxStamina}</span>
              </div>

              {/* Demon Diamonds */}
              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-bold text-[#00F0FF]">
                <Gem className="w-3.5 h-3.5" />
                <span className="font-black">1,250</span>
              </div>

              {/* PopCoins */}
              <div className="hidden sm:flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-bold text-[#FCEE0A]">
                <Coins className="w-3.5 h-3.5" />
                <span className="font-black">25,000</span>
              </div>
            </div>
          </div>

          {/* =========================================================================
              2. MAIN BODY: Interactive Map Canvas (Left 65%) + Stage Inspector (Right 35%)
              ========================================================================= */}
          <div className="relative flex-1 flex flex-col lg:flex-row overflow-hidden">
            
            {/* LEFT / CENTER: Tactical Grid Sector Map */}
            <div className="relative flex-1 h-[45vh] lg:h-full overflow-hidden bg-[#0a0d14] border-b lg:border-b-0 lg:border-r border-slate-800">
              {/* Map Tactical Background Image with Blue/Green Scanline Grid */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity scale-105"
                style={{ backgroundImage: `url('/images/casino (1).jpg')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0a0d14] via-transparent to-[#0a0d14]/80 pointer-events-none" />
              <div className="absolute inset-0 bg-[radial-gradient(#00f0ff_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

              {/* Map Route SVG connecting nodes */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
                <defs>
                  <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#FF2A4D" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                {CAMPAIGN_CHAPTER_1_NODES.map((node, i) => {
                  if (i === CAMPAIGN_CHAPTER_1_NODES.length - 1) return null;
                  const nextNode = CAMPAIGN_CHAPTER_1_NODES[i + 1];
                  return (
                    <line
                      key={`line_${node.id}_${nextNode.id}`}
                      x1={`${node.coords.x}%`}
                      y1={`${node.coords.y}%`}
                      x2={`${nextNode.coords.x}%`}
                      y2={`${nextNode.coords.y}%`}
                      stroke="url(#routeGradient)"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                      className="animate-pulse"
                    />
                  );
                })}
              </svg>

              {/* District Node Markers */}
              {CAMPAIGN_CHAPTER_1_NODES.map((node) => {
                const isSelected = selectedNodeId === node.id;
                return (
                  <div
                    key={node.id}
                    onClick={() => handleSelectNode(node)}
                    style={{ left: `${node.coords.x}%`, top: `${node.coords.y}%` }}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center group cursor-pointer transition-transform duration-200",
                      isSelected ? "scale-110 z-30" : "hover:scale-105",
                      node.isLocked && "opacity-50 cursor-not-allowed"
                    )}
                  >
                    {/* Pulsing Ripple if Current Active Node */}
                    {node.isCurrent && (
                      <span className="absolute -inset-3 rounded-full bg-[#00F0FF]/30 animate-ping pointer-events-none" />
                    )}

                    {/* Node Hexagon Icon */}
                    <div
                      className={cn(
                        "relative w-12 h-12 flex items-center justify-center font-black transition-all shadow-lg",
                        isSelected
                          ? "bg-[#00F0FF] text-black border-2 border-white shadow-[0_0_20px_rgba(0,240,255,0.7)]"
                          : node.isCleared
                          ? "bg-slate-800 text-emerald-400 border-2 border-emerald-500"
                          : node.isLocked
                          ? "bg-slate-900 text-slate-500 border border-slate-700"
                          : "bg-slate-800 text-amber-400 border-2 border-amber-500"
                      )}
                      style={{
                        clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                      }}
                    >
                      {node.isLocked ? (
                        <Lock className="w-5 h-5 text-slate-500" />
                      ) : node.danger === "BOSS" ? (
                        <Flame className={cn("w-5 h-5", isSelected ? "text-black" : "text-rose-400")} />
                      ) : (
                        <span className="text-sm font-black">{node.number}</span>
                      )}
                    </div>

                    {/* Node Tag Capsule */}
                    <div className={cn(
                      "mt-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider whitespace-nowrap shadow-md backdrop-blur-md transition-colors",
                      isSelected
                        ? "bg-[#00F0FF] text-black border border-white"
                        : "bg-black/85 text-slate-200 border border-slate-700"
                    )}>
                      {node.name}
                    </div>

                    {/* Star Rating Under Node */}
                    {!node.isLocked && (
                      <div className="flex items-center gap-0.5 mt-0.5">
                        {[1, 2, 3].map((star) => (
                          <Star
                            key={star}
                            className={cn(
                              "w-2.5 h-2.5",
                              star <= node.stars ? "text-amber-400 fill-amber-400" : "text-slate-600"
                            )}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Bottom Left Chapter Milestones */}
              <div className="absolute left-4 bottom-4 z-20 hidden sm:flex items-center gap-3 px-3.5 py-2 rounded-xl bg-black/80 border border-slate-800 backdrop-blur-md">
                <div className="text-[10px] font-bold text-slate-400 uppercase">
                  CHAPTER STARS:
                </div>
                <div className="flex items-center gap-1 text-xs font-black text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{totalStars} / {maxChapterStars}</span>
                </div>
                <div className="h-4 w-px bg-slate-700" />
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-slate-400">MILESTONE 10★:</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[9px] font-black border border-emerald-500/30">
                    CLAIMED ✓
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Selected Node Dossier & Launch Deck */}
            <div className="w-full lg:w-[380px] bg-[#0c1017] flex flex-col justify-between p-4 sm:p-5 overflow-y-auto">
              
              {/* Node Summary */}
              <div className="space-y-4">
                {/* Node Title & Hazard Badge */}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase">
                      STAGE {selectedNode.number} // {selectedNode.district}
                    </span>
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-black tracking-wider uppercase border",
                      selectedNode.dangerBg,
                      selectedNode.dangerColor
                    )}>
                      {selectedNode.danger} HAZARD
                    </span>
                  </div>
                  <h2 className="text-xl font-black text-white uppercase tracking-tight mt-1">
                    {selectedNode.name}
                  </h2>
                </div>

                {/* Stars Progress */}
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-bold uppercase">CLEAR RATING:</span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3].map((star) => (
                      <Star
                        key={star}
                        className={cn(
                          "w-4 h-4",
                          star <= selectedNode.stars
                            ? "text-amber-400 fill-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]"
                            : "text-slate-600"
                        )}
                      />
                    ))}
                    <span className="text-xs font-black text-white ml-1">
                      {selectedNode.stars}/3
                    </span>
                  </div>
                </div>

                {/* Tactical Briefing & Recommended CP */}
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-bold uppercase">RECOMMENDED CP:</span>
                    <span className="font-black text-[#FCEE0A]">{selectedNode.recommendedCp.toLocaleString()} CP</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-bold uppercase">ENERGY COST:</span>
                    <span className="font-black text-amber-400 flex items-center gap-1">
                      <Fuel className="w-3.5 h-3.5" />
                      {selectedNode.staminaCost} STAMINA
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed pt-1 border-t border-slate-800/60">
                    &quot;{selectedNode.briefing}&quot;
                  </p>
                </div>

                {/* Boss Details if Boss Stage */}
                {selectedNode.bossName && (
                  <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/40">
                    <div className="text-[10px] font-black text-rose-400 uppercase tracking-widest">
                      SECTOR APEX THREAT
                    </div>
                    <div className="text-sm font-black text-white uppercase mt-0.5">
                      {selectedNode.bossName}
                    </div>
                    <div className="text-[10px] text-rose-300/80">
                      {selectedNode.bossTitle}
                    </div>
                  </div>
                )}

                {/* Possible Loot Drops */}
                <div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">
                    FIRST CLEAR & REPEAT SPOILS:
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {selectedNode.loot.map((item, idx) => (
                      <div
                        key={idx}
                        className={cn(
                          "p-2 rounded-lg bg-slate-900 border text-center flex flex-col items-center justify-center gap-1",
                          item.rarity === "legendary"
                            ? "border-amber-500/50 bg-amber-500/5"
                            : item.rarity === "epic"
                            ? "border-purple-500/50 bg-purple-500/5"
                            : "border-slate-800"
                        )}
                      >
                        <span className="text-lg">{item.icon}</span>
                        <span className="text-[10px] font-bold text-white truncate max-w-full">
                          {item.name}
                        </span>
                        <span className="text-[9px] font-mono text-slate-400">
                          +{item.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Action Deck */}
              <div className="pt-4 border-t border-slate-800 space-y-2 mt-4">
                {/* Fast Sweep Button (If already cleared 3 stars) */}
                {selectedNode.stars === 3 && (
                  <button
                    onClick={handleSweep}
                    className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-black uppercase tracking-wider border border-slate-600 transition-all active:scale-95 flex items-center justify-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-[#00F0FF]" />
                    <span>QUICK SWEEP (⛽ {selectedNode.staminaCost})</span>
                  </button>
                )}

                {/* Primary Clashing Explore Button */}
                <button
                  onClick={handleExplore}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FF2A4D] to-red-600 text-white font-black text-sm uppercase tracking-widest shadow-[0_0_20px_rgba(255,42,77,0.5)] hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2"
                >
                  <Swords className="w-4 h-4" />
                  <span>EXPLORE DISTRICT (⛽ {selectedNode.staminaCost})</span>
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
