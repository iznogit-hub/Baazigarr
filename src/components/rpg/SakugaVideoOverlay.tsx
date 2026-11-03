"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SakugaOverlayState } from "@/lib/rpg/rpg-combat-types";
import { DOMAIN_SAKUGA_VIDEOS } from "@/lib/rpg/assets-manifest";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";

interface SakugaVideoOverlayProps {
  sakuga: SakugaOverlayState | null;
  onDismiss: () => void;
}

export function SakugaVideoOverlay({ sakuga, onDismiss }: SakugaVideoOverlayProps) {
  const { play } = useSfx();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isBlackFlash, setIsBlackFlash] = useState(false);

  useEffect(() => {
    if (!sakuga) {
      setVideoFailed(false);
      setIsBlackFlash(false);
      return;
    }

    triggerHaptic("heavy");
    play("win");

    // Trigger Screen Inversion (Black Flash) at midpoint
    const blackFlashTimer = setTimeout(() => {
      setIsBlackFlash(true);
      triggerHaptic("win");
      setTimeout(() => setIsBlackFlash(false), 200);
    }, Math.floor((sakuga.durationMs || 3000) * 0.45));

    // Auto dismiss
    const dismissTimer = setTimeout(() => {
      onDismiss();
    }, sakuga.durationMs || 3500);

    return () => {
      clearTimeout(blackFlashTimer);
      clearTimeout(dismissTimer);
    };
  }, [sakuga, onDismiss, play]);

  if (!sakuga) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onDismiss}
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center p-4 cursor-pointer select-none transition-all duration-150 ${
          isBlackFlash 
            ? "bg-white invert contrast-200" 
            : "bg-black/92 backdrop-blur-2xl"
        }`}
      >
        {/* CINEMATIC LETTERBOX FRAME */}
        <div className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden border-2 border-[#FFB6CC] shadow-[0_0_100px_rgba(255,182,204,0.45)] bg-[#0c040d] flex items-center justify-center">
          
          {/* HARDWARE-ACCELERATED VIDEO LAYER */}
          {!videoFailed ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              onError={() => setVideoFailed(true)}
              className="absolute inset-0 w-full h-full object-cover z-10 mix-blend-screen pointer-events-none"
            >
              {/* Dual-Tier Codec Sniffing for Transparent Alpha Videos */}
              <source src={`/sakuga/hevc/${sakuga.videoType}.mp4`} type='video/mp4; codecs="hvc1"' />
              <source src={`/sakuga/webm/${sakuga.videoType}.webm`} type='video/webm; codecs="vp9"' />
            </video>
          ) : null}

          {/* DYNAMIC SHADER FALLBACK (Renders Studio-Quality FX if Local Video File is Pending) */}
          <div className={`absolute inset-0 transition-all ${
            sakuga.videoType === "water_deluge" 
              ? "bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-600/40 via-blue-950/70 to-black animate-pulse" :
            sakuga.videoType === "limit_break_21"
              ? "bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/40 via-rose-950/80 to-black" :
            sakuga.videoType === "strangulation_recoil"
              ? "bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-800/50 via-neutral-950 to-rose-950" :
            sakuga.videoType === "energy_beam"
              ? "bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal-500/40 via-emerald-950/80 to-black" :
              "bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-rose-600/40 via-red-950/80 to-black"
          }`} />

          {/* SAKUGA SPEED LINES */}
          <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_40%,rgba(0,0,0,0.8)_100%)] z-20 pointer-events-none" />

          {/* SAKUGA CINEMATIC TYPOGRAPHY */}
          <div className="relative z-30 text-center space-y-3 px-6 max-w-2xl">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFB6CC]/20 border border-[#FFB6CC] text-[#FFB6CC] text-xs font-mono font-black tracking-widest uppercase"
            >
              <span>⚡ SAKUGA STUDIO EXECUTION</span>
            </motion.div>

            <motion.h1
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FFB6CC] to-rose-400 uppercase tracking-tighter drop-shadow-[0_0_35px_rgba(255,182,204,0.9)]"
            >
              {sakuga.title}
            </motion.h1>

            <motion.p
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xs sm:text-sm text-rose-200 font-mono font-bold tracking-wider"
            >
              {sakuga.subtitle}
            </motion.p>

            <div className="text-[10px] font-mono text-white/40 pt-4">
              [TAP TO DISMISS]
            </div>
          </div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}
