"use client";

import { Crosshair, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { HackerText } from "@/components/ui/hacker-text";

export default function PlayerStatusCard({ userData, className }: { userData: any, className?: string }) {
  const score = userData?.wallet?.popCoins || userData?.wallet?.credits || 0;
  
  // Tactical Ranking Math
  const rank = score > 100000 ? "KINGPIN" : score > 10000 ? "BOSS" : "HUSTLER";
  const wantedStars = score > 100000 ? 5 : score > 10000 ? 3 : 1;

  return (
    <div className={cn(
      "relative w-full bg-[#0d0b0e]/90 backdrop-blur-xl border border-[#FFB6CC]/10 p-5 flex flex-col group overflow-hidden transition-all duration-300 hover:border-[#FFB6CC]/30",
      "[clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,20px_100%,0_calc(100%-20px))]",
      className
    )}>
      
      {/* Dynamic Grid Background Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
      
      {/* Sweep Scanner Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FFB6CC]/03 to-transparent h-[200%] -translate-y-full group-hover:animate-[scan_3s_ease-in-out_infinite] pointer-events-none" />

      {/* Wanted Stars */}
      <div className="flex justify-between items-start mb-6 z-10">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} className={cn(
              "transition-all duration-500",
              i < wantedStars 
                ? "text-[#ffb185] fill-[#ffb185] drop-shadow-[0_0_8px_rgba(255,177,133,0.8)] scale-110" 
                : "text-neutral-800 fill-transparent"
            )} />
          ))}
        </div>
        <div className="text-[9px] font-mono text-[#FFB6CC]/70 uppercase tracking-widest bg-[#FFB6CC]/06 px-2 py-1 border border-[#FFB6CC]/15">
          Status: {userData?.membership?.isVIP ? "VIP" : "GHOST"}
        </div>
      </div>

      <div className="mb-6 z-10">
        <h2 className="text-2xl font-black text-white uppercase tracking-widest drop-shadow-md">
          <HackerText text={userData?.username || "UNKNOWN_OP"} />
        </h2>
        <div className="inline-flex items-center gap-1.5 mt-1 text-red-500 text-[10px] font-black uppercase tracking-widest drop-shadow-[0_0_10px_rgba(239,68,68,0.6)]">
          <Crosshair size={12} /> {rank}
        </div>
      </div>

      <div className="bg-black/60 border border-white/5 p-4 z-10 relative">
        {/* Decorative corner cut on the inner box */}
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#FFB6CC]/30" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#FFB6CC]/30" />

        <div className="flex justify-between items-end">
          <div>
            <p className="text-[9px] text-neutral-500 font-mono uppercase tracking-[0.2em] mb-1">PopCoin Ledger</p>
            <p className="text-xl font-black text-white tabular-nums tracking-tighter">
              {score.toLocaleString()}
            </p>
          </div>
          <div className="text-right">
             <p className="text-[9px] text-neutral-500 font-mono uppercase tracking-[0.2em] mb-1">Reputation</p>
             <p className="text-sm font-bold text-[#FFB6CC] font-mono tracking-wider">
               {userData?.reputation?.trustScore || "0.0"}
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}