"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/context/auth-context";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { HackerText } from "@/components/ui/hacker-text";
import {
  ShoppingCart, Coins, Check, Layers, MapPin, Zap, PackageCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { UPIPaymentModal } from "@/components/game/UPIPaymentModal";
import { ParallaxHero } from "@/components/ui/parallax-hero";
import { AdSenseBanner } from "@/components/ui/adsense-banner";


// ─── INVENTORY CATALOG ──────────────────────────────────────────────────────

const SECTOR_AVATARS = [
  { id: "avatar_don_vikrant", name: "Don Vikrant", sector: "Mumbai Marine Drive", desc: "Marine Drive high-stakes tables ka underworld kingpin.", price: 25000, avatar: "/agents/agent (1).jpg" },
  { id: "avatar_enforcer_rawat", name: "Enforcer Rawat", sector: "Delhi Cannaught Hub", desc: "Delhi cyber parlors ko control karne wala enforcer.", price: 35000, avatar: "/agents/agent (11).jpg" },
  { id: "avatar_casino_king", name: "Casino King D'Souza", sector: "Goa Mandovi Floating Casino", desc: "Mandovi offshore poker cruises ka monopolizer.", price: 50000, avatar: "/agents/agent (21).jpg" },
  { id: "avatar_tech_lord", name: "Tech Lord Srinivas", sector: "Bangalore Electronic City", desc: "High-pot algorithmic bots ka architect.", price: 65000, avatar: "/agents/agent (31).jpg" },
  { id: "avatar_queen_supriya", name: "Queen Supriya", sector: "Kolkata Park Street", desc: "Park Street midnight underground games ki queen.", price: 80000, avatar: "/agents/agent (41).jpg" },
  { id: "avatar_naina_singh", name: "Naina Singh (@nonaberrry)", sector: "Goa Casino Queen", desc: "Brand Ambassador aur Goa ki Casino Queen.", price: 120000, avatar: "/avatars/assassin_1.jpg" },
];

const CARD_DECKS = [
  { id: "deck_holographic_pink", name: "Holographic Baby Pink", color: "Pink Neon", desc: "Electric baby pink glowing card backs.", price: 15000, tag: "POPULAR", img: "/images/casino (14).jpg" },
  { id: "deck_gold_dragon", name: "24k Gold Dragon", color: "Gold Foil", desc: "24k Gold foil dragon emblem backs.", price: 35000, tag: "HIGH ROLLER", img: "/images/casino (15).jpg" },
  { id: "deck_crimson_syndicate", name: "Crimson Syndicate", color: "Blood Red", desc: "Stealth blood-red syndicate backs.", price: 50000, tag: "STEALTH", img: "/images/casino (16).jpg" },
  { id: "deck_sovereign_pink", name: "Sovereign Mono Pink", color: "Mono Pink", desc: "Exclusive boss-tier mono pink aura backs.", price: 75000, tag: "KINGPIN", img: "/images/casino (17).jpg" },
];

const POPCOIN_PACKS = [
  { id: "p1", coins: 25000, bonus: "STARTER PACK", price: "₹19", tag: "STARTER", amountInr: 19 },
  { id: "p2", coins: 75000, bonus: "+15,000 BONUS", price: "₹49", tag: "BEST VALUE", amountInr: 49 },
  { id: "p3", coins: 250000, bonus: "+75,000 BONUS + 500 BP", price: "₹99", tag: "HIGH ROLLER", amountInr: 99 },
  { id: "p4", coins: 1000000, bonus: "+400,000 BONUS + 2,500 BP", price: "₹299", tag: "KINGPIN VAULT", amountInr: 299 },
  { id: "p5", coins: 5000000, bonus: "+2,000,000 BONUS + GOLD DECK", price: "₹999", tag: "SOVEREIGN EMPIRE", amountInr: 999 },
];

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function BlackMarket() {
  const { play } = useSfx();
  const { userData, purchaseItem, createPaymentAttempt } = useAuth() as any;
  const [activeTab, setActiveTab] = useState<"pass" | "decks" | "avatars" | "vault">("decks");
  const [selectedPack, setSelectedPack] = useState<any>(null);
  const [showUPIModal, setShowUPIModal] = useState(false);
  const [loadingItem, setLoadingItem] = useState<string | null>(null);

  const tokens: number = userData?.wallet?.popCoins ?? 50000;
  const inventory: string[] = userData?.inventory ?? [];
  const equippedDeck: string = userData?.equippedDeck ?? "";
  const equippedAvatar: string = userData?.equippedAvatar ?? (userData?.avatar ?? "");

  const handleUPICheckout = (pack: any) => {
    play("click");
    triggerHaptic("heavy");
    setSelectedPack(pack);
    setShowUPIModal(true);
  };

  const handleBuyDeck = async (deck: typeof CARD_DECKS[0]) => {
    if (inventory.includes(deck.id)) {
      // Already owned – equip it
      play("click");
      triggerHaptic("tap");
      const ok = await purchaseItem(deck.id, deck.name, 0, "equippedDeck");
      if (ok !== false) toast.success("DECK EQUIPPED", { description: `${deck.name} equipped as your active card skin!` });
      return;
    }
    if (tokens < deck.price) {
      toast.error("INSUFFICIENT POPCOINS", { description: `Need ${deck.price.toLocaleString()} PopCoins.` });
      return;
    }
    play("click"); triggerHaptic("tap");
    setLoadingItem(deck.id);
    const ok = await purchaseItem(deck.id, deck.name, deck.price, "equippedDeck");
    setLoadingItem(null);
    if (ok) {
      play("win"); triggerHaptic("win");
      toast.success("DECK UNLOCKED & EQUIPPED 🃏", { description: `${deck.name} acquire ho gaya aur equipped kar diya!` });
    } else {
      toast.error("TRANSACTION FAILED");
    }
  };

  const handleBuyAvatar = async (avatar: typeof SECTOR_AVATARS[0]) => {
    if (inventory.includes(avatar.id)) {
      // Already owned – equip it
      play("click"); triggerHaptic("tap");
      await purchaseItem(avatar.id, avatar.name, 0, "equippedAvatar");
      toast.success("AVATAR EQUIPPED", { description: `${avatar.name} your active operative identity ban gaya!` });
      return;
    }
    if (tokens < avatar.price) {
      toast.error("INSUFFICIENT POPCOINS", { description: `Need ${avatar.price.toLocaleString()} PopCoins.` });
      return;
    }
    play("click"); triggerHaptic("tap");
    setLoadingItem(avatar.id);
    const ok = await purchaseItem(avatar.id, avatar.name, avatar.price, "equippedAvatar");
    setLoadingItem(null);
    if (ok) {
      play("win"); triggerHaptic("win");
      toast.success("AVATAR UNLOCKED & EQUIPPED 🎭", { description: `${avatar.name} acquire ho gaya! Ab ye aapka operative identity hai.` });
    } else {
      toast.error("TRANSACTION FAILED");
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col px-2 sm:px-4 md:px-6 max-w-5xl mx-auto min-h-0 text-white select-none py-6">

      {/* HEADER */}
      <ParallaxHero imageSrc="/images/casino (22).jpg" height="h-auto" className="mb-8 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-20 w-full">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#1a1214]/90 border border-[#FFB6CC]/40 flex items-center justify-center text-[#FFB6CC] shadow-[0_0_25px_rgba(255,182,204,0.15)] backdrop-blur-md [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]">
              <ShoppingCart size={24} />
            </div>
            <div>
              <div className="text-[10px] font-mono text-[#FFB6CC] tracking-[0.3em] uppercase drop-shadow-sm">UNDERGROUND REPOSITORY</div>
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-widest text-white font-orbitron drop-shadow-md">
                <HackerText text="BLACK_MARKET" />
              </h1>
            </div>
          </div>

          {/* PopCoins Balance */}
          <div className="flex items-center gap-2 bg-[#0d0b0e]/90 border border-[#FFB6CC]/30 px-4 py-2 backdrop-blur-md [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]">
            <Coins size={14} className="text-[#FFB6CC]" />
            <span className="text-[#FFB6CC] font-mono font-black text-sm">{tokens.toLocaleString()} POPS</span>
          </div>
        </div>

        {/* TAB FILTER */}
        <div className="flex bg-[#0d0b0e]/90 border border-[#FFB6CC]/30 p-1 flex-wrap gap-1 backdrop-blur-md [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)] mt-4 relative z-20">
          {(["decks", "avatars", "vault", "pass"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => { play("click"); triggerHaptic("tap"); setActiveTab(tab); }}
              className={cn(
                "px-3 py-1.5 text-[10px] font-black uppercase tracking-widest transition-all font-mono cursor-pointer font-orbitron",
                activeTab === tab
                  ? "bg-[#FFB6CC] text-[#080508] shadow-[0_0_15px_rgba(255,182,204,0.3)] [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]"
                  : "text-[#8a7076] hover:text-white"
              )}
            >
              {tab === "pass" ? "VIP Passes" : tab === "decks" ? "🃏 Card Skins" : tab === "avatars" ? "🎭 Agent Avatars" : "💰 Token Vault"}
            </button>
          ))}
        </div>
      </ParallaxHero>

      {/* SPONSORED STORE BANNER (HIDDEN FOR VIPs) */}
      <AdSenseBanner adSlot="store_blackmarket_banner" />

      {/* CATALOG GRID */}
      {/* ── 1. CARD DECK SKINS ─────────────────────────────────────────── */}
      {activeTab === "decks" && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-12">
          {CARD_DECKS.map((deck) => {
            const owned = inventory.includes(deck.id);
            const isEquipped = equippedDeck === deck.id;
            return (
              <div
                key={deck.id}
                className={cn(
                  "flex flex-col bg-[#0d0b0e]/90 border p-5 [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)] hover:border-[#FFB6CC]/50 transition-all group",
                  isEquipped ? "border-[#FFB6CC]/60 shadow-[0_0_25px_rgba(255,182,204,0.25)]" : "border-[#FFB6CC]/15"
                )}
              >
                {isEquipped && (
                  <div className="absolute -top-0 right-3 bg-[#FFB6CC] text-[#080508] font-mono font-black text-[7px] uppercase px-2 py-0.5 tracking-widest flex items-center gap-1">
                    <Zap size={8} /> EQUIPPED
                  </div>
                )}
                <div className="relative">
                  <Badge className={cn("font-mono text-[8px] uppercase tracking-widest mb-3 w-fit", owned ? "bg-[#FFB6CC]/20 border border-[#FFB6CC]/40 text-[#FFB6CC]" : "bg-[#1a1214] border border-[#FFB6CC]/30 text-[#FFB6CC]")}>
                    {owned ? "✓ OWNED" : deck.tag}
                  </Badge>
                </div>

                <div className="w-full h-32 overflow-hidden border border-[#FFB6CC]/20 flex flex-col items-center justify-center mb-4 group-hover:scale-105 transition-transform [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]">
                  <img src={deck.img} alt={deck.name} className="w-full h-full object-cover contrast-125 saturate-125" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#080508]/80" />
                  <div className="relative z-10">
                    <Layers size={24} className="text-[#FFB6CC]" />
                  </div>
                </div>

                <h3 className="text-white font-black uppercase tracking-wider text-sm mb-1">{deck.name}</h3>
                <p className="text-[#8a7076] font-mono text-[10px] leading-relaxed mb-4 flex-1">{deck.desc}</p>

                <Button
                  onClick={() => handleBuyDeck(deck)}
                  disabled={loadingItem === deck.id}
                  className={cn(
                    "w-full font-black text-xs uppercase tracking-widest h-11 rounded-none cursor-pointer border flex items-center justify-center gap-1",
                    owned
                      ? isEquipped
                        ? "bg-[#FFB6CC]/20 border-[#FFB6CC]/50 text-[#FFB6CC] hover:bg-[#FFB6CC]/30"
                        : "bg-[#FFB6CC] border-[#FFB6CC] text-[#080508] hover:bg-[#ffc5d6]"
                      : "bg-transparent border-[#FFB6CC]/30 text-[#FFB6CC] hover:bg-[#FFB6CC]/10"
                  )}
                >
                  {owned ? (isEquipped ? <><PackageCheck size={14} /> EQUIPPED</> : <><Zap size={14} /> EQUIP NOW</>) : <><Coins size={14} /> {deck.price.toLocaleString()} POPS</>}
                </Button>
              </div>
            );
          })}
        </motion.div>
      )}

      {/* ── 2. AGENT AVATARS ───────────────────────────────────────────── */}
      {activeTab === "avatars" && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
          {SECTOR_AVATARS.map((avatar) => {
            const owned = inventory.includes(avatar.id) || equippedAvatar === avatar.avatar;
            const isEquipped = equippedAvatar === avatar.id;
            return (
              <div
                key={avatar.id}
                className={cn(
                  "flex flex-col bg-[#0d0b0e]/90 border p-5 [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)] hover:border-[#FFB6CC]/50 transition-all group relative",
                  isEquipped ? "border-[#FFB6CC]/60 shadow-[0_0_25px_rgba(255,182,204,0.25)]" : "border-[#FFB6CC]/15"
                )}
              >
                {isEquipped && (
                  <div className="absolute top-3 right-3 bg-[#FFB6CC] text-[#080508] font-mono font-black text-[7px] uppercase px-2 py-0.5 tracking-widest flex items-center gap-1">
                    <Zap size={8} /> ACTIVE
                  </div>
                )}
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-20 h-20 border-2 border-[#FFB6CC]/35 bg-[#1a1214] shrink-0 overflow-hidden [clip-path:polygon(20%_0%,80%_0%,100%_20%,100%_80%,80%_100%,20%_100%,0%_80%,0%_20%)]">
                    <img src={avatar.avatar} alt={avatar.name} className={cn("w-full h-full object-cover transition-all", owned ? "" : "grayscale group-hover:grayscale-0")} />
                  </div>
                  <div>
                    <Badge variant="outline" className="border-[#FFB6CC]/30 text-[#FFB6CC] font-mono text-[8px] uppercase tracking-widest mb-1 flex items-center gap-1">
                      <MapPin size={10} /> {avatar.sector}
                    </Badge>
                    <h3 className="text-white font-black uppercase tracking-wider text-sm">{avatar.name}</h3>
                    {owned && <span className="text-[10px] font-mono text-[#FFB6CC] font-bold">✓ UNLOCKED</span>}
                  </div>
                </div>

                <p className="text-[#8a7076] font-mono text-[10px] leading-relaxed mb-6 flex-1">{avatar.desc}</p>

                <Button
                  onClick={() => handleBuyAvatar(avatar)}
                  disabled={loadingItem === avatar.id}
                  className={cn(
                    "w-full font-black text-xs uppercase tracking-widest h-11 rounded-none cursor-pointer border flex items-center justify-center gap-1",
                    owned
                      ? isEquipped
                        ? "bg-[#FFB6CC]/20 border-[#FFB6CC]/50 text-[#FFB6CC] hover:bg-[#FFB6CC]/30"
                        : "bg-[#FFB6CC] border-[#FFB6CC] text-[#080508] hover:bg-[#ffc5d6]"
                      : "bg-transparent border-[#FFB6CC]/30 text-[#FFB6CC] hover:bg-[#FFB6CC]/10"
                  )}
                >
                  {owned ? (isEquipped ? <><PackageCheck size={14} /> ACTIVE IDENTITY</> : <><Zap size={14} /> SET AS ACTIVE</>) : <><Coins size={14} /> {avatar.price.toLocaleString()} POPS – UNLOCK</>}
                </Button>
              </div>
            );
          })}
        </motion.div>
      )}

      {/* ── 3. TOKEN VAULT ─────────────────────────────────────────────── */}
      {activeTab === "vault" && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
          {POPCOIN_PACKS.map((pack) => (
            <div
              key={pack.id}
              className="flex flex-col items-center text-center bg-[#0d0b0e]/90 border border-[#FFB6CC]/15 p-6 [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)] hover:border-[#FFB6CC]/50 transition-all group relative"
            >
              <Badge className="bg-[#FFB6CC] text-[#080508] font-mono font-black text-[8px] uppercase tracking-widest mb-4">
                {pack.tag}
              </Badge>

              <div className="w-16 h-16 bg-[#1a1214] border border-[#FFB6CC]/30 flex items-center justify-center text-[#FFB6CC] mb-4 [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)] shadow-lg group-hover:scale-110 transition-transform">
                <Coins size={28} />
              </div>

              <h3 className="text-2xl font-black text-white tracking-wider mb-1">
                {pack.coins.toLocaleString()} POPS
              </h3>
              <span className="text-[10px] font-mono text-[#FFB6CC] font-bold uppercase tracking-widest mb-6">
                {pack.bonus}
              </span>

              <Button
                onClick={() => handleUPICheckout(pack)}
                className="w-full bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest h-11 rounded-none shadow-[0_0_15px_rgba(255,182,204,0.3)] cursor-pointer font-orbitron"
              >
                BUY KARO ({pack.price})
              </Button>
            </div>
          ))}
        </motion.div>
      )}

      {/* ── 4. VIP PASSES ──────────────────────────────────────────────── */}
      {activeTab === "pass" && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12">

          <div className="bg-[#0d0b0e]/95 border border-[#FFB6CC]/20 p-6 flex flex-col justify-between shadow-[0_0_30px_rgba(255,182,204,0.06)] [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
            <div>
              <Badge variant="outline" className="border-[#FFB6CC]/30 text-[#FFB6CC] font-mono text-[9px] uppercase tracking-widest mb-3">STARTER TIER</Badge>
              <h3 className="text-xl font-black uppercase text-white mb-1">HUSTLER PASS</h3>
              <div className="text-2xl font-mono font-black text-[#FFB6CC] mb-4">₹49 <span className="text-xs text-[#8a7076] font-sans font-normal">/ mahina</span></div>
              <ul className="space-y-2 text-xs font-mono text-[#8a7076] mb-6">
                <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> +50,000 PopCoins Free</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> Bronze Operative Badge</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> 2x Daily Bonus Drops</li>
              </ul>
            </div>
            <Button onClick={() => handleUPICheckout({ coins: 50000, price: "₹49", amountInr: 49, tag: "HUSTLER PASS" })} className="w-full bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest h-12 rounded-none cursor-pointer font-orbitron">
              HUSTLER PASS BUY KARO
            </Button>
          </div>

          <div className="bg-[#0d0b0e]/95 border-2 border-[#FFB6CC]/40 p-6 flex flex-col justify-between shadow-[0_0_40px_rgba(255,182,204,0.12)] relative [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FFB6CC] text-[#080508] font-mono font-black text-[8px] uppercase tracking-widest px-3 py-0.5 border border-[#FFB6CC]/40">SABSE BEST VALUE</div>
            <div>
              <Badge variant="outline" className="border-[#FFB6CC]/40 text-[#FFB6CC] font-mono text-[9px] uppercase tracking-widest mb-3">SABSE BEST VALUE</Badge>
              <h3 className="text-xl font-black uppercase text-white mb-1">SYNDICATE BOSS</h3>
              <div className="text-2xl font-mono font-black text-[#FFB6CC] mb-4">₹199 <span className="text-xs text-[#8a7076] font-sans font-normal">/ mahina</span></div>
              <ul className="space-y-2 text-xs font-mono text-[#8a7076] mb-6">
                <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> +250,000 PopCoins Free</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> Gold Boss Badge</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> Holographic Pink Deck</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> VIP High Stakes Tables</li>
              </ul>
            </div>
            <Button onClick={() => handleUPICheckout({ coins: 250000, price: "₹199", amountInr: 199, tag: "SYNDICATE BOSS PASS" })} className="w-full bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest h-12 rounded-none cursor-pointer font-orbitron">
              BOSS PASS UNLOCK KARO
            </Button>
          </div>

          <div className="bg-[#0d0b0e]/95 border border-[#FFB6CC]/20 p-6 flex flex-col justify-between shadow-[0_0_30px_rgba(255,182,204,0.06)] [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
            <div>
              <Badge variant="outline" className="border-[#FFB6CC]/30 text-[#FFB6CC] font-mono text-[9px] uppercase tracking-widest mb-3">SOVEREIGN TIER</Badge>
              <h3 className="text-xl font-black uppercase text-white mb-1">SOVEREIGN KINGPIN</h3>
              <div className="text-2xl font-mono font-black text-[#FFB6CC] mb-4">₹499 <span className="text-xs text-[#8a7076] font-sans font-normal">/ mahina</span></div>
              <ul className="space-y-2 text-xs font-mono text-[#8a7076] mb-6">
                <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> +1,000,000 PopCoins Free</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> Sovereign Pink Aura</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> 24k Gold Dragon Deck</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> All Indian Sector Avatars</li>
                <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> 5x Daily Bonus Drops</li>
              </ul>
            </div>
            <Button onClick={() => handleUPICheckout({ coins: 1000000, price: "₹499", amountInr: 499, tag: "SOVEREIGN KINGPIN PASS" })} className="w-full bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest h-12 rounded-none cursor-pointer font-orbitron">
              KINGPIN PASS BUY KARO
            </Button>
          </div>
        </motion.div>
      )}

      <UPIPaymentModal
        isOpen={showUPIModal}
        onClose={() => setShowUPIModal(false)}
        pack={selectedPack}
      />
    </div>
  );
}