"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { useGameStore } from "@/store/gameStore";
import { cn } from "@/lib/utils";
import { IGRouter } from "@/lib/ig-router";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { toast } from "sonner";
import {
  Share,
  LogIn,
  Swords,
  Skull,
  RotateCcw,
  ArrowUpRight,
  Spade,
  SplitSquareHorizontal,
  Crown,
  Layers,
  Coins,
  ShieldAlert,
  Shuffle,
  EyeOff,
  ListOrdered,
  Grid,
  Flame
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";

interface PostMatchProps {
  status: "WIN" | "LOSS" | "DRAW";
  opponentHandle: string;
  tokensExchanged: number;
  onRematch: () => void;
  onExit: () => void;
}

const ALL_PROTOCOLS = [
  { id: "TEEN_PATTI", name: "Teen Patti", icon: Swords, color: "text-[#ffb185]" },
  { id: "POKER", name: "Texas Hold'em", icon: Spade, color: "text-yellow-400" },
  { id: "BLACKJACK", name: "Blackjack", icon: Crown, color: "text-indigo-400" },
  { id: "HI_LO", name: "Hi-Lo Arcade", icon: ArrowUpRight, color: "text-pink-400" },
  { id: "ANDAR_BAHAR", name: "Andar Bahar", icon: SplitSquareHorizontal, color: "text-emerald-400" },
  { id: "RUMMY", name: "Rummy", icon: Layers, color: "text-purple-400" },
  { id: "BACCARAT", name: "Baccarat", icon: Coins, color: "text-amber-400" },
  { id: "WAR", name: "Casino War", icon: ShieldAlert, color: "text-red-400" },
  { id: "CALL_BREAK", name: "Call Break", icon: Shuffle, color: "text-blue-400" },
  { id: "BLUFF", name: "Bluff", icon: EyeOff, color: "text-orange-400" },
  { id: "SATTE_PE_SATTA", name: "Satte Pe Satta", icon: ListOrdered, color: "text-teal-400" },
  { id: "TEEN_DO_PAANCH", name: "Teen Do Paanch", icon: Grid, color: "text-violet-400" },
  { id: "BRIDGE", name: "Duplicate Bridge", icon: Crown, color: "text-sky-400" },
];

export default function PostMatchReport({
  status,
  opponentHandle,
  tokensExchanged,
  onRematch,
  onExit,
}: PostMatchProps) {
  const router = useRouter();
  const { isGuest, userData } = useAuth() as any;
  const startBotMatch = useGameStore((state) => state.startBotMatch);
  const setViewState = useGameStore((state) => state.setViewState);

  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [showGameSelector, setShowGameSelector] = useState(false);

  const isWin = status === "WIN";

  const { play } = useSfx();

  // Display-only count-up so the token number lands with a bit of weight
  const [displayTokens, setDisplayTokens] = useState(0);
  useEffect(() => {
    if (isWin) {
      play("win");
      triggerHaptic("win");
    } else {
      play("loss");
      triggerHaptic("heavy");
    }

    let raf: number;
    const duration = 700;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayTokens(Math.round(eased * tokensExchanged));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [tokensExchanged, isWin, play]);

  const shareToInstagram = async () => {
    const message = isWin
      ? `🔥 Just bankrupted @${opponentHandle} for ${tokensExchanged.toLocaleString()} PopCoins on Famous Society Syndicate! Who wants to challenge me next?`
      : `⚔️ Had a brutal high-stakes showdown against @${opponentHandle} in the Syndicate. Preparing my revenge!`;

    const result = await IGRouter.triggerFlexShare("Famous Society Flex", message, window.location.href);
    if (result === "copied") {
      toast.success("FLEX COPIED TO CLIPBOARD", {
        description: "Open Instagram and paste into Story or Direct Message!",
      });
    } else {
      toast.success("FLEX SHARED", {
        description: "Post shared to your Instagram network.",
      });
    }
  };

  const handleGoogleLogin = async () => {
    setIsAuthenticating(true);
    toast.loading("Establishing secure connection...", { id: "google-auth" });

    try {
      await signInWithPopup(auth, googleProvider);
      toast.success("Access Granted!", {
        id: "google-auth",
        description: "Routing to the Syndicate Dashboard.",
      });
      setViewState("LOBBY");
      router.replace("/dashboard");
    } catch (error: any) {
      console.error("GOOGLE_AUTH_ERROR:", error.code, error.message);
      toast.error("Access Denied", {
        id: "google-auth",
        description: "Authentication failed. Please try again.",
      });
      setIsAuthenticating(false);
    }
  };

  const handleNextLevel = () => {
    const currentMatch = useGameStore.getState().currentMatch;
    const currentAgentId = currentMatch?.agentId || 1;
    const protocolId = currentMatch?.gameState?.gameType || "TEEN_PATTI";
    startBotMatch(Math.min(50, currentAgentId + 1), protocolId);
  };

  const handleProtocolRematch = (protocolId: string) => {
    const currentMatch = useGameStore.getState().currentMatch;
    const agentId = currentMatch?.agentId || 1;
    startBotMatch(agentId, protocolId);
  };

  return (
    <div className="fixed inset-0 z-[150] bg-[#02010a]/96 backdrop-blur-2xl flex flex-col items-center justify-center p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] select-none overflow-y-auto">
      {/* Carnival ambient glow */}
      <div className={cn(
        "absolute inset-0 opacity-30 blur-[120px] pointer-events-none transition-colors duration-1000",
        isWin ? "bg-purple-600" : "bg-red-700"
      )} />
      <div className={cn(
        "absolute inset-0 opacity-20 blur-[200px] pointer-events-none",
        isWin ? "bg-cyan-500" : "bg-orange-700"
      )} />
      {/* Top spotlight */}
      <div className={cn(
        "pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[80%] h-[40%] z-0",
        isWin
          ? "bg-[radial-gradient(ellipse_at_top,rgba(168,85,247,0.18)_0%,transparent_70%)]"
          : "bg-[radial-gradient(ellipse_at_top,rgba(239,68,68,0.15)_0%,transparent_70%)]"
      )} />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 22, stiffness: 280 }}
        className={cn(
          "relative w-full max-w-sm p-7 flex flex-col items-center text-center shadow-2xl border-2 z-10 [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,20px_100%,0_calc(100%-20px))]",
          isWin
            ? "bg-[#0d0a1a]/95 border-purple-500/60 shadow-[0_0_80px_rgba(168,85,247,0.25)]"
            : "bg-[#02010a]/97 border-red-500/60 shadow-[0_0_80px_rgba(239,68,68,0.25)]"
        )}
      >
        {/* Rail trim */}
        <div
          className={cn(
            "absolute -top-px left-10 right-10 h-px bg-gradient-to-r from-transparent to-transparent",
            isWin ? "via-[#ffb185]/60" : "via-red-500/50"
          )}
        />

        {/* Status icon */}
        <motion.div
          initial={{ scale: 0.3, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", damping: 12, stiffness: 240, delay: 0.1 }}
          className={cn(
            "w-20 h-20 mb-5 flex items-center justify-center border-2 [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]",
            isWin
              ? "bg-purple-900/40 border-purple-400 text-purple-300 shadow-[0_0_40px_rgba(168,85,247,0.6)]"
              : "bg-red-950 border-red-500 text-red-400 shadow-[0_0_30px_rgba(239,68,68,0.5)] animate-pulse"
          )}
        >
          {isWin ? <Crown size={34} className="text-yellow-300 drop-shadow-[0_0_12px_rgba(253,224,71,0.8)]" /> : <Skull size={34} />}
        </motion.div>

        <div className={cn(
          "text-[9px] font-black tracking-[0.35em] uppercase mb-1.5 font-mono",
          isWin ? "text-purple-400" : "text-red-400"
        )}>
          {isWin ? "✦ SYNDICATE VICTORY ✦" : "✦ MISSION FAILED ✦"}
        </div>

        <h2 className={cn(
          "text-4xl font-black uppercase tracking-tighter mb-1 leading-none font-orbitron",
          isWin ? "text-gradient-carnival" : "text-red-400"
        )}>
          {isWin ? "VICTORY" : "DEFEAT"}
        </h2>

        <p className="text-neutral-500 text-[10px] font-mono mb-5 tracking-wider">
          {isWin ? `${opponentHandle} has been eliminated from the board.` : `${opponentHandle} outplayed you this round.`}
        </p>

        {/* Token shift */}
        <div className={cn(
          "relative p-5 w-full border mb-5 overflow-hidden [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]",
          isWin
            ? "bg-purple-950/40 border-purple-500/50 shadow-[0_0_30px_rgba(168,85,247,0.2)]"
            : "bg-red-950/30 border-red-500/40"
        )}>
          <div className={cn(
            "text-[9px] font-black tracking-[0.3em] uppercase mb-2 font-mono",
            isWin ? "text-purple-400" : "text-red-400"
          )}>
            PopCoin Shift
          </div>
          <div className={cn(
            "text-4xl font-mono font-black tracking-tighter tabular-nums",
            isWin ? "text-yellow-300 drop-shadow-[0_0_15px_rgba(253,224,71,0.6)]" : "text-red-400"
          )}>
            {isWin ? "+" : "-"}{displayTokens.toLocaleString()}
            <span className="text-xs ml-2 text-white/30 tracking-widest font-sans">POPS</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full flex flex-col gap-2.5">
          {isWin && (
            <Button
              variant="carnival"
              size="lg"
              className="w-full h-12 text-xs"
              onClick={handleNextLevel}
            >
              <ArrowUpRight className="mr-2" size={16} /> ADVANCE TO NEXT TARGET
            </Button>
          )}

          <Button
            variant="gold"
            size="lg"
            className="w-full h-12 text-xs"
            onClick={() => {
              const currentMatch = useGameStore.getState().currentMatch;
              const agentId = currentMatch?.agentId || 1;
              const protocolId = currentMatch?.gameState?.gameType || "TEEN_PATTI";
              const currentPot = currentMatch?.potTotal || 10000;
              startBotMatch(agentId, protocolId);
              useGameStore.setState((prev: any) => ({
                currentMatch: prev.currentMatch ? { ...prev.currentMatch, potTotal: currentPot * 2 } : prev.currentMatch
              }));
              toast.success("DOUBLE OR NOTHING!", { description: `Pot doubled to ${(currentPot * 2).toLocaleString()} PopCoins!` });
            }}
          >
            <Flame className="mr-2 animate-bounce" size={16} /> DOUBLE OR NOTHING (2× POT)
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="w-full h-12 text-xs"
            onClick={onRematch}
          >
            <RotateCcw className="mr-2" size={15} />
            {isWin ? "Play Rematch" : "Try Again"}
          </Button>

          {(!userData || isGuest) && (
            <Button
              variant="gold"
              size="lg"
              onClick={handleGoogleLogin}
              disabled={isAuthenticating}
              className="w-full h-12 text-xs"
            >
              <LogIn className="mr-2" size={16} />
              {isAuthenticating ? "SIGNING IN..." : "CLAIM 50,000 POPS — SIGN IN"}
            </Button>
          )}

          <div className="flex gap-2">
            <Button
              variant="outline-cyan"
              className="flex-1 h-10 text-[11px]"
              onClick={() => setShowGameSelector(!showGameSelector)}
            >
              Switch Game
            </Button>
            <Button
              variant="ghost"
              className="flex-1 h-10 text-[11px] text-neutral-400 hover:text-white"
              onClick={onExit}
            >
              Exit
            </Button>
          </div>

          {isWin && (
            <button
              onClick={shareToInstagram}
              className="w-full h-9 text-[10px] uppercase font-mono text-pink-400 hover:text-pink-300 flex items-center justify-center gap-1.5 transition-colors border border-pink-500/20 hover:border-pink-500/40"
            >
              <Share size={12} /> Flex on Instagram Story
            </button>
          )}
        </div>
      </motion.div>

      {/* Protocol selector drawer */}
      <AnimatePresence>
        {showGameSelector && (
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 28 }}
            className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-30 w-[92%] max-w-md bg-neutral-950 border border-[#ffb185]/35 rounded-2xl p-4 shadow-2xl backdrop-blur-xl"
          >
            <div className="text-[10px] font-black uppercase tracking-[0.25em] text-[#ffb185] mb-3 text-center">
              Select Protocol ({ALL_PROTOCOLS.length} Available)
            </div>
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1 mb-3 hide-scrollbar">
              {ALL_PROTOCOLS.map((p) => {
                const Icon = p.icon;
                return (
                  <button
                    key={p.id}
                    onClick={() => handleProtocolRematch(p.id)}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-black/55 border border-white/6 hover:border-[#ffb185]/40 text-left transition-all"
                  >
                    <Icon size={15} className={p.color} />
                    <span className="text-[11px] font-black uppercase tracking-wider text-white">
                      {p.name}
                    </span>
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setShowGameSelector(false)}
              className="w-full py-2 text-[10px] uppercase font-mono text-neutral-500 hover:text-white border-t border-white/6"
            >
              Cancel
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}