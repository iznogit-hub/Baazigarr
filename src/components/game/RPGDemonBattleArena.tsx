"use client";

import React, { useState } from "react";
import { GameType } from "@/lib/engine-types";
import { RPGCombatEngine } from "@/lib/rpg/rpg-combat-engine";
import { RPGBattleState, SagaBoy, SakugaOverlayState } from "@/lib/rpg/rpg-combat-types";
import { OCCULT_DOMAINS_MAP } from "@/lib/rpg/occult-domains-data";
import { CharacterAnimationState } from "@/lib/rpg/assets-manifest";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";

// Modular K-Pop Demon Hunter Components
import { FemaleIdolCommanderHUD } from "@/components/rpg/FemaleIdolCommanderHUD";
import { ShikigamiSprite240p } from "@/components/rpg/ShikigamiSprite240p";
import { SakugaVideoOverlay } from "@/components/rpg/SakugaVideoOverlay";
import { HolographicDomainDeck } from "@/components/rpg/HolographicDomainDeck";

import { 
  ShieldAlert, Skull, RotateCw, Swords, Shield, Heart, Eye, 
  ArrowUp, ArrowDown, Zap, Film, Flame, Sparkles
} from "lucide-react";

export function RPGDemonBattleArena() {
  const { play } = useSfx();
  const [selectedDomain, setSelectedDomain] = useState<GameType>("POKER");
  const [selectedCommandment, setSelectedCommandment] = useState<"TRUTH" | "PIETY" | "PACIFISM" | "REPOSE" | undefined>("TRUTH");
  const [kaiActionState, setKaiActionState] = useState<CharacterAnimationState | undefined>(undefined);
  const [battleState, setBattleState] = useState<RPGBattleState>(() => 
    RPGCombatEngine.initializeBattle("POKER", undefined, "TRUTH")
  );

  const startNewBattle = (domain: GameType, commandment?: "TRUTH" | "PIETY" | "PACIFISM" | "REPOSE") => {
    triggerHaptic("deal");
    play("card_deal");
    setSelectedDomain(domain);
    setSelectedCommandment(commandment);
    setKaiActionState("walk");
    setTimeout(() => setKaiActionState(undefined), 1200);
    setBattleState(RPGCombatEngine.initializeBattle(domain, undefined, commandment));
  };

  const handleAction = (action: string, payload?: any) => {
    triggerHaptic("tap");
    play("click");

    // Dynamic animation feedback for Kai
    if (action.includes("DRAW") || action.includes("PICKUP") || action.includes("HIT")) {
      setKaiActionState("pickup");
      setTimeout(() => setKaiActionState(undefined), 1600);
    } else if (action.includes("FOLD") || action.includes("PACK") || action.includes("SURRENDER")) {
      setKaiActionState("defeat");
      setTimeout(() => setKaiActionState(undefined), 2000);
    } else if (action.includes("CHAAL") || action.includes("BET") || action.includes("RAISE") || action.includes("PLAY_CARD")) {
      setKaiActionState("attack");
      setTimeout(() => setKaiActionState(undefined), 1800);
    } else if (action.includes("CHECK") || action.includes("STAND")) {
      setKaiActionState("dodge");
      setTimeout(() => setKaiActionState(undefined), 1400);
    }

    const updated = RPGCombatEngine.processTurn(battleState, action, payload);
    setBattleState(updated);
  };

  const handleShadowGamble = (index: number) => {
    triggerHaptic("heavy");
    play("bet");
    setKaiActionState("attack");
    setTimeout(() => setKaiActionState(undefined), 1600);
    const updated = RPGCombatEngine.triggerShadowGamble(battleState, index);
    setBattleState(updated);
  };

  const activeDomainMeta = OCCULT_DOMAINS_MAP[battleState.domainRule] || OCCULT_DOMAINS_MAP.POKER;

  return (
    <div className="relative w-full max-w-7xl mx-auto p-4 sm:p-6 space-y-6 text-white font-mono select-none overflow-hidden">
      
      {/* ========================================================= */}
      {/* LAYER 3: SAKUGA VIDEO INTERSTITIAL OVERLAY (60 FPS HARDWARE) */}
      {/* ========================================================= */}
      <SakugaVideoOverlay
        sakuga={battleState.activeSakuga}
        onDismiss={() => setBattleState(prev => RPGCombatEngine.dismissSakuga(prev))}
      />

      {/* ========================================================= */}
      {/* FEMALE IDOL COMMANDER OVERWATCH STAGE */}
      {/* ========================================================= */}
      <FemaleIdolCommanderHUD
        commander={battleState.femaleCommander}
      />

      {/* ========================================================= */}
      {/* ACTIVE COMMANDMENT ABSOLUTE LAW BANNER */}
      {/* ========================================================= */}
      {battleState.activeCommandment && (
        <div className="border border-amber-500/50 bg-amber-950/25 px-4 py-3 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-amber-200 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 animate-pulse" />
            <span>
              <strong>ABSOLUTE LAW:</strong> {battleState.activeCommandment.name} (Projected by {battleState.activeCommandment.projectorName}) — 
              <span className="text-amber-300 ml-1">{battleState.activeCommandment.ruleDescription}</span>
            </span>
          </div>
          <span className="text-[10px] text-amber-400 font-bold tracking-widest uppercase shrink-0">
            Violation: {battleState.activeCommandment.penalty}
          </span>
        </div>
      )}

      {/* ========================================================= */}
      {/* 23 OCCULT DOMAIN DECK CAROUSEL WITH MICRO-MP4 DEMOS */}
      {/* ========================================================= */}
      <HolographicDomainDeck
        activeDomain={battleState.domainRule}
        onSelectDomain={(domain) => startNewBattle(domain, selectedCommandment)}
      />

      {/* ========================================================= */}
      {/* LAYER 1 & 2: 3V3 TACTICAL GRID & 240P SHIKIGAMI SPRITES */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* ALLIES: SHIKIGAMI FIGHTERS (240P SPRITES + SHADOW GAMBLE) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#00F0FF]/20 pb-2">
            <h2 className="text-sm font-black uppercase text-[#00F0FF] flex items-center gap-2">
              <Swords className="w-4 h-4" />
              Shikigami Grid (Allies 3v3)
            </h2>
            <div className="text-xs text-white/50">
              Commander Debt: <span className="text-[#00F0FF] font-bold">{battleState.commanderDebtGauge}%</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {battleState.playerParty.map((boy, idx) => (
              <ShikigamiSprite240p
                key={boy.id}
                boy={boy}
                actionState={idx === 0 ? kaiActionState : undefined}
                isVictory={battleState.status === "VICTORY"}
                onGambleToggle={() => handleShadowGamble(idx)}
              />
            ))}
          </div>

          {/* KAI EMOTIONS LIVE RIG TESTER (11 POSES) */}
          <div className="bg-[#101216] border-2 border-black p-2.5 shadow-[3px_3px_0px_#000] space-y-1.5 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]">
            <div className="flex items-center justify-between text-[9px] font-mono">
              <span className="text-[#FCEE0A] font-black uppercase flex items-center gap-1 font-orbitron">
                <Sparkles size={11} className="animate-spin text-[#FCEE0A]" /> KAI EMOTION MATRIX (11 POSES)
              </span>
              <span className="text-neutral-400">TAP TO TRIGGER POSE</span>
            </div>
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
              {(
                [
                  { id: "idle", label: "Idle" },
                  { id: "attack", label: "Card Strike" },
                  { id: "dodge", label: "Dodge" },
                  { id: "hit", label: "Damage" },
                  { id: "heavyHit", label: "Stagger" },
                  { id: "exhausted", label: "Exhausted" },
                  { id: "victory", label: "Victory" },
                  { id: "defeat", label: "Defeat" },
                  { id: "sprint", label: "Sprint" },
                  { id: "walk", label: "Walk" },
                  { id: "pickup", label: "Pickup" },
                ] as const
              ).map(pose => (
                <button
                  key={pose.id}
                  type="button"
                  onClick={() => {
                    triggerHaptic("tap");
                    play("click");
                    setKaiActionState(pose.id);
                  }}
                  className={cn(
                    "px-2 py-1 text-[8px] font-mono font-black uppercase border-2 border-black shadow-[1px_1px_0px_#000] cursor-pointer whitespace-nowrap active:translate-x-[1px] active:translate-y-[1px] transition-transform",
                    kaiActionState === pose.id 
                      ? "bg-[#FCEE0A] text-black" 
                      : "bg-[#0C0D12] text-neutral-300 hover:text-white hover:border-[#FCEE0A]"
                  )}
                >
                  {pose.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* OPPONENTS: CONCORD SYNDICATE MONSTERS */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-rose-500/20 pb-2">
            <h2 className="text-sm font-black uppercase text-rose-400 flex items-center gap-2">
              <Skull className="w-4 h-4" />
              Concord Syndicate Opponents
            </h2>
            <div className="text-xs text-white/50">
              Active Rule: <span className="font-bold text-[#00F0FF]">{activeDomainMeta.occultName}</span>
            </div>
          </div>

          <div className="space-y-3">
            {battleState.enemyParty.map((enemy) => {
              const hpPercent = Math.max(0, Math.floor((enemy.currentHp / enemy.maxHp) * 100));

              return (
                <div 
                  key={enemy.id}
                  className="border border-rose-500/20 bg-[#120508]/85 p-3 rounded-xl"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-black text-sm uppercase text-white">{enemy.name}</span>
                      <span className="ml-2 text-[10px] px-1.5 py-0.5 bg-rose-950/80 border border-rose-800 text-rose-300 font-bold tracking-widest uppercase rounded">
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

      {/* ========================================================= */}
      {/* COMBAT ACTIONS CONSOLE (LINKED TO ACTIVE BAAZIGARR ENGINE) */}
      {/* ========================================================= */}
      <div className="border border-[#00F0FF]/30 bg-[#0a050d]/90 p-4 space-y-4 rounded-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/10 pb-2 text-xs">
          <div>
            <span className="text-[#00F0FF] font-bold uppercase tracking-wider">
              {activeDomainMeta.occultName} [{battleState.domainRule}]
            </span>
            <span className="text-white/40 ml-2">({activeDomainMeta.subtitle})</span>
          </div>
          <span className="text-white/60">
            {battleState.cardGameState.message || "Awaiting Commander Command..."}
          </span>
        </div>

        {/* DYNAMIC GAME ACTIONS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {battleState.domainRule === "TEEN_PATTI" && (
            <>
              <button 
                onClick={() => handleAction("CHAAL")}
                className="py-2.5 bg-[#00F0FF] hover:bg-[#38bdf8] text-[#070A10] font-black text-xs uppercase tracking-wider transition-all rounded"
              >
                ⚔️ Play Chaal (2x)
              </button>
              <button 
                onClick={() => handleAction("BLIND")}
                className="py-2.5 border border-[#00F0FF]/40 text-[#00F0FF] hover:bg-[#00F0FF]/10 text-xs font-bold uppercase tracking-wider rounded"
              >
                🔥 Play Blind (1x)
              </button>
              <button 
                onClick={() => handleAction("SHOW")}
                className="py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider rounded"
              >
                👑 Force Showdown
              </button>
              <button 
                onClick={() => handleAction("PACK")}
                className="py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white/60 text-xs uppercase tracking-wider rounded"
              >
                ✋ Fold / Pack
              </button>
            </>
          )}

          {battleState.domainRule === "BLACKJACK" && (
            <>
              <button 
                onClick={() => handleAction("HIT")}
                className="py-2.5 bg-[#00F0FF] hover:bg-[#38bdf8] text-[#070A10] font-black text-xs uppercase tracking-wider transition-all rounded"
              >
                🎴 Hit Card (Combo)
              </button>
              <button 
                onClick={() => handleAction("STAND")}
                className="py-2.5 border border-[#00F0FF]/40 text-[#00F0FF] hover:bg-[#00F0FF]/10 text-xs font-bold uppercase tracking-wider rounded"
              >
                🛡️ Stand (Lock Score)
              </button>
              <button 
                onClick={() => handleAction("DOUBLE_DOWN")}
                className="py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider rounded"
              >
                🔥 Double Down (2x Atk)
              </button>
            </>
          )}

          {battleState.domainRule === "POKER" && (
            <>
              <button 
                onClick={() => handleAction("CHECK")}
                className="py-2.5 border border-[#00F0FF]/40 text-[#00F0FF] hover:bg-[#00F0FF]/10 text-xs font-bold uppercase tracking-wider rounded"
              >
                🛡️ Check
              </button>
              <button 
                onClick={() => handleAction("CALL")}
                className="py-2.5 bg-[#00F0FF] hover:bg-[#38bdf8] text-[#070A10] font-black text-xs uppercase tracking-wider rounded"
              >
                ⚡ Call Wager
              </button>
              <button 
                onClick={() => handleAction("RAISE")}
                className="py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider rounded"
              >
                🔥 Raise (Flop Burst)
              </button>
              <button 
                onClick={() => handleAction("FOLD")}
                className="py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white/60 text-xs uppercase tracking-wider rounded"
              >
                ✋ Fold Hand
              </button>
            </>
          )}

          {battleState.domainRule === "CALL_BREAK" && (
            <>
              <button 
                onClick={() => handleAction("PLACE_BID", 3)}
                className="py-2.5 bg-[#00F0FF] hover:bg-[#38bdf8] text-[#070A10] font-black text-xs uppercase tracking-wider rounded"
              >
                🎯 Bid 3 Tricks
              </button>
              <button 
                onClick={() => handleAction("PLAY_CARD", { cardIndex: 0 })}
                className="py-2.5 border border-[#00F0FF]/40 text-[#00F0FF] hover:bg-[#00F0FF]/10 text-xs font-bold uppercase tracking-wider rounded"
              >
                🗡️ Play Lead Card
              </button>
            </>
          )}

          {battleState.domainRule === "HI_LO" && (
            <>
              <button 
                onClick={() => handleAction("GUESS_HIGHER")}
                className="py-2.5 bg-[#00F0FF] hover:bg-[#38bdf8] text-[#070A10] font-black text-xs uppercase tracking-wider rounded"
              >
                ⬆️ Higher Value
              </button>
              <button 
                onClick={() => handleAction("GUESS_LOWER")}
                className="py-2.5 border border-[#00F0FF]/40 text-[#00F0FF] hover:bg-[#00F0FF]/10 text-xs font-bold uppercase tracking-wider rounded"
              >
                ⬇️ Lower Value
              </button>
              <button 
                onClick={() => handleAction("CASHOUT")}
                className="py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider rounded"
              >
                💰 Cashout Streak
              </button>
            </>
          )}

          {/* FALLBACK FOR OTHER DOMAINS */}
          {!["TEEN_PATTI", "BLACKJACK", "POKER", "CALL_BREAK", "HI_LO"].includes(battleState.domainRule) && (
            <button 
              onClick={() => handleAction("PLAY_CARD", { cardIndex: 0 })}
              className="py-2.5 bg-[#00F0FF] hover:bg-[#38bdf8] text-[#070A10] font-black text-xs uppercase tracking-wider col-span-2 rounded"
            >
              ⚔️ Execute {activeDomainMeta.occultName} Round
            </button>
          )}
        </div>
      </div>

      {/* COMBAT FEED */}
      <div className="border border-white/10 bg-black/60 p-4 space-y-2 rounded-xl">
        <div className="text-xs font-bold uppercase tracking-wider text-white/50 border-b border-white/10 pb-1">
          Tactical Battle Feed & Sakuga Registry
        </div>
        <div className="max-h-40 overflow-y-auto space-y-1 text-xs">
          {battleState.combatLog.slice(-6).reverse().map((log, i) => (
            <div 
              key={i} 
              className={`p-1.5 rounded ${
                log.type === "DAMAGE" ? "text-rose-400 bg-rose-950/20" :
                log.type === "COMMANDMENT" ? "text-amber-300 bg-amber-950/30 border border-amber-600/40" :
                log.type === "GAMBLE" ? "text-[#00F0FF] bg-[#00F0FF]/10" :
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
