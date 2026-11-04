"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Crosshair, MapPin, Skull, Trophy, Play } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PinballButton } from "@/components/ui/3d/PinballButton";
import { SECTOR_META, STORY_AGENTS } from "@/components/game/CommandCenter";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";

interface BountyPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTarget: (agent: any) => void;
}

export function BountyPanel({ isOpen, onClose, onSelectTarget }: BountyPanelProps) {
  const { play } = useSfx();
  const [selectedSector, setSelectedSector] = useState(0);

  if (!isOpen) return null;

  const currentSector = SECTOR_META[selectedSector];
  const sectorAgents = STORY_AGENTS.filter((_, i) => Math.floor(i / 10) === selectedSector);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm select-none font-mono">
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 26, stiffness: 220 }}
        className="w-full max-w-xl h-full bg-[#0C0D14]/95 border-l-2 border-white/20 p-4 sm:p-6 flex flex-col justify-between overflow-y-auto"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Crosshair className="w-5 h-5 text-[#FCEE0A]" />
            <span className="text-sm font-black text-white uppercase tracking-widest">
              50 UNDERWORLD BOUNTY LADDER
            </span>
          </div>
          <button
            onClick={() => {
              play("click");
              onClose();
            }}
            className="p-1.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 5 City Sector Switcher Tabs */}
        <div className="grid grid-cols-5 gap-1.5 my-3">
          {SECTOR_META.map((sec, idx) => (
            <button
              key={sec.name}
              onClick={() => {
                play("click");
                triggerHaptic("tap");
                setSelectedSector(idx);
              }}
              className={`p-2 rounded-xl border text-center transition-all ${
                selectedSector === idx
                  ? "border-[#FCEE0A] bg-[#FCEE0A]/15 text-white"
                  : "border-white/10 bg-black/40 text-zinc-400 hover:text-white"
              }`}
            >
              <div className="text-[9px] font-black uppercase">SEC 0{idx + 1}</div>
              <div className="text-[7px] truncate text-zinc-400">{sec.name.split(" ")[0]}</div>
            </button>
          ))}
        </div>

        {/* Current Sector Summary Card */}
        <GlassCard className="p-3 mb-3 border-[#FCEE0A]/30">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-black text-[#FCEE0A] uppercase">{currentSector.name}</span>
            <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-500">
              CORRUPTION: 45%
            </span>
          </div>
          <p className="text-[10px] text-zinc-400">{currentSector.story}</p>
        </GlassCard>

        {/* 10 Sector Operatives List */}
        <div className="flex-1 space-y-2 overflow-y-auto pr-1">
          {sectorAgents.map((agent) => (
            <div
              key={agent.id}
              className={`p-2.5 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                agent.isBoss
                  ? "border-rose-500 bg-rose-950/30 shadow-[0_0_15px_rgba(255,0,85,0.2)]"
                  : "border-white/10 bg-black/50 hover:border-white/30"
              }`}
            >
              <img
                src={agent.avatar}
                alt={agent.name}
                className="w-10 h-10 rounded-lg object-cover border border-white/20"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-white truncate">{agent.name}</span>
                  {agent.isBoss && (
                    <span className="text-[8px] font-black px-1.5 py-0.2 rounded bg-rose-600 text-white">
                      BOSS
                    </span>
                  )}
                </div>
                <div className="text-[9px] text-[#00F0FF] truncate">{agent.rankTitle}</div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[10px] font-black text-[#FCEE0A]">{agent.bounty.toLocaleString()} 🪙</div>
                <button
                  onClick={() => {
                    play("click");
                    triggerHaptic("heavy");
                    onSelectTarget(agent);
                  }}
                  className="mt-1 px-2.5 py-0.5 rounded bg-[#FCEE0A] text-black text-[9px] font-black uppercase hover:bg-yellow-400 transition-colors"
                >
                  ENGAGE
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default BountyPanel;
