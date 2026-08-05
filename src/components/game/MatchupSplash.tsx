"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HackerText } from "@/components/ui/hacker-text";
import { useGameStore } from "@/store/gameStore";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { Swords, Zap, FastForward, Coins } from "lucide-react";

const PK = "#FFB6CC";
const PK_BORDER = "rgba(255,182,204,0.30)";
const PK_FAINT = "rgba(255,182,204,0.06)";

interface MatchupSplashProps {
  userHandle: string;
  userAvatar: string;
  opponentHandle: string;
  opponentAvatar: string;
  onAnimationComplete: () => void;
}

export default function MatchupSplash({
  userHandle, userAvatar, opponentHandle, opponentAvatar, onAnimationComplete
}: MatchupSplashProps) {
  const { play } = useSfx();
  const currentMatch = useGameStore((state) => state.currentMatch);
  const [loadProgress, setLoadProgress] = useState(0);

  const protocol = currentMatch?.gameState?.gameType || "TEEN_PATTI";
  const potTotal = currentMatch?.potTotal || 10000;

  useEffect(() => {
    play("hover");
    triggerHaptic("heavy");
    const duration = 2200;
    const interval = 40;
    const steps = duration / interval;
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      setLoadProgress((currentStep / steps) * 100);
      if (currentStep >= steps) {
        clearInterval(timer);
        play("win");
        triggerHaptic("win");
        onAnimationComplete();
      }
    }, interval);
    return () => clearInterval(timer);
  }, [onAnimationComplete, play]);

  const handleSkip = () => {
    play("click");
    triggerHaptic("tap");
    onAnimationComplete();
  };

  return (
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-between p-4 sm:p-6 select-none text-white font-sans overflow-hidden bg-[#080508]">
      
      {/* Background Grid & Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(255,182,204,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,182,204,0.03) 1px,transparent 1px)`,
        backgroundSize: "36px 36px"
      }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] max-w-[700px] max-h-[700px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: PK_FAINT }} />

      {/* HEADER PROTOCOL BADGE (HINGLISH) */}
      <div className="text-center pt-4 sm:pt-8 z-10">
        <div className="flex items-center justify-center gap-2 mb-1.5">
          <Zap size={14} className="animate-pulse" style={{ color: PK }} />
          <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-[#FFB6CC]">
            TAKEEAAUT ARENA // {protocol}
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-widest text-white">
          <HackerText text="AA GAYA ASLI SHOWDOWN!" />
        </h1>
        <p className="text-[10px] font-mono text-[#8a7076] mt-1 uppercase tracking-widest">
          Tayyar ho jao, high-stakes pot lagne wala hai!
        </p>
      </div>

      {/* TALE OF THE TAPE — BIGGER RESPONSIVE FRAMES FOR VERTICAL MOBILE SCREENS */}
      <div className="relative z-10 w-full max-w-4xl my-auto flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 py-4">
        
        {/* PLAYER (USER) */}
        <motion.div 
          initial={{ x: -120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 18 }}
          className="flex flex-col items-center text-center p-4 sm:p-6 w-full max-w-[280px] sm:max-w-xs bg-[#0d0b0e]/95 border border-[#FFB6CC]/30 shadow-[0_0_40px_rgba(255,182,204,0.15)] [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]"
        >
          {/* BIGGER AVATAR FRAME */}
          <div className="relative w-32 h-32 sm:w-44 sm:h-44 md:w-52 md:h-52 mb-3 overflow-hidden border-2 border-[#FFB6CC] shadow-[0_0_30px_rgba(255,182,204,0.3)] [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)] group">
            <img src={userAvatar || "/avatars/1.jpg"} alt="Aap" className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-mono font-black uppercase text-[#FFB6CC] tracking-widest bg-[#080508]/80 px-2.5 py-0.5 border border-[#FFB6CC]/30">
              AAP (YOU)
            </span>
          </div>

          <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#FFB6CC]">CHALLENGER OPERATIVE</span>
          <h3 className="text-lg sm:text-2xl font-black uppercase tracking-wider text-white truncate w-full mt-0.5">
            {userHandle}
          </h3>
        </motion.div>

        {/* VS SHIELD */}
        <div className="flex flex-col items-center justify-center shrink-0 z-20 my-1 sm:my-0">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-950 border-2 border-red-500 flex items-center justify-center text-white shadow-[0_0_35px_rgba(239,68,68,0.6)] animate-pulse [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]">
            <Swords size={32} className="text-red-500" />
          </div>
          <span className="text-xs font-mono text-red-500 uppercase font-black tracking-widest mt-2">VERSUS</span>
        </div>

        {/* OPPONENT AGENT */}
        <motion.div 
          initial={{ x: 120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 18 }}
          className="flex flex-col items-center text-center p-4 sm:p-6 w-full max-w-[280px] sm:max-w-xs bg-[#0d0b0e]/95 border border-[#FFB6CC]/30 shadow-[0_0_40px_rgba(255,182,204,0.15)] [clip-path:polygon(0_0,100%_0,100%_100%,20px_100%,0_calc(100%-20px))]"
        >
          {/* BIGGER AVATAR FRAME */}
          <div className="relative w-32 h-32 sm:w-44 sm:h-44 md:w-52 md:h-52 mb-3 overflow-hidden border-2 border-[#FFB6CC] shadow-[0_0_30px_rgba(255,182,204,0.3)] [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)] group">
            <img src={opponentAvatar || "/agents/agent (1).jpg"} alt="Opponent" className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-mono font-black uppercase text-[#FFB6CC] tracking-widest bg-[#080508]/80 px-2.5 py-0.5 border border-[#FFB6CC]/30">
              TARGET BOSS
            </span>
          </div>

          <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#FFB6CC]">OPPONENT AGENT</span>
          <h3 className="text-lg sm:text-2xl font-black uppercase tracking-wider text-white truncate w-full mt-0.5">
            {opponentHandle}
          </h3>
        </motion.div>
      </div>

      {/* POT STAKE BANNER (HINGLISH) */}
      <div className="relative z-10 bg-[#1a1214] border border-[#FFB6CC]/35 px-6 py-2.5 flex items-center gap-2 text-[#FFB6CC] font-mono text-xs font-bold uppercase tracking-widest [clip-path:polygon(10px_0,100%_0,calc(100%-10px)_100%,0_100%)] shadow-[0_0_20px_rgba(255,182,204,0.15)]">
        <Coins size={16} /> TOTAL POT STAKE: {potTotal.toLocaleString()} POPCOINS
      </div>

      {/* LOADING BAR & QUICK START BUTTON (HINGLISH) */}
      <div className="relative z-10 w-full max-w-md pb-4 flex flex-col gap-2.5">
        <div className="flex justify-between text-[#8a7076] font-mono text-[9px] uppercase tracking-widest">
          <span>ARENA INITIALIZING...</span>
          <span className="font-bold text-[#FFB6CC]">{Math.floor(loadProgress)}%</span>
        </div>
        <div className="h-2 overflow-hidden bg-[#1a1214] border border-[#FFB6CC]/20">
          <div className="h-full transition-all" style={{ width: `${loadProgress}%`, background: "linear-gradient(to right, #c9839a, #FFB6CC)", boxShadow: "0 0 10px rgba(255,182,204,0.7)" }} />
        </div>
        <button
          onClick={handleSkip}
          className="w-full h-11 border border-[#FFB6CC]/40 text-[#FFB6CC] bg-[#FFB6CC]/10 hover:bg-[#FFB6CC]/20 font-black text-xs uppercase tracking-widest rounded-none mt-1 transition-all cursor-pointer shadow-[0_0_15px_rgba(255,182,204,0.2)]"
        >
          <FastForward size={14} className="mr-2 inline" /> TURBO START // DIRECT ENTRY
        </button>
      </div>
    </div>
  );
}