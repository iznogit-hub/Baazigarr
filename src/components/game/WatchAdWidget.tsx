"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Play, Tv2, Coins, X, CheckCircle, Clock, Zap, 
  Gift, ChevronRight, Loader2, Volume2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { AdSenseBanner } from "@/components/ui/adsense-banner";

// --- CONFIG ---
const AD_REWARD_COINS = 500;        // coins per ad
const AD_DURATION_SEC = 30;         // simulated ad length
const COOLDOWN_MINUTES = 15;        // wait between ads
const MAX_ADS_PER_DAY = 10;         // daily cap

// Simple local-storage helper
function getTodayKey() {
  return `ad_earn_${new Date().toISOString().slice(0, 10)}`;
}
function getLastAdTime() {
  if (typeof window === "undefined") return 0;
  return parseInt(localStorage.getItem("ad_last_time") || "0", 10);
}
function setLastAdTime() {
  if (typeof window !== "undefined") localStorage.setItem("ad_last_time", Date.now().toString());
}
function getAdsWatchedToday() {
  if (typeof window === "undefined") return 0;
  return parseInt(localStorage.getItem(getTodayKey()) || "0", 10);
}
function incrementAdsToday() {
  if (typeof window === "undefined") return;
  const count = getAdsWatchedToday();
  localStorage.setItem(getTodayKey(), (count + 1).toString());
}

// --- SIMULATED AD SLOTS (replace src with real ad network iframe/tag) ---
// For Google AdSense rewarded ads, the actual integration would be:
//   window.googletag.cmd.push(() => { rewardedSlot.addEventListener(... }))
// For now we show a branded countdown with a fake ad placeholder.
const AD_VIDEOS = [
  { brand: "Famous Society VIP", color: "#FFB6CC", emoji: "👑" },
  { brand: "PopCoin Bonanza", color: "#f59e0b", emoji: "🪙" },
  { brand: "India Underworld S02", color: "#ec4899", emoji: "⚔️" },
  { brand: "Season 01 Tournament", color: "#FFB6CC", emoji: "🏆" },
];

import { useLanguage } from "@/lib/context/language-context";

interface WatchAdWidgetProps {
  onCoinsEarned?: (amount: number) => void;
}

