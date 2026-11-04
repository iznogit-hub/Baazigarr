"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Calendar, Gift, Check, Lock, Sparkles, Gem, 
  Coins, Flame, Trophy, Award, Zap, Star
} from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export interface AttendanceReward {
  day: number;
  name: string;
  amount: string;
  icon: string;
  rarity: "common" | "rare" | "epic" | "mythic";
  isMilestone?: boolean;
  milestoneTitle?: string;
}

export const ATTENDANCE_28_DAYS: AttendanceReward[] = [
  // WEEK 1
  { day: 1, name: "PopCoins", amount: "5,000", icon: "🪙", rarity: "common" },
  { day: 2, name: "Demon Diamonds", amount: "100", icon: "💎", rarity: "rare" },
  { day: 3, name: "Soul Slag", amount: "20", icon: "🔥", rarity: "rare" },
  { day: 4, name: "Recruit Ticket", amount: "1", icon: "🎫", rarity: "epic" }, // TODAY
  { day: 5, name: "PopCoins", amount: "10,000", icon: "🪙", rarity: "common" },
  { day: 6, name: "Eridium Scrap", amount: "5", icon: "⚙️", rarity: "rare" },
  { day: 7, name: "Epic Blade Crate", amount: "1x", icon: "⚔️", rarity: "epic", isMilestone: true, milestoneTitle: "WEEK 1 FINALE" },

  // WEEK 2
  { day: 8, name: "Demon Diamonds", amount: "150", icon: "💎", rarity: "rare" },
  { day: 9, name: "Energy Drink", amount: "3", icon: "⚡", rarity: "common" },
  { day: 10, name: "Soul Slag", amount: "40", icon: "🔥", rarity: "rare" },
  { day: 11, name: "PopCoins", amount: "20,000", icon: "🪙", rarity: "common" },
  { day: 12, name: "Recruit Ticket", amount: "2", icon: "🎫", rarity: "epic" },
  { day: 13, name: "Arcana Talisman", amount: "5", icon: "🔮", rarity: "rare" },
  { day: 14, name: "10x Talent Search", amount: "10x", icon: "🎴", rarity: "epic", isMilestone: true, milestoneTitle: "WEEK 2 FINALE" },

  // WEEK 3
  { day: 15, name: "Demon Diamonds", amount: "250", icon: "💎", rarity: "rare" },
  { day: 16, name: "Refined Eridium", amount: "15", icon: "⚙️", rarity: "epic" },
  { day: 17, name: "Soul Slag", amount: "60", icon: "🔥", rarity: "rare" },
  { day: 18, name: "PopCoins", amount: "50,000", icon: "🪙", rarity: "common" },
  { day: 19, name: "Stamina Tank", amount: "5", icon: "⛽", rarity: "rare" },
  { day: 20, name: "Recruit Ticket", amount: "3", icon: "🎫", rarity: "epic" },
  { day: 21, name: "SS Awakening Shard", amount: "10x", icon: "✨", rarity: "mythic", isMilestone: true, milestoneTitle: "WEEK 3 FINALE" },

  // WEEK 4
  { day: 22, name: "Demon Diamonds", amount: "500", icon: "💎", rarity: "epic" },
  { day: 23, name: "Overlord Core", amount: "1", icon: "👑", rarity: "epic" },
  { day: 24, name: "Soul Slag", amount: "100", icon: "🔥", rarity: "epic" },
  { day: 25, name: "PopCoins", amount: "100,000", icon: "🪙", rarity: "rare" },
  { day: 26, name: "Recruit Ticket", amount: "5", icon: "🎫", rarity: "epic" },
  { day: 27, name: "Legendary Armor", amount: "1x", icon: "🛡️", rarity: "mythic" },
  { day: 28, name: "SS SELECTOR PASS", amount: "1x", icon: "🏆", rarity: "mythic", isMilestone: true, milestoneTitle: "SEASON GRAND PRIZE" },
];

interface DailyLoginBonusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DailyLoginBonusModal({ isOpen, onClose }: DailyLoginBonusModalProps) {
  const { play } = useSfx();
  const [currentClaimDay, setCurrentClaimDay] = useState(4);
  const [claimedDays, setClaimedDays] = useState<number[]>([1, 2, 3]);

  if (!isOpen) return null;

  const isTodayClaimed = claimedDays.includes(currentClaimDay);

