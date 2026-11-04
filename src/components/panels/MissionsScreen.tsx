"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, Calendar, Award, CheckCircle2, Coins, 
  Flame, Gem, Shield, Swords, Zap, Gift, Trophy, Star
} from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export interface MissionItem {
  id: string;
  category: "DAILY" | "QUEST" | "CHALLENGE";
  title: string;
  description: string;
  rewardType: "COINS" | "DIAMONDS" | "SLAG" | "TICKETS";
  rewardAmount: string;
  rewardIcon: string;
  currentProgress: number;
  maxProgress: number;
  isClaimed: boolean;
}

export const MISSIONS_LIST: MissionItem[] = [
  {
    id: "m_1",
    category: "DAILY",
    title: "Collect PopCoins",
    description: "Earn 10,000 PopCoins from combat or missions.",
    rewardType: "COINS",
    rewardAmount: "2,500",
    rewardIcon: "🪙",
    currentProgress: 10000,
    maxProgress: 10000,
    isClaimed: false,
  },
  {
    id: "m_2",
    category: "DAILY",
    title: "Climb the Arena Ranks",
    description: "Participate in 5 Showdown fighting matches.",
    rewardType: "DIAMONDS",
    rewardAmount: "60",
    rewardIcon: "💎",
    currentProgress: 3,
    maxProgress: 5,
    isClaimed: false,
  },
  {
    id: "m_3",
    category: "DAILY",
    title: "Operative Level Up",
    description: "Enhance any operative weapon or gear socket 5 times.",
    rewardType: "SLAG",
    rewardAmount: "25",
    rewardIcon: "🔥",
    currentProgress: 1,
    maxProgress: 5,
    isClaimed: false,
  },
  {
    id: "m_4",
    category: "DAILY",
    title: "Syndicate Ad Break",
    description: "Watch 3 sponsored agency broadcasts.",
    rewardType: "COINS",
    rewardAmount: "1,200",
    rewardIcon: "🪙",
    currentProgress: 2,
    maxProgress: 3,
    isClaimed: false,
  },
  {
    id: "m_5",
    category: "DAILY",
    title: "Master Technician",
    description: "Execute 6 Overdrive Supers or Frame-Traps in battle.",
    rewardType: "TICKETS",
    rewardAmount: "1",
    rewardIcon: "🎫",
    currentProgress: 0,
    maxProgress: 6,
    isClaimed: false,
  },
  // QUESTS
  {
    id: "q_1",
    category: "QUEST",
    title: "Clear Sector 01: Seoul Grid",
    description: "Defeat all 10 rogue trainees and Sector Overlord Min-Jun.",
    rewardType: "DIAMONDS",
    rewardAmount: "500",
    rewardIcon: "💎",
    currentProgress: 7,
    maxProgress: 10,
    isClaimed: false,
  },
  {
    id: "q_2",
    category: "QUEST",
    title: "Obtain First SS Operative",
    description: "Recruit Kai or Sovereign Aoi to your agency lineup.",
    rewardType: "TICKETS",
    rewardAmount: "5",
    rewardIcon: "🎫",
    currentProgress: 1,
    maxProgress: 1,
    isClaimed: false,
  },
  // CHALLENGES
  {
    id: "c_1",
    category: "CHALLENGE",
    title: "Untouchable Perfectionist",
    description: "Win an arena clash without receiving Counter-Hit stun.",
    rewardType: "DIAMONDS",
    rewardAmount: "250",
    rewardIcon: "💎",
    currentProgress: 1,
    maxProgress: 1,
    isClaimed: false,
  },
];

interface MissionsScreenProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MissionsScreen({ isOpen, onClose }: MissionsScreenProps) {
  const { play } = useSfx();
  const [activeTab, setActiveTab] = useState<"DAILY" | "QUEST" | "CHALLENGE">("DAILY");
  const [missions, setMissions] = useState<MissionItem[]>(MISSIONS_LIST);
  const [hasClaimedMilestoneChest, setHasClaimedMilestoneChest] = useState(false);

  if (!isOpen) return null;

  const filteredMissions = missions.filter(m => m.category === activeTab);
  const dailyCompletedCount = missions.filter(m => m.category === "DAILY" && m.currentProgress >= m.maxProgress).length;
  const totalDaily = missions.filter(m => m.category === "DAILY").length;

  const handleClaimMission = (id: string) => {
    triggerHaptic("win");
    play("win");
    setMissions(prev => prev.map(m => {
      if (m.id === id) {
        toast.success(`CLAIMED: +${m.rewardAmount} ${m.rewardType}! 🎁`, {
          description: m.title,
        });
        return { ...m, isClaimed: true };
      }
      return m;
    }));
  };

