"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/lib/context/auth-context";
import { triggerHaptic } from "@/lib/haptics";
import { HackerText } from "@/components/ui/hacker-text";
import { Coins, Crown, X, Check, Gift, Sparkles, Zap, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/context/language-context";



// ── 7-Day Streak Rewards ───────────────────────────────────────────────────
const DAILY_REWARDS = [
  { day: 1, reward: 500,   label: "Day 01", vip: false },
  { day: 2, reward: 1000,  label: "Day 02", vip: false },
  { day: 3, reward: 2000,  label: "Day 03", vip: false },
  { day: 4, reward: 3500,  label: "Day 04", vip: false },
  { day: 5, reward: 5000,  label: "Day 05", vip: false },
  { day: 6, reward: 7500,  label: "Day 06", vip: false },
  { day: 7, reward: 10000, label: "Day 07 (JACKPOT)", vip: true },
];

// ── Spin Wheel Prize Pool ──────────────────────────────────────────────────
const SPIN_PRIZES = [
  { id: "p1", label: "500 POPS",     coins: 500,   color: "#FFB6CC", icon: "🪙", rarity: "COMMON" },
  { id: "p2", label: "1,000 POPS",   coins: 1000,  color: "#c9839a", icon: "💰", rarity: "COMMON" },
  { id: "p3", label: "2,500 POPS",   coins: 2500,  color: "#FFB6CC", icon: "🪙", rarity: "UNCOMMON" },
  { id: "p4", label: "5,000 POPS",   coins: 5000,  color: "#ffd700", icon: "⚡", rarity: "RARE" },
  { id: "p5", label: "BUST!",        coins: 0,     color: "#d1485a", icon: "💀", rarity: "COMMON" },
  { id: "p6", label: "10K POPS",     coins: 10000, color: "#ffd700", icon: "👑", rarity: "EPIC" },
  { id: "p7", label: "750 POPS",     coins: 750,   color: "#FFB6CC", icon: "🪙", rarity: "COMMON" },
  { id: "p8", label: "MYSTERY BOX",  coins: 3000,  color: "#a855f7", icon: "🎁", rarity: "RARE" },
];

const SEGMENT_COUNT = SPIN_PRIZES.length;
const SEGMENT_DEG = 360 / SEGMENT_COUNT;

type ActiveTab = "streak" | "spin";

export function DailyBonusModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { addPoints, userData } = useAuth() as any;
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<ActiveTab>("streak");


  // ── Streak State ───────────────────────────────────────────────────────────
  const [currentStreak, setCurrentStreak] = useState(1);
  const [claimedToday, setClaimedToday] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);

  // ── Spin State ────────────────────────────────────────────────────────────
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [prize, setPrize] = useState<typeof SPIN_PRIZES[0] | null>(null);
  const [showPrize, setShowPrize] = useState(false);
  const [spunToday, setSpunToday] = useState(false);
  const wheelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const lastClaimStr = localStorage.getItem("famous_society_last_claim");
      const streakStr    = localStorage.getItem("famous_society_streak");
      const lastSpinStr  = localStorage.getItem("famous_society_last_spin");
      const streak = streakStr ? parseInt(streakStr, 10) : 1;
      setCurrentStreak(streak);

      const today = new Date().toDateString();
      if (lastClaimStr && new Date(lastClaimStr).toDateString() === today) setClaimedToday(true);
      if (lastSpinStr  && new Date(lastSpinStr ).toDateString() === today) setSpunToday(true);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // ── Streak Claim ──────────────────────────────────────────────────────────
  const handleClaim = async () => {
    if (claimedToday || isClaiming) return;
    setIsClaiming(true);
    triggerHaptic("win");
    const rewardObj  = DAILY_REWARDS[(currentStreak - 1) % 7];
    const rewardCoins = rewardObj.reward;
    try {
      await addPoints(rewardCoins);
      const now = new Date().toISOString();
      const nextStreak = (currentStreak % 7) + 1;
      localStorage.setItem("famous_society_last_claim", now);
      localStorage.setItem("famous_society_streak",    nextStreak.toString());
      setClaimedToday(true);
      toast.success("STREAK BONUS CLAIMED", { description: `+${rewardCoins.toLocaleString()} PopCoins credited.` });
      setTimeout(() => setIsClaiming(false), 1200);
    } catch {
      toast.error("CLAIM FAILED", { description: "Uplink timed out. Retry." });
      setIsClaiming(false);
    }
  };

  // ── Wheel Spin ────────────────────────────────────────────────────────────
  const handleSpin = () => {
    if (spinning || spunToday) return;
    setSpinning(true);
    setShowPrize(false);
    setPrize(null);
    triggerHaptic("heavy");

    // Weighted random: bust is common, jackpot is rare
    const weights = [20, 18, 15, 8, 15, 4, 16, 4]; // match SPIN_PRIZES order
    const total   = weights.reduce((a, b) => a + b, 0);
    let rand      = Math.random() * total;
    let prizeIdx  = 0;
    for (let i = 0; i < weights.length; i++) {
      rand -= weights[i];
      if (rand <= 0) { prizeIdx = i; break; }
    }

    // Spin so winning segment lands at top (pointer at 270deg in CSS)
    const winDeg     = prizeIdx * SEGMENT_DEG + SEGMENT_DEG / 2;
    const spins      = 5 + Math.floor(Math.random() * 3); // 5-7 full rotations
    const targetDeg  = spins * 360 + (360 - winDeg); // pointer stays fixed, wheel rotates
    const newRotation = rotation + targetDeg;

    setRotation(newRotation);

    setTimeout(async () => {
      const won = SPIN_PRIZES[prizeIdx];
      setPrize(won);
      setShowPrize(true);
      setSpinning(false);
      setSpunToday(true);
      localStorage.setItem("famous_society_last_spin", new Date().toISOString());
      triggerHaptic("win");

      if (won.coins > 0) {
        try {
          await addPoints(won.coins);
          toast.success(`🎰 ${won.label} DROPPED!`, { description: `+${won.coins.toLocaleString()} PopCoins added!` });
        } catch {
          toast.error("Drop credit failed.");
        }
      } else {
        toast.error("💀 BUSTED!", { description: language === "en" ? "Better luck next time. Try again tomorrow!" : "Aaj kismat ne saath nahi diya. Kal try karo!" });
      }

    }, 4500);
  };

  // ── SVG Wheel Renderer ────────────────────────────────────────────────────
  const renderWheel = () => {
    const cx = 160, cy = 160, r = 150;
    const segments = SPIN_PRIZES.map((p, i) => {
      const startAngle = (i * SEGMENT_DEG - 90) * (Math.PI / 180);
      const endAngle   = ((i + 1) * SEGMENT_DEG - 90) * (Math.PI / 180);
      const x1 = cx + r * Math.cos(startAngle);
      const y1 = cy + r * Math.sin(startAngle);
      const x2 = cx + r * Math.cos(endAngle);
      const y2 = cy + r * Math.sin(endAngle);
      const midAngle = ((i + 0.5) * SEGMENT_DEG - 90) * (Math.PI / 180);
      const textR = r * 0.62;
      const tx = cx + textR * Math.cos(midAngle);
      const ty = cy + textR * Math.sin(midAngle);
      const textRotate = (i + 0.5) * SEGMENT_DEG;
      const fill = i % 2 === 0 ? "#0d0b0e" : "#1a1214";
      return { x1, y1, x2, y2, tx, ty, textRotate, fill, prize: p };
    });

    return (
      <svg viewBox="0 0 320 320" className="w-full h-full drop-shadow-2xl">
        <defs>
          <radialGradient id="wheelGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255,182,204,0.15)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Wheel background glow */}
        <circle cx={cx} cy={cy} r={r + 10} fill="url(#wheelGlow)" />

        {segments.map((seg, i) => (
          <g key={i}>
            <path
              d={`M ${cx} ${cy} L ${seg.x1} ${seg.y1} A ${r} ${r} 0 0 1 ${seg.x2} ${seg.y2} Z`}
              fill={seg.fill}
              stroke={seg.prize.color}
              strokeWidth="1.5"
              strokeOpacity="0.6"
            />
            {/* Prize Icon Text */}
            <text
              x={seg.tx}
              y={seg.ty}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="18"
              transform={`rotate(${seg.textRotate}, ${seg.tx}, ${seg.ty})`}
            >
              {seg.prize.icon}
            </text>
          </g>
        ))}

        {/* Outer ring */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#FFB6CC" strokeWidth="2" strokeOpacity="0.5" />

        {/* Rarity separators */}
        {segments.map((seg, i) => (
          <line
            key={`line-${i}`}
            x1={cx} y1={cy}
            x2={seg.x1} y2={seg.y1}
            stroke="#FFB6CC" strokeWidth="0.8" strokeOpacity="0.3"
          />
        ))}

        {/* Center hub */}
        <circle cx={cx} cy={cy} r={24} fill="#0d0b0e" stroke="#FFB6CC" strokeWidth="2" />
        <circle cx={cx} cy={cy} r={16} fill="#FFB6CC" />
        <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fontSize="14" fontWeight="900" fill="#080508">FS</text>
      </svg>
    );
  };

  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-[#080508]/96 backdrop-blur-2xl p-4 pointer-events-auto text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#FFB6CC]/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,182,204,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,182,204,0.025)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative z-10 w-full max-w-lg bg-[#0d0b0e] border border-[#FFB6CC]/30 shadow-[0_0_60px_rgba(255,182,204,0.15)] flex flex-col [clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,24px_100%,0_calc(100%-24px))] max-h-[90dvh] overflow-y-auto"
      >
        {/* CLOSE */}
        <button onClick={onClose} className="absolute top-4 right-4 text-[#8a7076] hover:text-white transition-colors z-10">
          <X size={20} />
        </button>

        {/* HEADER */}
        <div className="flex items-center gap-3 p-6 pb-0">
          <div className="w-12 h-12 bg-[#1a1214] border border-[#FFB6CC]/40 flex items-center justify-center [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)] shadow-[0_0_15px_rgba(255,182,204,0.2)] shrink-0">
            <Gift className="text-[#FFB6CC]" size={22} />
          </div>
          <div>
            <div className="text-[10px] font-mono text-[#FFB6CC] uppercase tracking-[0.3em]">DAILY SYNDICATE</div>
            <h3 className="text-2xl font-black uppercase text-white tracking-widest leading-none">
              <HackerText text="OFFERS & DROPS" />
            </h3>
          </div>
        </div>

        {/* TABS */}
        <div className="flex gap-1 mx-6 mt-5 bg-[#080508] border border-[#FFB6CC]/20 p-1 [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
          {(["streak", "spin"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 py-2 text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer font-mono flex items-center justify-center gap-1.5",
                activeTab === tab
                  ? "bg-[#FFB6CC] text-[#080508] [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]"
                  : "text-[#8a7076] hover:text-white"
              )}
            >
              {tab === "streak" ? <><Crown size={12} /> Daily Streak</> : <><Zap size={12} /> Lucky Spin</>}
            </button>
          ))}
        </div>

        {/* ── TAB: STREAK ───────────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {activeTab === "streak" && (
            <motion.div key="streak" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="p-6">
              {/* 7-Day Grid */}
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 mb-6">
                {DAILY_REWARDS.map((r) => {
                  const isCurrent  = r.day === currentStreak && !claimedToday;
                  const isCompleted = r.day < currentStreak || (r.day === currentStreak && claimedToday);
                  return (
                    <div
                      key={r.day}
                      className={cn(
                        "flex flex-col items-center justify-between p-2 h-24 border transition-all relative overflow-hidden",
                        isCurrent
                          ? "bg-[#1a1214] border-[#FFB6CC] shadow-[0_0_15px_rgba(255,182,204,0.3)] animate-pulse"
                          : isCompleted
                          ? "bg-black/60 border-emerald-500/50 text-emerald-400 opacity-80"
                          : "bg-black/40 border-white/10 text-[#8a7076]",
                        r.vip && "col-span-2 sm:col-span-1 border-[#FFB6CC]/50 bg-[#FFB6CC]/05"
                      )}
                    >
                      <div className="text-[9px] font-mono font-bold tracking-tighter uppercase">Day {r.day}</div>
                      <div className="my-1">
                        {r.vip ? (
                          <Crown size={18} className="text-[#FFB6CC]" />
                        ) : isCompleted ? (
                          <Check size={16} className="text-emerald-400" />
                        ) : (
                          <Coins size={16} className={isCurrent ? "text-[#FFB6CC]" : "text-[#8a7076]"} />
                        )}
                      </div>
                      <div className="text-[10px] font-black tracking-tighter tabular-nums">
                        +{r.reward >= 1000 ? `${r.reward / 1000}k` : r.reward}
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="text-xs text-[#8a7076] font-mono mb-6 leading-relaxed">
                Maintain your daily connection vector to unlock escalating PopCoin drops. Miss a day and your streak resets to Day 01.
              </p>

              <Button
                onClick={handleClaim}
                disabled={claimedToday || isClaiming}
                className="w-full h-14 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black uppercase tracking-widest rounded-none shadow-[0_0_15px_rgba(255,182,204,0.3)] disabled:opacity-60 cursor-pointer"
              >
                {claimedToday ? (
                  <span className="flex items-center gap-2 text-emerald-700 font-black">
                    <Check size={18} /> {language === "en" ? "STREAK SECURED FOR TODAY" : "AAJ KA STREAK CLAIM HO GAYA"}
                  </span>
                ) : isClaiming ? (
                  language === "en" ? "CREDITING LEDGER..." : "REWARD ADD HO RAHA HAI..."
                ) : (
                  <span className="flex items-center gap-2">
                    <Sparkles size={18} /> {language === "en" ? `CLAIM DAY 0${currentStreak} REWARD (+${DAILY_REWARDS[(currentStreak - 1) % 7].reward.toLocaleString()})` : `DAY 0${currentStreak} REWARD CLAIM KARO (+${DAILY_REWARDS[(currentStreak - 1) % 7].reward.toLocaleString()})`}
                  </span>
                )}
              </Button>
            </motion.div>
          )}

          {/* ── TAB: SPIN ───────────────────────────────────────────────── */}
          {activeTab === "spin" && (
            <motion.div key="spin" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="p-6 flex flex-col items-center">

              {/* Prize legend mini */}
              <div className="w-full flex flex-wrap gap-1.5 mb-4 justify-center">
                {SPIN_PRIZES.map((p) => (
                  <div key={p.id} className="flex items-center gap-1 text-[9px] font-mono bg-[#1a1214] border border-[#FFB6CC]/15 px-2 py-0.5 rounded-sm">
                    <span>{p.icon}</span>
                    <span style={{ color: p.color }} className="font-bold">{p.label}</span>
                  </div>
                ))}
              </div>

              {/* Spin Wheel */}
              <div className="relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] mb-6 select-none">
                {/* Pointer */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 z-20 flex flex-col items-center">
                  <div className="w-4 h-8 bg-[#FFB6CC] [clip-path:polygon(50%_100%,0%_0%,100%_0%)] shadow-[0_0_12px_rgba(255,182,204,0.8)]" />
                </div>

                {/* Rotating Wheel */}
                <div
                  ref={wheelRef}
                  style={{
                    transform: `rotate(${rotation}deg)`,
                    transition: spinning ? "transform 4.5s cubic-bezier(0.17, 0.67, 0.12, 1.0)" : "none",
                  }}
                  className="w-full h-full rounded-full overflow-hidden"
                >
                  {renderWheel()}
                </div>

                {/* Outer decorative ring */}
                <div className="absolute inset-0 rounded-full border-2 border-[#FFB6CC]/30 pointer-events-none shadow-[0_0_40px_rgba(255,182,204,0.15)] animate-pulse" />
              </div>

              {/* Prize reveal */}
              <AnimatePresence>
                {showPrize && prize && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="w-full mb-4 flex flex-col items-center gap-2 py-4 border rounded-sm"
                    style={{ borderColor: prize.color + "80", background: prize.color + "18" }}
                  >
                    <span className="text-4xl">{prize.icon}</span>
                    <div className="text-lg font-black uppercase tracking-widest" style={{ color: prize.color }}>
                      {prize.label}
                    </div>
                    <div className="text-[10px] font-mono text-[#8a7076] uppercase tracking-wider">{prize.rarity} DROP</div>
                    {prize.coins > 0 && (
                      <div className="flex items-center gap-1 text-sm font-black text-white">
                        <Coins size={14} className="text-[#FFB6CC]" />
                        +{prize.coins.toLocaleString()} PopCoins Credited
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Spin CTA */}
              <Button
                onClick={handleSpin}
                disabled={spinning || spunToday}
                className="w-full h-14 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black uppercase tracking-widest rounded-none shadow-[0_0_20px_rgba(255,182,204,0.4)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {spinning ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-[#080508]/30 border-t-[#080508] rounded-full animate-spin" />
                    {language === "en" ? "SPINNING..." : "WHEEL GHUM RAHA HAI..."}
                  </span>
                ) : spunToday ? (
                  <span className="flex items-center gap-2">
                    <Check size={18} /> SPIN USED — COME BACK TOMORROW
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Star size={18} /> SPIN THE WHEEL — FREE DROP!
                  </span>
                )}
              </Button>

              <p className="text-[10px] text-[#8a7076] font-mono mt-3 text-center">
                1 free spin per day. Prizes are random. Bust = 0 coins. Jackpot = 10,000 POPS.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
