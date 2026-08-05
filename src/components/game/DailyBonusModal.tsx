"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/lib/context/auth-context";
import { triggerHaptic } from "@/lib/haptics";
import { HackerText } from "@/components/ui/hacker-text";
import { Coins, Crown, Flame, Sparkles, X, Check, Gift, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const DAILY_REWARDS = [
  { day: 1, reward: 500, label: "Day 01", vip: false },
  { day: 2, reward: 1000, label: "Day 02", vip: false },
  { day: 3, reward: 2000, label: "Day 03", vip: false },
  { day: 4, reward: 3500, label: "Day 04", vip: false },
  { day: 5, reward: 5000, label: "Day 05", vip: false },
  { day: 6, reward: 7500, label: "Day 06", vip: false },
  { day: 7, reward: 10000, label: "Day 07 (JACKPOT)", vip: true },
];

export function DailyBonusModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { addPoints, userData } = useAuth() as any;
  const [currentStreak, setCurrentStreak] = useState(1);
  const [claimedToday, setClaimedToday] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const lastClaimStr = localStorage.getItem("famous_society_last_claim");
      const streakStr = localStorage.getItem("famous_society_streak");
      const streak = streakStr ? parseInt(streakStr, 10) : 1;
      setCurrentStreak(streak);

      if (lastClaimStr) {
        const lastClaimDate = new Date(lastClaimStr).toDateString();
        const todayDate = new Date().toDateString();
        if (lastClaimDate === todayDate) {
          setClaimedToday(true);
        }
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClaim = async () => {
    if (claimedToday || isClaiming) return;
    setIsClaiming(true);
    triggerHaptic("win");

    const rewardObj = DAILY_REWARDS[(currentStreak - 1) % 7];
    const rewardCoins = rewardObj.reward;

    try {
      await addPoints(rewardCoins);
      
      const today = new Date().toISOString();
      const nextStreak = (currentStreak % 7) + 1;
      localStorage.setItem("famous_society_last_claim", today);
      localStorage.setItem("famous_society_streak", nextStreak.toString());

      setClaimedToday(true);
      toast.success("STREAK BONUS CLAIMED", {
        description: `+${rewardCoins.toLocaleString()} PopCoins added to your ledger.`,
      });

      setTimeout(() => {
        setIsClaiming(false);
        onClose();
      }, 1200);
    } catch {
      toast.error("CLAIM FAILED", { description: "Uplink timed out. Retry." });
      setIsClaiming(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-[#030306]/95 backdrop-blur-2xl p-4 pointer-events-auto">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative z-10 w-full max-w-lg bg-[#030306] border border-cyan-500/40 p-6 sm:p-8 shadow-[0_0_60px_rgba(6,182,212,0.2)] flex flex-col [clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,24px_100%,0_calc(100%-24px))]"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-cyan-950/40 border border-cyan-500 flex items-center justify-center [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)] shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <Gift className="text-cyan-400" size={22} />
          </div>
          <div>
            <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-[0.3em]">
              DAILY SYNDICATE STREAK
            </div>
            <h3 className="text-2xl font-black uppercase text-white tracking-widest leading-none">
              <HackerText text="POPCOIN DROP" />
            </h3>
          </div>
        </div>

        {/* 7-DAY REWARD GRID */}
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 mb-6">
          {DAILY_REWARDS.map((r) => {
            const isCurrent = r.day === currentStreak && !claimedToday;
            const isCompleted = r.day < currentStreak || (r.day === currentStreak && claimedToday);

            return (
              <div
                key={r.day}
                className={cn(
                  "flex flex-col items-center justify-between p-2 h-24 border transition-all relative overflow-hidden",
                  isCurrent
                    ? "bg-cyan-950/40 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)] animate-pulse"
                    : isCompleted
                    ? "bg-black/60 border-emerald-500/50 text-emerald-400 opacity-80"
                    : "bg-black/40 border-white/10 text-neutral-500",
                  r.vip && "col-span-2 sm:col-span-1 border-yellow-500/50 bg-yellow-950/20"
                )}
              >
                <div className="text-[9px] font-mono font-bold tracking-tighter uppercase">
                  Day {r.day}
                </div>
                
                <div className="my-1">
                  {r.vip ? (
                    <Crown size={18} className="text-yellow-400" />
                  ) : isCompleted ? (
                    <Check size={16} className="text-emerald-400" />
                  ) : (
                    <Coins size={16} className={isCurrent ? "text-cyan-400" : "text-neutral-500"} />
                  )}
                </div>

                <div className="text-[10px] font-black tracking-tighter tabular-nums">
                  +{r.reward >= 1000 ? `${r.reward / 1000}k` : r.reward}
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-neutral-400 font-mono mb-6 leading-relaxed">
          Maintain your daily connection vector to unlock escalating PopCoin drops. Miss a day and your streak resets to Day 01.
        </p>

        <Button
          onClick={handleClaim}
          disabled={claimedToday || isClaiming}
          variant="syndicate"
          className="w-full h-14"
        >
          {claimedToday ? (
            <span className="flex items-center gap-2 text-emerald-400">
              <Check size={18} /> STREAK SECURED FOR TODAY
            </span>
          ) : isClaiming ? (
            "CREDITING LEDGER..."
          ) : (
            <span className="flex items-center gap-2">
              <Sparkles size={18} /> CLAIM DAY 0{currentStreak} REWARD (+
              {DAILY_REWARDS[(currentStreak - 1) % 7].reward.toLocaleString()})
            </span>
          )}
        </Button>
      </motion.div>
    </div>
  );
}
