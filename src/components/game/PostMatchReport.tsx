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
  Share, LogIn, Swords, Skull, RotateCcw, ArrowUpRight, 
  Spade, SplitSquareHorizontal, Crown, Layers, Coins, 
  ShieldAlert, Shuffle, EyeOff, ListOrdered, Grid, Flame, Trophy, Award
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
  { id: "TEEN_PATTI",     name: "Teen Patti",       icon: Swords },
  { id: "POKER",          name: "Texas Hold'em",    icon: Spade },
  { id: "BLACKJACK",      name: "Blackjack",        icon: Crown },
  { id: "HI_LO",         name: "Hi-Lo Arcade",     icon: ArrowUpRight },
  { id: "ANDAR_BAHAR",    name: "Andar Bahar",      icon: SplitSquareHorizontal },
  { id: "RUMMY",          name: "Rummy",            icon: Layers },
  { id: "BACCARAT",       name: "Baccarat",         icon: Coins },
  { id: "WAR",            name: "Casino War",       icon: ShieldAlert },
  { id: "CALL_BREAK",     name: "Call Break",       icon: Shuffle },
  { id: "BLUFF",          name: "Bluff",            icon: EyeOff },
  { id: "SATTE_PE_SATTA", name: "Satte Pe Satta",   icon: ListOrdered },
  { id: "TEEN_DO_PAANCH", name: "Teen Do Paanch",   icon: Grid },
  { id: "BRIDGE",         name: "Duplicate Bridge", icon: Crown }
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
      ? `🔥 Direct Jeet! @${opponentHandle} ko ${tokensExchanged.toLocaleString()} PopCoins se haraya on Famous Society! Kaun aayega next match me?`
      : `⚔️ @${opponentHandle} ke saath intense match hua Famous Society me. Revenge match jaldi hoga!`;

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
    toast.loading("Authenticating...", { id: "google-auth" });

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
    <div className="fixed inset-0 z-[150] bg-[#080508]/97 backdrop-blur-2xl flex flex-col items-center justify-center p-4 sm:p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] select-none overflow-y-auto text-white">
      {/* Mono pink ambient glow */}
      <div className={cn(
        "absolute inset-0 opacity-25 blur-[140px] pointer-events-none transition-colors duration-1000",
        isWin ? "bg-[#FFB6CC]" : "bg-red-800"
      )} />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 22, stiffness: 280 }}
        className={cn(
          "relative w-full max-w-sm sm:max-w-md p-6 sm:p-8 flex flex-col items-center text-center shadow-2xl border-2 z-10 [clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,24px_100%,0_calc(100%-24px))]",
          isWin
            ? "bg-[#0d0b0e]/95 border-[#FFB6CC]/45 shadow-[0_0_80px_rgba(255,182,204,0.18)]"
            : "bg-[#0d0b0e]/97 border-red-500/50 shadow-[0_0_80px_rgba(239,68,68,0.25)]"
        )}
      >
        {/* DRAMATIC VICTORY / DEFEAT ARTWORK FRAME */}
        <div className="relative w-full h-40 sm:h-48 mb-4 overflow-hidden border border-[#FFB6CC]/30 rounded-none [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)] group">
          <img
            src={isWin ? "/images/sectors/thumb (1).jpg" : "/images/sectors/thumb (7).jpg"}
            alt={isWin ? "Victory Artwork" : "Defeat Artwork"}
            className="w-full h-full object-cover grayscale contrast-125 brightness-90 group-hover:scale-105 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b0e] via-[#0d0b0e]/40 to-transparent" />

          {/* OVERLAY BADGE ICON */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center z-10">
            <motion.div
              initial={{ scale: 0.3, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", damping: 12, stiffness: 240, delay: 0.1 }}
              className={cn(
                "w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center border-2 [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)] shadow-2xl backdrop-blur-md",
                isWin
                  ? "bg-[#1a1214]/90 border-[#FFB6CC] text-[#FFB6CC] shadow-[0_0_30px_rgba(255,182,204,0.5)]"
                  : "bg-red-950/80 border-red-500 text-red-400 shadow-[0_0_30px_rgba(239,68,68,0.5)] animate-pulse"
              )}
            >
              {isWin ? <Crown size={36} className="text-[#FFB6CC]" /> : <Skull size={36} />}
            </motion.div>
          </div>
        </div>

        {/* HINGLISH VICTORY / DEFEAT HEADERS */}
        <div className={cn(
          "text-[10px] font-black tracking-[0.35em] uppercase mb-1 font-mono",
          isWin ? "text-[#FFB6CC]" : "text-red-400"
        )}>
          {isWin ? "✦ JEET MUBARAK HO! ✦" : "✦ HAR GAYE BOSS! ✦"}
        </div>

        <h2 className={cn(
          "text-3xl sm:text-4xl font-black uppercase tracking-tighter mb-1 leading-none font-orbitron",
          isWin ? "text-[#FFB6CC]" : "text-red-400"
        )}>
          {isWin ? "SHANDAR JEET" : "MATCH LOST"}
        </h2>

        <p className="text-[#8a7076] text-[11px] font-mono mb-4 tracking-wider">
          {isWin ? `${opponentHandle} ko dharashayi kar diya aapne!` : `${opponentHandle} ne iss round me बाज़ी maar li.`}
        </p>

        {/* TOKEN SHIFT (HINGLISH) */}
        <div className={cn(
          "relative p-4 w-full border mb-5 overflow-hidden [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]",
          isWin
            ? "bg-[#1a1214]/80 border-[#FFB6CC]/35 shadow-[0_0_30px_rgba(255,182,204,0.1)]"
            : "bg-red-950/30 border-red-500/40"
        )}>
          <div className={cn(
            "text-[9px] font-black tracking-[0.3em] uppercase mb-1.5 font-mono",
            isWin ? "text-[#FFB6CC]" : "text-red-400"
          )}>
            PopCoins Ka Shift
          </div>
          <div className={cn(
            "text-3xl sm:text-4xl font-mono font-black tracking-tighter tabular-nums",
            isWin ? "text-[#FFB6CC] drop-shadow-[0_0_15px_rgba(255,182,204,0.5)]" : "text-red-400"
          )}>
            {isWin ? "+" : "-"}{displayTokens.toLocaleString()}
            <span className="text-xs ml-2 text-[#8a7076] tracking-widest font-sans">POPS</span>
          </div>
        </div>

        {/* ACTION BUTTONS (HINGLISH LEAN) */}
        <div className="w-full flex flex-col gap-2.5">
          {isWin && (
            <Button
              size="lg"
              className="w-full h-12 text-xs bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black uppercase tracking-widest rounded-none shadow-[0_0_15px_rgba(255,182,204,0.3)] cursor-pointer"
              onClick={handleNextLevel}
            >
              <ArrowUpRight className="mr-2" size={16} /> AGLA TARGET KHELO (NEXT LEVEL)
            </Button>
          )}

          <Button
            size="lg"
            className="w-full h-12 text-xs bg-[#1a1214] border border-[#FFB6CC]/40 text-[#FFB6CC] hover:bg-[#FFB6CC]/15 font-black uppercase tracking-widest rounded-none cursor-pointer"
            onClick={() => {
              const currentMatch = useGameStore.getState().currentMatch;
              const agentId = currentMatch?.agentId || 1;
              const protocolId = currentMatch?.gameState?.gameType || "TEEN_PATTI";
              const currentPot = currentMatch?.potTotal || 10000;
              startBotMatch(agentId, protocolId);
              useGameStore.setState((prev: any) => ({
                currentMatch: prev.currentMatch ? { ...prev.currentMatch, potTotal: currentPot * 2 } : prev.currentMatch
              }));
              toast.success("DOUBLE OR NOTHING!", { description: `Pot double kar diya hai to ${(currentPot * 2).toLocaleString()} PopCoins!` });
            }}
          >
            <Flame className="mr-2 animate-bounce" size={16} /> DOUBLE OR NOTHING (2× POT)
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="w-full h-12 text-xs border-[#FFB6CC]/30 text-[#FFB6CC] hover:bg-[#FFB6CC]/10 rounded-none font-black uppercase tracking-widest cursor-pointer"
            onClick={() => {
              const username = userData?.username || "GHOST_OPERATIVE";
              const challengeText = `🎯 Maine Famous Society me ${status} score kiya h! Mujhse challenge karo: ${window.location.origin}?warrant=${encodeURIComponent(username)}`;
              if (navigator.share) {
                navigator.share({ title: "Famous Society Challenge Warrant", text: challengeText, url: window.location.origin });
              } else {
                navigator.clipboard.writeText(challengeText);
                toast.success("WARRANT LINK COPIED!", { description: "WhatsApp ya Instagram DM me bhej kar dosto ko challenge karo!" });
              }
            }}
          >
            <Share className="mr-2" size={16} /> DOSTON KO CHALLENGE KARO (IG SHARE)
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="w-full h-12 text-xs border-white/15 text-neutral-300 hover:bg-white/5 rounded-none font-black uppercase tracking-widest cursor-pointer"
            onClick={onRematch}
          >
            <RotateCcw className="mr-2" size={15} />
            {isWin ? "Phir Se Match Khelo" : "Dobara Try Karo (Rematch)"}
          </Button>

          {(!userData || isGuest) && (
            <Button
              size="lg"
              onClick={handleGoogleLogin}
              disabled={isAuthenticating}
              className="w-full h-12 text-xs bg-[#FFB6CC] text-[#080508] hover:bg-[#ffc5d6] font-black uppercase tracking-widest rounded-none shadow-[0_0_15px_rgba(255,182,204,0.3)] cursor-pointer"
            >
              <LogIn className="mr-2" size={16} />
              {isAuthenticating ? "SIGNING IN..." : "50,000 POPS CLAIM KARO — GOOGLE SIGN IN"}
            </Button>
          )}

          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1 h-10 text-[11px] border-[#FFB6CC]/25 text-[#FFB6CC] rounded-none uppercase font-black cursor-pointer"
              onClick={() => setShowGameSelector(!showGameSelector)}
            >
              Game Badlo
            </Button>
            <Button
              variant="ghost"
              className="flex-1 h-10 text-[11px] text-[#8a7076] hover:text-white rounded-none uppercase font-black cursor-pointer"
              onClick={onExit}
            >
              Lobby Wapas
            </Button>
          </div>

          {isWin && (
            <button
              onClick={shareToInstagram}
              className="w-full h-9 text-[10px] uppercase font-mono text-[#FFB6CC] hover:text-white flex items-center justify-center gap-1.5 transition-colors border border-[#FFB6CC]/20 hover:border-[#FFB6CC]/40 cursor-pointer"
            >
              <Share size={12} /> Instagram Story Pe Flex Karo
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
            className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-30 w-[92%] max-w-md bg-[#0d0b0e] border border-[#FFB6CC]/35 rounded-2xl p-4 shadow-2xl backdrop-blur-xl"
          >
            <div className="text-[10px] font-black uppercase tracking-[0.25em] text-[#FFB6CC] mb-3 text-center">
              Game Protocol Select Karo ({ALL_PROTOCOLS.length} Available)
            </div>
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1 mb-3 no-scrollbar">
              {ALL_PROTOCOLS.map((p) => {
                const Icon = p.icon;
                return (
                  <button
                    key={p.id}
                    onClick={() => handleProtocolRematch(p.id)}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-black/60 border border-[#FFB6CC]/15 hover:border-[#FFB6CC]/50 text-left transition-all cursor-pointer"
                  >
                    <Icon size={15} className="text-[#FFB6CC]" />
                    <span className="text-[11px] font-black uppercase tracking-wider text-white">
                      {p.name}
                    </span>
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setShowGameSelector(false)}
              className="w-full py-2 text-[10px] uppercase font-mono text-[#8a7076] hover:text-white border-t border-white/10 cursor-pointer"
            >
              Cancel
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}