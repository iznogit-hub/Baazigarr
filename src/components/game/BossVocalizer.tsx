"use client";

import React, { useEffect, useState } from "react";
import { HackerText } from "@/components/ui/hacker-text";
import { cn } from "@/lib/utils";

interface BossVocalizerProps {
  isActive: boolean;
  text?: string;
}

export default function BossVocalizer({ isActive, text }: BossVocalizerProps) {
  const [displayText, setDisplayText] = useState<string | null>(null);

  useEffect(() => {
    if (text) {
      setDisplayText(text);
      const timer = setTimeout(() => setDisplayText(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [text]);

  if (!displayText) return null;

  return (
    <div className="absolute top-24 left-1/2 -translate-x-1/2 z-50 pointer-events-none animate-in slide-in-from-bottom-2 fade-in duration-300">
      <div
        className={cn(
          "relative backdrop-blur-md border px-5 py-2.5 shadow-2xl transform transition-transform",
          isActive
            ? "bg-red-950/85 border-red-500/50 shadow-[0_0_22px_rgba(239,68,68,0.3)] -rotate-1"
            : "bg-cyan-950/85 border-cyan-500/50 shadow-[0_0_22px_rgba(6,182,212,0.3)] rotate-1"
        )}
      >
        <p
          className={cn(
            "font-mono uppercase text-[11px] tracking-widest whitespace-nowrap",
            isActive ? "text-red-300" : "text-cyan-300"
          )}
        >
          <HackerText text={displayText} speed={25} />
        </p>

        {/* Jagged tail */}
        <div
          className={cn(
            "absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 transform rotate-45 border-b border-r",
            isActive
              ? "bg-red-950/85 border-red-500/50"
              : "bg-cyan-950/85 border-cyan-500/50"
          )}
        />
      </div>
    </div>
  );
}