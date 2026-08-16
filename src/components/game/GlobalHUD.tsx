"use client";

import React from "react";
import { useGameStore } from "@/store/gameStore";
import { useAuth } from "@/lib/context/auth-context";
import { Wallet, Crown, Volume2, VolumeX, Sparkles } from "lucide-react";
import { useSfx } from "@/hooks/use-sfx";
import { triggerHaptic } from "@/lib/haptics";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { HackerText } from "@/components/ui/hacker-text";
import { Ping } from "@/components/ui/ping";

const PingComp: any = Ping;

export function GlobalHUD() {
  const store = useGameStore((state: any) => state) as any;
  const { setViewState } = store;

  const { userData, isVIP, isGuest, upgradeToSyndicate, addPoints } = useAuth() as any;
  const { toggleBGM, bgmActive, play } = useSfx();

  const tokens = userData?.wallet?.popCoins ?? userData?.wallet?.credits ?? 0;
  const handle = userData?.username || "GHOST_OPERATIVE";

  const handleClaimBailout = async (e: React.MouseEvent) => {
    e.stopPropagation();
    play("win");
    triggerHaptic("win");
    if (addPoints) {
      await addPoints(10000);
    }
    toast.success("🚨 SYNDICATE BAILOUT DISPATCHED!", {
      description: "+10,000 PopCoins credited to your wallet vault.",
    });
  };

  const handleTriggerStore = () => {
    if (isGuest) {
      upgradeToSyndicate();
    } else if (setViewState) {
      setViewState("STORE");
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[72px] px-5 flex items-center justify-between bg-[#080508]/95 backdrop-blur-2xl border-b border-[#FFB6CC]/08 select-none pointer-events-auto">
      {/* LEFT – Identity */}
      <div className="flex items-center gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-[#1a1214] border border-[#FFB6CC]/20 flex items-center justify-center overflow-hidden">
          {isVIP ? (
            <Crown size={18} className="text-[#FFB6CC]" />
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
            <PingComp color="pink" />
            <span className="text-[9px] font-mono text-[#8a7076] uppercase tracking-[0.2em]">
              {isVIP ? "Society_VIP" : "Operative"}
            </span>
          </div>
          <div className="text-white font-black uppercase tracking-widest leading-none mt-0.5 text-[13px]">
            <HackerText text={handle} />
          </div>
        </div>
      </div>

      {/* RIGHT – Audio & Ledger */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Audio Mute/Unmute BGM Button */}
        <button
          onClick={() => {
            play("click");
            toggleBGM();
          }}
          className={cn(
            "w-9 h-9 rounded-xl flex items-center justify-center border transition-all cursor-pointer",
            bgmActive
              ? "bg-[#FFB6CC]/15 border-[#FFB6CC]/45 text-[#FFB6CC] shadow-[0_0_15px_rgba(255,182,204,0.3)]"
              : "bg-[#1a1214] border-[#FFB6CC]/12 text-[#8a7076] hover:text-[#FFB6CC]"
          )}
          title={bgmActive ? "Mute Ambient BGM" : "Play Ambient BGM"}
        >
          {bgmActive ? <Volume2 size={16} className="animate-pulse" /> : <VolumeX size={16} />}
        </button>

        {/* Emergency Bailout Button when low on coins */}
        {tokens < 500 && (
          <button
            onClick={handleClaimBailout}
            className="flex items-center gap-1.5 bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-400/60 text-yellow-300 px-2.5 sm:px-3 py-1.5 rounded-xl font-mono text-[10px] font-black uppercase tracking-wider animate-pulse transition-all cursor-pointer shadow-[0_0_15px_rgba(234,179,8,0.4)]"
            title="Claim Emergency Syndicate Airdrop"
          >
            <Sparkles size={13} className="text-yellow-400 shrink-0" />
            <span className="hidden sm:inline">AIRDROP</span>
            <span>+10K</span>
          </button>
        )}

        {/* Ledger Wallet Pill */}
        <div
          onClick={handleTriggerStore}
          className="group flex items-center gap-3 bg-[#FFB6CC]/06 hover:bg-[#FFB6CC]/12 border border-[#FFB6CC]/20 hover:border-[#FFB6CC]/40 px-3.5 py-2 rounded-xl cursor-pointer transition-all active:scale-95"
        >
          <div className="flex flex-col items-end">
            <span className="text-[8px] font-bold text-[#FFB6CC]/70 uppercase tracking-[0.2em] mb-0.5 group-hover:text-[#FFB6CC] transition-colors">
              PopCoins
            </span>
            <span className="text-white font-black leading-none text-[15px]">
              {tokens.toLocaleString()}
            </span>
          </div>
          <div className="w-8 h-8 bg-[#FFB6CC]/08 rounded-lg flex items-center justify-center border border-[#FFB6CC]/18 group-hover:bg-[#FFB6CC]/18 transition-colors">
            <Wallet size={15} className="text-[#FFB6CC]" />
          </div>
        </div>
      </div>
    </header>
  );
}