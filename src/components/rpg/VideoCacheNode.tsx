"use client";

import React, { useEffect, useRef, useState, forwardRef, useImperativeHandle } from "react";
import { triggerHaptic } from "@/lib/haptics";

export interface VideoCacheNodeRef {
  playShockwave: (onComplete?: () => void) => void;
  playStaggerHit: (onComplete?: () => void) => void;
  stopAll: () => void;
}

interface VideoCacheNodeProps {
  className?: string;
  onClimaxEnd?: () => void;
}

/**
 * MY DEMON IDOL: IRON LEGACY — MP4 Pre-Warming Protocol (Zero-Buffering Video Node)
 * Pre-mounts 1080p Sakuga MP4s silently in the background on match start.
 * Snaps to full opacity with 0ms buffering when Overdrive or heavy hit triggers.
 */
export const VideoCacheNode = forwardRef<VideoCacheNodeRef, VideoCacheNodeProps>(
  ({ className = "", onClimaxEnd }, ref) => {
    const shockwaveRef = useRef<HTMLVideoElement | null>(null);
    const staggerRef = useRef<HTMLVideoElement | null>(null);

    const [activeVideo, setActiveVideo] = useState<"NONE" | "SHOCKWAVE" | "STAGGER">("NONE");
    const [isBlackFlash, setIsBlackFlash] = useState(false);

    // Imperative API for instant QTE / Overdrive cutscene triggers
    useImperativeHandle(ref, () => ({
      playShockwave: (onComplete) => {
        triggerHaptic("heavy");
        setActiveVideo("SHOCKWAVE");
        setIsBlackFlash(true);

        // Black Flash 120ms inversion
        setTimeout(() => {
          setIsBlackFlash(false);
          triggerHaptic("win");
        }, 140);

        if (shockwaveRef.current) {
          shockwaveRef.current.currentTime = 0;
          shockwaveRef.current.muted = false;
          shockwaveRef.current.play().catch(() => {});
        }

        // Auto dismiss after 2.6 seconds
        setTimeout(() => {
          setActiveVideo("NONE");
          if (shockwaveRef.current) {
            shockwaveRef.current.muted = true;
          }
          if (onComplete) onComplete();
          if (onClimaxEnd) onClimaxEnd();
        }, 2600);
      },

      playStaggerHit: (onComplete) => {
        triggerHaptic("heavy");
        setActiveVideo("STAGGER");

        if (staggerRef.current) {
          staggerRef.current.currentTime = 0;
          staggerRef.current.muted = false;
          staggerRef.current.play().catch(() => {});
        }

        setTimeout(() => {
          setActiveVideo("NONE");
          if (staggerRef.current) {
            staggerRef.current.muted = true;
          }
          if (onComplete) onComplete();
        }, 1400);
      },

      stopAll: () => {
        setActiveVideo("NONE");
        setIsBlackFlash(false);
        if (shockwaveRef.current) shockwaveRef.current.muted = true;
        if (staggerRef.current) staggerRef.current.muted = true;
      },
    }));

    const isVisible = activeVideo !== "NONE";

    return (
      <div
        className={`pointer-events-none transition-all duration-100 ${
          isBlackFlash ? "filter invert contrast-200" : ""
        } ${className}`}
      >
        {/* ========================================================
            1. SHOCKWAVE FINISHER (b8419c3f) — PRE-WARMED ON MOUNT
           ======================================================== */}
        <video
          ref={shockwaveRef}
          playsInline
          muted
          loop={activeVideo !== "SHOCKWAVE"}
          autoPlay
          preload="auto"
          className={`object-cover transition-opacity duration-200 ${
            activeVideo === "SHOCKWAVE"
              ? "fixed inset-0 w-full h-full z-[9999] opacity-100 mix-blend-screen bg-black"
              : "fixed -top-full -left-full w-1 h-1 opacity-[0.001] z-[-1]"
          }`}
        >
          <source src="/kaivid/kai_domain_1080p.mp4" media="(min-width: 768px)" type="video/mp4" />
          <source src="/kaivid/kai_domain_1080p.mp4" type="video/mp4" />
        </video>

        {/* ========================================================
            2. STAGGER HIT REACTION (6b87cee3) — PRE-WARMED ON MOUNT
           ======================================================== */}
        <video
          ref={staggerRef}
          playsInline
          muted
          loop={activeVideo !== "STAGGER"}
          autoPlay
          preload="auto"
          className={`object-cover transition-opacity duration-200 ${
            activeVideo === "STAGGER"
              ? "fixed inset-0 w-full h-full z-[9998] opacity-100 mix-blend-screen bg-black"
              : "fixed -top-full -left-full w-1 h-1 opacity-[0.001] z-[-1]"
          }`}
        >
          <source src="/kaivid/kai_hit_1080p.mp4" media="(min-width: 768px)" type="video/mp4" />
          <source src="/kaivid/kai_hit_720p.mp4" type="video/mp4" />
        </video>

        {/* DOMAIN EXPANSION LETTERBOX FRAME OVERLAY */}
        {isVisible && (
          <div className="fixed inset-0 z-[10000] pointer-events-none flex flex-col justify-between p-4 sm:p-8">
            <div className="w-full flex justify-between items-center text-xs font-mono font-black text-[#FCEE0A] tracking-[0.3em] uppercase animate-pulse">
              <span>DOMAIN EXPANSION // OVERDRIVE 100%</span>
              <span>KAI: ARCANA 0</span>
            </div>
            <div className="w-full flex justify-between items-center text-[10px] font-mono text-white/50 tracking-widest uppercase">
              <span>STATUS: REALITY WARP ACTIVE</span>
              <span>[CRITICAL IMPACT]</span>
            </div>
          </div>
        )}
      </div>
    );
  }
);

VideoCacheNode.displayName = "VideoCacheNode";
