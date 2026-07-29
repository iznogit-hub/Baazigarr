"use client";

import React, { useState } from "react";
import { useGameStore } from "@/store/gameStore";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HackerText } from "@/components/ui/hacker-text";
import { MagneticWrapper } from "@/components/ui/magnetic-wrapper";

export default function TournamentForge() {
  const store = useGameStore((state: any) => state) as any;
  const { createTournament, currentTier } = store;
  const [winCondition, setWinCondition] = useState<string>("LAST_MAN_STANDING");
  const [entryFee, setEntryFee] = useState<number>(5000);

  const ruleDescriptions: Record<string, string> = {
    LAST_MAN_STANDING:
      "Survival rules. Outlast the table until you consume the room's entire bankroll.",
    BLITZ_10K:
      "High-speed format. First hand to clear a combined total of 10,000 PopCoins triggers an execution win.",
    TIMED_HEIST:
      "Strict 15-minute operational ticking wall. Top stack when the timeline clears steals the reserve.",
  };

  const handleLaunch = () => {
    createTournament(currentTier, winCondition as any, entryFee);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#030306]/92 backdrop-blur-md pt-24 px-4 overflow-y-auto flex flex-col pb-8">
      <div className="max-w-md w-full mx-auto flex-1 flex flex-col">
        <div className="mb-8">
          <div className="text-cyan-500 text-[10px] font-black tracking-[0.4em] mb-1">
            THE FORGE
          </div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">
            <HackerText text="CUSTOM_PROTOCOL" />
          </h2>
        </div>

        <div className="space-y-8 flex-1">
          <div>
            <label className="text-neutral-400 text-xs font-black uppercase tracking-wider mb-3 block">
              Win Condition
            </label>
            <div className="grid grid-cols-1 gap-2">
              {Object.keys(ruleDescriptions).map((key) => (
                <button
                  key={key}
                  onClick={() => setWinCondition(key)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    winCondition === key
                      ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-400"
                      : "bg-neutral-950 border-neutral-800 text-neutral-500 hover:text-white hover:border-neutral-700"
                  }`}
                >
                  <div className="font-black uppercase tracking-widest text-sm mb-1">
                    {key.replace(/_/g, " ")}
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-3 text-xs font-mono text-neutral-500 bg-neutral-950/60 p-3 rounded-lg border border-neutral-900">
              {ruleDescriptions[winCondition]}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-neutral-400 text-xs font-black uppercase tracking-wider">
                Entry Fee Stake
              </label>
              <span className="text-cyan-400 font-black text-sm tabular-nums">
                {entryFee.toLocaleString()} PopCoins
              </span>
            </div>
            <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800">
              <input
                type="range"
                min="1000"
                max="50000"
                step="1000"
                value={entryFee}
                onChange={(e) => setEntryFee(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
              <div className="flex justify-between text-[10px] text-neutral-500 font-bold uppercase mt-2">
                <span>1K Min</span>
                <span>50K Max</span>
              </div>
            </div>
          </div>
        </div>

        <MagneticWrapper className="mt-auto">
          <Button
            size="lg"
            onClick={handleLaunch}
            className="w-full h-14 bg-cyan-600 hover:bg-cyan-500 text-white font-black uppercase tracking-widest rounded-xl"
          >
            <Zap size={18} className="mr-2" /> Initialize Match
          </Button>
        </MagneticWrapper>
      </div>
    </div>
  );
}