export function WatchAdWidget({ onCoinsEarned }: WatchAdWidgetProps) {
  const { play } = useSfx();
  const { language } = useLanguage();
  const isEn = language === "en";
  const [phase, setPhase] = useState<"idle" | "watching" | "done" | "cooldown" | "maxed">("idle");
  const [countdown, setCountdown] = useState(AD_DURATION_SEC);
  const [cooldownLeft, setCooldownLeft] = useState(0);
  const [adsToday, setAdsToday] = useState(0);
  const [canSkipAt, setCanSkipAt] = useState(AD_DURATION_SEC); // no early skip by default
  const adRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const currentAd = AD_VIDEOS[adsToday % AD_VIDEOS.length];

  // Check cooldown & daily cap on mount
  useEffect(() => {
    const watched = getAdsWatchedToday();
    setAdsToday(watched);
    if (watched >= MAX_ADS_PER_DAY) {
      setPhase("maxed");
      return;
    }
    const lastTime = getLastAdTime();
    const elapsedMs = Date.now() - lastTime;
    const cooldownMs = COOLDOWN_MINUTES * 60 * 1000;
    if (lastTime > 0 && elapsedMs < cooldownMs) {
      const remainingSec = Math.ceil((cooldownMs - elapsedMs) / 1000);
      setCooldownLeft(remainingSec);
      setPhase("cooldown");
    }
  }, []);

  // Cooldown ticker
  useEffect(() => {
    if (phase !== "cooldown") return;
    const t = setInterval(() => {
      setCooldownLeft((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          setPhase("idle");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase]);

  const startAd = () => {
    if (phase !== "idle") return;
    play("click");
    triggerHaptic("heavy");
    setPhase("watching");
    setCountdown(AD_DURATION_SEC);

    adRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          if (adRef.current) clearInterval(adRef.current);
          handleAdComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleAdComplete = () => {
    play("win");
    triggerHaptic("win");
    setPhase("done");
    const newCount = getAdsWatchedToday() + 1;
    incrementAdsToday();
    setAdsToday(newCount);
    setLastAdTime();
    onCoinsEarned?.(AD_REWARD_COINS);
    toast.success(`+${AD_REWARD_COINS.toLocaleString()} PopCoins added!`, {
      description: "Reward credited to your wallet.",
    });
    // After 2s show cooldown or maxed
    setTimeout(() => {
      if (newCount >= MAX_ADS_PER_DAY) {
        setPhase("maxed");
      } else {
        setCooldownLeft(COOLDOWN_MINUTES * 60);
        setPhase("cooldown");
      }
    }, 2500);
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return m > 0 ? `${m}m ${sec}s` : `${sec}s`;
  };

  return (
    <div className="relative w-full border p-4 [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,14px_100%,0_calc(100%-14px))]"
      style={{ background: "rgba(13,11,14,0.92)", borderColor: "rgba(255,182,204,0.20)" }}>

      {/* Top strip */}
      <div className="absolute top-0 left-10 right-10 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(255,182,204,0.35), transparent)" }} />

      {/* === IDLE STATE === */}
      {phase === "idle" && (
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center shrink-0 [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]"
              style={{ background: "rgba(255,182,204,0.12)", border: "1px solid rgba(255,182,204,0.35)" }}>
              <Tv2 size={18} className="text-[#FFB6CC]" />
            </div>
            <div>
              <div className="text-white font-black text-sm">{isEn ? "Watch Ad → Earn Coins" : "Ad Dekho → Coins Kamao"}</div>
              <div className="text-[10px] font-mono mt-0.5" style={{ color: "rgba(255,182,204,0.60)" }}>
                {isEn ? `Watch a 30-second video, get +${AD_REWARD_COINS.toLocaleString()} PopCoins free.` : `30-sec video dekho, +${AD_REWARD_COINS.toLocaleString()} PopCoins free pao.`}
                <span className="ml-1 text-yellow-400">({adsToday}/{MAX_ADS_PER_DAY} {isEn ? "today" : "aaj"})</span>
              </div>
            </div>
          </div>
          <Button variant="carnival" size="sm" onClick={startAd} className="shrink-0">
            <Play size={13} className="mr-1" /> {isEn ? "Watch" : "Dekho"}
          </Button>
        </div>
      )}

      {/* === WATCHING STATE === */}
      {phase === "watching" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
          {/* Live AdSense Unit Frame */}
          <div className="w-full border rounded-sm relative overflow-hidden bg-[#060406] p-2"
            style={{ borderColor: "rgba(255,182,204,0.30)" }}>
            
            {/* Header Badge */}
            <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-widest text-[#FFB6CC] border-b border-[#FFB6CC]/15 pb-1 mb-2">
              <span className="flex items-center gap-1">
                <Tv2 size={11} className="text-[#FFB6CC]" /> SPONSORED REWARDED AD
              </span>
              <span className="text-yellow-400 font-bold">{currentAd.brand}</span>
            </div>

            {/* Live Google AdSense Display Unit */}
            <AdSenseBanner adSlot="watch_ad_rewarded_slot" className="my-1 border-0 bg-transparent p-0 shadow-none min-h-[120px]" />
          </div>

          {/* Countdown + progress */}
          <div>
            <div className="flex items-center justify-between text-[10px] font-mono mb-1">
              <span style={{ color: "rgba(255,182,204,0.55)" }}>WATCHING SPONSORED AD</span>
              <span className="text-yellow-400 font-black">
                {countdown > 0 ? `${countdown}s left` : "Done!"}
              </span>
            </div>
            <div className="h-2 overflow-hidden" style={{ background: "rgba(30,18,20,0.5)", border: "1px solid rgba(255,182,204,0.15)" }}>
              <motion.div className="h-full" style={{
                width: `${((AD_DURATION_SEC - countdown) / AD_DURATION_SEC) * 100}%`,
                background: "linear-gradient(to right, #c9839a, #FFB6CC)",
                boxShadow: "0 0 6px rgba(255,182,204,0.7)"
              }} />
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono" style={{ color: "rgba(255,182,204,0.45)" }}>
            <span className="flex items-center gap-1.5">
              <Loader2 size={11} className="animate-spin text-[#FFB6CC]" />
              Watch full 30s ad to credit +{AD_REWARD_COINS} PopCoins.
            </span>
            <span className="text-yellow-400 font-bold">Reward +500 POPS</span>
          </div>
        </motion.div>
      )}

      {/* === DONE STATE === */}
      {phase === "done" && (
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center shrink-0 rounded-full"
            style={{ background: "rgba(34,197,94,0.2)", border: "1px solid rgba(34,197,94,0.5)" }}>
            <CheckCircle size={20} className="text-emerald-400" />
          </div>
          <div>
            <div className="text-emerald-400 font-black text-sm">Reward Unlocked!</div>
            <div className="text-[10px] font-mono text-yellow-400">
              +{AD_REWARD_COINS.toLocaleString()} PopCoins added to your wallet.
            </div>
          </div>
        </motion.div>
      )}

      {/* === COOLDOWN STATE === */}
      {phase === "cooldown" && (
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center shrink-0 [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]"
              style={{ background: "rgba(100,100,100,0.2)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <Clock size={18} className="text-neutral-400" />
            </div>
            <div>
              <div className="text-white font-black text-sm">Next Ad Available In</div>
              <div className="text-[10px] font-mono mt-0.5 text-neutral-400">
                Come back in <span className="text-yellow-400 font-black">{formatTime(cooldownLeft)}</span> for another {AD_REWARD_COINS.toLocaleString()} coins.
                <span className="ml-1" style={{ color: "rgba(255,182,204,0.55)" }}>({adsToday}/{MAX_ADS_PER_DAY} today)</span>
              </div>
            </div>
          </div>
          <div className="shrink-0 text-right">
            <div className="text-xl font-black font-mono text-yellow-400">{formatTime(cooldownLeft)}</div>
          </div>
        </div>
      )}

      {/* === MAXED STATE === */}
      {phase === "maxed" && (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center shrink-0 [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]"
            style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.4)" }}>
            <Gift size={18} className="text-yellow-400" />
          </div>
          <div>
            <div className="text-yellow-400 font-black text-sm">Daily Ads Complete! 🎉</div>
            <div className="text-[10px] font-mono text-neutral-400 mt-0.5">
              You watched all {MAX_ADS_PER_DAY} ads today. That&apos;s{" "}
              <span className="text-yellow-400 font-black">+{(MAX_ADS_PER_DAY * AD_REWARD_COINS).toLocaleString()} PopCoins</span> earned!
              Come back tomorrow.
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
