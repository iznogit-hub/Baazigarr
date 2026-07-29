"use client";

import { useEffect, useRef, useState } from "react";
import { useGameStore } from "@/store/gameStore";
import { cn } from "@/lib/utils";

const TIER_ASSETS = {
  beach: {
    video: "/videos/beach-day.mp4",
    poster: "/images/sectors/thumb (1).jpg",
  },
  cabana: {
    video: "/videos/neon-cabana.mp4",
    poster: "/images/sectors/thumb (2).jpg",
  },
  yacht: {
    video: "/videos/sovereign-yacht-night.mp4",
    poster: "/images/sectors/thumb (3).jpg",
  },
};

export default function AtmosphereLoop() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { currentTier } = useGameStore();

  const [activeTier, setActiveTier] = useState<keyof typeof TIER_ASSETS>("beach");
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const targetTier =
      (currentTier as keyof typeof TIER_ASSETS) in TIER_ASSETS
        ? (currentTier as keyof typeof TIER_ASSETS)
        : "beach";

    if (targetTier === activeTier) return;

    setIsFading(true);
    const fadeTimeout = setTimeout(() => {
      setActiveTier(targetTier);
      if (videoRef.current) {
        videoRef.current.load();
        videoRef.current.play().catch(() => {});
      }
      setIsFading(false);
    }, 500);

    return () => clearTimeout(fadeTimeout);
  }, [currentTier, activeTier]);

  const currentAsset = TIER_ASSETS[activeTier];

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#030306] pointer-events-none select-none">
      <video
        ref={videoRef}
        key={activeTier}
        poster={currentAsset.poster}
        className={cn(
          "absolute inset-0 w-full h-full object-cover scale-105 transform will-change-transform",
          "transition-opacity duration-500 ease-in-out",
          isFading ? "opacity-0" : "opacity-40"
        )}
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={currentAsset.video} type="video/mp4" />
      </video>

      {/* Cinematic vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030306]/85 via-transparent to-[#030306]/90 pointer-events-none" />
    </div>
  );
}