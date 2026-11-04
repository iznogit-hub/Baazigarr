"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Crosshair, Radio, FastForward, Activity, Gamepad2, 
  Swords, Spade, Crown, Flame, Sparkles, ShieldAlert, X, Play
} from "lucide-react";
import { HackerText } from "@/components/ui/hacker-text";
import { useGameStore } from "@/store/gameStore";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PK = "#00F0FF";
const PK_DIM = "rgba(0,240,255,0.6)";
const PK_FAINT = "rgba(0,240,255,0.12)";
const PK_BORDER = "rgba(0,240,255,0.25)";
const DARK = "#070A10";
const DARK2 = "#0C1017";

const QUICK_PROTOCOLS = [
  { id: "TEEN_PATTI",  name: "Blade Duel (3-Strike)",   icon: Swords,   color: "text-[#00F0FF]", tags: ["3-BEAT RHYTHM"] },
  { id: "BLACKJACK",   name: "128 BPM Rhythm Assault",  icon: Flame,    color: "text-[#00F0FF]", tags: ["LIMIT BREAK 21"] },
  { id: "POKER",       name: "Occult Army Clash",       icon: Crown,    color: "text-yellow-400", tags: ["5-TIER SQUAD"] },
  { id: "HI_LO",      name: "Kinetic Drift QTE",       icon: Flame,    color: "text-[#00F0FF]", tags: ["RAPID COMBOS"] },
  { id: "ANDAR_BAHAR", name: "Void Stance Shift",       icon: Gamepad2, color: "text-[#0284c7]", tags: ["ASSAULT/COUNTER"] },
  { id: "RUMMY",       name: "Shikigami Domain Purge",  icon: Sparkles, color: "text-[#00F0FF]", tags: ["13-SEAL PURGE"] },
];

