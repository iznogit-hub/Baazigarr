"use client";

import React, { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete?: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  // Simulated asset load progressing smoothly from 0 to 100%
  useEffect(() => {
    const duration = 2600; // 2.6 seconds simulated load
    const intervalTime = 25;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          if (onComplete) {
            onComplete();
          }
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Enforce complete non-interactivity (blocks mouse, touch, keyboard, contextmenu)
  useEffect(() => {
    const block = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
    };

    window.addEventListener("keydown", block, { capture: true });
    window.addEventListener("keyup", block, { capture: true });
    window.addEventListener("mousedown", block, { capture: true });
    window.addEventListener("mouseup", block, { capture: true });
    window.addEventListener("click", block, { capture: true });
    window.addEventListener("touchstart", block, { capture: true, passive: false });
    window.addEventListener("touchend", block, { capture: true, passive: false });
    window.addEventListener("contextmenu", block, { capture: true });

    return () => {
      window.removeEventListener("keydown", block, { capture: true });
      window.removeEventListener("keyup", block, { capture: true });
      window.removeEventListener("mousedown", block, { capture: true });
      window.removeEventListener("mouseup", block, { capture: true });
      window.removeEventListener("click", block, { capture: true });
      window.removeEventListener("touchstart", block, { capture: true });
      window.removeEventListener("touchend", block, { capture: true });
      window.removeEventListener("contextmenu", block, { capture: true });
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[999999] w-screen h-[100dvh] overflow-hidden bg-[#E5DDD2] flex items-center justify-center select-none pointer-events-none cursor-default"
      style={{ userSelect: "none", touchAction: "none" }}
    >
      {/* 16:9 Full-bleed Artwork Background */}
      <img
        src="/assets/ui/loading_screen.jpg"
        alt="My Demon Idol Loading Artwork"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        draggable={false}
      />

      {/* Bottom Loading Elements Column */}
      <div className="absolute bottom-[13.5%] left-1/2 -translate-x-1/2 flex flex-col items-center justify-center w-full max-w-[90vw] pointer-events-none select-none">
        {/* Horizontal Loading Bar (Black fill with white outline, 20-25% of screen width) */}
        <div className="w-[22%] min-w-[210px] max-w-[340px] h-[8px] sm:h-[9px] border border-white bg-black/30 overflow-hidden relative">
          <div
            className="h-full bg-black transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Clean Uppercase White Sans-Serif Text */}
        <div className="mt-2 text-center text-white text-[11px] sm:text-[12px] font-sans font-medium uppercase tracking-[0.25em]">
          LOADING
        </div>

        {/* Small Emblem + PAKOKIEB WEB Logo */}
        <div className="mt-1 flex flex-col items-center justify-center text-white">
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4 sm:w-5 sm:h-5 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <polygon points="12,2 19,5 22,12 19,19 12,22 5,19 2,12 5,5" />
            <polygon points="12,5 17,7 19,12 17,17 12,19 7,17 5,12 7,7" />
            <polygon points="12,8 15,9.5 16,12 15,14.5 12,16 9,14.5 8,12 9,9.5" />
            <line x1="12" y1="2" x2="12" y2="22" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <line x1="5" y1="5" x2="19" y2="19" />
            <line x1="5" y1="19" x2="19" y2="5" />
            <polygon points="12,10 14,12 12,14 10,12" fill="currentColor" />
          </svg>
          <span className="text-[7.5px] sm:text-[8.5px] font-sans font-semibold tracking-[0.2em] uppercase mt-0.5">
            PAKOKIEB WEB
          </span>
        </div>
      </div>
    </div>
  );
}
