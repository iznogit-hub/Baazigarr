"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Flame, Zap, Trophy, Gift, Swords, Sparkles, Activity, Clock, ShieldCheck, Check
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/lib/context/auth-context";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { DailyBonusModal } from "@/components/game/DailyBonusModal";
import { WatchAdWidget } from "@/components/game/WatchAdWidget";

export function DashboardHero() {
  const router = useRouter();
  const { userData, addPoints } = useAuth() as any;
  const { play } = useSfx();
  const [showBonusModal, setShowBonusModal] = useState(false);
  const [isHarvesting, setIsHarvesting] = useState(false);
  const [harvested, setHarvested] = useState(false);

  const soulSlag = userData?.wallet?.popCoins ?? 245500;
  const hunterLevel = Math.max(1, Math.min(50, ((userData?.defeatedAgents?.length || 0) + 1)));

  // AFK Slag Rewards (accumulated automatically)
  const afkSlagReward = 8500 + hunterLevel * 450;

  const handleHarvestAfkSlag = async () => {
    if (harvested) {
      toast.info("AFK HARVEST COOLING DOWN", { description: "Next slag batch accumulating in 24m." });
      return;
    }
    triggerHaptic("heavy");
    setIsHarvesting(true);
    play("win");
    
    if (addPoints) {
      await addPoints(afkSlagReward);
    }
    
    setTimeout(() => {
      setIsHarvesting(false);
      setHarvested(true);
      toast.success("SOUL SLAG HARVESTED!", {
        description: `+${afkSlagReward.toLocaleString()} 🪙 extracted from idle shikigami patrols!`,
      });
    }, 400);
  };

  return (
    <div className="w-full select-none font-sans px-3 sm:px-6 pt-3 pb-2 text-foreground">
      {/* 👑 AGENCY COMMANDER & IDLE EXORCISM HARVEST DECK */}
      <div 
        className="w-full bg-[#10121A] border-2 border-black p-3.5 sm:p-4 shadow-[4px_4px_0px_#000] relative overflow-hidden"
        style={{
          clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))"
        }}
      >
        <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-l from-[#FCEE0A]/10 via-[#00F0FF]/5 to-transparent pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 relative z-10">
          
          {/* LEFT: IDOL COMMANDER OVERWATCH */}
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <div className="w-12 h-12 sm:w-14 sm:h-14 border-2 border-black bg-black overflow-hidden shadow-[2px_2px_0px_#000]">
                <img 
                  src="/avatars/assassin_1.jpg" 
                  alt="Idol Commander Overwatch" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="absolute -bottom-1 -right-1 px-1 py-0.2 bg-[#FF2A4D] text-white text-[7px] font-mono font-black border border-black shadow-[1px_1px_0px_#000]">
                LIVE
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-mono font-black text-xs sm:text-sm text-white uppercase tracking-tight">
                  IDOL COMMANDER OVERWATCH
                </span>
                <span className="text-[8px] font-mono px-1.5 py-0.2 bg-[#00F0FF] text-black font-black border border-black">
                  ACTIVE SYNC
                </span>
              </div>
              <p className="text-[10px] sm:text-xs font-mono text-zinc-400">
                &ldquo;Kai is waiting on stage. Let&apos;s drop the beat on these cursed anomalies.&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-1 text-[9px] font-mono text-[#FCEE0A]">
                <span className="flex items-center gap-1">
                  <Activity size={10} className="text-[#39FF14]" /> PATROLS: 5 CITIES ACTIVE
                </span>
                <span className="flex items-center gap-1 text-zinc-400">
                  <Flame size={10} className="text-[#FF2A4D]" /> HYPE SYNC: 100%
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: AFK SOUL SLAG HARVEST & DAILY BONUS */}
          <div className="flex items-center gap-2 sm:gap-3 w-full md:w-auto justify-end pt-2 md:pt-0 border-t md:border-t-0 border-black/40">
            
            {/* AFK Collector */}
            <button
              onClick={handleHarvestAfkSlag}
              disabled={isHarvesting}
              className={`flex items-center gap-2 px-3 py-2 border-2 border-black shadow-[3px_3px_0px_#000] font-mono font-black text-xs uppercase transition-all active:translate-x-0.5 active:translate-y-0.5 ${
                harvested 
                  ? "bg-[#1B1E2B] text-zinc-500 border-zinc-700 cursor-not-allowed" 
                  : "bg-[#00F0FF] text-black hover:bg-cyan-300"
              }`}
            >
              <Clock size={14} className={harvested ? "text-zinc-500" : "animate-spin text-black"} />
              <div className="flex flex-col text-left leading-none">
                <span className="text-[7px] text-black/70 font-mono font-bold">
                  {harvested ? "ACCUMULATING..." : "AFK PATROL HARVEST"}
                </span>
                <span className="text-[11px] font-mono font-black">
                  {harvested ? "CLAIMED" : `+${afkSlagReward.toLocaleString()} 🪙`}
                </span>
              </div>
            </button>

            {/* Daily Ritual / Bonus */}
            <button
              onClick={() => {
                triggerHaptic("heavy");
                setShowBonusModal(true);
              }}
              className="flex items-center gap-1.5 px-3 py-2 bg-[#FCEE0A] hover:bg-yellow-300 text-black border-2 border-black font-mono font-black text-xs uppercase shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              <Gift size={14} className="animate-bounce" />
              <span>DAILY BONUS</span>
            </button>
          </div>
        </div>
      </div>

      <DailyBonusModal 
        isOpen={showBonusModal} 
        onClose={() => setShowBonusModal(false)} 
      />
    </div>
  );
}
