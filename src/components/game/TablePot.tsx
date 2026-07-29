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
    <div className="relative flex flex-col items-center justify-center group pointer-events-none z-10">
      <div className="text-cyan-500/90 text-[9px] font-black tracking-[0.4em] mb-1.5 opacity-90 uppercase">
        <HackerText text="ACTIVE_POT" />
      </div>

      <div
        className={cn(
          "relative transition-transform duration-300 ease-out",
          isPulsing ? "scale-110" : "scale-100"
        )}
      >
        <div className="text-5xl sm:text-6xl font-mono font-black text-white tracking-tighter tabular-nums drop-shadow-[0_0_25px_rgba(255,255,255,0.25)]">
          {displayPot.toLocaleString()}
        </div>
        {/* Soft under-glow */}
        <div className="absolute inset-0 blur-2xl bg-cyan-500/10 -z-10 scale-150" />
      </div>
    </div>
  );
}