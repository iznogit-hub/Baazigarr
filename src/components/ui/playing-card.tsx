"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export type Suit = "hearts" | "spades" | "diamonds" | "clubs";
export type CardValue = "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "J" | "Q" | "K" | "A";

export interface CardData { suit: Suit; value: CardValue; }

export function generateDeck(): CardData[] {
  const suits: Suit[] = ["hearts", "spades", "diamonds", "clubs"];
  const values: CardValue[] = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
  const deck: CardData[] = [];
  for (const suit of suits) {
    for (const value of values) {
      deck.push({ suit, value });
    }
  }
  return deck;
}

interface PlayingCardProps extends CardData {
  isFlipped?: boolean;
  className?: string;
  isNeon?: boolean;
  variant?: "standard" | "premium";
  skinImage?: string; 
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
}

const suitSymbols = { hearts: "♥", diamonds: "♦", spades: "♠", clubs: "♣" } as const;

const CornerIndex = ({ value, suitSymbol, textColor, size, position }: { value: CardValue; suitSymbol: string; textColor: string; size: "sm" | "md" | "lg"; position: "top-left" | "bottom-right"; }) => (
  <div className={cn("absolute flex flex-col items-center z-10", textColor, position === "top-left" ? "top-1.5 left-2" : "bottom-1.5 right-2 rotate-180")}>
    <span className={cn("font-bold tracking-tighter leading-none", size === "sm" ? "text-[0.95rem]" : size === "md" ? "text-[1.35rem]" : "text-[1.85rem]")}>{value}</span>
    <span className={cn("leading-none mt-0.5", size === "sm" ? "text-[0.55rem]" : size === "md" ? "text-[0.75rem]" : "text-[1rem]")}>{suitSymbol}</span>
  </div>
);

export function PlayingCard({ suit, value, isFlipped = true, className, isNeon = false, variant = "standard", skinImage, onClick, size = "md" }: PlayingCardProps) {
  const [flipped, setFlipped] = useState(isFlipped);

  useEffect(() => { setFlipped(isFlipped); }, [isFlipped]);

  const handleInteraction = () => {
    setFlipped(!flipped);
    if (onClick) onClick();
  };

  const isRed = suit === "hearts" || suit === "diamonds";
  // MY DEMON IDOL: Gold / Crimson for Red suits, Electric Cyan for Black suits
  const textColor = isRed ? "text-[#FCEE0A] drop-shadow-[0_0_8px_rgba(252,238,10,0.8)]" : "text-[#00F0FF] drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]";
  const suitSymbol = suitSymbols[suit];

  const dimensions = { sm: "w-16 h-24", md: "w-28 h-40", lg: "w-40 h-56" }[size];

  return (
    <div className={cn("relative cursor-pointer card-perspective", dimensions, className)} onClick={handleInteraction}>
      <div className={cn("w-full h-full transition-transform duration-600 transform-style-3d shadow-2xl rounded-xl", !flipped ? "rotate-y-180" : "rotate-y-0")}>
        
        {/* FRONT */}
        <div className={cn(
          "absolute inset-0 backface-hidden bg-[#0C1017] rounded-xl select-none overflow-hidden",
          isNeon ? "border-2 border-[#00F0FF] shadow-[0_0_25px_rgba(0,240,255,0.3)]" : "border-2 border-slate-800"
        )}>
          <CornerIndex value={value} suitSymbol={suitSymbol} textColor={textColor} size={size} position="top-left" />
          <div className={cn("absolute inset-0 flex flex-col items-center justify-center font-black tracking-tighter", textColor, size === "sm" ? "text-4xl" : "text-6xl")}>
            {value}
          </div>
          <CornerIndex value={value} suitSymbol={suitSymbol} textColor={textColor} size={size} position="bottom-right" />
        </div>

        {/* BACK */}
        <div
          className={cn(
            "absolute inset-0 backface-hidden rotate-y-180 rounded-xl flex items-center justify-center overflow-hidden bg-cover bg-center bg-[#070A10]",
            isNeon ? "border-2 border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.5)]" : "border-2 border-slate-800"
          )}
          style={skinImage ? { backgroundImage: `url('${skinImage}')` } : undefined}
        >
          {skinImage && <div className="absolute inset-0 bg-black/40 mix-blend-overlay" />}
          {!skinImage && (
            <div className="w-12 h-12 rounded-full border-2 border-[#00F0FF]/60 flex items-center justify-center font-orbitron font-black text-[10px] text-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.3)]">
              ARC 0
            </div>
          )}
        </div>
      </div>
    </div>
  );
}