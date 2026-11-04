"use client";

import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "@/lib/context/auth-context";
import { Loader2, Swords, LogIn, Sparkles, Shield, Zap, Flame, Volume2, VolumeX } from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { MediaDirector } from "@/lib/media/MediaDirector";
import { usePerformance } from "@/lib/performance/PerformanceContext";

interface TrojanAuthModalProps {
  onBypassComplete: () => void;
}

export const TrojanAuthModal = ({ onBypassComplete }: TrojanAuthModalProps) => {
  const { play } = useSfx();
  const { upgradeToSyndicate } = useAuth() as any;
  const { isPotato, toggleMode } = usePerformance();
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Single-active video lifecycle with MediaDirector
  useEffect(() => {
    const video = videoRef.current;
    if (video && !isPotato) {
      const unregister = MediaDirector.register(video);
      video.play().catch(() => {});
      return () => {
        unregister();
      };
    }
  }, [isPotato]);

  const handleGhostEntry = () => {
    play("click");
    triggerHaptic("heavy");
    setIsDecrypting(true);
    MediaDirector.stopAll();
    setTimeout(() => {
      onBypassComplete();
    }, 350);
  };

  const handleGoogleAuth = async () => {
    play("win");
    triggerHaptic("win");
    setIsAuthenticating(true);
    MediaDirector.stopAll();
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

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
    triggerHaptic("tap");
    play("click");
  };

  return (
    <div className="fixed inset-0 z-[100] w-full h-[100dvh] flex flex-col justify-between overflow-hidden bg-black text-white select-none font-mono">
      
      {/* =========================================================================
          1. 9:16 FULL-SCREEN 1080P MP4 CINEMATIC BACKGROUND
          ========================================================================= */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none z-0 bg-[#070A10]">
        <div className="relative w-full h-full max-w-[560px] aspect-[9/16] overflow-hidden flex items-center justify-center">
          {!isPotato ? (
            <video
              ref={videoRef}
              src="/kaivid/kai_idle_1080p.mp4"
              autoPlay
              loop
              muted={isMuted}
              playsInline
              preload="auto"
              className="w-full h-full object-cover brightness-105 contrast-105 scale-105 transition-transform duration-1000"
            />
          ) : (
            <img
              src="/avatars/tourist.jpg"
              alt="Kai The Fool"
              className="w-full h-full object-cover brightness-90"
            />
          )}

          {/* Cinematic Vignette Overlays for Maximum Legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#070A10] via-transparent to-[#070A10]/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070A10]/80 via-transparent to-[#070A10]/80" />
          <div className="absolute inset-0 bg-[radial-gradient(rgba(0,240,255,0.06)_1px,transparent_1px)] [background-size:24px_24px]" />
        </div>
      </div>

      {/* =========================================================================
          2. TOP TACTICAL NAVIGATION BAR (FULL SCREEN HUD)
          ========================================================================= */}
      <div className="relative z-20 w-full px-4 sm:px-6 pt-4 sm:pt-6 flex items-center justify-between">
        {/* Left Protocol Title */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-cyan-500/30 backdrop-blur-md shadow-lg">
          <div className="w-2.5 h-2.5 rounded-full bg-[#00F0FF] animate-ping" />
          <span className="font-orbitron font-black text-[10px] sm:text-xs tracking-widest text-[#00F0FF] uppercase">
            MY DEMON IDOL
          </span>
          <span className="text-[9px] text-zinc-400 font-bold border-l border-white/20 pl-2">
            ARCANA 0
          </span>
        </div>

        {/* Right Controls: Audio + Potato Toggle */}
        <div className="flex items-center gap-2">
          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className="w-8 h-8 rounded-full bg-black/60 border border-white/20 text-zinc-300 hover:text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-md"
            title={isMuted ? "Unmute Cinematic" : "Mute Cinematic"}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 text-zinc-400" /> : <Volume2 className="w-3.5 h-3.5 text-[#00F0FF]" />}
          </button>

          {/* Sakuga HD vs Potato Toggle */}
          <button
            onClick={() => {
              play("click");
              triggerHaptic("tap");
              toggleMode();
            }}
            className="px-3 py-1.5 rounded-full bg-black/60 border border-cyan-500/40 text-[9px] font-orbitron font-black text-cyan-300 hover:border-cyan-300 transition-all flex items-center gap-1.5 cursor-pointer backdrop-blur-md shadow-lg"
          >
            <Zap className="w-3 h-3 text-[#FCEE0A]" />
            <span>{isPotato ? "POTATO 2D" : "SAKUGA 1080P"}</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          3. CENTER FLOATING CHARACTER RETICLE & BADGE
          ========================================================================= */}
      <div className="relative z-10 flex flex-col items-center justify-center pointer-events-none my-auto px-4">
        <div className="px-4 py-1 rounded-full bg-black/75 border border-cyan-400/80 text-[10px] sm:text-xs font-orbitron font-black text-[#00F0FF] uppercase tracking-widest backdrop-blur-md shadow-[0_0_20px_rgba(0,240,255,0.5)]">
          ✦ VANGUARD KAI // THE FOOL ✦
        </div>
        <div className="text-[9px] sm:text-[10px] text-zinc-300 font-bold uppercase tracking-widest mt-1.5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
          DUAL OBSIDIAN BLADES • CP 84,200 • 1080P DOMAIN EXPANSION
        </div>
      </div>

      {/* =========================================================================
          4. BOTTOM TACTICAL ENTRY DOCK (MATCHING SCREENSHOT REF STYLE)
          ========================================================================= */}
      <div className="relative z-20 w-full max-w-md mx-auto p-3 sm:p-5 pb-6 sm:pb-8 flex flex-col items-center">
        
        {/* Chamfered Tactical Slate Card */}
        <div
          className="w-full bg-[#0C1017]/95 border-2 border-cyan-500/40 p-4 sm:p-6 rounded-3xl backdrop-blur-xl shadow-[0_0_60px_rgba(0,0,0,0.95)] flex flex-col items-center text-center"
          style={{
            clipPath: "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))"
          }}
        >
          {/* Rookie Grant Banner */}
          <div className="w-full bg-[#131923] border border-amber-500/40 rounded-xl py-2 px-3 mb-3 sm:mb-4 flex items-center justify-between text-[10px] font-mono shadow-[0_0_15px_rgba(252,238,10,0.15)]">
            <div className="flex items-center gap-1.5 text-slate-300">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>ROOKIE GRANT:</span>
            </div>
            <span className="font-black font-orbitron text-[#FCEE0A] drop-shadow">
              +50,000 SOUL SLAG
            </span>
          </div>

          {/* Action Buttons */}
          <div className="w-full space-y-2.5">
            {/* Primary Guest Instant Clash */}
            <button
              onClick={handleGhostEntry}
              disabled={isAuthenticating || isDecrypting}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#00F0FF] via-cyan-400 to-blue-500 hover:brightness-110 active:scale-95 text-black font-black font-orbitron text-xs sm:text-sm uppercase tracking-widest shadow-[0_0_30px_rgba(0,240,255,0.7)] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isDecrypting ? (
                <Loader2 className="animate-spin w-4 h-4" />
              ) : (
                <>
                  <Swords className="w-4 h-4" />
                  <span>INSTANT CLASH // FREE GUEST ACCESS</span>
                </>
              )}
            </button>

            {/* Secondary Google Bind */}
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

          {/* Bottom Trust & Netcode Badge */}
          <div className="text-[8px] font-mono text-zinc-400 mt-3 tracking-widest uppercase">
            ZERO PAYWALLS • 100% UNBLOCKED FREE FLOW • 60 FPS PWA
          </div>
        </div>

      </div>

    </div>
  );
};
