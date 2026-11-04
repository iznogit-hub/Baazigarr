"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, Gem, Ticket, Sparkles, Star, Users, 
  HelpCircle, X, Shield, Swords, Flame, RotateCcw
} from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { SURVIVORS_DATA, SurvivorOperative } from "@/components/panels/SurvivorsRosterScreen";

export interface GachaPoolItem {
  id: string;
  name: string;
  title: string;
  tier: "SS" | "S" | "A" | "B" | "C";
  tierColor: string;
  tierBorder: string;
  tierBg: string;
  avatar: string;
  rate: number; // percentage
  role: string;
}

export const GACHA_POOL: GachaPoolItem[] = [
  {
    id: "kai",
    name: "Kai",
    title: "The Fool // Arcana 0",
    tier: "SS",
    tierColor: "text-[#FF2A4D]",
    tierBorder: "border-[#FF2A4D]",
    tierBg: "bg-[#FF2A4D]/20",
    avatar: "/avatars/tourist.jpg",
    rate: 0.6,
    role: "Dual Kinetic Blades",
  },
  {
    id: "aoi",
    name: "Sovereign Aoi",
    title: "Overwatch Core",
    tier: "SS",
    tierColor: "text-[#FF2A4D]",
    tierBorder: "border-[#FF2A4D]",
    tierBg: "bg-[#FF2A4D]/20",
    avatar: "/avatars/assassin_1.jpg",
    rate: 0.6,
    role: "Gauntlet Brawler",
  },
  {
    id: "trickster",
    name: "Trickster",
    title: "Neon Illusionist",
    tier: "S",
    tierColor: "text-[#FCEE0A]",
    tierBorder: "border-[#FCEE0A]",
    tierBg: "bg-[#FCEE0A]/20",
    avatar: "/avatars/assassin_2.jpg",
    rate: 3.8,
    role: "Shuriken Assassin",
  },
  {
    id: "alchemist",
    name: "Alchemist",
    title: "Soul Brewer",
    tier: "A",
    tierColor: "text-[#B026FF]",
    tierBorder: "border-[#B026FF]",
    tierBg: "bg-[#B026FF]/20",
    avatar: "/avatars/assassin_3.jpg",
    rate: 7.5,
    role: "Hex Thrower",
  },
  {
    id: "berserker",
    name: "Berserker",
    title: "Heavy Enforcer",
    tier: "A",
    tierColor: "text-[#B026FF]",
    tierBorder: "border-[#B026FF]",
    tierBg: "bg-[#B026FF]/20",
    avatar: "/avatars/assassin_4.jpg",
    rate: 7.5,
    role: "Two-Handed Cleaver",
  },
  {
    id: "minjun",
    name: "Min-Jun",
    title: "Gangnam Trainee",
    tier: "B",
    tierColor: "text-[#00F0FF]",
    tierBorder: "border-[#00F0FF]",
    tierBg: "bg-[#00F0FF]/20",
    avatar: "/agents/agent (1).jpg",
    rate: 30.0,
    role: "Shadow Trainee",
  },
  {
    id: "trainee_c",
    name: "Acolyte Bobby",
    title: "Junior Exorcist",
    tier: "C",
    tierColor: "text-slate-400",
    tierBorder: "border-slate-500",
    tierBg: "bg-slate-700/20",
    avatar: "/agents/agent (2).jpg",
    rate: 50.0,
    role: "Scout Support",
  },
];

interface AuditionGachaScreenProps {
  isOpen: boolean;
  onClose: () => void;
  onOperativeRecruited?: (operative: SurvivorOperative) => void;
}

