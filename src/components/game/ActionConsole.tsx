"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button"; 
import { 
  ArrowDown, 
  ArrowUp, 
  Coins, 
  Eye, 
  Play, 
  Hand, 
  Shield, 
  Zap, 
  SplitSquareHorizontal, 
  RefreshCw, 
  Layers, 
  EyeOff, 
  Shuffle, 
  ListOrdered, 
  Grid, 
  Users 
} from "lucide-react";

interface ActionConsoleProps {
  gameType: string;
  gameState: any; 
  onAction: (action: string, payload?: any) => void;
  disabled?: boolean;
}

export default function ActionConsole({ gameType, gameState, onAction, disabled }: ActionConsoleProps) {
  const [selectedCardIndices, setSelectedCardIndices] = useState<number[]>([]);
  const [bidInput, setBidInput] = useState<number>(3);

  // Helper for multi-card selection toggling (e.g. Bluff)
  const toggleCardSelection = (index: number) => {
    setSelectedCardIndices(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };
  
  // ==========================================
  // 1. TEEN PATTI
  // ==========================================
  if (gameType === "TEEN_PATTI") {
    const { playerState } = gameState;
    const isBlind = playerState?.isBlind ?? true;
    const baseCost = 100;
    const currentCost = isBlind ? baseCost : baseCost * 2;
    
    return (
      <div className={cn("w-full px-2 flex justify-center gap-2", disabled && "opacity-50 pointer-events-none")}>
        <Button onClick={() => onAction("PACK")} className="flex-[1] max-w-[100px] bg-red-950/50 text-red-400 hover:bg-red-900 border border-red-500/30 h-14 font-black uppercase tracking-widest text-[10px]">
          Pack
        </Button>
        {isBlind && (
          <Button onClick={() => onAction("SEE_CARDS")} className="flex-[1] max-w-[100px] h-14 bg-blue-950/40 text-blue-400 hover:bg-blue-900/60 border border-blue-900/50 font-black uppercase tracking-widest text-[10px]">
            <Eye size={16} className="mr-1" /> See
          </Button>
        )}
        <Button onClick={() => onAction(isBlind ? "BLIND" : "CHAAL")} className={cn("flex-[2] h-14 font-black uppercase tracking-widest text-[11px] flex items-center justify-center gap-2", isBlind ? "bg-cyan-600 hover:bg-cyan-500 text-white" : "bg-purple-600 hover:bg-purple-500 text-white")}>
          <Play size={16} /> {isBlind ? "Blind" : "Chaal"} <span className="opacity-70 font-mono">({currentCost})</span>
        </Button>
        {!isBlind && (
          <Button onClick={() => onAction("SHOW")} className="flex-[1.5] max-w-[120px] h-14 bg-yellow-950/40 text-yellow-400 border border-yellow-900/50 font-black uppercase tracking-widest text-[10px]">
            <Hand size={16} className="mr-1" /> Show
          </Button>
        )}
      </div>
    );
  }

  // ==========================================
  // 2. HI-LO ARCADE
  // ==========================================
  if (gameType === "HI_LO") {
    const cashoutValue = Math.floor((gameState.potTotal || 0) * (gameState.multiplier || 1));
    return (
      <div className={cn("w-full px-4 flex flex-col gap-3", disabled && "opacity-50 pointer-events-none")}>
         <div className="flex gap-3">
            <Button onClick={() => onAction("GUESS_LOWER")} className="flex-1 h-14 text-sm bg-pink-600 hover:bg-pink-500 text-white font-black">
              <ArrowDown className="mr-2" /> LOWER 
            </Button>
            <Button onClick={() => onAction("GUESS_HIGHER")} className="flex-1 h-14 text-sm bg-cyan-600 hover:bg-cyan-500 text-white font-black">
              <ArrowUp className="mr-2" /> HIGHER
            </Button>
         </div>
         {gameState.streak > 0 && (
           <Button onClick={() => onAction("CASHOUT")} className="w-full h-12 bg-yellow-500/20 text-yellow-400 border border-yellow-500/50 font-black uppercase tracking-widest text-xs">
             <Coins className="mr-2 h-4 w-4" /> Cashout {cashoutValue} PopCoins
           </Button>
         )}
      </div>
    );
  }

  // ==========================================
  // 3. BLACKJACK
  // ==========================================
  if (gameType === "BLACKJACK") {
    return (
      <div className={cn("w-full px-4 flex gap-3", disabled && "opacity-50 pointer-events-none")}>
        <Button onClick={() => onAction("HIT")} className="flex-1 h-14 bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-widest text-xs">Hit</Button>
        <Button onClick={() => onAction("STAND")} className="flex-1 h-14 bg-emerald-600 hover:bg-emerald-500 text-white font-black uppercase tracking-widest text-xs">Stand</Button>
        <Button onClick={() => onAction("DOUBLE_DOWN")} className="flex-1 h-14 bg-purple-600 hover:bg-purple-500 text-white font-black uppercase tracking-widest text-xs">Double</Button>
      </div>
    );
  }

  // ==========================================
  // 4. ANDAR BAHAR
  // ==========================================
  if (gameType === "ANDAR_BAHAR") {
    return (
      <div className={cn("w-full px-4 flex gap-3", disabled && "opacity-50 pointer-events-none")}>
        <Button onClick={() => onAction("BET_ANDAR")} className="flex-1 h-14 bg-cyan-600 hover:bg-cyan-500 text-white font-black uppercase tracking-widest text-xs">Bet Andar</Button>
        <Button onClick={() => onAction("BET_BAHAR")} className="flex-1 h-14 bg-pink-600 hover:bg-pink-500 text-white font-black uppercase tracking-widest text-xs">Bet Bahar</Button>
      </div>
    );
  }

  // ==========================================
  // 5. POKER
  // ==========================================
  if (gameType === "POKER") {
    return (
      <div className={cn("w-full px-4 flex gap-2", disabled && "opacity-50 pointer-events-none")}>
        <Button onClick={() => onAction("FOLD")} className="flex-1 h-14 bg-red-950 text-red-400 border border-red-500/30 font-black uppercase tracking-widest text-xs">Fold</Button>
        <Button onClick={() => onAction("CHECK")} className="flex-1 h-14 bg-neutral-800 text-white font-black uppercase tracking-widest text-xs">Check</Button>
        <Button onClick={() => onAction("CALL")} className="flex-1 h-14 bg-cyan-600 text-white font-black uppercase tracking-widest text-xs">Call</Button>
        <Button onClick={() => onAction("RAISE")} className="flex-1 h-14 bg-purple-600 text-white font-black uppercase tracking-widest text-xs">Raise</Button>
      </div>
    );
  }

  // ==========================================
  // 6. BACCARAT
  // ==========================================
  if (gameType === "BACCARAT") {
    return (
      <div className={cn("w-full px-4 flex gap-3", disabled && "opacity-50 pointer-events-none")}>
        <Button onClick={() => onAction("BET_PLAYER")} className="flex-1 h-14 bg-blue-600 text-white font-black uppercase tracking-widest text-xs">Player</Button>
        <Button onClick={() => onAction("BET_TIE")} className="flex-1 h-14 bg-yellow-600 text-white font-black uppercase tracking-widest text-xs">Tie (8x)</Button>
        <Button onClick={() => onAction("BET_BANKER")} className="flex-1 h-14 bg-red-600 text-white font-black uppercase tracking-widest text-xs">Banker</Button>
      </div>
    );
  }

  // ==========================================
  // 7. WAR
  // ==========================================
  if (gameType === "WAR") {
    return (
      <div className={cn("w-full px-4 flex gap-3", disabled && "opacity-50 pointer-events-none")}>
        <Button onClick={() => onAction("PLAY_CARD")} className="flex-[2] h-14 bg-cyan-600 hover:bg-cyan-500 text-white font-black uppercase tracking-widest text-xs">Draw Card / Fight</Button>
        {gameState.isInWar && (
          <>
            <Button onClick={() => onAction("GO_TO_WAR")} className="flex-1 h-14 bg-purple-600 text-white font-black uppercase tracking-widest text-[10px]">Go To War</Button>
            <Button onClick={() => onAction("SURRENDER")} className="flex-1 h-14 bg-red-950 text-red-400 font-black uppercase tracking-widest text-[10px]">Surrender</Button>
          </>
        )}
      </div>
    );
  }

  // ==========================================
  // 8. RUMMY
  // ==========================================
  if (gameType === "RUMMY") {
    return (
      <div className={cn("w-full px-4 flex flex-col gap-2", disabled && "opacity-50 pointer-events-none")}>
        <div className="flex gap-2">
          <Button onClick={() => onAction("DRAW_DECK")} className="flex-1 h-12 bg-cyan-600 text-white font-black uppercase tracking-widest text-[11px]">Draw Deck</Button>
          <Button onClick={() => onAction("DRAW_DISCARD")} className="flex-1 h-12 bg-purple-600 text-white font-black uppercase tracking-widest text-[11px]">Draw Discard</Button>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => onAction("DISCARD", 0)} className="flex-1 h-12 bg-neutral-800 text-white font-black uppercase tracking-widest text-[11px]">Discard Selected</Button>
          <Button onClick={() => onAction("DECLARE")} className="flex-1 h-12 bg-emerald-600 text-white font-black uppercase tracking-widest text-[11px]">Declare Win</Button>
        </div>
      </div>
    );
  }

  // ==========================================
  // 9. BLUFF
  // ==========================================
  if (gameType === "BLUFF") {
    return (
      <div className={cn("w-full px-4 flex gap-3", disabled && "opacity-50 pointer-events-none")}>
        <Button onClick={() => onAction("PLAY_CARDS", { cardsIndex: [0], claim: "A" })} className="flex-1 h-14 bg-orange-600 hover:bg-orange-500 text-white font-black uppercase tracking-widest text-xs">
          Play Claim (A)
        </Button>
        <Button onClick={() => onAction("CALL_BLUFF")} className="flex-1 h-14 bg-red-950 border border-red-500 text-red-400 font-black uppercase tracking-widest text-xs">
          Call Bluff!
        </Button>
      </div>
    );
  }

  // ==========================================
  // 10. CALL BREAK & 11. BRIDGE
  // ==========================================
  if (gameType === "CALL_BREAK" || gameType === "BRIDGE") {
    if (gameState.phase === "BIDDING") {
      return (
        <div className={cn("w-full px-4 flex items-center gap-3", disabled && "opacity-50 pointer-events-none")}>
          <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-4 py-2 rounded-xl">
            <span className="text-xs font-mono text-neutral-400 uppercase">Bid:</span>
            <input type="number" min="1" max="13" value={bidInput} onChange={(e) => setBidInput(Number(e.target.value))} className="w-12 bg-black text-cyan-400 font-black text-center rounded border border-neutral-700" />
          </div>
          <Button onClick={() => onAction("PLACE_BID", bidInput)} className="flex-1 h-14 bg-cyan-600 text-white font-black uppercase tracking-widest text-xs">
            Confirm Bid
          </Button>
        </div>
      );
    }
    return (
      <div className={cn("w-full px-4 flex gap-3", disabled && "opacity-50 pointer-events-none")}>
        <Button onClick={() => onAction("PLAY_CARD", 0)} className="w-full h-14 bg-cyan-600 hover:bg-cyan-500 text-white font-black uppercase tracking-widest text-xs">
          Play Card from Hand
        </Button>
      </div>
    );
  }

  // ==========================================
  // 12. TEEN DO PAANCH
  // ==========================================
  if (gameType === "TEEN_DO_PAANCH") {
    if (!gameState.trumpSuit) {
      return (
        <div className={cn("w-full px-4 flex justify-center gap-2", disabled && "opacity-50 pointer-events-none")}>
          {["spades", "hearts", "diamonds", "clubs"].map((suit) => (
            <Button key={suit} onClick={() => onAction("SET_TRUMP", { suit })} className="flex-1 h-12 bg-purple-600 hover:bg-purple-500 text-white font-black uppercase tracking-widest text-[10px]">
              {suit}
            </Button>
          ))}
        </div>
      );
    }
    return (
      <div className={cn("w-full px-4 flex gap-3", disabled && "opacity-50 pointer-events-none")}>
        <Button onClick={() => onAction("PLAY_CARD", { cardIndex: 0 })} className="w-full h-14 bg-cyan-600 text-white font-black uppercase tracking-widest text-xs">
          Play Card
        </Button>
      </div>
    );
  }

  // ==========================================
  // 13. SATTE PE SATTA
  // ==========================================
  if (gameType === "SATTE_PE_SATTA") {
    return (
      <div className={cn("w-full px-4 flex gap-3", disabled && "opacity-50 pointer-events-none")}>
        <Button onClick={() => onAction("PLAY_CARD", 0)} className="flex-1 h-14 bg-cyan-600 text-white font-black uppercase tracking-widest text-xs">Play Card</Button>
        <Button onClick={() => onAction("PASS")} className="flex-1 h-14 bg-neutral-800 text-neutral-400 font-black uppercase tracking-widest text-xs">Pass Turn</Button>
      </div>
    );
  }

  // Default Fallback
  return (
    <div className="w-full px-4 text-center pb-4 text-neutral-500 font-mono text-xs uppercase tracking-widest">
      Awaiting Engine Hook...
    </div>
  );
}