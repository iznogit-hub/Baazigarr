"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Trophy, Spade, Sparkles, ShieldCheck, 
  HelpCircle, ChevronRight, Layers, Eye
} from "lucide-react";
import { GAME_RULES_DATA, GameRuleData } from "@/lib/game-rules-data";
import PhysicsCard from "@/components/game/PhysicsCard";
import { useSfx } from "@/hooks/use-sfx";
import { triggerHaptic } from "@/lib/haptics";
import { useAuth } from "@/lib/context/auth-context";
import { cn } from "@/lib/utils";

interface LiveArenaHandChartModalProps {
  isOpen: boolean;
  onClose: () => void;
  gameType: string;
}

export function LiveArenaHandChartModal({ isOpen, onClose, gameType }: LiveArenaHandChartModalProps) {
  const { play } = useSfx();
  const { isVIP } = useAuth() as any;

  const gameData: GameRuleData = GAME_RULES_DATA[gameType] || GAME_RULES_DATA["TEEN_PATTI"];

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-xl overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 15 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          className="relative w-full max-w-3xl max-h-[88vh] bg-[#09070a]/98 border-2 border-[#FFB6CC]/45 rounded-3xl shadow-[0_0_70px_rgba(255,182,204,0.22)] flex flex-col overflow-hidden text-white font-sans [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,20px_100%,0_calc(100%-20px))]"
        >
          {/* HEADER */}
          <div className="flex items-center justify-between p-4 sm:p-5 border-b border-[#FFB6CC]/25 bg-black/70 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#1a1214] border border-[#FFB6CC]/40 flex items-center justify-center text-[#FFB6CC] shadow-[0_0_15px_rgba(255,182,204,0.3)] shrink-0">
                <Trophy size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[8px] font-mono font-black uppercase tracking-widest px-2 py-0.5 rounded bg-[#FFB6CC]/20 text-[#FFB6CC] border border-[#FFB6CC]/35">
                    LIVE ARENA HUD
                  </span>
                  <span className="text-[9px] font-mono text-[#8a7076] uppercase">
                    PRESS 'H' TO TOGGLE
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black uppercase text-white tracking-wider font-orbitron mt-0.5">
                  {gameData.name} — <span className="text-[#FFB6CC]">HAND & SUIT RANKINGS</span>
                </h3>
              </div>
            </div>

            <button
              onClick={() => {
                play("click");
                triggerHaptic("tap");
                onClose();
              }}
              className="w-9 h-9 rounded-xl bg-[#1a1214] hover:bg-[#251a1e] border border-[#FFB6CC]/40 flex items-center justify-center text-[#FFB6CC] hover:text-white transition-all cursor-pointer shrink-0"
            >
              <X size={18} />
            </button>
          </div>

          {/* SUIT HIERARCHY STRIP */}
          <div className="p-3 sm:p-4 bg-[#140e11] border-b border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono font-black text-neutral-300 uppercase shrink-0">
              <Spade size={15} className="text-[#FFB6CC]" /> SUIT ORDER:
            </div>
            
            <div className="flex items-center gap-2 flex-wrap justify-center">
              {gameData.suitRanking.order.map((suitItem, idx) => (
                <div 
                  key={suitItem.suit}
                  className="flex items-center gap-1.5 px-2.5 py-1 bg-black/60 border border-white/15 rounded-lg text-xs font-mono"
                >
                  <span className={cn("text-base font-bold", suitItem.color)}>{suitItem.symbol}</span>
                  <span className="text-[10px] text-white font-black">{suitItem.name.split(" ")[0]}</span>
                  <span className="text-[9px] text-[#8a7076] font-bold">#{suitItem.rank}</span>
                  {idx < gameData.suitRanking.order.length - 1 && (
                    <span className="text-[#8a7076] ml-1">➔</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* MAIN HAND RANKINGS LIST */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-3">
            {gameData.handRankings.map((hand) => (
              <div
                key={hand.rank}
                className="p-3 sm:p-4 rounded-2xl bg-[#0e0a0c]/90 border border-[#FFB6CC]/20 hover:border-[#FFB6CC]/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5 shadow-sm"
              >
                {/* Left: Info */}
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="w-5 h-5 rounded-full bg-[#FFB6CC] text-[#080508] font-black font-mono text-[10px] flex items-center justify-center shrink-0 shadow-sm">
                      {hand.rank}
                    </span>
                    <h4 className="text-xs sm:text-sm font-black font-orbitron text-white uppercase tracking-wide">
                      {hand.name}
                    </h4>
                    {hand.badge && (
                      <span className="text-[8px] font-mono font-black px-2 py-0.5 rounded-full uppercase tracking-wider bg-[#FFB6CC]/15 text-[#FFB6CC] border border-[#FFB6CC]/30">
                        {hand.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] font-mono text-[#8a7076] leading-relaxed">
                    {hand.description}
                  </p>

                  {hand.payoutOrOdds && (
                    <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold text-[#FFB6CC]/80">
                      <Sparkles size={10} /> {hand.payoutOrOdds}
                    </span>
                  )}
                </div>

                {/* Right: Visual Cards */}
                <div className="flex items-center -space-x-4 sm:-space-x-5 shrink-0 self-center sm:self-auto py-0.5">
                  {hand.exampleCards.map((card, cardIdx) => (
                    <div
                      key={`arena-chart-${hand.rank}-${cardIdx}`}
                      className="transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 relative"
                      style={{ zIndex: cardIdx + 1 }}
                    >
                      <PhysicsCard
                        suit={card.suit as any}
                        value={card.value}
                        isRevealed={true}
                        position="center"
                        isNeon={isVIP}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* FOOTER */}
          <div className="p-3 sm:p-4 border-t border-[#FFB6CC]/20 bg-black/80 flex items-center justify-between text-[10px] font-mono text-[#8a7076]">
            <span>{gameData.suitRanking.explanation}</span>
            <button
              onClick={() => {
                play("click");
                triggerHaptic("tap");
                onClose();
              }}
              className="px-3 py-1 bg-[#FFB6CC]/20 hover:bg-[#FFB6CC] hover:text-black text-[#FFB6CC] font-black uppercase rounded-lg transition-all cursor-pointer"
            >
              CLOSE (ESC)
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default LiveArenaHandChartModal;
