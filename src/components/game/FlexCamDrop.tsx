"use client";

import React from "react";
import { useGameStore } from "@/store/gameStore";
import { Instagram, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function FlexCamDrop() {
  const store = useGameStore((state: any) => state) as any;
  const { currentMatch, setViewState } = store;

  if (!currentMatch) return null;
  const isWin = currentMatch.gameState?.status?.includes("WIN");

  const shareToInstagram = () => {
    console.log("Sharing payload to IG Story");
  };

  return (
    <div className="fixed inset-0 z-[200] bg-[#030306]/96 backdrop-blur-2xl flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Shareable receipt card */}
      <div
        className={cn(
          "relative w-full max-w-sm rounded-[1.75rem] p-7 flex flex-col items-center justify-center text-center shadow-2xl border-2 transform transition-transform animate-in zoom-in-95",
          isWin
            ? "bg-[#FFB6CC]/08 border-[#FFB6CC]/35 text-white"
            : "bg-red-950/25 border-red-500/45 text-white"
        )}
      >
        {/* Watermark */}
        <div className="absolute top-3.5 left-4 text-[8px] font-mono text-neutral-500 tracking-[0.3em] uppercase">
          FAMOUS SOCIETY OS // {new Date().toLocaleDateString()}
        </div>

        <div
          className={cn(
            "text-[10px] font-black tracking-[0.3em] uppercase mb-5 px-3 py-1 rounded-full border",
            isWin
              ? "text-[#FFB6CC] border-[#FFB6CC]/30 bg-[#FFB6CC]/08"
              : "text-red-400 border-red-400/30 bg-red-400/10"
          )}
        >
          Wire Transfer Receipt
        </div>

        <div className="text-2xl font-black uppercase tracking-tighter mb-7 leading-tight">
          {isWin ? (
            <>
              Secured the bag against <br />
              <span className="text-[#FFB6CC]">
                @{currentMatch.opponentName || "Agent"}
              </span>
            </>
          ) : (
            <>
              Bankrupted by <br />
              <span className="text-red-500">
                @{currentMatch.opponentName || "Agent"}
              </span>
            </>
          )}
        </div>

        <div className="bg-black/65 backdrop-blur-sm p-5 rounded-2xl w-full border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,rgba(255,255,255,0.18)_2px,rgba(255,255,255,0.18)_4px)]" />

          <div className="text-[10px] font-bold tracking-widest uppercase mb-1 text-neutral-500">
            Net PopCoin Shift
          </div>
          <div
            className={cn(
              "text-5xl font-mono font-black tracking-tighter",
              isWin
                ? "text-[#FFB6CC] drop-shadow-[0_0_18px_rgba(255,182,204,0.45)]"
                : "text-red-500 drop-shadow-[0_0_18px_rgba(239,68,68,0.45)]"
            )}
          >
            {isWin ? "+" : "-"}
            {Math.floor(
              currentMatch.potTotal ? currentMatch.potTotal / 2 : 0
            ).toLocaleString()}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="w-full max-w-sm mt-7 space-y-3.5 relative z-10">
        <Button
          size="lg"
          onClick={shareToInstagram}
          className="w-full bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCAF45] text-white font-black uppercase tracking-widest rounded-xl h-14 shadow-[0_0_24px_rgba(253,29,29,0.3)] hover:scale-[1.02] transition-transform"
        >
          <Instagram className="mr-2 h-5 w-5" /> Drop Receipt on IG
        </Button>

        <Button
          variant="ghost"
          size="lg"
          onClick={() => {
            if (setViewState) setViewState("LOBBY");
          }}
          className="w-full text-neutral-400 hover:text-white uppercase tracking-widest text-xs font-bold"
        >
          Return to Lobby <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}