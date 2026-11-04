"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Crown, Sparkles, Shield, Zap, Check, 
  Star, ArrowRight, Award, Flame, RefreshCw, X, Eye
} from "lucide-react";
import { useAuth } from "@/lib/context/auth-context";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { UPIPaymentModal, PaymentPack } from "@/components/game/UPIPaymentModal";
import { MediaDirector } from "@/lib/media/MediaDirector";
import { usePerformance } from "@/lib/performance/PerformanceContext";
import { AuditionGachaScreen } from "@/components/panels/AuditionGachaScreen";

// 🌟 GACHA POOL ROSTER
const GACHA_POOL = [
  // SSR (2.5%)
  { id: "kai_the_fool", name: "Kai: The Fool", title: "ARCANA 0", rarity: "SSR", avatar: "/avatars/tourist.jpg", role: "Dual Blade Vanguard", quote: "My blades answer to the beat.", cp: "+4,500 CP" },
  { id: "high_priestess", name: "The High Priestess", title: "ARCANA II", rarity: "SSR", avatar: "/avatars/assassin_1.jpg", role: "Hype Conduit / Healer", quote: "Light purges all corrupted frequencies.", cp: "+4,200 CP" },
  { id: "the_emperor", name: "The Emperor", title: "ARCANA IV", rarity: "SSR", avatar: "/agents/agent (10).jpg", role: "Titan Frontline Shield", quote: "None shall breach my domain.", cp: "+4,800 CP" },
  
  // SR (15%)
  { id: "gangnam_trainee", name: "Cursed Trainee Vanguard", title: "TIER 2", rarity: "SR", avatar: "/agents/agent (1).jpg", role: "Speed Infiltrator", quote: "Too fast for mortal eyes.", cp: "+1,800 CP" },
  { id: "cyber_samurai", name: "Akihabara Pulse Blader", title: "TIER 3", rarity: "SR", avatar: "/agents/agent (11).jpg", role: "Data Slicer", quote: "Cutting through encrypted flesh.", cp: "+2,100 CP" },
  { id: "catacomb_witch", name: "Victorian Shade Weaver", title: "TIER 3", rarity: "SR", avatar: "/agents/agent (21).jpg", role: "Hex Disruptor", quote: "Listen to the screams below.", cp: "+1,950 CP" },
  
  // R (82.5%)
  { id: "fanatic_scout", name: "Occult Fanatic Scout", title: "TIER 1", rarity: "R", avatar: "/agents/agent (2).jpg", role: "Swarm Cannon Fodder", quote: "For the Agency!", cp: "+450 CP" },
  { id: "shadow_mule", name: "Slag Transporter", title: "TIER 1", rarity: "R", avatar: "/agents/agent (3).jpg", role: "Resource Runner", quote: "Slag secured.", cp: "+350 CP" },
  { id: "cipher_grunt", name: "Cyber Techwear Grunt", title: "TIER 1", rarity: "R", avatar: "/agents/agent (4).jpg", role: "Frequency Jammer", quote: "Signal blocked.", cp: "+500 CP" },
];

