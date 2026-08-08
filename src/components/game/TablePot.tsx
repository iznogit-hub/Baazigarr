"use client";

import React, { useEffect, useState } from "react";
import { useGameStore } from "@/store/gameStore";
import { cn } from "@/lib/utils";
import { HackerText } from "@/components/ui/hacker-text";

export default function TablePot({
  total = 0,
  pulse: externalPulse = false,
}: {
  total?: number;
  pulse?: boolean;
}) {
  const currentMatch = useGameStore((state: any) => state.currentMatch);
  const [displayPot, setDisplayPot] = useState(0);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const target = total || currentMatch?.potTotal || 0;
    if (target === displayPot) return;

    setPulse(true);
    setTimeout(() => setPulse(false), 320);

    const diff = target - displayPot;
    const interval = setInterval(() => {
      setDisplayPot((prev) => {
        const next = Math.min(prev + Math.ceil(diff / 10), target);
        if (next >= target) clearInterval(interval);
        return next;
      });
    }, 28);

    return () => clearInterval(interval);
  }, [currentMatch?.potTotal, total]);

  const isPulsing = pulse || externalPulse;

  return (
    <div className="relative flex flex-col items-center justify-center group pointer-events-none z-10 py-0.5">
      <div className="text-[#FFB6CC] text-[8px] font-black tracking-[0.3em] opacity-85 uppercase">
        <HackerText text="ACTIVE_POT" />
      </div>

      <div
        className={cn(
          "relative transition-transform duration-300 ease-out",
          isPulsing ? "scale-105" : "scale-100"
        )}
      >
        <div className="text-xl sm:text-2xl font-mono font-black text-white tracking-tight tabular-nums drop-shadow-[0_0_15px_rgba(255,182,204,0.3)]">
          {displayPot.toLocaleString()} <span className="text-[10px] text-[#FFB6CC] tracking-wider font-sans font-bold">POPS</span>
        </div>
        {/* Soft under-glow */}
        <div className="absolute inset-0 blur-lg bg-[#FFB6CC]/10 -z-10 scale-125" />
      </div>
    </div>
  );
}