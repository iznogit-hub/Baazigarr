"use client";

import React, { useState } from "react";

export interface Fighter {
  id: string;
  name: string;
  portrait: string;
  preview: string;
}

const FIGHTERS: Fighter[] = [
  {
    id: "mira",
    name: "MIRA",
    portrait: "/assets/ui/fighters/portrait_mira.png",
    preview: "/assets/ui/fighters/preview_mira.png",
  },
  {
    id: "sena",
    name: "SENA",
    portrait: "/assets/ui/fighters/portrait_sena.png",
    preview: "/assets/ui/fighters/preview_sena.png",
  },
  {
    id: "yuna",
    name: "YUNA",
    portrait: "/assets/ui/fighters/portrait_yuna.png",
    preview: "/assets/ui/fighters/preview_yuna.png",
  },
  {
    id: "ren",
    name: "REN",
    portrait: "/assets/ui/fighters/portrait_ren.png",
    preview: "/assets/ui/fighters/preview_ren.png",
  },
  {
    id: "tao",
    name: "TAO",
    portrait: "/assets/ui/fighters/portrait_tao.png",
    preview: "/assets/ui/fighters/preview_tao.png",
  },
  {
    id: "jin",
    name: "JIN",
    portrait: "/assets/ui/fighters/portrait_jin.png",
    preview: "/assets/ui/fighters/preview_jin.png",
  },
];

interface FighterSelectScreenProps {
  currentMode?: string;
  onConfirmFighter?: (fighter: Fighter) => void;
  onBack?: () => void;
}

export default function FighterSelectScreen({
  currentMode = "VERSUS",
  onConfirmFighter,
  onBack,
}: FighterSelectScreenProps) {
  const [selectedFighter, setSelectedFighter] = useState<Fighter>(FIGHTERS[0]);
  const [isConfirming, setIsConfirming] = useState(false);

  const handleSelectFighter = (fighter: Fighter) => {
    setSelectedFighter(fighter);
  };

  const handleConfirm = () => {
    if (isConfirming) return;
    setIsConfirming(true);

    // Store selected character for current mode
    try {
      if (typeof window !== "undefined") {
        localStorage.setItem(`selected_fighter_${currentMode}`, JSON.stringify(selectedFighter));
        localStorage.setItem("selected_fighter_global", JSON.stringify(selectedFighter));
      }
    } catch (e) {
      console.warn("Storage failed", e);
    }

    setTimeout(() => {
      onConfirmFighter?.(selectedFighter);
    }, 180);
  };

  return (
    <div
      className="fixed inset-0 z-[999999] w-screen h-[100dvh] overflow-hidden bg-[#E5DDD2] flex items-center justify-center select-none"
      style={{ userSelect: "none", touchAction: "manipulation" }}
    >
      {/* 16:9 Full-bleed Fighter Select Artwork Background */}
      <img
        src="/assets/ui/fighter_select.jpg"
        alt="Fighter Select Background"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        draggable={false}
      />

      {/* 6 Selectable Character Portraits Row */}
      <div className="absolute top-[28.5%] left-[1.5%] w-[60%] max-w-[620px] grid grid-cols-6 gap-1.5 sm:gap-2 z-20">
        {FIGHTERS.map((fighter) => {
          const isSelected = selectedFighter.id === fighter.id;
          return (
            <div key={fighter.id} className="flex flex-col items-center w-full">
              {/* Portrait Button */}
              <button
                type="button"
                onClick={() => handleSelectFighter(fighter)}
                aria-label={`Select ${fighter.name}`}
                className={`relative w-full aspect-[99/274] overflow-hidden p-0 bg-transparent outline-none cursor-pointer transition-all duration-150 active:scale-[0.98] ${
                  isSelected
                    ? "border-2 border-[#C73E2E] shadow-[0_0_14px_rgba(199,62,46,0.85)] z-10"
                    : "border border-[#18181B]/50 hover:border-[#18181B]/80 opacity-90 hover:opacity-100"
                }`}
              >
                <img
                  src={fighter.portrait}
                  alt={fighter.name}
                  className="w-full h-full object-cover object-center select-none pointer-events-none"
                  draggable={false}
                />
              </button>

              {/* Name Label Box */}
              <div
                className={`w-full mt-1.5 py-1 px-0.5 text-center transition-colors duration-150 ${
                  isSelected
                    ? "bg-[#6A2119] border border-[#C73E2E] text-white shadow-sm"
                    : "bg-[#E0D8CA] border border-[#18181B]/40 text-[#18181B]"
                }`}
              >
                {isSelected && (
                  <div className="text-[8px] leading-none mb-0.5 text-[#E55E4E]">✦</div>
                )}
                <span className="text-[10px] sm:text-[11px] font-sans font-bold tracking-[0.16em] uppercase block leading-tight">
                  {fighter.name}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Large Character Preview on Right (updates dynamically when selected) */}
      <div className="absolute top-[2%] right-[2%] w-[38%] max-w-[390px] h-[60%] flex items-end justify-center pointer-events-none z-10 overflow-hidden">
        <img
          src={selectedFighter.preview}
          alt={selectedFighter.name}
          className="max-h-full max-w-full object-contain object-bottom select-none drop-shadow-md"
          draggable={false}
        />
      </div>

      {/* CONFIRM Button - Bottom Right */}
      <div className="absolute bottom-[4.8%] right-[5%] z-20 w-[240px] sm:w-[280px]">
        <button
          type="button"
          onClick={handleConfirm}
          disabled={isConfirming}
          aria-label="Confirm Fighter Selection"
          className="group relative w-full border-none bg-transparent p-0 outline-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <img
            src="/assets/ui/fighters/btn_confirm.png"
            alt="CONFIRM"
            className="w-full h-auto block select-none pointer-events-none drop-shadow-sm"
            draggable={false}
          />
        </button>
      </div>

      {/* BACK Button - Bottom Left */}
      <button
        type="button"
        onClick={onBack}
        aria-label="Back to Main Hub"
        className="absolute bottom-4 left-6 z-20 flex items-center gap-1.5 px-3 py-1.5 bg-[#18181B]/80 hover:bg-[#18181B] text-[#F5F2EB] border border-[#18181B]/30 rounded-sm text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.16em] uppercase transition-all duration-150 active:scale-95 cursor-pointer"
      >
        <svg
          viewBox="0 0 20 20"
          className="w-3.5 h-3.5 fill-none stroke-currentColor stroke-2"
        >
          <path d="M12 4l-6 6 6 6" />
        </svg>
        <span>BACK</span>
      </button>
    </div>
  );
}
