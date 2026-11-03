"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/context/auth-context";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { HackerText } from "@/components/ui/hacker-text";
import {
  ShoppingCart, Coins, Check, Layers, MapPin, Zap, PackageCheck, Crown, Shield, Clock, Sparkles, Award, Palette, Flame
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { UPIPaymentModal, PaymentPack } from "@/components/game/UPIPaymentModal";
import { ParallaxHero } from "@/components/ui/parallax-hero";
import { AdSenseBanner } from "@/components/ui/adsense-banner";
import { logAnalyticsEvent } from "@/lib/analytics";

// ─── 1. 30 AUTHENTIC INDIAN AGENT AVATARS (5X EXPANDED) ─────────────────────

const SECTOR_AVATARS = [
  // Major Arcana Shikigami Operative (Demon Idol Spec v5.0)
  { 
    id: "avatar_kai_the_fool", 
    name: "Kai (The Fool – Arcana 0)", 
    sector: "Underworld Vanguard", 
    desc: "11 kinetic emotion rigs, card throwing strikes, tactical dodge sidesteps, and victory swagger. Major Arcana 0 Wildcard.", 
    price: 0, 
    avatar: "/kaigif/kai_idle.gif" 
  },

  // Mumbai Sector
  { id: "avatar_don_vikrant", name: "Don Vikrant", sector: "Mumbai Marine Drive", desc: "Marine Drive high-stakes tables ka underworld kingpin.", price: 25000, avatar: "/agents/agent (1).jpg" },
  { id: "avatar_dharavi_bheema", name: "Bheema the Heavy", sector: "Mumbai Dharavi Slums", desc: "Raw muscle and intimidation on high-roller tables.", price: 12000, avatar: "/agents/agent (2).jpg" },
  { id: "avatar_bandra_reza", name: "Reza Khan", sector: "Mumbai Bandra West", desc: "Bandra luxury penthouse underground card shark.", price: 30000, avatar: "/agents/agent (3).jpg" },
  
  // Delhi Sector
  { id: "avatar_enforcer_rawat", name: "Enforcer Rawat", sector: "Delhi Connaught Hub", desc: "Delhi cyber parlors ko control karne wala enforcer.", price: 35000, avatar: "/agents/agent (11).jpg" },
  { id: "avatar_chandni_chawla", name: "Chawla The Broker", sector: "Delhi Chandni Chowk", desc: "Old Delhi silver bazaar debt collector and card master.", price: 18000, avatar: "/agents/agent (12).jpg" },
  { id: "avatar_gurgaon_vikram", name: "Vikram Cyber King", sector: "Delhi Cyber City", desc: "Algorithmic high-pot probability specialist.", price: 40000, avatar: "/agents/agent (13).jpg" },

  // Goa Sector
  { id: "avatar_casino_king", name: "Casino King D'Souza", sector: "Goa Mandovi Offshore", desc: "Mandovi offshore poker cruises ka monopolizer.", price: 50000, avatar: "/agents/agent (21).jpg" },
  { id: "avatar_silva_kingpin", name: "Silva Beach Enforcer", sector: "Goa Calangute Turf", desc: "Beachfront clandestine Teen Patti ring leader.", price: 28000, avatar: "/agents/agent (22).jpg" },
  { id: "avatar_naina_singh", name: "Naina Singh (@nonaberrry)", sector: "Goa Casino Queen", desc: "Famous Society Brand Ambassador & Goa Casino Queen.", price: 120000, avatar: "/avatars/assassin_1.jpg" },

  // Bangalore Sector
  { id: "avatar_tech_lord", name: "Tech Lord Srinivas", sector: "Bangalore Electronic City", desc: "High-pot algorithmic bots ka architect.", price: 65000, avatar: "/agents/agent (31).jpg" },
  { id: "avatar_indira_rhea", name: "Cyber Baroness Rhea", sector: "Bangalore Indiranagar", desc: "Midnight crypto stakes host and tech prodigy.", price: 45000, avatar: "/agents/agent (32).jpg" },

  // Kolkata Sector
  { id: "avatar_queen_supriya", name: "Queen Supriya", sector: "Kolkata Park Street", desc: "Park Street midnight underground games ki queen.", price: 80000, avatar: "/agents/agent (41).jpg" },
  { id: "avatar_howrah_mukherjee", name: "Dada Mukherjee", sector: "Kolkata Howrah Docks", desc: "Ganga dockside clandestine card syndicate leader.", price: 32000, avatar: "/agents/agent (42).jpg" },

  // Punjab Sector
  { id: "avatar_sardar_zorawar", name: "Sardar Zorawar Singh", sector: "Punjab GT Road Cartel", desc: "High-stakes highway club owner with iron grip.", price: 55000, avatar: "/agents/agent (4).jpg" },
  { id: "avatar_mohali_jaggi", name: "Jaggi Pehlwan", sector: "Punjab Mohali Ring", desc: "Undefeated wrestling ring boss turned poker tycoon.", price: 38000, avatar: "/agents/agent (5).jpg" },

  // Hyderabad Sector
  { id: "avatar_nawab_tariq", name: "Nawab Tariq Ali", sector: "Hyderabad Jubilee Hills", desc: "Royal heritage high-limit private saloon host.", price: 75000, avatar: "/agents/agent (6).jpg" },
  { id: "avatar_charminar_qureshi", name: "Qureshi Vault Master", sector: "Hyderabad Charminar", desc: "Master locksmith and underground treasure keeper.", price: 26000, avatar: "/agents/agent (7).jpg" },

  // Jaipur Sector
  { id: "avatar_thakur_ranvijay", name: "Thakur Ranvijay", sector: "Jaipur Pink City Palace", desc: "Heritage haveli high-roller with royal deck mastery.", price: 85000, avatar: "/agents/agent (8).jpg" },
  { id: "avatar_amber_devendra", name: "Kunwar Devendra", sector: "Jaipur Amber Fort", desc: "Aristocratic card hustler with photographic memory.", price: 42000, avatar: "/agents/agent (9).jpg" },

  // Chennai Sector
  { id: "avatar_master_annamalai", name: "Mastermind Annamalai", sector: "Chennai Marina Port", desc: "Shipping container logistics and underground casino baron.", price: 60000, avatar: "/agents/agent (10).jpg" },
  { id: "avatar_tnagar_velu", name: "Inspector Velu (Stealth)", sector: "Chennai T. Nagar", desc: "Ex-detective running underground surveillance tables.", price: 48000, avatar: "/agents/agent (14).jpg" },

  // Varanasi Sector
  { id: "avatar_mahant_rudra", name: "Mahant Rudra", sector: "Varanasi Assi Ghat", desc: "Ancient Ghat night games and cosmic bluff master.", price: 90000, avatar: "/agents/agent (15).jpg" },
  { id: "avatar_kashi_harish", name: "Pandit Harish", sector: "Varanasi Kashi Alleys", desc: "Sacred astrology reader predicting opponent showdowns.", price: 36000, avatar: "/agents/agent (16).jpg" },

  // Gujarat Sector
  { id: "avatar_ahmedabad_patel", name: "Patel Seth High Roller", sector: "Ahmedabad SG Highway", desc: "Textile magnate wagering crores on every Chaal.", price: 70000, avatar: "/agents/agent (17).jpg" },
  { id: "avatar_surat_jariwala", name: "Diamond Merchant Jariwala", sector: "Surat Diamond Bourse", desc: "Diamond cutter wagering raw carats on Teen Patti.", price: 65000, avatar: "/agents/agent (18).jpg" },

  // UP & Maharashtra Sector
  { id: "avatar_lucknow_mirza", name: "Mirza Shahnawaz", sector: "Lucknow Hazratganj", desc: "Nawabi elegance, ruthless poker bluff calculation.", price: 58000, avatar: "/agents/agent (19).jpg" },
  { id: "avatar_pune_deshmukh", name: "Sahil Deshmukh", sector: "Pune Koregaon Park", desc: "Automotive cartel heir dominating Blackjack rooms.", price: 34000, avatar: "/agents/agent (20).jpg" },
  { id: "avatar_kochi_varghese", name: "Captain Varghese", sector: "Kochi Marine Drive", desc: "Arabian Sea contraband poker cruise commander.", price: 52000, avatar: "/agents/agent (23).jpg" },
  { id: "avatar_indore_holkar", name: "Holkar The Bull", sector: "Indore Sarafa Bazaar", desc: "Midnight gold market kingpin playing high-limit Hi-Lo.", price: 44000, avatar: "/agents/agent (24).jpg" },
  { id: "avatar_godfather_izno", name: "Godfather Izno", sector: "Famous Society Central HQ", desc: "Supreme Syndicate Overseer. The Untouchable ruler.", price: 250000, avatar: "/agents/agent (25).jpg" },
];

// ─── 2. 20 EXOTIC CARD DECK SKINS (5X EXPANDED) ─────────────────────────────

const CARD_DECKS = [
  { id: "deck_holographic_pink", name: "Holographic Baby Pink", color: "Pink Neon", desc: "Electric baby pink glowing card backs with holographic shine.", price: 15000, tag: "POPULAR", img: "/images/casino (14).jpg" },
  { id: "deck_gold_dragon", name: "24k Gold Dragon", color: "Gold Foil", desc: "24k Gold foil dragon emblem backs for elite high-rollers.", price: 35000, tag: "HIGH ROLLER", img: "/images/casino (15).jpg" },
  { id: "deck_crimson_syndicate", name: "Crimson Syndicate", color: "Blood Red", desc: "Stealth blood-red syndicate backs with velvet finish.", price: 50000, tag: "STEALTH", img: "/images/casino (16).jpg" },
  { id: "deck_sovereign_pink", name: "Sovereign Mono Pink", color: "Mono Pink", desc: "Exclusive boss-tier mono pink aura backs.", price: 75000, tag: "KINGPIN", img: "/images/casino (17).jpg" },
  { id: "deck_stealth_carbon", name: "Stealth Carbon Fiber", color: "Matte Black", desc: "Ultralight aerospace carbon-weave pattern card backs.", price: 20000, tag: "TACTICAL", img: "/images/casino (18).jpg" },
  { id: "deck_cyber_lotus", name: "Cyberpunk Neon Lotus", color: "Cyan/Magenta", desc: "Futuristic Indian lotus bloom glowing in cyber violet.", price: 30000, tag: "CYBER", img: "/images/casino (19).jpg" },
  { id: "deck_emerald_royale", name: "Emerald Royale Goa", color: "Deep Emerald", desc: "Classic Goan casino felt green with gold filigree.", price: 25000, tag: "CASINO", img: "/images/casino (20).jpg" },
  { id: "deck_royal_maratha", name: "Royal Maratha Gold", color: "Antique Gold", desc: "Historic Maratha shield emblem embossed in brass.", price: 45000, tag: "ROYAL", img: "/images/casino (21).jpg" },
  { id: "deck_bollywood_retro", name: "Bollywood Masala Retro", color: "Vintage Poster", desc: "1970s Bollywood cinema poster action card backs.", price: 18000, tag: "RETRO", img: "/images/casino (22).jpg" },
  { id: "deck_kashi_yantra", name: "Kashi Sacred Yantra", color: "Saffron Glow", desc: "Geometric sacred mandala geometry infused with power.", price: 40000, tag: "SACRED", img: "/images/casino (23).jpg" },
  { id: "deck_sapphire_sovereign", name: "Sapphire Sovereign", color: "Cobalt Blue", desc: "Deep blue royal sapphire crystalline backing.", price: 60000, tag: "ELITE", img: "/images/casino (24).jpg" },
  { id: "deck_ruby_kingpin", name: "Ruby Kingpin", color: "Blood Ruby", desc: "Gleaming polished ruby gemstones with gold bezel.", price: 55000, tag: "PREMIUM", img: "/images/casino (25).jpg" },
  { id: "deck_midnight_velvet", name: "Midnight Velvet Dark", color: "Pitch Black", desc: "Deep matte black velvet texture with subtle pink rim.", price: 22000, tag: "STEALTH", img: "/images/casino (26).jpg" },
  { id: "deck_sunset_calangute", name: "Sunset Beach Calangute", color: "Sunset Orange", desc: "Warm Arabian sea sunset gradient card back.", price: 12000, tag: "BEACH", img: "/images/casino (27).jpg" },
  { id: "deck_desert_mirage", name: "Desert Mirage Thar", color: "Sand Gold", desc: "Golden dunes of Rajasthan under desert moonlight.", price: 28000, tag: "EXOTIC", img: "/images/casino (28).jpg" },
  { id: "deck_titanium_enforcer", name: "Titanium Enforcer", color: "Brushed Steel", desc: "Laser-etched industrial titanium backing.", price: 32000, tag: "HEAVY", img: "/images/casino (29).jpg" },
  { id: "deck_ocean_coral", name: "Deep Ocean Coral", color: "Aqua Marine", desc: "Luminescent Andaman coral reef glow backs.", price: 16000, tag: "AQUA", img: "/images/casino (30).jpg" },
  { id: "deck_matrix_grid", name: "Cyber Matrix Grid", color: "Matrix Green", desc: "Cascading digital rain code across pitch black cards.", price: 38000, tag: "CYBER", img: "/images/casino (31).jpg" },
  { id: "deck_obsidian_ghost", name: "Obsidian Ghost Syndicate", color: "Smoky Black", desc: "Translucent smoked obsidian with floating skull watermark.", price: 48000, tag: "STEALTH", img: "/images/casino (32).jpg" },
  { id: "deck_crown_jewels", name: "Sovereign Crown Jewels", color: "Diamond Aura", desc: "Full sovereign insignia studded with virtual diamonds.", price: 100000, tag: "SUPREME", img: "/images/casino (33).jpg" },
];

// ─── 3. TABLE FELT THEMES (ARENA TABLE SKINS) ──────────────────────────────

const TABLE_FELTS = [
  { id: "felt_emerald_classic", name: "Classic Emerald Casino", color: "Emerald Green", desc: "Original velvet casino felt used in world championship tables.", price: 10000, tag: "CLASSIC", img: "/images/casino (1).jpg" },
  { id: "felt_cyber_pink", name: "Cyber Neon Pink Felt", color: "Cyber Pink", desc: "Glow-in-the-dark neon pink syndicate arena table.", price: 25000, tag: "NEON", img: "/images/casino (2).jpg" },
  { id: "felt_midnight_velvet", name: "Midnight High-Roller Felt", color: "Midnight Black", desc: "Deep dark velvet surface with gold betting rings.", price: 30000, tag: "VIP", img: "/images/casino (3).jpg" },
  { id: "felt_gold_sovereign", name: "24k Gold Sovereign Felt", color: "Solid Gold", desc: "Luxury woven gold fabric table for kingpin showdowns.", price: 50000, tag: "SOVEREIGN", img: "/images/casino (4).jpg" },
  { id: "felt_crimson_blood", name: "Crimson Syndicate Table", color: "Crimson Red", desc: "Underworld blood red table with syndicate watermark.", price: 20000, tag: "SYNDICATE", img: "/images/casino (5).jpg" },
  { id: "felt_mandovi_yacht", name: "Mandovi Floating Yacht Felt", color: "Ocean Navy", desc: "Offshore Goan poker cruise luxury oak & navy felt.", price: 35000, tag: "GOA", img: "/images/casino (6).jpg" },
  { id: "felt_royal_ruby", name: "Royal Palace Ruby Felt", color: "Ruby Velvet", desc: "Jaipur palace royal card room ruby texture.", price: 40000, tag: "PALACE", img: "/images/casino (7).jpg" },
  { id: "felt_matrix_grid", name: "Underworld Cyber Grid Felt", color: "Matrix Cyan", desc: "Holographic grid table projecting live pot odds.", price: 45000, tag: "CYBER", img: "/images/casino (8).jpg" },
];

// ─── 4. PRESTIGE TITLES & BADGES ───────────────────────────────────────────

const PRESTIGE_TITLES = [
  { id: "title_hustler", name: "STREET HUSTLER", desc: "Basic street credibility badge for active players.", price: 2500, tag: "COMMON" },
  { id: "title_highroller", name: "GOA HIGH ROLLER", desc: "Flex status across Goan coastal card lobbies.", price: 10000, tag: "UNCOMMON" },
  { id: "title_mumbai_don", name: "MUMBAI DON", desc: "Display Marine Drive kingpin insignia on your avatar.", price: 25000, tag: "RARE" },
  { id: "title_hitman", name: "SYNDICATE HITMAN", desc: "Feared operative badge awarded to high bounty takers.", price: 35000, tag: "EPIC" },
  { id: "title_cyber_enforcer", name: "CYBER ENFORCER", desc: "Futuristic neon badge showing advanced bot victories.", price: 20000, tag: "RARE" },
  { id: "title_shadow_broker", name: "SHADOW BROKER", desc: "Private room host prestige insignia.", price: 30000, tag: "EPIC" },
  { id: "title_underworld_banker", name: "UNDERWORLD BANKER", desc: "Bounty hunter elite title with glowing aura.", price: 50000, tag: "LEGENDARY" },
  { id: "title_golden_emperor", name: "GOLDEN EMPEROR", desc: "Pure 24k gold title badge next to your handle.", price: 75000, tag: "MYTHIC" },
  { id: "title_sovereign_overseer", name: "SOVEREIGN OVERSEER", desc: "Supreme Syndicate leadership prestige title.", price: 100000, tag: "SOVEREIGN" },
  { id: "title_untouchable", name: "THE UNTOUCHABLE", desc: "Godfather-tier title for highest win-rate operatives.", price: 150000, tag: "GODFATHER" },
];

// ─── 5. POPCOIN TOKEN VAULT PACKS (REAL MONEY INR VIA UPI ONLY) ───────────

const POPCOIN_PACKS: PaymentPack[] = [
  { id: "p1", coins: 15000, price: "₹19", tag: "STARTER PACK", amountInr: 19, type: "coins", name: "Starter Vault Topup" },
  { id: "p2", coins: 50000, price: "₹49", tag: "BEST VALUE (+10k BONUS)", amountInr: 49, type: "coins", name: "Hustler Vault Pack" },
  { id: "p3", coins: 150000, price: "₹99", tag: "HIGH ROLLER (+35k BONUS)", amountInr: 99, type: "coins", name: "High Roller Pack" },
  { id: "p4", coins: 600000, price: "₹299", tag: "SYNDICATE VAULT (+150k BONUS)", amountInr: 299, type: "coins", name: "Syndicate Treasury Pack" },
  { id: "p5", coins: 2500000, price: "₹999", tag: "SOVEREIGN EMPIRE (+1M BONUS)", amountInr: 999, type: "coins", name: "Sovereign Empire Vault" },
] as any[];

// ─── 6. VIP & SERVER PASSES (REAL MONEY INR VIA UPI ONLY) ──────────────────

const VIP_MONTHLY_PASSES: PaymentPack[] = [
  {
    name: "HUSTLER PASS",
    tag: "MONTHLY SUBSCRIPTION",
    price: "₹49",
    amountInr: 49,
    interval: "/ month",
    type: "subscription",
    coins: 50000,
  },
  {
    name: "SYNDICATE BOSS",
    tag: "MONTHLY VIP PASS",
    price: "₹199",
    amountInr: 199,
    interval: "/ month",
    type: "subscription",
    coins: 250000,
  },
  {
    name: "SOVEREIGN KINGPIN",
    tag: "MONTHLY SOVEREIGN PASS",
    price: "₹499",
    amountInr: 499,
    interval: "/ month",
    type: "subscription",
    coins: 1000000,
  }
];

const LIFETIME_SERVER_PASS: PaymentPack = {
  name: "SOVEREIGN LIFETIME LICENSE",
  tag: "PERMANENT LIFETIME PASS",
  price: "₹1,499",
  amountInr: 1499,
  interval: "One-Time",
  type: "lifetime",
  coins: 2500000,
};

// ─── ABSOLUTION & IDLE WARDROBE (DEMON IDOL SPEC V5.0) ───────────────────────

const ABSOLUTION_ITEMS = [
  {
    id: "tonic_commandment_purge",
    name: "Commandment Purge Tonic",
    desc: "Cleanses Mahoraga / Yatagarasu Stat Rot and Petrification. Restores Shikigami to 100% combat potency.",
    price: 15000,
    tag: "CLEANSE",
    img: "/images/casino (12).jpg",
  },
  {
    id: "wardrobe_cyber_hanbok",
    name: "Idol Wardrobe: Cyber Hanbok (Stage 1)",
    desc: "Standard tactical combat attire with holographic trim. Intimacy Shield +10%.",
    price: 0,
    tag: "DEFAULT",
    img: "/avatars/assassin_1.jpg",
  },
  {
    id: "wardrobe_gothic_lolita",
    name: "Idol Wardrobe: Obsidian Gothic (Stage 2)",
    desc: "Midnight lace with anti-arcana shielding. Intimacy Shield +25%, +10% Soul Slag generation.",
    price: 50000,
    tag: "STAGE 2",
    img: "/avatars/tourist.jpg",
  },
  {
    id: "wardrobe_military_haori",
    name: "Idol Wardrobe: Military Haori (Stage 3)",
    desc: "Imperial commander haori with absolute law deflection. Intimacy Shield +50%, 1x Commandment Immunity.",
    price: 125000,
    tag: "STAGE 3",
    img: "/avatars/agent_1.jpg",
  }
];

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function BlackMarket() {
  const { play } = useSfx();
  const { userData, purchaseItem } = useAuth() as any;
  const [activeTab, setActiveTab] = useState<"decks" | "avatars" | "felts" | "titles" | "absolution" | "vault" | "pass">("decks");
  const [selectedPack, setSelectedPack] = useState<PaymentPack | null>(null);
  const [showUPIModal, setShowUPIModal] = useState(false);
  const [loadingItem, setLoadingItem] = useState<string | null>(null);

  const tokens: number = userData?.wallet?.popCoins ?? 2500;
  const inventory: string[] = userData?.inventory ?? [];
  const equippedDeck: string = userData?.equippedDeck ?? "";
  const equippedAvatar: string = userData?.equippedAvatar ?? (userData?.avatar ?? "");
  const equippedFelt: string = userData?.equippedFelt ?? "";
  const equippedTitle: string = userData?.equippedTitle ?? "";

  const handleUPICheckout = (pack: PaymentPack) => {
    play("click");
    triggerHaptic("heavy");
    setSelectedPack(pack);
    setShowUPIModal(true);
  };

  const handleBuyItem = async (item: { id: string; name: string; price: number }, equipKey?: string, successMsg?: string) => {
    if (inventory.includes(item.id)) {
      // Already owned – equip it
      play("click");
      triggerHaptic("tap");
      const ok = await purchaseItem(item.id, item.name, 0, equipKey);
      if (ok !== false) toast.success("EQUIPPED ACTIVE", { description: `${item.name} is now your active loadout!` });
      return;
    }
    if (tokens < item.price) {
      toast.error("INSUFFICIENT POPCOINS", { description: `Need ${item.price.toLocaleString()} PopCoins. Play games or top up in the Vault.` });
      return;
    }
    play("click"); triggerHaptic("tap");
    setLoadingItem(item.id);
    const ok = await purchaseItem(item.id, item.name, item.price, equipKey);
    setLoadingItem(null);
    if (ok) {
      play("win"); triggerHaptic("win");
      logAnalyticsEvent("black_market_purchase", {
        item_id: item.id,
        item_name: item.name,
        price_popcoins: item.price,
      });
      toast.success(successMsg || "ITEM UNLOCKED & EQUIPPED 🃏", { description: `${item.name} acquired and equipped!` });
    } else {
      toast.error("TRANSACTION FAILED");
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col px-2 sm:px-4 md:px-6 max-w-6xl mx-auto min-h-0 text-white select-none py-6">

      {/* HEADER HERO (BORDERLANDS 3 MARCUS MUNITIONS / ABSOLUTION COUNTER) */}
      <ParallaxHero imageSrc="/images/casino (22).jpg" height="h-auto" className="mb-8 p-6 border-2 border-black shadow-[4px_4px_0px_#000]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-20 w-full">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#0C0D12] border-2 border-black flex items-center justify-center text-[#FCEE0A] shadow-[2px_2px_0px_#000]">
              <ShoppingCart size={24} />
            </div>
            <div>
              <div className="text-[10px] font-mono text-[#00F0FF] tracking-[0.25em] uppercase font-bold">MARCUS MUNITIONS // ABSOLUTION VAULT</div>
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-white font-orbitron drop-shadow-md">
                <HackerText text="ABSOLUTION_MARKET" />
              </h1>
            </div>
          </div>

          {/* PopCoins Balance */}
          <div className="flex items-center gap-2 bg-[#FCEE0A] text-black border-2 border-black px-4 py-2 shadow-[3px_3px_0px_#000]">
            <Coins size={16} className="text-black" />
            <span className="font-mono font-black text-sm">{tokens.toLocaleString()} POPS</span>
          </div>
        </div>

        {/* TAB FILTER (7X CATEGORIES IN BORDERLANDS 3 CEL-SHADED TABS) */}
        <div className="flex bg-[#0C0D12]/95 border-2 border-black p-1.5 flex-wrap gap-1.5 shadow-[2px_2px_0px_#000] mt-4 relative z-20">
          {(
            [
              { id: "decks", label: "🃏 Card Decks (20)" },
              { id: "avatars", label: "🎭 Operatives (30)" },
              { id: "absolution", label: "🩸 Absolution & Wardrobe" },
              { id: "felts", label: "🏟️ Table Felts (8)" },
              { id: "titles", label: "🎖️ Titles & Badges (10)" },
              { id: "vault", label: "💰 PopCoin Vault (INR)" },
              { id: "pass", label: "👑 VIP & Passes (INR)" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => { play("click"); triggerHaptic("tap"); setActiveTab(tab.id); }}
              className={cn(
                "px-3 py-1.5 text-[10px] font-black uppercase tracking-wider transition-all font-orbitron cursor-pointer border-2 border-black shadow-[2px_2px_0px_#000]",
                activeTab === tab.id
                  ? "bg-[#FCEE0A] text-black active:translate-x-[1px] active:translate-y-[1px]"
                  : "bg-[#101216] text-neutral-400 hover:text-white hover:border-[#FCEE0A]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </ParallaxHero>

      {/* SPONSORED STORE BANNER (HIDDEN FOR VIPs) */}
      <AdSenseBanner adSlot="store_blackmarket_banner" />

      {/* ── 1. 20 CARD DECK SKINS ─────────────────────────────────────────── */}
      {activeTab === "decks" && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-12">
          {CARD_DECKS.map((deck) => {
            const owned = inventory.includes(deck.id);
            const isEquipped = equippedDeck === deck.id;
            return (
              <div
                key={deck.id}
                className={cn(
                  "flex flex-col bg-[#0d0b0e]/90 border p-5 [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)] hover:border-[#FFB6CC]/50 transition-all group relative",
                  isEquipped ? "border-[#FFB6CC]/60 shadow-[0_0_25px_rgba(255,182,204,0.25)]" : "border-[#FFB6CC]/15"
                )}
              >
                {isEquipped && (
                  <div className="absolute top-0 right-3 bg-[#FFB6CC] text-[#080508] font-mono font-black text-[7px] uppercase px-2 py-0.5 tracking-widest flex items-center gap-1">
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
                  onClick={() => handleBuyItem(deck, "equippedDeck", "DECK UNLOCKED & EQUIPPED 🃏")}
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

      {/* ── 2. 30 AGENT AVATARS ───────────────────────────────────────────── */}
      {activeTab === "avatars" && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
          {SECTOR_AVATARS.map((avatar) => {
            const owned = inventory.includes(avatar.id) || equippedAvatar === avatar.avatar;
            const isEquipped = equippedAvatar === avatar.id || equippedAvatar === avatar.avatar;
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
                  onClick={() => handleBuyItem(avatar, "equippedAvatar", "AVATAR UNLOCKED & EQUIPPED 🎭")}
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

      {/* ── 2B. ABSOLUTION & IDLE WARDROBE (COMMANDMENT ROT PURGE & SKINS) ── */}
      {activeTab === "absolution" && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-12">
          {ABSOLUTION_ITEMS.map((item) => {
            const owned = item.price === 0 || inventory.includes(item.id);
            const isEquipped = (userData?.wardrobeSkin === item.id) || (item.price === 0 && !userData?.wardrobeSkin);
            return (
              <div
                key={item.id}
                className={cn(
                  "flex flex-col bg-[#101216] border-2 border-black p-5 shadow-[4px_4px_0px_#000] hover:shadow-[6px_6px_0px_#FCEE0A] transition-all group relative [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)]",
                  isEquipped ? "border-[#FCEE0A]" : "border-black"
                )}
              >
                {isEquipped && (
                  <div className="absolute top-0 right-3 bg-[#FCEE0A] text-black font-mono font-black text-[7px] uppercase px-2 py-0.5 tracking-widest flex items-center gap-1 border border-black shadow">
                    <Zap size={8} /> ACTIVE
                  </div>
                )}
                <div className="relative">
                  <Badge className={cn("font-mono font-black text-[8px] uppercase tracking-widest mb-3 w-fit border-2 border-black shadow-[1px_1px_0px_#000]", owned ? "bg-[#39FF14] text-black" : "bg-[#FCEE0A] text-black")}>
                    {owned ? "✓ ACQUIRED" : item.tag}
                  </Badge>
                </div>

                <div className="w-full h-32 overflow-hidden border-2 border-black flex flex-col items-center justify-center mb-4 group-hover:scale-105 transition-transform bg-black [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover contrast-125" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80" />
                </div>

                <h3 className="text-white font-black uppercase tracking-wider text-sm mb-1 font-orbitron">{item.name}</h3>
                <p className="text-neutral-400 font-mono text-[10px] leading-relaxed mb-4 flex-1">{item.desc}</p>

                <Button
                  onClick={() => handleBuyItem(item, "wardrobeSkin", "ABSOLUTION ACQUIRED & EQUIPPED 🩸")}
                  disabled={loadingItem === item.id}
                  className={cn(
                    "w-full font-black text-xs uppercase tracking-widest h-11 border-2 border-black shadow-[2px_2px_0px_#000] cursor-pointer flex items-center justify-center gap-1 font-orbitron transition-transform active:translate-x-[1px] active:translate-y-[1px]",
                    owned
                      ? isEquipped
                        ? "bg-[#00F0FF] text-black hover:bg-cyan-300"
                        : "bg-[#FCEE0A] text-black hover:bg-[#FFE600]"
                      : "bg-[#FF2A4D] text-white hover:bg-[#ff4d6a]"
                  )}
                >
                  {owned ? (isEquipped ? <><PackageCheck size={14} /> EQUIPPED</> : <><Zap size={14} /> EQUIP NOW</>) : <><Coins size={14} /> {item.price.toLocaleString()} POPS</>}
                </Button>
              </div>
            );
          })}
        </motion.div>
      )}

      {/* ── 3. 8 TABLE FELT ARENA THEMES ────────────────────────────────── */}
      {activeTab === "felts" && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-12">
          {TABLE_FELTS.map((felt) => {
            const owned = inventory.includes(felt.id);
            const isEquipped = equippedFelt === felt.id;
            return (
              <div
                key={felt.id}
                className={cn(
                  "flex flex-col bg-[#0d0b0e]/90 border p-5 [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)] hover:border-[#FFB6CC]/50 transition-all group relative",
                  isEquipped ? "border-[#FFB6CC]/60 shadow-[0_0_25px_rgba(255,182,204,0.25)]" : "border-[#FFB6CC]/15"
                )}
              >
                {isEquipped && (
                  <div className="absolute top-0 right-3 bg-[#FFB6CC] text-[#080508] font-mono font-black text-[7px] uppercase px-2 py-0.5 tracking-widest flex items-center gap-1">
                    <Zap size={8} /> ACTIVE FELT
                  </div>
                )}
                <Badge className={cn("font-mono text-[8px] uppercase tracking-widest mb-3 w-fit", owned ? "bg-[#FFB6CC]/20 border border-[#FFB6CC]/40 text-[#FFB6CC]" : "bg-[#1a1214] border border-[#FFB6CC]/30 text-[#FFB6CC]")}>
                  {owned ? "✓ OWNED" : felt.tag}
                </Badge>

                <div className="w-full h-28 overflow-hidden border border-[#FFB6CC]/20 flex flex-col items-center justify-center mb-4 group-hover:scale-105 transition-transform [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]">
                  <img src={felt.img} alt={felt.name} className="w-full h-full object-cover contrast-125 saturate-125" />
                </div>

                <h3 className="text-white font-black uppercase tracking-wider text-sm mb-1">{felt.name}</h3>
                <p className="text-[#8a7076] font-mono text-[10px] leading-relaxed mb-4 flex-1">{felt.desc}</p>

                <Button
                  onClick={() => handleBuyItem(felt, "equippedFelt", "TABLE FELT UNLOCKED & SET ACTIVE 🏟️")}
                  disabled={loadingItem === felt.id}
                  className={cn(
                    "w-full font-black text-xs uppercase tracking-widest h-11 rounded-none cursor-pointer border flex items-center justify-center gap-1",
                    owned
                      ? isEquipped
                        ? "bg-[#FFB6CC]/20 border-[#FFB6CC]/50 text-[#FFB6CC]"
                        : "bg-[#FFB6CC] border-[#FFB6CC] text-[#080508]"
                      : "bg-transparent border-[#FFB6CC]/30 text-[#FFB6CC] hover:bg-[#FFB6CC]/10"
                  )}
                >
                  {owned ? (isEquipped ? <><PackageCheck size={14} /> ACTIVE FELT</> : <><Zap size={14} /> EQUIP FELT</>) : <><Coins size={14} /> {felt.price.toLocaleString()} POPS</>}
                </Button>
              </div>
            );
          })}
        </motion.div>
      )}

      {/* ── 4. 10 PRESTIGE TITLES & BADGES ───────────────────────────────── */}
      {activeTab === "titles" && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
          {PRESTIGE_TITLES.map((t) => {
            const owned = inventory.includes(t.id);
            const isEquipped = equippedTitle === t.id;
            return (
              <div
                key={t.id}
                className={cn(
                  "flex flex-col justify-between bg-[#0d0b0e]/90 border p-5 [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)] hover:border-[#FFB6CC]/50 transition-all group relative",
                  isEquipped ? "border-[#FFB6CC]/60 shadow-[0_0_25px_rgba(255,182,204,0.25)]" : "border-[#FFB6CC]/15"
                )}
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <Badge variant="outline" className="border-[#FFB6CC]/30 text-[#FFB6CC] font-mono text-[8px] uppercase tracking-widest">
                      {t.tag}
                    </Badge>
                    <Award size={16} className="text-[#FFB6CC]" />
                  </div>
                  <h3 className="text-white font-black uppercase tracking-wider text-base font-orbitron mb-2">
                    {t.name}
                  </h3>
                  <p className="text-[#8a7076] font-mono text-xs leading-relaxed mb-6">
                    {t.desc}
                  </p>
                </div>

                <Button
                  onClick={() => handleBuyItem(t, "equippedTitle", "PRESTIGE TITLE EQUIPPED 🎖️")}
                  disabled={loadingItem === t.id}
                  className={cn(
                    "w-full font-black text-xs uppercase tracking-widest h-11 rounded-none cursor-pointer border flex items-center justify-center gap-1 font-orbitron",
                    owned
                      ? isEquipped
                        ? "bg-[#FFB6CC]/20 border-[#FFB6CC]/50 text-[#FFB6CC]"
                        : "bg-[#FFB6CC] border-[#FFB6CC] text-[#080508]"
                      : "bg-transparent border-[#FFB6CC]/30 text-[#FFB6CC] hover:bg-[#FFB6CC]/10"
                  )}
                >
                  {owned ? (isEquipped ? <><PackageCheck size={14} /> ACTIVE TITLE</> : <><Zap size={14} /> DISPLAY TITLE</>) : <><Coins size={14} /> {t.price.toLocaleString()} POPS</>}
                </Button>
              </div>
            );
          })}
        </motion.div>
      )}

      {/* ── 5. TOKEN VAULT BUNDLES (REAL MONEY INR ONLY VIA UPI) ──────────── */}
      {activeTab === "vault" && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pb-12">
          <div className="bg-[#1a1214]/60 border border-[#FFB6CC]/20 p-4 flex items-center gap-3">
            <Shield size={18} className="text-[#FFB6CC] shrink-0" />
            <p className="text-xs font-mono text-[#8a7076]">
              <strong className="text-white">Official Vault Policy:</strong> PopCoins can only be purchased directly with real money (INR via instant UPI handshake) or earned through verified gameplay and rewarded videos. Zero free coin handouts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {POPCOIN_PACKS.map((pack: any) => (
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

                <h3 className="text-2xl font-black text-white tracking-wider mb-1 font-orbitron">
                  {pack.coins.toLocaleString()} POPS
                </h3>
                <span className="text-[10px] font-mono text-[#FFB6CC] font-bold uppercase tracking-widest mb-6">
                  REAL MONEY UPI TOPUP
                </span>

                <Button
                  onClick={() => handleUPICheckout(pack)}
                  className="w-full bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest h-11 rounded-none shadow-[0_0_15px_rgba(255,182,204,0.3)] cursor-pointer font-orbitron"
                >
                  BUY ({pack.price})
                </Button>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* ── 6. VIP & SERVER PASSES (REAL MONEY INR ONLY VIA UPI) ─────────── */}
      {activeTab === "pass" && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 pb-12">
          
          {/* SECTION A: MONTHLY SUBSCRIPTIONS */}
          <div>
            <div className="flex items-center gap-2 mb-4 px-1">
              <Clock size={16} className="text-[#FFB6CC]" />
              <h2 className="text-xs font-black uppercase tracking-widest text-[#FFB6CC] font-mono">
                MONTHLY SYNDICATE SERVER SUBSCRIPTIONS (BILLED MONTHLY)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {/* TIER 1: HUSTLER MONTHLY */}
              <div className="bg-[#0d0b0e]/95 border border-[#FFB6CC]/20 p-6 flex flex-col justify-between shadow-[0_0_30px_rgba(255,182,204,0.06)] [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
                <div>
                  <Badge variant="outline" className="border-[#FFB6CC]/30 text-[#FFB6CC] font-mono text-[9px] uppercase tracking-widest mb-3">MONTHLY STARTER</Badge>
                  <h3 className="text-xl font-black uppercase text-white mb-1">HUSTLER PASS</h3>
                  <div className="text-2xl font-mono font-black text-[#FFB6CC] mb-4">₹49 <span className="text-xs text-[#8a7076] font-sans font-normal">/ month (30 days)</span></div>
                  <ul className="space-y-2 text-xs font-mono text-[#8a7076] mb-6">
                    <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> 1 Month Dedicated Game Server Access</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> +50,000 PopCoins Monthly Play Drop</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> Bronze Operative Badge</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> 2x Daily Bonus Drops</li>
                  </ul>
                </div>
                <Button 
                  onClick={() => handleUPICheckout(VIP_MONTHLY_PASSES[0])} 
                  className="w-full bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest h-12 rounded-none cursor-pointer font-orbitron"
                >
                  SUBSCRIBE (₹49 / MONTH)
                </Button>
              </div>

              {/* TIER 2: SYNDICATE BOSS MONTHLY */}
              <div className="bg-[#0d0b0e]/95 border-2 border-[#FFB6CC]/40 p-6 flex flex-col justify-between shadow-[0_0_40px_rgba(255,182,204,0.12)] relative [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FFB6CC] text-[#080508] font-mono font-black text-[8px] uppercase tracking-widest px-3 py-0.5 border border-[#FFB6CC]/40">MOST POPULAR</div>
                <div>
                  <Badge variant="outline" className="border-[#FFB6CC]/40 text-[#FFB6CC] font-mono text-[9px] uppercase tracking-widest mb-3">MONTHLY VIP</Badge>
                  <h3 className="text-xl font-black uppercase text-white mb-1">SYNDICATE BOSS</h3>
                  <div className="text-2xl font-mono font-black text-[#FFB6CC] mb-4">₹199 <span className="text-xs text-[#8a7076] font-sans font-normal">/ month (30 days)</span></div>
                  <ul className="space-y-2 text-xs font-mono text-[#8a7076] mb-6">
                    <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> 1 Month VIP High-Stakes Server Access</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> +250,000 PopCoins Monthly Play Drop</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> Gold Boss Badge & VIP High-Stakes Tables</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> Holographic Pink Card Deck Skin</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> 0% UPI Cashout Fee</li>
                  </ul>
                </div>
                <Button 
                  onClick={() => handleUPICheckout(VIP_MONTHLY_PASSES[1])} 
                  className="w-full bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest h-12 rounded-none cursor-pointer font-orbitron"
                >
                  SUBSCRIBE (₹199 / MONTH)
                </Button>
              </div>

              {/* TIER 3: SOVEREIGN KINGPIN MONTHLY */}
              <div className="bg-[#0d0b0e]/95 border border-[#FFB6CC]/20 p-6 flex flex-col justify-between shadow-[0_0_30px_rgba(255,182,204,0.06)] [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
                <div>
                  <Badge variant="outline" className="border-[#FFB6CC]/30 text-[#FFB6CC] font-mono text-[9px] uppercase tracking-widest mb-3">SOVEREIGN MONTHLY</Badge>
                  <h3 className="text-xl font-black uppercase text-white mb-1">SOVEREIGN KINGPIN</h3>
                  <div className="text-2xl font-mono font-black text-[#FFB6CC] mb-4">₹499 <span className="text-xs text-[#8a7076] font-sans font-normal">/ month (30 days)</span></div>
                  <ul className="space-y-2 text-xs font-mono text-[#8a7076] mb-6">
                    <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> +1,000,000 PopCoins Monthly Play Drop</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> Sovereign Pink Aura & VIP Hotline</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> 24k Gold Dragon Deck</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> All 30 Indian Sector Avatars</li>
                    <li className="flex items-center gap-2"><Check size={14} className="text-[#FFB6CC]" /> 5x Daily Bonus Drops</li>
                  </ul>
                </div>
                <Button 
                  onClick={() => handleUPICheckout(VIP_MONTHLY_PASSES[2])} 
                  className="w-full bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest h-12 rounded-none cursor-pointer font-orbitron"
                >
                  SUBSCRIBE (₹499 / MONTH)
                </Button>
              </div>

            </div>
          </div>

          {/* SECTION B: LIFETIME SERVER LICENSE (HIGH-VALUE ONE-TIME PASS) */}
          <div className="border-2 border-[#FFB6CC]/50 bg-gradient-to-br from-[#1a1214] via-[#0d0b0e] to-[#12080f] p-8 relative shadow-[0_0_50px_rgba(255,182,204,0.18)] [clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,24px_100%,0_calc(100%-24px))]">
            <div className="absolute top-0 right-0 bg-[#FFB6CC] text-[#080508] font-mono font-black text-[9px] uppercase tracking-widest px-4 py-1 flex items-center gap-1.5 shadow-md">
              <Crown size={12} /> PERMANENT SERVER LICENSE // NEVER EXPIRES
            </div>

            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className="border-emerald-400/60 text-emerald-400 font-mono text-[9px] uppercase tracking-widest">
                    ZERO MONTHLY FEES FOREVER
                  </Badge>
                  <Badge variant="outline" className="border-[#FFB6CC]/40 text-[#FFB6CC] font-mono text-[9px] uppercase tracking-widest">
                    LIFETIME SERVER HOSTING
                  </Badge>
                </div>
                
                <h3 className="text-2xl sm:text-3xl font-black uppercase text-white font-orbitron tracking-wide mb-2">
                  SOVEREIGN SYNDICATE <span className="text-[#FFB6CC]">LIFETIME PASS</span>
                </h3>
                
                <p className="text-xs text-[#8a7076] font-mono leading-relaxed mb-6 max-w-2xl">
                  One-time sovereign access grant. Fully covers permanent dedicated cloud game server access, low-latency table routing, and permanent VIP status with zero recurring renewal fees.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-white/90">
                  <div className="flex items-center gap-2"><Check size={14} className="text-emerald-400" /> +2,500,000 PopCoins Initial Vault Credit</div>
                  <div className="flex items-center gap-2"><Check size={14} className="text-emerald-400" /> Permanent Dedicated Cloud Node Access</div>
                  <div className="flex items-center gap-2"><Check size={14} className="text-emerald-400" /> All Current & Future Deck Skins Free</div>
                  <div className="flex items-center gap-2"><Check size={14} className="text-emerald-400" /> Lifetime Sovereign Kingpin Gold Badge & Aura</div>
                  <div className="flex items-center gap-2"><Check size={14} className="text-emerald-400" /> 0% Lifetime Cashout / Withdrawal Fees</div>
                  <div className="flex items-center gap-2"><Check size={14} className="text-emerald-400" /> Priority 24/7 Telegram VIP Concierge</div>
                </div>
              </div>

              <div className="bg-[#080508]/90 border border-[#FFB6CC]/40 p-6 flex flex-col items-center justify-center text-center shrink-0 w-full lg:w-72 shadow-xl [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)]">
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#8a7076] mb-1">
                  ONE-TIME LIFETIME FEE
                </div>
                <div className="text-3xl font-black font-mono text-[#FFB6CC] font-orbitron mb-1">
                  ₹1,499
                </div>
                <div className="text-[9px] font-mono text-emerald-400 font-bold mb-5">
                  NO SUBSCRIPTION // LIFETIME ACCESS
                </div>

                <Button 
                  onClick={() => handleUPICheckout(LIFETIME_SERVER_PASS)}
                  className="w-full bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest h-12 rounded-none shadow-[0_0_25px_rgba(255,182,204,0.4)] cursor-pointer font-orbitron flex items-center justify-center gap-2"
                >
                  <Crown size={14} /> UNLOCK LIFETIME PASS
                </Button>
              </div>
            </div>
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