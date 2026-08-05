"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    gsap.set(cursor, { xPercent: -50, yPercent: -50, force3D: true });

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power3.out" });

    const handleMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div 
      ref={cursorRef} 
      className="pointer-events-none fixed top-0 left-0 z-[9999] hidden lg:flex items-center justify-center mix-blend-difference"
    >
      {/* VISUAL: GTA Target Lock (Cyan outer ring, Hot Pink core) */}
      <div className="relative w-8 h-8 flex items-center justify-center">
        <div className="absolute inset-0 border-2 border-secondary rounded-full opacity-60 animate-[spin_4s_linear_infinite]" />
        <div className="absolute inset-2 border border-secondary border-dashed rounded-full opacity-40 animate-[spin_3s_linear_reverse_infinite]" />
        <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_15px_rgba(255,0,127,1)]" />
      </div>
    </div>
  );
}