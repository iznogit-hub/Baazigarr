"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/context/auth-context";
import { Loader2, Swords, ShieldAlert, LogIn, Sparkles, Volume2 } from "lucide-react";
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
    <div className="absolute inset-0 z-[100] flex flex-col items-center justify-center p-4 text-white select-none">
      
      {/* 🌌 CINEMATIC BACKDROP */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[#0C0D12]" />
        <div className="absolute top-[-10%] left-[20%] w-[650px] h-[650px] bg-[#FCEE0A]/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[20%] w-[650px] h-[650px] bg-[#FF2A4D]/10 rounded-full blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      </div>

      {/* ARCADE TITLE & AUTH CARD */}
      <div 
        className="relative z-10 w-full max-w-sm sm:max-w-md bg-[#10121A] border-2 border-black p-6 sm:p-7 shadow-[8px_8px_0px_#000] flex flex-col items-center text-center"
        style={{
          clipPath: "polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px))"
        }}
      >
        {/* Title Badges */}
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-0.5 bg-[#FF2A4D] text-white font-mono font-black text-[8px] uppercase border border-black shadow-[1px_1px_0px_#000]">
            K-POP DEMON HUNTERS
          </span>
          <span className="px-2 py-0.5 bg-[#00F0FF] text-black font-mono font-black text-[8px] uppercase border border-black shadow-[1px_1px_0px_#000]">
            128 BPM
          </span>
        </div>

        {/* Game Title */}
        <h1 className="text-2xl sm:text-3xl font-mono font-black uppercase tracking-tight text-white leading-none mb-1">
          MY DEMON IDOL
        </h1>
        <div className="text-[10px] font-mono font-black text-[#FCEE0A] tracking-widest uppercase mb-4">
          IRON LEGACY // V11.0
        </div>

        {/* Kai Mascot Sprite Preview */}
        <div className="relative my-1">
          <div className="w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
            <img 
              src="/kaigif/kai_idle.gif" 
              alt="Kai The Fool" 
              className="w-full h-full object-contain filter drop-shadow-[0_4px_15px_rgba(252,238,10,0.3)]" 
            />
          </div>
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.2 bg-black border border-black text-[#00F0FF] text-[8px] font-mono font-bold whitespace-nowrap">
            VANGUARD KAI (ARCANA 0)
          </div>
        </div>

        {/* Bonus Pill */}
        <div className="w-full bg-[#14161F] border border-black py-1.5 px-3 mb-5 mt-3 flex items-center justify-between text-[10px] font-mono">
          <span className="text-zinc-400">RECRUIT BONUS:</span>
          <span className="font-black text-[#FCEE0A]">+50,000 SOUL SLAG</span>
        </div>

        {/* Action Buttons */}
        <div className="w-full space-y-2.5">
          {/* Instant Guest Overwatch Button */}
          <button
            onClick={handleGhostEntry}
            disabled={isAuthenticating || isDecrypting}
            className="w-full py-3 bg-[#FCEE0A] hover:bg-yellow-300 text-black border-2 border-black font-mono font-black text-xs uppercase tracking-wider shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
          >
            {isDecrypting ? (
              <Loader2 className="animate-spin" size={16} />
            ) : (
              <>
                <Swords size={16} />
                <span>INSTANT CLASH (GUEST ENTRY)</span>
              </>
            )}
          </button>

          {/* Google Account Bind */}
          <button
            onClick={handleGoogleAuth}
            disabled={isAuthenticating || isDecrypting}
            className="w-full py-2.5 bg-[#14161F] hover:bg-[#1B1E2B] text-white border-2 border-black font-mono font-bold text-xs uppercase tracking-wider shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
          >
            {isAuthenticating ? (
              <Loader2 className="animate-spin" size={16} />
            ) : (
              <>
                <LogIn size={15} className="text-[#00F0FF]" />
                <span>BIND HUNTER ID WITH GOOGLE</span>
              </>
            )}
          </button>
        </div>

        <div className="text-[8px] font-mono text-zinc-500 mt-4 tracking-wider">
          ZERO-LATENCY 60 FPS PWA • 1080P DOMAIN EXPANSION ENGINE
        </div>
      </div>

    </div>
  );
};
