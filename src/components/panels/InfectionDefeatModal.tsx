"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Video, RotateCcw, LogOut, Flame, HeartPulse } from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";

interface InfectionDefeatModalProps {
  isOpen: boolean;
  onReviveWithSyringe: () => void;
  onReviveWithDiamonds: () => void;
  onReviveWithAd: () => void;
  onGiveUp: () => void;
}

export function InfectionDefeatModal({
  isOpen,
  onReviveWithSyringe,
  onReviveWithDiamonds,
  onReviveWithAd,
  onGiveUp,
}: InfectionDefeatModalProps) {
  const { play } = useSfx();

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 select-none font-mono"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg bg-[#14080a] border-2 border-rose-600/80 rounded-2xl flex flex-col items-center p-6 sm:p-8 text-center shadow-[0_0_50px_rgba(255,42,77,0.4)]"
          style={{
            clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))",
          }}
        >
          {/* Pulsing Biohazard Warning */}
          <div className="w-14 h-14 rounded-full bg-rose-600/20 border-2 border-rose-500 flex items-center justify-center text-rose-500 mb-3 animate-pulse">
            <HeartPulse className="w-8 h-8" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-rose-500 tracking-wider uppercase mb-2 drop-shadow-[0_0_15px_rgba(255,42,77,0.8)]">
            YOU&apos;VE BEEN INFECTED
          </h2>

          <p className="text-xs text-rose-200/70 max-w-sm mb-6 leading-relaxed">
            Spectral corruption broke your guard. Deploy emergency exorcism antidotes or revive to re-enter combat.
          </p>

          <div className="text-sm font-black text-white uppercase tracking-widest mb-4">
            CONTINUE MATCH?
          </div>

          {/* 3 Revive Option Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full mb-4">
            {/* Syringe Cure */}
            <button
              onClick={() => {
                triggerHaptic("win");
                play("win");
                onReviveWithSyringe();
              }}
              className="py-3 px-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-500 text-white font-black text-xs uppercase shadow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <span>CURE</span>
              <span>💉 1</span>
            </button>

            {/* Bullets / Diamonds Revive */}
            <button
              onClick={() => {
                triggerHaptic("win");
                play("win");
                onReviveWithDiamonds();
              }}
              className="py-3 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-600 font-black text-xs uppercase transition-all flex items-center justify-center gap-1.5 active:scale-95"
            >
              <span>12 💎</span>
            </button>

            {/* Sponsored Ad Revive */}
            <button
              onClick={() => {
                triggerHaptic("win");
                play("win");
                onReviveWithAd();
              }}
              className="py-3 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-[#FCEE0A] text-black font-black text-xs uppercase shadow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <Video className="w-4 h-4" />
              <span>REVIVE</span>
            </button>
          </div>

          {/* Give up */}
          <button
            onClick={() => {
              triggerHaptic("heavy");
              play("click");
              onGiveUp();
            }}
            className="text-xs text-slate-500 hover:text-slate-300 font-mono underline uppercase pt-2 transition-colors"
          >
            ABORT MATCH & RETURN TO LOBBY
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