export function AuditionGachaScreen({
  isOpen,
  onClose,
  onOperativeRecruited,
}: AuditionGachaScreenProps) {
  const { play } = useSfx();
  const [diamonds, setDiamonds] = useState(1250);
  const [tickets, setTickets] = useState(5);
  const [pityCounter, setPityCounter] = useState(8);
  const [isRatesModalOpen, setIsRatesModalOpen] = useState(false);
  
  // Results Reveal State
  const [revealedItems, setRevealedItems] = useState<GachaPoolItem[] | null>(null);
  const [isSummoning, setIsSummoning] = useState(false);

  if (!isOpen) return null;

  const pullRandomItem = (): GachaPoolItem => {
    const roll = Math.random() * 100;
    if (roll < 1.2) {
      return Math.random() < 0.5 ? GACHA_POOL[0] : GACHA_POOL[1]; // SS Tier
    } else if (roll < 5.0) {
      return GACHA_POOL[2]; // S Tier
    } else if (roll < 20.0) {
      return Math.random() < 0.5 ? GACHA_POOL[3] : GACHA_POOL[4]; // A Tier
    } else if (roll < 50.0) {
      return GACHA_POOL[5]; // B Tier
    } else {
      return GACHA_POOL[6]; // C Tier
    }
  };

  const handlePerformPulls = (count: number, costDiamonds: number) => {
    if (count === 1 && tickets > 0) {
      // Use Ticket first
      setTickets(prev => prev - 1);
    } else if (diamonds < costDiamonds) {
      play("error");
      toast.error("INSUFFICIENT DEMON DIAMONDS", {
        description: "Recharge diamonds in Black Market store.",
      });
      return;
    } else {
      setDiamonds(prev => prev - costDiamonds);
    }

    triggerHaptic("heavy");
    play("click");
    setIsSummoning(true);

    setTimeout(() => {
      const results: GachaPoolItem[] = [];
      for (let i = 0; i < count; i++) {
        results.push(pullRandomItem());
      }

      setPityCounter(prev => Math.max(0, prev - count));
      setRevealedItems(results);
      setIsSummoning(false);
      triggerHaptic("win");
      play("win");

      const hasSSTier = results.some(r => r.tier === "SS");
      if (hasSSTier) {
        toast.success("💥 SUPREME GRADE RECRUITED!", {
          description: "SS Operative joined your roster!",
        });
      }
    }, 1200);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-2 sm:p-4 select-none font-mono"
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          className="relative w-full max-w-5xl h-[94vh] max-h-[860px] bg-[#0c1017] border-2 border-slate-700 rounded-2xl flex flex-col overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)]"
          style={{
            clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))",
          }}
        >
          {/* Top Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-[#131923] border-b border-slate-800">
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  play("click");
                  onClose();
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-600 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">RETURN</span>
              </button>
              <div>
                <h2 className="text-sm sm:text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
                  <span>AUDITION</span>
                  <span className="text-slate-500">//</span>
                  <span className="text-[#00F0FF]">TALENT RECRUITMENT</span>
                </h2>
                <div className="text-[10px] text-slate-400">
                  RATE UP EVENT: SS KAI & SS SOVEREIGN AOI
                </div>
              </div>
            </div>

            {/* Currencies & Rates Info */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => {
                  play("click");
                  setIsRatesModalOpen(true);
                }}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs border border-slate-700"
              >
                <HelpCircle className="w-3.5 h-3.5 text-[#00F0FF]" />
                <span className="text-[10px] font-bold hidden sm:inline">RATES</span>
              </button>

              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-bold text-amber-400">
                <Ticket className="w-3.5 h-3.5" />
                <span className="font-black">{tickets}</span>
              </div>

              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-bold text-[#00F0FF]">
                <Gem className="w-3.5 h-3.5" />
                <span className="font-black">{diamonds.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Main Hero Showcase */}
          <div className="relative flex-1 flex flex-col justify-between p-4 sm:p-6 overflow-hidden">
            {/* Background Cyber Art */}
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity scale-105"
              style={{ backgroundImage: `url('/images/casino (2).jpg')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c1017] via-[#0c1017]/40 to-transparent pointer-events-none" />

            {/* Pity Banner Top Left */}
            <div className="relative z-10 self-start px-3 py-1.5 rounded-xl bg-black/80 border border-slate-700 backdrop-blur-md flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span className="text-[11px] font-bold text-slate-300">
                GUARANTEED S-GRADE OR HIGHER IN:{" "}
                <span className="text-[#00F0FF] font-black">{pityCounter} SEARCHES</span>
              </span>
            </div>

            {/* Center Featured Operatives Showcase Cards */}
            <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 my-auto max-w-4xl mx-auto w-full">
              {GACHA_POOL.slice(0, 4).map((op) => (
                <div
                  key={op.id}
                  className={cn(
                    "relative rounded-xl p-3 bg-slate-900/80 border flex flex-col items-center justify-between backdrop-blur-md transition-all group hover:scale-102",
                    op.tierBorder
                  )}
                  style={{
                    clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
                  }}
                >
                  {/* Tier Hexagon Badge */}
                  <div className="w-full flex items-center justify-between mb-2">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider border",
                      op.tierBg,
                      op.tierBorder,
                      op.tierColor
                    )}>
                      {op.tier} GRADE
                    </span>
                    <span className="text-[9px] font-mono text-slate-400">
                      {op.rate}% RATE
                    </span>
                  </div>

                  {/* Avatar Portrait */}
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden border border-slate-700 mb-2">
                    <img src={op.avatar} alt={op.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  </div>

                  {/* Name & Role */}
                  <div className="w-full text-center">
                    <div className="text-xs sm:text-sm font-black text-white uppercase truncate">
                      {op.name}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {op.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Summon Actions */}
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-slate-800">
              {/* Single Search Button */}
              <button
                disabled={isSummoning}
                onClick={() => handlePerformPulls(1, 180)}
                className="w-full sm:w-64 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-black text-xs uppercase tracking-wider border border-slate-600 shadow-lg active:scale-95 transition-all flex flex-col items-center justify-center gap-0.5"
              >
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#00F0FF]" />
                  <span>SEARCH 1x</span>
                </div>
                <div className="text-[10px] text-slate-400 font-mono">
                  {tickets > 0 ? "1x TICKET 🎫" : "180 DIAMONDS 💎"}
                </div>
              </button>

              {/* 10x Audition Button */}
              <button
                disabled={isSummoning}
                onClick={() => handlePerformPulls(10, 1620)}
                className="w-full sm:w-72 py-3.5 rounded-xl bg-gradient-to-r from-[#FF2A4D] to-red-600 text-white font-black text-xs uppercase tracking-widest shadow-[0_0_25px_rgba(255,42,77,0.5)] hover:brightness-110 active:scale-95 transition-all flex flex-col items-center justify-center gap-0.5"
              >
                <div className="flex items-center gap-1.5">
                  <Flame className="w-4 h-4" />
                  <span>AUDITION 10x (10% OFF)</span>
                </div>
                <div className="text-[10px] text-white/90 font-mono">
                  1,620 DIAMONDS 💎
                </div>
              </button>
            </div>
          </div>

          {/* =========================================================================
              REVEAL MODAL: FLIPPED CARDS OUTCOME
              ========================================================================= */}
          {revealedItems && (
            <div className="absolute inset-0 z-40 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-black text-white uppercase tracking-wider">
                  RECRUITMENT RESULTS
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  {revealedItems.length} Operative Candidates Signed Contracts
                </p>
              </div>

              {/* Results Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 max-w-4xl w-full mb-8">
                {revealedItems.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    className={cn(
                      "p-3 rounded-xl bg-slate-900 border flex flex-col items-center text-center",
                      item.tierBorder
                    )}
                  >
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[9px] font-black uppercase mb-1.5 border",
                      item.tierBg,
                      item.tierBorder,
                      item.tierColor
                    )}>
                      {item.tier} GRADE
                    </span>

                    <img src={item.avatar} alt={item.name} className="w-16 h-16 rounded-md object-cover border border-slate-700 mb-1.5" />
                    
                    <span className="text-xs font-black text-white uppercase truncate max-w-full">
                      {item.name}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">
                      {item.role}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Confirm / Close Button */}
              <button
                onClick={() => {
                  play("click");
                  setRevealedItems(null);
                }}
                className="px-10 py-3 rounded-xl bg-[#00F0FF] text-black font-black text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(0,240,255,0.6)] hover:brightness-110 active:scale-95 transition-all"
              >
                CONFIRM CONTRACTS ✓
              </button>
            </div>
          )}

          {/* =========================================================================
              RATES MODAL: PROBABILITIES TABLE
              ========================================================================= */}
          {isRatesModalOpen && (
            <div className="absolute inset-0 z-40 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="w-full max-w-md bg-[#131923] border border-slate-700 rounded-2xl p-5 shadow-2xl">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                  <h4 className="text-sm font-black text-white uppercase">RECRUITMENT PROBABILITIES</h4>
                  <button onClick={() => setIsRatesModalOpen(false)}>
                    <X className="w-4 h-4 text-slate-400 hover:text-white" />
                  </button>
                </div>

                <div className="space-y-2.5 text-xs font-mono">
                  <div className="flex items-center justify-between p-2 rounded bg-slate-900 border border-[#FF2A4D]/40">
                    <span className="text-[#FF2A4D] font-black">SS GRADE (Supreme)</span>
                    <span className="font-bold text-white">1.20%</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-900 border border-[#FCEE0A]/40">
                    <span className="text-[#FCEE0A] font-black">S GRADE (Elite)</span>
                    <span className="font-bold text-white">3.80%</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-900 border border-[#B026FF]/40">
                    <span className="text-[#B026FF] font-black">A GRADE (Veteran)</span>
                    <span className="font-bold text-white">15.00%</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-900 border border-[#00F0FF]/40">
                    <span className="text-[#00F0FF] font-black">B GRADE (Specialist)</span>
                    <span className="font-bold text-white">30.00%</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-900 border border-slate-700">
                    <span className="text-slate-400 font-black">C GRADE (Trainee)</span>
                    <span className="font-bold text-white">50.00%</span>
                  </div>
                </div>

                <p className="text-[10px] text-slate-400 mt-4 leading-relaxed">
                  Pity Rule: If no S-grade or higher operative is obtained within 10 searches, the 10th search is guaranteed S-grade or above.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
