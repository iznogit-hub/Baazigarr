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
}

export default function ActionConsole({ gameType, gameState, onAction, disabled }: ActionConsoleProps) {
  const { play } = useSfx();
  const [selectedCardIndices, setSelectedCardIndices] = useState<number[]>([]);
  const [bidInput, setBidInput] = useState<number>(3);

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
      "w-full bg-[#030306]/95 border-t-2 border-cyan-500/40 p-2 sm:p-3 flex flex-wrap gap-2 items-center justify-center backdrop-blur-xl shadow-[0_-10px_30px_rgba(0,0,0,0.8)] [clip-path:polygon(0_12px,12px_0,calc(100%-12px)_0,100%_12px,100%_100%,0_100%)]",
      disabled && "opacity-40 pointer-events-none transition-opacity"
    )}>
      {children}
    </div>
  );

  switch (gameType) {
    case "TEEN_PATTI":
      return (
        <Wrapper>
          <Button variant="destructive" className="flex-1 h-12 text-xs font-black uppercase tracking-wider rounded-none" onClick={() => handleAction("PACK")}>
            <Hand size={16} className="mr-1.5" /> Fold
          </Button>
          {gameState.playerState?.isBlind && (
            <Button variant="outline" className="flex-1 h-12 border-cyan-500/50 text-cyan-400 font-mono text-xs uppercase tracking-wider rounded-none" onClick={() => handleAction("SEE_CARDS")}>
              <Eye size={16} className="mr-1.5" /> See Cards
            </Button>
          )}
          <Button variant="default" className="flex-[2] h-12 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-wider rounded-none shadow-[0_0_15px_rgba(6,182,212,0.4)]" onClick={() => handleAction("PLAY")}>
            <Zap size={16} className="mr-1.5" /> {gameState.playerState?.isBlind ? "Blind Bet" : "Chaal"}
          </Button>
          <Button variant="syndicate" className="w-full h-11 text-xs font-black uppercase tracking-widest rounded-none mt-1" onClick={() => handleAction("SHOW")}>
            <Trophy size={16} className="mr-1.5" /> Force Showdown
          </Button>
        </Wrapper>
      );

    case "POKER":
      return (
        <Wrapper>
          <Button variant="destructive" className="flex-1 h-12 text-xs font-black uppercase tracking-wider rounded-none" onClick={() => handleAction("FOLD")}>Fold</Button>
          <Button variant="outline" className="flex-1 h-12 border-white/20 text-neutral-300 font-mono text-xs uppercase tracking-wider rounded-none" onClick={() => handleAction("CHECK")}>Check</Button>
          <Button variant="default" className="flex-[2] h-12 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-wider rounded-none" onClick={() => handleAction("CALL")}>Call / Raise</Button>
        </Wrapper>
      );

    case "BLACKJACK":
      return (
        <Wrapper>
          <Button variant="destructive" className="flex-1 h-12 text-xs font-black uppercase tracking-wider rounded-none" onClick={() => handleAction("STAND")}><Hand size={16} className="mr-1.5"/> Stand</Button>
          <Button variant="outline" className="flex-1 h-12 border-purple-500/40 text-purple-300 font-mono text-xs uppercase tracking-wider rounded-none" onClick={() => handleAction("DOUBLE_DOWN")}><SplitSquareHorizontal size={16} className="mr-1.5"/> Double</Button>
          <Button variant="default" className="flex-[2] h-12 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-wider rounded-none" onClick={() => handleAction("HIT")}><Zap size={16} className="mr-1.5"/> Hit</Button>
        </Wrapper>
      );

    case "HI_LO":
      return (
        <Wrapper>
          <Button variant="default" className="flex-1 h-12 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider rounded-none" onClick={() => handleAction("GUESS_HIGHER")}><ArrowUp size={16} className="mr-1.5"/> Higher</Button>
          <Button variant="destructive" className="flex-1 h-12 text-xs font-black uppercase tracking-wider rounded-none" onClick={() => handleAction("GUESS_LOWER")}><ArrowDown size={16} className="mr-1.5"/> Lower</Button>
          <Button variant="syndicate" className="w-full h-11 text-xs font-black uppercase tracking-widest rounded-none mt-1" onClick={() => handleAction("CASHOUT")}><Coins size={16} className="mr-1.5"/> Cashout Winnings</Button>
        </Wrapper>
      );

    case "ANDAR_BAHAR":
      return (
        <Wrapper>
          <Button variant="default" className="flex-1 h-12 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-wider rounded-none" onClick={() => handleAction("BET_ANDAR")}>Bet Andar</Button>
          <Button variant="destructive" className="flex-1 h-12 text-xs font-black uppercase tracking-wider rounded-none" onClick={() => handleAction("BET_BAHAR")}>Bet Bahar</Button>
        </Wrapper>
      );

    case "WAR":
      return (
        <Wrapper>
          {gameState.isInWar ? (
            <Button variant="destructive" className="w-full h-12 font-black uppercase tracking-widest animate-pulse rounded-none" onClick={() => handleAction("GO_TO_WAR")}><Shield size={16} className="mr-1.5"/> INITIATE WAR</Button>
          ) : (
            <>
              <Button variant="outline" className="flex-1 h-12 border-white/20 text-neutral-300 font-mono text-xs uppercase tracking-wider rounded-none" onClick={() => handleAction("SURRENDER")}>Surrender</Button>
              <Button variant="default" className="flex-[2] h-12 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-wider rounded-none" onClick={() => handleAction("PLAY_CARD")}><Zap size={16} className="mr-1.5"/> Draw Card</Button>
            </>
          )}
        </Wrapper>
      );

    case "BACCARAT":
      return (
        <Wrapper>
          <Button variant="default" className="flex-1 h-12 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-wider rounded-none" onClick={() => handleAction("BET_PLAYER")}>Player</Button>
          <Button variant="outline" className="flex-1 h-12 border-white/20 text-neutral-300 font-mono text-xs uppercase tracking-wider rounded-none" onClick={() => handleAction("BET_TIE")}>Tie</Button>
          <Button variant="destructive" className="flex-1 h-12 text-xs font-black uppercase tracking-wider rounded-none" onClick={() => handleAction("BET_BANKER")}>Banker</Button>
        </Wrapper>
      );

    case "RUMMY":
      return (
        <Wrapper>
          {!gameState.playerState?.hasDrawnThisTurn ? (
            <>
              <Button variant="default" className="flex-1 h-12 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-wider rounded-none" onClick={() => handleAction("DRAW_DECK")}><Layers size={16} className="mr-1.5"/> Draw Deck</Button>
              <Button variant="outline" className="flex-1 h-12 border-purple-500/40 text-purple-300 font-mono text-xs uppercase tracking-wider rounded-none" onClick={() => handleAction("DRAW_DISCARD")}><RefreshCw size={16} className="mr-1.5"/> Draw Discard</Button>
            </>
          ) : (
            <>
              <Button variant="destructive" className="flex-1 h-12 text-xs font-black uppercase tracking-wider rounded-none" onClick={() => handleAction("DISCARD", 0)}>Discard Selected</Button>
              <Button variant="syndicate" className="flex-1 h-12 text-xs font-black uppercase tracking-widest rounded-none" onClick={() => handleAction("DECLARE")}>Declare Win</Button>
            </>
          )}
        </Wrapper>
      );

    default:
      return (
        <Wrapper>
          <Button variant="default" className="w-full h-12 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-wider rounded-none" onClick={() => handleAction("PLAY_CARD", { cardIndex: 0 })}>Execute Action</Button>
        </Wrapper>
      );
  }
}