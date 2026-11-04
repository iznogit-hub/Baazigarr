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
import { MediaDirector } from "@/lib/media/MediaDirector";
import { usePerformance } from "@/lib/performance/PerformanceContext";

interface PostMatchProps {
  status: "WIN" | "LOSS" | "DRAW";
  opponentHandle: string;
  tokensExchanged: number;
  onRematch: () => void;
  onExit: () => void;
}

const ALL_PROTOCOLS = [
  { id: "TEEN_PATTI",     name: "Blade Duel (3-Strike)",    icon: Swords },
  { id: "POKER",          name: "Occult Army Clash",        icon: Flame },
  { id: "BLACKJACK",      name: "128 BPM Rhythm Assault",   icon: Crown },
  { id: "HI_LO",          name: "Kinetic Drift QTE",        icon: ArrowUpRight },
  { id: "ANDAR_BAHAR",    name: "Void Stance Shift",        icon: SplitSquareHorizontal },
  { id: "RUMMY",          name: "Shikigami Domain Purge",   icon: Layers },
  { id: "BACCARAT",       name: "Kinetic Counter Strike",   icon: Coins },
  { id: "WAR",            name: "Frontline Meatgrinder",    icon: ShieldAlert },
  { id: "CALL_BREAK",     name: "Soul Break Execution",     icon: Shuffle },
  { id: "BLUFF",          name: "Arcana Deception",         icon: EyeOff },
  { id: "SATTE_PE_SATTA", name: "Sector 7 Purge",          icon: ListOrdered },
  { id: "TEEN_DO_PAANCH", name: "Pentagram Seal",           icon: Grid },
  { id: "BRIDGE",         name: "Apex Idol Coronation",     icon: Crown }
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
  const { isPotato } = usePerformance();
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [showGameSelector, setShowGameSelector] = useState(false);
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
  const [randomImageSrc, setRandomImageSrc] = useState<string>("/images/casino (1).jpg");

  const isWin = status === "WIN";

  useEffect(() => {
    const video = videoRef.current;
    if (video && !isPotato) {
      const unregister = MediaDirector.register(video);
      video.play().catch(() => {});
      return () => {
        unregister();
      };
    }
  }, [isPotato, status]);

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
      ? `⚔️ Direct Exorcism! I just defeated @${opponentHandle} and claimed ${tokensExchanged.toLocaleString()} Soul Slag on My Demon Idol: Iron Legacy! Challenge the showdown:\n👉 ${originUrl}/demon-idol`
      : `⚔️ High-stakes Beat-Drop clash against @${opponentHandle} on My Demon Idol! Join the arena:\n👉 ${originUrl}/demon-idol`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
  };

  const shareToTwitter = () => {
    play("click");
    triggerHaptic("tap");
    const text = isWin
      ? `🔥 Direct Exorcism over @${opponentHandle}! Claimed ${tokensExchanged.toLocaleString()} Soul Slag on My Demon Idol: Iron Legacy ⚔️ Play: ${originUrl}/demon-idol`
      : `⚔️ 128 BPM Beat-Drop match against @${opponentHandle} on My Demon Idol! Play: ${originUrl}/demon-idol`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, "_blank");
  };

  const shareToTelegram = () => {
    play("click");
    triggerHaptic("tap");
    const text = isWin
      ? `🔥 Direct Exorcism over @${opponentHandle}! Won ${tokensExchanged.toLocaleString()} Soul Slag on My Demon Idol: ${originUrl}/demon-idol`
      : `⚔️ 128 BPM Occult Showdown on My Demon Idol: ${originUrl}/demon-idol`;
    window.open(`https://t.me/share/url?url=${encodeURIComponent(originUrl)}&text=${encodeURIComponent(text)}`, "_blank");
  };

  const shareToInstagram = async () => {
    const message = isWin
      ? `🔥 Direct Exorcism! Defeated @${opponentHandle} for ${tokensExchanged.toLocaleString()} Soul Slag on My Demon Idol!`
      : `⚔️ High-stakes Beat-Drop duel with @${opponentHandle} on My Demon Idol!`;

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
    MediaDirector.stopAll();
    const currentAgentId = currentMatch?.agentId || 1;
    const protocolId = currentMatch?.gameState?.gameType || "TEEN_PATTI";
    startBotMatch(Math.min(50, currentAgentId + 1), protocolId);
  };

  const handleProtocolRematch = (protocolId: string) => {
    MediaDirector.stopAll();
    const agentId = currentMatch?.agentId || 1;
    startBotMatch(agentId, protocolId);
  };

  const handleExitClick = () => {
    MediaDirector.stopAll();
    onExit();
  };

  const handleRematchClick = () => {
    MediaDirector.stopAll();
    onRematch();
  };

  return (
    <div className="fixed inset-0 z-[150] bg-[#080508]/97 backdrop-blur-2xl flex flex-col items-center justify-center p-4 sm:p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] select-none overflow-y-auto text-white">
      {/* Ambient glow */}
      <div className={cn(
        "absolute inset-0 opacity-25 blur-[140px] pointer-events-none transition-colors duration-1000",
        isWin ? "bg-cyan-500" : "bg-red-800"
      )} />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 22, stiffness: 280 }}
        className={cn(
          "relative w-full max-w-sm sm:max-w-md p-6 sm:p-8 flex flex-col items-center text-center shadow-2xl border-2 z-10 [clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,24px_100%,0_calc(100%-24px))]",
          isWin
            ? "bg-[#0C1017]/95 border-cyan-500/50 shadow-[0_0_80px_rgba(0,240,255,0.25)]"
            : "bg-[#0C1017]/97 border-red-500/50 shadow-[0_0_80px_rgba(239,68,68,0.25)]"
        )}
      >
        {/* ARTWORK FRAME (1080P MP4 CINEMATIC SYSTEM WITH POTATO FALLBACK) */}
        <div className="relative w-full h-44 sm:h-52 mb-3 overflow-hidden border border-white/20 rounded-2xl group bg-black flex items-center justify-center shadow-lg">
          {!isPotato ? (
            <video
              ref={videoRef}
              key={isWin ? "win_video" : "loss_video"}
              src={isWin ? "/kaivid/kai_victory_1080p.mp4" : "/kaivid/kai_defeat_1080p.mp4"}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover brightness-105 contrast-105 scale-105"
            />
          ) : (
            <img
              src={isWin ? "/avatars/tourist.jpg" : "/avatars/assassin_1.jpg"}
              alt={isWin ? "Kai Victory" : "Kai Defeat"}
              className="w-full h-full object-cover contrast-125 brightness-95 pointer-events-none select-none"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C1017] via-transparent to-transparent pointer-events-none" />
        </div>

        {/* ICON BADGE */}
        <div className="flex justify-center mb-3">
          <div className={cn(
            "w-14 h-14 border-2 flex items-center justify-center shadow-lg transition-transform hover:scale-105 rounded-2xl rotate-45",
            isWin 
              ? "bg-[#131923] border-[#00F0FF] text-[#00F0FF] shadow-[0_0_25px_rgba(0,240,255,0.4)]" 
              : "bg-red-950/80 border-red-500/60 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.3)]"
          )}>
            <div className="-rotate-45">
              {isWin ? <Trophy size={28} /> : <Skull size={28} />}
            </div>
          </div>
        </div>

        {/* STATUS TITLE */}
        <div className={cn(
          "text-[10px] font-mono font-black uppercase tracking-[0.3em] mb-1",
          isWin ? "text-[#00F0FF]" : "text-red-400"
        )}>
          {isPvP 
            ? (isWin ? "✦ PVP DUEL VICTORY ✦" : "✦ PVP DUEL CONCEDED ✦")
            : (isWin 
                ? (isEn ? "✦ VICTORY DECLARED! ✦" : "✦ JEET MUBARAK HO! ✦") 
                : (isEn ? "✦ MATCH CONCEDED! ✦" : "✦ HAR GAYE BOSS! ✦"))}
        </div>

        <h2 className={cn(
          "text-2xl sm:text-4xl font-black uppercase tracking-wider mb-1 leading-none font-orbitron",
          isWin ? "text-[#00F0FF] drop-shadow-[0_0_20px_rgba(0,240,255,0.5)]" : "text-red-500 drop-shadow-[0_0_20px_rgba(239,68,68,0.5)]"
        )}>
          {isWin 
            ? (isEn ? "VICTORY" : "SHANDAR JEET") 
            : (isEn ? "DEFEAT" : "MATCH LOST")}
        </h2>

        <p className="text-zinc-400 text-[11px] font-mono mb-3 tracking-wider">
          {isWin 
            ? (isEn ? `You defeated ${opponentHandle}!` : `${opponentHandle} ko dharashayi kar diya aapne!`) 
            : (isEn ? `${opponentHandle} won this round.` : `${opponentHandle} ne iss round me बाज़ी maar li.`)}
        </p>

        {/* TOKEN SHIFT */}
        <div className={cn(
          "relative p-3 w-full border mb-4 rounded-xl",
          isWin
            ? "bg-[#131923] border-cyan-500/40 shadow-[0_0_30px_rgba(0,240,255,0.15)]"
            : "bg-red-950/30 border-red-500/40"
        )}>
          <div className={cn(
            "text-[8px] font-black tracking-[0.3em] uppercase mb-1 font-mono",
            isWin ? "text-cyan-400" : "text-red-400"
          )}>
            {isEn ? "POPCOIN BALANCE SHIFT" : "PopCoins Ka Shift"}
          </div>
          <div className={cn(
            "text-2xl sm:text-3xl font-mono font-black tracking-tighter tabular-nums",
            isWin ? "text-[#FCEE0A] drop-shadow-[0_0_15px_rgba(252,238,10,0.5)]" : "text-red-400"
          )}>
            {isWin ? "+" : "-"}{displayTokens.toLocaleString()}
            <span className="text-xs ml-1.5 text-zinc-400 tracking-widest font-sans">POPS</span>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="w-full flex flex-col gap-2">
          
          {/* PVP SPECIFIC ACTIONS */}
          {isPvP ? (
            <>
              <Button
                size="lg"
                className="w-full h-11 text-xs bg-gradient-to-r from-[#00F0FF] via-cyan-400 to-blue-500 hover:brightness-110 text-black font-black font-orbitron uppercase tracking-widest rounded-xl shadow-[0_0_20px_rgba(0,240,255,0.5)] cursor-pointer"
                onClick={handleRematchClick}
              >
                <Swords className="mr-2" size={15} /> REMATCH RIVAL (@{opponentHandle})
              </Button>

              <Button
                size="lg"
                className="w-full h-11 text-xs bg-[#131923] border border-cyan-500/40 text-cyan-300 hover:bg-cyan-950/40 font-bold font-orbitron uppercase tracking-widest rounded-xl cursor-pointer"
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
                  className="w-full h-11 text-xs bg-gradient-to-r from-[#00F0FF] via-cyan-400 to-blue-500 hover:brightness-110 text-black font-black font-orbitron uppercase tracking-widest rounded-xl shadow-[0_0_20px_rgba(0,240,255,0.5)] cursor-pointer"
                  onClick={handleNextLevel}
                >
                  <ArrowUpRight className="mr-2" size={16} /> {isEn ? "NEXT TARGET LEVEL" : "AGLA TARGET KHELO"}
                </Button>
              )}

              <Button
                size="lg"
                className="w-full h-11 text-xs bg-[#131923] border border-amber-500/40 text-amber-300 hover:bg-amber-950/40 font-bold font-orbitron uppercase tracking-widest rounded-xl cursor-pointer"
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
                <Flame className="mr-2 animate-bounce text-amber-400" size={15} /> DOUBLE OR NOTHING (2× POT)
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="w-full h-11 text-xs border-white/20 text-slate-300 hover:bg-white/10 rounded-xl font-bold font-orbitron uppercase tracking-widest cursor-pointer"
                onClick={() => setIsRoomModalOpen(true)}
              >
                <Users className="mr-2" size={15} /> CHALLENGE REAL PLAYERS (PVP ROOM)
              </Button>
            </>
          )}

          {/* MULTI-CHANNEL VIRAL FLEX BAR */}
          <div className="w-full bg-[#131923] border border-white/10 p-2.5 rounded-xl flex flex-col gap-1.5 my-0.5">
            <span className="text-[8px] font-mono font-bold tracking-widest uppercase text-cyan-400">
              {isEn ? "VIRAL BRAG & DIRECT CHALLENGE" : "SYNDICATE FLEX & CHALLENGE LINK"}
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              <button
                onClick={shareToWhatsApp}
                className="py-1.5 px-1 bg-emerald-600/20 hover:bg-emerald-600/40 border border-emerald-500/40 text-emerald-300 text-[9px] font-mono font-bold rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer"
                title="Share to WhatsApp"
              >
                WhatsApp
              </button>
              <button
                onClick={shareToTwitter}
                className="py-1.5 px-1 bg-sky-500/20 hover:bg-sky-500/40 border border-sky-400/40 text-sky-300 text-[9px] font-mono font-bold rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer"
                title="Share on X / Twitter"
              >
                X / Twitter
              </button>
              <button
                onClick={shareToTelegram}
                className="py-1.5 px-1 bg-blue-500/20 hover:bg-blue-500/40 border border-blue-400/40 text-blue-300 text-[9px] font-mono font-bold rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer"
                title="Share to Telegram"
              >
                Telegram
              </button>
              <button
                onClick={shareToInstagram}
                className="py-1.5 px-1 bg-purple-500/20 hover:bg-purple-500/40 border border-purple-400/40 text-purple-300 text-[9px] font-mono font-bold rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer"
                title="Instagram Story"
              >
                IG Flex
              </button>
            </div>
          </div>

          <Button
            variant="outline"
            size="lg"
            className="w-full h-10 text-xs border-white/15 text-neutral-300 hover:bg-white/10 rounded-xl font-bold font-orbitron uppercase tracking-widest cursor-pointer"
            onClick={handleRematchClick}
          >
            <RotateCcw className="mr-2" size={14} />
            {isEn ? (isWin ? "Play Again" : "Retry Match") : (isWin ? "Phir Se Match Khelo" : "Dobara Try Karo (Rematch)")}
          </Button>

          {(!userData || isGuest) && (
            <Button
              size="lg"
              onClick={handleGoogleLogin}
              disabled={isAuthenticating}
              className="w-full h-11 text-xs bg-gradient-to-r from-amber-500 to-[#FCEE0A] hover:brightness-110 text-black font-black font-orbitron uppercase tracking-widest rounded-xl shadow-[0_0_20px_rgba(252,238,10,0.5)] cursor-pointer"
            >
              <LogIn className="mr-2" size={15} />
              {isAuthenticating ? "SIGNING IN..." : (isEn ? "CLAIM 50,000 POPS — GOOGLE SIGN IN" : "50,000 POPS CLAIM KARO — GOOGLE SIGN IN")}
            </Button>
          )}

          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1 h-9 text-[10px] border-cyan-500/30 text-cyan-300 hover:bg-cyan-950/30 rounded-xl uppercase font-orbitron font-bold cursor-pointer"
              onClick={() => setShowGameSelector(!showGameSelector)}
            >
              {isEn ? "Switch Game" : "Game Badlo"}
            </Button>
            <Button
              variant="ghost"
              className="flex-1 h-9 text-[10px] text-zinc-400 hover:text-white rounded-xl uppercase font-orbitron font-bold cursor-pointer"
              onClick={handleExitClick}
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
            className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-30 w-[92%] max-w-md bg-[#0C1017] border border-cyan-500/40 rounded-2xl p-4 shadow-2xl backdrop-blur-xl"
          >
            <div className="text-[10px] font-black uppercase tracking-[0.25em] text-[#00F0FF] mb-3 text-center font-orbitron">
              {isEn ? `Select Game Protocol (${ALL_PROTOCOLS.length} Available)` : `Game Protocol Select Karo (${ALL_PROTOCOLS.length} Available)`}
            </div>
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1 mb-3 no-scrollbar">
              {ALL_PROTOCOLS.map((p) => {
                const Icon = p.icon;
                return (
                  <button
                    key={p.id}
                    onClick={() => handleProtocolRematch(p.id)}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-[#131923] border border-white/10 hover:border-cyan-400 text-left transition-all cursor-pointer"
                  >
                    <Icon size={15} className="text-[#00F0FF]" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white">
                      {p.name}
                    </span>
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setShowGameSelector(false)}
              className="w-full py-2 text-[10px] uppercase font-mono text-zinc-400 hover:text-white border-t border-white/10 cursor-pointer"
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