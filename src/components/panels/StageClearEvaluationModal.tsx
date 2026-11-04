"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Check, Video, Trophy, Sparkles, Award } from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface StageClearEvaluationModalProps {
  isOpen: boolean;
  stageName?: string;
  starsAchieved?: number;
  xpEarned?: number;
  coinsEarned?: number;
  onConfirm: () => void;
}

export function StageClearEvaluationModal({
  isOpen,
  stageName = "Chapter 2-3 // Neo-Tokyo Sector",
  starsAchieved = 3,
  xpEarned = 2350,
  coinsEarned = 1500,
  onConfirm,
}: StageClearEvaluationModalProps) {
  const { play } = useSfx();
  const [hasMultiplied, setHasMultiplied] = useState(false);

  if (!isOpen) return null;

  const handleClaim = (multiplier: number) => {
    triggerHaptic("win");
    play("win");
    if (multiplier === 2) {
      setHasMultiplied(true);
      toast.success("2X BROADCAST REWARD BONUS CLAIMED! 🎬✨", {
        description: `Total PopCoins: +${(coinsEarned * 2).toLocaleString()} 🪙`,
      });
    } else {
      toast.success("STAGE CLEARED! 🏆", {
        description: `Earned +${coinsEarned.toLocaleString()} 🪙 and +${xpEarned} XP`,
      });
    }
    setTimeout(() => {
      onConfirm();
    }, 800);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-md p-3 sm:p-5 select-none font-mono"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative w-full max-w-xl bg-[#0c1017] border-2 border-slate-700 rounded-2xl flex flex-col items-center p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.95)]"
          style={{
            clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))",
          }}
        >
          {/* Header Title */}
          <div className="text-xs text-slate-400 font-bold uppercase mb-1">
            {stageName}
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-wider uppercase mb-4 drop-shadow-[0_0_20px_rgba(0,240,255,0.7)]">
            STAGE CLEAR!
          </h2>

          {/* 3 Large Animated Stars */}
          <div className="flex items-center justify-center gap-3 my-2">
            {[1, 2, 3].map((starNum) => {
              const isFilled = starNum <= starsAchieved;
              return (
                <motion.div
                  key={starNum}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: starNum * 0.2, type: "spring", stiffness: 300 }}
                >
                  <Star
                    className={cn(
                      "w-12 h-12 sm:w-14 sm:h-14 transition-all",
                      isFilled
                        ? "text-amber-400 fill-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.8)]"
                        : "text-slate-700 fill-slate-800"
                    )}
                  />
                </motion.div>
              );
            })}
          </div>

          {/* Level Progress Bar */}
          <div className="w-full max-w-md my-4 p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="flex items-center justify-between text-xs font-bold mb-1.5">
              <span className="text-[#00F0FF]">OPERATIVE LEVEL 3</span>
              <span className="text-slate-400 font-mono">+{xpEarned} XP</span>
            </div>
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
              <div
                className="h-full bg-gradient-to-r from-[#00F0FF] to-emerald-400 transition-all duration-1000"
                style={{ width: "75%" }}
              />
            </div>
          </div>

          {/* 3-Star Objectives Checklist */}
          <div className="w-full max-w-md p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-left space-y-1.5 text-xs font-mono my-2">
            <div className="flex items-center gap-2 text-emerald-400">
              <Check className="w-4 h-4" />
              <span>KILL 30 ROGUE TRAINEES</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-400">
              <Check className="w-4 h-4" />
              <span>LAND 3-HIT FRAME TRAP COMBO</span>
            </div>
            <div className={cn(
              "flex items-center gap-2",
              starsAchieved === 3 ? "text-emerald-400" : "text-slate-600 line-through"
            )}>
              <Check className="w-4 h-4" />
              <span>CLEAR UNDER 90 SECONDS</span>
            </div>
          </div>

          {/* Rewards Spoils Row */}
          <div className="w-full max-w-md my-4">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-left mb-2">
              BATTLE SPOILS:
            </div>
            <div className="grid grid-cols-4 gap-2">
              <div className="p-2 rounded-xl bg-slate-900 border border-amber-500/40 text-center">
                <span className="text-xl">💉</span>
                <div className="text-[10px] font-black text-amber-400 mt-0.5">BONUS</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-xl">💣</span>
                <div className="text-[10px] font-black text-white mt-0.5">x1</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-900 border border-[#00F0FF]/40 text-center">
                <span className="text-xl">🪙</span>
                <div className="text-[10px] font-black text-[#FCEE0A] mt-0.5">+{coinsEarned}</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-900 border border-purple-500/40 text-center">
                <span className="text-xl">🔥</span>
                <div className="text-[10px] font-black text-purple-300 mt-0.5">+15</div>
              </div>
            </div>
          </div>

          {/* Buttons: Claim vs 2x Claim */}
          <div className="w-full max-w-md flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              onClick={() => handleClaim(1)}
              className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-black text-xs uppercase border border-slate-600 transition-all active:scale-95"
            >
              CLAIM REWARDS
            </button>

            <button
              onClick={() => handleClaim(2)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-[#FCEE0A] text-black font-black text-xs uppercase shadow-[0_0_20px_rgba(252,238,10,0.6)] hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <Video className="w-4 h-4" />
              <span>2X CLAIM (BROADCAST)</span>
            </button>
          </div>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
