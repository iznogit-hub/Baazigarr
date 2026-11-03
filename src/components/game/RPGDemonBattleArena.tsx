"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GameType } from "@/lib/engine-types";
import { RPGCombatEngine } from "@/lib/rpg/rpg-combat-engine";
import { RPGBattleState, SagaBoy } from "@/lib/rpg/rpg-combat-types";
import { SAGA_BOYS_DATABASE, COMMANDMENTS_DATABASE } from "@/lib/rpg/saga-boys-data";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { 
  ShieldAlert, Flame, Zap, RefreshCw, Skull, Trophy, Sparkles, 
  RotateCw, Swords, Shield, Heart, Eye, ArrowUp, ArrowDown 
} from "lucide-react";

const DOMAINS: Array<{ id: GameType; name: string; category: string }> = [
  { id: "TEEN_PATTI", name: "Teen Patti (3-Card Flash)", category: "Clash" },
  { id: "BLACKJACK", name: "Blackjack 21", category: "Push Luck" },
  { id: "POKER", name: "Texas Hold'em Poker", category: "Clash" },
  { id: "CALL_BREAK", name: "Call Break (Spade Trump)", category: "Trick Taking" },
  { id: "RUMMY", name: "13-Card Indian Rummy", category: "Meld Combo" },
  { id: "BLUFF", name: "Bluff / Challenge", category: "Mind Game" },
  { id: "HI_LO", name: "Hi-Lo Streak", category: "Push Luck" },
  { id: "ANDAR_BAHAR", name: "Andar Bahar Duel", category: "Mind Game" },
  { id: "TWENTY_EIGHT", name: "Twenty-Eight (28)", category: "Trick Taking" },
  { id: "SATTE_PE_SATTA", name: "Satte Pe Satta (7s)", category: "Meld Combo" },
  { id: "TEEN_DO_PAANCH", name: "Teen Do Paanch (3-2-5)", category: "Trick Taking" },
  { id: "HEARTS", name: "Hearts (Shoot the Moon)", category: "Trick Taking" }
];

