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

// 7-DAY ROOKIE ATTENDANCE (from 13c56ac2)
export const ATTENDANCE_7_DAYS: AttendanceReward[] = [
  { day: 1, name: "Medical Syringe", amount: "x1", icon: "💉", rarity: "common" },
  { day: 2, name: "Mega Bullets", amount: "x1,000", icon: "📦", rarity: "rare" }, // TODAY
  { day: 3, name: "Tactical Binoculars", amount: "x2", icon: "🔭", rarity: "common" },
  { day: 4, name: "Match Box Cache", amount: "x10", icon: "📦", rarity: "common" },
  { day: 5, name: "First Aid Kit", amount: "x5", icon: "🧰", rarity: "rare" },
  { day: 6, name: "Radio Transceiver", amount: "x2", icon: "📻", rarity: "rare" },
  { day: 7, name: "Special Supply Pack", amount: "1x PACK", icon: "🧱", rarity: "mythic", isMilestone: true, milestoneTitle: "ROOKIE GRAND PRIZE" },
];

// 28-DAY EXORCIST ATTENDANCE (from 67043a97)
export const ATTENDANCE_28_DAYS: AttendanceReward[] = [
  // WEEK 1
  { day: 1, name: "PopCoins", amount: "5,000", icon: "🪙", rarity: "common" },
  { day: 2, name: "Demon Diamonds", amount: "100", icon: "💎", rarity: "rare" },
  { day: 3, name: "Bottle Caps", amount: "1,000", icon: "🪙", rarity: "rare" },
  { day: 4, name: "Recruit Ticket", amount: "1", icon: "🎫", rarity: "epic" }, // TODAY
  { day: 5, name: "Bullets", amount: "50", icon: "🔫", rarity: "common" },
  { day: 6, name: "Fuel Canister", amount: "x2", icon: "⛽", rarity: "rare" },
  { day: 7, name: "Heavy Ammo Crate", amount: "x500", icon: "📦", rarity: "epic", isMilestone: true, milestoneTitle: "WEEK 1 FINALE" },

  // WEEK 2
  { day: 8, name: "Syringe", amount: "x1", icon: "💉", rarity: "common" },
  { day: 9, name: "Frag Grenade", amount: "x2", icon: "💣", rarity: "rare" },
  { day: 10, name: "Combat EXP", amount: "1,000", icon: "💪", rarity: "rare" },
  { day: 11, name: "Nails & Wire", amount: "300", icon: "🔩", rarity: "common" },
  { day: 12, name: "Sniper Round", amount: "x2", icon: "🎯", rarity: "epic" },
  { day: 13, name: "Barbed Wire", amount: "30", icon: "🧱", rarity: "rare" },
  { day: 14, name: "Mega Bullet Box", amount: "x1,000", icon: "🧰", rarity: "epic", isMilestone: true, milestoneTitle: "WEEK 2 FINALE" },

  // WEEK 3
  { day: 15, name: "Duct Tape", amount: "x1", icon: "🩹", rarity: "rare" },
  { day: 16, name: "Field Manual", amount: "x2", icon: "📖", rarity: "epic" },
  { day: 17, name: "Shotgun Shells", amount: "1,000", icon: "🔥", rarity: "rare" },
  { day: 18, name: "Hammer", amount: "300", icon: "🔨", rarity: "common" },
  { day: 19, name: "Command Manual", amount: "x2", icon: "📕", rarity: "rare" },
  { day: 20, name: "Wood Logs", amount: "700", icon: "🪵", rarity: "common" },
  { day: 21, name: "Military Ammo Box", amount: "x2,000", icon: "📦", rarity: "mythic", isMilestone: true, milestoneTitle: "WEEK 3 FINALE" },

  // WEEK 4
  { day: 22, name: "Suppressor", amount: "x1", icon: "⚙️", rarity: "epic" },
  { day: 23, name: "Tactical Vest", amount: "x2", icon: "🦺", rarity: "epic" },
  { day: 24, name: "Battery Cell", amount: "1,000", icon: "🔋", rarity: "rare" },
  { day: 25, name: "Combat Knife", amount: "300", icon: "🗡️", rarity: "rare" },
  { day: 26, name: "Canned Food", amount: "x2", icon: "🥫", rarity: "common" },
  { day: 27, name: "Thermal Scope", amount: "1,000", icon: "🔭", rarity: "epic" },
  { day: 28, name: "POLICEMAN ZETA [S]", amount: "x1", icon: "👮", rarity: "mythic", isMilestone: true, milestoneTitle: "SEASON GRAND PRIZE" },
];

