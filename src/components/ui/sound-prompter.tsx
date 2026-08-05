"use client";

import React, { useState, useEffect, useRef } from "react";
import { Radio, Crosshair } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";

export function SoundPrompter() {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { play } = useSfx();

  useEffect(() => {
    const abortController = new AbortController();
    const handleEarlyInteraction = () => {
      clearTimeout(timer);
      abortController.abort();
    };

    const events = ["click", "touchstart", "keydown"];
    events.forEach((event) => {
      window.addEventListener(event, handleEarlyInteraction, { signal: abortController.signal, once: true });
    });

    const timer = setTimeout(() => {
      setIsVisible(true);
      abortController.abort();
    }, 1500);

    return () => { clearTimeout(timer); abortController.abort(); };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const handleInteraction = () => {
      play("success");
      const events = ["click", "touchstart", "keydown"];
      events.forEach((event) => window.removeEventListener(event, handleInteraction));

      if (containerRef.current) {
        gsap.to(containerRef.current, {
          y: -50, scale: 0.9, opacity: 0, duration: 0.4, ease: "power2.in",
          onComplete: () => setIsVisible(false),
        });
      }
    };

    const events = ["click", "touchstart", "keydown"];
    events.forEach((event) => window.addEventListener(event, handleInteraction, { once: true }));

    return () => events.forEach((event) => window.removeEventListener(event, handleInteraction));
  }, [isVisible, play]);

  useGSAP(() => {
    if (isVisible && containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        { y: -50, scale: 0.9, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.6, ease: "elastic.out(1, 0.5)" },
      );
    }
  }, { dependencies: [isVisible], scope: containerRef });

  if (!isVisible) return null;

  return (
    <aside ref={containerRef} className="fixed z-[999] pointer-events-none select-none top-10 left-1/2 -translate-x-1/2 w-max max-w-[90vw]">
      <div className="flex items-center gap-4 bg-background/95 backdrop-blur-2xl border-2 border-primary p-4 pr-8 rounded-full shadow-[0_0_40px_rgba(255,0,127,0.4)] glow-pink">
        
        {/* Radar Icon */}
        <div className="relative flex items-center justify-center w-12 h-12 shrink-0 rounded-full bg-primary/20 text-primary border border-primary">
          <Radio className="w-6 h-6 animate-pulse" /> 
          <span className="absolute inset-0 rounded-full border-2 border-primary animate-ping opacity-40" />
        </div>

        <div className="flex flex-col">
          <span className="text-sm font-black uppercase tracking-widest text-primary text-glow-pink">
            AUDIO UPLINK REQUIRED
          </span>
          <div className="flex items-center gap-2 mt-0.5">
            <Crosshair className="w-3 h-3 text-secondary animate-[spin_3s_linear_infinite]" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-secondary glow-cyan">
              [ Click Anywhere To Connect ]
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}