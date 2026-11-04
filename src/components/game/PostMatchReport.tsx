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
import { useLanguage } from "@/lib/context/language-context";
import {
  Share, LogIn, Swords, Skull, RotateCcw, ArrowUpRight, 
  Spade, SplitSquareHorizontal, Crown, Layers, Coins, 
  ShieldAlert, Shuffle, EyeOff, ListOrdered, Grid, Flame, Trophy, Award,
  Users, UserPlus, MessageCircle, Send
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import RoomLobbyModal from "@/components/game/RoomLobbyModal";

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
  const { language } = useLanguage();
  const isEn = language === "en";

  const currentMatch = useGameStore((state) => state.currentMatch);
  const startBotMatch = useGameStore((state) => state.startBotMatch);
  const setViewState = useGameStore((state) => state.setViewState);
  const createPvPRoom = useGameStore((state) => state.createPvPRoom);
  const joinPvPRoom = useGameStore((state) => state.joinPvPRoom);

  const isPvP = Boolean(currentMatch?.isPvP);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [showGameSelector, setShowGameSelector] = useState(false);
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
  const [randomImageSrc, setRandomImageSrc] = useState<string>("/images/casino (1).jpg");

  const isWin = status === "WIN";
  const { play } = useSfx();

  const [displayTokens, setDisplayTokens] = useState(0);

  useEffect(() => {
    const randomIdx = Math.floor(Math.random() * 52) + 1;
    setRandomImageSrc(`/images/casino (${randomIdx}).jpg`);
  }, [status, opponentHandle]);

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

  const originUrl = typeof window !== "undefined" ? window.location.origin : "https://famous-society.app";
  const gameType = currentMatch?.gameState?.gameType || "TEEN_PATTI";

  const shareToWhatsApp = () => {
    play("click");
    triggerHaptic("tap");
    const text = isWin
      ? `⚔️ *Direct Victory!* I just defeated @${opponentHandle} and claimed ${tokensExchanged.toLocaleString()} PopCoins on Famous Society! Challenge me now:\n👉 ${originUrl}/arena?protocol=${gameType}`
      : `⚔️ High-stakes battle against @${opponentHandle} on Famous Society! Challenge the syndicate:\n👉 ${originUrl}/arena?protocol=${gameType}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
  };

  const shareToTwitter = () => {
    play("click");
    triggerHaptic("tap");
    const text = isWin
      ? `🔥 Direct Victory over @${opponentHandle}! Claimed ${tokensExchanged.toLocaleString()} PopCoins on Famous Society ♠️ Play: ${originUrl}/arena?protocol=${gameType}`
      : `⚔️ High-stakes match against @${opponentHandle} on Famous Society! Play: ${originUrl}/arena?protocol=${gameType}`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, "_blank");
  };

  const shareToTelegram = () => {
    play("click");
    triggerHaptic("tap");
    const text = isWin
      ? `🔥 Direct Victory over @${opponentHandle}! Won ${tokensExchanged.toLocaleString()} PopCoins on Famous Society: ${originUrl}/arena?protocol=${gameType}`
      : `⚔️ High-stakes card match on Famous Society: ${originUrl}/arena?protocol=${gameType}`;
    window.open(`https://t.me/share/url?url=${encodeURIComponent(originUrl)}&text=${encodeURIComponent(text)}`, "_blank");
  };

  const shareToInstagram = async () => {
    const message = isWin
      ? (isEn
          ? `🔥 Direct Victory! Defeated @${opponentHandle} for ${tokensExchanged.toLocaleString()} PopCoins on Famous Society!`
          : `🔥 Direct Jeet! @${opponentHandle} ko ${tokensExchanged.toLocaleString()} PopCoins se haraya on Famous Society!`)
      : (isEn
          ? `⚔️ Intense match against @${opponentHandle} on Famous Society! Rematch coming soon!`
          : `⚔️ @${opponentHandle} ke saath intense match hua Famous Society me. Revenge match jaldi hoga!`);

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
    const currentAgentId = currentMatch?.agentId || 1;
    const protocolId = currentMatch?.gameState?.gameType || "TEEN_PATTI";
    startBotMatch(Math.min(50, currentAgentId + 1), protocolId);
  };

  const handleProtocolRematch = (protocolId: string) => {
    const agentId = currentMatch?.agentId || 1;
    startBotMatch(agentId, protocolId);
  };

  return (
    <div className="fixed inset-0 z-[150] bg-[#080508]/97 backdrop-blur-2xl flex flex-col items-center justify-center p-4 sm:p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] select-none overflow-y-auto text-white">
      {/* Ambient glow */}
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
        {/* ARTWORK FRAME (KAI VICTORY / DEFEAT ANIMATION MATRIX) */}
        <div className="relative w-full h-40 sm:h-48 mb-3 overflow-hidden border border-[#FFB6CC]/30 rounded-none [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)] group bg-black flex items-center justify-center">
          <img
            src={isWin ? "/kaigif/kai_victory.gif" : "/kaigif/kai_defeat.gif"}
            alt={isWin ? "Kai Victory Pose" : "Kai Defeat Pose"}
            className="w-full h-full object-cover contrast-125 brightness-95 group-hover:scale-105 transition-all duration-700 pointer-events-none select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b0e] via-transparent to-transparent pointer-events-none" />
        </div>

        {/* ICON BADGE */}
        <div className="flex justify-center mb-3">
          <div className={cn(
            "w-14 h-14 border-2 flex items-center justify-center shadow-lg transition-transform hover:scale-105 [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]",
            isWin 
              ? "bg-[#1a1214] border-[#FFB6CC] text-[#FFB6CC] shadow-[0_0_25px_rgba(255,182,204,0.3)]" 
              : "bg-red-950/80 border-red-500/60 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.2)]"
          )}>
            {isWin ? <Trophy size={28} /> : <Skull size={28} />}
          </div>
        </div>

        {/* STATUS TITLE */}
        <div className={cn(
          "text-[10px] font-mono font-black uppercase tracking-[0.3em] mb-1",
          isWin ? "text-[#FFB6CC]" : "text-red-400"
        )}>
          {isPvP 
            ? (isWin ? "✦ PVP DUEL VICTORY ✦" : "✦ PVP DUEL CONCEDED ✦")
            : (isWin 
                ? (isEn ? "✦ VICTORY DECLARED! ✦" : "✦ JEET MUBARAK HO! ✦") 
                : (isEn ? "✦ MATCH CONCEDED! ✦" : "✦ HAR GAYE BOSS! ✦"))}
        </div>

        <h2 className={cn(
          "text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-1 leading-none font-orbitron",
          isWin ? "text-[#FFB6CC]" : "text-red-400"
        )}>
          {isWin 
            ? (isEn ? "VICTORY" : "SHANDAR JEET") 
            : (isEn ? "DEFEAT" : "MATCH LOST")}
        </h2>

        <p className="text-[#8a7076] text-[11px] font-mono mb-3 tracking-wider">
          {isWin 
            ? (isEn ? `You defeated ${opponentHandle}!` : `${opponentHandle} ko dharashayi kar diya aapne!`) 
            : (isEn ? `${opponentHandle} won this round.` : `${opponentHandle} ne iss round me बाज़ी maar li.`)}
        </p>

        {/* TOKEN SHIFT */}
        <div className={cn(
          "relative p-3 w-full border mb-4 overflow-hidden [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]",
          isWin
            ? "bg-[#1a1214]/80 border-[#FFB6CC]/35 shadow-[0_0_30px_rgba(255,182,204,0.1)]"
            : "bg-red-950/30 border-red-500/40"
        )}>
          <div className={cn(
            "text-[8px] font-black tracking-[0.3em] uppercase mb-1 font-mono",
            isWin ? "text-[#FFB6CC]" : "text-red-400"
          )}>
            {isEn ? "POPCOIN BALANCE SHIFT" : "PopCoins Ka Shift"}
          </div>
          <div className={cn(
            "text-2xl sm:text-3xl font-mono font-black tracking-tighter tabular-nums",
            isWin ? "text-[#FFB6CC] drop-shadow-[0_0_15px_rgba(255,182,204,0.5)]" : "text-red-400"
          )}>
            {isWin ? "+" : "-"}{displayTokens.toLocaleString()}
            <span className="text-xs ml-1.5 text-[#8a7076] tracking-widest font-sans">POPS</span>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="w-full flex flex-col gap-2">
          
          {/* PVP SPECIFIC ACTIONS */}
          {isPvP ? (
            <>
              <Button
                size="lg"
                className="w-full h-11 text-xs bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black uppercase tracking-widest rounded-none shadow-[0_0_15px_rgba(255,182,204,0.3)] cursor-pointer"
                onClick={onRematch}
              >
                <Swords className="mr-2" size={15} /> REMATCH RIVAL (@{opponentHandle})
              </Button>

              <Button
                size="lg"
                className="w-full h-11 text-xs bg-[#1a1214] border border-[#FFB6CC]/40 text-[#FFB6CC] hover:bg-[#FFB6CC]/15 font-black uppercase tracking-widest rounded-none cursor-pointer"
                onClick={() => setIsRoomModalOpen(true)}
              >
                <UserPlus className="mr-2" size={15} /> INVITE ANOTHER OPERATIVE / SHARE LINK
              </Button>
            </>
          ) : (
            <>
              {isWin && (
                <Button
                  size="lg"
                  className="w-full h-11 text-xs bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black uppercase tracking-widest rounded-none shadow-[0_0_15px_rgba(255,182,204,0.3)] cursor-pointer"
                  onClick={handleNextLevel}
                >
                  <ArrowUpRight className="mr-2" size={16} /> {isEn ? "NEXT TARGET LEVEL" : "AGLA TARGET KHELO"}
                </Button>
              )}

              <Button
                size="lg"
                className="w-full h-11 text-xs bg-[#1a1214] border border-[#FFB6CC]/40 text-[#FFB6CC] hover:bg-[#FFB6CC]/15 font-black uppercase tracking-widest rounded-none cursor-pointer"
                onClick={() => {
                  const agentId = currentMatch?.agentId || 1;
                  const protocolId = currentMatch?.gameState?.gameType || "TEEN_PATTI";
                  const currentPot = currentMatch?.potTotal || 10000;
                  startBotMatch(agentId, protocolId);
                  useGameStore.setState((prev: any) => ({
                    currentMatch: prev.currentMatch ? { ...prev.currentMatch, potTotal: currentPot * 2 } : prev.currentMatch
                  }));
                  toast.success("DOUBLE OR NOTHING!", { description: `Pot double kar diya to ${(currentPot * 2).toLocaleString()} PopCoins!` });
                }}
              >
                <Flame className="mr-2 animate-bounce" size={15} /> DOUBLE OR NOTHING (2× POT)
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="w-full h-11 text-xs border-[#FFB6CC]/35 text-[#FFB6CC] hover:bg-[#FFB6CC]/10 rounded-none font-black uppercase tracking-widest cursor-pointer"
                onClick={() => setIsRoomModalOpen(true)}
              >
                <Users className="mr-2" size={15} /> CHALLENGE REAL PLAYERS (PVP ROOM)
              </Button>
            </>
          )}

          {/* MULTI-CHANNEL VIRAL FLEX BAR */}
          <div className="w-full bg-black/60 border border-white/10 p-2 flex flex-col gap-1 my-0.5">
            <span className="text-[8px] font-mono font-bold tracking-widest uppercase text-[#FFB6CC]">
              {isEn ? "VIRAL BRAG & DIRECT CHALLENGE" : "SYNDICATE FLEX & CHALLENGE LINK"}
            </span>
            <div className="grid grid-cols-4 gap-1">
              <button
                onClick={shareToWhatsApp}
                className="py-1.5 px-1 bg-emerald-600/20 hover:bg-emerald-600/40 border border-emerald-500/40 text-emerald-300 text-[9px] font-mono font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                title="Share to WhatsApp"
              >
                WhatsApp
              </button>
              <button
                onClick={shareToTwitter}
                className="py-1.5 px-1 bg-sky-500/20 hover:bg-sky-500/40 border border-sky-400/40 text-sky-300 text-[9px] font-mono font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                title="Share on X / Twitter"
              >
                X / Twitter
              </button>
              <button
                onClick={shareToTelegram}
                className="py-1.5 px-1 bg-blue-500/20 hover:bg-blue-500/40 border border-blue-400/40 text-blue-300 text-[9px] font-mono font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                title="Share to Telegram"
              >
                Telegram
              </button>
              <button
                onClick={shareToInstagram}
                className="py-1.5 px-1 bg-purple-500/20 hover:bg-purple-500/40 border border-purple-400/40 text-purple-300 text-[9px] font-mono font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                title="Instagram Story"
              >
                IG Flex
              </button>
            </div>
          </div>

          <Button
            variant="outline"
            size="lg"
            className="w-full h-10 text-xs border-white/15 text-neutral-300 hover:bg-white/5 rounded-none font-black uppercase tracking-widest cursor-pointer"
            onClick={onRematch}
          >
            <RotateCcw className="mr-2" size={14} />
            {isEn ? (isWin ? "Play Again" : "Retry Match") : (isWin ? "Phir Se Match Khelo" : "Dobara Try Karo (Rematch)")}
          </Button>

          {(!userData || isGuest) && (
            <Button
              size="lg"
              onClick={handleGoogleLogin}
              disabled={isAuthenticating}
              className="w-full h-11 text-xs bg-[#FFB6CC] text-[#080508] hover:bg-[#ffc5d6] font-black uppercase tracking-widest rounded-none shadow-[0_0_15px_rgba(255,182,204,0.3)] cursor-pointer"
            >
              <LogIn className="mr-2" size={15} />
              {isAuthenticating ? "SIGNING IN..." : (isEn ? "CLAIM 50,000 POPS — GOOGLE SIGN IN" : "50,000 POPS CLAIM KARO — GOOGLE SIGN IN")}
            </Button>
          )}

          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1 h-9 text-[10px] border-[#FFB6CC]/25 text-[#FFB6CC] rounded-none uppercase font-black cursor-pointer"
              onClick={() => setShowGameSelector(!showGameSelector)}
            >
              {isEn ? "Switch Game" : "Game Badlo"}
            </Button>
            <Button
              variant="ghost"
              className="flex-1 h-9 text-[10px] text-[#8a7076] hover:text-white rounded-none uppercase font-black cursor-pointer"
              onClick={onExit}
            >
              {isEn ? "Return to Lobby" : "Lobby Wapas"}
            </Button>
          </div>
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
              {isEn ? `Select Game Protocol (${ALL_PROTOCOLS.length} Available)` : `Game Protocol Select Karo (${ALL_PROTOCOLS.length} Available)`}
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

      {/* Room Lobby Modal for Live PvP Invites */}
      <RoomLobbyModal
        isOpen={isRoomModalOpen}
        onClose={() => setIsRoomModalOpen(false)}
        onCreateRoom={createPvPRoom}
        onJoinRoom={joinPvPRoom}
      />
    </div>
  );
}