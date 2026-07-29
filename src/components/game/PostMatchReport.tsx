"use client";

import React, { useState } from "react";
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
  Users,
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
  { id: "TEEN_PATTI", name: "Teen Patti", icon: Swords, color: "text-cyan-400" },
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

  const shareToInstagram = () => {
    const message = isWin
      ? `Just bankrupted @${opponentHandle} for ${tokensExchanged.toLocaleString()} PopCoins on the Syndicate. Who's next?`
      : `@${opponentHandle} outsmarted me in the arena. Preparing my revenge now!`;

    if (navigator.share) {
      navigator.share({ title: "Famous Society", text: message, url: window.location.href });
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
    <div className="fixed inset-0 z-[150] bg-[#030306]/95 backdrop-blur-2xl flex flex-col items-center justify-center p-5 select-none">
      {/* Ambient glow */}
      <div
        className={cn(
          "absolute inset-0 opacity-25 blur-[140px] pointer-events-none transition-colors duration-1000",
          isWin ? "bg-cyan-600" : "bg-red-700"
        )}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 26, stiffness: 320 }}
        className={cn(
          "relative w-full max-w-sm rounded-[1.75rem] p-7 flex flex-col items-center text-center shadow-2xl border-2 z-10",
          isWin
            ? "bg-cyan-950/35 border-cyan-500/45 shadow-[0_0_60px_rgba(6,182,212,0.18)]"
            : "bg-neutral-950/90 border-red-500/55 shadow-[0_0_60px_rgba(239,68,68,0.22)]"
        )}
      >
        {/* Status icon */}
        <div
          className={cn(
            "w-16 h-16 rounded-full mb-4 flex items-center justify-center border-2",
            isWin
              ? "bg-cyan-900/50 border-cyan-400 text-cyan-300"
              : "bg-red-950 border-red-500 text-red-400 animate-pulse"
          )}
        >
          {isWin ? <Swords size={30} /> : <Skull size={30} />}
        </div>

        <div
          className={cn(
            "text-[10px] font-black tracking-[0.3em] uppercase mb-1",
            isWin ? "text-cyan-400" : "text-red-400"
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
              isWin ? "text-cyan-500" : "text-neutral-500"
            )}
          >
            Token Shift
          </div>
          <div
            className={cn(
              "text-3xl font-mono font-black tracking-tighter",
              isWin ? "text-cyan-300" : "text-red-400"
            )}
          >
            {isWin ? "+" : "-"}
            {tokensExchanged.toLocaleString()}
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
                ? "bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_20px_rgba(6,182,212,0.35)]"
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
              className="w-full bg-cyan-950/25 border-cyan-500/35 text-cyan-200 hover:bg-cyan-900/35 font-black uppercase tracking-widest h-12 text-xs rounded-xl"
            >
              <LogIn className="mr-2" size={15} />
              {isAuthenticating ? "Securing..." : "Sign Up Free for 100+ Tokens"}
            </Button>
          )}

          <div className="flex gap-2 mt-0.5">
            <Button
              variant="outline"
              className="flex-1 h-11 uppercase font-black tracking-widest text-[11px] border-purple-500/35 text-purple-200 hover:bg-purple-950/35 rounded-xl"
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
            className="absolute bottom-5 z-30 w-[92%] max-w-md bg-neutral-950 border border-purple-500/45 rounded-2xl p-4 shadow-2xl backdrop-blur-xl"
          >
            <div className="text-[10px] font-black uppercase tracking-[0.25em] text-purple-400 mb-3 text-center">
              Select Protocol ({ALL_PROTOCOLS.length} Available)
            </div>
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1 mb-3 hide-scrollbar">
              {ALL_PROTOCOLS.map((p) => {
                const Icon = p.icon;
                return (
                  <button
                    key={p.id}
                    onClick={() => handleProtocolRematch(p.id)}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-black/55 border border-white/6 hover:border-purple-500/40 text-left transition-all"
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