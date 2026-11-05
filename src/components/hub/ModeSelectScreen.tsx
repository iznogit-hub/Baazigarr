"use client";

import React, { useState } from "react";

export type GameModeSelection =
  | "STORY"
  | "ARCADE"
  | "VERSUS_1V1"
  | "VERSUS_3V3"
  | "TRAINING"
  | "STORE"
  | "SETTINGS";

interface ModeSelectScreenProps {
  onSelectMode?: (mode: GameModeSelection) => void;
  onBackToTitle?: () => void;
}

export default function ModeSelectScreen({
  onSelectMode,
  onBackToTitle,
}: ModeSelectScreenProps) {
  const [disabled, setDisabled] = useState(false);
  const [showVersusModal, setShowVersusModal] = useState(false);

  // Briefly disable interactions on click to prevent double clicks then trigger transition
  const handleCardClick = (mode: "STORY" | "ARCADE" | "TRAINING") => {
    if (disabled) return;
    setDisabled(true);
    setTimeout(() => {
      onSelectMode?.(mode);
    }, 180);
  };

  const handleVersusClick = () => {
    if (disabled) return;
    setDisabled(true);
    setShowVersusModal(true);
    setTimeout(() => {
      setDisabled(false);
    }, 150);
  };

  const handleVersusOption = (format: "VERSUS_1V1" | "VERSUS_3V3") => {
    if (disabled) return;
    setDisabled(true);
    setTimeout(() => {
      setShowVersusModal(false);
      onSelectMode?.(format);
    }, 180);
  };

  const handleAuxClick = (dest: "STORE" | "SETTINGS") => {
    if (disabled) return;
    setDisabled(true);
    setTimeout(() => {
      onSelectMode?.(dest);
    }, 180);
  };

  const handleBackClick = () => {
    if (disabled) return;
    setDisabled(true);
    setTimeout(() => {
      onBackToTitle?.();
    }, 180);
  };

  return (
    <div
      className="fixed inset-0 z-[999999] w-screen h-[100dvh] overflow-hidden bg-[#E5DDD2] flex items-center justify-center select-none"
      style={{ userSelect: "none", touchAction: "manipulation" }}
    >
      {/* 16:9 Full-bleed Mode Select Artwork Background */}
      <img
        src="/assets/ui/mode_select.jpg"
        alt="My Demon Idol Mode Select"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        draggable={false}
      />

      {/* Mode Cards Row - Aligned over the artwork's 4 cards */}
      <div className="absolute top-[43.5%] left-1/2 -translate-x-1/2 w-[78%] max-w-[820px] grid grid-cols-4 gap-2 sm:gap-3.5 z-10 pointer-events-auto">
        {/* 1. STORY CARD */}
        <button
          type="button"
          onClick={() => handleCardClick("STORY")}
          disabled={disabled}
          aria-label="Story Mode"
          className="group relative w-full p-0 border-none bg-transparent outline-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <img
            src="/assets/ui/cards/card_story.png"
            alt="STORY"
            className="w-full h-auto block select-none pointer-events-none"
            draggable={false}
          />
        </button>

        {/* 2. ARCADE CARD */}
        <button
          type="button"
          onClick={() => handleCardClick("ARCADE")}
          disabled={disabled}
          aria-label="Arcade Mode"
          className="group relative w-full p-0 border-none bg-transparent outline-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <img
            src="/assets/ui/cards/card_arcade.png"
            alt="ARCADE"
            className="w-full h-auto block select-none pointer-events-none"
            draggable={false}
          />
        </button>

        {/* 3. VERSUS CARD (Highlighted) */}
        <button
          type="button"
          onClick={handleVersusClick}
          disabled={disabled}
          aria-label="Versus Mode"
          className="group relative w-full p-0 border-none bg-transparent outline-none cursor-pointer transition-all duration-150 hover:opacity-95 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <img
            src="/assets/ui/cards/card_versus.png"
            alt="VERSUS"
            className="w-full h-auto block select-none pointer-events-none"
            draggable={false}
          />
        </button>

        {/* 4. TRAINING CARD */}
        <button
          type="button"
          onClick={() => handleCardClick("TRAINING")}
          disabled={disabled}
          aria-label="Training Mode"
          className="group relative w-full p-0 border-none bg-transparent outline-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <img
            src="/assets/ui/cards/card_training.png"
            alt="TRAINING"
            className="w-full h-auto block select-none pointer-events-none"
            draggable={false}
          />
        </button>
      </div>

      {/* Functional B BACK Button */}
      <div className="absolute bottom-[4.8%] left-1/2 -translate-x-1/2 z-20">
        <button
          type="button"
          onClick={handleBackClick}
          disabled={disabled}
          aria-label="Back to Title Screen"
          className="group relative p-0 border-none bg-transparent outline-none cursor-pointer transition-all duration-150 hover:opacity-80 active:scale-[0.96] disabled:opacity-50"
        >
          <img
            src="/assets/ui/cards/btn_back.png"
            alt="BACK"
            className="h-5 sm:h-6 w-auto block select-none pointer-events-none"
            draggable={false}
          />
        </button>
      </div>

      {/* Unobtrusive STORE Button (Bottom Left Corner) */}
      <button
        type="button"
        onClick={() => handleAuxClick("STORE")}
        disabled={disabled}
        aria-label="Store"
        className="absolute bottom-3 left-4 sm:bottom-4 sm:left-6 z-20 bg-[#18181B]/85 hover:bg-[#18181B] text-[#F5F2EB] border border-[#18181B]/40 px-3.5 py-1.5 rounded-sm text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.18em] uppercase transition-all duration-150 active:scale-95 disabled:opacity-50 cursor-pointer"
      >
        STORE
      </button>

      {/* Unobtrusive SETTINGS Button (Bottom Right Corner) */}
      <button
        type="button"
        onClick={() => handleAuxClick("SETTINGS")}
        disabled={disabled}
        aria-label="Settings"
        className="absolute bottom-3 right-4 sm:bottom-4 sm:right-6 z-20 bg-[#18181B]/85 hover:bg-[#18181B] text-[#F5F2EB] border border-[#18181B]/40 px-3.5 py-1.5 rounded-sm text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.18em] uppercase transition-all duration-150 active:scale-95 disabled:opacity-50 cursor-pointer"
      >
        SETTINGS
      </button>

      {/* Minimal VERSUS Sub-Choice Overlay (1v1 or 3v3 only) */}
      {showVersusModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="w-full max-w-[320px] bg-[#FAF8F4] border-2 border-[#18181B] shadow-[8px_8px_0px_#18181B] p-5 flex flex-col items-center select-none">
            {/* Modal Title */}
            <div className="text-[14px] font-sans font-bold text-[#18181B] tracking-[0.2em] uppercase">
              VERSUS MODE
            </div>
            <div className="text-[10px] font-sans text-[#18181B]/70 tracking-[0.15em] uppercase mt-1 mb-5">
              SELECT CLASH FORMAT
            </div>

            {/* 1v1 Option */}
            <button
              type="button"
              onClick={() => handleVersusOption("VERSUS_1V1")}
              className="w-full py-2.5 bg-[#18181B] text-[#FAF8F4] font-sans font-bold text-xs tracking-[0.2em] uppercase mb-2.5 hover:bg-[#27272A] active:scale-[0.98] transition-all cursor-pointer border border-[#18181B]"
            >
              1v1 DUEL
            </button>

            {/* 3v3 Option */}
            <button
              type="button"
              onClick={() => handleVersusOption("VERSUS_3V3")}
              className="w-full py-2.5 bg-[#C73E2E] text-white font-sans font-bold text-xs tracking-[0.2em] uppercase mb-4 hover:bg-[#D94837] active:scale-[0.98] transition-all cursor-pointer border border-[#C73E2E]"
            >
              3v3 SQUAD
            </button>

            {/* Cancel Button */}
            <button
              type="button"
              onClick={() => setShowVersusModal(false)}
              className="text-[10px] font-sans font-semibold text-[#18181B]/80 hover:text-[#18181B] tracking-[0.18em] uppercase cursor-pointer"
            >
              CANCEL
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
