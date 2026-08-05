"use client";

import { useEffect, useState } from "react";
import { useGameStore } from "@/store/gameStore";
import { triggerHaptic } from "@/lib/haptics";
import { Swords, Skull } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HackerText } from "@/components/ui/hacker-text";

export default function GrudgeMatchPing() {
  const store = useGameStore((state: any) => state) as any;
  const { incomingWarrant, acceptWarrant, declineWarrant } = store;

  const [countdown, setCountdown] = useState(15);

  useEffect(() => {
    if (!incomingWarrant) return;
    triggerHaptic("heavy");
    setCountdown(15);

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          declineWarrant();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [incomingWarrant, declineWarrant]);

  if (!incomingWarrant) return null;

  const handleAccept = () => {
    triggerHaptic("win");
    acceptWarrant();
  };

  const handleDecline = () => {
    triggerHaptic("tap");
    declineWarrant();
  };

  return (
    <div className="fixed inset-0 z-[300] bg-[#030306]/96 flex flex-col items-center justify-center p-6 backdrop-blur-2xl animate-in fade-in pointer-events-auto select-none">
      <div className="relative max-w-sm w-full bg-[#030306] border-2 border-red-500/50 p-8 text-center shadow-[0_0_60px_rgba(239,68,68,0.3)] [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,20px_100%,0_calc(100%-20px))]">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2">
          <div className="w-12 h-12 bg-red-950 border border-red-500 flex items-center justify-center animate-pulse [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]">
            <Swords className="text-red-500" size={24} />
          </div>
        </div>

        <div className="text-red-500 text-[10px] font-black tracking-[0.4em] uppercase mb-1 mt-4">
          Grudge Warrant
        </div>
        <h3 className="text-white text-xl font-black uppercase tracking-wider mb-2">
          <HackerText text="DIRECT CHALLENGE" />
        </h3>

        <p className="text-neutral-400 text-xs font-mono mb-6 leading-relaxed">
          Operative{" "}
          <span className="text-white font-bold">
            @{incomingWarrant.issuerHandle}
          </span>{" "}
          has issued a warrant. Stake contains{" "}
          <span className="text-cyan-400 font-bold">
            {incomingWarrant.bounty.toLocaleString()} PopCoins
          </span>
          .
        </p>

        <div className="relative flex items-center justify-center mb-7">
          <div className="text-5xl font-mono font-black text-white tabular-nums tracking-tighter">
            {countdown}
            <span className="text-red-500 text-lg">s</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            onClick={handleDecline}
            className="h-12 border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300"
          >
            <Skull size={14} className="mr-2" /> Forfeit
          </Button>
          <Button
            onClick={handleAccept}
            className="h-12 bg-red-600 hover:bg-red-500 text-white font-black uppercase tracking-widest"
          >
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}