"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { useGameStore } from "@/store/gameStore";
import { cn } from "@/lib/utils";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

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
];

export default function PostMatchReport({
  status,
  opponentHandle,
  tokensExchanged,
  onRematch,
  onExit,
}: PostMatchProps) {
  const router = useRouter();
  const { isGuest } = useAuth() as any;
  const startBotMatch = useGameStore((state) => state.startBotMatch);
  const setViewState = useGameStore((state) => state.setViewState);

  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [showGameSelector, setShowGameSelector] = useState(false);

  const isWin = status === "WIN";

  // Display-only count-up so the token number lands with a bit of weight
  const [displayTokens, setDisplayTokens] = useState(0);
  useEffect(() => {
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
  }, [tokensExchanged]);

  const shareToInstagram = async () => {
    const message = isWin
      ? `Just bankrupted @${opponentHandle} for ${tokensExchanged.toLocaleString()} PopCoins on the Syndicate. Who's next?`
      : `@${opponentHandle} outsmarted me in the arena. Preparing my revenge now!`;

    // IG's in-app browser frequently no-ops or throws on navigator.share —
    // fall back to clipboard so the action always does *something* visible.
    try {
      if (navigator.share) {
        await navigator.share({ title: "Famous Society", text: message, url: window.location.href });
        return;
      }
      throw new Error("share unsupported");
    } catch {
      try {
        await navigator.clipboard.writeText(`${message} ${window.location.href}`);
        toast.success("Copied to clipboard", {
          description: "Paste it into your Instagram Story.",
        });
      } catch {
        toast.error("Couldn't share", {
          description: "Try again from your device's share menu.",
        });
      }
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

  const handleProtocolRematch = (protocolId: string) => {
    startBotMatch(1, protocolId);
  };

  return (
    <div className="fixed inset-0 z-[150] bg-[#08060a]/95 backdrop-blur-2xl flex flex-col items-center justify-center p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] select-none overflow-y-auto">
      {/* Ambient glow */}
      <div
        className={cn(
          "absolute inset-0 opacity-25 blur-[140px] pointer-events-none transition-colors duration-1000",
          isWin ? "bg-[#ff8c5a]" : "bg-red-700"
        )}
      />
      {/* Overhead spotlight, same device as the arena/splash screens */}
      <div
        className={cn(
          "pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[70%] h-[30%] z-0",
          isWin
            ? "bg-[radial-gradient(ellipse_at_top,rgba(255,177,133,0.12)_0%,transparent_70%)]"
            : "bg-[radial-gradient(ellipse_at_top,rgba(239,68,68,0.12)_0%,transparent_70%)]"
        )}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 26, stiffness: 320 }}
        className={cn(
          "relative w-full max-w-sm rounded-[1.75rem] p-7 flex flex-col items-center text-center shadow-2xl border-2 z-10",
          isWin
            ? "bg-[#1a0f0a]/60 border-[#ffb185]/40 shadow-[0_0_60px_rgba(255,177,133,0.16)]"
            : "bg-neutral-950/90 border-red-500/55 shadow-[0_0_60px_rgba(239,68,68,0.22)]"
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
          initial={{ scale: 0.4, rotate: -8 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", damping: 14, stiffness: 260, delay: 0.1 }}
          className={cn(
            "w-16 h-16 rounded-full mb-4 flex items-center justify-center border-2",
            isWin
              ? "bg-[#ff8c5a]/15 border-[#ffb185] text-[#ffb185] shadow-[0_0_24px_rgba(255,177,133,0.3)]"
              : "bg-red-950 border-red-500 text-red-400 animate-pulse"
          )}
        >
          {isWin ? <Swords size={30} /> : <Skull size={30} />}
        </motion.div>

        <div
          className={cn(
            "text-[10px] font-black tracking-[0.3em] uppercase mb-1",
            isWin ? "text-[#ffb185]" : "text-red-400"
          )}
        >
          {isWin ? "MISSION SUCCESSFUL" : "MISSION FAILED"}
        </div>

        <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-2 leading-none">
          {isWin ? "Victory" : "Defeat"}
        </h2>

        {!isWin && (
          <p className="text-neutral-400 text-[11px] font-mono mb-5 leading-relaxed max-w-[260px]">
            You lost this round. No tokens gained. Try again to outsmart the agent and win up to 1,000 tokens!
          </p>
        )}

        {/* Token shift */}
        <div className="bg-black/65 backdrop-blur-md p-4 rounded-2xl w-full border border-white/10 mb-5 shadow-inner">
          <div
            className={cn(
              "text-[10px] font-bold tracking-[0.25em] uppercase mb-1",
              isWin ? "text-[#ff8c5a]" : "text-neutral-500"
            )}
          >
            Token Shift
          </div>
          <div
            className={cn(
              "text-3xl font-mono font-black tracking-tighter tabular-nums",
              isWin ? "text-[#ffb185]" : "text-red-400"
            )}
          >
            {isWin ? "+" : "-"}
            {displayTokens.toLocaleString()}
            <span className="text-[11px] ml-2 text-white/40 tracking-widest">TKN</span>
          </div>
        </div>

        {/* Actions */}
        <div className="w-full flex flex-col gap-2.5">
          <Button
            variant="default"
            size="lg"
            className={cn(
              "w-full font-black uppercase tracking-widest h-13 text-xs shadow-lg transition-all rounded-xl",
              isWin
                ? "bg-gradient-to-r from-[#ff8c5a] to-[#ff7a59] hover:from-[#ffb185] hover:to-[#ff8c5a] text-[#1a0d06] shadow-[0_0_20px_rgba(255,140,90,0.4)]"
                : "bg-red-600 hover:bg-red-500 text-white shadow-[0_0_22px_rgba(239,68,68,0.35)]"
            )}
            onClick={onRematch}
          >
            <RotateCcw className="mr-2" size={15} />
            {isWin ? "Play Rematch" : "Try Again"}
          </Button>

          {isGuest && (
            <Button
              variant="outline"
              size="lg"
              onClick={handleGoogleLogin}
              disabled={isAuthenticating}
              className="w-full bg-[#ff8c5a]/10 border-[#ffb185]/35 text-[#ffd9bf] hover:bg-[#ff8c5a]/20 font-black uppercase tracking-widest h-12 text-xs rounded-xl"
            >
              <LogIn className="mr-2" size={15} />
              {isAuthenticating ? "Securing..." : "Sign Up Free for 100+ Tokens"}
            </Button>
          )}

          <div className="flex gap-2 mt-0.5">
            <Button
              variant="outline"
              className="flex-1 h-11 uppercase font-black tracking-widest text-[11px] border-[#ffb185]/30 text-[#ffb185] hover:bg-[#ff8c5a]/10 rounded-xl"
              onClick={() => setShowGameSelector(!showGameSelector)}
            >
              Switch Game
            </Button>
            <Button
              variant="ghost"
              className="flex-1 h-11 uppercase font-black tracking-widest text-[11px] text-neutral-400 hover:text-white hover:bg-white/5 rounded-xl"
              onClick={onExit}
            >
              Lobby
            </Button>
          </div>

          {isWin && (
            <Button
              variant="ghost"
              onClick={shareToInstagram}
              className="w-full h-10 text-[10px] uppercase font-mono text-neutral-400 hover:text-white mt-1"
            >
              <Share className="mr-1.5" size={13} /> Flex on Instagram Story
            </Button>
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