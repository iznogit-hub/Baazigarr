"use client";

import { useState } from "react";
import Image from "next/image";
import { Activity, Shield, Coins, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

export default function PlayerStatusCard({ userData, className }: { userData: any, className?: string }) {
  const [imgError, setImgError] = useState(false);
  
  // LOGIC: Resolve Credits & B2B Tier
  const credits = userData?.wallet?.credits || 0;
  const tier = userData?.membership?.tier?.toUpperCase() || "NEW CLIENT";
  const avatarSrc = userData?.avatar || "/avatars/1.jpg"; 

  return (
    <div className={cn("relative w-full aspect-[3/4] max-w-[320px] bg-neutral-900 border-2 border-cyan-500/30 flex flex-col shadow-[0_0_30px_rgba(6,182,212,0.1)] overflow-hidden group rounded-xl", className)}>
      
      {/* 1. VISUAL LAYER (Avatar) */}
      <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden">
         <div className="absolute inset-0 bg-cyan-900/0 group-hover:bg-cyan-900/20 transition-colors z-20 pointer-events-none mix-blend-screen" />
         
         {!imgError ? (
            <Image 
              src={avatarSrc} 
              alt="Client Avatar" 
              fill
              className="object-cover opacity-80 group-hover:opacity-100 transition-opacity group-hover:scale-105 duration-700"
              onError={() => setImgError(true)}
              priority
            />
         ) : (
            <div className="text-cyan-500/20">
              <Shield size={64} />
            </div>
         )}
         
         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />

         {/* Tier Badge */}
         <div className="absolute top-4 right-4 z-30">
            <div className="flex items-center gap-1 bg-black/80 backdrop-blur px-3 py-1.5 border border-cyan-500/40 rounded-full">
               <Shield size={12} className="text-cyan-400" />
               <span className="text-[10px] text-cyan-400 font-black tracking-widest uppercase">{tier}</span>
            </div>
         </div>
      </div>

      {/* 2. FOOTER: B2B STATUS */}
      <div className="z-10 bg-black border-t border-white/10 p-5 backdrop-blur-md">
         <div className="flex justify-between items-end mb-4">
            <div>
               <p className="text-[8px] text-neutral-500 font-mono uppercase tracking-widest mb-1">Brand_Alias</p>
               <p className="text-xl font-black text-white font-sans leading-none uppercase truncate max-w-[150px]">
                 {userData?.username || "PENDING"}
               </p>
            </div>
            <div className="text-right">
               <p className="text-[8px] text-neutral-500 font-mono uppercase tracking-widest mb-1">Available_Credits</p>
               <p className="text-2xl font-black text-cyan-500 font-mono leading-none tracking-tighter flex items-center gap-1">
                 <Coins size={16} className="text-cyan-600" />
                 {credits.toLocaleString()}
               </p>
            </div>
         </div>

         {/* Website Status Bar */}
         <div className="w-full h-1.5 bg-neutral-800 relative overflow-hidden mt-3 rounded-full">
            <div className="absolute inset-0 bg-cyan-500 w-[100%] animate-pulse" />
         </div>
         <div className="flex justify-between mt-2">
             <span className="text-[9px] font-mono text-cyan-500 flex items-center gap-1 uppercase tracking-widest">
                <Globe size={10} /> Base_Site_Active
             </span>
             <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
                {userData?.activeUpgrades?.length || 0} UPGRADES RUNNING
             </span>
         </div>
      </div>
    </div>
  );
}