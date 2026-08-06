"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button"; 
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { 
  ArrowDown, ArrowUp, Coins, Eye, Hand, Shield, Zap, 
  SplitSquareHorizontal, RefreshCw, Layers, Flame, Trophy, Crown, Sparkles 
} from "lucide-react";

interface ActionConsoleProps {
  gameType: string;
  gameState: any; 
  onAction: (action: string, payload?: any) => void;
  disabled?: boolean;
  selectedCardIndices?: number[];
  setSelectedCardIndices?: (indices: number[]) => void;
}

// Pink = primary action, destructive = fold/loss, outline = secondary
const PK = "flex-1 h-12 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-wider rounded-none shadow-[0_0_14px_rgba(255,182,204,0.3)]";
const PK2 = "flex-[2] h-12 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-wider rounded-none shadow-[0_0_14px_rgba(255,182,204,0.3)]";
const SEC = "flex-1 h-12 border border-[#FFB6CC]/25 text-[#FFB6CC] font-mono text-xs uppercase tracking-wider rounded-none hover:bg-[#FFB6CC]/10 backdrop-blur-sm";
const FOLD = "flex-1 h-12 bg-[#d1485a] hover:bg-[#b83a4a] text-white font-black text-xs uppercase tracking-wider rounded-none";

export default function ActionConsole({ gameType, gameState, onAction, disabled, selectedCardIndices, setSelectedCardIndices }: ActionConsoleProps) {
  const { play } = useSfx();
  const [bidInput, setBidInput] = useState<string>("A");

  const handleAction = (action: string, payload?: any) => {
    if (action.includes("SHOW") || action.includes("WIN") || action.includes("CASHOUT")) {
      play("win");
      triggerHaptic("win");
    } else if (action.includes("FOLD") || action.includes("PACK")) {
      play("click");
      triggerHaptic("tap");
    } else {
      play("bet");
      triggerHaptic("heavy");
    }
    onAction(action, payload);
  };

  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <div className={cn(
      "w-full bg-[#080508]/97 border-t-2 border-[#FFB6CC]/25 p-2 sm:p-3 flex flex-wrap gap-2 items-center justify-center backdrop-blur-xl shadow-[0_-10px_30px_rgba(0,0,0,0.9)] [clip-path:polygon(0_12px,12px_0,calc(100%-12px)_0,100%_12px,100%_100%,0_100%)]",
      disabled && "opacity-40 pointer-events-none transition-opacity"
    )}>
      {children}
    </div>
  );

  switch (gameType) {
    case "TEEN_PATTI":
      return (
        <Wrapper>
          <button className={FOLD} onClick={() => handleAction("PACK")}>
            <Hand size={16} className="mr-1.5 inline" /> Fold
          </button>
          {gameState.playerState?.isBlind && (
            <button className={SEC} onClick={() => handleAction("SEE_CARDS")}>
              <Eye size={16} className="mr-1.5 inline" /> See Cards
            </button>
          )}
          <button className={PK2} onClick={() => handleAction(gameState.playerState?.isBlind ? "BLIND" : "CHAAL")}>
            <Zap size={16} className="mr-1.5 inline" /> {gameState.playerState?.isBlind ? "Blind Bet" : "Chaal"}
          </button>
          <button className="w-full h-11 text-xs font-black uppercase tracking-widest rounded-none mt-1 bg-[#FFB6CC]/10 border border-[#FFB6CC]/35 text-[#FFB6CC] hover:bg-[#FFB6CC]/20 transition-all" onClick={() => handleAction("SHOW")}>
            <Trophy size={16} className="mr-1.5 inline" /> Force Showdown
          </button>
        </Wrapper>
      );

    case "POKER":
      return (
        <Wrapper>
          <div className="w-full flex justify-between gap-1 mb-1.5 px-1">
            {["MIN", "2X", "HALF POT", "ALL-IN"].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handleAction("RAISE", { preset })}
                className="flex-1 py-1 bg-[#1a1214] border border-[#FFB6CC]/20 text-[9px] font-mono font-black text-[#FFB6CC] hover:bg-[#FFB6CC]/15 active:scale-95 transition-all"
              >
                {preset}
              </button>
            ))}
          </div>
          <div className="flex w-full gap-2">
            <button className={FOLD} onClick={() => handleAction("FOLD")}>Fold</button>
            <button className={SEC} onClick={() => handleAction("CHECK")}>Check</button>
            <button className={PK2} onClick={() => handleAction("CALL")}>Call / Raise</button>
          </div>
        </Wrapper>
      );

    case "BLACKJACK":
      return (
        <Wrapper>
          <button className={FOLD} onClick={() => handleAction("STAND")}><Hand size={16} className="mr-1.5 inline"/> Stand</button>
          <button className={SEC} onClick={() => handleAction("DOUBLE_DOWN")}><SplitSquareHorizontal size={16} className="mr-1.5 inline"/> Double</button>
          <button className={PK2} onClick={() => handleAction("HIT")}><Zap size={16} className="mr-1.5 inline"/> Hit</button>
        </Wrapper>
      );

    case "HI_LO":
      return (
        <Wrapper>
          <button className={PK} onClick={() => handleAction("GUESS_HIGHER")}><ArrowUp size={16} className="mr-1.5 inline"/> Higher</button>
          <button className={FOLD} onClick={() => handleAction("GUESS_LOWER")}><ArrowDown size={16} className="mr-1.5 inline"/> Lower</button>
          <button className="w-full h-11 text-xs font-black uppercase tracking-widest rounded-none mt-1 bg-[#FFB6CC]/10 border border-[#FFB6CC]/35 text-[#FFB6CC] hover:bg-[#FFB6CC]/20 transition-all" onClick={() => handleAction("CASHOUT")}>
            <Coins size={16} className="mr-1.5 inline"/> Cashout Winnings
          </button>
        </Wrapper>
      );

    case "ANDAR_BAHAR":
      return (
        <Wrapper>
          <button className={PK} onClick={() => handleAction("BET_ANDAR")}>Bet Andar</button>
          <button className={FOLD} onClick={() => handleAction("BET_BAHAR")}>Bet Bahar</button>
        </Wrapper>
      );

    case "WAR":
      return (
        <Wrapper>
          {gameState.isInWar ? (
            <button className={`w-full h-12 font-black uppercase tracking-widest animate-pulse rounded-none ${FOLD}`} onClick={() => handleAction("GO_TO_WAR")}><Shield size={16} className="mr-1.5 inline"/> INITIATE WAR</button>
          ) : (
            <>
              <button className={SEC} onClick={() => handleAction("SURRENDER")}>Surrender</button>
              <button className={PK2} onClick={() => handleAction("PLAY_CARD")}><Zap size={16} className="mr-1.5 inline"/> Draw Card</button>
            </>
          )}
        </Wrapper>
      );

    case "BACCARAT":
      return (
        <Wrapper>
          <button className={PK} onClick={() => handleAction("BET_PLAYER")}>Player</button>
          <button className={SEC} onClick={() => handleAction("BET_TIE")}>Tie</button>
          <button className={FOLD} onClick={() => handleAction("BET_BANKER")}>Banker</button>
        </Wrapper>
      );

    case "RUMMY":
      return (
        <Wrapper>
          <div className="w-full flex gap-2 items-center">
            {!gameState.playerState?.hasDrawnThisTurn ? (
              <>
                <button className={PK} onClick={() => handleAction("DRAW_DECK")}><Layers size={16} className="mr-1.5 inline"/> Draw Deck</button>
                <button className={SEC} onClick={() => handleAction("DRAW_DISCARD")}><RefreshCw size={16} className="mr-1.5 inline"/> Draw Discard</button>
              </>
            ) : (
              <>
                <button className={FOLD} onClick={() => {
                  handleAction("DISCARD", selectedCardIndices?.[0] || 0);
                  setSelectedCardIndices?.([]);
                }}>
                  Discard Selected
                </button>
                <button className="flex-1 h-12 text-xs font-black uppercase tracking-widest rounded-none bg-[#FFB6CC]/10 border border-[#FFB6CC]/35 text-[#FFB6CC] hover:bg-[#FFB6CC]/20 transition-all" onClick={() => handleAction("DECLARE")}>
                  Declare Win
                </button>
              </>
            )}
            <button className="h-12 border border-[#FFB6CC]/25 text-[#FFB6CC] font-mono text-xs uppercase tracking-wider rounded-none px-3 hover:bg-[#FFB6CC]/10 transition-all" onClick={() => handleAction("SORT_HAND")}>
              Sort
            </button>
          </div>
        </Wrapper>
      );

    case "BLUFF":
      return (
        <Wrapper>
          <div className="flex w-full items-center gap-2 mb-2 px-2">
            <span className="text-[10px] text-[#FFB6CC] font-black uppercase tracking-widest">Claim:</span>
            <select 
              className="flex-1 bg-[#1a1214] border border-[#FFB6CC]/30 text-[#FFB6CC] text-xs py-1.5 px-2 rounded-none font-black outline-none focus:border-[#FFB6CC]"
              value={bidInput}
              onChange={(e) => setBidInput(e.target.value)}
            >
              {["A","2","3","4","5","6","7","8","9","10","J","Q","K"].map(v => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </div>
          <div className="flex w-full gap-2">
            <button className={SEC} onClick={() => handleAction("PASS")}>Pass</button>
            <button className={PK2} onClick={() => {
              if (!selectedCardIndices || selectedCardIndices.length === 0) return;
              handleAction("PLAY_CARDS", { cardsIndex: selectedCardIndices, claim: bidInput });
              setSelectedCardIndices?.([]);
            }}>
              Play Selected
            </button>
            <button className={FOLD} onClick={() => handleAction("CALL_BLUFF")}>Call Bluff!</button>
          </div>
        </Wrapper>
      );

    case "CALL_BREAK":
      if (gameState.phase === "BIDDING") {
        return (
          <Wrapper>
            <div className="w-full text-center text-[10px] font-mono text-[#FFB6CC] uppercase mb-1">
              Select Your Call Bid (1 - 13 Tricks):
            </div>
            <div className="w-full flex overflow-x-auto gap-1 py-1 no-scrollbar">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((b) => (
                <button
                  key={b}
                  onClick={() => handleAction("PLACE_BID", b)}
                  className="flex-1 min-w-[32px] h-9 bg-[#1a1214] border border-[#FFB6CC]/30 text-[#FFB6CC] font-black text-xs hover:bg-[#FFB6CC] hover:text-[#080508] transition-all"
                >
                  {b}
                </button>
              ))}
            </div>
          </Wrapper>
        );
      }
      return (
        <Wrapper>
          <button 
            className={PK2} 
            onClick={() => {
              const idx = selectedCardIndices?.[0] ?? 0;
              handleAction("PLAY_CARD", idx);
              setSelectedCardIndices?.([]);
            }}
          >
            <Zap size={16} className="mr-1.5 inline" /> Play Selected Card
          </button>
        </Wrapper>
      );

    case "SATTE_PE_SATTA":
      return (
        <Wrapper>
          <button className={SEC} onClick={() => handleAction("PASS")}>
            Pass Turn
          </button>
          <button 
            className={PK2} 
            onClick={() => {
              const idx = selectedCardIndices?.[0] ?? 0;
              handleAction("PLAY_CARD", idx);
              setSelectedCardIndices?.([]);
            }}
          >
            <Zap size={16} className="mr-1.5 inline" /> Play Selected Card
          </button>
        </Wrapper>
      );

    case "TEEN_DO_PAANCH":
      if (!gameState.trumpSuit) {
        return (
          <Wrapper>
            <div className="w-full text-center text-[10px] font-mono text-[#FFB6CC] uppercase mb-1">
              Select Trump Suit:
            </div>
            <div className="w-full flex gap-2">
              {[
                { label: "Hearts ♥", value: "hearts" },
                { label: "Spades ♠", value: "spades" },
                { label: "Diamonds ♦", value: "diamonds" },
                { label: "Clubs ♣", value: "clubs" }
              ].map((s) => (
                <button
                  key={s.value}
                  className={PK}
                  onClick={() => handleAction("SET_TRUMP", { suit: s.value })}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </Wrapper>
        );
      }
      return (
        <Wrapper>
          <button 
            className={PK2} 
            onClick={() => {
              const idx = selectedCardIndices?.[0] ?? 0;
              handleAction("PLAY_CARD", { cardIndex: idx });
              setSelectedCardIndices?.([]);
            }}
          >
            <Zap size={16} className="mr-1.5 inline" /> Play Selected Card
          </button>
        </Wrapper>
      );

    case "BRIDGE":
      if (gameState.phase === "BIDDING") {
        return (
          <Wrapper>
            <div className="w-full flex items-center justify-between gap-2">
              <span className="text-[10px] text-[#FFB6CC] font-black uppercase">Level:</span>
              <select
                className="bg-[#1a1214] border border-[#FFB6CC]/30 text-[#FFB6CC] text-xs py-1 px-2 font-black outline-none"
                value={bidInput === "A" ? "3" : bidInput}
                onChange={(e) => setBidInput(e.target.value)}
              >
                {[1, 2, 3, 4, 5, 6, 7].map((lvl) => (
                  <option key={lvl} value={String(lvl)}>{lvl}</option>
                ))}
              </select>
              <button 
                className={PK2}
                onClick={() => {
                  const levelVal = parseInt(bidInput) || 3;
                  handleAction("BID", { level: levelVal, suit: "spades" });
                }}
              >
                Place Contract Bid
              </button>
            </div>
          </Wrapper>
        );
      }
      return (
        <Wrapper>
          <button 
            className={PK2} 
            onClick={() => {
              const idx = selectedCardIndices?.[0] ?? 0;
              handleAction("PLAY_CARD", { cardIndex: idx });
              setSelectedCardIndices?.([]);
            }}
          >
            <Zap size={16} className="mr-1.5 inline" /> Play Selected Card
          </button>
        </Wrapper>
      );

    default:
      return (
        <Wrapper>
          <button className={`w-full h-12 ${PK}`} onClick={() => handleAction("PLAY_CARD", { cardIndex: 0 })}>Execute Action</button>
        </Wrapper>
      );
  }
}