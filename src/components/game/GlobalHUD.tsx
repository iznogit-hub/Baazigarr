"use client";

import React from "react";
import { useGameStore } from "@/store/gameStore";
import { useAuth } from "@/lib/context/auth-context";
import { Wallet, Crown } from "lucide-react";
import { cn } from "@/lib/utils";
import { HackerText } from "@/components/ui/hacker-text";
import { Ping } from "@/components/ui/ping";

const PingComp: any = Ping;

export function GlobalHUD() {
  const store = useGameStore((state: any) => state) as any;
  const { setViewState } = store;

  const { userData, isVIP, isGuest, upgradeToSyndicate } = useAuth() as any;

  const tokens = userData?.wallet?.popCoins ?? userData?.wallet?.credits ?? 0;
  const handle = userData?.username || "GHOST_OPERATIVE";

  const handleTriggerStore = () => {
    if (isGuest) {
      upgradeToSyndicate();
    } else if (setViewState) {
      setViewState("STORE");
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[72px] px-5 flex items-center justify-between bg-[#030306]/90 backdrop-blur-2xl border-b border-white/6 select-none pointer-events-auto">
      {/* LEFT – Identity */}
      <div className="flex items-center gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden">
          {isVIP ? (
            <Crown size={18} className="text-purple-400" />
          ) : (
            <img
              src={userData?.avatar || "/avatars/1.jpg"}
              alt="Avatar"
              className="w-full h-full object-cover opacity-85"
            />
          )}
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <PingComp color={isVIP ? "cyan" : "yellow"} />
            <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-[0.2em]">
              {isVIP ? "Syndicate_VIP" : "Unregistered"}
            </span>
          </div>
          <div className="text-white font-black uppercase tracking-widest leading-none mt-0.5 text-[13px]">
            <HackerText text={handle} />
          </div>
        </div>
      </div>

      {/* RIGHT – Ledger */}
      <div
        onClick={handleTriggerStore}
        className="group flex items-center gap-3 bg-cyan-950/25 hover:bg-cyan-900/40 border border-cyan-900/45 hover:border-cyan-500/50 px-3.5 py-2 rounded-xl cursor-pointer transition-all active:scale-95"
      >
        <div className="flex flex-col items-end">
          <span className="text-[8px] font-bold text-cyan-500 uppercase tracking-[0.2em] mb-0.5 group-hover:text-cyan-400 transition-colors">
            PopCoins
          </span>
          <span className="text-white font-black leading-none text-[15px]">
            {tokens.toLocaleString()}
          </span>
        </div>
        <div className="w-8 h-8 bg-cyan-500/10 rounded-lg flex items-center justify-center border border-cyan-500/20 group-hover:bg-cyan-500/20 transition-colors">
          <Wallet size={15} className="text-cyan-400" />
        </div>
      </div>
    </header>
  );
}