export default function RadarSweep({ onSweepComplete }: { onSweepComplete: () => void }) {
  const { play } = useSfx();
  const currentMatch = useGameStore((state) => state.currentMatch);
  const startBotMatch = useGameStore((state) => state.startBotMatch);

  const [pingMs, setPingMs] = useState(18);
  const [scanProgress, setScanProgress] = useState(0);
  const [showGameSelector, setShowGameSelector] = useState(false);
  const [matchMode, setMatchMode] = useState<"GLOBAL" | "FRIENDS">("GLOBAL");

  const opponentName = currentMatch?.opponentName || "Agent 01 (Rookie)";
  const protocol = currentMatch?.gameState?.gameType || "TEEN_PATTI";
  const potTotal = currentMatch?.potTotal || 10000;

  useEffect(() => {
    play("hover");
    triggerHaptic("heavy");
    const interval = setInterval(() => {
      setScanProgress((prev) => Math.min(100, prev + 5));
      setPingMs(Math.floor(14 + Math.random() * 12));
    }, 100);
    return () => clearInterval(interval);
  }, [play]);

  useEffect(() => {
    if (scanProgress >= 100) {
      play("win");
      triggerHaptic("win");
      if (!currentMatch) {
        setShowGameSelector(true);
      } else {
        const timer = setTimeout(() => onSweepComplete(), 150);
        return () => clearTimeout(timer);
      }
    }
  }, [scanProgress, currentMatch, onSweepComplete, play]);

  const handleSelectGame = (protocolId: string) => {
    play("click");
    triggerHaptic("heavy");
    const randomAgent = Math.floor(Math.random() * 5) + 1;
    startBotMatch(randomAgent, protocolId);
    setShowGameSelector(false);
    onSweepComplete();
  };

  const handleAbort = () => {
    play("click");
    triggerHaptic("tap");
    const store = useGameStore.getState();
    store.setViewState("LOBBY");
    store.setCurrentMatch(null);
    if (typeof window !== "undefined") {
      window.location.href = "/dashboard";
    }
  };

  const handleSkip = () => {
    play("click");
    triggerHaptic("tap");
    if (!currentMatch) {
      setShowGameSelector(true);
    } else {
      onSweepComplete();
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-between p-6 overflow-hidden font-mono select-none text-white" style={{ background: DARK }}>
      
      {/* Ambient Baby-Pink Disco Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full blur-[140px]" style={{ background: PK_FAINT }} />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full blur-[100px]" style={{ background: "rgba(201,131,154,0.08)" }} />
        <div className="absolute top-0 left-0 w-[300px] h-[300px] rounded-full blur-[100px]" style={{ background: "rgba(0,240,255,0.06)" }} />
      </div>

      {/* Background Grid */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(0,240,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.025) 1px, transparent 1px)`,
        backgroundSize: "48px 48px"
      }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(circle at center, transparent 30%, ${DARK} 90%)` }} />

      {/* TOP STATUS BAR */}
      <div className="relative z-10 w-full max-w-xl flex justify-between items-center pt-4 border-b pb-4" style={{ borderColor: PK_BORDER }}>
        <div className="flex items-center gap-2" style={{ color: PK }}>
          <Radio size={16} className="animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">
            SYNDICATE UPLINK // 142.80 MHZ
          </span>
        </div>
        <div className="flex items-center gap-3 text-[10px]">
          <span className="flex items-center gap-1.5" style={{ color: PK }}>
            <Activity size={12} /> {pingMs}ms
          </span>
          <span className="font-mono" style={{ color: PK_DIM }}>LIVE</span>
        </div>
      </div>

      {/* CENTER RADAR */}
      <div className="relative z-10 flex flex-col items-center my-auto">
        <div className="text-center mb-6">
          <div className="text-[9px] uppercase tracking-[0.4em] mb-2 font-mono" style={{ color: PK_DIM }}>
            ◈ TARGET IDENTIFICATION IN PROGRESS ◈
          </div>
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-widest" style={{
            background: `linear-gradient(135deg, ${PK} 0%, #0284c7 50%, #ffd4e2 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }}>
            <HackerText text={`LOCKING // ${opponentName}`} speed={25} />
          </h2>
        </div>

        {/* RADAR CIRCLE */}
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border flex items-center justify-center backdrop-blur-md"
          style={{
            borderColor: PK_BORDER,
            background: "rgba(8,5,8,0.7)",
            boxShadow: `0 0 60px ${PK_FAINT}, inset 0 0 60px rgba(0,240,255,0.03)`
          }}>
          
          {/* Concentric Rings */}
          <div className="absolute inset-0 rounded-full border animate-ping" style={{ borderColor: PK_BORDER, animationDuration: "2.5s" }} />
          <div className="absolute inset-6 rounded-full border" style={{ borderColor: "rgba(0,240,255,0.10)" }} />
          <div className="absolute inset-12 rounded-full border" style={{ borderColor: "rgba(201,131,154,0.10)" }} />
          <div className="absolute inset-20 rounded-full border" style={{ borderColor: "rgba(0,240,255,0.06)" }} />

          {/* Crosshairs */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-px" style={{ background: `linear-gradient(to right, transparent, ${PK_BORDER}, transparent)` }} />
            <div className="h-full w-px absolute" style={{ background: `linear-gradient(to bottom, transparent, ${PK_BORDER}, transparent)` }} />
          </div>

          {/* Sweeping Pink Beam */}
          <div className="absolute inset-0 rounded-full overflow-hidden">
            <div className="absolute top-1/2 left-1/2 w-40 h-40 origin-top-left animate-[spin_1.8s_linear_infinite]" style={{
              background: `linear-gradient(135deg, rgba(0,240,255,0.4), rgba(201,131,154,0.15), transparent)`
            }} />
          </div>

          {/* Target Blip - Pink */}
          <motion.div 
            animate={{ scale: [1, 1.6, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="absolute top-14 right-16 w-5 h-5 rounded-full border-2 border-white z-30"
            style={{ background: PK, boxShadow: `0 0 20px rgba(0,240,255,1)` }}
          />

          {/* Secondary Blip */}
          <motion.div 
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.9, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }}
            className="absolute bottom-12 left-12 w-3 h-3 rounded-full z-30"
            style={{ background: "#0284c7", boxShadow: "0 0 12px rgba(201,131,154,1)" }}
          />

          {/* Center Crosshair */}
          <div className="p-4 rounded-full border-2 z-20 relative" style={{ background: DARK, borderColor: PK_DIM, boxShadow: `0 0 40px ${PK_DIM}` }}>
            <Crosshair size={36} className="animate-spin" style={{ color: PK, animationDuration: "8s" }} />
          </div>
        </div>

        {/* SCAN PROGRESS BAR */}
        <div className="mt-6 w-64 sm:w-80">
          <div className="flex justify-between text-[9px] font-mono uppercase tracking-widest mb-1.5">
            <span style={{ color: PK_DIM }}>SCANNING NETWORK</span>
            <span className="text-yellow-400 font-bold">{scanProgress}%</span>
          </div>
          <div className="h-1.5 overflow-hidden" style={{ background: "rgba(30,18,20,0.6)", border: `1px solid ${PK_BORDER}` }}>
            <motion.div
              className="h-full"
              style={{
                width: `${scanProgress}%`,
                background: `linear-gradient(to right, #0284c7, ${PK}, #ffd4e2)`,
                boxShadow: `0 0 8px rgba(0,240,255,0.7)`
              }}
              transition={{ ease: "linear" }}
            />
          </div>
        </div>

        {/* TARGET SPEC HUD */}
        <div className="mt-4 grid grid-cols-2 gap-4 max-w-sm w-full p-3 text-[10px] font-mono [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]"
          style={{ background: "rgba(30,18,20,0.4)", border: `1px solid ${PK_BORDER}` }}>
          <div>
            <span className="block mb-0.5" style={{ color: PK_DIM }}>GAME PROTOCOL</span>
            <span className="font-bold" style={{ color: PK }}>{protocol.replace(/_/g, " ")}</span>
          </div>
          <div>
            <span className="block mb-0.5" style={{ color: PK_DIM }}>WAGER POT</span>
            <span className="text-yellow-400 font-bold">{potTotal.toLocaleString()} POPS</span>
          </div>
        </div>
      </div>

      {/* ACTION CONTROLS */}
      <div className="relative z-10 w-full max-w-sm pb-4 flex gap-2">
        <button
          onClick={handleAbort}
          className="flex-1 h-11 border border-red-500/40 text-red-400 bg-red-950/40 hover:bg-red-900/60 font-black text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(239,68,68,0.2)]"
        >
          <X size={14} /> ABORT
        </button>
        <button
          onClick={handleSkip}
          className="flex-1 h-11 border font-black text-xs uppercase tracking-widest transition-all hover:opacity-80 cursor-pointer flex items-center justify-center gap-1.5"
          style={{ borderColor: PK_BORDER, color: PK, background: PK_FAINT }}
        >
          <FastForward size={14} className="mr-2 inline" /> BYPASS SCAN
        </button>
      </div>

      {/* GAME SELECTOR MODAL */}
      <AnimatePresence>
        {showGameSelector && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-[250] backdrop-blur-xl flex flex-col items-center justify-center p-6"
            style={{ background: "rgba(8,5,8,0.96)" }}
          >
            <div className="w-full max-w-md p-6 [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,20px_100%,0_calc(100%-20px))]"
              style={{ background: DARK2, border: `2px solid ${PK_BORDER}`, boxShadow: `0 0 60px ${PK_FAINT}` }}>
              <div className="text-[9px] font-mono uppercase tracking-[0.4em] mb-1 text-center" style={{ color: PK_DIM }}>
                ◈ PROTOCOL SELECTION ◈
              </div>
              <h3 className="text-xl font-black uppercase text-white tracking-widest text-center mb-5">
                SELECT GAME MODE
              </h3>

              {/* MATCH MODE TOGGLE */}
              <div className="flex gap-2 mb-5 p-1 [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]"
                style={{ background: "rgba(0,0,0,0.6)", border: `1px solid ${PK_BORDER}` }}>
                <button
                  onClick={() => setMatchMode("GLOBAL")}
                  className={cn("flex-1 py-2 text-[10px] font-black font-mono uppercase tracking-widest transition-all", matchMode === "GLOBAL" ? "text-[#070A10]" : "text-[#94a3b8] hover:text-white")}
                  style={matchMode === "GLOBAL" ? { background: PK, boxShadow: `0 0 15px rgba(0,240,255,0.4)` } : {}}
                >
                  🌐 Global Arena
                </button>
                <button
                  onClick={() => setMatchMode("FRIENDS")}
                  className={cn("flex-1 py-2 text-[10px] font-black font-mono uppercase tracking-widest transition-all", matchMode === "FRIENDS" ? "text-black" : "text-[#94a3b8] hover:text-white")}
                  style={matchMode === "FRIENDS" ? { background: "linear-gradient(to right, #f59e0b, #fbbf24)", boxShadow: "0 0 15px rgba(245,158,11,0.5)" } : {}}
                >
                  👥 Friends Only
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                {QUICK_PROTOCOLS.map((p) => {
                  const Icon = p.icon;
                  return (
                    <button
                      key={p.id}
                      onClick={() => handleSelectGame(p.id)}
                      className="flex flex-col items-start p-3.5 transition-all text-left group [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)] hover:opacity-90"
                      style={{ background: "rgba(0,0,0,0.7)", border: `1px solid ${PK_BORDER}` }}
                    >
                      <Icon size={22} className={cn("mb-2 transition-transform group-hover:scale-110", p.color)} />
                      <span className={cn("text-xs font-black uppercase tracking-wider", p.color)}>{p.name}</span>
                      <span className="text-[8px] font-mono text-[#94a3b8] uppercase mt-0.5">{p.tags[0]}</span>
                    </button>
                  );
                })}
              </div>

              <p className="text-[9px] font-mono text-center uppercase tracking-widest" style={{ color: PK_DIM }}>
                Win any match → earn free 50,000 PopCoins on sign-in.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}