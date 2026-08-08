"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Heart, Diamond, Spade, Club } from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";

interface PhysicsCardProps {
  suit: '♠' | '♥' | '♦' | '♣' | 'spades' | 'hearts' | 'diamonds' | 'clubs';
  value: string;
  isRevealed: boolean;
  isFolded?: boolean;
  position?: 'player' | 'opponent' | 'center';
  isNeon?: boolean;
  onReveal?: () => void;
  isSelected?: boolean;
  onClick?: () => void;
}

export default function PhysicsCard({ suit, value, isRevealed, isFolded, position = 'center', isNeon = false, onReveal, isSelected = false, onClick }: PhysicsCardProps) {
  const { play } = useSfx();
  const [flipped, setFlipped] = useState(isRevealed);

  useEffect(() => {
    setFlipped(isRevealed);
  }, [isRevealed, suit, value]);

  const normalizedSuit = suit === '♥' || suit === 'hearts' ? 'hearts' : 
                         suit === '♦' || suit === 'diamonds' ? 'diamonds' : 
                         suit === '♠' || suit === 'spades' ? 'spades' : 'clubs';
                         
  const isRed = normalizedSuit === 'hearts' || normalizedSuit === 'diamonds';
  const SuitIcon = normalizedSuit === 'hearts' ? Heart : normalizedSuit === 'diamonds' ? Diamond : normalizedSuit === 'spades' ? Spade : Club;

  // Tactical Mono Pink Neon Glows
  const glowClass = isNeon 
    ? (isRed ? 'shadow-[0_0_25px_rgba(239,68,68,0.6)] border-red-500' : 'shadow-[0_0_25px_rgba(255,182,204,0.5)] border-[#FFB6CC]') 
    : 'shadow-2xl border-[#FFB6CC]/20';

  const handleClick = () => {
    if (position === 'opponent') return;
    play("card_deal");
    triggerHaptic("tap");
    setFlipped((prev) => !prev);
    if (onClick) onClick();
    if (onReveal) onReveal();
  };

  const isDraggable = position === 'player' || position === 'center';

  return (
    <motion.div
      drag={isDraggable}
      dragConstraints={{ left: -120, right: 120, top: -140, bottom: 60 }}
      dragElastic={0.15}
      whileDrag={{ scale: 1.15, zIndex: 100 }}
      whileTap={{ scale: position === 'opponent' ? 1 : 1.05 }}
      className={cn(
        "relative w-[58px] h-[86px] sm:w-[74px] sm:h-[108px] md:w-[86px] md:h-[124px] shrink-0 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [perspective:1200px] select-none touch-none",
        position === 'opponent' ? 'scale-90 opacity-90 pointer-events-none' : 'cursor-grab active:cursor-grabbing',
        !isSelected && position !== 'opponent' ? 'hover:-translate-y-3' : '',
        isSelected ? '-translate-y-6 sm:-translate-y-8 shadow-[0_15px_35px_rgba(255,182,204,0.5)] ring-2 ring-[#FFB6CC]' : '',
        isFolded ? 'translate-y-20 opacity-0 pointer-events-none rotate-12' : 'opacity-100'
      )}
      onClick={handleClick}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div
        className="w-full h-full relative transition-transform duration-600 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
      >
        {/* CARD BACK: Syndicate Holographic Deck Layer */}
        <div 
          className="absolute inset-0 bg-[#080508] border-2 border-[#FFB6CC]/40 flex items-center justify-center overflow-hidden [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))]"
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,182,204,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,182,204,0.06)_1px,transparent_1px)] bg-[size:8px_8px]" />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#FFB6CC]/15 via-transparent to-[#c9839a]/15" />
          <div className="text-[#FFB6CC] text-[9px] sm:text-[11px] font-black tracking-[0.35em] transform -rotate-90 origin-center drop-shadow-[0_0_8px_rgba(255,182,204,0.7)] font-orbitron">
            SOCIETY
          </div>
        </div>

        {/* CARD FRONT: Tactical Neon Card Face */}
        <div 
          className={cn(
            "absolute inset-0 flex flex-col items-center justify-between py-1.5 sm:py-2.5 px-1.5",
            "[clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))]",
            isNeon ? "bg-[#0d0b0e] text-white border-2" : "bg-white text-black border-2",
            glowClass
          )}
          style={{ 
            backfaceVisibility: 'hidden', 
            WebkitBackfaceVisibility: 'hidden', 
            transform: 'rotateY(180deg)' 
          }}
        >
          {/* Top Left Index */}
          <div className={cn("text-xs sm:text-base md:text-lg font-black font-orbitron leading-none self-start ml-0.5 sm:ml-1.5 flex flex-col items-center", isRed ? 'text-red-500' : (isNeon ? 'text-[#FFB6CC]' : 'text-black'))}>
            <span>{value}</span>
            <SuitIcon className={cn("w-2.5 h-2.5 sm:w-3 sm:h-3 mt-0.5", isRed ? "fill-red-500 text-red-500" : isNeon ? "fill-[#FFB6CC] text-[#FFB6CC]" : "fill-black text-black")} />
          </div>
          
          {/* Center Suit Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-15 pointer-events-none">
            <SuitIcon className={cn("w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14", isRed ? "text-red-500" : isNeon ? "text-[#FFB6CC]" : "text-black")} />
          </div>

          {/* Bottom Right Index */}
          <div className={cn("text-xs sm:text-base md:text-lg font-black font-orbitron leading-none self-end mr-0.5 sm:mr-1.5 flex flex-col items-center rotate-180", isRed ? 'text-red-500' : (isNeon ? 'text-[#FFB6CC]' : 'text-black'))}>
            <span>{value}</span>
            <SuitIcon className={cn("w-2.5 h-2.5 sm:w-3 sm:h-3 mt-0.5", isRed ? "fill-red-500 text-red-500" : isNeon ? "fill-[#FFB6CC] text-[#FFB6CC]" : "fill-black text-black")} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}