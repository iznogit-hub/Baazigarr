"use client";

import React from "react";
import { Crosshair } from "lucide-react";
import { cn } from "@/lib/utils";
import { HackerText } from "@/components/ui/hacker-text";

interface PlayerNodeProps {
  name: string;
  avatar?: string;
  tokens: number;
  isActive: boolean;
  isBlind?: boolean;
  hasPacked?: boolean;
  variant?: "operative" | "boss";
}

export default function PlayerNode({
  name, avatar, tokens, isActive, isBlind, hasPacked, variant = "boss",
}: PlayerNodeProps) {
  const isBoss = variant === "boss";

  return (
    <div className={cn(
      "flex flex-col items-center transition-all duration-500 z-20",
      hasPacked ? "opacity-30 grayscale" : "opacity-100",
      isActive && !hasPacked ? "scale-105" : "scale-100"
    )}>
      {/* Octagonal Tactical Avatar */}
      <div className="relative group">
        {isActive && !hasPacked && (
          <div className="absolute -inset-2 animate-[spin_4s_linear_infinite] border-2 border-dashed rounded-full pointer-events-none opacity-50 border-[#FFB6CC]" />
        )}
        
        <div className={cn(
          "relative w-14 h-14 sm:w-16 sm:h-16 md:w-16 md:h-16 bg-black border-2 transition-all duration-300 overflow-hidden flex items-center justify-center",
          "[clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]",
          isActive && !hasPacked
            ? "border-[#FFB6CC] shadow-[0_0_20px_rgba(255,182,204,0.45)]"
            : "border-white/15"
        )}>
          {avatar ? (
            <img src={avatar} alt={name} className="w-full h-full object-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all" />
          ) : (
            <Crosshair className="text-white/20 w-7 h-7" />
          )}
          {/* Scanline Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(255,255,255,0.04)_50%)] bg-[length:100%_4px] pointer-events-none" />
        </div>

        {isBlind && !hasPacked && (
          <div className="absolute -top-2 -right-2 bg-yellow-500 text-black text-[8px] font-black uppercase px-1.5 py-0.5 border border-yellow-200 shadow-[0_0_10px_rgba(234,179,8,0.8)] [clip-path:polygon(0_0,calc(100%-4px)_0,100%_4px,100%_100%,4px_100%,0_calc(100%-4px))] z-10">
            BLIND
          </div>
        )}
      </div>

      {/* Terminal Data Plate */}
      <div className={cn(
        "mt-1.5 px-3 py-1 border flex flex-col items-center backdrop-blur-md transition-colors",
        "[clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))]",
        isActive
          ? "bg-[#1a1214]/90 border-[#FFB6CC]/35"
          : "bg-black/90 border-white/08"
      )}>
        <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-[#faf0f4]">
          <HackerText text={name} speed={20} />
        </span>
        <div className="flex items-center gap-1 mt-0.5">
          <span className="font-mono text-[9px] sm:text-[10px] font-bold tracking-widest text-[#FFB6CC]">
            {tokens.toLocaleString()}
          </span>
          <span className="text-[7px] sm:text-[8px] text-[#8a7076] uppercase tracking-widest font-mono">PTS</span>
        </div>
      </div>
    </div>
  );
}