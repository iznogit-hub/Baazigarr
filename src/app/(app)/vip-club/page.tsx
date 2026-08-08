"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Crown, Sparkles, Shield, Zap, Coins, Check, 
  Star, ArrowRight, Lock, Award, Flame, PhoneCall, Headphones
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

const VIP_TIERS = [
  {
    id: "recruit",
    name: "RECRUIT OPERATIVE",
    levelReq: "LEVEL 1+",
    perks: ["Standard Table Access", "Daily Spin Wheel", "Community Chat Access"],
    badgeColor: "border-[#8a7076] text-[#8a7076]"
  },
  {
    id: "enforcer",
    name: "MUMBAI ENFORCER",
    levelReq: "LEVEL 10+",
    perks: ["+10% PopCoin Multiplier", "Exclusive Pink Deck Skin", "Custom Hit List Warrant Dispatch"],
    badgeColor: "border-[#FFB6CC]/50 text-[#FFB6CC]"
  },
  {
    id: "highroller",
    name: "HIGH ROLLER",
    levelReq: "LEVEL 25+",
    perks: ["+25% PopCoin Multiplier", "0% UPI Cashout Fee", "High-Stakes VIP Tables", "24k Gold Deck Skin"],
    badgeColor: "border-yellow-400 text-yellow-400"
  },
  {
    id: "sovereign",
    name: "SOVEREIGN KINGPIN",
    levelReq: "LEVEL 45+",
    perks: ["+50% PopCoin Multiplier", "Instant VIP Hotline Support", "All Deck & Avatar Skins Unlocked", "Overseer Control Panel Access"],
    badgeColor: "border-emerald-400 text-emerald-400 font-bold"
  }
];

const VIP_PERKS_GRID = [
  { title: "0% UPI Cashout Fee", desc: "No deduction charges on instant UPI wallet withdrawals.", icon: Coins },
  { title: "Priority VIP Concierge", desc: "Dedicated 24/7 Telegram & WhatsApp support hotline.", icon: Headphones },
  { title: "Exclusive Sovereign Decks", desc: "Holographic Baby Pink & 24k Gold dragon table card backs.", icon: Sparkles },
  { title: "Weekly Cashback Vault", desc: "15% automatic cashback credited to your wallet every Monday.", icon: Zap },
  { title: "Private High-Stakes Tables", desc: "Access 1,000,000+ PopCoin high stakes Teen Patti & Poker rooms.", icon: Crown },
  { title: "Overseer Control Privileges", desc: "Invite members, host custom tournaments, and issue bounty warrants.", icon: Shield }
];

export default function VIPClubPage() {
  const { play } = useSfx();
  const { userData, addPoints, isVIP, isAdmin } = useAuth() as any;

  const userLevel = Math.max(1, Math.min(50, ((userData?.defeatedAgents?.length || 0) + 1)));

  const handleUpgradeVIP = async () => {
    play("click");
    triggerHaptic("heavy");

    try {
      if (addPoints) {
        await addPoints(100000);
      }
      play("win");
      triggerHaptic("win");
      toast.success("SOVEREIGN VIP UNLOCKED!", {
        description: "Welcome to the Famous Society Sovereign VIP Lounge. +100,000 PopCoins credited!"
      });
    } catch {
      toast.error("UPGRADE FAILED", { description: "Handshake error." });
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col px-2 sm:px-4 md:px-6 max-w-6xl mx-auto min-h-0 text-white select-none py-6">
      
      {/* HERO BANNER */}
      <ParallaxHero imageSrc="/images/casino (30).jpg" height="h-auto md:h-auto" className="mb-8 p-6 md:p-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-20">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-[#1a1214]/90 border-2 border-[#FFB6CC]/40 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(255,182,204,0.2)] backdrop-blur-md [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]">
              <Crown size={32} className="text-[#FFB6CC] animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="outline" className="border-[#FFB6CC]/40 bg-[#080508]/80 text-[#FFB6CC] text-[9px] font-mono uppercase tracking-widest backdrop-blur-md">
                  SOVEREIGN LOUNGE
                </Badge>
              </div>
              <h1 className="text-2xl md:text-3xl font-black uppercase tracking-wider text-white font-orbitron drop-shadow-md">
                FAMOUS SOCIETY <span className="text-[#FFB6CC]">VIP CLUB</span>
              </h1>
              <p className="text-xs text-[#8a7076] font-mono mt-1 drop-shadow-sm">
                Exclusive high-roller benefits, 0% cashout fees, priority VIP support, aur Sovereign rewards.
              </p>
            </div>
          </div>

          <Button
            onClick={handleUpgradeVIP}
            className="w-full md:w-auto bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs px-6 py-6 shadow-[0_0_25px_rgba(255,182,204,0.4)] rounded-none cursor-pointer font-orbitron flex items-center justify-center gap-2 shrink-0"
          >
            <Crown size={16} /> SOVEREIGN VIP CLAIM KARO (+100,000 POPS)
          </Button>
        </div>
      </ParallaxHero>

      {/* PERKS GRID */}
      <div className="mb-8">
        <div className="text-xs font-black uppercase tracking-widest text-[#8a7076] font-mono mb-4 px-1">
          SOVEREIGN VIP MEMBER PERKS
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {VIP_PERKS_GRID.map((perk, i) => {
            const Icon = perk.icon;
            return (
              <div
                key={i}
                className="bg-[#0d0b0e]/95 border border-[#FFB6CC]/25 p-4.5 rounded-2xl flex flex-col justify-between shadow-xl hover:border-[#FFB6CC]/60 transition-all"
              >
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#1a1214] border border-[#FFB6CC]/30 flex items-center justify-center text-[#FFB6CC] shrink-0">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-sm font-black uppercase tracking-wide text-white font-orbitron">
                    {perk.title}
                  </h3>
                </div>
                <p className="text-xs text-[#8a7076] font-mono leading-relaxed">
                  {perk.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* VIP TIERS LADDER */}
      <div>
        <div className="text-xs font-black uppercase tracking-widest text-[#8a7076] font-mono mb-4 px-1">
          VIP TIER PROGRESSION LADDER
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {VIP_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="bg-[#0d0b0e]/95 border border-[#FFB6CC]/25 p-4.5 rounded-2xl flex flex-col justify-between shadow-xl"
            >
              <div>
                <div className="flex justify-between items-center mb-3">
                  <Badge variant="outline" className={cn("text-[9px] font-mono uppercase tracking-widest rounded-lg", tier.badgeColor)}>
                    {tier.levelReq}
                  </Badge>
                  <Crown size={14} className="text-[#FFB6CC]" />
                </div>
                <h3 className="text-sm font-black uppercase tracking-wide text-white font-orbitron mb-3">
                  {tier.name}
                </h3>
                <ul className="space-y-2 mb-5">
                  {tier.perks.map((p, idx) => (
                    <li key={idx} className="text-xs font-mono text-[#8a7076] flex items-center gap-2">
                      <Check size={12} className="text-[#FFB6CC] shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant="outline"
                className="w-full border-[#FFB6CC]/30 text-[#FFB6CC] hover:bg-[#FFB6CC]/10 text-xs font-black uppercase tracking-wider rounded-xl font-orbitron cursor-pointer"
              >
                TIER DETAILS
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* SPONSORED AD BANNER */}
      <AdSenseBanner adSlot="vip_club_slot" className="mt-6" />

    </div>
  );
}
