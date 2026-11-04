"use client";

import React from "react";
import { HackerText } from "@/components/ui/hacker-text";
import { Zap } from "lucide-react";

export default function AppLoading() {
  return (
    <div className="w-full h-[80dvh] flex flex-col items-center justify-center p-6 text-white select-none overflow-hidden font-sans">
      
      {/* BRANDED LOGO BADGE */}
      <div className="relative mb-6">
        <div className="w-16 h-16 rounded-2xl bg-[#00F0FF] flex items-center justify-center font-black text-[#070A10] text-2xl shadow-[0_0_40px_rgba(0,240,255,0.5)] animate-pulse font-orbitron">
          FS
        </div>
        <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-[#131923] border border-[#00F0FF] flex items-center justify-center rounded-full text-[#00F0FF]">
          <Zap size={12} className="animate-spin" />
        </div>
      </div>

      <h2 className="text-xs font-black uppercase tracking-[0.35em] text-[#00F0FF] mb-2 font-mono">
        <HackerText text="ARENA_LOADING // FAMOUS SOCIETY" speed={20} />
      </h2>

      <p className="text-[10px] font-mono text-[#94a3b8] uppercase tracking-widest mb-6">
        Establishing server handshake & game protocol...
      </p>

      {/* FAST FEEDBACK PROGRESS BAR */}
      <div className="w-56 h-1.5 bg-[#131923] border border-[#00F0FF]/30 overflow-hidden relative">
        <div className="h-full bg-gradient-to-r from-[#0284c7] to-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.8)] animate-[marquee_1.2s_linear_infinite]" />
      </div>

    </div>
  );
}
