"use client";

import React, { useState } from "react";
import { auth } from "@/lib/firebase";
import { signInAnonymously } from "firebase/auth";

interface TitleScreenProps {
  onStartComplete?: (player: any) => void;
}

export default function TitleScreen({ onStartComplete }: TitleScreenProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleStartClick = async () => {
    if (isProcessing) return;

    // 1. Immediately disable button to prevent double-clicks
    setIsProcessing(true);
    setErrorMessage(null);

    try {
      // 2. Trigger secure authentication (proper session / guest-to-account upgrade path)
      let currentAuthUser = auth.currentUser;
      if (!currentAuthUser) {
        const credential = await signInAnonymously(auth);
        currentAuthUser = credential.user;
      }

      if (!currentAuthUser?.uid) {
        throw new Error("Unable to establish secure authentication session.");
      }

      // 3. Send POST request to create player record in SQL database
      const response = await fetch("/api/player", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          authUserId: currentAuthUser.uid,
          username: currentAuthUser.isAnonymous
            ? `Hunter_${currentAuthUser.uid.slice(-4).toUpperCase()}`
            : currentAuthUser.displayName || "Hunter",
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to initialize player database record.");
      }

      const data = await response.json();

      // 4. On success, transition to next screen
      if (onStartComplete) {
        onStartComplete(data.player);
      }
    } catch (err: any) {
      console.error("Title Screen Start Error:", err);
      // 5. On failure, show minimal non-blocking error and re-enable button
      setErrorMessage(err?.message || "Connection failed. Please tap START again.");
      setIsProcessing(false);
    }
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