export function RPGDemonBattleArena() {
  const { play } = useSfx();
  const [selectedDomain, setSelectedDomain] = useState<GameType>("TEEN_PATTI");
  const [selectedCommandment, setSelectedCommandment] = useState<"TRUTH" | "PIETY" | "PACIFISM" | undefined>("TRUTH");
  const [battleState, setBattleState] = useState<RPGBattleState>(() => 
    RPGCombatEngine.initializeBattle("TEEN_PATTI", undefined, "TRUTH")
  );

  const startNewBattle = (domain: GameType, commandment?: "TRUTH" | "PIETY" | "PACIFISM") => {
    triggerHaptic("medium");
    play("card_deal");
    setSelectedDomain(domain);
    setSelectedCommandment(commandment);
    setBattleState(RPGCombatEngine.initializeBattle(domain, undefined, commandment));
  };

  const handleAction = (action: string, payload?: any) => {
    triggerHaptic("tap");
    play("click");
    const updated = RPGCombatEngine.processTurn(battleState, action, payload);
    setBattleState(updated);
  };

  const handleShadowGamble = (index: number) => {
    triggerHaptic("heavy");
    play("bet");
    const updated = RPGCombatEngine.triggerShadowGamble(battleState, index);
    setBattleState(updated);
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 space-y-6 text-white font-mono">
      {/* HEADER / DOMAIN SELECTOR */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-[#FFB6CC]/30 bg-[#080508]/80 backdrop-blur-md p-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFB6CC] animate-ping" />
            <h1 className="text-xl sm:text-2xl font-black tracking-widest text-[#FFB6CC] uppercase">
              Demon Idol: Iron Legacy Arena
            </h1>
          </div>
          <p className="text-xs text-white/60 mt-1">
            23 Card Game Combat Domains • Major Arcana Saga Boys • Absolute Commandments
          </p>
        </div>

        {/* DOMAIN PICKER */}
        <div className="flex flex-wrap items-center gap-2">
          <select 
            value={selectedDomain}
            onChange={(e) => startNewBattle(e.target.value as GameType, selectedCommandment)}
            aria-label="Select combat domain rule"
            className="bg-[#120a13] border border-[#FFB6CC]/40 text-[#FFB6CC] text-xs font-bold px-3 py-2 uppercase tracking-wider focus:outline-none focus:ring-1 focus:ring-[#FFB6CC]"
          >
            {DOMAINS.map(d => (
              <option key={d.id} value={d.id}>
                [{d.category}] {d.name}
              </option>
            ))}
          </select>

          <button
            onClick={() => startNewBattle(selectedDomain, selectedCommandment)}
            className="flex items-center gap-1.5 px-3 py-2 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-wider transition-colors"
          >
            <RotateCw className="w-3.5 h-3.5" />
            Reset Battle
          </button>
        </div>
      </div>

      {/* ACTIVE COMMANDMENT BANNER */}
      {battleState.activeCommandment && (
        <div className="border border-amber-500/50 bg-amber-950/20 px-4 py-2.5 flex items-center justify-between text-xs text-amber-200">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>
              <strong>ABSOLUTE LAW:</strong> {battleState.activeCommandment.name} (Projected by {battleState.activeCommandment.projectorName})
            </span>
          </div>
          <span className="text-[10px] text-amber-400/80 font-bold tracking-widest uppercase">
            Penalty: {battleState.activeCommandment.penalty}
          </span>
        </div>
      )}

      {/* 3V3 BATTLE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* PLAYER ALLIES (SAGA BOYS) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#FFB6CC]/20 pb-2">
            <h2 className="text-sm font-black uppercase text-[#FFB6CC] flex items-center gap-2">
              <Swords className="w-4 h-4" />
              Idol Agency (Allies 3v3)
            </h2>
            <div className="text-xs text-white/50">
              Debt Gauge: <span className="text-[#FFB6CC] font-bold">{battleState.commanderDebtGauge}%</span>
            </div>
          </div>

          <div className="space-y-3">
            {battleState.playerParty.map((boy, idx) => {
              const hpPercent = Math.max(0, Math.floor((boy.stats.currentHp / boy.stats.maxHp) * 100));
              const isReversed = boy.stance === "REVERSED";

              return (
                <div 
                  key={boy.id}
                  className={`border p-3 transition-all ${
                    boy.isPetrified 
                      ? "border-neutral-700 bg-neutral-900/50 opacity-40 grayscale" 
                      : isReversed
                        ? "border-rose-500/80 bg-rose-950/20 shadow-[0_0_15px_rgba(244,63,94,0.15)]"
                        : "border-[#FFB6CC]/30 bg-[#0e0710]/80"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-[#FFB6CC]">#{boy.arcanaNo}</span>
                        <span className="font-black text-sm uppercase">{boy.name}</span>
                        <span className="text-[10px] text-white/50 uppercase tracking-widest">
                          ({boy.avatarTitle})
                        </span>
                      </div>
                      <div className="text-[11px] text-white/60 italic mt-0.5">
                        {boy.fashionAesthetic}
                      </div>
                    </div>

                    {/* SHADOW GAMBLE BUTTON */}
                    <button
                      onClick={() => handleShadowGamble(idx)}
                      disabled={boy.isPetrified || boy.stats.currentHp <= 0}
                      className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-wider transition-transform active:scale-95 ${
                        isReversed
                          ? "bg-rose-600 text-white hover:bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.4)]"
                          : "border border-[#FFB6CC]/40 text-[#FFB6CC] hover:bg-[#FFB6CC]/10"
                      }`}
                    >
                      {isReversed ? "⚡ REVERSED" : "🛡️ UPRIGHT"}
                    </button>
                  </div>

                  {/* HP BAR */}
                  <div className="mt-2.5 space-y-1">
                    <div className="flex justify-between text-[10px] text-white/70">
                      <span>HP: {boy.stats.currentHp} / {boy.stats.maxHp}</span>
                      <span>{hpPercent}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-300 ${
                          hpPercent > 50 ? "bg-emerald-400" : hpPercent > 20 ? "bg-amber-400" : "bg-rose-500"
                        }`}
                        style={{ width: `${hpPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* ACTIVE SKILL & PASSIVE AFFINITY */}
                  <div className="mt-2 pt-2 border-t border-white/5 flex items-center justify-between text-[11px]">
                    <div className="text-[#FFB6CC]/90">
                      <strong>Active Move:</strong> {isReversed ? boy.reversedSkill.name : boy.uprightSkill.name} 
                      <span className="text-white/40 ml-1">({isReversed ? boy.reversedSkill.multiplier : boy.uprightSkill.multiplier}x)</span>
                    </div>
                    <span className="text-[10px] text-white/40">{boy.cardAffinity.domainBonus}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ENEMY FORCES */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-rose-500/20 pb-2">
            <h2 className="text-sm font-black uppercase text-rose-400 flex items-center gap-2">
              <Skull className="w-4 h-4" />
              Concord Syndicate Opponents
            </h2>
            <div className="text-xs text-white/50">
              Battle Status: <span className="font-bold text-[#FFB6CC]">{battleState.status}</span>
            </div>
          </div>

          <div className="space-y-3">
            {battleState.enemyParty.map((enemy) => {
              const hpPercent = Math.max(0, Math.floor((enemy.currentHp / enemy.maxHp) * 100));

              return (
                <div 
                  key={enemy.id}
                  className="border border-rose-500/20 bg-[#120508]/80 p-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-black text-sm uppercase text-white">{enemy.name}</span>
                      <span className="ml-2 text-[10px] px-1.5 py-0.5 bg-rose-950/80 border border-rose-800 text-rose-300 font-bold tracking-widest uppercase">
                        {enemy.role}
                      </span>
                    </div>
                    <span className="text-xs text-white/50">ATK: {enemy.attack}</span>
                  </div>

                  {/* HP BAR */}
                  <div className="mt-2.5 space-y-1">
                    <div className="flex justify-between text-[10px] text-white/70">
                      <span>HP: {enemy.currentHp} / {enemy.maxHp}</span>
                      <span>{hpPercent}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-rose-500 transition-all duration-300"
                        style={{ width: `${hpPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* COMBAT ACTIONS CONSOLE (DYNAMIC TO CURRENT 23 GAME RULE) */}
      <div className="border border-[#FFB6CC]/30 bg-[#0a050d]/90 p-4 space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 text-xs">
          <span className="text-[#FFB6CC] font-bold uppercase tracking-wider">
            Domain Actions: [{battleState.domainRule}]
          </span>
          <span className="text-white/60">
            {battleState.cardGameState.message || "Awaiting Commander Command..."}
          </span>
        </div>

        {/* DYNAMIC BUTTONS FOR THE GAME TYPE */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {battleState.domainRule === "TEEN_PATTI" && (
            <>
              <button 
                onClick={() => handleAction("CHAAL")}
                className="py-2.5 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-wider transition-all"
              >
                ⚔️ Play Chaal (2x)
              </button>
              <button 
                onClick={() => handleAction("BLIND")}
                className="py-2.5 border border-[#FFB6CC]/40 text-[#FFB6CC] hover:bg-[#FFB6CC]/10 text-xs font-bold uppercase tracking-wider"
              >
                🔥 Play Blind (1x)
              </button>
              <button 
                onClick={() => handleAction("SHOW")}
                className="py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider"
              >
                👑 Force Showdown
              </button>
              <button 
                onClick={() => handleAction("PACK")}
                className="py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white/60 text-xs uppercase tracking-wider"
              >
                ✋ Fold / Pack
              </button>
            </>
          )}

          {battleState.domainRule === "BLACKJACK" && (
            <>
              <button 
                onClick={() => handleAction("HIT")}
                className="py-2.5 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-wider transition-all"
              >
                🎴 Hit Card (Combo)
              </button>
              <button 
                onClick={() => handleAction("STAND")}
                className="py-2.5 border border-[#FFB6CC]/40 text-[#FFB6CC] hover:bg-[#FFB6CC]/10 text-xs font-bold uppercase tracking-wider"
              >
                🛡️ Stand (Lock Score)
              </button>
              <button 
                onClick={() => handleAction("DOUBLE_DOWN")}
                className="py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider"
              >
                🔥 Double Down (2x Atk)
              </button>
            </>
          )}

          {battleState.domainRule === "CALL_BREAK" && (
            <>
              <button 
                onClick={() => handleAction("PLACE_BID", 3)}
                className="py-2.5 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-wider"
              >
                🎯 Bid 3 Tricks
              </button>
              <button 
                onClick={() => handleAction("PLAY_CARD", { cardIndex: 0 })}
                className="py-2.5 border border-[#FFB6CC]/40 text-[#FFB6CC] hover:bg-[#FFB6CC]/10 text-xs font-bold uppercase tracking-wider"
              >
                🗡️ Play Lead Card
              </button>
            </>
          )}

          {battleState.domainRule === "HI_LO" && (
            <>
              <button 
                onClick={() => handleAction("GUESS_HIGHER")}
                className="py-2.5 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-wider"
              >
                ⬆️ Higher Value
              </button>
              <button 
                onClick={() => handleAction("GUESS_LOWER")}
                className="py-2.5 border border-[#FFB6CC]/40 text-[#FFB6CC] hover:bg-[#FFB6CC]/10 text-xs font-bold uppercase tracking-wider"
              >
                ⬇️ Lower Value
              </button>
              <button 
                onClick={() => handleAction("CASHOUT")}
                className="py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider"
              >
                💰 Cashout Streak
              </button>
            </>
          )}

          {battleState.domainRule === "BLUFF" && (
            <>
              <button 
                onClick={() => handleAction("PLAY_CARDS", { cardIndices: [0] })}
                className="py-2.5 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-wider"
              >
                🃏 Play Claimed Cards
              </button>
              <button 
                onClick={() => handleAction("CALL_BLUFF")}
                className="py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider"
              >
                👁️ Call Opponent Bluff
              </button>
            </>
          )}

          {/* FALLBACK FOR OTHER DOMAINS */}
          {!["TEEN_PATTI", "BLACKJACK", "CALL_BREAK", "HI_LO", "BLUFF"].includes(battleState.domainRule) && (
            <button 
              onClick={() => handleAction("PLAY_CARD", { cardIndex: 0 })}
              className="py-2.5 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-wider col-span-2"
            >
              ⚔️ Execute Domain Turn
            </button>
          )}
        </div>
      </div>

      {/* REAL-TIME COMBAT FEED */}
      <div className="border border-white/10 bg-black/60 p-4 space-y-2">
        <div className="text-xs font-bold uppercase tracking-wider text-white/50 border-b border-white/10 pb-1">
          Tactical Battle Feed & Commandment Log
        </div>
        <div className="max-h-48 overflow-y-auto space-y-1.5 text-xs">
          {battleState.combatLog.slice(-8).reverse().map((log, i) => (
            <div 
              key={i} 
              className={`p-1.5 ${
                log.type === "DAMAGE" ? "text-rose-400 bg-rose-950/20" :
                log.type === "COMMANDMENT" ? "text-amber-300 bg-amber-950/30 border border-amber-600/40" :
                log.type === "GAMBLE" ? "text-[#FFB6CC] bg-[#FFB6CC]/10" :
                log.type === "VICTORY" ? "text-emerald-400 bg-emerald-950/30" : "text-white/80"
              }`}
            >
              <span className="opacity-40 mr-2">[Turn {log.turn}]</span>
              {log.message}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
