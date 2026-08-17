"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, BookOpen, Trophy, Spade, Sparkles, Play, 
  ChevronRight, Swords, HelpCircle, Layers, CheckCircle2,
  Flame, ShieldCheck, Gamepad2, Info
} from "lucide-react";
import { GAME_RULES_DATA, GameRuleData } from "@/lib/game-rules-data";
import PhysicsCard from "@/components/game/PhysicsCard";
import { useSfx } from "@/hooks/use-sfx";
import { triggerHaptic } from "@/lib/haptics";
import { useGameStore } from "@/store/gameStore";
import { useAuth } from "@/lib/context/auth-context";
import { cn } from "@/lib/utils";

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProtocol?: string;
}

export function HowToPlayModal({ isOpen, onClose, initialProtocol = "TEEN_PATTI" }: HowToPlayModalProps) {
  const router = useRouter();
  const { play } = useSfx();
  const { isVIP } = useAuth() as any;
  const startBotMatch = useGameStore((state: any) => state.startBotMatch);
  
  const [selectedGameId, setSelectedGameId] = useState<string>(initialProtocol);
  const [activeTab, setActiveTab] = useState<"how_to" | "hand_rankings" | "suit_hierarchy" | "tips">("how_to");

  useEffect(() => {
    if (initialProtocol && GAME_RULES_DATA[initialProtocol]) {
      setSelectedGameId(initialProtocol);
    }
  }, [initialProtocol, isOpen]);

  // Close modal on ESC key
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

  const gameData: GameRuleData = GAME_RULES_DATA[selectedGameId] || GAME_RULES_DATA["TEEN_PATTI"];
  const allGameKeys = Object.keys(GAME_RULES_DATA);

  const handleLaunchGame = () => {
    play("bet");
    triggerHaptic("heavy");
    onClose();
    if (startBotMatch) {
      startBotMatch(1, selectedGameId);
    }
    router.push(`/arena?protocol=${selectedGameId}`);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-xl overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          className="relative w-full max-w-4xl max-h-[92vh] bg-[#0d0b0e]/98 border-2 border-[#FFB6CC]/40 rounded-3xl shadow-[0_0_60px_rgba(255,182,204,0.18)] flex flex-col overflow-hidden text-white font-sans [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,20px_100%,0_calc(100%-20px))]"
        >
          {/* TOP HEADER */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 sm:p-5 border-b border-[#FFB6CC]/25 bg-black/60 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#1a1214] border border-[#FFB6CC]/40 flex items-center justify-center text-[#FFB6CC] shadow-[0_0_15px_rgba(255,182,204,0.3)] shrink-0">
                <BookOpen size={22} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[9px] font-mono font-black uppercase tracking-widest px-2 py-0.5 rounded bg-[#FFB6CC]/20 text-[#FFB6CC] border border-[#FFB6CC]/35">
                    {gameData.badge}
                  </span>
                  <span className="text-[9px] font-mono text-[#8a7076] uppercase">
                    {gameData.deckSize} • {gameData.playerCount}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-black uppercase text-white tracking-wider font-orbitron truncate mt-0.5">
                  {gameData.name} — <span className="text-[#FFB6CC]">HOW TO PLAY</span>
                </h2>
              </div>
            </div>

            {/* Game Selector Dropdown & Close Button */}
            <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
              <select
                value={selectedGameId}
                onChange={(e) => {
                  play("click");
                  triggerHaptic("tap");
                  setSelectedGameId(e.target.value);
                }}
                className="bg-[#1a1214] border border-[#FFB6CC]/40 text-[#FFB6CC] text-xs font-mono font-bold py-1.5 px-3 rounded-xl focus:border-[#FFB6CC] outline-none cursor-pointer"
              >
                {allGameKeys.map((key) => (
                  <option key={key} value={key} className="bg-[#080508] text-white">
                    {GAME_RULES_DATA[key]?.name || key}
                  </option>
                ))}
              </select>

              <button
                onClick={() => {
                  play("click");
                  triggerHaptic("tap");
                  onClose();
                }}
                className="w-9 h-9 rounded-xl bg-[#1a1214] hover:bg-[#251a1e] border border-[#FFB6CC]/40 flex items-center justify-center text-[#FFB6CC] hover:text-white transition-all cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* NAVIGATION TABS */}
          <div className="flex items-center gap-2 px-4 sm:px-6 pt-3 pb-2 border-b border-white/10 bg-black/40 overflow-x-auto no-scrollbar">
            {[
              { id: "how_to", label: "📖 HOW TO PLAY", icon: BookOpen },
              { id: "hand_rankings", label: "🏆 HAND RANKINGS", icon: Trophy },
              { id: "suit_hierarchy", label: "♠ SUIT & TRUMP RULES", icon: Spade },
              { id: "tips", label: "💡 PRO STRATEGY", icon: Sparkles },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    play("click");
                    triggerHaptic("tap");
                    setActiveTab(tab.id as any);
                  }}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-black uppercase tracking-wider transition-all rounded-xl border shrink-0 cursor-pointer",
                    isActive
                      ? "bg-[#FFB6CC] text-[#080508] border-[#FFB6CC] shadow-[0_0_15px_rgba(255,182,204,0.5)] scale-102"
                      : "bg-[#1a1214] text-[#8a7076] border-white/10 hover:border-[#FFB6CC]/40 hover:text-white"
                  )}
                >
                  <Icon size={14} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* MAIN SCROLLABLE CONTENT BODY */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">

            {/* TAB 1: HOW TO PLAY & OVERVIEW */}
            {activeTab === "how_to" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Overview Card */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#1a1214]/80 border border-[#FFB6CC]/30 shadow-[0_0_20px_rgba(255,182,204,0.08)]">
                  <div className="flex items-center gap-2 mb-2 text-[#FFB6CC] font-mono text-xs font-black uppercase tracking-widest">
                    <Info size={14} /> GAME OBJECTIVE & OVERVIEW
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed font-mono">
                    {gameData.overview}
                  </p>
                  {gameData.overviewHi && (
                    <p className="text-[11px] text-[#8a7076] leading-relaxed font-mono mt-2 pt-2 border-t border-white/10 italic">
                      🇮🇳 {gameData.overviewHi}
                    </p>
                  )}
                </div>

                {/* Step-by-Step Instructions */}
                <div>
                  <h3 className="text-sm font-black uppercase tracking-wider text-white font-orbitron mb-3 flex items-center gap-2">
                    <Layers size={16} className="text-[#FFB6CC]" /> STEP-BY-STEP GAMEPLAY PROTOCOL
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {gameData.howToPlay.map((item) => (
                      <div
                        key={item.step}
                        className="p-4 rounded-xl bg-black/60 border border-white/10 hover:border-[#FFB6CC]/40 transition-colors flex items-start gap-3.5"
                      >
                        <div className="w-7 h-7 rounded-lg bg-[#FFB6CC]/20 border border-[#FFB6CC]/50 text-[#FFB6CC] font-mono font-black text-xs flex items-center justify-center shrink-0">
                          {item.step}
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs font-black text-white uppercase font-orbitron mb-1">
                            {item.title}
                          </h4>
                          <p className="text-[11px] font-mono text-[#8a7076] leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Spec Highlights */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-center">
                    <span className="text-[9px] font-mono text-[#8a7076] uppercase block">DECK SIZE</span>
                    <span className="text-xs font-black font-orbitron text-white mt-0.5 block">{gameData.deckSize}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-center">
                    <span className="text-[9px] font-mono text-[#8a7076] uppercase block">MATCH FORMAT</span>
                    <span className="text-xs font-black font-orbitron text-[#FFB6CC] mt-0.5 block">{gameData.playerCount}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-center col-span-2 sm:col-span-1">
                    <span className="text-[9px] font-mono text-[#8a7076] uppercase block">CATEGORY</span>
                    <span className="text-xs font-black font-orbitron text-emerald-400 mt-0.5 block uppercase">{gameData.category}</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: HAND & CARD RANKINGS */}
            {activeTab === "hand_rankings" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-white font-orbitron flex items-center gap-2">
                    <Trophy size={16} className="text-[#FFB6CC]" />
                    <span>HAND RANKINGS IN ORDER (HIGHEST ➔ LOWEST)</span>
                  </h3>
                  <span className="text-[10px] font-mono text-[#8a7076]">
                    {gameData.handRankings.length} Hand Classes
                  </span>
                </div>

                <div className="space-y-3.5">
                  {gameData.handRankings.map((hand) => (
                    <div
                      key={hand.rank}
                      className="p-4 rounded-2xl bg-[#140e11]/90 border border-[#FFB6CC]/25 hover:border-[#FFB6CC]/60 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-md"
                    >
                      {/* Left: Rank Badge & Description */}
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="w-6 h-6 rounded-full bg-[#FFB6CC] text-[#080508] font-black font-mono text-xs flex items-center justify-center shrink-0 shadow-md">
                            #{hand.rank}
                          </span>
                          <span className="text-xs sm:text-sm font-black font-orbitron text-white uppercase tracking-wide">
                            {hand.name}
                          </span>
                          {hand.badge && (
                            <span className="text-[8px] font-mono font-black px-2 py-0.5 rounded-full uppercase tracking-wider bg-[#FFB6CC]/20 text-[#FFB6CC] border border-[#FFB6CC]/40">
                              {hand.badge}
                            </span>
                          )}
                        </div>

                        <p className="text-[11px] font-mono text-neutral-300 leading-relaxed">
                          {hand.description}
                        </p>

                        {hand.payoutOrOdds && (
                          <div className="text-[10px] font-mono font-bold text-[#FFB6CC]/80 flex items-center gap-1.5 pt-0.5">
                            <Sparkles size={11} className="text-[#FFB6CC]" />
                            <span>Odds / Weight: {hand.payoutOrOdds}</span>
                          </div>
                        )}
                      </div>

                      {/* Right: Visual Playing Cards Showcase */}
                      <div className="flex items-center -space-x-4 sm:-space-x-5 shrink-0 self-center md:self-auto py-1">
                        {hand.exampleCards.map((card, cardIdx) => (
                          <div
                            key={`example-${hand.rank}-${cardIdx}`}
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
              </motion.div>
            )}

            {/* TAB 3: SUIT HIERARCHY & TRUMP RULES */}
            {activeTab === "suit_hierarchy" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Suit Ranking Cards */}
                <div>
                  <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-white font-orbitron mb-3 flex items-center gap-2">
                    <Spade size={16} className="text-[#FFB6CC]" />
                    <span>SUIT HIERARCHY ORDER</span>
                  </h3>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {gameData.suitRanking.order.map((suitItem) => (
                      <div
                        key={suitItem.suit}
                        className="p-4 rounded-2xl bg-black/60 border border-white/10 hover:border-[#FFB6CC]/50 transition-all flex flex-col items-center text-center space-y-2 shadow-md"
                      >
                        <div className="w-10 h-10 rounded-full bg-[#1a1214] border border-white/20 flex items-center justify-center text-2xl shadow-inner">
                          <span className={suitItem.color}>{suitItem.symbol}</span>
                        </div>
                        <span className="text-[9px] font-mono font-black px-2 py-0.5 rounded bg-white/10 text-neutral-300 uppercase">
                          RANK #{suitItem.rank}
                        </span>
                        <h4 className="text-xs font-black font-orbitron text-white uppercase">
                          {suitItem.name}
                        </h4>
                        {suitItem.description && (
                          <p className="text-[10px] font-mono text-[#8a7076] leading-tight">
                            {suitItem.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Explanation Card */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#1a1214]/80 border border-[#FFB6CC]/30 space-y-3">
                  <h4 className="text-xs font-black uppercase font-orbitron text-[#FFB6CC] flex items-center gap-2">
                    <ShieldCheck size={15} /> SUIT POWER & TIE-BREAKER MECHANICS
                  </h4>
                  <p className="text-xs font-mono text-neutral-200 leading-relaxed">
                    {gameData.suitRanking.explanation}
                  </p>
                  {gameData.suitRanking.trumpRule && (
                    <div className="p-3 rounded-xl bg-black/50 border border-white/10 text-xs font-mono text-[#FFB6CC]">
                      <span className="font-bold uppercase text-white">Trump Rule: </span>
                      {gameData.suitRanking.trumpRule}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* TAB 4: PRO STRATEGY & TIPS */}
            {activeTab === "tips" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-white font-orbitron flex items-center gap-2">
                  <Sparkles size={16} className="text-[#FFB6CC]" />
                  <span>TACTICAL PRO STRATEGIES FOR {gameData.name.toUpperCase()}</span>
                </h3>

                <div className="space-y-3">
                  {gameData.proTips.map((tip, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-black/60 border border-[#FFB6CC]/25 flex items-start gap-3.5 hover:border-[#FFB6CC]/60 transition-colors"
                    >
                      <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 font-mono font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 size={16} />
                      </div>
                      <p className="text-xs font-mono text-neutral-200 leading-relaxed">
                        {tip}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

          </div>

          {/* BOTTOM MODAL FOOTER */}
          <div className="p-4 sm:p-5 border-t border-[#FFB6CC]/25 bg-black/80 flex flex-col sm:flex-row items-center justify-between gap-3 relative z-10">
            <div className="text-[11px] font-mono text-[#8a7076] text-center sm:text-left">
              <span>Ready to test your skills in <span className="text-white font-bold">{gameData.name}</span>?</span>
            </div>

            <button
              onClick={handleLaunchGame}
              className="w-full sm:w-auto bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs px-6 py-3 rounded-xl shadow-[0_0_20px_rgba(255,182,204,0.5)] transition-all hover:scale-105 flex items-center justify-center gap-2 cursor-pointer font-orbitron"
            >
              <Play size={14} className="fill-[#080508]" /> PLAY {gameData.name.toUpperCase()}
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default HowToPlayModal;
