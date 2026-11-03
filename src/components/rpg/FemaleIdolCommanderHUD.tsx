"use client";

import React, { useState } from "react";
import { FemaleIdolCommander } from "@/lib/rpg/rpg-combat-types";
import { IDOL_WARDROBE_SKINS, IdolWardrobeSkin } from "@/lib/rpg/assets-manifest";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { Crown, Sparkles, Shield, HeartHandshake, ChevronDown, Check } from "lucide-react";

interface FemaleIdolCommanderHUDProps {
  commander: FemaleIdolCommander;
  onSkinChange?: (skin: IdolWardrobeSkin) => void;
  className?: string;
}

export function FemaleIdolCommanderHUD({
  commander,
  onSkinChange,
  className = ""
}: FemaleIdolCommanderHUDProps) {
  const { play } = useSfx();
  const [isWardrobeOpen, setIsWardrobeOpen] = useState(false);
  const [activeSkin, setActiveSkin] = useState<IdolWardrobeSkin>(IDOL_WARDROBE_SKINS[0]);

  const handleSelectSkin = (skin: IdolWardrobeSkin) => {
    triggerHaptic("tap");
    play("click");
    setActiveSkin(skin);
    setIsWardrobeOpen(false);
    if (onSkinChange) onSkinChange(skin);
  };

  return (
    <div className={`relative border border-[#FFB6CC]/30 bg-[#0d040e]/95 backdrop-blur-md p-4 rounded-xl shadow-[0_0_30px_rgba(255,182,204,0.12)] ${className}`}>
      
      {/* COMMANDER HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        
        {/* AVATAR + AURA DISPLAY */}
        <div className="flex items-center gap-3.5">
          <div className="relative">
            {/* AURA GLOW SHADER */}
            <div className={`absolute -inset-1 rounded-2xl blur-md opacity-60 animate-pulse ${
              activeSkin.auraEffect === "ROSE_GOLD_LIGHTNING" ? "bg-gradient-to-tr from-[#FFB6CC] to-amber-300" :
              activeSkin.auraEffect === "CYBER_PINK_HALO" ? "bg-gradient-to-tr from-pink-500 to-cyan-400" :
              "bg-gradient-to-tr from-purple-800 to-black"
            }`} />

            <div className="relative w-14 h-14 rounded-xl bg-black/80 border-2 border-[#FFB6CC] flex items-center justify-center overflow-hidden">
              <Crown className="w-7 h-7 text-[#FFB6CC] drop-shadow-[0_0_10px_rgba(255,182,204,0.8)]" />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-black text-base text-white tracking-wider uppercase">
                {commander.name}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FFB6CC]/20 border border-[#FFB6CC]/50 text-[#FFB6CC] font-bold uppercase tracking-widest">
                Idol Overwatch
              </span>
            </div>

            <p className="text-xs text-white/60 font-mono italic mt-0.5">
              "{activeSkin.voiceLineQuote}"
            </p>

            <div className="flex items-center gap-3 text-[10px] font-mono text-white/50 mt-1">
              <span>
                Skin: <strong className="text-[#FFB6CC]">{activeSkin.name}</strong>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-rose-300">
                <HeartHandshake className="w-3 h-3" />
                Bond Lv.{commander.intimacyBondLevel}
              </span>
            </div>
          </div>
        </div>

        {/* WARDROBE & COMMANDMENT SHIELD INDICATORS */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          
          {/* BOND SHIELD STATUS */}
          <div className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-bold flex items-center gap-1.5 ${
            commander.hasUsedCommandmentResistThisMatch 
              ? "border-neutral-800 bg-neutral-900/60 text-white/40" 
              : "border-amber-500/50 bg-amber-950/30 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]"
          }`}>
            <Shield className="w-3.5 h-3.5" />
            <span>{commander.hasUsedCommandmentResistThisMatch ? "Shield Expended" : "1x Law Shield Ready"}</span>
          </div>

          {/* WARDROBE SELECTOR BUTTON */}
          <button
            type="button"
            onClick={() => setIsWardrobeOpen(!isWardrobeOpen)}
            className="px-3 py-1.5 bg-[#FFB6CC]/15 hover:bg-[#FFB6CC]/25 border border-[#FFB6CC]/50 text-[#FFB6CC] text-xs font-mono font-bold uppercase tracking-wider rounded-lg flex items-center gap-1 transition-colors"
          >
            <span>Wardrobe</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>

      {/* WARDROBE DROPDOWN MENU */}
      {isWardrobeOpen && (
        <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-2">
          {IDOL_WARDROBE_SKINS.map((skin) => (
            <div
              key={skin.id}
              onClick={() => handleSelectSkin(skin)}
              className={`p-2.5 rounded-lg border cursor-pointer transition-all ${
                activeSkin.id === skin.id 
                  ? "border-[#FFB6CC] bg-[#FFB6CC]/10 shadow-[0_0_15px_rgba(255,182,204,0.2)]" 
                  : "border-white/10 bg-black/40 hover:border-white/30"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono font-bold text-white">
                <span>{skin.name}</span>
                {activeSkin.id === skin.id && <Check className="w-3.5 h-3.5 text-[#FFB6CC]" />}
              </div>
              <p className="text-[10px] font-mono text-white/50 mt-1 line-clamp-2">
                {skin.description}
              </p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
