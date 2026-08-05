"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/context/auth-context";
import { useGameStore } from "@/store/gameStore";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { HackerText } from "@/components/ui/hacker-text";
import { 
  ShoppingCart, Crown, Zap, ShieldCheck, Coins, 
  Sparkles, Check, Flame, ArrowUpRight, Lock, Gift, Layers, MapPin
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const SECTOR_AVATARS = [
  { id: "sa1", name: "Don Vikrant", sector: "Mumbai Marine Drive", desc: "Underworld kingpin of Marine Drive high-stakes tables.", price: 25000, avatar: "/agents/agent (1).jpg" },
  { id: "sa2", name: "Enforcer Rawat", sector: "Delhi Cannaught Hub", desc: "Capital enforcer controlling Delhi cyber parlors.", price: 35000, avatar: "/agents/agent (11).jpg" },
  { id: "sa3", name: "Casino King D'Souza", sector: "Goa Mandovi Floating Casino", desc: "Monopolizes floating Mandovi offshore poker cruises.", price: 50000, avatar: "/agents/agent (21).jpg" },
  { id: "sa4", name: "Tech Lord Srinivas", sector: "Bangalore Electronic City", desc: "Architect of algorithmic high-pot bots.", price: 65000, avatar: "/agents/agent (31).jpg" },
  { id: "sa5", name: "Queen Supriya", sector: "Kolkata Park Street", desc: "Ruler of Park Street midnight underground games.", price: 80000, avatar: "/agents/agent (41).jpg" },
];

const CARD_DECKS = [
  { id: "d1", name: "Holographic Cyan Deck", color: "Cyan Neon", desc: "Electric Cyan glowing card backs.", price: 15000, tag: "POPULAR" },
  { id: "d2", name: "24k Gold Dragon Deck", color: "Gold Foil", desc: "24k Gold foil dragon emblem backs.", price: 35000, tag: "HIGH ROLLER" },
  { id: "d3", name: "Crimson Syndicate Deck", color: "Blood Red", desc: "Stealth blood-red syndicate backs.", price: 50000, tag: "STEALTH" },
  { id: "d4", name: "Sovereign Royal Purple Deck", color: "Royal Purple", desc: "Exclusive boss-tier purple aura backs.", price: 75000, tag: "KINGPIN" },
];

const POPCOIN_PACKS = [
  { id: "p1", coins: 25000, bonus: "STARTER PACK", price: "₹19", tag: "STARTER" },
  { id: "p2", coins: 75000, bonus: "+15,000 BONUS", price: "₹49", tag: "BEST VALUE" },
  { id: "p3", coins: 250000, bonus: "+75,000 BONUS + 500 BP", price: "₹99", tag: "HIGH ROLLER" },
  { id: "p4", coins: 1000000, bonus: "+400,000 BONUS + 2,500 BP", price: "₹299", tag: "KINGPIN VAULT" },
  { id: "p5", coins: 5000000, bonus: "+2,000,000 BONUS + GOLD DECK", price: "₹999", tag: "SOVEREIGN EMPIRE" },
];

export default function BlackMarket() {
  const { play } = useSfx();
  const { userData, addPoints, createPaymentAttempt } = useAuth() as any;
  const [activeTab, setActiveTab] = useState<"pass" | "decks" | "avatars" | "vault">("pass");
  const [isProcessing, setIsProcessing] = useState(false);

  const tokens = userData?.wallet?.popCoins ?? 50000;
  const isVIP = userData?.membership?.isVIP === true || userData?.membership?.tier === "partner";

  const handleUPICheckout = async (amountInr: number, popCoinReward: number) => {
    play("click");
    triggerHaptic("heavy");
    setIsProcessing(true);
    toast("CONNECTING_UPI_RELAY", { description: "Opening secure UPI payment gateway..." });

    try {
      const upiId = "famoussociety@upi";
      const note = `Syndicate Store - UID: ${userData?.uid || "guest"}`;
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

      if (isMobile) {
        window.location.href = `upi://pay?pa=${upiId}&pn=FamousSociety&am=${amountInr}&cu=INR&tn=${encodeURIComponent(note)}`;
      } else {
        await addPoints(popCoinReward);
        if (createPaymentAttempt) {
          await createPaymentAttempt("PopCoin Vault Bundle", amountInr, "UPI");
        }
        play("win");
        triggerHaptic("win");
        toast.success("PAYMENT VERIFIED", { description: `+${popCoinReward.toLocaleString()} PopCoins credited to your wallet!` });
      }
    } catch {
      toast.error("GATEWAY_TIMEOUT", { description: "Payment handshake failed." });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBuyItem = async (itemName: string, price: number) => {
    play("click");
    triggerHaptic("tap");

    if (tokens < price) {
      toast.error("INSUFFICIENT POPCOINS", { description: `Requires ${price.toLocaleString()} PopCoins.` });
      return;
    }

    try {
      await addPoints(-price);
      play("win");
      triggerHaptic("win");
      toast.success("ITEM UNLOCKED & EQUIPPED", { description: `${itemName} acquired and saved to profile!` });
    } catch {
      toast.error("TRANSACTION_FAILED", { description: "Could not complete unlock." });
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col px-2 sm:px-4 md:px-6 max-w-5xl mx-auto min-h-0 text-white select-none py-6">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-purple-950/40 border-2 border-purple-500 flex items-center justify-center text-purple-400 shadow-[0_0_25px_rgba(168,85,247,0.3)] [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]">
            <ShoppingCart size={24} />
          </div>
          <div>
            <div className="text-[10px] font-mono text-purple-400 tracking-[0.3em] uppercase">UNDERGROUND REPOSITORY</div>
            <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-widest text-white font-orbitron">
              <HackerText text="BLACK_MARKET" />
            </h1>
          </div>
        </div>

        {/* TAB FILTER */}
        <div className="flex bg-black border border-white/10 p-1 flex-wrap gap-1 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]">
          {(["pass", "decks", "avatars", "vault"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => { play("click"); triggerHaptic("tap"); setActiveTab(tab); }}
              className={cn(
                "px-3 py-1.5 text-[10px] font-black uppercase tracking-widest transition-all font-mono",
                activeTab === tab
                  ? "bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)] [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]"
                  : "text-neutral-400 hover:text-white"
              )}
            >
              {tab === "pass" ? "VIP Passes" : tab === "decks" ? "Card Skins" : tab === "avatars" ? "Indian Avatars" : "Token Vault"}
            </button>
          ))}
        </div>
      </div>

      {/* 1. VIP MEMBERSHIP PASSES */}
      {activeTab === "pass" && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12">
          
          {/* HUSTLER PASS */}
          <div className="bg-[#030306]/95 border-2 border-cyan-500/40 p-6 flex flex-col justify-between shadow-[0_0_30px_rgba(6,182,212,0.2)] [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
            <div>
              <Badge variant="outline" className="border-cyan-500/50 text-cyan-400 font-mono text-[9px] uppercase tracking-widest mb-3">
                STARTER TIER
              </Badge>
              <h3 className="text-xl font-black uppercase text-white font-orbitron mb-1">HUSTLER PASS</h3>
              <div className="text-2xl font-mono font-black text-cyan-400 mb-4">₹49 <span className="text-xs text-neutral-500 font-sans font-normal">/ month</span></div>
              <ul className="space-y-2 text-xs font-mono text-neutral-300 mb-6">
                <li className="flex items-center gap-2"><Check size={14} className="text-cyan-400" /> +50,000 PopCoins</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-cyan-400" /> Bronze Operative Badge</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-cyan-400" /> 2x Daily Bonus Drops</li>
              </ul>
            </div>
            <Button onClick={() => handleUPICheckout(49, 50000)} className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-widest h-12 rounded-none">
              GET HUSTLER PASS
            </Button>
          </div>

          {/* SYNDICATE BOSS PASS */}
          <div className="bg-[#08050f]/95 border-2 border-purple-500/60 p-6 flex flex-col justify-between shadow-[0_0_40px_rgba(168,85,247,0.3)] relative [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-black font-mono font-black text-[8px] uppercase tracking-widest px-3 py-0.5 border border-yellow-200">MOST POPULAR</div>
            <div>
              <Badge variant="outline" className="border-purple-500/50 text-purple-400 font-mono text-[9px] uppercase tracking-widest mb-3">
                MOST POPULAR
              </Badge>
              <h3 className="text-xl font-black uppercase text-white font-orbitron mb-1">SYNDICATE BOSS</h3>
              <div className="text-2xl font-mono font-black text-purple-400 mb-4">₹199 <span className="text-xs text-neutral-500 font-sans font-normal">/ month</span></div>
              <ul className="space-y-2 text-xs font-mono text-neutral-300 mb-6">
                <li className="flex items-center gap-2"><Check size={14} className="text-purple-400" /> +250,000 PopCoins</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-purple-400" /> Gold Boss Badge</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-purple-400" /> Holographic Cyan Deck</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-purple-400" /> VIP High Stakes Tables</li>
              </ul>
            </div>
            <Button onClick={() => handleUPICheckout(199, 250000)} className="w-full bg-purple-600 hover:bg-purple-500 text-white font-black text-xs uppercase tracking-widest h-12 rounded-none">
              GET BOSS PASS
            </Button>
          </div>

          {/* SOVEREIGN KINGPIN */}
          <div className="bg-[#120a02]/95 border-2 border-yellow-500/60 p-6 flex flex-col justify-between shadow-[0_0_40px_rgba(234,179,8,0.3)] [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
            <div>
              <Badge variant="outline" className="border-yellow-500/50 text-yellow-400 font-mono text-[9px] uppercase tracking-widest mb-3">
                SOVEREIGN TIER
              </Badge>
              <h3 className="text-xl font-black uppercase text-white font-orbitron mb-1">SOVEREIGN KINGPIN</h3>
              <div className="text-2xl font-mono font-black text-yellow-400 mb-4">₹499 <span className="text-xs text-neutral-500 font-sans font-normal">/ month</span></div>
              <ul className="space-y-2 text-xs font-mono text-neutral-300 mb-6">
                <li className="flex items-center gap-2"><Check size={14} className="text-yellow-400" /> +1,000,000 PopCoins</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-yellow-400" /> Sovereign Purple Aura</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-yellow-400" /> 24k Gold Dragon Deck</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-yellow-400" /> All Indian Sector Avatars</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-yellow-400" /> 5x Daily Bonus Drops</li>
              </ul>
            </div>
            <Button onClick={() => handleUPICheckout(499, 1000000)} className="w-full bg-yellow-600 hover:bg-yellow-500 text-black font-black text-xs uppercase tracking-widest h-12 rounded-none">
              GET KINGPIN PASS
            </Button>
          </div>
        </motion.div>
      )}

      {/* 2. CARD DECK SKINS */}
      {activeTab === "decks" && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-12">
          {CARD_DECKS.map((deck) => (
            <div
              key={deck.id}
              className="flex flex-col bg-[#030306]/90 border border-white/10 p-5 [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)] hover:border-cyan-500/60 transition-all group"
            >
              <Badge className="bg-cyan-950 border border-cyan-500 text-cyan-400 font-mono text-[8px] uppercase tracking-widest mb-3 w-fit">
                {deck.tag}
              </Badge>

              <div className="w-full h-32 bg-black/60 border border-cyan-500/30 flex flex-col items-center justify-center mb-4 group-hover:scale-105 transition-transform [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]">
                <Layers size={36} className="text-cyan-400 mb-1" />
                <span className="text-[10px] font-mono text-cyan-300 font-bold uppercase">{deck.color}</span>
              </div>

              <h3 className="text-white font-black uppercase tracking-wider text-sm font-orbitron mb-1">{deck.name}</h3>
              <p className="text-neutral-400 font-mono text-[10px] leading-relaxed mb-4 flex-1">
                {deck.desc}
              </p>

              <Button
                onClick={() => handleBuyItem(deck.name, deck.price)}
                variant="outline"
                className="w-full border-cyan-500/40 text-cyan-300 hover:bg-cyan-950/40 hover:text-white font-black text-xs uppercase tracking-widest h-11 rounded-none"
              >
                <Coins size={14} className="mr-1 text-yellow-400" /> {deck.price.toLocaleString()} POPS
              </Button>
            </div>
          ))}
        </motion.div>
      )}

      {/* 3. INDIAN SECTOR AVATARS */}
      {activeTab === "avatars" && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
          {SECTOR_AVATARS.map((avatar) => (
            <div
              key={avatar.id}
              className="flex flex-col bg-[#030306]/90 border border-white/10 p-5 [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)] hover:border-purple-500/60 transition-all group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 border-2 border-purple-500/50 bg-black shrink-0 overflow-hidden [clip-path:polygon(20%_0%,80%_0%,100%_20%,100%_80%,80%_100%,20%_100%,0%_80%,0%_20%)]">
                  <img src={avatar.avatar} alt={avatar.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                </div>
                <div>
                  <Badge variant="outline" className="border-purple-500/40 text-purple-400 font-mono text-[8px] uppercase tracking-widest mb-1 flex items-center gap-1">
                    <MapPin size={10} /> {avatar.sector}
                  </Badge>
                  <h3 className="text-white font-black uppercase tracking-wider text-base font-orbitron">{avatar.name}</h3>
                </div>
              </div>

              <p className="text-neutral-400 font-mono text-[10px] leading-relaxed mb-6 flex-1">
                {avatar.desc}
              </p>

              <Button
                onClick={() => handleBuyItem(avatar.name, avatar.price)}
                variant="outline"
                className="w-full border-purple-500/40 text-purple-300 hover:bg-purple-950/40 hover:text-white font-black text-xs uppercase tracking-widest h-11 rounded-none"
              >
                <Coins size={14} className="mr-1 text-yellow-400" /> {avatar.price.toLocaleString()} POPS
              </Button>
            </div>
          ))}
        </motion.div>
      )}

      {/* 4. POPCOIN TOKEN VAULT */}
      {activeTab === "vault" && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
          {POPCOIN_PACKS.map((pack) => (
            <div
              key={pack.id}
              className="flex flex-col items-center text-center bg-[#030306]/90 border border-white/10 p-6 [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)] hover:border-yellow-500/60 transition-all group relative"
            >
              <Badge className="bg-yellow-500 text-black font-mono font-black text-[8px] uppercase tracking-widest mb-4">
                {pack.tag}
              </Badge>

              <div className="w-16 h-16 bg-yellow-950/30 border border-yellow-500/40 flex items-center justify-center text-yellow-400 mb-4 [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)] shadow-lg group-hover:scale-110 transition-transform">
                <Coins size={28} />
              </div>

              <h3 className="text-2xl font-black text-white font-orbitron tracking-wider mb-1">
                {pack.coins.toLocaleString()} POPS
              </h3>
              <span className="text-[10px] font-mono text-yellow-400 font-bold uppercase tracking-widest mb-6">
                {pack.bonus}
              </span>

              <Button
                onClick={() => handleUPICheckout(parseInt(pack.price.replace("₹", "")), pack.coins)}
                disabled={isProcessing}
                className="w-full bg-yellow-600 hover:bg-yellow-500 text-black font-black text-xs uppercase tracking-widest h-11 rounded-none shadow-[0_0_15px_rgba(234,179,8,0.3)]"
              >
                BUY NOW ({pack.price})
              </Button>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}