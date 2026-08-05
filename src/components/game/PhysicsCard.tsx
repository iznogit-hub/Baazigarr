"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Heart, Diamond, Spade, Club } from "lucide-react";

interface PhysicsCardProps {
  suit: '♠' | '♥' | '♦' | '♣' | 'spades' | 'hearts' | 'diamonds' | 'clubs';
  value: string;
  isRevealed: boolean;
  isFolded?: boolean;
  position?: 'player' | 'opponent' | 'center';
  isNeon?: boolean;
  onReveal?: () => void;
}

export default function PhysicsCard({ suit, value, isRevealed, isFolded, position = 'center', isNeon = false, onReveal }: PhysicsCardProps) {
  const normalizedSuit = suit === '♥' || suit === 'hearts' ? 'hearts' : 
                         suit === '♦' || suit === 'diamonds' ? 'diamonds' : 
                         suit === '♠' || suit === 'spades' ? 'spades' : 'clubs';
                         
  const isRed = normalizedSuit === 'hearts' || normalizedSuit === 'diamonds';
  const SuitIcon = normalizedSuit === 'hearts' ? Heart : normalizedSuit === 'diamonds' ? Diamond : normalizedSuit === 'spades' ? Spade : Club;

  // Tactical Cyber Neon Glows
  const glowClass = isNeon 
    ? (isRed ? 'shadow-[0_0_25px_rgba(239,68,68,0.6)] border-red-500' : 'shadow-[0_0_25px_rgba(6,182,212,0.6)] border-cyan-400') 
    : 'shadow-2xl border-white/20';

  return (
    <div 
      className={cn(
        "relative w-[58px] h-[86px] sm:w-[74px] sm:h-[108px] md:w-[86px] md:h-[124px] shrink-0 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] perspective-[1200px] select-none touch-manipulation",
        position === 'opponent' ? 'scale-90 opacity-90' : 'cursor-pointer hover:-translate-y-3',
        isFolded ? 'translate-y-20 opacity-0 pointer-events-none rotate-12' : 'opacity-100'
      )}
      onClick={onReveal}
      style={{ transformStyle: 'preserve-3d', transform: isRevealed ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
    >
      {/* CARD BACK: Syndicate Holographic Deck Layer */}
      <div 
        className="absolute inset-0 bg-[#030306] border-2 border-cyan-500/40 flex items-center justify-center overflow-hidden [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))]"
        style={{ backfaceVisibility: 'hidden' }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.08)_1px,transparent_1px)] bg-[size:8px_8px]" />
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-900/30 via-transparent to-purple-900/30" />
        <div className="text-cyan-400 text-[9px] sm:text-[11px] font-black tracking-[0.35em] transform -rotate-90 origin-center drop-shadow-[0_0_8px_rgba(6,182,212,0.9)] font-orbitron">
          SYNDICATE
        </div>
      </div>

      {/* CARD FRONT: Tactical Neon Card Face */}
      <div 
        className={cn(
          "absolute inset-0 flex flex-col items-center justify-between py-1.5 sm:py-2.5 px-1.5",
          "[clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))]",
          isNeon ? "bg-[#050914] text-white border-2" : "bg-white text-black border-2",
          glowClass
        )}
        style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
      >
        {/* Top Left Index */}
        <div className={cn("text-xs sm:text-base md:text-lg font-black font-orbitron leading-none self-start ml-0.5 sm:ml-1.5 flex flex-col items-center", isRed ? 'text-red-500' : (isNeon ? 'text-cyan-400' : 'text-black'))}>
          <span>{value}</span>
          <SuitIcon className={cn("w-2.5 h-2.5 sm:w-3 sm:h-3 mt-0.5", isRed ? "fill-red-500 text-red-500" : isNeon ? "fill-cyan-400 text-cyan-400" : "fill-black text-black")} />
        </div>
        
        {/* Center Suit Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-15 pointer-events-none">
          <SuitIcon className={cn("w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14", isRed ? "text-red-500" : isNeon ? "text-cyan-400" : "text-black")} />
        </div>

        {/* Bottom Right Index */}
        <div className={cn("text-xs sm:text-base md:text-lg font-black font-orbitron leading-none self-end mr-0.5 sm:mr-1.5 flex flex-col items-center rotate-180", isRed ? 'text-red-500' : (isNeon ? 'text-cyan-400' : 'text-black'))}>
          <span>{value}</span>
          <SuitIcon className={cn("w-2.5 h-2.5 sm:w-3 sm:h-3 mt-0.5", isRed ? "fill-red-500 text-red-500" : isNeon ? "fill-cyan-400 text-cyan-400" : "fill-black text-black")} />
        </div>
      </div>
    </div>
  );
}