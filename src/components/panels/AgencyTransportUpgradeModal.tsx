"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Shield, ArrowRight, Check, Clock, Coins, Truck } from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface AgencyTransportUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AgencyTransportUpgradeModal({
  isOpen,
  onClose,
}: AgencyTransportUpgradeModalProps) {
  const { play } = useSfx();
  const [level, setLevel] = useState(6);
  const [defence, setDefence] = useState(2800);
  const [isUpgrading, setIsUpgrading] = useState(false);

  if (!isOpen) return null;

  const handleInstantFinish = () => {
    triggerHaptic("win");
    play("win");
    setLevel(prev => prev + 1);
    setDefence(prev => prev + 1100);
    toast.success(`AGENCY SUV UPGRADED TO LEVEL ${level + 1}! 🚗✨`, {
      description: `Defence boosted to +${((defence + 1100) / 1000).toFixed(1)}k!`,
    });
  };

  const handleStandardUpgrade = () => {
    triggerHaptic("heavy");
    play("click");
    setIsUpgrading(true);
    toast.info("UPGRADE TIMER STARTED (00:59:58)", {
      description: "Engineers are reinforcing vehicular chassis armor.",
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
          className="relative w-full max-w-2xl bg-[#0c1017] border-2 border-slate-700 rounded-2xl flex flex-col overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)] p-5 sm:p-7"
          style={{
            clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))",
          }}
        >
          {/* Header */}
          <div className="w-full flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-base sm:text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#00F0FF]" />
                <span>AGENCY TRANSPORT // CAR UPGRADE</span>
              </h2>
              <div className="text-[11px] text-slate-400">
                Reinforce armored vehicle to increase district exploration defense.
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

          {/* Main Visual & Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 my-6">
            
            {/* Left: Vehicle Model Render Card */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700 flex flex-col items-center justify-center text-center">
              <div className="text-6xl mb-2 filter drop-shadow">🚙</div>
              <div className="text-sm font-black text-white uppercase">
                TACTICAL SUV PATROL
              </div>
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#FCEE0A] mt-1">
                <span>LEVEL {level}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-emerald-400 font-black">LEVEL {level + 1}</span>
              </div>
            </div>

            {/* Right: Attribute Upgrades & Prerequisite Checklist */}
            <div className="space-y-3">
              {/* Stat Delta Banner */}
              <div className="p-3 rounded-xl bg-slate-900 border border-emerald-500/40 flex items-center justify-between">
                <div className="text-xs font-bold text-slate-400">DEFENCE BOOST:</div>
                <div className="flex items-center gap-2 text-xs font-mono font-black">
                  <span className="text-slate-300">+{defence / 1000}k</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-black">+{(defence + 1100) / 1000}k</span>
                </div>
              </div>

              {/* Conditions Checklist */}
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5 text-xs font-mono">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">
                  REQUIRED CONDITIONS:
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>🌽 Food Storage Level 6</span>
                  <Check className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>💧 Water Tank Level 5</span>
                  <Check className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>🛡️ Camp Barrier: 7,650</span>
                  <Check className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>🤼 Survivor Capacity: 74/70</span>
                  <Check className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              onClick={handleInstantFinish}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-[#FCEE0A] text-black font-black text-xs uppercase shadow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <Coins className="w-4 h-4" />
              <span>NOW FINISH (180 🪙)</span>
            </button>

            <button
              onClick={handleStandardUpgrade}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 font-black text-xs uppercase transition-all flex items-center justify-center gap-1.5"
            >
              <Clock className="w-4 h-4 text-[#00F0FF]" />
              <span>UPGRADE (⏱ 00:59:58)</span>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
