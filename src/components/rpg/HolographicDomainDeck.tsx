"use client";

import React, { useState } from "react";
import { GameType } from "@/lib/engine-types";
import { OCCULT_DOMAINS_MAP, OccultDomainMeta } from "@/lib/rpg/occult-domains-data";
import { jitPreloadSakugaVideo } from "@/lib/rpg/assets-manifest";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { Film, Swords, Sparkles, X, ChevronRight, Zap } from "lucide-react";

interface HolographicDomainDeckProps {
  activeDomain: GameType;
  onSelectDomain: (domain: GameType) => void;
  className?: string;
}

export function HolographicDomainDeck({
  activeDomain,
  onSelectDomain,
  className = ""
}: HolographicDomainDeckProps) {
  const { play } = useSfx();
  const [inspectedDomain, setInspectedDomain] = useState<OccultDomainMeta | null>(null);

  const handleDomainClick = (domain: OccultDomainMeta) => {
    triggerHaptic("tap");
    play("click");
    jitPreloadSakugaVideo(domain.gameType); // Preload video on selection!
    setInspectedDomain(domain);
  };

  const handleConfirmDeploy = (domain: OccultDomainMeta) => {
    triggerHaptic("heavy");
    play("deal");
    onSelectDomain(domain.gameType);
    setInspectedDomain(null);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      
      {/* HEADER */}
      <div className="flex items-center justify-between border-b border-[#FFB6CC]/20 pb-2 font-mono">
        <div className="flex items-center gap-2">
          <Film className="w-4 h-4 text-[#FFB6CC]" />
          <h3 className="text-sm font-black uppercase text-[#FFB6CC] tracking-wider">
            23 Occult Combat Domains (Baazigarr Core)
          </h3>
        </div>
        <span className="text-[10px] text-white/50 uppercase tracking-widest">
          Select to Inspect Hologram
        </span>
      </div>

      {/* HORIZONTAL / GRID DECK CAROUSEL */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 max-h-56 overflow-y-auto pr-1">
        {Object.values(OCCULT_DOMAINS_MAP).map((domain) => {
          const isSelected = activeDomain === domain.gameType;

          return (
            <div
              key={domain.gameType}
              onClick={() => handleDomainClick(domain)}
              className={`p-2.5 rounded-lg border font-mono cursor-pointer transition-all ${
                isSelected
                  ? "border-[#FFB6CC] bg-[#FFB6CC]/15 shadow-[0_0_15px_rgba(255,182,204,0.3)] scale-[1.02]"
                  : "border-white/10 bg-[#0c040d]/80 hover:border-[#FFB6CC]/40 hover:bg-[#FFB6CC]/5"
              }`}
            >
              <div className="flex items-center justify-between text-[9px]">
                <span className={`px-1 rounded uppercase font-bold ${
                  domain.category === "CLASH" ? "bg-rose-950 text-rose-300" :
                  domain.category === "PUSH_LUCK" ? "bg-amber-950 text-amber-300" :
                  domain.category === "TRICK_TAKING" ? "bg-cyan-950 text-cyan-300" :
                  domain.category === "MELD_COMBO" ? "bg-purple-950 text-purple-300" :
                  "bg-emerald-950 text-emerald-300"
                }`}>
                  {domain.category}
                </span>
                {isSelected && <Zap className="w-3 h-3 text-[#FFB6CC] animate-bounce" />}
              </div>

              <div className="font-black text-xs text-white uppercase tracking-tight mt-1.5 truncate">
                {domain.occultName}
              </div>

              <div className="text-[9px] text-white/40 truncate">
                {domain.gameType}
              </div>
            </div>
          );
        })}
      </div>

      {/* HOLOGRAPHIC INSPECTION POPUP MODAL */}
      {inspectedDomain && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 font-mono select-none">
          <div className="w-full max-w-lg border border-[#FFB6CC] bg-[#0c040d] p-6 rounded-2xl space-y-4 shadow-[0_0_60px_rgba(255,182,204,0.3)]">
            
            {/* MODAL HEADER */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <span className="text-[10px] text-[#FFB6CC] font-bold uppercase tracking-widest block">
                  [{inspectedDomain.category}] • {inspectedDomain.gameType}
                </span>
                <h2 className="text-xl font-black text-white uppercase tracking-tight">
                  {inspectedDomain.occultName}
                </h2>
              </div>
              <button 
                onClick={() => setInspectedDomain(null)}
                className="text-white/40 hover:text-white p-1 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* OCCULT LORE */}
            <p className="text-xs text-white/80 leading-relaxed italic">
              "{inspectedDomain.loreDescription}"
            </p>

            {/* COMBAT IDLE MECHANICS */}
            <div className="p-3 bg-black/60 border border-white/10 rounded-xl space-y-1">
              <span className="text-[11px] font-black text-[#FFB6CC] block uppercase tracking-wider">
                Idle Ops Combat Translation:
              </span>
              <p className="text-xs text-white/70 leading-relaxed">
                {inspectedDomain.mechanicsSummary}
              </p>
            </div>

            {/* SAKUGA VIDEO CINEMATIC TRIGGER */}
            <div className="p-3 bg-rose-950/30 border border-rose-800/40 rounded-xl space-y-1">
              <span className="text-[11px] font-black text-rose-300 block uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                60 FPS Sakuga Cutscene Trigger:
              </span>
              <p className="text-xs text-rose-200">
                <strong>{inspectedDomain.sakugaTrigger.condition}</strong> ➔ {inspectedDomain.sakugaTrigger.cinematicTitle}
              </p>
              <span className="text-[10px] text-rose-300/60 block pt-0.5">
                {inspectedDomain.sakugaTrigger.effectDescription}
              </span>
            </div>

            {/* DEPLOY BUTTON */}
            <button
              onClick={() => handleConfirmDeploy(inspectedDomain)}
              className="w-full py-3 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(255,182,204,0.3)] flex items-center justify-center gap-2"
            >
              <span>Deploy Shikigami to this Domain</span>
              <ChevronRight className="w-4 h-4" />
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
