"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export type Suit = "hearts" | "spades" | "diamonds" | "clubs";
export type CardValue = "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "J" | "Q" | "K" | "A";

export interface CardData {
  suit: Suit;
  value: CardValue;
}

interface PlayingCardProps extends CardData {
  isFlipped?: boolean;
  className?: string;
  isNeon?: boolean;
  variant?: "standard" | "premium";
  skinImage?: string; // NEW: Path to your custom deck background image
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
}

export const generateDeck = (): CardData[] => {
  const suits: Suit[] = ["hearts", "spades", "diamonds", "clubs"];
  const values: CardValue[] = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
  return suits.flatMap((suit) => values.map((value) => ({ suit, value })));
};

const suitSymbols = {
  hearts: "♥",
  diamonds: "♦",
  spades: "♠",
  clubs: "♣",
} as const;

// === PERFECT REAL-CARD PIP LAYOUTS ===
const pipLayouts: Record<number, Array<{ top: string; left: string; invert?: boolean }>> = {
  2: [{ top: "0%", left: "50%" }, { top: "100%", left: "50%", invert: true }],
  3: [
    { top: "0%", left: "50%" },
    { top: "50%", left: "50%" },
    { top: "100%", left: "50%", invert: true },
  ],
  4: [
    { top: "0%", left: "0%" },
    { top: "0%", left: "100%" },
    { top: "100%", left: "0%", invert: true },
    { top: "100%", left: "100%", invert: true },
  ],
  5: [
    { top: "0%", left: "0%" },
    { top: "0%", left: "100%" },
    { top: "50%", left: "50%" },
    { top: "100%", left: "0%", invert: true },
    { top: "100%", left: "100%", invert: true },
  ],
  6: [
    { top: "0%", left: "0%" },
    { top: "0%", left: "100%" },
    { top: "50%", left: "0%" },
    { top: "50%", left: "100%" },
    { top: "100%", left: "0%", invert: true },
    { top: "100%", left: "100%", invert: true },
  ],
  7: [
    { top: "0%", left: "0%" },
    { top: "0%", left: "100%" },
    { top: "25%", left: "50%" },
    { top: "50%", left: "0%" },
    { top: "50%", left: "100%" },
    { top: "100%", left: "0%", invert: true },
    { top: "100%", left: "100%", invert: true },
  ],
  8: [
    { top: "0%", left: "0%" },
    { top: "0%", left: "100%" },
    { top: "25%", left: "50%" },
    { top: "50%", left: "0%" },
    { top: "50%", left: "100%" },
    { top: "75%", left: "50%", invert: true },
    { top: "100%", left: "0%", invert: true },
    { top: "100%", left: "100%", invert: true },
  ],
  9: [
    { top: "0%", left: "0%" },
    { top: "0%", left: "100%" },
    { top: "33%", left: "0%" },
    { top: "33%", left: "100%" },
    { top: "50%", left: "50%" },
    { top: "67%", left: "0%", invert: true },
    { top: "67%", left: "100%", invert: true },
    { top: "100%", left: "0%", invert: true },
    { top: "100%", left: "100%", invert: true },
  ],
  10: [
    { top: "0%", left: "0%" },
    { top: "0%", left: "100%" },
    { top: "16%", left: "50%" },
    { top: "33%", left: "0%" },
    { top: "33%", left: "100%" },
    { top: "67%", left: "0%", invert: true },
    { top: "67%", left: "100%", invert: true },
    { top: "84%", left: "50%", invert: true },
    { top: "100%", left: "0%", invert: true },
    { top: "100%", left: "100%", invert: true },
  ],
};

const Pip = ({
  top,
  left,
  invert = false,
  suit,
  size,
}: {
  top: string;
  left: string;
  invert?: boolean;
  suit: Suit;
  size: "sm" | "md" | "lg";
}) => (
  <div
    className={cn(
      "absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center leading-none font-black drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]",
      invert && "rotate-180",
      size === "sm" ? "text-[1.05rem]" : size === "md" ? "text-[1.75rem]" : "text-[2.4rem]"
    )}
    style={{ top, left }}
  >
    {suitSymbols[suit]}
  </div>
);

// === PREMIUM CORNER INDEX ===
const CornerIndex = ({
  value,
  suitSymbol,
  textColor,
  size,
  position,
}: {
  value: CardValue;
  suitSymbol: string;
  textColor: string;
  size: "sm" | "md" | "lg";
  position: "top-left" | "bottom-right";
}) => (
  <div
    className={cn(
      "absolute flex flex-col items-center z-10",
      textColor,
      position === "top-left" ? "top-1.5 left-2" : "bottom-1.5 right-2 rotate-180"
    )}
  >
    <span
      className={cn(
        "font-bold tracking-tighter leading-none",
        size === "sm" ? "text-[0.95rem]" : size === "md" ? "text-[1.35rem]" : "text-[1.85rem]"
      )}
    >
      {value}
    </span>
    <span
      className={cn(
        "leading-none mt-0.5",
        size === "sm" ? "text-[0.55rem]" : size === "md" ? "text-[0.75rem]" : "text-[1rem]"
      )}
    >
      {suitSymbol}
    </span>
  </div>
);

