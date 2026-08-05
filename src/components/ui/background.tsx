"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Background({ variant = "carnival" }: { variant?: "carnival" | "arena" | "minimal" }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const gradX = mousePos.x * 100;
  const gradY = mousePos.y * 100;

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 overflow-hidden pointer-events-none">

      {/* === BASE LAYER: Abyss Black === */}
      <div className="absolute inset-0 bg-[#02010a]" />

      {/* === AMBIENT GRADIENT ORBS (mouse-tracked) === */}
      <div
        className="absolute inset-0 transition-all duration-700 ease-out"
        style={{
          background: `
            radial-gradient(ellipse 70% 50% at ${gradX}% ${gradY}%, rgba(168,85,247,0.10) 0%, transparent 70%),
            radial-gradient(ellipse 80% 60% at 20% 80%, rgba(6,182,212,0.07) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 10%, rgba(236,72,153,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 90% 70% at 50% 100%, rgba(245,158,11,0.04) 0%, transparent 70%)
          `
        }}
      />

      {/* === CARNIVAL GRID === */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(rgba(168,85,247,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6,182,212,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* === ANIMATED GLOW ORBS === */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.12, 0.2, 0.12] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-cyan-500/15 rounded-full blur-[140px]"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.08, 0.15, 0.08] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 6 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/08 rounded-full blur-[160px]"
      />

      {/* === CRT SCANLINES === */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: "linear-gradient(transparent 50%, rgba(0,0,0,0.8) 50%)",
          backgroundSize: "100% 4px",
        }}
      />

      {/* === VIGNETTE === */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(2,1,10,0.6)_100%)]" />
    </div>
  );
}