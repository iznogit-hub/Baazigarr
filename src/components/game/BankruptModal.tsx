"use client";

import React from "react";
import { useGameStore } from "@/store/gameStore";
import { useAuth } from "@/lib/context/auth-context";
import { Skull, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BankruptModal() {
  const store = useGameStore((state: any) => state) as any;
  const { setViewState } = store;
  const { userData, isGuest, loading } = useAuth() as any;

  if (loading || isGuest || !userData) return null;

  const currentBalance =
    userData?.wallet?.popCoins ?? userData?.wallet?.credits ?? 0;
  if (currentBalance > 0) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030306]/96 backdrop-blur-2xl animate-in fade-in duration-500">
      {/* Emergency red lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/25 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 w-full max-w-sm mx-4 flex flex-col items-center">
        <div className="w-16 h-16 bg-red-500/10 border border-red-500/35 rounded-2xl flex items-center justify-center mb-5 shadow-[0_0_35px_rgba(239,68,68,0.25)] animate-pulse">
          <Skull className="text-red-500" size={30} />
        </div>

        <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-1.5 text-center">
          Bankrupt
        </h2>
        <p className="text-neutral-400 text-sm text-center mb-7 max-w-[260px] leading-relaxed">
          Your PopCoin wallet is empty. You have been temporarily suspended from the active tables.
        </p>

        {/* VIP upsell */}
        <div className="w-full bg-gradient-to-b from-purple-900/40 to-neutral-950/90 border border-purple-500/30 backdrop-blur-md rounded-2xl p-6 mb-3.5 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent pointer-events-none" />

          <div className="relative z-10 text-center flex flex-col gap-3.5">
            <div className="text-white text-sm font-black uppercase tracking-widest flex items-center justify-center gap-2">
              <Crown className="text-yellow-400" size={15} /> Famous Society Pass
            </div>

            <div className="flex justify-center items-end gap-1">
              <span className="text-purple-400 text-2xl font-bold">₹</span>
              <span className="text-5xl text-white font-mono font-black tracking-tighter">
                49
              </span>
            </div>

            <p className="text-purple-300 text-[10px] font-black tracking-[0.1em] uppercase">
              + 15,000 PopCoins • 3D Neon Decks • Zero Ads
            </p>

            <Button
              className="w-full bg-purple-600 hover:bg-purple-500 text-white font-black tracking-widest uppercase h-12 shadow-[0_0_22px_rgba(168,85,247,0.4)] rounded-xl"
              onClick={() => {
                if (setViewState) setViewState("STORE");
              }}
            >
              Secure Access
            </Button>
          </div>
        </div>

        <Button
          variant="ghost"
          onClick={() => console.log("Init Ad Network")}
          className="w-full text-neutral-500 hover:text-white hover:bg-white/5 font-bold uppercase tracking-widest text-xs h-12 border border-transparent hover:border-white/10 rounded-xl"
        >
          Watch Ad for +50 PopCoins
        </Button>
      </div>
    </div>
  );
}