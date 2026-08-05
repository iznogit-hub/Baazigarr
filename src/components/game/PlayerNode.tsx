"use client";

import React from "react";
import { Zap, ShieldAlert, Crosshair } from "lucide-react";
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
  name,
  avatar,
  tokens,
  isActive,
  isBlind,
  hasPacked,
  variant = "boss",
}: PlayerNodeProps) {
  const isBoss = variant === "boss";

  return (
    <div
      className={cn(
        "flex flex-col items-center transition-all duration-500 z-20",
        hasPacked ? "opacity-30 grayscale" : "opacity-100",
        isActive && !hasPacked ? "scale-110" : "scale-100"
      )}
    >
      {/* Octagonal Tactical Avatar Cut */}
      <div className="relative group">
        {isActive && !hasPacked && (
          <div className={cn(
            "absolute -inset-3 animate-[spin_4s_linear_infinite] border-2 border-dashed rounded-full pointer-events-none opacity-50",
            isBoss ? "border-purple-500" : "border-cyan-500"
          )} />
        )}
        
        <div
          className={cn(
            "relative w-20 h-20 md:w-24 md:h-24 bg-black border-2 transition-all duration-300 overflow-hidden flex items-center justify-center",
            // The Syndicate Octagon Cut
            "[clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]",
            isActive && !isBoss ? "border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.6)]" : "border-white/20",
            isActive && isBoss ? "border-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.6)]" : ""
          )}
        >
          {avatar ? (
            <img src={avatar} alt={name} className="w-full h-full object-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all" />
          ) : (
            <Crosshair className="text-white/20 w-10 h-10" />
          )}
          
          {/* Scanline Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(255,255,255,0.05)_50%)] bg-[length:100%_4px] pointer-events-none" />
        </div>

        {isBlind && !hasPacked && (
          <div className="absolute -top-2 -right-2 bg-yellow-500 text-black text-[9px] font-black uppercase px-2 py-0.5 border border-yellow-200 shadow-[0_0_10px_rgba(234,179,8,0.8)] [clip-path:polygon(0_0,calc(100%-4px)_0,100%_4px,100%_100%,4px_100%,0_calc(100%-4px))] z-10">
            BLIND
          </div>
        )}
      </div>

      {/* Terminal Data Plate */}
      <div
        className={cn(
          "mt-3 px-4 py-1.5 border flex flex-col items-center backdrop-blur-md transition-colors",
          "[clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))]",
          isActive && !isBoss ? "bg-cyan-950/90 border-cyan-500/50" : "bg-black/90 border-white/10",
          isActive && isBoss ? "bg-purple-950/90 border-purple-500/50" : ""
        )}
      >
        <span className={cn("text-[10px] font-black uppercase tracking-widest", isBoss ? "text-purple-300" : "text-white")}>
          <HackerText text={name} speed={20} />
        </span>
        <div className="flex items-center gap-1.5 mt-1">
          <span className={cn("font-mono text-[10px] font-bold tracking-widest", isBoss ? "text-purple-500" : "text-cyan-500")}>
            {tokens.toLocaleString()}
          </span>
          <span className="text-[8px] text-neutral-500 uppercase tracking-widest font-mono">PTS</span>
        </div>
      </div>
    </div>
  );
}