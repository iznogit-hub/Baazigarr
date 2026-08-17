"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Lightbulb, Sparkles, Shield, AlertTriangle, 
  Activity, CheckCircle2, TrendingUp, HelpCircle, 
  Bot, Award, ChevronRight, Eye, ShieldCheck
} from "lucide-react";
import { generateTacticalHint, TacticalAdvice } from "@/lib/tactical-hint-engine";
import { CardData } from "@/components/ui/playing-card";
import { useSfx } from "@/hooks/use-sfx";
import { triggerHaptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";

interface TacticalAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  gameType: string;
  playerCards: CardData[];
  communityCards?: CardData[];
  gameState?: any;
  isBlind?: boolean;
  onOpenHandChart?: () => void;
}

export function TacticalAdvisorModal({
  isOpen,
  onClose,
  gameType,
  playerCards = [],
  communityCards = [],
  gameState = {},
  isBlind = false,
  onOpenHandChart
}: TacticalAdvisorModalProps) {
  const { play } = useSfx();
  const [isScanning, setIsScanning] = useState(true);

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Scanning animation trigger when opened
  useEffect(() => {
    if (isOpen) {
      setIsScanning(true);
      const timer = setTimeout(() => {
        setIsScanning(false);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [isOpen, gameType, playerCards.length]);

  if (!isOpen) return null;

  const advice: TacticalAdvice = generateTacticalHint(
    gameType,
    playerCards,
    communityCards,
    gameState,
    isBlind
  );

  const actionColors = {
    AGGRESSIVE: "bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.3)]",
    CONSERVATIVE: "bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]",
    CAUTIOUS: "bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.3)]",
    DEFENSIVE: "bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-[0_0_15px_rgba(244,63,94,0.3)]",
    NEUTRAL: "bg-[#FFB6CC]/20 text-[#FFB6CC] border-[#FFB6CC]/50 shadow-[0_0_15px_rgba(255,182,204,0.3)]",
  }[advice.actionType];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-xl overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          className="relative w-full max-w-xl bg-[#0a0709]/98 border-2 border-[#FFB6CC]/50 rounded-3xl shadow-[0_0_70px_rgba(255,182,204,0.25)] flex flex-col overflow-hidden text-white font-sans [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,20px_100%,0_calc(100%-20px))]"
        >
          {/* HEADER */}
          <div className="flex items-center justify-between p-4 sm:p-5 border-b border-[#FFB6CC]/25 bg-black/70 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#1a1214] border border-[#FFB6CC]/40 flex items-center justify-center text-[#FFB6CC] shadow-[0_0_15px_rgba(255,182,204,0.4)] shrink-0">
                <Lightbulb size={20} className="animate-pulse" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[8px] font-mono font-black uppercase tracking-widest px-2 py-0.5 rounded bg-[#FFB6CC]/20 text-[#FFB6CC] border border-[#FFB6CC]/35">
                    TACTICAL ADVISOR
                  </span>
                  <span className="text-[9px] font-mono text-[#8a7076] uppercase">
                    PROBABILITY & GTO COACH
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black uppercase text-white tracking-wider font-orbitron mt-0.5 truncate">
                  {advice.gameName} — <span className="text-[#FFB6CC]">EXPERT HINT</span>
                </h3>
              </div>
            </div>

            <button
              onClick={() => {
                play("click");
                triggerHaptic("tap");
                onClose();
              }}
              className="w-9 h-9 rounded-xl bg-[#1a1214] hover:bg-[#251a1e] border border-[#FFB6CC]/40 flex items-center justify-center text-[#FFB6CC] hover:text-white transition-all cursor-pointer shrink-0"
            >
              <X size={18} />
            </button>
          </div>

          {/* SCANNING OVERLAY */}
          {isScanning ? (
            <div className="p-12 flex flex-col items-center justify-center gap-4 text-center">
              <div className="w-12 h-12 border-2 border-[#FFB6CC] border-t-transparent rounded-full animate-spin shadow-[0_0_20px_rgba(255,182,204,0.6)]" />
              <div className="space-y-1 font-mono">
                <span className="text-xs uppercase tracking-widest text-[#FFB6CC] font-bold block animate-pulse">
                  COMPUTING TABLE DYNAMICS & EQUITY...
                </span>
                <span className="text-[10px] text-[#8a7076]">
                  Consulting {advice.expertName}...
                </span>
              </div>
            </div>
          ) : (
            /* CONTENT BODY */
            <div className="p-4 sm:p-6 space-y-4 overflow-y-auto max-h-[75vh]">
              
              {/* Expert Profile Strip */}
              <div className="flex items-center justify-between gap-3 p-3 bg-black/60 border border-white/10 rounded-2xl">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-[#1a1214] border border-[#FFB6CC]/40 flex items-center justify-center text-[#FFB6CC] font-black text-xs font-orbitron shrink-0">
                    <Award size={16} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-black font-orbitron text-white truncate block">
                      {advice.expertName}
                    </span>
                    <span className="text-[9px] font-mono text-[#8a7076] truncate block">
                      {advice.expertTitle}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[9px] font-mono font-black uppercase px-2 py-0.5 rounded bg-black/80 border border-white/20 text-[#FFB6CC]">
                    {advice.riskLevel} RISK
                  </span>
                </div>
              </div>

              {/* Primary Recommended Move Box */}
              <div className={cn("p-4 rounded-2xl border text-center space-y-2", actionColors)}>
                <span className="text-[9px] font-mono font-black uppercase tracking-[0.25em] opacity-80 block">
                  OPTIMAL MOVE RECOMMENDATION
                </span>
                <h4 className="text-sm sm:text-base font-black font-orbitron uppercase tracking-wide">
                  {advice.recommendedAction}
                </h4>
                
                {/* Confidence Bar */}
                <div className="flex items-center justify-center gap-3 pt-1">
                  <div className="w-36 h-2 bg-black/70 border border-white/20 overflow-hidden rounded-full">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${advice.confidenceScore}%` }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-[#c9839a] to-[#FFB6CC] shadow-[0_0_8px_rgba(255,182,204,0.8)]"
                    />
                  </div>
                  <span className="text-[10px] font-mono font-black">{advice.confidenceScore}% CONFIDENCE</span>
                </div>
              </div>

              {/* Strategic Rationale & Statistical Insight */}
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-[#140e11] border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono font-black text-[#FFB6CC] uppercase">
                    <TrendingUp size={14} /> STRATEGIC RATIONALE
                  </div>
                  <p className="text-xs font-mono text-neutral-200 leading-relaxed">
                    {advice.strategicRationale}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-black/50 border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono font-black text-cyan-400 uppercase">
                    <Activity size={14} /> MATHEMATICAL / PROBABILITY INSIGHT
                  </div>
                  <p className="text-xs font-mono text-neutral-300 leading-relaxed">
                    {advice.statisticalInsight}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-start gap-2.5">
                  <Sparkles size={14} className="text-amber-400 shrink-0 mt-0.5" />
                  <p className="text-[11px] font-mono text-neutral-400 leading-tight">
                    <span className="text-white font-bold">Pro Tip: </span>
                    {advice.proTip}
                  </p>
                </div>
              </div>

              {/* Transparency / Non-Cheating Clarification */}
              <div className="p-2.5 rounded-xl bg-black/80 border border-white/10 flex items-center gap-2 text-[9px] font-mono text-[#8a7076]">
                <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
                <span>
                  Tactical Coach Disclaimer: Advisory is computed via statistical game theory and public table data. It does not predict random RNG cards or alter game outcomes.
                </span>
              </div>

            </div>
          )}

          {/* FOOTER */}
          <div className="p-4 border-t border-[#FFB6CC]/20 bg-black/80 flex flex-col sm:flex-row items-center justify-between gap-2.5">
            {onOpenHandChart && (
              <button
                onClick={() => {
                  play("click");
                  triggerHaptic("tap");
                  onClose();
                  onOpenHandChart();
                }}
                className="w-full sm:w-auto px-4 py-2 bg-[#1a1214] hover:bg-[#251a1e] border border-[#FFB6CC]/40 text-[#FFB6CC] font-mono font-black text-xs uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Award size={13} /> FULL HAND RANKINGS (H)
              </button>
            )}

            <button
              onClick={() => {
                play("click");
                triggerHaptic("tap");
                onClose();
              }}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-orbitron font-black text-xs uppercase rounded-xl shadow-[0_0_15px_rgba(255,182,204,0.4)] transition-all cursor-pointer ml-auto"
            >
              GOT IT (RESUME MATCH)
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default TacticalAdvisorModal;
