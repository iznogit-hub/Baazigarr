"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Settings, Play, RotateCcw, LogOut } from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";

interface CombatPauseModalProps {
  isOpen: boolean;
  stageName?: string;
  onResume: () => void;
  onRestart: () => void;
  onOpenSettings: () => void;
  onGiveUp: () => void;
}

export function CombatPauseModal({
  isOpen,
  stageName = "Chapter 2-3 // Neo-Tokyo Sector",
  onResume,
  onRestart,
  onOpenSettings,
  onGiveUp,
}: CombatPauseModalProps) {
  const { play } = useSfx();

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 select-none font-mono"
      >
        <motion.div
          initial={{ scale: 0.9, y: 15 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 15 }}
          className="relative w-full max-w-lg bg-[#0c1017]/95 border-2 border-slate-700 rounded-2xl flex flex-col items-center p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.9)]"
          style={{
            clipPath: "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))",
          }}
        >
          {/* Title */}
          <h2 className="text-3xl font-black text-white tracking-widest uppercase mb-1 drop-shadow-[0_0_15px_rgba(0,240,255,0.6)]">
            PAUSE
          </h2>
          <div className="text-xs text-slate-400 font-bold uppercase mb-8">
            {stageName}
          </div>

          {/* 4 Hexagonal Action Buttons Grid */}
          <div className="grid grid-cols-4 gap-3 sm:gap-4 w-full mb-4">
            {/* Setting Button */}
            <button
              onClick={() => {
                triggerHaptic("tap");
                play("click");
                onOpenSettings();
              }}
              className="flex flex-col items-center justify-center gap-2 p-3 sm:p-4 rounded-xl bg-slate-900 border border-slate-700 hover:border-[#00F0FF] hover:bg-slate-800 transition-all active:scale-95 group"
            >
              <div
                className="w-12 h-12 flex items-center justify-center bg-[#00F0FF]/15 border border-[#00F0FF] group-hover:bg-[#00F0FF] text-[#00F0FF] group-hover:text-black transition-colors"
                style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
              >
                <Settings className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-black text-slate-300 uppercase">SETTING</span>
            </button>

            {/* Continue Button */}
            <button
              onClick={() => {
                triggerHaptic("tap");
                play("click");
                onResume();
              }}
              className="flex flex-col items-center justify-center gap-2 p-3 sm:p-4 rounded-xl bg-slate-900 border border-slate-700 hover:border-emerald-400 hover:bg-slate-800 transition-all active:scale-95 group"
            >
              <div
                className="w-12 h-12 flex items-center justify-center bg-emerald-500/15 border border-emerald-400 group-hover:bg-emerald-400 text-emerald-400 group-hover:text-black transition-colors"
                style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
              >
                <Play className="w-5 h-5 fill-current" />
              </div>
              <span className="text-[10px] font-black text-slate-300 uppercase">CONTINUE</span>
            </button>

            {/* Restart Button */}
            <button
              onClick={() => {
                triggerHaptic("heavy");
                play("click");
                onRestart();
              }}
              className="flex flex-col items-center justify-center gap-2 p-3 sm:p-4 rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400 hover:bg-slate-800 transition-all active:scale-95 group"
            >
              <div
                className="w-12 h-12 flex items-center justify-center bg-amber-500/15 border border-amber-400 group-hover:bg-amber-400 text-amber-400 group-hover:text-black transition-colors"
                style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
              >
                <RotateCcw className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-black text-slate-300 uppercase">RESTART</span>
            </button>

            {/* Give Up Button */}
            <button
              onClick={() => {
                triggerHaptic("heavy");
                play("click");
                onGiveUp();
              }}
              className="flex flex-col items-center justify-center gap-2 p-3 sm:p-4 rounded-xl bg-slate-900 border border-slate-700 hover:border-rose-500 hover:bg-slate-800 transition-all active:scale-95 group"
            >
              <div
                className="w-12 h-12 flex items-center justify-center bg-rose-500/15 border border-rose-500 group-hover:bg-rose-500 text-rose-400 group-hover:text-white transition-colors"
                style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
              >
                <LogOut className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-black text-slate-300 uppercase">GIVE UP</span>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
