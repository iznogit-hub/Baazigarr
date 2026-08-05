"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HackerText } from "@/components/ui/hacker-text";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useGameStore } from "@/store/gameStore";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { Swords, Crown, Zap, FastForward, ShieldAlert, Coins } from "lucide-react";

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
    <div className="fixed inset-0 z-[200] bg-[#030306] flex flex-col items-center justify-between p-6 select-none text-white font-sans overflow-hidden">
      
      {/* Background Cybernetic Grid & Neon Spotlight */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.04)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] max-w-[700px] max-h-[700px] bg-cyan-900/15 rounded-full blur-[140px] pointer-events-none" />

      {/* HEADER PROTOCOL BADGE */}
      <div className="text-center pt-8 z-10">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Zap size={14} className="text-cyan-400 animate-pulse" />
          <span className="text-cyan-400 font-mono text-[10px] tracking-[0.4em] uppercase">
            PROTOCOL INITIALIZED // {protocol}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-widest font-orbitron text-white">
          <HackerText text="ARENA_SHOWDOWN" />
        </h1>
      </div>

      {/* TALE OF THE TAPE VERSUS CARDS */}
      <div className="relative z-10 w-full max-w-3xl my-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* PLAYER 1 (USER) */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 20 }}
          className="flex flex-col items-center sm:items-start text-center sm:text-left bg-black/80 border-2 border-cyan-500/50 p-6 shadow-[0_0_35px_rgba(6,182,212,0.2)] w-full sm:w-64 [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]"
        >
          <div className="w-24 h-24 sm:w-28 sm:h-28 border-2 border-cyan-400 bg-black mb-4 overflow-hidden [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)] shadow-lg">
            <img src={userAvatar} alt="You" className="w-full h-full object-cover grayscale contrast-125" />
          </div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-bold">OPERATIVE (YOU)</span>
          <h3 className="text-xl font-black uppercase tracking-wider text-white font-orbitron truncate w-full">
            {userHandle}
          </h3>
        </motion.div>

        {/* VS SHIELD BADGE */}
        <div className="flex flex-col items-center justify-center shrink-0 my-2 sm:my-0">
          <div className="w-14 h-14 bg-red-950 border-2 border-red-500 flex items-center justify-center text-white shadow-[0_0_25px_rgba(239,68,68,0.5)] animate-pulse [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]">
            <Swords size={24} className="text-red-500" />
          </div>
          <span className="text-[10px] font-mono text-red-500 uppercase font-black tracking-widest mt-2">VERSUS</span>
        </div>

        {/* PLAYER 2 (OPPONENT AGENT) */}
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 20 }}
          className="flex flex-col items-center sm:items-end text-center sm:text-right bg-black/80 border-2 border-purple-500/50 p-6 shadow-[0_0_35px_rgba(168,85,247,0.2)] w-full sm:w-64 [clip-path:polygon(0_0,100%_0,100%_100%,16px_100%,0_calc(100%-16px))]"
        >
          <div className="w-24 h-24 sm:w-28 sm:h-28 border-2 border-purple-400 bg-black mb-4 overflow-hidden [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)] shadow-lg">
            <img src={opponentAvatar} alt="Opponent" className="w-full h-full object-cover grayscale contrast-125" />
          </div>
          <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest font-bold">TARGET AGENT</span>
          <h3 className="text-xl font-black uppercase tracking-wider text-white font-orbitron truncate w-full">
            {opponentHandle}
          </h3>
        </motion.div>

      </div>

      {/* POT STAKE BANNER */}
      <div className="relative z-10 bg-yellow-500/10 border border-yellow-500/40 px-6 py-2 flex items-center gap-2 text-yellow-400 font-mono text-xs font-bold uppercase tracking-widest [clip-path:polygon(10px_0,100%_0,calc(100%-10px)_100%,0_100%)]">
        <Coins size={16} /> POT STAKE: {potTotal.toLocaleString()} POPCOINS
      </div>

      {/* HARDWARE LOADING BAR & FAST FORWARD */}
      <div className="relative z-10 w-full max-w-md pb-6 flex flex-col gap-3">
        <div className="flex justify-between text-neutral-500 font-mono text-[9px] uppercase tracking-widest">
          <span>ALLOCATING ARENA MEMORY</span>
          <span className="text-cyan-400 font-bold">{Math.floor(loadProgress)}%</span>
        </div>
        <Progress value={loadProgress} className="h-2 [&>div]:bg-cyan-400" />

        <Button
          onClick={handleSkip}
          variant="outline"
          className="w-full border-cyan-500/40 text-cyan-400 hover:bg-cyan-950/40 hover:text-white font-black text-xs uppercase tracking-widest rounded-none h-11 mt-1"
        >
          <FastForward size={14} className="mr-2" /> ENTER ARENA NOW
        </Button>
      </div>
    </div>
  );
}