interface DailyLoginBonusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DailyLoginBonusModal({ isOpen, onClose }: DailyLoginBonusModalProps) {
  const { play } = useSfx();
  const [activeTab, setActiveTab] = useState<"ROOKIE_7" | "SEASON_28">("SEASON_28");
  
  // 28-day state
  const [currentClaimDay, setCurrentClaimDay] = useState(4);
  const [claimedDays, setClaimedDays] = useState<number[]>([1, 2, 3]);

  // 7-day state
  const [rookieClaimDay, setRookieClaimDay] = useState(2);
  const [rookieClaimedDays, setRookieClaimedDays] = useState<number[]>([1]);

  if (!isOpen) return null;

  const isTodayClaimed = activeTab === "SEASON_28" 
    ? claimedDays.includes(currentClaimDay)
    : rookieClaimedDays.includes(rookieClaimDay);

  const activeRewardList = activeTab === "SEASON_28" ? ATTENDANCE_28_DAYS : ATTENDANCE_7_DAYS;
  const activeDay = activeTab === "SEASON_28" ? currentClaimDay : rookieClaimDay;

  const handleClaimToday = () => {
    if (isTodayClaimed) return;
    triggerHaptic("win");
    play("win");

    if (activeTab === "SEASON_28") {
      setClaimedDays(prev => [...prev, currentClaimDay]);
      const todayReward = ATTENDANCE_28_DAYS.find(r => r.day === currentClaimDay);
      toast.success(`DAY ${currentClaimDay} CLAIMED: +${todayReward?.amount} ${todayReward?.name}! 🎁`, {
        description: "Reward added directly to your inventory vault.",
      });
    } else {
      setRookieClaimedDays(prev => [...prev, rookieClaimDay]);
      const todayReward = ATTENDANCE_7_DAYS.find(r => r.day === rookieClaimDay);
      toast.success(`ROOKIE DAY ${rookieClaimDay} CLAIMED: +${todayReward?.amount} ${todayReward?.name}! 🎁`, {
        description: "Special supply added to your agency.",
      });
    }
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
          {/* Top Bar with Variant Switcher */}
          <div className="flex items-center justify-between px-5 py-3.5 bg-[#131923] border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#FF2A4D]/20 border border-[#FF2A4D] flex items-center justify-center text-[#FF2A4D]">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-black text-white uppercase tracking-wider">
                  DAILY LOGIN BONUS
                </h2>
                <div className="text-[10px] text-slate-400">
                  {activeTab === "SEASON_28" ? "28-DAY ATTENDANCE // SEASON 1" : "7-DAY ROOKIE EXORCIST ATTENDANCE"}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Tab Selector */}
              <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
                <button
                  onClick={() => {
                    play("click");
                    setActiveTab("SEASON_28");
                  }}
                  className={cn(
                    "px-3 py-1 rounded-lg text-xs font-black uppercase transition-all",
                    activeTab === "SEASON_28" ? "bg-[#00F0FF] text-black shadow" : "text-slate-400 hover:text-white"
                  )}
                >
                  28-DAY
                </button>
                <button
                  onClick={() => {
                    play("click");
                    setActiveTab("ROOKIE_7");
                  }}
                  className={cn(
                    "px-3 py-1 rounded-lg text-xs font-black uppercase transition-all",
                    activeTab === "ROOKIE_7" ? "bg-amber-400 text-black shadow" : "text-slate-400 hover:text-white"
                  )}
                >
                  7-DAY ROOKIE
                </button>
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
          </div>

          {/* Progress Tracker Pill */}
          <div className="px-5 py-2.5 bg-slate-900/60 border-b border-slate-800/80 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-bold uppercase">ATTENDANCE STREAK:</span>
              <span className="text-[#00F0FF] font-black">
                {activeTab === "SEASON_28" ? `${claimedDays.length} / 28 DAYS` : `${rookieClaimedDays.length} / 7 DAYS`}
              </span>
            </div>
            <span className="text-[10px] text-amber-400 font-mono">
              {activeTab === "SEASON_28" ? "DAY 28 PRIZE: S-GRADE ZETA" : "DAY 7 PRIZE: SPECIAL SUPPLY PACK"}
            </span>
          </div>

