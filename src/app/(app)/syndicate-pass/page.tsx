"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Ticket, Crown, Coins, Sparkles, Check, Lock, Shield, 
  Flame, Zap, Trophy, Gift, ArrowRight, Star, Clock
} from "lucide-react";
import { useAuth } from "@/lib/context/auth-context";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HackerText } from "@/components/ui/hacker-text";
import { cn } from "@/lib/utils";
import { ParallaxHero } from "@/components/ui/parallax-hero";
import { AdSenseBanner } from "@/components/ui/adsense-banner";
import { UPIPaymentModal, PaymentPack } from "@/components/game/UPIPaymentModal";
import { logAnalyticsEvent } from "@/lib/analytics";

interface PassTier {
  level: number;
  freeReward: { title: string; amount?: number; type: "COINS" | "TITLE" | "DECK" };
  sovereignReward: { title: string; amount?: number; type: "COINS" | "AVATAR" | "DECK" | "TITLE" };
  isUnlocked: boolean;
  isClaimedFree: boolean;
  isClaimedSovereign: boolean;
}

export default function SyndicatePassPage() {
  const { play } = useSfx();
  const { userData, addPoints, isVIP } = useAuth() as any;
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPack, setSelectedPack] = useState<PaymentPack | null>(null);

  const userLevel = Math.max(1, Math.min(50, ((userData?.defeatedAgents?.length || 0) + 1)));
  const isSovereignPassActive = isVIP || userData?.membership?.isVIP || false;

  const [claimedTiers, setClaimedTiers] = useState<Record<string, boolean>>({});

  // 50 Tiers Generation
  const TIERS: PassTier[] = Array.from({ length: 50 }).map((_, i) => {
    const level = i + 1;
    const isUnlocked = level <= userLevel;
    const isMilestone = level % 5 === 0;

    return {
      level,
      freeReward: {
        title: isMilestone ? `${(level * 5000).toLocaleString()} Soul Slag` : `${(level * 1000).toLocaleString()} Soul Slag`,
        amount: isMilestone ? level * 5000 : level * 1000,
        type: "COINS"
      },
      sovereignReward: {
        title: level === 50 ? "SSR KAI VOID BLADES SKIN" : isMilestone ? `Blood Diamonds +${level * 20} 💎` : `${(level * 15000).toLocaleString()} Soul Slag`,
        amount: isMilestone ? level * 15000 : level * 3000,
        type: level === 50 ? "DECK" : isMilestone ? "AVATAR" : "COINS"
      },
      isUnlocked,
      isClaimedFree: !!claimedTiers[`free_${level}`],
      isClaimedSovereign: !!claimedTiers[`sov_${level}`]
    };
  });

  const handleOpenUpgrade = (tierType: "monthly" | "lifetime") => {
    play("click");
    triggerHaptic("heavy");
    if (tierType === "monthly") {
      setSelectedPack({
        name: "HUNTER SYNDICATE PASS",
        tag: "SEASON 1 BATTLE PASS",
        price: "$4.99 / ₹399",
        amountInr: 399,
        interval: "/ season",
        type: "subscription",
        coins: 250000,
        chips: 250000,
        bonus: "+1,200 Blood Diamonds",
        badge: "SEASON 1",
        color: "border-[#FCEE0A] text-[#FCEE0A]",
      });
    } else {
      setSelectedPack({
        name: "SOVEREIGN APEX LICENSE",
        tag: "PERMANENT ALL-SEASONS PASS",
        price: "$19.99 / ₹1,499",
        amountInr: 1499,
        interval: "Lifetime",
        type: "lifetime",
        coins: 2500000,
        chips: 2500000,
        bonus: "+10,000 Blood Diamonds",
        badge: "VIP SOVEREIGN",
        color: "border-[#00F0FF] text-[#00F0FF]",
      });
    }
    setShowPaymentModal(true);
  };

  const handleClaimReward = async (tier: number, isSovereign: boolean, amount?: number) => {
    if (isSovereign && !isSovereignPassActive) {
      handleOpenUpgrade("monthly");
      return;
    }

    play("click");
    triggerHaptic("heavy");

    const claimKey = isSovereign ? `sov_${tier}` : `free_${tier}`;
    if (claimedTiers[claimKey]) {
      toast.info("REWARD ALREADY CLAIMED", { description: "You already claimed this tier reward!" });
      return;
    }

    try {
      if (amount && addPoints) {
        await addPoints(amount);
      }
      setClaimedTiers(prev => ({ ...prev, [claimKey]: true }));
      logAnalyticsEvent("pass_tier_claimed", {
        tier_level: tier,
        is_sovereign: isSovereign,
        amount_awarded: amount || 0,
      });
      play("win");
      triggerHaptic("win");
      toast.success("REWARD CLAIMED!", { description: `Tier ${tier} reward added to your vault!` });
    } catch {
      toast.error("CLAIM FAILED", { description: "Handshake error." });
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col px-2 sm:px-4 md:px-6 max-w-6xl mx-auto min-h-0 text-white select-none py-6">
      
      {/* HEADER HERO */}
      <ParallaxHero imageSrc="/images/casino (25).jpg" height="h-auto md:h-auto" className="mb-8 p-6 md:p-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-20">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-[#1a1214]/90 border-2 border-[#FFB6CC]/40 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(255,182,204,0.2)] backdrop-blur-md [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]">
              <Ticket size={32} className="text-[#FFB6CC] animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="outline" className="border-[#FFB6CC]/40 bg-[#080508]/80 text-[#FFB6CC] text-[9px] font-mono uppercase tracking-widest backdrop-blur-md">
                  SEASON 1: UNDERWORLD BAAZI
                </Badge>
              </div>
              <h1 className="text-2xl md:text-3xl font-black uppercase tracking-wider text-white font-orbitron drop-shadow-md">
                SYNDICATE <span className="text-[#FFB6CC]">PASS</span>
              </h1>
              <p className="text-xs text-[#8a7076] font-mono mt-1 drop-shadow-sm">
                Matches khelo, levels gain karo aur 50 Tiers of PopCoin rewards, avatars aur custom decks claim karo.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <div className="flex items-center gap-4 bg-[#1a1214]/90 border border-[#FFB6CC]/30 p-4 w-full md:w-auto justify-between md:justify-end backdrop-blur-md">
              <div>
                <div className="text-[9px] font-mono uppercase tracking-widest text-[#8a7076]">YOUR PASS LEVEL</div>
                <div className="text-xl font-black font-mono text-[#FFB6CC] flex items-center gap-1.5 font-orbitron">
                  LEVEL {userLevel} <span className="text-xs text-[#8a7076]">/ 50</span>
                </div>
              </div>
              <div className="h-8 w-px bg-[#FFB6CC]/20" />
              <div>
                <div className="text-[9px] font-mono uppercase tracking-widest text-[#8a7076]">PASS STATUS</div>
                <div className="text-sm font-black font-mono text-[#FFB6CC] flex items-center gap-1">
                  {isSovereignPassActive ? (
                    <span className="text-emerald-400 flex items-center gap-1"><Crown size={14} /> SOVEREIGN UNLOCKED</span>
                  ) : (
                    <span className="text-[#8a7076]">FREE PASS ACTIVE</span>
                  )}
                </div>
              </div>
            </div>

            {!isSovereignPassActive && (
              <Button
                onClick={() => handleOpenUpgrade("monthly")}
                className="w-full sm:w-auto bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs px-5 py-6 rounded-none cursor-pointer font-orbitron flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,182,204,0.4)]"
              >
                <Crown size={16} /> UNLOCK VIP TRACK (₹49/mo)
              </Button>
            )}
          </div>
        </div>
      </ParallaxHero>

      {/* PROGRESS BAR */}
      <div className="mt-2 mb-8">
        <div className="flex justify-between items-center text-[10px] font-mono mb-2 text-[#8a7076]">
          <span>TAKEOVER OVERALL PROGRESS</span>
          <span className="text-[#FFB6CC] font-bold">{Math.floor((userLevel / 50) * 100)}% COMPLETE</span>
        </div>
        <div className="h-2 w-full bg-[#080508] border border-[#FFB6CC]/20 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[#c9839a] to-[#FFB6CC] transition-all duration-500 shadow-[0_0_12px_rgba(255,182,204,0.6)]"
            style={{ width: `${(userLevel / 50) * 100}%` }}
          />
        </div>
      </div>

      {/* REWARD TIERS GRID */}
      <div className="space-y-3">
        <div className="text-xs font-black uppercase tracking-widest text-[#8a7076] font-mono mb-4 px-1 flex items-center justify-between">
          <span>50 SEASON PASS REWARD TIERS</span>
          <span className="text-[#FFB6CC]">UNLOCK MORE TIERS BY PLAYING MATCHES</span>
        </div>

        {TIERS.map((tier) => (
          <div
            key={tier.level}
            className={cn(
              "relative bg-[#0d0b0e]/95 border p-3.5 rounded-2xl transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-3",
              tier.isUnlocked 
                ? "border-[#FFB6CC]/30 shadow-[0_0_20px_rgba(255,182,204,0.06)]" 
                : "border-white/5 opacity-60"
            )}
          >
            {/* TIER LEVEL BADGE */}
            <div className="flex items-center gap-3 w-full md:w-44 shrink-0">
              <div className={cn(
                "w-9 h-9 rounded-xl border flex items-center justify-center font-black text-xs font-orbitron shrink-0",
                tier.isUnlocked ? "bg-[#FFB6CC] text-[#080508] border-[#FFB6CC]" : "bg-[#1a1214] text-[#8a7076] border-white/10"
              )}>
                {tier.level}
              </div>
              <div>
                <div className="text-[9px] font-mono text-[#8a7076] uppercase">TIER #{tier.level}</div>
                <div className="text-xs font-black uppercase text-white font-orbitron">
                  {tier.level % 5 === 0 ? "MILESTONE VAULT" : `LEVEL ${tier.level}`}
                </div>
              </div>
            </div>

            {/* FREE TRACK REWARD */}
            <div className="flex-1 w-full bg-[#1a1214]/80 border border-white/10 p-3 rounded-xl flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Coins size={16} className="text-[#FFB6CC]" />
                <div>
                  <div className="text-[9px] font-mono text-[#8a7076] uppercase">FREE REWARD</div>
                  <div className="text-xs font-bold text-white">{tier.freeReward.title}</div>
                </div>
              </div>

              {tier.isUnlocked ? (
                tier.isClaimedFree ? (
                  <Badge variant="outline" className="border-emerald-500/40 text-emerald-400 text-[9px] font-mono rounded-lg">
                    <Check size={10} className="mr-1" /> CLAIMED
                  </Badge>
                ) : (
                  <Button
                    onClick={() => handleClaimReward(tier.level, false, tier.freeReward.amount)}
                    className="bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-[10px] uppercase h-8 px-3 rounded-lg font-orbitron cursor-pointer"
                  >
                    CLAIM
                  </Button>
                )
              ) : (
                <Lock size={14} className="text-[#8a7076]" />
              )}
            </div>

            {/* SOVEREIGN PASS TRACK REWARD */}
            <div className="flex-1 w-full bg-[#1a1214] border border-[#FFB6CC]/20 p-3 rounded-xl flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Crown size={16} className="text-[#FFB6CC]" />
                <div>
                  <div className="text-[9px] font-mono text-[#FFB6CC] uppercase font-bold">SOVEREIGN PASS</div>
                  <div className="text-xs font-bold text-white">{tier.sovereignReward.title}</div>
                </div>
              </div>

              {tier.isUnlocked ? (
                tier.isClaimedSovereign ? (
                  <Badge variant="outline" className="border-emerald-500/40 text-emerald-400 text-[9px] font-mono rounded-lg">
                    <Check size={10} className="mr-1" /> CLAIMED
                  </Badge>
                ) : isSovereignPassActive ? (
                  <Button
                    onClick={() => handleClaimReward(tier.level, true, tier.sovereignReward.amount)}
                    className="bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-[10px] uppercase h-8 px-3 rounded-lg font-orbitron cursor-pointer"
                  >
                    CLAIM VIP
                  </Button>
                ) : (
                  <Button
                    onClick={() => handleOpenUpgrade("monthly")}
                    className="bg-purple-900/60 hover:bg-purple-800 text-purple-200 border border-purple-500/40 font-black text-[9px] uppercase h-8 px-3 rounded-lg font-orbitron cursor-pointer flex items-center gap-1"
                  >
                    <Lock size={10} /> UNLOCK (₹49/mo)
                  </Button>
                )
              ) : (
                <Lock size={14} className="text-[#8a7076]" />
              )}
            </div>

          </div>
        ))}
      </div>

      {/* SPONSORED AD BANNER */}
      <AdSenseBanner adSlot="syndicate_pass_slot" className="mt-6" />

      <UPIPaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        pack={selectedPack}
      />

    </div>
  );
}
