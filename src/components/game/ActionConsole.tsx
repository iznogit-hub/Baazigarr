"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { 
  ArrowDown, ArrowUp, Coins, Eye, Hand, Zap, 
  RefreshCw, Layers, Flame, Trophy, Crown, Sparkles, Dices, ShieldAlert, SplitSquareHorizontal, Shuffle, EyeOff, ListOrdered, Grid
} from "lucide-react";

interface ActionConsoleProps {
  gameType: string;
  gameState: any; 
  onAction: (action: string, payload?: any) => void;
  disabled?: boolean;
  isMatchEnded?: boolean;
  onViewReport?: () => void;
  selectedCardIndices?: number[];
  setSelectedCardIndices?: (indices: number[]) => void;
}

// Borderlands 3 Cel-Shaded Action Button Styles: High Voltage Yellow, Cyan, Crimson & Corrosive Green
const PK = "flex-1 h-10 sm:h-11 bg-[#FCEE0A] hover:bg-[#FFE600] text-black font-black text-xs uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_#000] cursor-pointer active:translate-x-[1px] active:translate-y-[1px] transition-transform flex items-center justify-center font-orbitron";
const PK2 = "flex-[2] h-10 sm:h-11 bg-[#FCEE0A] hover:bg-[#FFE600] text-black font-black text-xs uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_#000] cursor-pointer active:translate-x-[1px] active:translate-y-[1px] transition-transform flex items-center justify-center font-orbitron";
const SEC = "flex-1 h-10 sm:h-11 border-2 border-black bg-[#101216] hover:bg-[#1a1f29] text-[#00F0FF] font-mono text-xs uppercase tracking-wider shadow-[3px_3px_0px_#000] cursor-pointer active:translate-x-[1px] active:translate-y-[1px] transition-transform flex items-center justify-center font-orbitron";
const FOLD = "flex-1 h-10 sm:h-11 bg-[#FF2A4D] hover:bg-[#ff4d6a] text-white font-black text-xs uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_#000] cursor-pointer active:translate-x-[1px] active:translate-y-[1px] transition-transform flex items-center justify-center font-orbitron";

