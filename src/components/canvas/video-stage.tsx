"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface VideoStageProps {
  src?: string;
  poster?: string;
  className?: string;
  overlayOpacity?: number;
}

/**
 * ⚡ STAGE BACKDROP ENGINE V4.0 (Mono Pink Image Stage)
 * Swapped mp4 video loop with high-resolution herobg.jpg image backdrop.
 */
export default function VideoStage({ 
  src, 
  poster, 
  className,
  overlayOpacity = 0.35 
}: VideoStageProps) {
  const [activeSrc, setActiveSrc] = useState(src || "/images/casino (1).jpg");

  useEffect(() => {
    if (src) {
      setActiveSrc(src);
    }
  }, [src]);

  return (
    <div className={cn("fixed inset-0 z-0 overflow-hidden bg-[#080508] flex items-center justify-center pointer-events-none select-none", className)}>
      
      {/* 🖼️ BACKGROUND IMAGE BACKDROP: casino (1).jpg */}
      <img
        src="/images/casino (1).jpg"
        alt="Hero Background Stage"
        className="absolute inset-0 h-full w-full object-cover contrast-110 saturate-125 brightness-105 opacity-40 scale-105"
      />

      {/* 🧪 POST-PROCESSING LAYER 1: Mono-Pink Soft Glow Overlay */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none mix-blend-hard-light"
        style={{
          background: `linear-gradient(135deg, rgba(255,182,204,${overlayOpacity * 0.4}) 0%, rgba(201,131,154,${overlayOpacity * 0.3}) 100%)`,
        }}
      />
      
      {/* 🧪 LAYER 2: Depth Gradients */}
      <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-b from-[#080508] via-transparent to-[#080508] opacity-70" />
      <div className="absolute inset-0 z-20 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,transparent_30%,#080508_100%)] opacity-50" />

      {/* 🧪 LAYER 3: Micro Grid Hardware Texture */}
      <div className="absolute inset-0 z-30 pointer-events-none opacity-[0.05] bg-[linear-gradient(rgba(255,182,204,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,182,204,0.1)_1px,transparent_1px)] bg-[size:36px_36px]" />
    </div>
  );
}