          {/* Grid Layout (4x7 for 28-day, or 7-card showcase for 7-day) */}
          <div className="p-4 sm:p-5 overflow-y-auto flex-1">
            {activeTab === "SEASON_28" ? (
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 sm:gap-2.5">
                {ATTENDANCE_28_DAYS.map((reward) => {
                  const isClaimed = claimedDays.includes(reward.day);
                  const isToday = reward.day === currentClaimDay;

                  return (
                    <div
                      key={reward.day}
                      onClick={() => {
                        if (isToday && !isClaimed) handleClaimToday();
                      }}
                      className={cn(
                        "relative rounded-xl p-2.5 flex flex-col items-center justify-between transition-all duration-200 border",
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
                      <div className="w-full flex items-center justify-between text-[10px] font-black">
                        <span className={isToday ? "text-[#00F0FF]" : "text-slate-400"}>
                          DAY {reward.day}
                        </span>
                        {reward.isMilestone && <Star className="w-3 h-3 text-amber-400 fill-amber-400" />}
                      </div>

                      <div className="my-1.5 text-2xl sm:text-3xl filter drop-shadow">
                        {reward.icon}
                      </div>

                      <div className="w-full text-center">
                        <div className="text-[10px] font-bold text-white truncate">{reward.name}</div>
                        <div className="text-[9px] font-mono font-black text-slate-300">{reward.amount}</div>
                      </div>

                      {isClaimed && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[1px] rounded-xl pointer-events-none">
                          <div className="px-2 py-0.5 border-2 border-emerald-400 text-emerald-400 font-black text-[10px] tracking-widest uppercase rotate-[-15deg] bg-black/80">
                            CLEAR ✓
                          </div>
                        </div>
                      )}

                      {isToday && !isClaimed && (
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#00F0FF] text-black font-black text-[8px] uppercase tracking-wider shadow">
                          TODAY
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              // 7-DAY ROOKIE VIEW (matching 13c56ac2)
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto my-auto">
                {ATTENDANCE_7_DAYS.map((reward) => {
                  const isClaimed = rookieClaimedDays.includes(reward.day);
                  const isToday = reward.day === rookieClaimDay;
                  const isDay7 = reward.day === 7;

                  return (
                    <div
                      key={reward.day}
                      onClick={() => {
                        if (isToday && !isClaimed) handleClaimToday();
                      }}
                      className={cn(
                        "relative rounded-2xl p-4 flex flex-col items-center justify-between transition-all duration-200 border",
                        isDay7 ? "col-span-2 row-span-1 bg-gradient-to-br from-amber-950/40 to-slate-900 border-2 border-amber-500" : "bg-slate-900/80 border-slate-700",
                        isToday && !isClaimed && "ring-2 ring-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.4)] cursor-pointer"
                      )}
                    >
                      <div className="w-full flex items-center justify-between text-xs font-black">
                        <span className={isToday ? "text-[#00F0FF]" : "text-slate-400"}>DAY {reward.day}</span>
                        {isDay7 && <span className="text-[10px] text-amber-400 uppercase font-black">SPECIAL FINALE</span>}
                      </div>

                      <div className={cn("my-3 filter drop-shadow", isDay7 ? "text-5xl" : "text-3xl")}>
                        {reward.icon}
                      </div>

                      <div className="w-full text-center">
                        <div className="text-xs font-black text-white uppercase">{reward.name}</div>
                        <div className="text-xs font-mono text-amber-400 font-bold">{reward.amount}</div>
                      </div>

                      {isClaimed && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-[1px] rounded-2xl pointer-events-none">
                          <div className="px-3 py-1 border-2 border-emerald-400 text-emerald-400 font-black text-xs tracking-widest uppercase rotate-[-15deg] bg-black/90">
                            CLEAR ✓
                          </div>
                        </div>
                      )}

                      {isToday && !isClaimed && (
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#00F0FF] text-black font-black text-[9px] uppercase tracking-wider shadow">
                          TODAY
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bottom Action Footer */}
          <div className="p-4 bg-[#131923] border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-slate-400 text-center sm:text-left">
              Attendance resets daily at 00:00 UTC. Next up:{" "}
              <span className="text-amber-400 font-black">
                {activeTab === "SEASON_28" ? "Day 7 Heavy Ammo Crate" : "Day 7 Special Supply Pack"}
              </span>.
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
              {isTodayClaimed ? "TODAY'S BONUS CLAIMED ✓" : `CLAIM DAY ${activeDay} REWARD`}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