const ACTION_DESCRIPTIONS: Record<string, { label: string; text: string; sound: string }> = {
  // Tactical Blade Duel
  PACK: { label: "TACTICAL DISENGAGE", text: "✋ Combat disengaged. Withdrew to perimeter.", sound: "click" },
  SEE_CARDS: { label: "FOCUS STANCE (SEEN)", text: "👁️ Tactical stance locked! 2x Overdrive activated.", sound: "card_deal" },
  CHAAL: { label: "KINETIC STRIKE", text: "⚡ Kinetic Blade Strike deployed to the front!", sound: "bet" },
  BLIND: { label: "BLIND RUSH", text: "🔥 Blind rush assault initiated!", sound: "bet" },
  SHOW: { label: "EXECUTION CLASH", text: "👑 Execution clash called! Final damage duel active.", sound: "win" },

  // Occult Army Clash
  FOLD: { label: "RETREAT SQUAD", text: "✋ Squad retreated from combat line.", sound: "click" },
  CHECK: { label: "DEFENSIVE STANCE", text: "🛡️ Stance held. Turn passed to rival.", sound: "click" },
  CALL: { label: "MATCH BATTLELINE", text: "⚡ Battleline matched with rival forces!", sound: "bet" },
  RAISE: { label: "OVERDRIVE SURGE", text: "🔥 Overdrive surge pushed forward!", sound: "bet" },

  // 128 BPM Rhythm Assault
  HIT: { label: "BEAT-DROP STRIKE", text: "⚡ Beat-Drop strike landed on the rhythm beat!", sound: "card_deal" },
  STAND: { label: "HARMONIC LOCK", text: "🛡️ Frequency locked! Storing Overdrive charge.", sound: "click" },
  DOUBLE_DOWN: { label: "LIMIT BREAK x2", text: "🔥 2x Limit Break engaged! Detonating final blow!", sound: "win" },

  // Shikigami Domain Purge
  DRAW_DECK: { label: "SUMMON ARCANA SEAL", text: "🎴 Arcana Seal drawn from the occult pool!", sound: "card_deal" },
  DRAW_DISCARD: { label: "HARVEST SLAG SEAL", text: "🃏 Slag Seal harvested from battlefield!", sound: "card_deal" },
  DISCARD: { label: "PURGE SEAL", text: "🎯 Unaligned seal purged into the void.", sound: "card_deal" },
  DECLARE: { label: "DOMAIN EXPANSION", text: "👑 13-Seal Domain Expansion formation verified!", sound: "win" },
  SORT_HAND: { label: "ALIGN SQUAD FORMATION", text: "✨ Operative seals aligned by Arcana frequency!", sound: "card_deal" },

  // Kinetic Drift QTE
  GUESS_HIGHER: { label: "HIGH FREQUENCY SURGE", text: "⬆️ High frequency strike predicted!", sound: "bet" },
  GUESS_LOWER: { label: "SUB-BASS GROUND SLAM", text: "⬇️ Sub-bass ground slam predicted!", sound: "bet" },
  CASHOUT: { label: "CLAIM SECTOR BOUNTY", text: "💰 Sector bounty claimed! Multiplier locked!", sound: "win" },

  // Void Stance Shift
  BET_ANDAR: { label: "ASSAULT STANCE", text: "🔵 Assault stance engaged!", sound: "bet" },
  BET_BAHAR: { label: "COUNTER STANCE", text: "🔴 Counter stance engaged!", sound: "bet" },

  // Kinetic Counter Strike
  BET_PLAYER: { label: "VANGUARD FOCUS", text: "🔵 Vanguard focus deployed!", sound: "bet" },
  BET_BANKER: { label: "OVERWATCH FOCUS", text: "🔴 Overwatch focus deployed!", sound: "bet" },
  BET_TIE: { label: "PARRY STRIKE", text: "🟡 Simultaneous parry clash deployed!", sound: "bet" },

  // Frontline Meatgrinder
  PLAY_CARD: { label: "CLASH STRIKE", text: "⚔️ Strike deployed! Outcome incoming...", sound: "bet" },
  GO_TO_WAR: { label: "ALL-OUT OVERDRIVE", text: "🔥 All-out overdrive surge engaged!", sound: "win" },
  SURRENDER: { label: "DISENGAGE", text: "✋ Combat disengaged.", sound: "click" },
  BATTLE: { label: "CLASH STRIKE", text: "⚔️ Kinetic clash initiated!", sound: "bet" },

  // Generic
  DEFAULT: { label: "ACTION EXECUTED", text: "⚡ Combat action executed!", sound: "bet" }
};

import { useLanguage } from "@/lib/context/language-context";

