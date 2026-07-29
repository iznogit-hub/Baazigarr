"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { Crosshair } from "lucide-react";
import { HackerText } from "@/components/ui/hacker-text";
import { cn } from "@/lib/utils";

interface RadarSweepProps {
  onSweepComplete: () => void;
}

export default function RadarSweep({ onSweepComplete }: RadarSweepProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onSweepComplete();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onSweepComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-[#08060a] flex flex-col items-center justify-center overflow-hidden font-mono select-none">
      {/* Background hero image, dimmed into the black */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          priority
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08060a] via-[#08060a]/80 to-[#08060a]" />
      </div>

      {/* Blueprint grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,177,133,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,177,133,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="text-[#ffb185] mb-12 text-center z-10">
        <div className="text-[10px] uppercase tracking-[0.35em] mb-2 opacity-70">
          Uplink Established
        </div>
        <h2 className="text-2xl font-black uppercase tracking-widest">
          <HackerText text="SCANNING_SECTOR" speed={30} />
        </h2>
      </div>

      {/* Radar apparatus */}
      <div className="relative w-72 h-72 rounded-full border border-[#ffb185]/20 flex items-center justify-center shadow-[0_0_60px_rgba(255,177,133,0.14)] z-10">
        <div
          className="absolute inset-0 rounded-full border border-[#ffb185]/25 animate-ping"
          style={{ animationDuration: "3s" }}
        />
        <div className="absolute inset-8 rounded-full border border-[#ffb185]/10" />
        <div className="absolute inset-16 rounded-full border border-[#ffb185]/10" />

        <div className="absolute inset-0 rounded-full overflow-hidden">
          <div className="absolute top-1/2 left-1/2 w-36 h-36 origin-top-left bg-gradient-to-br from-[#ff7a59]/35 to-transparent animate-[spin_1.5s_linear_infinite]" />
        </div>

        <Crosshair size={30} className="text-[#ff8c5a] relative z-10 opacity-70" />
      </div>

      <div className="mt-12 text-[10px] text-neutral-500 uppercase tracking-[0.3em] z-10 animate-pulse">
        Searching for active operatives...
      </div>
    </div>
  );
}