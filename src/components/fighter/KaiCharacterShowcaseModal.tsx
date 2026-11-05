"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Swords, Play, Pause, RotateCcw, Zap, Shield, 
  Flame, Sparkles, Activity, Volume2, Award, ChevronRight, Eye
} from "lucide-react";
import { 
  KAI_SPRITE_ANIMATIONS, 
  KaiAnimationKey, 
  KaiSpriteAnimationSpec 
} from "@/lib/rpg/kai-spritesheet-manifest";
import { KaiSpriteCharacter } from "@/components/fighter/KaiSpriteCharacter";
import { useSfx } from "@/hooks/use-sfx";
import { triggerHaptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";

interface KaiCharacterShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDeployCombat?: () => void;
}

export function KaiCharacterShowcaseModal({
  isOpen,
  onClose,
  onDeployCombat,
}: KaiCharacterShowcaseModalProps) {
  const { play } = useSfx();
  const [selectedAnimKey, setSelectedAnimKey] = useState<KaiAnimationKey>("idle");
  const [facing, setFacing] = useState<1 | -1>(1);
  const [speed, setSpeed] = useState<number>(1);
  const [isHitStun, setIsHitStun] = useState(false);
  const [isOverdrive, setIsOverdrive] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");

  if (!isOpen) return null;

  const currentSpec: KaiSpriteAnimationSpec = KAI_SPRITE_ANIMATIONS[selectedAnimKey];
  const allAnimations = Object.values(KAI_SPRITE_ANIMATIONS);

  const categories = [
    { id: "ALL", label: "ALL ACTIONS (16)" },
    { id: "stance", label: "STANCES & MOVEMENT" },
    { id: "attack", label: "MARTIAL COMBAT" },
    { id: "defense", label: "DEFENSE & PARRY" },
    { id: "damage", label: "DAMAGE & RECOVERY" },
    { id: "status", label: "VICTORY & DEFEAT" },
  ];

  const filteredAnimations = activeCategory === "ALL"
    ? allAnimations
    : allAnimations.filter((a) => {
        if (activeCategory === "stance") return a.category === "stance" || a.category === "movement";
        if (activeCategory === "attack") return a.category === "attack";
        if (activeCategory === "defense") return a.category === "defense";
        if (activeCategory === "damage") return a.category === "damage" || a.category === "recovery";
        if (activeCategory === "status") return a.category === "status";
        return true;
      });

  const handleSelectAnimation = (key: KaiAnimationKey) => {
    play("click");
    triggerHaptic("tap");
    setSelectedAnimKey(key);
  };

  const handleTriggerHitStun = () => {
    play("hit");
    triggerHaptic("heavy");
    setIsHitStun(true);
    setTimeout(() => setIsHitStun(false), 300);
  };

  const handleToggleOverdrive = () => {
    play("win");
    triggerHaptic("heavy");
    setIsOverdrive(!isOverdrive);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-[#08090D]/95 backdrop-blur-xl flex flex-col font-sans select-none overflow-hidden animate-in fade-in duration-200">
        
        {/* =========================================================================
            1. TOP HEADER & CODENAME HUD
            ========================================================================= */}
        <header className="h-14 sm:h-16 shrink-0 bg-[#0C0D14] border-b-2 border-black px-4 sm:px-6 flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.8)] z-20">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#FCEE0A] border-2 border-black flex items-center justify-center font-mono font-black text-black text-sm shadow-[2px_2px_0px_#000]">
              00
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[8px] sm:text-[9px] font-mono text-[#00F0FF] tracking-widest uppercase font-black">
                  MAJOR ARCANA 0 // KAI THE FOOL
                </span>
                <span className="px-1.5 py-0.2 bg-[#FF2A4D] text-white text-[7px] font-mono font-black border border-black shadow-[1px_1px_0px_#000]">
                  SSR VANGUARD
                </span>
              </div>
              <h1 className="text-sm sm:text-lg font-black uppercase text-white font-mono tracking-tight leading-none mt-0.5">
                COMPLETE 16-ACTION SPRITESHEET SYSTEM
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {onDeployCombat && (
              <button
                onClick={onDeployCombat}
                className="px-3 py-1.5 bg-[#FF2A4D] hover:bg-red-500 text-white font-mono font-black text-xs uppercase border-2 border-black shadow-[2px_2px_0px_#000] flex items-center gap-1.5 cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
              >
                <Swords size={13} />
                <span>DEPLOY TO ARENA</span>
              </button>
            )}

            <button
              onClick={() => {
                play("click");
                triggerHaptic("tap");
                onClose();
              }}
              className="w-8 h-8 sm:w-9 sm:h-9 bg-[#14161F] border-2 border-black flex items-center justify-center text-zinc-300 hover:text-white hover:bg-[#FF2A4D] shadow-[2px_2px_0px_#000] transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        </header>

        {/* =========================================================================
            2. MAIN STAGE VIEWPORT (INTERACTIVE SPRITE CANVAS + CONTROLS)
            ========================================================================= */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 overflow-hidden">
          
          {/* LEFT 7 COLS: ANIMATION STAGE & VIEWER */}
          <div className="lg:col-span-7 bg-[#090A10] p-4 sm:p-6 flex flex-col justify-between relative border-b lg:border-b-0 lg:border-r-2 border-black overflow-hidden">
            
            {/* Cyber Grid Background */}
            <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

            {/* Top Info Pill */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#00F0FF] border border-black animate-pulse" />
                <span className="text-[10px] sm:text-xs font-mono font-black text-[#00F0FF] uppercase tracking-wider">
                  ACTIVE SPRITE: {currentSpec.name}
                </span>
              </div>
              <div className="text-[9px] font-mono text-zinc-400 bg-black/60 px-2 py-0.5 rounded border border-white/10">
                FRAME SIZE: 344x384 • 8 FRAMES (4x2 GRID)
              </div>
            </div>

            {/* Centered Live Character Sprite Canvas */}
            <div className="relative z-10 my-auto flex flex-col items-center justify-center py-4">
              
              {/* Occult Glowing Stage Pedestal */}
              <div className="relative flex items-center justify-center">
                
                {/* Floor Rune Ring */}
                <div className={cn(
                  "absolute -bottom-6 w-48 h-12 rounded-full border-2 transition-all duration-300",
                  isOverdrive 
                    ? "border-[#FCEE0A] shadow-[0_0_30px_rgba(252,238,10,0.8)] scale-110" 
                    : "border-[#00F0FF]/40 shadow-[0_0_20px_rgba(0,240,255,0.4)]"
                )} />

                {/* 60 FPS Sprite Engine */}
                <KaiSpriteCharacter
                  key={`${selectedAnimKey}-${speed}`}
                  animation={selectedAnimKey}
                  facing={facing}
                  width={240}
                  height={260}
                  playbackSpeed={speed}
                  isHitStun={isHitStun}
                  isOverdrive={isOverdrive}
                  showShadow={true}
                />
              </div>

              {/* Action Description Subtitle */}
              <div className="mt-4 max-w-md px-4 py-1.5 rounded-full bg-black/75 border border-white/10 backdrop-blur-md text-center">
                <span className="text-xs font-mono text-zinc-200">
                  &quot;{currentSpec.description}&quot;
                </span>
              </div>
            </div>

            {/* Stage Controls Toolbar */}
            <div className="relative z-10 flex items-center justify-between gap-2 p-2 rounded-xl bg-black/80 border border-white/10 backdrop-blur-md flex-wrap">
              
              {/* Facing Flip */}
              <button
                onClick={() => {
                  play("click");
                  setFacing(facing === 1 ? -1 : 1);
                }}
                className="px-2.5 py-1 rounded bg-[#131923] hover:bg-[#1B2332] text-xs font-mono font-bold text-zinc-200 border border-white/10 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw size={12} />
                <span>FLIP ({facing === 1 ? "RIGHT" : "LEFT"})</span>
              </button>

              {/* Speed Toggles */}
              <div className="flex items-center gap-1 bg-black/50 p-0.5 rounded border border-white/10">
                <span className="text-[8px] font-mono text-zinc-500 uppercase px-1">SPEED:</span>
                {[0.5, 1.0, 2.0].map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      play("click");
                      setSpeed(s);
                    }}
                    className={cn(
                      "px-2 py-0.5 text-[9px] font-mono font-bold rounded transition-colors",
                      speed === s ? "bg-[#00F0FF] text-black font-black" : "text-zinc-400 hover:text-white"
                    )}
                  >
                    {s}x
                  </button>
                ))}
              </div>

              {/* Combat FX Triggers */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleTriggerHitStun}
                  className="px-2.5 py-1 rounded bg-rose-950/70 hover:bg-rose-900 border border-rose-500/50 text-rose-300 text-[10px] font-mono font-bold flex items-center gap-1 cursor-pointer active:scale-95"
                >
                  <Activity size={12} className="text-rose-400" />
                  <span>TEST HIT</span>
                </button>

                <button
                  onClick={handleToggleOverdrive}
                  className={cn(
                    "px-2.5 py-1 rounded text-[10px] font-mono font-bold flex items-center gap-1 cursor-pointer active:scale-95 transition-all",
                    isOverdrive 
                      ? "bg-[#FCEE0A] text-black border border-black shadow-[0_0_12px_rgba(252,238,10,0.6)] font-black"
                      : "bg-yellow-950/60 hover:bg-yellow-900 border border-yellow-500/40 text-yellow-300"
                  )}
                >
                  <Zap size={12} />
                  <span>{isOverdrive ? "AURA: ON" : "OVERDRIVE"}</span>
                </button>
              </div>

            </div>

          </div>

          {/* RIGHT 5 COLS: COMPLETE 16-ACTION SPRITESHEET SELECTOR */}
          <div className="lg:col-span-5 bg-[#0C0D14] flex flex-col min-h-0 overflow-hidden">
            
            {/* Category Filter Pills */}
            <div className="p-3 border-b border-white/10 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    play("click");
                    setActiveCategory(cat.id);
                  }}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-[9px] font-mono font-black uppercase whitespace-nowrap transition-all cursor-pointer border shrink-0",
                    activeCategory === cat.id
                      ? "bg-[#FCEE0A] text-black border-black shadow-[2px_2px_0px_#000]"
                      : "bg-[#14161F] text-zinc-400 hover:text-white border-transparent"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Scrollable Action Cards List */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2 no-scrollbar">
              {filteredAnimations.map((spec) => {
                const isSelected = selectedAnimKey === spec.id;
                return (
                  <div
                    key={spec.id}
                    onClick={() => handleSelectAnimation(spec.id)}
                    className={cn(
                      "p-3 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between group",
                      isSelected
                        ? "bg-[#161B26] border-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.25)] translate-x-1"
                        : "bg-[#10121A] border-black hover:border-zinc-700 hover:bg-[#141722]"
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      
                      {/* Thumbnail Preview Box */}
                      <div className={cn(
                        "w-11 h-11 rounded-lg border flex items-center justify-center shrink-0 overflow-hidden relative",
                        isSelected ? "border-[#00F0FF] bg-black" : "border-white/10 bg-black/60"
                      )}>
                        <img
                          src={spec.url}
                          alt={spec.name}
                          className="w-full h-full object-cover scale-150"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        <span className="absolute bottom-0.5 right-1 text-[7px] font-mono font-black text-[#00F0FF]">
                          {spec.totalFrames}F
                        </span>
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className={cn(
                            "text-xs font-mono font-black uppercase tracking-tight",
                            isSelected ? "text-[#00F0FF]" : "text-white group-hover:text-[#FCEE0A]"
                          )}>
                            {spec.name}
                          </span>
                          {spec.loop && (
                            <span className="text-[7px] font-mono px-1 py-0.2 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                              LOOP
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] font-mono text-zinc-400 truncate mt-0.5">
                          {spec.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[9px] font-mono text-zinc-500 font-bold">
                        {spec.fps} FPS
                      </span>
                      <ChevronRight 
                        size={14} 
                        className={cn(
                          "transition-transform",
                          isSelected ? "text-[#00F0FF] translate-x-0.5" : "text-zinc-600 group-hover:text-white"
                        )} 
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Technical Spec Bar */}
            <div className="p-3 border-t border-white/10 bg-black/60 flex items-center justify-between text-[9px] font-mono text-zinc-400">
              <span>SOURCE: 2752x1536 2K SPRITE SHEETS</span>
              <span className="text-[#39FF14]">CHROMA-ALPHA: CLEANED</span>
            </div>

          </div>

        </div>

      </div>
    </AnimatePresence>
  );
}

export default KaiCharacterShowcaseModal;
