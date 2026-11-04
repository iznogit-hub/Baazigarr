"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ParallaxHeroProps {
  imageSrc: string;
  alt?: string;
  overlayOpacity?: number;
  height?: string;
  children?: React.ReactNode;
  className?: string;
  lightning?: boolean;
}

export function ParallaxHero({
  imageSrc,
  alt = "Hero Parallax Image",
  overlayOpacity = 0.45,
  height = "min-h-[200px]",
  children,
  className,
  lightning = true,
}: ParallaxHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <div
      ref={ref}
      className={cn(
        "relative w-full overflow-hidden rounded-2xl border border-[#00F0FF]/30 shadow-2xl [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,20px_100%,0_calc(100%-20px))]",
        height,
        className
      )}
    >
      {/* Parallax Background Image */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 z-0 w-full h-full"
      >
        <img
          src={imageSrc}
          alt={alt}
          className="w-full h-full object-cover contrast-110 saturate-125"
        />
      </motion.div>

      {/* ⚡ Electric Lightning Flash Overlay */}
      {lightning && (
        <>
          <div className="absolute inset-0 z-[5] pointer-events-none bg-white/20 mix-blend-overlay animate-lightning" />
          <div className="absolute inset-0 z-[5] pointer-events-none bg-[#00F0FF]/20 mix-blend-color-dodge animate-lightning" style={{ animationDelay: '2.1s' }} />
        </>
      )}

      {/* Dark / Pink Vignette Overlay */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: `linear-gradient(180deg, rgba(8,5,8,${overlayOpacity * 0.4}) 0%, rgba(8,5,8,${overlayOpacity}) 100%)`,
        }}
      />

      <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(8,5,8,0.7)_100%)]" />

      {/* Content Container */}
      <div className="relative z-20 w-full h-full p-6 md:p-8 flex flex-col justify-end">
        {children}
      </div>
    </div>
  );
}
