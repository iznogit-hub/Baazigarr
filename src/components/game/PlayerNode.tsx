"use client";

import React from "react";
import { Crosshair } from "lucide-react";
import { cn } from "@/lib/utils";
import { HackerText } from "@/components/ui/hacker-text";
import { CharacterAnimationState, KAI_ANIMATIONS } from "@/lib/rpg/assets-manifest";

interface PlayerNodeProps {
  name: string;
  avatar?: string;
  tokens: number;
  isActive: boolean;
  isBlind?: boolean;
  hasPacked?: boolean;
  variant?: "operative" | "boss";
  emotionState?: CharacterAnimationState;
}

export default function PlayerNode({
  name,
  avatar,
  tokens,
  isActive,
  isBlind,
  hasPacked,
  variant = "boss",
  emotionState,
}: PlayerNodeProps) {
  const isKai = (avatar && avatar.includes("kai")) || name.toLowerCase().includes("kai");

  // Determine active avatar for Kai based on table states
  let displayAvatar = avatar;
  if (isKai) {
    if (hasPacked) {
      displayAvatar = KAI_ANIMATIONS.defeat;
    } else if (emotionState) {
      displayAvatar = KAI_ANIMATIONS[emotionState] || KAI_ANIMATIONS.idle;
    } else if (isActive) {
      displayAvatar = KAI_ANIMATIONS.dodge;
    } else {
      displayAvatar = KAI_ANIMATIONS.idle;
    }
  }

  return (
    <div className={cn(
      "flex flex-col items-center transition-all duration-500 z-20",
      hasPacked ? "opacity-40 grayscale" : "opacity-100",
      isActive && !hasPacked ? "scale-105" : "scale-100"
    )}>
      {/* Octagonal Tactical Avatar */}
      <div className="relative group">
        {isActive && !hasPacked && (
          <div className="absolute -inset-2 animate-[spin_4s_linear_infinite] border-2 border-dashed rounded-full pointer-events-none opacity-60 border-[#FCEE0A]" />
        )}
        
        <div className={cn(
          "relative w-14 h-14 sm:w-16 sm:h-16 md:w-16 md:h-16 bg-[#0C0D12] border-2 transition-all duration-300 overflow-hidden flex items-center justify-center shadow-[3px_3px_0px_#000]",
          "[clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]",
          isActive && !hasPacked
            ? "border-[#FCEE0A] shadow-[0_0_15px_rgba(252,238,10,0.5)]"
            : "border-black"
        )}>
          {displayAvatar ? (
            <img
              src={displayAvatar}
              alt={name}
              className={cn(
                "w-full h-full object-cover transition-transform group-hover:scale-105",
                isKai ? "contrast-110" : "opacity-85 mix-blend-luminosity group-hover:mix-blend-normal"
              )}
            />
          ) : (
            <Crosshair className="text-white/20 w-7 h-7" />
          )}
          {/* Scanline Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(255,255,255,0.04)_50%)] bg-[length:100%_4px] pointer-events-none" />
        </div>

        {isBlind && !hasPacked && (
          <div className="absolute -top-2 -right-2 bg-[#FCEE0A] text-black text-[8px] font-black uppercase px-1.5 py-0.5 border border-black shadow-[2px_2px_0px_#000] [clip-path:polygon(0_0,calc(100%-4px)_0,100%_4px,100%_100%,4px_100%,0_calc(100%-4px))] z-10">
            BLIND
          </div>
        )}

        {isKai && !hasPacked && (
          <div className="absolute -bottom-1 -left-1 bg-[#00F0FF] text-black text-[7px] font-black uppercase px-1 py-0.2 border border-black shadow z-10 font-mono">
            KAI
          </div>
        )}
      </div>

      {/* Terminal Data Plate */}
      <div className={cn(
        "mt-1.5 px-3 py-1 border-2 border-black flex flex-col items-center backdrop-blur-md transition-colors shadow-[2px_2px_0px_#000]",
        "[clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))]",
        isActive
          ? "bg-[#101216] border-[#FCEE0A]"
          : "bg-[#0C0D12] border-black"
      )}>
        <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-white">
          <HackerText text={name} speed={20} />
        </span>
        <div className="flex items-center gap-1 mt-0.5">
          <span className="font-mono text-[9px] sm:text-[10px] font-black tracking-widest text-[#FCEE0A]">
            {tokens.toLocaleString()}
          </span>
          <span className="text-[7px] sm:text-[8px] text-neutral-400 uppercase tracking-widest font-mono font-bold">PTS</span>
        </div>
      </div>
    </div>
  );
}