export default function VIPClubPage() {
  const { play } = useSfx();
  const { userData, addPoints } = useAuth() as any;
  const { isPotato } = usePerformance();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPack, setSelectedPack] = useState<PaymentPack | null>(null);

  const [activeBanner, setActiveBanner] = useState<"KAI" | "PRIESTESS" | "APEX">("KAI");
  const [pityCounter, setPityCounter] = useState(34);
  const [isPulling, setIsPulling] = useState(false);
  const [pulledCards, setPulledCards] = useState<any[] | null>(null);
  const [isGachaModalOpen, setIsGachaModalOpen] = useState(false);

  const bannerVideoRef = React.useRef<HTMLVideoElement | null>(null);

  React.useEffect(() => {
    const video = bannerVideoRef.current;
    if (video && !isPotato) {
      const unregister = MediaDirector.register(video);
      video.play().catch(() => {});
      return () => {
        unregister();
      };
    }
  }, [isPotato, activeBanner]);

  const bloodDiamonds = userData?.wallet?.diamonds ?? 1250;

  // Single or 10x Pull Logic
  const handlePerformAudition = (count: 1 | 10) => {
    const cost = count === 1 ? 160 : 1600;
    
    if (bloodDiamonds < cost) {
      triggerHaptic("heavy");
      toast.error("INSUFFICIENT BLOOD DIAMONDS", {
        description: `You need ${cost} 💎 for this audition. Top up your diamond vault!`,
      });
      setShowPaymentModal(true);
      return;
    }

    triggerHaptic("win");
    play("deal");
    setIsPulling(true);

    // Roll Gacha
    setTimeout(() => {
      const results: any[] = [];
      let newPity = pityCounter;

      for (let i = 0; i < count; i++) {
        newPity++;
        const rand = Math.random() * 100;
        
        // Pity guarantee or SSR roll (2.5% or at 80 pity)
        if (newPity >= 80 || rand <= 2.5) {
          const ssrs = GACHA_POOL.filter(c => c.rarity === "SSR");
          // If active banner is Kai, favor Kai
          const pick = activeBanner === "KAI" 
            ? ssrs[0] 
            : activeBanner === "PRIESTESS" 
              ? ssrs[1] 
              : ssrs[Math.floor(Math.random() * ssrs.length)];
          results.push(pick);
          newPity = 0;
        } else if (rand <= 17.5) {
          const srs = GACHA_POOL.filter(c => c.rarity === "SR");
          results.push(srs[Math.floor(Math.random() * srs.length)]);
        } else {
          const rs = GACHA_POOL.filter(c => c.rarity === "R");
          results.push(rs[Math.floor(Math.random() * rs.length)]);
        }
      }

      setPityCounter(newPity);
      setPulledCards(results);
      setIsPulling(false);
      play("win");
      triggerHaptic("win");
    }, 1200);
  };

  return (
    <div className="w-full flex-1 flex flex-col p-3 sm:p-6 max-w-5xl mx-auto min-h-full text-foreground select-none">
      
      {/* =========================================================================
          TOP BANNER NAVIGATION & PITY COUNTER
          ========================================================================= */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[9px] font-mono font-black uppercase px-2 py-0.5 bg-[#FCEE0A] text-black border border-black shadow-[1px_1px_0px_#000]">
              ARCANA AUDITIONS
            </span>
            <span className="text-[9px] font-mono text-[#00F0FF] uppercase tracking-wider">
              SEASON 1: ZERO TO VOID
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-mono font-black uppercase tracking-tight text-white">
            VANGUARD RECRUITMENT BANNER
          </h1>
        </div>

        {/* Pity Counter & Diamond Vault */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              play("click");
              triggerHaptic("heavy");
              setIsGachaModalOpen(true);
            }}
            className="px-3 py-1.5 bg-[#FCEE0A] hover:bg-yellow-300 text-black border-2 border-black font-mono font-black text-xs uppercase shadow-[2px_2px_0px_#000] flex items-center gap-1 cursor-pointer"
          >
            <Sparkles size={13} className="text-black" />
            <span className="hidden sm:inline">3D AUDITION STAGE</span>
            <span className="sm:hidden">STAGE</span>
          </button>

          <div className="flex flex-col text-right">
            <span className="text-[8px] font-mono text-zinc-400 uppercase">SSR GUARANTEED AT 80</span>
            <span className="text-xs font-mono font-black text-[#FCEE0A]">
              PITY: {pityCounter} / 80
            </span>
          </div>
          
          <button
            onClick={() => setShowPaymentModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#00F0FF] hover:bg-cyan-300 text-black border-2 border-black font-mono font-black text-xs uppercase shadow-[2px_2px_0px_#000]"
          >
            <span>💎 {bloodDiamonds.toLocaleString()}</span>
            <span className="text-xs font-black">+</span>
          </button>
        </div>
      </div>

      {/* BANNER SELECTOR TABS */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto no-scrollbar pb-1">
        {[
          { id: "KAI", label: "THE FOOL // KAI (SSR)", sub: "FEATURED RATE UP", color: "border-[#FCEE0A]" },
          { id: "PRIESTESS", label: "HIGH PRIESTESS (SSR)", sub: "CONDUIT OF LIGHT", color: "border-[#00F0FF]" },
          { id: "APEX", label: "APEX TALISMANS", sub: "CURSED RELICS", color: "border-[#FF2A4D]" },
        ].map((banner) => (
          <button
            key={banner.id}
            onClick={() => {
              triggerHaptic("tap");
              setActiveBanner(banner.id as any);
            }}
            className={`px-3 py-2 border-2 border-black font-mono text-left transition-all ${
              activeBanner === banner.id 
                ? "bg-[#14161F] text-white shadow-[3px_3px_0px_#000] border-l-4 border-l-[#FCEE0A]" 
                : "bg-[#10121A] text-zinc-400 hover:text-white"
            }`}
          >
            <div className="text-[10px] font-black uppercase">{banner.label}</div>
            <div className="text-[7px] text-zinc-500 uppercase tracking-widest">{banner.sub}</div>
          </button>
        ))}
      </div>

      {/* =========================================================================
          FEATURED GACHA SHOWCASE HERO BANNER
          ========================================================================= */}
      <div 
        className="w-full bg-[#10121A] border-2 border-black p-4 sm:p-6 shadow-[5px_5px_0px_#000] relative overflow-hidden flex-1 flex flex-col justify-between"
        style={{ clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))" }}
      >
        {/* Background art glow */}
        <div className="absolute top-0 right-0 w-96 h-full bg-gradient-to-l from-[#FCEE0A]/15 via-[#00F0FF]/5 to-transparent pointer-events-none" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 my-auto">
          
          {/* LEFT: CHARACTER INTEL & STATS */}
          <div className="max-w-md">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 bg-[#FF2A4D] text-white font-mono font-black text-[9px] border border-black shadow-[1px_1px_0px_#000]">
                SSR ★★★★★
              </span>
              <span className="text-xs font-mono text-[#FCEE0A] font-bold">
                MAJOR ARCANA 0
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-mono font-black text-white uppercase tracking-tight leading-none mb-2">
              {activeBanner === "KAI" ? "KAI: THE FOOL" : activeBanner === "PRIESTESS" ? "THE HIGH PRIESTESS" : "LEVIATHAN APEX SEAL"}
            </h2>

            <p className="text-xs font-mono text-zinc-300 mb-4 leading-relaxed">
              {activeBanner === "KAI" 
                ? "The legendary wildcard demon hunter. Boasts 11 emotion animation matrices, dual kinetic void daggers, and the 1080p full-motion Domain Expansion finisher."
                : "The divine stage hype anchor. Synchronizes the 128 BPM combat clock and instantly restores 35% squad fortitude upon beat drop."}
            </p>

            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
              <div className="p-2 bg-[#14161F] border border-black">
                <span className="text-zinc-400 block text-[8px]">COMBAT POWER</span>
                <span className="font-black text-[#FCEE0A] text-sm">+4,500 CP</span>
              </div>
              <div className="p-2 bg-[#14161F] border border-black">
                <span className="text-zinc-400 block text-[8px]">UNIQUE FINISHER</span>
                <span className="font-black text-[#00F0FF] text-sm">BLACK FLASH MP4</span>
              </div>
            </div>
          </div>

          {/* RIGHT: ANIMATED 1080P MP4 SHOWCASE PREVIEW */}
          <div className="relative flex items-center justify-center">
            <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border-2 border-cyan-500/40 bg-black/60 shadow-[0_0_30px_rgba(0,240,255,0.3)] flex items-center justify-center relative">
              {!isPotato ? (
                <video
                  ref={bannerVideoRef}
                  key={activeBanner}
                  src={activeBanner === "KAI" ? "/kaivid/kai_victory_1080p.mp4" : "/kaivid/avatar_gauntlet_1080p.mp4"}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <img 
                  src={activeBanner === "KAI" ? "/avatars/tourist.jpg" : "/avatars/assassin_1.jpg"} 
                  alt="Banner Vanguard"
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-black/70 border border-cyan-400 text-[8px] font-orbitron font-black text-cyan-300 uppercase">
                1080P SAKUGA PREVIEW
              </div>
            </div>
          </div>

        </div>

        {/* BOTTOM: PULL BUTTONS */}
        <div className="pt-4 border-t-2 border-black flex flex-col sm:flex-row items-center justify-between gap-3 relative z-10">
          
          <div className="text-[9px] font-mono text-zinc-400">
            RATE: SSR 2.5% | SR 15% | R 82.5% • DUPLICATES CONVERTED TO SHIKIGAMI SHARDS
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* 1x Audition */}
            <button
              onClick={() => handlePerformAudition(1)}
              disabled={isPulling}
              className="flex-1 sm:flex-none px-4 py-2.5 bg-[#14161F] hover:bg-[#1B1E2B] text-white border-2 border-black font-mono font-black text-xs uppercase shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <span>1x AUDITION</span>
              <span className="text-[#00F0FF]">160 💎</span>
            </button>

            {/* 10x Audition */}
            <button
              onClick={() => handlePerformAudition(10)}
              disabled={isPulling}
              className="flex-1 sm:flex-none px-5 py-2.5 bg-[#FCEE0A] hover:bg-yellow-300 text-black border-2 border-black font-mono font-black text-xs uppercase shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles size={14} className="text-black" />
              <span>10x MULTI-RECRUIT</span>
              <span className="font-black text-black">1,600 💎</span>
            </button>
          </div>

        </div>

      </div>

      {/* =========================================================================
          GACHA PULL RESULTS MODAL
          ========================================================================= */}
      <AnimatePresence>
        {pulledCards && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-2xl bg-[#10121A] border-2 border-black p-5 shadow-[8px_8px_0px_#000] flex flex-col relative"
              style={{ clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))" }}
            >
              <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-[#FCEE0A]" />
                  <span className="font-mono font-black text-sm uppercase text-white">
                    AUDITION CONTRACTS REVEALED
                  </span>
                </div>
                <button 
                  onClick={() => setPulledCards(null)}
                  className="text-xs font-mono px-2 py-1 bg-black text-[#FF2A4D] border border-zinc-700"
                >
                  CLOSE [X]
                </button>
              </div>

              {/* Grid of pulled cards */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-5 max-h-[60vh] overflow-y-auto no-scrollbar p-1">
                {pulledCards.map((card, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.08 }}
                    className={`p-2 bg-[#14161F] border-2 flex flex-col items-center text-center shadow-[2px_2px_0px_#000] ${
                      card.rarity === "SSR" 
                        ? "border-[#FCEE0A] shadow-[0_0_15px_rgba(252,238,10,0.4)]" 
                        : card.rarity === "SR"
                          ? "border-[#00F0FF]"
                          : "border-black"
                    }`}
                  >
                    <span className={`text-[8px] font-mono font-black px-1 py-0.2 mb-1 border border-black ${
                      card.rarity === "SSR" ? "bg-[#FCEE0A] text-black" : card.rarity === "SR" ? "bg-[#00F0FF] text-black" : "bg-zinc-700 text-white"
                    }`}>
                      {card.rarity}
                    </span>

                    <div className="w-16 h-16 bg-black border border-black overflow-hidden mb-1.5 flex items-center justify-center">
                      <img src={card.avatar} alt={card.name} className="w-full h-full object-cover" />
                    </div>

                    <span className="font-mono font-bold text-[10px] text-white truncate w-full">
                      {card.name}
                    </span>
                    <span className="text-[7px] font-mono text-zinc-400">
                      {card.role}
                    </span>
                    <span className="text-[8px] font-mono font-black text-[#39FF14] mt-1">
                      {card.cp}
                    </span>
                  </motion.div>
                ))}
              </div>

              <button
                onClick={() => setPulledCards(null)}
                className="w-full py-2.5 bg-[#FCEE0A] text-black font-mono font-black text-xs uppercase border-2 border-black shadow-[3px_3px_0px_#000] hover:bg-yellow-300"
              >
                CONFIRM CONTRACTS & ASSIGN TO SQUAD
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* RAZORPAY PAYMENT MODAL FOR BLOOD DIAMONDS */}
      <UPIPaymentModal 
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        pack={selectedPack || {
          tag: "DIAMOND_VAULT",
          name: "Blood Diamond Cache",
          price: "$2.49 / ₹199",
          amountInr: 199,
          amount: 199,
          type: "coins",
          coins: 2500,
          chips: 2500,
          bonus: "+500 Bonus 💎",
          badge: "RECOMMENDED",
          color: "border-[#00F0FF] text-[#00F0FF]"
        }}
      />

      {/* FULL AUDITION GACHA SCREEN (SCREENSHOT 5E911273) */}
      <AuditionGachaScreen
        isOpen={isGachaModalOpen}
        onClose={() => setIsGachaModalOpen(false)}
      />

    </div>
  );
}
