"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  RotateCw, Gift, Flame, Crown, Package, Ticket, 
  Swords, Sparkles, Trophy, Play, Zap, Coins
} from "lucide-react";
import { useAuth } from "@/lib/context/auth-context";
import { DailyBonusModal } from "@/components/game/DailyBonusModal";
import { WatchAdWidget } from "@/components/game/WatchAdWidget";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";

export function DashboardHero() {
  const { userData } = useAuth() as any;
  const { play } = useSfx();
  const [showBonusModal, setShowBonusModal] = useState(false);

  const tokens = userData?.wallet?.popCoins ?? userData?.wallet?.credits ?? 245500;

  return (
    <div className="w-full space-y-4 select-none font-sans mb-6">
      
      {/* ================= 1. COMPACT SPIN & DAILY REWARD CALLOUT STRIP ================= */}
      <div className="relative w-full rounded-2xl bg-gradient-to-r from-[#4c1d95] via-[#6d28d9] to-[#7c3aed] p-4 sm:p-5 overflow-hidden shadow-xl border border-purple-400/30 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Subtle background glow */}
        <div className="absolute right-0 top-0 w-64 h-full bg-gradient-to-l from-pink-500/20 to-transparent pointer-events-none" />

        {/* Left Side: Callout text */}
        <div className="flex items-center gap-3.5 z-10 w-full sm:w-auto">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center text-black font-black shrink-0 shadow-lg border border-yellow-300/40">
            <Gift size={24} className="animate-bounce text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-yellow-400/20 text-yellow-300 border border-yellow-400/30">
                FAMOUS-SOCIETY DROP
              </span>
              <span className="text-[10px] font-mono text-purple-200/80">DAILY REWARD</span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-white tracking-tight mt-0.5">
              LUCKY SPIN WHEEL — <span className="text-yellow-300">WIN UP TO 50,000 POPS</span>
            </h2>
          </div>
        </div>

        {/* Right Side: Quick Action Spin Button */}
        <div className="flex items-center gap-3 z-10 w-full sm:w-auto shrink-0 justify-end">
          <button
            onClick={() => {
              play("click");
              triggerHaptic("win");
              setShowBonusModal(true);
            }}
            className="w-full sm:w-auto bg-[#22c55e] hover:bg-[#16a34a] text-black font-black text-xs px-5 py-2.5 rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all hover:scale-105 flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCw size={16} className="animate-spin text-black" style={{ animationDuration: "6s" }} />
            <span>SPIN WHEEL NOW</span>
          </button>
        </div>

      </div>

      {/* WATCH AD EARN COINS COMPACT WIDGET */}
      <WatchAdWidget />

      <DailyBonusModal isOpen={showBonusModal} onClose={() => setShowBonusModal(false)} />

    </div>
  );
}
