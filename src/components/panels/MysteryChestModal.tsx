"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Video, Gift, Check, Clock } from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export interface MysteryChest {
  id: number;
  isOpen: boolean;
  loot?: {
    name: string;
    icon: string;
    amount: string;
  };
}

const INITIAL_CHESTS: MysteryChest[] = [
  { id: 1, isOpen: false, loot: { name: "Fuel Canister", icon: "⛽", amount: "+10 Fuel" } },
  { id: 2, isOpen: false, loot: { name: "Eridium Scrap", icon: "🔩", amount: "x5 Parts" } },
  { id: 3, isOpen: false, loot: { name: "Demon Diamonds", icon: "💎", amount: "+100" } },
  { id: 4, isOpen: false, loot: { name: "PopCoins", icon: "🪙", amount: "+5,000" } },
  { id: 5, isOpen: false, loot: { name: "Soul Slag", icon: "🔥", amount: "+20" } },
  { id: 6, isOpen: false, loot: { name: "Recruit Ticket", icon: "🎫", amount: "x1" } },
  { id: 7, isOpen: false, loot: { name: "Combat Stunner", icon: "⚡", amount: "x2" } },
  { id: 8, isOpen: false, loot: { name: "Medkit Syringe", icon: "💉", amount: "x3" } },
];

interface MysteryChestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MysteryChestModal({ isOpen, onClose }: MysteryChestModalProps) {
  const { play } = useSfx();
  const [chests, setChests] = useState<MysteryChest[]>(INITIAL_CHESTS);
  const [openedChest, setOpenedChest] = useState<MysteryChest | null>(null);

  if (!isOpen) return null;

  const handlePickChest = (chest: MysteryChest) => {
    if (openedChest) return; // already picked for today

    triggerHaptic("win");
    play("win");
    const updated = chests.map(c => c.id === chest.id ? { ...c, isOpen: true } : c);
    setChests(updated);
    setOpenedChest(chest);
    toast.success(`SUPPLY CRATE OPENED! ✨`, {
      description: `Revealed: ${chest.loot?.amount} ${chest.loot?.name}`,
    });
  };

  const handleClaimReward = (multiplier: number) => {
    if (!openedChest) return;
    triggerHaptic("win");
    play("win");
    toast.success(multiplier === 2 ? "2X REWARD MULTIPLIED! 🎬" : "REWARD DEPOSITED! ✓", {
      description: `${openedChest.loot?.amount} ${openedChest.loot?.name} credited to inventory.`,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-5 select-none font-mono"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative w-full max-w-3xl bg-[#0c1017] border-2 border-slate-700 rounded-2xl flex flex-col items-center overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)] p-5 sm:p-7"
          style={{
            clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))",
          }}
        >
          {/* Header */}
          <div className="w-full flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-base sm:text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
                <span>DAILY BONUS REWARD 2/3</span>
                <span className="text-amber-400">📦</span>
              </h2>
              <div className="text-[11px] text-slate-400 flex items-center gap-1.5 mt-0.5">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Resets In: 23h 59m • Pick 1 crate to uncover supply cache</span>
              </div>
            </div>

            <button
              onClick={() => {
                play("click");
                onClose();
              }}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 8 Military Supply Crates (4x2 Grid) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-8 w-full max-w-2xl">
            {chests.map((chest) => {
              const isPicked = openedChest?.id === chest.id;

              return (
                <div
                  key={chest.id}
                  onClick={() => handlePickChest(chest)}
                  className={cn(
                    "relative h-28 rounded-xl border flex flex-col items-center justify-center p-3 cursor-pointer transition-all duration-300",
                    isPicked
                      ? "bg-[#00F0FF]/15 border-2 border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.4)] scale-105"
                      : openedChest
                      ? "bg-slate-900/40 border-slate-800 opacity-40 cursor-not-allowed"
                      : "bg-slate-900/80 border-slate-700 hover:border-amber-400 hover:scale-102 shadow-lg"
                  )}
                >
                  {isPicked ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="flex flex-col items-center"
                    >
                      <span className="text-4xl filter drop-shadow">{chest.loot?.icon}</span>
                      <span className="text-xs font-black text-[#00F0FF] mt-1 text-center truncate max-w-full">
                        {chest.loot?.amount}
                      </span>
                    </motion.div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-10 rounded bg-gradient-to-b from-amber-700 to-amber-950 border border-amber-500/60 flex items-center justify-center shadow-md">
                        <span className="text-amber-300 text-xs font-black">★</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 font-bold mt-1.5">
                        CRATE #{chest.id}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              disabled={!openedChest}
              onClick={() => handleClaimReward(1)}
              className={cn(
                "w-full sm:w-auto px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all",
                openedChest
                  ? "bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 active:scale-95"
                  : "bg-slate-900 text-slate-600 border border-slate-800 cursor-not-allowed"
              )}
            >
              CLAIM REWARD
            </button>

            <button
              disabled={!openedChest}
              onClick={() => handleClaimReward(2)}
              className={cn(
                "w-full sm:w-auto px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-1.5",
                openedChest
                  ? "bg-gradient-to-r from-amber-500 to-[#FCEE0A] text-black shadow-[0_0_20px_rgba(252,238,10,0.6)] hover:brightness-110 active:scale-95"
                  : "bg-slate-900 text-slate-600 border border-slate-800 cursor-not-allowed"
              )}
            >
              <Video className="w-4 h-4" />
              <span>2X CLAIM (BROADCAST)</span>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
