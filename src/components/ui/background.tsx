"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// ─────────────────────────────────────────────────────────────────────────────
// Famous Society — Background Component
// Aesthetic: Void Black + Baby Pink (#FFB6CC) hue lights, disco shafts, orbs
// Zero blue / cyan / purple anywhere.
// ─────────────────────────────────────────────────────────────────────────────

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

      {/* ── LAYER 0: Void Black base ── */}
      <div className="absolute inset-0 bg-[#080508]" />

      {/* ── LAYER 1: Mouse-tracked baby-pink ambient haze ── */}
      <div
        className="absolute inset-0 transition-all duration-700 ease-out"
        style={{
          background: `
            radial-gradient(ellipse 65% 45% at ${gradX}% ${gradY}%, rgba(255,182,204,0.08) 0%, transparent 70%),
            radial-gradient(ellipse 50% 35% at 15% 85%, rgba(255,182,204,0.05) 0%, transparent 65%),
            radial-gradient(ellipse 55% 40% at 85% 10%, rgba(201,131,154,0.04) 0%, transparent 60%)
          `
        }}
      />

      {/* ── LAYER 2: Dark grey micro grid ── */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,182,204,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,182,204,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* ── LAYER 3: Baby-pink disco light shafts (animated) ── */}
      <motion.div
        animate={{ opacity: [0.04, 0.12, 0.04], scaleY: [1, 1.08, 1], x: [0, 6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-[18%] w-[2px] h-full bg-gradient-to-b from-transparent via-[#FFB6CC] to-transparent"
        style={{ filter: "blur(2px)" }}
      />
      <motion.div
        animate={{ opacity: [0.03, 0.09, 0.03], scaleY: [1, 1.05, 1], x: [0, -8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-0 left-[38%] w-[1px] h-full bg-gradient-to-b from-transparent via-[#FFB6CC] to-transparent"
        style={{ filter: "blur(3px)" }}
      />
      <motion.div
        animate={{ opacity: [0.05, 0.14, 0.05], scaleY: [1, 1.1, 1], x: [0, 5, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        className="absolute top-0 right-[22%] w-[2px] h-full bg-gradient-to-b from-transparent via-[#FFB6CC] to-transparent"
        style={{ filter: "blur(2px)" }}
      />
      <motion.div
        animate={{ opacity: [0.02, 0.07, 0.02], scaleY: [1, 1.06, 1], x: [0, -4, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 6 }}
        className="absolute top-0 right-[50%] w-[1px] h-full bg-gradient-to-b from-transparent via-[#c9839a] to-transparent"
        style={{ filter: "blur(4px)" }}
      />

      {/* ── LAYER 4: Disco orb blobs ── */}
      <motion.div
        animate={{ scale: [1, 1.18, 1], opacity: [0.06, 0.14, 0.06] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(255,182,204,0.18) 0%, transparent 70%)", filter: "blur(80px)" }}
      />
      <motion.div
        animate={{ scale: [1, 1.22, 1], opacity: [0.05, 0.12, 0.05] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3.5 }}
        className="absolute -bottom-24 -right-24 w-[500px] h-[500px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(201,131,154,0.15) 0%, transparent 70%)", filter: "blur(100px)" }}
      />
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 7 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(255,182,204,0.06) 0%, transparent 65%)", filter: "blur(120px)" }}
      />

      {/* ── LAYER 5: Subtle CRT scanlines ── */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: "linear-gradient(transparent 50%, rgba(0,0,0,0.9) 50%)",
          backgroundSize: "100% 4px",
        }}
      />

      {/* ── LAYER 6: Edge vignette ── */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(8,5,8,0.75)_100%)]" />
    </div>
  );
}