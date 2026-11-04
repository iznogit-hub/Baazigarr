"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HackerText } from "@/components/ui/hacker-text";
import { useGameStore } from "@/store/gameStore";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { Swords, Zap, FastForward, Coins, ShieldAlert } from "lucide-react";

interface MatchupSplashProps {
  userHandle: string;
  userAvatar: string;
  opponentHandle: string;
  opponentAvatar: string;
  onAnimationComplete: () => void;
}

export default function MatchupSplash({
  userHandle,
  userAvatar,
  opponentHandle,
  opponentAvatar,
  onAnimationComplete,
}: MatchupSplashProps) {
  const { play } = useSfx();
  const currentMatch = useGameStore((state) => state.currentMatch);
  const [loadProgress, setLoadProgress] = useState(0);

  const protocol = currentMatch?.gameState?.gameType || "ARENA_CLASH";
  const potTotal = currentMatch?.potTotal || 10000;

  useEffect(() => {
    play("hover");
    triggerHaptic("heavy");
    const duration = 2000;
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
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-between p-4 sm:p-6 select-none text-white font-mono overflow-hidden bg-[#070A10]">
      
      {/* Background Grid & Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(rgba(0,240,255,0.06)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] max-w-[700px] max-h-[700px] rounded-full blur-[160px] pointer-events-none bg-cyan-950/20" />

      {/* HEADER PROTOCOL BADGE */}
      <div className="text-center pt-4 sm:pt-6 z-10">
        <div className="flex items-center justify-center gap-2 mb-1.5">
          <Zap className="w-4 h-4 text-[#00F0FF] animate-pulse" />
          <span className="font-orbitron font-black text-[10px] tracking-[0.3em] uppercase text-[#00F0FF]">
            TACTICAL SECTOR ARENA // {protocol}
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black font-orbitron uppercase tracking-widest text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
          <HackerText text="SHOWDOWN PROTOCOL ENGAGED" />
        </h1>
        <p className="text-[10px] font-mono text-zinc-400 mt-1 uppercase tracking-widest">
          PREPARE FOR 60 FPS COMBAT ENCOUNTER
        </p>
      </div>

      {/* TALE OF THE TAPE — TACTICAL SLATE DUAL FIGHTER CARDS */}
      <div className="relative z-10 w-full max-w-4xl my-auto flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 py-2">
        
        {/* PLAYER (USER) */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 18 }}
          className="flex flex-col items-center text-center p-4 sm:p-6 w-full max-w-[280px] sm:max-w-xs bg-[#0C1017] border-2 border-cyan-500/50 shadow-[0_0_40px_rgba(0,240,255,0.2)] rounded-3xl"
          style={{
            clipPath: "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)"
          }}
        >
          {/* AVATAR FRAME */}
          <div className="relative w-32 h-32 sm:w-44 sm:h-44 mb-3 overflow-hidden rounded-2xl border-2 border-[#00F0FF] shadow-[0_0_25px_rgba(0,240,255,0.4)] bg-black/60">
            <img src={userAvatar || "/avatars/tourist.jpg"} alt="You" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-orbitron font-black uppercase text-[#00F0FF] tracking-widest bg-black/80 px-3 py-0.5 rounded-full border border-cyan-500/40">
              VANGUARD (YOU)
            </span>
          </div>

          <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-cyan-400">CHALLENGER OPERATIVE</span>
          <h3 className="text-lg sm:text-2xl font-black font-orbitron uppercase tracking-wider text-white truncate w-full mt-0.5">
            {userHandle}
          </h3>
        </motion.div>

        {/* VS EMBLEM */}
        <div className="flex flex-col items-center justify-center shrink-0 z-20 my-1 sm:my-0">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-red-900 to-rose-950 border-2 border-[#FF2A4D] flex items-center justify-center text-white shadow-[0_0_35px_rgba(255,42,77,0.7)] animate-pulse rounded-2xl rotate-45">
            <Swords className="w-8 h-8 text-[#FF2A4D] -rotate-45" />
          </div>
          <span className="text-xs font-black font-orbitron text-[#FF2A4D] uppercase tracking-widest mt-3 drop-shadow">
            VERSUS
          </span>
        </div>

        {/* OPPONENT BOSS */}
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 18 }}
          className="flex flex-col items-center text-center p-4 sm:p-6 w-full max-w-[280px] sm:max-w-xs bg-[#0C1017] border-2 border-red-500/50 shadow-[0_0_40px_rgba(255,42,77,0.2)] rounded-3xl"
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)"
          }}
        >
          {/* AVATAR FRAME */}
          <div className="relative w-32 h-32 sm:w-44 sm:h-44 mb-3 overflow-hidden rounded-2xl border-2 border-[#FF2A4D] shadow-[0_0_25px_rgba(255,42,77,0.4)] bg-black/60">
            <img src={opponentAvatar || "/agents/agent (1).jpg"} alt="Opponent" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-orbitron font-black uppercase text-[#FF2A4D] tracking-widest bg-black/80 px-3 py-0.5 rounded-full border border-red-500/40">
              TARGET BOSS
            </span>
          </div>

          <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-rose-400">SECTOR ADVERSARY</span>
          <h3 className="text-lg sm:text-2xl font-black font-orbitron uppercase tracking-wider text-white truncate w-full mt-0.5">
            {opponentHandle}
          </h3>
        </motion.div>
      </div>

      {/* POT BOUNTY BANNER */}
      <div className="relative z-10 bg-[#131923] border border-amber-500/40 px-6 py-2.5 rounded-2xl flex items-center gap-2 text-[#FCEE0A] font-orbitron text-xs font-black uppercase tracking-widest shadow-[0_0_20px_rgba(252,238,10,0.2)]">
        <Coins className="w-4 h-4 text-[#FCEE0A]" />
        <span>SECTOR BOUNTY: {potTotal.toLocaleString()} POPCOINS</span>
      </div>

      {/* LOADING BAR & TURBO START BUTTON */}
      <div className="relative z-10 w-full max-w-md pb-4 flex flex-col gap-2">
        <div className="flex justify-between text-zinc-400 font-mono text-[9px] uppercase tracking-widest">
          <span>ARENA SYNCING...</span>
          <span className="font-black text-[#00F0FF]">{Math.floor(loadProgress)}%</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden bg-black/80 border border-white/10 p-0.5">
          <div 
            className="h-full rounded-full transition-all bg-gradient-to-r from-blue-600 via-cyan-500 to-[#00F0FF] shadow-[0_0_12px_#00F0FF]" 
            style={{ width: `${loadProgress}%` }} 
          />
        </div>
        <button
          onClick={handleSkip}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00F0FF] via-cyan-400 to-blue-500 hover:brightness-110 active:scale-95 text-black font-black font-orbitron text-xs uppercase tracking-widest transition-all cursor-pointer shadow-[0_0_25px_rgba(0,240,255,0.6)] flex items-center justify-center gap-2"
        >
          <FastForward className="w-4 h-4" />
          <span>TURBO START // DIRECT ENTRY</span>
        </button>
      </div>
    </div>
  );
}