  const handleClaimDailyMilestone = () => {
    if (hasClaimedMilestoneChest) return;
    triggerHaptic("win");
    play("win");
    setHasClaimedMilestoneChest(true);
    toast.success("DAILY CHEST REWARDS CLAIMED! 🏆", {
      description: "+250 💎, +5,000 🪙, +2x Grenades deposited to inventory.",
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 select-none font-mono"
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
          {/* Top Bar */}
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
                  <span>AGENCY OPERATIONS</span>
                  <span className="text-slate-500">//</span>
                  <span className="text-[#FCEE0A]">MISSIONS</span>
                </h2>
                <div className="text-[10px] text-slate-400">
                  RESETS DAILY AT 00:00 UTC • COMPLETE TASKS FOR DIAMONDS & GEAR
                </div>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1.5 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
              {(["DAILY", "QUEST", "CHALLENGE"] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => {
                    play("click");
                    setActiveTab(tab);
                  }}
                  className={cn(
                    "px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition-all",
                    activeTab === tab
                      ? "bg-[#00F0FF] text-black shadow"
                      : "text-slate-400 hover:text-white"
                  )}
                >
                  {tab}
                  {tab === "DAILY" && (
                    <span className="ml-1.5 px-1.5 py-0.2 rounded-full bg-rose-500 text-white text-[9px] font-black">
                      {missions.filter(m => m.category === "DAILY" && !m.isClaimed && m.currentProgress >= m.maxProgress).length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Main Body: Left Mission List + Right Daily Reward Chest */}
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
            
            {/* LEFT / CENTER: Mission List */}
            <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-3">
              {filteredMissions.map((item) => {
                const isComplete = item.currentProgress >= item.maxProgress;
                return (
                  <div
                    key={item.id}
                    className={cn(
                      "p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all",
                      item.isClaimed
                        ? "bg-slate-900/40 border-slate-800/60 opacity-60"
                        : isComplete
                        ? "bg-slate-900/90 border-[#FCEE0A]/60 shadow-[0_0_15px_rgba(252,238,10,0.15)]"
                        : "bg-slate-900/70 border-slate-800"
                    )}
                  >
                    {/* Mission Details */}
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-black text-white uppercase">
                          {item.title}
                        </span>
                        {isComplete && !item.isClaimed && (
                          <span className="px-2 py-0.2 rounded bg-emerald-500/20 text-emerald-400 text-[9px] font-black border border-emerald-500/40">
                            COMPLETE ✓
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 font-mono">
                        {item.description}
                      </p>

                      {/* Progress Bar */}
                      <div className="flex items-center gap-3 pt-1">
                        <div className="flex-1 max-w-xs h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                          <div
                            className={cn(
                              "h-full transition-all duration-300",
                              isComplete ? "bg-emerald-400" : "bg-[#00F0FF]"
                            )}
                            style={{
                              width: `${Math.min(100, (item.currentProgress / item.maxProgress) * 100)}%`,
                            }}
                          />
                        </div>
                        <span className="text-[10px] font-mono text-slate-400 font-bold">
                          {item.currentProgress} / {item.maxProgress}
                        </span>
                      </div>
                    </div>

                    {/* Reward & Claim Button */}
                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/60 border border-slate-700">
                        <span className="text-base">{item.rewardIcon}</span>
                        <span className="text-xs font-black text-[#FCEE0A]">
                          +{item.rewardAmount}
                        </span>
                      </div>

                      <button
                        disabled={!isComplete || item.isClaimed}
                        onClick={() => handleClaimMission(item.id)}
                        className={cn(
                          "px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all",
                          item.isClaimed
                            ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                            : isComplete
                            ? "bg-gradient-to-r from-emerald-500 to-teal-400 text-black shadow-[0_0_15px_rgba(52,211,153,0.5)] hover:brightness-110 active:scale-95"
                            : "bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed"
                        )}
                      >
                        {item.isClaimed ? "CLAIMED ✓" : isComplete ? "CLAIM" : "IN PROGRESS"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* RIGHT SIDE: Daily Mission Rewards Chest */}
            <div className="w-full lg:w-[320px] bg-[#0c1017] border-t lg:border-t-0 lg:border-r border-slate-800 p-5 flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                  DAILY PROGRESS CRATE
                </div>
                <h3 className="text-sm font-black text-white uppercase tracking-wider mb-3">
                  DAILY MISSION REWARDS
                </h3>

                {/* Chest Art Preview */}
                <div className="relative p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-[#131923] border border-slate-700 text-center flex flex-col items-center justify-center mb-4">
                  <div className="text-5xl mb-2 filter drop-shadow animate-pulse">
                    📦
                  </div>
                  <div className="text-xs font-bold text-white uppercase">
                    SECTOR 01 SUPPLY CRATE
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    Complete all 5 daily tasks to unlock
                  </div>

                  {/* Meter */}
                  <div className="w-full mt-3">
                    <div className="flex justify-between text-[10px] text-slate-400 font-bold mb-1">
                      <span>COMPLETION:</span>
                      <span className="text-[#00F0FF] font-black">{dailyCompletedCount} / {totalDaily}</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                      <div
                        className="h-full bg-gradient-to-r from-[#00F0FF] to-emerald-400 transition-all duration-500"
                        style={{ width: `${(dailyCompletedCount / totalDaily) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Loot Items Included */}
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">
                  CRATE CONTENTS:
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-center">
                    <span className="text-lg">💎</span>
                    <div className="text-[10px] font-black text-white">+250</div>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-center">
                    <span className="text-lg">🪙</span>
                    <div className="text-[10px] font-black text-white">+5,000</div>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-center">
                    <span className="text-lg">💣</span>
                    <div className="text-[10px] font-black text-white">x2</div>
                  </div>
                </div>
              </div>

              {/* Claim Chest Button */}
              <div className="pt-4 border-t border-slate-800">
                <button
                  disabled={hasClaimedMilestoneChest || dailyCompletedCount < totalDaily}
                  onClick={handleClaimDailyMilestone}
                  className={cn(
                    "w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all",
                    hasClaimedMilestoneChest
                      ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                      : dailyCompletedCount >= totalDaily
                      ? "bg-gradient-to-r from-amber-500 to-[#FCEE0A] text-black shadow-[0_0_20px_rgba(252,238,10,0.6)] hover:brightness-110 active:scale-95"
                      : "bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed"
                  )}
                >
                  {hasClaimedMilestoneChest
                    ? "DAILY CRATE CLAIMED ✓"
                    : dailyCompletedCount >= totalDaily
                    ? "OPEN DAILY CRATE 🎁"
                    : `LOCKED (${dailyCompletedCount}/${totalDaily})`}
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
