"use client";

import { useEffect, useState } from "react";
import { useGameStore } from "@/store/gameStore";
import { cn } from "@/lib/utils";

const TIER_ASSETS = {
  beach: {
    image: "/images/herobg.jpg",
    poster: "/images/sectors/thumb (1).jpg",
  },
  cabana: {
    image: "/images/herobg.jpg",
    poster: "/images/sectors/thumb (2).jpg",
  },
  yacht: {
    image: "/images/herobg.jpg",
    poster: "/images/sectors/thumb (3).jpg",
  },
};

export default function AtmosphereLoop() {
  const { currentTier } = useGameStore();

  const [activeTier, setActiveTier] = useState<keyof typeof TIER_ASSETS>("beach");
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const targetTier =
      (currentTier as keyof typeof TIER_ASSETS) in TIER_ASSETS
        ? (currentTier as keyof typeof TIER_ASSETS)
        : "beach";

    if (targetTier === activeTier) return;

    setIsFading(true);
    const fadeTimeout = setTimeout(() => {
      setActiveTier(targetTier);
      setIsFading(false);
    }, 300);

    return () => clearTimeout(fadeTimeout);
  }, [currentTier, activeTier]);

  const currentAsset = TIER_ASSETS[activeTier];

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#080508] pointer-events-none select-none">
      <img
        key={activeTier}
        src={currentAsset.image}
        alt="Atmosphere Background"
        className={cn(
          "absolute inset-0 w-full h-full object-cover scale-105 transform will-change-transform contrast-110 saturate-125",
          "transition-opacity duration-500 ease-in-out",
          isFading ? "opacity-0" : "opacity-45"
        )}
      />

      {/* Cinematic vignette & mono pink ambient tint */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080508]/85 via-[#080508]/60 to-[#080508]/90 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,182,204,0.06)_0%,transparent_70%)] pointer-events-none" />
    </div>
  );
}