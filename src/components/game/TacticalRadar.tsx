"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, ChevronDown, ChevronUp, Sparkles, Shield, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { evaluateHand as evaluateTeenPatti } from "@/lib/teen-patti-engine";
import { evaluate7CardHand as evaluatePoker } from "@/lib/poker-engine";
import { BlackjackEngine } from "@/lib/blackjack-engine";
import { CardData } from "@/components/ui/playing-card";

interface TacticalRadarProps {
  gameType: string;
  playerCards: CardData[];
  communityCards?: CardData[];
  status?: string;
  isBlind?: boolean;
  className?: string;
  onOpenHint?: () => void;
}

export default function TacticalRadar({
  gameType,
  playerCards = [],
  communityCards = [],
  status = "ACTIVE",
  isBlind = false,
  className,
  onOpenHint
}: TacticalRadarProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const evaluation = useMemo(() => {
    if ((isBlind && status === "ACTIVE") || !playerCards || playerCards.length === 0) {
      return {
        label: "CARDS CONCEALED",
        scorePercentage: 50,
        subtext: "Blind state active. See cards to calculate odds.",
        tier: "neutral" as const
      };
    }

    switch (gameType) {
      case "TEEN_PATTI": {
        if (playerCards.length < 3) return null;
        const res = evaluateTeenPatti(playerCards);
        const scorePct = Math.min(99, Math.max(15, Math.round((res.score / 6150000) * 100)));
        const tier = res.rank === "TRAIL" || res.rank === "PURE_SEQUENCE" ? "god" :
                     res.rank === "SEQUENCE" || res.rank === "COLOR" ? "strong" :
                     res.rank === "PAIR" ? "moderate" : "weak";
        return {
          label: res.name,
          scorePercentage: scorePct,
          subtext: `Formation: ${res.rank.replace(/_/g, " ")} • Power ${scorePct}%`,
          tier
        };
      }

      case "POKER": {
        const fullCards = [...playerCards, ...communityCards];
        const score = evaluatePoker(fullCards);
        const scorePct = Math.min(99, Math.max(10, Math.round((score / 100) * 100)));
        let name = "Vanguard Unit";
        if (score >= 90) name = "Apex Royal Deluge";
        else if (score >= 80) name = "Tier 4 Titan Quads";
        else if (score >= 70) name = "Full Agency Lineup";
        else if (score >= 60) name = "Harmonic Surge";
        else if (score >= 50) name = "Continuous Rush";
        else if (score >= 40) name = "Triple Infiltrator";
        else if (score >= 30) name = "Dual Stance";
        else if (score >= 20) name = "Cipher Pair";

        const tier = score >= 60 ? "god" : score >= 30 ? "strong" : score >= 20 ? "moderate" : "weak";
        return {
          label: name,
          scorePercentage: scorePct,
          subtext: `${fullCards.length} Arcana Seals • Combat Index: ${score}`,
          tier
        };
      }

      case "BLACKJACK": {
        const score = BlackjackEngine.calculateScore(playerCards);
        const bustRisk = score > 16 ? 75 : score > 14 ? 50 : score > 11 ? 25 : 0;
        const is21 = score === 21;
        const isBust = score > 21;

        return {
          label: isBust ? "OVERHEAT (>21)" : is21 ? "LIMIT BREAK 21!" : `FREQUENCY: ${score}`,
          scorePercentage: isBust ? 0 : Math.round((score / 21) * 100),
          subtext: isBust ? "Demonic core overheated" : is21 ? "1080p Limit Break primed" : `Overheat Risk: ${bustRisk}%`,
          tier: is21 ? "god" : score >= 18 ? "strong" : score >= 12 ? "moderate" : "weak"
        };
      }

      case "BACCARAT": {
        const score = playerCards.reduce((acc, c) => {
          if (["10", "J", "Q", "K"].includes(c?.value)) return acc;
          if (c?.value === "A") return acc + 1;
          return acc + (parseInt(c?.value, 10) || 0);
        }, 0) % 10;

        return {
          label: score === 9 ? "NATURAL 9" : score === 8 ? "NATURAL 8" : `TOTAL VALUE: ${score}`,
          scorePercentage: Math.round((score / 9) * 100),
          subtext: score >= 8 ? "Natural Win threshold" : "Standard Baccarat total",
          tier: score >= 8 ? "god" : score >= 6 ? "strong" : "weak"
        };
      }

      case "HI_LO": {
        const topCard = playerCards[playerCards.length - 1];
        const valMap: Record<string, number> = { "A": 1, "2": 2, "3": 3, "4": 4, "5": 5, "6": 6, "7": 7, "8": 8, "9": 9, "10": 10, "J": 11, "Q": 12, "K": 13 };
        const num = valMap[topCard?.value] || 7;
        const higherOdds = Math.round(((13 - num) / 12) * 100);
        const lowerOdds = 100 - higherOdds;

        return {
          label: `BASE: ${topCard?.value || "7"} (${num}/13)`,
          scorePercentage: Math.max(higherOdds, lowerOdds),
          subtext: `Higher Odds: ${higherOdds}% • Lower Odds: ${lowerOdds}%`,
          tier: Math.max(higherOdds, lowerOdds) >= 70 ? "strong" : "moderate"
        };
      }

      default: {
        return {
          label: `PROTOCOL: ${gameType.replace(/_/g, " ")}`,
          scorePercentage: 70,
          subtext: `${playerCards.length} cards held in active hand`,
          tier: "neutral" as const
        };
      }
    }
  }, [gameType, playerCards, communityCards, isBlind]);

  if (!evaluation) return null;

  const colorStyles = {
    god: "border-[#00F0FF] text-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.4)] bg-[#00F0FF]/10",
    strong: "border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)] bg-emerald-950/40",
    moderate: "border-amber-500 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.25)] bg-amber-950/40",
    weak: "border-red-500 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.25)] bg-red-950/40",
    neutral: "border-neutral-700 text-neutral-400 bg-black/60"
  }[evaluation.tier];

  return (
    <div className={cn("w-full max-w-sm mx-auto font-mono select-none z-20", className)}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "border backdrop-blur-md px-3 py-1.5 transition-all duration-300 cursor-pointer [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))]",
          colorStyles
        )}
        onClick={() => setIsExpanded(prev => !prev)}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Activity size={13} className="animate-pulse" />
            <span className="text-[10px] font-black tracking-widest uppercase">
              {evaluation.label}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-14 h-1.5 bg-black/70 border border-white/15 overflow-hidden rounded-none">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${evaluation.scorePercentage}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={cn(
                  "h-full",
                  evaluation.tier === "god" ? "bg-[#00F0FF]" :
                  evaluation.tier === "strong" ? "bg-emerald-400" :
                  evaluation.tier === "moderate" ? "bg-amber-400" : "bg-red-400"
                )}
              />
            </div>
            <span className="text-[9px] font-bold">{evaluation.scorePercentage}%</span>
            {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </div>
        </div>

        {/* Expandable Telemetry Drawer */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-1.5 pt-1.5 border-t border-white/10 text-[9px] text-neutral-300 flex justify-between items-center gap-2"
            >
              <span className="truncate">{evaluation.subtext}</span>
              {onOpenHint ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenHint();
                  }}
                  className="px-2 py-0.5 bg-[#00F0FF]/20 hover:bg-[#00F0FF] hover:text-black text-[#00F0FF] text-[8px] font-bold uppercase rounded transition-all cursor-pointer shrink-0"
                >
                  💡 ADVISOR HINT
                </button>
              ) : (
                <span className="text-[8px] uppercase tracking-widest text-[#00F0FF]/70 shrink-0">TACTICAL HUD</span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
