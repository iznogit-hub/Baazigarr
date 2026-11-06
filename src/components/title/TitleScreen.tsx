"use client";

import React, { useState } from "react";

interface TitleScreenProps {
  onStartComplete?: (player: any) => void;
}

export default function TitleScreen({ onStartComplete }: TitleScreenProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleStartClick = () => {
    if (isProcessing) return;

    // 1. Immediately disable button to prevent double-clicks
    setIsProcessing(true);
    setErrorMessage(null);

    // Bypassing auth and SQL database player creation for now as requested
    const guestPlayer = {
      id: "guest_player",
      auth_user_id: "local_guest",
      username: "Hunter",
      level: 1,
      exp: 0,
      stamina: 100,
      gold: 500,
      diamonds: 50,
      starter_character: "Kai",
      created_at: new Date().toISOString(),
    };

    setTimeout(() => {
      if (onStartComplete) {
        onStartComplete(guestPlayer);
      }
    }, 150);
  };

  return (
    <div
      className="fixed inset-0 z-[999999] w-screen h-[100dvh] overflow-hidden bg-[#E5DDD2] flex items-center justify-center select-none"
      style={{ userSelect: "none", touchAction: "manipulation" }}
    >
      {/* 16:9 Full-bleed Title Screen Artwork */}
      <img
        src="/assets/ui/title_screen.jpg"
        alt="My Demon Idol Title"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        draggable={false}
      />

      {/* START Interactive Button - Placed exactly over the artwork's START banner */}
      <div className="absolute bottom-[9.5%] sm:bottom-[10%] left-1/2 -translate-x-1/2 flex flex-col items-center justify-center w-[250px] sm:w-[279px] z-10">
        <button
          type="button"
          onClick={handleStartClick}
          disabled={isProcessing}
          aria-label="Start Game"
          className="group relative w-full border-none bg-transparent p-0 outline-none cursor-pointer disabled:cursor-not-allowed transition-all duration-150 hover:opacity-85 active:scale-[0.98] disabled:opacity-50"
        >
          <img
            src="/assets/ui/start_button_banner.png"
            alt="START"
            className="w-full h-auto pointer-events-none select-none block drop-shadow-sm"
            draggable={false}
          />
        </button>

        {/* Minimal Non-Blocking Error Notice */}
        {errorMessage && (
          <div className="mt-1.5 px-3 py-1 bg-black/80 text-white text-[10px] sm:text-[11px] font-sans tracking-wide text-center rounded-sm">
            {errorMessage}
          </div>
        )}
      </div>
    </div>
  );
}