export default function ActionConsole({ 
  gameType, gameState, onAction, disabled, isMatchEnded, onViewReport, selectedCardIndices, setSelectedCardIndices 
}: ActionConsoleProps) {
  const { play } = useSfx();
  const { language } = useLanguage();
  const isEn = language === "en";
  const [bidInput, setBidInput] = useState<string>("A");

  const handleAction = (action: string, payload?: any) => {
    const meta = ACTION_DESCRIPTIONS[action] || ACTION_DESCRIPTIONS.DEFAULT;
    
    // Audio & Haptic Feedback
    if (meta.sound === "win" || action.includes("SHOW") || action.includes("WIN") || action.includes("DECLARE")) {
      play("win");
      triggerHaptic("win");
    } else if (meta.sound === "card_deal" || action.includes("DRAW") || action.includes("DISCARD") || action.includes("HIT")) {
      play("card_deal");
      triggerHaptic("heavy");
    } else if (meta.sound === "click" || action.includes("FOLD") || action.includes("PACK") || action.includes("STAND")) {
      play("click");
      triggerHaptic("tap");
    } else {
      play("bet");
      triggerHaptic("heavy");
    }

    // Textual Toast Notification Feedback
    toast.success(meta.label, {
      description: meta.text,
      duration: 2000,
    });

    onAction(action, payload);
  };

  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <div className="w-full flex flex-col items-center">
      {disabled && (
        <div className="w-full flex items-center justify-between px-3 py-1 bg-black/90 border-b-2 border-black text-[9px] font-mono text-[#FCEE0A]">
          {isMatchEnded ? (
            <>
              <span className="flex items-center gap-1.5 text-[#39FF14] font-black animate-pulse font-orbitron">
                <span className="w-2 h-2 bg-[#39FF14] border border-black" />
                <span>ROUND / MATCH FINISHED</span>
              </span>
              {onViewReport && (
                <button
                  type="button"
                  onClick={onViewReport}
                  className="px-2.5 py-1 bg-[#FCEE0A] hover:bg-[#FFE600] text-black font-black text-[9px] uppercase tracking-wider border border-black shadow-[1px_1px_0px_#000] cursor-pointer transition-transform active:translate-x-[1px] active:translate-y-[1px] font-orbitron"
                >
                  View Post-Match Report ➔
                </button>
              )}
            </>
          ) : (
            <>
              <span className="flex items-center gap-1.5 animate-pulse font-bold">
                <span className="w-2 h-2 bg-[#FCEE0A] border border-black" />
                <span>WAITING FOR TURN RESOLUTION...</span>
              </span>
              <button
                type="button"
                onClick={() => onAction("AGENT_AUTO_RESOLVE")}
                className="text-[8px] uppercase tracking-wider text-[#00F0FF] hover:underline cursor-pointer font-bold"
              >
                Sync Turn ⚡
              </button>
            </>
          )}
        </div>
      )}
      <div className={cn(
        "w-full bg-[#0C0D12]/98 border-t-2 border-black p-1.5 sm:p-2 flex flex-nowrap overflow-x-auto no-scrollbar gap-1.5 sm:gap-2 items-center justify-center backdrop-blur-xl shadow-[0_-10px_30px_rgba(0,0,0,0.9)] [clip-path:polygon(0_10px,10px_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]",
        disabled && "opacity-50 pointer-events-none transition-opacity"
      )}>
        {children}
      </div>
    </div>
  );

  switch (gameType) {
    case "TEEN_PATTI":
      return (
        <Wrapper>
          <button className={FOLD} onClick={() => handleAction("PACK")}>
            <div className="flex flex-col items-center">
              <span className="flex items-center text-xs font-black"><Hand size={14} className="mr-1 inline" /> Disengage <span className="hidden md:inline ml-1 opacity-50 text-[8px] font-mono">[F]</span></span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">concede duel</span>
            </div>
          </button>
          {gameState.playerState?.isBlind && (
            <button className={SEC} onClick={() => handleAction("SEE_CARDS")}>
              <div className="flex flex-col items-center">
                <span className="flex items-center text-xs font-black"><Eye size={14} className="mr-1 inline" /> Focus Stance <span className="hidden md:inline ml-1 opacity-50 text-[8px] font-mono">[S]</span></span>
                <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">engage 2x overdrive</span>
              </div>
            </button>
          )}
          <button className={PK2} onClick={() => handleAction(gameState.playerState?.isBlind ? "BLIND" : "CHAAL")}>
            <div className="flex flex-col items-center">
              <span className="flex items-center text-xs font-black"><Zap size={14} className="mr-1 inline" /> {gameState.playerState?.isBlind ? "Blind Strike" : "Kinetic Strike"} <span className="hidden md:inline ml-1 opacity-60 text-[8px] font-mono">[SPACE]</span></span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">{gameState.playerState?.isBlind ? "strike at half overdrive" : "match kinetic clash"}</span>
            </div>
          </button>
          <button className={SEC} onClick={() => handleAction("SHOW")}>
            <div className="flex flex-col items-center">
              <span className="flex items-center text-xs font-black"><Trophy size={14} className="mr-1 inline" /> Execution Clash <span className="hidden md:inline ml-1 opacity-50 text-[8px] font-mono">[S]</span></span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">clash final blows</span>
            </div>
          </button>
        </Wrapper>
      );

    case "POKER":
      return (
        <Wrapper>
          <button className={FOLD} onClick={() => handleAction("FOLD")}>
            <div className="flex flex-col items-center">
              <span className="text-xs font-black">Retreat Squad <span className="hidden md:inline ml-1 opacity-50 text-[8px] font-mono">[F]</span></span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">fall back to base</span>
            </div>
          </button>
          <button className={SEC} onClick={() => handleAction("CHECK")}>
            <div className="flex flex-col items-center">
              <span className="text-xs font-black">Hold Line <span className="hidden md:inline ml-1 opacity-50 text-[8px] font-mono">[S]</span></span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">maintain battleline</span>
            </div>
          </button>
          <button className={PK} onClick={() => handleAction("CALL")}>
            <div className="flex flex-col items-center">
              <span className="text-xs font-black">Match Line <span className="hidden md:inline ml-1 opacity-60 text-[8px] font-mono">[SPACE]</span></span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">reinforce frontline</span>
            </div>
          </button>
          <button className={PK2} onClick={() => handleAction("RAISE", { preset: "2X" })}>
            <div className="flex flex-col items-center">
              <span className="text-xs font-black">Overdrive Surge 2x</span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">double assault power</span>
            </div>
          </button>
          <button className={SEC} onClick={() => handleAction("RAISE", { preset: "ALL-IN" })}>
            <div className="flex flex-col items-center">
              <span className="text-xs font-black">Max Overdrive</span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">all-out vanguard strike</span>
            </div>
          </button>
        </Wrapper>
      );

    case "BLACKJACK":
      return (
        <Wrapper>
          <button className={SEC} onClick={() => handleAction("HIT")}>
            <div className="flex flex-col items-center">
              <span className="flex items-center text-xs font-black"><Sparkles size={14} className="mr-1 inline" /> Beat-Drop Strike <span className="hidden md:inline ml-1 opacity-60 text-[8px] font-mono">[SPACE]</span></span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">attack on 128 BPM</span>
            </div>
          </button>
          <button className={PK} onClick={() => handleAction("STAND")}>
            <div className="flex flex-col items-center">
              <span className="flex items-center text-xs font-black"><Hand size={14} className="mr-1 inline" /> Lock Frequency <span className="hidden md:inline ml-1 opacity-50 text-[8px] font-mono">[S]</span></span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">lock overdrive charge</span>
            </div>
          </button>
          <button className={PK2} onClick={() => handleAction("DOUBLE_DOWN")}>
            <div className="flex flex-col items-center">
              <span className="flex items-center text-xs font-black"><Flame size={14} className="mr-1 inline" /> Limit Break 2x</span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">2x strike + final blow</span>
            </div>
          </button>
        </Wrapper>
      );

    case "HI_LO":
      return (
        <Wrapper>
          <button className={PK} onClick={() => handleAction("GUESS_HIGHER")}>
            <div className="flex flex-col items-center">
              <span className="flex items-center text-xs font-black"><ArrowUp size={14} className="mr-1 inline" /> Higher</span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">predict bigger rank</span>
            </div>
          </button>
          <button className={SEC} onClick={() => handleAction("GUESS_LOWER")}>
            <div className="flex flex-col items-center">
              <span className="flex items-center text-xs font-black"><ArrowDown size={14} className="mr-1 inline" /> Lower</span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">predict smaller rank</span>
            </div>
          </button>
          {(gameState.streak || 0) > 0 && (
            <button
              className="flex-1 h-10 sm:h-11 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider rounded-none shadow-[0_0_14px_rgba(16,185,129,0.4)] cursor-pointer active:scale-95 transition-transform flex items-center justify-center gap-1"
              onClick={() => handleAction("CASHOUT")}
            >
              <div className="flex flex-col items-center">
                <span className="flex items-center text-xs font-black"><Coins size={14} className="mr-1 inline" /> Cashout ({gameState.multiplier?.toFixed(2) || "1.00"}x)</span>
                <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">lock streak earnings</span>
              </div>
            </button>
          )}
        </Wrapper>
      );

    case "ANDAR_BAHAR":
      return (
        <Wrapper>
          <button className={PK} onClick={() => handleAction("BET_ANDAR")}>
            <div className="flex flex-col items-center">
              <span className="text-xs font-black">Bet Andar</span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">inside spot</span>
            </div>
          </button>
          <button className={PK} onClick={() => handleAction("BET_BAHAR")}>
            <div className="flex flex-col items-center">
              <span className="text-xs font-black">Bet Bahar</span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">outside spot</span>
            </div>
          </button>
        </Wrapper>
      );

    case "BACCARAT":
      return (
        <Wrapper>
          <button className={PK} onClick={() => handleAction("BET_PLAYER")}>
            <div className="flex flex-col items-center">
              <span className="text-xs font-black">Bet Player</span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">1:1 payout</span>
            </div>
          </button>
          <button className={SEC} onClick={() => handleAction("BET_TIE")}>
            <div className="flex flex-col items-center">
              <span className="text-xs font-black">Bet Tie</span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">8:1 high payout</span>
            </div>
          </button>
          <button className={SEC} onClick={() => handleAction("BET_BANKER")}>
            <div className="flex flex-col items-center">
              <span className="text-xs font-black">Bet Banker</span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">0.95:1 payout</span>
            </div>
          </button>
        </Wrapper>
      );

    case "RUMMY":
      return (
        <Wrapper>
          <div className="w-full flex gap-2 items-center">
            {!gameState.playerState?.hasDrawnThisTurn ? (
              <>
                <button className={PK} onClick={() => handleAction("DRAW_DECK")}>
                  <div className="flex flex-col items-center">
                    <span className="flex items-center text-xs font-black"><Layers size={14} className="mr-1 inline"/> Summon Seal</span>
                    <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">draw from occult pool</span>
                  </div>
                </button>
                <button className={SEC} onClick={() => handleAction("DRAW_DISCARD")}>
                  <div className="flex flex-col items-center">
                    <span className="flex items-center text-xs font-black"><RefreshCw size={14} className="mr-1 inline"/> Harvest Slag</span>
                    <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">reclaim battlefield slag</span>
                  </div>
                </button>
              </>
            ) : (
              <>
                <button className={FOLD} onClick={() => {
                  handleAction("DISCARD", { cardIndex: selectedCardIndices?.[0] ?? 0 });
                  setSelectedCardIndices?.([]);
                }}>
                  <div className="flex flex-col items-center">
                    <span className="text-xs font-black">Purge Seal</span>
                    <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">purge selected seal</span>
                  </div>
                </button>
                <button className="flex-1 h-10 sm:h-11 text-xs font-black uppercase tracking-widest border-2 border-black bg-[#FCEE0A] text-black hover:bg-[#FFE600] shadow-[2px_2px_0px_#000] transition-all cursor-pointer flex items-center justify-center font-orbitron" onClick={() => handleAction("DECLARE")}>
                  <div className="flex flex-col items-center">
                    <span className="text-xs font-black">Domain Expansion</span>
                    <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">detonate 13-seal formation</span>
                  </div>
                </button>
              </>
            )}
            <button className="h-10 sm:h-11 border-2 border-black bg-[#101216] text-[#00F0FF] font-mono text-xs uppercase tracking-wider px-3 hover:bg-[#1a1f29] shadow-[2px_2px_0px_#000] transition-all cursor-pointer flex items-center justify-center font-orbitron" onClick={() => handleAction("SORT_HAND")}>
              <div className="flex flex-col items-center">
                <span className="text-xs font-black">Align Squad</span>
                <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">organize by arcana</span>
              </div>
            </button>
          </div>
        </Wrapper>
      );

    case "BLUFF":
      return (
        <Wrapper>
          <button 
            className={cn(PK, (!selectedCardIndices || selectedCardIndices.length === 0) && "opacity-40 cursor-not-allowed pointer-events-none")}
            onClick={() => handleAction("PLAY_CARDS", { cardIndices: selectedCardIndices || [] })}
            disabled={!selectedCardIndices || selectedCardIndices.length === 0}
          >
            <div className="flex flex-col items-center">
              <span className="text-xs font-black">Play Cards ({selectedCardIndices?.length || 0})</span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">place facedown on table</span>
            </div>
          </button>
          <button className={FOLD} onClick={() => handleAction("CALL_BLUFF")}>
            <div className="flex flex-col items-center">
              <span className="text-xs font-black">Call Bluff!</span>
              <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">challenge rival&apos;s claim</span>
            </div>
          </button>
        </Wrapper>
      );

    case "WAR":
      return (
        <Wrapper>
          {!gameState.isInWar ? (
            <button className={PK2} onClick={() => handleAction("PLAY_CARD")}>
              <div className="flex flex-col items-center">
                <span className="flex items-center text-xs font-black"><Zap size={14} className="mr-1 inline" /> Draw Battle Card</span>
                <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">challenge opponent rank</span>
              </div>
            </button>
          ) : (
            <>
              <button className={PK2} onClick={() => handleAction("GO_TO_WAR")}>
                <div className="flex flex-col items-center">
                  <span className="flex items-center text-xs font-black"><Flame size={14} className="mr-1 inline" /> Go to War!</span>
                  <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">double bet for tiebreak</span>
                </div>
              </button>
              <button className={FOLD} onClick={() => handleAction("SURRENDER")}>
                <div className="flex flex-col items-center">
                  <span className="text-xs font-black">Surrender</span>
                  <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">lose half stake</span>
                </div>
              </button>
            </>
          )}
        </Wrapper>
      );

    case "CALL_BREAK":
      return (
        <Wrapper>
          {gameState.phase === "BIDDING" ? (
            <div className="w-full flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-mono text-[#FCEE0A] uppercase tracking-widest font-black">Select Tricks Bid (1 - 5):</span>
              <div className="flex w-full gap-1">
                {[1, 2, 3, 4, 5].map((bid) => (
                  <button
                    key={`bid-${bid}`}
                    onClick={() => handleAction("PLACE_BID", bid)}
                    className="flex-1 h-9 bg-[#101216] border-2 border-black text-[#FCEE0A] hover:bg-[#FCEE0A] hover:text-black font-black text-xs transition-all cursor-pointer shadow-[2px_2px_0px_#000] font-orbitron"
                  >
                    Bid {bid}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button className={PK2} onClick={() => handleAction("PLAY_CARD", selectedCardIndices?.[0] ?? 0)}>
              <div className="flex flex-col items-center">
                <span className="flex items-center text-xs font-black"><Zap size={14} className="mr-1 inline" /> Play Card</span>
                <span className="text-[8px] opacity-75 font-normal tracking-normal lowercase">lead or follow trick</span>
              </div>
            </button>
          )}
        </Wrapper>
      );

    case "SATTE_PE_SATTA":
      return (
        <Wrapper>
          <button className={PK2} onClick={() => handleAction("PLAY_CARD", selectedCardIndices?.[0] ?? 0)}>
            <Zap size={16} className="mr-1.5 inline" /> Play Card
          </button>
          <button className={SEC} onClick={() => handleAction("PASS")}>
            Pass Turn
          </button>
        </Wrapper>
      );

    case "TEEN_DO_PAANCH":
      return (
        <Wrapper>
          {!gameState.trumpSuit ? (
            <div className="w-full flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-mono text-[#FCEE0A] uppercase tracking-widest font-black">Select Trump Suit:</span>
              <div className="flex w-full gap-1">
                {["hearts", "spades", "diamonds", "clubs"].map((s) => (
                  <button
                    key={`trump-${s}`}
                    onClick={() => handleAction("SET_TRUMP", { suit: s })}
                    className="flex-1 h-9 bg-[#101216] border-2 border-black text-[#FCEE0A] hover:bg-[#FCEE0A] hover:text-black font-black text-xs uppercase transition-all cursor-pointer shadow-[2px_2px_0px_#000] font-orbitron"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button className={PK2} onClick={() => handleAction("PLAY_CARD", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
              <Zap size={16} className="mr-1.5 inline" /> Play Card
            </button>
          )}
        </Wrapper>
      );

    case "BRIDGE":
      return (
        <Wrapper>
          {gameState.phase === "BIDDING" || gameState.phase === "AUCTION" ? (
            <div className="w-full flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-mono text-[#FCEE0A] uppercase tracking-widest font-black">Set Contract Bid:</span>
              <div className="flex w-full gap-1">
                {[{ level: 1, suit: "spades" }, { level: 2, suit: "hearts" }, { level: 3, suit: "NT" }].map((b) => (
                  <button
                    key={`bridge-${b.level}-${b.suit}`}
                    onClick={() => handleAction("BID", b)}
                    className="flex-1 h-9 bg-[#101216] border-2 border-black text-[#FCEE0A] hover:bg-[#FCEE0A] hover:text-black font-black text-xs uppercase transition-all cursor-pointer shadow-[2px_2px_0px_#000] font-orbitron"
                  >
                    {b.level} {b.suit}
                  </button>
                ))}
                <button
                  onClick={() => handleAction("BID", { type: "PASS" })}
                  className="flex-1 h-9 bg-[#FF2A4D] hover:bg-[#ff4d6a] border-2 border-black text-white font-black text-xs uppercase transition-all cursor-pointer shadow-[2px_2px_0px_#000] font-orbitron"
                >
                  Pass
                </button>
              </div>
            </div>
          ) : (
            <button className={PK2} onClick={() => handleAction("PLAY_CARD", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
              <Zap size={16} className="mr-1.5 inline" /> Play Card
            </button>
          )}
        </Wrapper>
      );

    case "TWENTY_EIGHT":
      return (
        <Wrapper>
          {gameState.phase === "BIDDING" ? (
            <div className="w-full flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-mono text-[#FCEE0A] uppercase tracking-widest font-black">Bid 14 - 28 Points:</span>
              <div className="flex w-full gap-1">
                {[14, 16, 18, 20].map((b) => (
                  <button
                    key={`bid28-${b}`}
                    onClick={() => handleAction("BID", b)}
                    className="flex-1 h-9 bg-[#101216] border-2 border-black text-[#FCEE0A] hover:bg-[#FCEE0A] hover:text-black font-black text-xs transition-all cursor-pointer shadow-[2px_2px_0px_#000] font-orbitron"
                  >
                    {b} Pts
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex w-full gap-2">
              <button className={PK2} onClick={() => handleAction("PLAY_CARD", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
                <Zap size={16} className="mr-1.5 inline" /> Play Card
              </button>
              <button className={SEC} onClick={() => handleAction("REVEAL_TRUMP")}>
                <Eye size={16} className="mr-1.5 inline" /> Reveal Trump
              </button>
            </div>
          )}
        </Wrapper>
      );

    case "HEARTS":
      return (
        <Wrapper>
          {gameState.phase === "PASSING" ? (
            <button className={PK2} onClick={() => handleAction("PASS_CARDS", { cardIndices: selectedCardIndices || [0, 1, 2] })}>
              <Shuffle size={16} className="mr-1.5 inline" /> Pass Selected 3 Cards
            </button>
          ) : (
            <button className={PK2} onClick={() => handleAction("PLAY_CARD", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
              <Zap size={16} className="mr-1.5 inline" /> Play Card
            </button>
          )}
        </Wrapper>
      );

    case "CASINO":
      return (
        <Wrapper>
          <button className={PK} onClick={() => handleAction("PAIR", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
            Capture / Pair
          </button>
          <button className={SEC} onClick={() => handleAction("TRAIL", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
            Trail Card
          </button>
        </Wrapper>
      );

    case "CRIBBAGE":
      return (
        <Wrapper>
          {gameState.phase === "DISCARDING" ? (
            <button className={PK2} onClick={() => handleAction("DISCARD_TO_CRIB", { cardIndices: selectedCardIndices || [0, 1] })}>
              Toss 2 to Crib
            </button>
          ) : (
            <button className={PK2} onClick={() => handleAction("PLAY_PEG", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
              <Zap size={16} className="mr-1.5 inline" /> Peg Card
            </button>
          )}
        </Wrapper>
      );

    case "BIG_TWO":
      return (
        <Wrapper>
          <button className={PK2} onClick={() => handleAction("PLAY_COMBINATION", { cardIndices: selectedCardIndices || [0] })}>
            <Zap size={16} className="mr-1.5 inline" /> Play Cards ({selectedCardIndices?.length || 1})
          </button>
          <button className={SEC} onClick={() => handleAction("PASS")}>
            Pass Turn
          </button>
        </Wrapper>
      );

    case "SIXTY_SIX":
      return (
        <Wrapper>
          <button className={PK2} onClick={() => handleAction("PLAY_CARD", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
            <Zap size={16} className="mr-1.5 inline" /> Play Card
          </button>
          <button className={SEC} onClick={() => handleAction("DECLARE_MARRIAGE", { suit: "hearts" })}>
            Marriage (20/40)
          </button>
        </Wrapper>
      );

    case "SPITE_AND_MALICE":
      return (
        <Wrapper>
          <button className={PK} onClick={() => handleAction("PLAY_TO_CENTER", { cardIndex: selectedCardIndices?.[0] ?? 0, stackIndex: 0 })}>
            Play to Center
          </button>
          <button className={SEC} onClick={() => handleAction("DISCARD_TO_SIDE", { cardIndex: selectedCardIndices?.[0] ?? 0, sideIndex: 0 })}>
            Discard Side
          </button>
        </Wrapper>
      );

    case "CANASTA":
      return (
        <Wrapper>
          {gameState.phase === "DRAWING" ? (
            <>
              <button className={PK} onClick={() => handleAction("DRAW_STOCK")}>Draw Stock</button>
              <button className={SEC} onClick={() => handleAction("TAKE_DISCARD_PILE")}>Take Discard</button>
            </>
          ) : (
            <>
              <button className={PK2} onClick={() => handleAction("MELD_CARDS", { cardIndices: selectedCardIndices || [0, 1, 2] })}>Meld Cards</button>
              <button className={FOLD} onClick={() => handleAction("DISCARD", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>Discard</button>
            </>
          )}
        </Wrapper>
      );

    case "EUCHRE":
      return (
        <Wrapper>
          {gameState.phase === "ORDERING" ? (
            <>
              <button className={PK2} onClick={() => handleAction("ORDER_UP", { suit: "spades" })}>Order Spades</button>
              <button className={SEC} onClick={() => handleAction("PASS_BID")}>Pass</button>
            </>
          ) : (
            <button className={PK2} onClick={() => handleAction("PLAY_CARD", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>
              <Zap size={16} className="mr-1 inline" /> Play Card
            </button>
          )}
        </Wrapper>
      );

    case "GIN_RUMMY":
      return (
        <Wrapper>
          {gameState.phase === "DRAWING" ? (
            <>
              <button className={PK} onClick={() => handleAction("DRAW_STOCK")}>Draw Stock</button>
              <button className={SEC} onClick={() => handleAction("DRAW_DISCARD")}>Draw Discard</button>
            </>
          ) : (
            <>
              <button className={FOLD} onClick={() => handleAction("DISCARD", { cardIndex: selectedCardIndices?.[0] ?? 0 })}>Discard</button>
              <button className={PK} onClick={() => handleAction("KNOCK")}>Knock / Gin!</button>
            </>
          )}
        </Wrapper>
      );

    default:
      return (
        <Wrapper>
          <button className={PK2} onClick={() => handleAction("PLAY_CARD", selectedCardIndices?.[0] ?? 0)}>
            <Zap size={16} className="mr-1.5 inline" /> Play Turn
          </button>
        </Wrapper>
      );
  }
}