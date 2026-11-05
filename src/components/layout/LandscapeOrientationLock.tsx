"use client";

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { RotateCw, Maximize2 } from "lucide-react";

interface LandscapeOrientationLockProps {
  children: React.ReactNode;
}

export function LandscapeOrientationLock({ children }: LandscapeOrientationLockProps) {
  const [isPortrait, setIsPortrait] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const checkOrientation = useCallback(() => {
    if (typeof window === "undefined") return;
    // Check orientation via matchMedia and dimensions
    const isPortraitMedia = window.matchMedia("(orientation: portrait)").matches;
    const isNarrow = window.innerWidth < window.innerHeight;
    setIsPortrait(isPortraitMedia || isNarrow);
  }, []);

  useEffect(() => {
    setIsMounted(true);
    checkOrientation();

    const handleResize = () => checkOrientation();
    const handleOrientationChange = () => {
      // Small timeout to allow dimension changes to take effect
      setTimeout(checkOrientation, 150);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleOrientationChange);

    // Attempt to lock landscape if supported by Screen Orientation API
    if (typeof screen !== "undefined" && "orientation" in screen && "lock" in screen.orientation) {
      (screen.orientation as any).lock("landscape").catch(() => {
        // Expected to fail without prior user gesture in most modern browsers
      });
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleOrientationChange);
    };
  }, [checkOrientation]);

  const requestFullscreenAndLock = async () => {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
      if (typeof screen !== "undefined" && "orientation" in screen && "lock" in screen.orientation) {
        await (screen.orientation as any).lock("landscape");
      }
    } catch {
      // Ignore fallback failures
    }
    checkOrientation();
  };

  if (!isMounted) {
    return <>{children}</>;
  }

  return (
    <>
      {/* =========================================================================
          PORTRAIT LOCK BLOCKER (AESTHETIC SUMI-E ROTATE PROMPT)
          ========================================================================= */}
      {isPortrait && (
        <div className="fixed inset-0 z-[99999] flex flex-col items-center justify-center p-6 bg-[#0D0E12] text-[#F5F2EB] select-none overflow-hidden">
          {/* Subtle Ink-Wash Paper Texture & Splatter Overlay */}
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(245,242,235,0.15)_0%,transparent_70%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(24,24,27,0.9),rgba(13,14,18,0.95))] pointer-events-none" />

          {/* Central Ink Mascot (Shadow Cat Kuro) */}
          <div className="relative z-10 w-32 h-32 mb-4 drop-shadow-[0_0_25px_rgba(199,62,46,0.25)] animate-pulse">
            <Image
              src="/assets/branding/shadow_cat_familiar.jpg"
              alt="Shadow Cat Familiar"
              fill
              className="object-contain rounded-2xl mix-blend-screen"
              priority
            />
          </div>

          {/* Game Title */}
          <div className="relative z-10 text-center mb-6">
            <h1 className="text-2xl sm:text-3xl font-black tracking-widest font-serif text-[#F5F2EB] uppercase">
              MY DEMON IDOL
            </h1>
            <p className="text-xs font-mono text-[#C73E2E] tracking-widest uppercase mt-1">
              Arcana 0 // 16:9 Landscape Arena
            </p>
          </div>

          {/* Animated Rotating Phone Graphic */}
          <div className="relative z-10 my-4 flex items-center justify-center">
            <div className="relative w-20 h-32 border-3 border-[#C73E2E] rounded-2xl bg-black/60 shadow-[0_0_20px_rgba(199,62,46,0.3)] flex items-center justify-center animate-[spin_4s_ease-in-out_infinite]">
              <div className="w-1.5 h-1.5 rounded-full bg-[#C73E2E] absolute bottom-2" />
              <RotateCw className="w-7 h-7 text-[#F5F2EB] animate-spin" />
            </div>
          </div>

          {/* Instructions */}
          <div className="relative z-10 text-center max-w-xs mt-4 space-y-1">
            <h2 className="text-base font-black tracking-wider uppercase text-[#F5F2EB]">
              ROTATE DEVICE TO LANDSCAPE
            </h2>
            <p className="text-xs text-zinc-400 font-serif">
              横向きにして対戦を開始してください
            </p>
            <p className="text-[11px] text-zinc-500 font-mono pt-1">
              Optimized for 16:9 widescreen touch controls & 60 FPS combat.
            </p>
          </div>

          {/* Fullscreen / Lock Trigger Button */}
          <button
            onClick={requestFullscreenAndLock}
            className="relative z-10 mt-6 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#C73E2E] to-[#8B2317] text-[#F5F2EB] font-mono font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(199,62,46,0.4)] hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Maximize2 className="w-4 h-4" />
            <span>ENTER FULLSCREEN LANDSCAPE</span>
          </button>
        </div>
      )}

      {/* Main Game Surface (Fluid Landscape Viewport) */}
      <div className={`w-full h-full relative ${isPortrait ? "hidden" : "block"}`}>
        {children}
      </div>
    </>
  );
}

export default LandscapeOrientationLock;