  const handleClaimToday = () => {
    if (isTodayClaimed) return;
    triggerHaptic("win");
    play("win");
    setClaimedDays(prev => [...prev, currentClaimDay]);
    const todayReward = ATTENDANCE_28_DAYS.find(r => r.day === currentClaimDay);
    toast.success(`DAY ${currentClaimDay} CLAIMED: +${todayReward?.amount} ${todayReward?.name}! 🎁`, {
      description: "Reward added directly to your inventory vault.",
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-5 select-none font-mono"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[92vh] bg-[#0c1017] border-2 border-slate-700 rounded-2xl flex flex-col overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)]"
          style={{
            clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))",
          }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-5 py-3.5 bg-[#131923] border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#FF2A4D]/20 border border-[#FF2A4D] flex items-center justify-center text-[#FF2A4D]">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-black text-white uppercase tracking-wider">
                  28-DAY EXORCIST ATTENDANCE
                </h2>
                <div className="text-[10px] text-slate-400">
                  SEASON 1 // LOG IN DAILY TO UNLOCK SS OPERATIVE SELECTOR
                </div>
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

          {/* Progress Tracker Pill */}
          <div className="px-5 py-2.5 bg-slate-900/60 border-b border-slate-800/80 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-bold uppercase">ATTENDANCE STREAK:</span>
              <span className="text-[#00F0FF] font-black">{claimedDays.length} / 28 DAYS</span>
            </div>
            <div className="w-48 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700 hidden sm:block">
              <div 
                className="h-full bg-gradient-to-r from-[#00F0FF] to-emerald-400 transition-all duration-500"
                style={{ width: `${(claimedDays.length / 28) * 100}%` }}
              />
            </div>
          </div>

          {/* 28-Day Reward Grid (4 Rows x 7 Columns) */}
          <div className="p-4 sm:p-5 overflow-y-auto flex-1">
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 sm:gap-2.5">
              {ATTENDANCE_28_DAYS.map((reward) => {
                const isClaimed = claimedDays.includes(reward.day);
                const isToday = reward.day === currentClaimDay;
                const isLocked = reward.day > currentClaimDay;

                return (
                  <div
                    key={reward.day}
                    onClick={() => {
                      if (isToday && !isClaimed) {
                        handleClaimToday();
                      }
                    }}
                    className={cn(
                      "relative rounded-xl p-2.5 flex flex-col items-center justify-between transition-all duration-200 border",
                      reward.isMilestone ? "col-span-1 row-span-1" : "",
                      // Status Styles
                      isToday && !isClaimed
                        ? "bg-[#00F0FF]/15 border-2 border-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.4)] cursor-pointer scale-102"
                        : isClaimed
                        ? "bg-slate-900/80 border-slate-800 opacity-60"
                        : reward.rarity === "mythic"
                        ? "bg-amber-950/25 border-amber-500/60"
                        : reward.rarity === "epic"
                        ? "bg-purple-950/25 border-purple-500/50"
                        : "bg-slate-900/50 border-slate-800"
                    )}
                  >
                    {/* Day Number Header */}
                    <div className="w-full flex items-center justify-between text-[10px] font-black">
                      <span className={cn(
                        isToday ? "text-[#00F0FF]" : "text-slate-400"
                      )}>
                        DAY {reward.day}
                      </span>
                      {reward.isMilestone && (
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      )}
                    </div>

                    {/* Reward Icon */}
                    <div className="my-1.5 text-2xl sm:text-3xl filter drop-shadow">
                      {reward.icon}
                    </div>

                    {/* Reward Name & Amount */}
                    <div className="w-full text-center">
                      <div className="text-[10px] font-bold text-white truncate">
                        {reward.name}
                      </div>
                      <div className="text-[9px] font-mono font-black text-slate-300">
                        {reward.amount}
                      </div>
                    </div>

                    {/* Rubber Stamp for Claimed Days */}
                    {isClaimed && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[1px] rounded-xl pointer-events-none">
                        <div className="px-2 py-0.5 border-2 border-emerald-400 text-emerald-400 font-black text-[10px] tracking-widest uppercase rotate-[-15deg] shadow-[0_0_10px_rgba(52,211,153,0.5)] bg-black/80">
                          CLEAR ✓
                        </div>
                      </div>
                    )}

                    {/* Glowing "TODAY" Badge */}
                    {isToday && !isClaimed && (
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#00F0FF] text-black font-black text-[8px] uppercase tracking-wider shadow">
                        TODAY
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Action Footer */}
          <div className="p-4 bg-[#131923] border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-slate-400 text-center sm:text-left">
              Attendance resets daily at 00:00 UTC. Next milestone: <span className="text-amber-400 font-black">Day 7 Epic Weapon Crate</span>.
            </div>

            <button
              onClick={handleClaimToday}
              disabled={isTodayClaimed}
              className={cn(
                "w-full sm:w-auto px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all",
                isTodayClaimed
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                  : "bg-gradient-to-r from-[#00F0FF] to-cyan-500 text-black shadow-[0_0_20px_rgba(0,240,255,0.6)] hover:brightness-110 active:scale-95"
              )}
            >
              {isTodayClaimed ? "TODAY'S BONUS CLAIMED ✓" : `CLAIM DAY ${currentClaimDay} REWARD`}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
