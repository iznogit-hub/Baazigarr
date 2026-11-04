"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Video, RotateCw } from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export interface RouletteSlice {
  id: number;
  name: string;
  amount: string;
  icon: string;
  color: string;
}

export const ROULETTE_SLICES: RouletteSlice[] = [
  { id: 0, name: "Battery Pack", amount: "x10", icon: "🔋", color: "#00F0FF" },
  { id: 1, name: "Field Manual", amount: "x5", icon: "📖", color: "#00F0FF" },
  { id: 2, name: "Medical Syringe", amount: "x5", icon: "💉", color: "#FF2A4D" },
  { id: 3, name: "Eridium Bolts", amount: "x10", icon: "🔩", color: "#94A3B8" },
  { id: 4, name: "Food Ration", amount: "x5", icon: "🌽", color: "#FCEE0A" },
  { id: 5, name: "Combat EXP", amount: "x5", icon: "💪", color: "#3B82F6" },
  { id: 6, name: "Demon Bullets", amount: "x5", icon: "🔥", color: "#F97316" },
  { id: 7, name: "Bottle Caps", amount: "x25", icon: "🪙", color: "#10B981" },
];

interface DailyRouletteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DailyRouletteModal({ isOpen, onClose }: DailyRouletteModalProps) {
  const { play } = useSfx();
  const [spinsLeft, setSpinsLeft] = useState(10);
  const [rotationDegrees, setRotationDegrees] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [wonSlice, setWonSlice] = useState<RouletteSlice | null>(null);

  if (!isOpen) return null;

  const handleSpinWheel = () => {
    if (isSpinning) return;
    if (spinsLeft <= 0) {
      play("error");
      toast.error("NO SPINS LEFT", { description: "Recharge spins by watching a sponsored syndicate broadcast." });
      return;
    }

    triggerHaptic("heavy");
    play("click");
    setIsSpinning(true);
    setWonSlice(null);

    // Pick random index 0-7
    const prizeIndex = Math.floor(Math.random() * 8);
    // 8 slices => each slice is 360 / 8 = 45 degrees
    // Slice 0 is at top (-90deg), so offset appropriately
    const sliceAngle = 45;
    const extraRotations = 360 * 5; // 5 full spins
    const targetAngle = extraRotations + (360 - (prizeIndex * sliceAngle));

    setRotationDegrees(prev => prev + targetAngle);

    setTimeout(() => {
      setIsSpinning(false);
      setSpinsLeft(prev => prev - 1);
      const prize = ROULETTE_SLICES[prizeIndex];
      setWonSlice(prize);
      triggerHaptic("win");
      play("win");
      toast.success(`YOU WON: ${prize.amount} ${prize.name}! 🎁`, {
        description: "Rewards deposited into your agency inventory.",
      });
    }, 3800);
  };

  const handleRechargeSpins = () => {
    triggerHaptic("win");
    play("win");
    setSpinsLeft(10);
    toast.success("RECHARGED: +10 FREE SPINS! ⚡", {
      description: "Broadcast completed. Ready to roll.",
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-5 select-none font-mono"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-[#0c1017] border-2 border-slate-700 rounded-2xl flex flex-col items-center overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)] p-5 sm:p-7"
          style={{
            clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))",
          }}
        >
          {/* Header */}
          <div className="w-full flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-base sm:text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
                <span>DAILY FREE ROULETTE</span>
                <span className="text-[#00F0FF]">⚡</span>
              </h2>
              <div className="text-[11px] text-slate-400">
                Recharge any 6 at any time to get a lucky draw.
              </div>
            </div>

            <button
              onClick={() => {
                play("click");
                onClose();
              }}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Wheel Frame */}
          <div className="relative my-6 flex items-center justify-center">
            
            {/* Top Indicator Arrow */}
            <div className="absolute -top-3 z-30 flex flex-col items-center pointer-events-none">
              <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[18px] border-t-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
            </div>

            {/* Outer Steel Blade Ring */}
            <div className="relative w-72 h-72 sm:w-84 sm:h-84 rounded-full p-3 bg-gradient-to-tr from-slate-900 via-slate-700 to-slate-900 border-4 border-slate-600 shadow-[0_0_30px_rgba(0,240,255,0.25)] flex items-center justify-center">
              
              {/* Rotating Wheel Disk */}
              <div
                className="relative w-full h-full rounded-full overflow-hidden border-2 border-slate-800 shadow-inner"
                style={{
                  transform: `rotate(${rotationDegrees}deg)`,
                  transition: isSpinning ? "transform 3.8s cubic-bezier(0.15, 0.9, 0.25, 1)" : "none",
                }}
              >
                {/* 8 Triangular Slices */}
                {ROULETTE_SLICES.map((slice, i) => {
                  const angle = i * 45;
                  return (
                    <div
                      key={slice.id}
                      className="absolute inset-0 origin-center"
                      style={{
                        transform: `rotate(${angle}deg)`,
                        clipPath: "polygon(50% 50%, 30% 0%, 70% 0%)",
                        backgroundColor: i % 2 === 0 ? "#131923" : "#0d1117",
                      }}
                    >
                      {/* Slice Content (Icon & Amount) */}
                      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex flex-col items-center">
                        <span className="text-xl sm:text-2xl filter drop-shadow">{slice.icon}</span>
                        <span className="text-[10px] font-mono font-black text-white mt-0.5">{slice.amount}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Center Physical Bevel Button: SPIN */}
              <button
                disabled={isSpinning || spinsLeft <= 0}
                onClick={handleSpinWheel}
                className={cn(
                  "absolute z-20 w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-amber-300 flex flex-col items-center justify-center shadow-[0_0_20px_rgba(252,238,10,0.6)] cursor-pointer active:scale-95 transition-all",
                  isSpinning
                    ? "bg-amber-600 cursor-not-allowed"
                    : spinsLeft > 0
                    ? "bg-gradient-to-b from-amber-400 to-[#FCEE0A] hover:brightness-110"
                    : "bg-slate-800 border-slate-600 text-slate-500 cursor-not-allowed"
                )}
              >
                <span className="text-xs sm:text-sm font-black text-black uppercase tracking-wider">
                  {isSpinning ? "ROLLING" : "SPIN"}
                </span>
                <span className="text-[10px] font-mono font-black text-black/80">
                  {spinsLeft}/10
                </span>
              </button>

            </div>
          </div>

          {/* Won Prize Popup */}
          {wonSlice && !isSpinning && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-4 px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-400 text-center flex items-center gap-2"
            >
              <span className="text-2xl">{wonSlice.icon}</span>
              <span className="text-xs font-black text-amber-300 uppercase">
                WINNER: +{wonSlice.amount} {wonSlice.name}!
              </span>
            </motion.div>
          )}

          {/* Bottom Action Footer */}
          <div className="w-full flex items-center justify-between pt-4 border-t border-slate-800">
            <span className="text-xs text-slate-400 font-bold">
              FREE SPINS REMAINING: <span className="text-[#00F0FF] font-black">{spinsLeft} / 10</span>
            </span>

            <button
              onClick={handleRechargeSpins}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-[#FCEE0A] text-black font-black text-xs uppercase shadow hover:brightness-110 active:scale-95 transition-all"
            >
              <Video className="w-4 h-4" />
              <span>RECHARGE (10 SPINS)</span>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
