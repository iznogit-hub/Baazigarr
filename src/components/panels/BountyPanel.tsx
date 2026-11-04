"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Crosshair, MapPin, Skull, Trophy, Swords, Zap, Coins } from "lucide-react";
import { SECTOR_META, STORY_AGENTS } from "@/components/game/CommandCenter";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";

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

  const handleChallenge = (agent: any) => {
    triggerHaptic("win");
    play("win");
    onSelectTarget(agent);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 select-none font-mono"
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          className="relative w-full max-w-5xl h-[94vh] max-h-[860px] bg-[#0c1017] border-2 border-slate-700 rounded-2xl flex flex-col overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)]"
          style={{
            clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))",
          }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-[#131923] border-b border-slate-800">
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  play("click");
                  onClose();
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-600 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">RETURN</span>
              </button>
              <div>
                <h2 className="text-sm sm:text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
                  <Crosshair className="w-4 h-4 text-[#FCEE0A]" />
                  <span>50 OCCULT BOUNTY TARGETS</span>
                  <span className="text-slate-500">//</span>
                  <span className="text-[#FCEE0A]">{currentSector.name.split(" ")[0]}</span>
                </h2>
                <div className="text-[10px] text-slate-400">
                  DEFEAT UNDERWORLD AGENTS TO CLAIM POPCOIN BOUNTIES & WEAPON UPGRADES
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-bold text-[#FCEE0A]">
                <Coins className="w-3.5 h-3.5" />
                <span className="font-black">25,000</span>
              </div>
            </div>
          </div>

          {/* 5 City Sector Selector Tabs */}
          <div className="grid grid-cols-5 gap-2 px-4 sm:px-6 py-3 bg-[#0a0d14] border-b border-slate-800">
            {SECTOR_META.map((sec, idx) => (
              <button
                key={sec.name}
                onClick={() => {
                  play("click");
                  triggerHaptic("tap");
                  setSelectedSector(idx);
                }}
                className={cn(
                  "p-2 rounded-xl border text-center transition-all",
                  selectedSector === idx
                    ? "border-[#FCEE0A] bg-[#FCEE0A]/15 text-[#FCEE0A] shadow-[0_0_15px_rgba(252,238,10,0.3)]"
                    : "border-slate-800 bg-slate-900/60 text-slate-400 hover:text-white"
                )}
              >
                <div className="text-[9px] sm:text-[10px] font-black uppercase">SEC 0{idx + 1}</div>
                <div className="text-[8px] sm:text-[9px] truncate text-slate-300 font-bold">{sec.name.split(" ")[0]}</div>
              </button>
            ))}
          </div>

          {/* Sector Lore Banner */}
          <div className="px-4 sm:px-6 py-2.5 bg-slate-900/40 border-b border-slate-800/80 flex items-center justify-between text-xs">
            <span className="text-slate-300 font-mono text-[11px] truncate mr-2">
              &quot;{currentSector.story}&quot;
            </span>
            <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 text-[9px] font-black uppercase border border-rose-500/30 shrink-0">
              CORRUPTION: 45%
            </span>
          </div>

          {/* 10 Operatives List */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-2.5">
            {sectorAgents.map((agent) => (
              <div
                key={agent.id}
                className={cn(
                  "p-3 rounded-xl border flex items-center justify-between gap-3 transition-all",
                  agent.isBoss
                    ? "bg-rose-950/20 border-rose-500/60 shadow-[0_0_20px_rgba(255,42,77,0.15)]"
                    : "bg-slate-900/70 border-slate-800 hover:border-slate-700"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-slate-700 shrink-0">
                    <img src={agent.avatar} alt={agent.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-black text-white uppercase">{agent.name}</span>
                      {agent.isBoss && (
                        <span className="px-1.5 py-0.2 rounded bg-rose-500 text-white font-black text-[8px] uppercase">
                          SECTOR BOSS
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">{agent.rankTitle}</div>
                    <div className="text-[10px] font-mono text-[#FCEE0A] font-bold mt-0.5">
                      BOUNTY: {agent.bounty.toLocaleString()} 🪙
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleChallenge(agent)}
                  className={cn(
                    "px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 shrink-0",
                    agent.isBoss
                      ? "bg-gradient-to-r from-rose-600 to-red-500 text-white shadow hover:brightness-110 active:scale-95"
                      : "bg-[#00F0FF] text-black shadow hover:brightness-110 active:scale-95"
                  )}
                >
                  <Swords className="w-3.5 h-3.5" />
                  <span>CHALLENGE</span>
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
