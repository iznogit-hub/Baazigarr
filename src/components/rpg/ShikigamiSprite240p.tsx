"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SagaBoy } from "@/lib/rpg/rpg-combat-types";
import { SAGA_BOY_SPRITES, CharacterAnimationState } from "@/lib/rpg/assets-manifest";

interface ShikigamiSprite240pProps {
  boy: SagaBoy;
  isTakingDamage?: boolean;
  actionState?: CharacterAnimationState;
  isVictory?: boolean;
  onGambleToggle?: () => void;
  className?: string;
  showEmotionPill?: boolean;
}

export function ShikigamiSprite240p({
  boy,
  isTakingDamage = false,
  actionState,
  isVictory = false,
  onGambleToggle,
  className = "",
  showEmotionPill = true
}: ShikigamiSprite240pProps) {
  const [imageError, setImageError] = useState(false);
  const spriteMeta = SAGA_BOY_SPRITES[boy.id];
  const isReversed = boy.stance === "REVERSED";

  // Reset image error state when active source changes
  React.useEffect(() => {
    setImageError(false);
  }, [boy.id, boy.stance, actionState, isTakingDamage, isVictory]);

  // Determine current emotion/animation state dynamically
  const isDefeated = boy.stats.currentHp <= 0;
  const isLowHp = boy.stats.currentHp > 0 && boy.stats.currentHp < (boy.stats.maxHp * 0.3);

  const resolvedState: CharacterAnimationState = isDefeated
    ? "defeat"
    : isVictory
      ? "victory"
      : actionState
        ? actionState
        : isTakingDamage
          ? "hit"
          : isLowHp
            ? "exhausted"
            : isReversed
              ? "attack"
              : "idle";

  // Resolve source from animation dictionary with fallback to standard sprites
  const activeSrc = spriteMeta?.animations?.[resolvedState]
    || (isTakingDamage ? spriteMeta?.sprite240pHit : isReversed ? spriteMeta?.sprite240pReversed : spriteMeta?.sprite240pUpright)
    || "/kaigif/kai_idle.gif";

  const EMOTION_BADGE_META: Record<CharacterAnimationState, { label: string; color: string }> = {
    idle: { label: "IDLE", color: "bg-[#FCEE0A] text-black" },
    attack: { label: "CARD STRIKE", color: "bg-[#FF2A4D] text-white" },
    dodge: { label: "DODGE", color: "bg-[#00F0FF] text-black" },
    hit: { label: "DAMAGE", color: "bg-red-600 text-white" },
    heavyHit: { label: "STAGGER", color: "bg-red-800 text-white" },
    exhausted: { label: "EXHAUSTED", color: "bg-amber-500 text-black" },
    victory: { label: "VICTORY", color: "bg-[#39FF14] text-black" },
    defeat: { label: "DEFEAT", color: "bg-neutral-800 text-neutral-400" },
    sprint: { label: "RUSH", color: "bg-[#00F0FF] text-black" },
    walk: { label: "ADVANCE", color: "bg-yellow-400 text-black" },
    pickup: { label: "DRAW/HARVEST", color: "bg-purple-500 text-white" }
  };

  const badgeMeta = EMOTION_BADGE_META[resolvedState] || { label: resolvedState.toUpperCase(), color: "bg-[#FCEE0A] text-black" };

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      
      {/* 3D ROTATION CONTAINER FOR THE SHADOW GAMBLE */}
      <motion.div
        animate={{
          rotateY: isReversed ? 180 : 0,
          scale: isTakingDamage ? 0.95 : 1,
          y: resolvedState === "exhausted" ? [0, 4, 0] : [0, -6, 0] // 240p floating breathe animation
        }}
        transition={{
          rotateY: { duration: 0.6, ease: "easeInOut" },
          y: { repeat: Infinity, duration: resolvedState === "exhausted" ? 1.4 : 3.2, ease: "easeInOut" },
          scale: { duration: 0.15 }
        }}
        className="relative w-28 h-40 sm:w-36 sm:h-48 rounded-xl flex items-center justify-center p-1.5 cursor-pointer perspective-1000"
        onClick={onGambleToggle}
      >
        {/* SHADOW AURA GLOW */}
        <div 
          className={`absolute inset-0 rounded-xl transition-all duration-500 blur-md opacity-40 ${
            isReversed 
              ? "bg-gradient-to-t from-rose-600 via-rose-900 to-transparent scale-105 animate-pulse" 
              : "bg-gradient-to-t from-[#FCEE0A] to-transparent"
          }`} 
        />

        {/* SPRITE CONTAINER (BORDERLANDS 3 CEL-SHADED PANEL) */}
        <div className={`relative z-10 w-full h-full border-2 border-black overflow-hidden flex flex-col items-center justify-between p-2 shadow-[4px_4px_0px_#000] [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))] transition-colors ${
          isReversed 
            ? "bg-[#1C050B]/95 shadow-[4px_4px_0px_#FF2A4D]" 
            : "bg-[#101216]/95"
        }`}>
          
          {/* HEADER: ARCANA NUMBER & STANCE INDICATOR */}
          <div className="w-full flex items-center justify-between text-[10px] font-mono font-black">
            <span className={isReversed ? "text-[#FF2A4D]" : "text-[#FCEE0A]"}>
              #{boy.arcanaNo} {boy.name.split(" ")[0]}
            </span>
            <span className={`px-1.5 py-0.2 border border-black text-[8px] font-orbitron tracking-widest uppercase shadow-[1px_1px_0px_#000] ${
              isReversed ? "bg-[#FF2A4D] text-white" : "bg-[#FCEE0A] text-black"
            }`}>
              {boy.stance}
            </span>
          </div>

          {/* MAIN 240P SPRITE GRAPHIC */}
          <div className="relative w-full flex-1 flex items-center justify-center overflow-hidden my-1 bg-black/40 border border-black/60">
            {!imageError && activeSrc ? (
              <img
                src={activeSrc}
                alt={`${boy.name} - ${resolvedState}`}
                onError={() => setImageError(true)}
                className={`w-full h-full object-contain filter ${
                  isTakingDamage ? "brightness-200 contrast-150" : ""
                } ${isReversed ? "hue-rotate-315 drop-shadow-[0_0_8px_rgba(255,42,77,0.8)]" : "drop-shadow-[0_0_6px_rgba(252,238,10,0.4)]"}`}
              />
            ) : (
              /* High-Fashion Stylized Fallback Avatar */
              <div className="w-full h-full flex flex-col items-center justify-center text-center p-2 rounded bg-black/40 border border-white/5">
                <div className={`text-2xl font-black ${isReversed ? "text-[#FF2A4D]" : "text-[#FCEE0A]"}`}>
                  {isReversed ? "⚡" : "🎴"}
                </div>
                <span className="text-[10px] font-black uppercase tracking-tight text-white/80 mt-1 line-clamp-1 font-orbitron">
                  {boy.name}
                </span>
                <span className="text-[8px] text-white/40 uppercase tracking-widest line-clamp-1 font-mono">
                  {boy.avatarTitle}
                </span>
              </div>
            )}

            {/* DYNAMIC EMOTION STATE BADGE OVERLAY */}
            {showEmotionPill && (
              <div className="absolute bottom-1 right-1 z-10">
                <span className={`text-[7px] font-mono font-black uppercase px-1.5 py-0.5 border border-black shadow-[1px_1px_0px_#000] ${badgeMeta.color}`}>
                  {badgeMeta.label}
                </span>
              </div>
            )}
          </div>

          {/* FOOTER: HP HEALTH PROGRESS BAR */}
          <div className="w-full space-y-1">
            <div className="w-full h-1.5 bg-black border border-black overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  boy.stats.currentHp > (boy.stats.maxHp * 0.5)
                    ? "bg-[#39FF14]"
                    : boy.stats.currentHp > (boy.stats.maxHp * 0.25)
                      ? "bg-[#FCEE0A]"
                      : "bg-[#FF2A4D]"
                }`}
                style={{ width: `${Math.max(0, Math.min(100, (boy.stats.currentHp / boy.stats.maxHp) * 100))}%` }}
              />
            </div>
            <div className="flex justify-between text-[8px] font-mono text-neutral-400">
              <span>HP</span>
              <span className="font-bold text-white">{boy.stats.currentHp}/{boy.stats.maxHp}</span>
            </div>
          </div>
        </div>

      </motion.div>

      {/* SHADOW GAMBLE FLIP ACTION PILL */}
      <button
        type="button"
        onClick={onGambleToggle}
        className={`mt-1.5 px-3 py-1 border-2 border-black text-[9px] font-mono font-black tracking-widest uppercase transition-transform active:translate-x-[1px] active:translate-y-[1px] shadow-[2px_2px_0px_#000] cursor-pointer ${
          isReversed
            ? "bg-[#FF2A4D] text-white hover:bg-[#ff4d6a]"
            : "bg-[#FCEE0A] text-black hover:bg-[#FFE600]"
        }`}
      >
        {isReversed ? "⚡ REVERSED" : "🛡️ UPRIGHT"}
      </button>

    </div>
  );
}
