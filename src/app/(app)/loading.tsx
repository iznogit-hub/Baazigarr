"use client";

import React from "react";
import { HackerText } from "@/components/ui/hacker-text";
import { Zap } from "lucide-react";

export default function AppLoading() {
  return (
    <div className="w-full h-[80dvh] flex flex-col items-center justify-center p-6 text-white select-none overflow-hidden font-sans">
      
      {/* BRANDED LOGO BADGE */}
      <div className="relative mb-6">
        <div className="w-16 h-16 rounded-2xl bg-[#FFB6CC] flex items-center justify-center font-black text-[#080508] text-2xl shadow-[0_0_40px_rgba(255,182,204,0.5)] animate-pulse font-orbitron">
          FS
        </div>
        <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-[#1a1214] border border-[#FFB6CC] flex items-center justify-center rounded-full text-[#FFB6CC]">
          <Zap size={12} className="animate-spin" />
        </div>
      </div>

      <h2 className="text-xs font-black uppercase tracking-[0.35em] text-[#FFB6CC] mb-2 font-mono">
        <HackerText text="ARENA_LOADING // FAMOUS SOCIETY" speed={20} />
      </h2>

      <p className="text-[10px] font-mono text-[#8a7076] uppercase tracking-widest mb-6">
        Establishing server handshake & game protocol...
      </p>

      {/* FAST FEEDBACK PROGRESS BAR */}
      <div className="w-56 h-1.5 bg-[#1a1214] border border-[#FFB6CC]/30 overflow-hidden relative">
        <div className="h-full bg-gradient-to-r from-[#c9839a] to-[#FFB6CC] shadow-[0_0_12px_rgba(255,182,204,0.8)] animate-[marquee_1.2s_linear_infinite]" />
      </div>

    </div>
  );
}
