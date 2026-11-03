"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SagaBoy } from "@/lib/rpg/rpg-combat-types";
import { SAGA_BOY_SPRITES } from "@/lib/rpg/assets-manifest";

interface ShikigamiSprite240pProps {
  boy: SagaBoy;
  isTakingDamage?: boolean;
  onGambleToggle?: () => void;
  className?: string;
}

export function ShikigamiSprite240p({
  boy,
  isTakingDamage = false,
  onGambleToggle,
  className = ""
}: ShikigamiSprite240pProps) {
  const [imageError, setImageError] = useState(false);
  const spriteMeta = SAGA_BOY_SPRITES[boy.id];
  const isReversed = boy.stance === "REVERSED";

  const activeSrc = isTakingDamage
    ? spriteMeta?.sprite240pHit
    : isReversed
      ? spriteMeta?.sprite240pReversed
      : spriteMeta?.sprite240pUpright;

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      
      {/* 3D ROTATION CONTAINER FOR THE SHADOW GAMBLE */}
      <motion.div
        animate={{
          rotateY: isReversed ? 180 : 0,
          scale: isTakingDamage ? 0.95 : 1,
          y: [0, -6, 0] // 240p floating breathe animation
        }}
        transition={{
          rotateY: { duration: 0.6, ease: "easeInOut" },
          y: { repeat: Infinity, duration: 3.2, ease: "easeInOut" },
          scale: { duration: 0.15 }
        }}
        className="relative w-28 h-36 sm:w-32 sm:h-44 rounded-xl flex items-center justify-center p-2 cursor-pointer perspective-1000"
        onClick={onGambleToggle}
      >
        {/* SHADOW AURA GLOW */}
        <div 
          className={`absolute inset-0 rounded-xl transition-all duration-500 blur-md opacity-40 ${
            isReversed 
              ? "bg-gradient-to-t from-rose-600 via-rose-900 to-transparent scale-105 animate-pulse" 
              : "bg-gradient-to-t from-[#FFB6CC] to-transparent"
          }`} 
        />

        {/* SPRITE CONTAINER (240p WebP/GIF with Graceful Fallback) */}
        <div className={`relative z-10 w-full h-full rounded-lg border overflow-hidden flex flex-col items-center justify-between p-2 backdrop-blur-md transition-colors ${
          isReversed 
            ? "border-rose-500 bg-[#160408]/90 shadow-[0_0_20px_rgba(244,63,94,0.3)]" 
            : "border-[#FFB6CC]/40 bg-[#0e0612]/90 shadow-[0_0_15px_rgba(255,182,204,0.15)]"
        }`}>
          
          {/* HEADER: ARCANA NUMBER & STANCE INDICATOR */}
          <div className="w-full flex items-center justify-between text-[10px] font-mono font-black">
            <span className={isReversed ? "text-rose-400" : "text-[#FFB6CC]"}>
              #{boy.arcanaNo}
            </span>
            <span className={`px-1 rounded text-[8px] tracking-widest uppercase ${
              isReversed ? "bg-rose-950 text-rose-300 border border-rose-800" : "bg-black/60 text-white/60"
            }`}>
              {boy.stance}
            </span>
          </div>

          {/* MAIN 240P SPRITE GRAPHIC */}
          <div className="relative w-full flex-1 flex items-center justify-center overflow-hidden my-1">
            {!imageError && activeSrc ? (
              <img
                src={activeSrc}
                alt={boy.name}
                onError={() => setImageError(true)}
                className={`w-full h-full object-contain filter ${
                  isTakingDamage ? "brightness-200 contrast-150" : ""
                } ${isReversed ? "hue-rotate-315 drop-shadow-[0_0_8px_rgba(244,63,94,0.8)]" : "drop-shadow-[0_0_6px_rgba(255,182,204,0.4)]"}`}
              />
            ) : (
              /* High-Fashion Stylized Fallback Avatar */
              <div className="w-full h-full flex flex-col items-center justify-center text-center p-2 rounded bg-black/40 border border-white/5">
                <div className={`text-2xl font-black ${isReversed ? "text-rose-400" : "text-[#FFB6CC]"}`}>
                  {isReversed ? "⚡" : "🎴"}
                </div>
                <span className="text-[10px] font-black uppercase tracking-tight text-white/80 mt-1 line-clamp-1">
                  {boy.name}
                </span>
                <span className="text-[8px] text-white/40 uppercase tracking-widest line-clamp-1">
                  {boy.avatarTitle}
                </span>
              </div>
            )}
          </div>

          {/* FOOTER: FASHION SILHOUETTE TAG */}
          <div className="w-full text-center">
            <span className="text-[9px] text-white/50 truncate block font-mono">
              {boy.stats.currentHp}/{boy.stats.maxHp} HP
            </span>
          </div>
        </div>

      </motion.div>

      {/* SHADOW GAMBLE FLIP ACTION PILL */}
      <button
        type="button"
        onClick={onGambleToggle}
        className={`mt-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-black tracking-widest uppercase transition-transform active:scale-95 border ${
          isReversed
            ? "bg-rose-950 border-rose-500 text-rose-300 hover:bg-rose-900 shadow-[0_0_10px_rgba(244,63,94,0.4)]"
            : "bg-[#180a1a] border-[#FFB6CC]/40 text-[#FFB6CC] hover:bg-[#FFB6CC]/15"
        }`}
      >
        {isReversed ? "⚡ REVERSED" : "🛡️ UPRIGHT"}
      </button>

    </div>
  );
}
