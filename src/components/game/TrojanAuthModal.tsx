"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/context/auth-context";
import { Loader2, Swords, LogIn, Sparkles, Shield, Zap, Flame } from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";

interface TrojanAuthModalProps {
  onBypassComplete: () => void;
}

export const TrojanAuthModal = ({ onBypassComplete }: TrojanAuthModalProps) => {
  const { play } = useSfx();
  const { upgradeToSyndicate } = useAuth() as any;
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const handleGhostEntry = () => {
    play("click");
    triggerHaptic("heavy");
    setIsDecrypting(true);
    setTimeout(() => {
      onBypassComplete();
    }, 350);
  };

  const handleGoogleAuth = async () => {
    play("win");
    triggerHaptic("win");
    setIsAuthenticating(true);
    try {
      if (upgradeToSyndicate) {
        await upgradeToSyndicate();
      }
      if (typeof window !== "undefined") {
        window.location.href = "/dashboard";
      }
    } catch {
      setIsAuthenticating(false);
    } finally {
      setIsAuthenticating(false);
    }
  };

  return (
    <div className="absolute inset-0 z-[100] flex flex-col items-center justify-center p-4 text-white select-none font-mono">
      
      {/* 🌌 AMBIENT TACTICAL BACKDROP */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-[#07090E]">
        <div className="absolute top-[-10%] left-[20%] w-[650px] h-[650px] bg-[#00F0FF]/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[20%] w-[650px] h-[650px] bg-[#FF2A4D]/10 rounded-full blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(0,240,255,0.08)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      </div>

      {/* TACTICAL SLATE AUTH TERMINAL (MATCHING AAA REFS) */}
      <div 
        className="relative z-10 w-full max-w-sm sm:max-w-md bg-[#0C1017] border-2 border-cyan-500/40 p-6 sm:p-8 shadow-[0_0_60px_rgba(0,0,0,0.95)] flex flex-col items-center text-center backdrop-blur-xl"
        style={{
          clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))"
        }}
      >
        {/* Corner Neon Tech Brackets */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#00F0FF]" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#00F0FF]" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#00F0FF]" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#00F0FF]" />

        {/* Top Protocol Badges */}
        <div className="flex items-center gap-2 mb-3">
          <span className="px-2.5 py-0.5 rounded-full bg-red-950/80 border border-[#FF2A4D]/60 text-[#FF2A4D] font-mono font-black text-[9px] uppercase tracking-wider shadow-[0_0_10px_rgba(255,42,77,0.4)]">
            K-POP DEMON HUNTERS
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/80 border border-[#00F0FF]/60 text-[#00F0FF] font-mono font-black text-[9px] uppercase tracking-wider shadow-[0_0_10px_rgba(0,240,255,0.4)]">
            120 FPS SAKUGA
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-black font-orbitron uppercase tracking-wider text-white leading-none mb-1 drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
          MY DEMON IDOL
        </h1>
        <div className="text-[10px] font-orbitron font-bold text-[#FCEE0A] tracking-widest uppercase mb-4 drop-shadow-[0_0_10px_rgba(252,238,10,0.5)]">
          ARCANA CINEMATIC ARENA // V12.0
        </div>

        {/* Kai Mascot Sprite Preview with Tactical Ring */}
        <div className="relative my-2">
          <div className="w-28 h-28 sm:w-34 sm:h-34 rounded-2xl bg-black/60 border border-white/10 p-2 flex items-center justify-center relative shadow-[inset_0_0_20px_rgba(0,240,255,0.2)]">
            <img 
              src="/kaigif/kai_idle.gif" 
              alt="Kai The Fool" 
              className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(0,240,255,0.4)]" 
            />
          </div>
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#131923] border border-cyan-400 text-[#00F0FF] text-[8px] font-mono font-black uppercase tracking-widest whitespace-nowrap shadow-md">
            ARCANA 0 // VANGUARD KAI
          </div>
        </div>

        {/* Free Rookie Welcome Bounty Box */}
        <div className="w-full bg-[#131923] border border-amber-500/40 rounded-xl py-2 px-3 mb-5 mt-4 flex items-center justify-between text-[10px] font-mono shadow-[0_0_15px_rgba(252,238,10,0.15)]">
          <div className="flex items-center gap-1.5 text-slate-300">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>ROOKIE GRANT:</span>
          </div>
          <span className="font-black font-orbitron text-[#FCEE0A] drop-shadow">
            +50,000 SOUL SLAG
          </span>
        </div>

        {/* Action Buttons */}
        <div className="w-full space-y-3">
          {/* Instant Guest Free Access Button */}
          <button
            onClick={handleGhostEntry}
            disabled={isAuthenticating || isDecrypting}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#00F0FF] via-cyan-400 to-blue-500 hover:brightness-110 active:scale-95 text-black font-black font-orbitron text-xs sm:text-sm uppercase tracking-widest shadow-[0_0_25px_rgba(0,240,255,0.6)] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {isDecrypting ? (
              <Loader2 className="animate-spin w-4 h-4" />
            ) : (
              <>
                <Swords className="w-4 h-4" />
                <span>INSTANT CLASH (FREE ENTRY)</span>
              </>
            )}
          </button>

          {/* Google Account Bind */}
          <button
            onClick={handleGoogleAuth}
            disabled={isAuthenticating || isDecrypting}
            className="w-full py-3 rounded-xl bg-[#131923] hover:bg-[#1C2536] text-white border border-white/20 font-bold font-orbitron text-xs uppercase tracking-wider shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {isAuthenticating ? (
              <Loader2 className="animate-spin w-4 h-4" />
            ) : (
              <>
                <LogIn className="w-4 h-4 text-[#00F0FF]" />
                <span>BIND SYNDICATE ID WITH GOOGLE</span>
              </>
            )}
          </button>
        </div>

        <div className="text-[8px] font-mono text-zinc-400 mt-4 tracking-widest uppercase">
          120 FPS POTATO TO 1080P SAKUGA • ZERO PAYWALLS • 100% FREE FLOW
        </div>
      </div>

    </div>
  );
};