export function PlayingCard({
  suit,
  value,
  isFlipped = true,
  className,
  isNeon = false,
  variant = "standard",
  skinImage,
  onClick,
  size = "md",
}: PlayingCardProps) {
  const [flipped, setFlipped] = useState(isFlipped);

  useEffect(() => {
    setFlipped(isFlipped);
  }, [isFlipped]);

  const handleInteraction = () => {
    if (onClick) onClick();
    else setFlipped(!flipped);
  };

  const isRed = suit === "hearts" || suit === "diamonds";
  const textColor = isRed ? "text-red-600" : "text-slate-900";
  const suitSymbol = suitSymbols[suit];

  const dimensions = {
    sm: "w-16 h-24",
    md: "w-28 h-40",
    lg: "w-40 h-56",
  }[size];

  const renderCenterContent = () => {
    if (["J", "Q", "K"].includes(value)) {
      return (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div
            className={cn(
              "font-black tracking-tighter opacity-10",
              textColor,
              size === "sm" ? "text-[3.5rem]" : size === "md" ? "text-[5.75rem]" : "text-[8.5rem]"
            )}
          >
            {value}
          </div>
          <div className={cn("mt-[-6px] opacity-40", textColor, size === "sm" ? "text-xl" : size === "md" ? "text-3xl" : "text-4xl")}>
            {suitSymbol}
          </div>
        </div>
      );
    }

    if (value === "A") {
      return (
        <div
          className={cn(
            "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-black leading-none",
            textColor,
            size === "sm" ? "text-[3rem]" : size === "md" ? "text-[4.75rem]" : "text-[6.5rem]"
          )}
        >
          {suitSymbol}
        </div>
      );
    }

    const num = parseInt(value);
    const positions = pipLayouts[num] || [];

    return (
      <div className="absolute inset-0 top-[22%] bottom-[22%] left-[24%] right-[24%]">
        {positions.map((pos, index) => (
          <Pip key={index} top={pos.top} left={pos.left} invert={pos.invert} suit={suit} size={size} />
        ))}
      </div>
    );
  };

  return (
    <div
      className={cn("relative cursor-pointer card-perspective", dimensions, className)}
      onClick={handleInteraction}
      role="button"
      aria-label={`${value} of ${suit}`}
    >
      <div
        className={cn(
          "w-full h-full transition-transform duration-600 transform-style-3d shadow-2xl rounded-[10px]",
          !flipped ? "rotate-y-180" : "rotate-y-0"
        )}
      >
        {/* FRONT */}
        <div
          className={cn(
            "absolute inset-0 backface-hidden bg-white rounded-[10px] select-none overflow-hidden",
            isNeon
              ? "border-[2.5px] border-purple-500 shadow-[0_0_25px_rgba(168,85,247,0.5)]"
              : "border border-slate-300",
            variant === "premium" && "bg-[repeating-linear-gradient(transparent,transparent_2px,#f8fafc_2px,#f8fafc_4px)]"
          )}
        >
          <CornerIndex value={value} suitSymbol={suitSymbol} textColor={textColor} size={size} position="top-left" />
          <div className={cn("absolute inset-0 z-0", textColor)}>
            {renderCenterContent()}
          </div>
          <CornerIndex value={value} suitSymbol={suitSymbol} textColor={textColor} size={size} position="bottom-right" />
          <div className="absolute inset-0 rounded-[10px] shadow-[inset_0_0_8px_rgba(0,0,0,0.08)] pointer-events-none" />
        </div>

        {/* BACK */}
        <div
          className={cn(
            "absolute inset-0 backface-hidden rotate-y-180 rounded-[10px] flex items-center justify-center overflow-hidden bg-cover bg-center",
            isNeon ? "border-2 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.5)]" : "border-2 border-slate-700",
            // Fallback CSS backgrounds if no skin image is provided
            !skinImage && isNeon && "bg-gradient-to-br from-purple-950 via-slate-900 to-indigo-950",
            !skinImage && !isNeon && "bg-[repeating-linear-gradient(45deg,#0f172a,#1e3a8a_12px,#0f172a_24px)]"
          )}
          style={skinImage ? { backgroundImage: `url('${skinImage}')` } : undefined}
        >
          {/* Subtle overlay to ensure the image sits nicely as a card back */}
          {skinImage && <div className="absolute inset-0 bg-black/10" />}

          {/* Only show these default icons if NO skinImage is provided */}
          {!skinImage && isNeon && (
            <div className="w-11 h-11 border border-purple-400/60 rotate-45 flex items-center justify-center shadow-[0_0_18px_rgba(168,85,247,0.7)]">
              <span className="text-purple-400 text-3xl -rotate-45">✦</span>
            </div>
          )}
          {!skinImage && !isNeon && (
            <div className="text-white/25 text-4xl font-black tracking-[0.25em] rotate-[-18deg] select-none">
              SYNDICATE
            </div>
          )}
        </div>
      </div>
    </div>
  );
}