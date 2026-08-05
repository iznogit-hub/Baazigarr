"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { useAuth } from "@/lib/context/auth-context";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { requestNotificationPermission } from "@/lib/notifications";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { 
  Swords, Trophy, ShoppingBag, User, ShieldAlert, 
  Copy, Volume2, VolumeX, Sparkles, MessageSquare, 
  Target, Home, ExternalLink, Zap, Flame 
} from "lucide-react";

export function CyberContextMenu() {
  const router = useRouter();
  const { play, toggleBGM, bgmActive } = useSfx();
  const { isAdmin } = useAuth() as any;
  const store = useGameStore((state: any) => state) as any;
  const { startBotMatch } = store;

  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isMuted, setIsMuted] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Global Context Menu Listener
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      triggerHaptic("tap");

      const menuWidth = 240;
      const menuHeight = 320;
      const x = Math.min(e.clientX, window.innerWidth - menuWidth - 10);
      const y = Math.min(e.clientY, window.innerHeight - menuHeight - 10);

      setPosition({ x, y });
      setIsOpen(true);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("contextmenu", handleContextMenu);
    window.addEventListener("click", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("contextmenu", handleContextMenu);
      window.removeEventListener("click", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleNavigate = (path: string) => {
    play("click");
    triggerHaptic("tap");
    setIsOpen(false);
    router.push(path);
  };

  const handleQuickMatch = (protocol: string) => {
    play("win");
    triggerHaptic("heavy");
    setIsOpen(false);
    if (startBotMatch) {
      startBotMatch(1, protocol);
    }
    router.push("/");
  };

  const handleOpenCyberChat = () => {
    play("click");
    triggerHaptic("tap");
    setIsOpen(false);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("open-ai-chat"));
    }
  };

  const handleCopyInviteLink = () => {
    play("click");
    triggerHaptic("win");
    setIsOpen(false);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success("WARRANT DEEP-LINK COPIED", {
        description: "Invite link copied to clipboard."
      });
    }
  };

  const handleToggleAudio = () => {
    setIsMuted(!isMuted);
    play("click");
    triggerHaptic("tap");
    toast(isMuted ? "SFX AUDIO UNMUTED" : "SFX AUDIO MUTED", {
      description: isMuted ? "Tactical sound effects active." : "Tactical sound effects suppressed."
    });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        ref={menuRef}
        initial={{ opacity: 0, scale: 0.92, y: -5 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: -5 }}
        transition={{ type: "spring", stiffness: 450, damping: 30 }}
        style={{ top: position.y, left: position.x }}
        className="fixed z-[99999] w-60 bg-[#030306]/95 border-2 border-cyan-500/50 p-2 shadow-[0_0_40px_rgba(6,182,212,0.3)] backdrop-blur-2xl text-white font-mono select-none overflow-hidden [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,14px_100%,0_calc(100%-14px))]"
      >
        {/* CONTEXT HUD HEADER */}
        <div className="flex items-center justify-between px-3 py-1.5 border-b border-cyan-500/30 mb-1.5 bg-cyan-950/30">
          <span className="text-[9px] font-black text-cyan-400 uppercase tracking-[0.25em] flex items-center gap-1.5 font-orbitron">
            <Sparkles size={10} /> SYNDICATE HUD
          </span>
          <span className="text-[8px] text-neutral-500 font-bold uppercase">R-CLICK</span>
        </div>

        {/* 1. QUICK MATCH LAUNCHERS */}
        <div className="px-1 py-1">
          <div className="text-[8px] font-bold text-neutral-500 uppercase tracking-widest px-2 mb-1">
            FAST ENGAGE
          </div>
          <button
            onClick={() => handleQuickMatch("TEEN_PATTI")}
            className="w-full flex items-center justify-between px-2.5 py-1.5 text-xs text-white hover:bg-cyan-950/60 hover:text-cyan-300 transition-colors font-orbitron font-bold group [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]"
          >
            <span className="flex items-center gap-2">
              <Swords size={14} className="text-orange-400 group-hover:scale-110 transition-transform" /> Teen Patti Quick Match
            </span>
            <Zap size={10} className="text-cyan-400 opacity-60 group-hover:opacity-100" />
          </button>

          <button
            onClick={() => handleQuickMatch("BLACKJACK")}
            className="w-full flex items-center justify-between px-2.5 py-1.5 text-xs text-white hover:bg-cyan-950/60 hover:text-cyan-300 transition-colors font-orbitron font-bold group [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]"
          >
            <span className="flex items-center gap-2">
              <Flame size={14} className="text-indigo-400 group-hover:scale-110 transition-transform" /> Blackjack Quick Match
            </span>
            <Zap size={10} className="text-cyan-400 opacity-60 group-hover:opacity-100" />
          </button>
        </div>

        <div className="h-[1px] bg-white/10 my-1" />

        {/* 2. DIRECT SHORTCUTS */}
        <div className="px-1 py-1 space-y-0.5">
          <div className="text-[8px] font-bold text-neutral-500 uppercase tracking-widest px-2 mb-1">
            NAVIGATION
          </div>
          <button
            onClick={() => handleNavigate("/dashboard")}
            className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-neutral-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Home size={14} className="text-cyan-400" /> Command Center Lobby
          </button>

          <button
            onClick={() => handleNavigate("/hit-list")}
            className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-neutral-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Target size={14} className="text-red-400" /> Bounty Hit List
          </button>

          <button
            onClick={() => handleNavigate("/store")}
            className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-neutral-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <ShoppingBag size={14} className="text-yellow-400" /> Black Market Store
          </button>

          <button
            onClick={() => handleNavigate("/tournaments")}
            className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-neutral-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Trophy size={14} className="text-purple-400" /> Tournament Forge
          </button>

          <button
            onClick={() => handleNavigate("/dossier")}
            className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-neutral-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <User size={14} className="text-emerald-400" /> Operative Dossier
          </button>

          {isAdmin && (
            <button
              onClick={() => handleNavigate("/overseer")}
              className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-colors font-bold"
            >
              <ShieldAlert size={14} /> Overseer Terminal
            </button>
          )}
        </div>

        <div className="h-[1px] bg-white/10 my-1" />

        {/* 3. UTILITIES & COMMS */}
        <div className="px-1 py-1 space-y-0.5">
          <button
            onClick={handleOpenCyberChat}
            className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-cyan-300 hover:bg-cyan-950/50 transition-colors font-bold"
          >
            <MessageSquare size={14} className="text-cyan-400" /> Open AI Comms Chat
          </button>

          <button
            onClick={handleCopyInviteLink}
            className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-neutral-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Copy size={14} className="text-pink-400" /> Copy Warrant Deep-Link
          </button>

          <button
            onClick={handleToggleAudio}
            className="w-full flex items-center justify-between px-2.5 py-1.5 text-xs text-neutral-400 hover:bg-white/10 hover:text-white transition-colors"
          >
            <span className="flex items-center gap-2">
              {isMuted ? <VolumeX size={14} className="text-red-400" /> : <Volume2 size={14} className="text-emerald-400" />}
              {isMuted ? "Unmute Tactical SFX" : "Mute Tactical SFX"}
            </span>
          </button>
        </div>

      </motion.div>
    </AnimatePresence>
  );
}
