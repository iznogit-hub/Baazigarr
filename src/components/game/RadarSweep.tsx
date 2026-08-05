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

const QUICK_PROTOCOLS = [
  { id: "TEEN_PATTI", name: "Teen Patti", icon: Swords, color: "text-[#ffb185]", tags: ["BLIND BETS"] },
  { id: "BLACKJACK", name: "Blackjack", icon: Spade, color: "text-indigo-400", tags: ["RACE TO 21"] },
  { id: "POKER", name: "Texas Hold'em", icon: Crown, color: "text-yellow-400", tags: ["HIGH STAKES"] },
  { id: "HI_LO", name: "Hi-Lo Arcade", icon: Flame, color: "text-pink-400", tags: ["RAPID FIRE"] },
  { id: "ANDAR_BAHAR", name: "Andar Bahar", icon: Gamepad2, color: "text-emerald-400", tags: ["50/50 ODDS"] },
  { id: "RUMMY", name: "Indian Rummy", icon: Sparkles, color: "text-purple-400", tags: ["SEQUENCES"] },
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

  // Scanner interval
  useEffect(() => {
    play("hover");
    triggerHaptic("heavy");

    const interval = setInterval(() => {
      setScanProgress((prev) => Math.min(100, prev + 5));
      setPingMs(Math.floor(14 + Math.random() * 12));
    }, 100);

    return () => clearInterval(interval);
  }, [play]);

  // Side-effect for completion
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
    <div className="fixed inset-0 z-[200] bg-[#02010a] flex flex-col items-center justify-between p-6 overflow-hidden font-mono select-none text-white">
      
      {/* Ambient Carnival Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full blur-[140px]" style={{ background: "rgba(168,85,247,0.12)" }} />
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full blur-[100px]" style={{ background: "rgba(236,72,153,0.10)" }} />
        <div className="absolute top-0 left-0 w-[300px] h-[300px] rounded-full blur-[100px]" style={{ background: "rgba(6,182,212,0.08)" }} />
      </div>

      {/* Background Grid */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: "linear-gradient(rgba(168,85,247,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.03) 1px, transparent 1px)",
        backgroundSize: "48px 48px"
      }} />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(circle at center, transparent 30%, #02010a 90%)"
      }} />

      {/* TOP STATUS BAR */}
      <div className="relative z-10 w-full max-w-xl flex justify-between items-center pt-4 border-b border-purple-500/20 pb-4">
        <div className="flex items-center gap-2 text-purple-400">
          <Radio size={16} className="animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">
            SYNDICATE UPLINK // 142.80 MHZ
          </span>
        </div>
        <div className="flex items-center gap-3 text-[10px]">
          <span className="text-emerald-400 flex items-center gap-1.5">
            <Activity size={12} /> {pingMs}ms
          </span>
          <span className="text-purple-400/60 font-mono">LIVE</span>
        </div>
      </div>

      {/* CENTER RADAR DISH & SCANNER */}
      <div className="relative z-10 flex flex-col items-center my-auto">
        <div className="text-center mb-6">
          <div className="text-[9px] uppercase tracking-[0.4em] mb-2 font-mono" style={{ color: "rgba(168,85,247,0.6)" }}>
            ◈ TARGET IDENTIFICATION IN PROGRESS ◈
          </div>
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-widest font-orbitron" style={{
            background: "linear-gradient(135deg, #a855f7 0%, #06b6d4 50%, #f59e0b 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }}>
            <HackerText text={`LOCKING // ${opponentName}`} speed={25} />
          </h2>
        </div>

        {/* RADAR CIRCLE */}
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-purple-500/30 flex items-center justify-center bg-black/50 backdrop-blur-md shadow-[0_0_60px_rgba(168,85,247,0.15),inset_0_0_60px_rgba(168,85,247,0.05)]">
          
          {/* Concentric Rings */}
          <div className="absolute inset-0 rounded-full border border-purple-500/20 animate-ping" style={{ animationDuration: "2.5s" }} />
          <div className="absolute inset-6 rounded-full border border-purple-400/15" />
          <div className="absolute inset-12 rounded-full border border-pink-500/15" />
          <div className="absolute inset-20 rounded-full border border-cyan-500/10" />

          {/* Crosshairs */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-px" style={{ background: "linear-gradient(to right, transparent, rgba(168,85,247,0.4), transparent)" }} />
            <div className="h-full w-px absolute" style={{ background: "linear-gradient(to bottom, transparent, rgba(168,85,247,0.4), transparent)" }} />
          </div>

          {/* Sweeping Carnival Beam */}
          <div className="absolute inset-0 rounded-full overflow-hidden">
            <div className="absolute top-1/2 left-1/2 w-40 h-40 origin-top-left animate-[spin_1.8s_linear_infinite]" style={{
              background: "linear-gradient(135deg, rgba(168,85,247,0.5), rgba(236,72,153,0.2), transparent)"
            }} />
          </div>

          {/* Target Blip Ping - Gold */}
          <motion.div 
            animate={{ scale: [1, 1.6, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="absolute top-14 right-16 w-5 h-5 bg-yellow-400 rounded-full border-2 border-white z-30"
            style={{ boxShadow: "0 0 20px rgba(253,224,71,1)" }}
          />

          {/* Secondary Blip - Pink */}
          <motion.div 
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.9, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }}
            className="absolute bottom-12 left-12 w-3 h-3 bg-pink-400 rounded-full z-30"
            style={{ boxShadow: "0 0 12px rgba(236,72,153,1)" }}
          />

          {/* Center Crosshair Icon */}
          <div className="bg-[#02010a] p-4 rounded-full border-2 border-purple-500/60 z-20 relative" style={{ boxShadow: "0 0 40px rgba(168,85,247,0.7)" }}>
            <Crosshair size={36} className="text-purple-400 animate-spin" style={{ animationDuration: "8s" }} />
          </div>
        </div>

        {/* SCAN PROGRESS BAR */}
        <div className="mt-6 w-64 sm:w-80">
          <div className="flex justify-between text-[9px] font-mono uppercase tracking-widest mb-1.5">
            <span style={{ color: "rgba(168,85,247,0.6)" }}>SCANNING NETWORK</span>
            <span className="text-yellow-400 font-bold">{scanProgress}%</span>
          </div>
          <div className="h-1.5 overflow-hidden" style={{ background: "rgba(88,28,135,0.3)", border: "1px solid rgba(168,85,247,0.2)" }}>
            <motion.div
              className="h-full"
              style={{
                width: `${scanProgress}%`,
                background: "linear-gradient(to right, #a855f7, #ec4899, #06b6d4)",
                boxShadow: "0 0 8px rgba(168,85,247,0.8)"
              }}
              transition={{ ease: "linear" }}
            />
          </div>
        </div>

        {/* TARGET SPECIFICATIONS HUD */}
        <div className="mt-4 grid grid-cols-2 gap-4 max-w-sm w-full p-3 text-[10px] font-mono [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]" style={{ background: "rgba(88,28,135,0.2)", border: "1px solid rgba(168,85,247,0.3)" }}>
          <div>
            <span className="block mb-0.5" style={{ color: "rgba(168,85,247,0.6)" }}>GAME PROTOCOL</span>
            <span className="text-cyan-400 font-bold font-orbitron">{protocol.replace(/_/g, " ")}</span>
          </div>
          <div>
            <span className="block mb-0.5" style={{ color: "rgba(168,85,247,0.6)" }}>WAGER POT</span>
            <span className="text-yellow-400 font-bold">{potTotal.toLocaleString()} POPS</span>
          </div>
        </div>
      </div>

      {/* BOTTOM BYPASS BUTTON */}
      <div className="relative z-10 w-full max-w-sm pb-4">
        <Button
          onClick={handleSkip}
          variant="outline"
          className="w-full h-11 border-purple-500/40 text-purple-300 hover:border-purple-400 hover:text-white"
        >
          <FastForward size={14} className="mr-2" /> BYPASS SCANNER
        </Button>
      </div>

      {/* GAME SELECTOR MODAL */}
      <AnimatePresence>
        {showGameSelector && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-[250] backdrop-blur-xl flex flex-col items-center justify-center p-6"
            style={{ background: "rgba(2,1,10,0.96)" }}
          >
            <div className="w-full max-w-md p-6 [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,20px_100%,0_calc(100%-20px))]" style={{ background: "#0a0718", border: "2px solid rgba(168,85,247,0.5)", boxShadow: "0 0 60px rgba(168,85,247,0.3)" }}>
              <div className="text-[9px] font-mono text-purple-400 uppercase tracking-[0.4em] mb-1 text-center">
                ◈ PROTOCOL SELECTION ◈
              </div>
              <h3 className="text-xl font-black uppercase text-white tracking-widest text-center font-orbitron mb-5">
                SELECT GAME MODE
              </h3>

              {/* MATCH MODE TOGGLE */}
              <div className="flex gap-2 mb-5 p-1 [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]" style={{ background: "rgba(0,0,0,0.6)", border: "1px solid rgba(168,85,247,0.2)" }}>
                <button
                  onClick={() => setMatchMode("GLOBAL")}
                  className={cn(
                    "flex-1 py-2 text-[10px] font-black font-mono uppercase tracking-widest transition-all",
                    matchMode === "GLOBAL"
                      ? "text-white"
                      : "text-neutral-400 hover:text-white"
                  )}
                  style={matchMode === "GLOBAL" ? {
                    background: "linear-gradient(to right, #9333ea, #db2777)",
                    boxShadow: "0 0 15px rgba(168,85,247,0.4)"
                  } : {}}
                >
                  🌐 Global Arena
                </button>
                <button
                  onClick={() => setMatchMode("FRIENDS")}
                  className={cn(
                    "flex-1 py-2 text-[10px] font-black font-mono uppercase tracking-widest transition-all",
                    matchMode === "FRIENDS"
                      ? "text-black"
                      : "text-neutral-400 hover:text-white"
                  )}
                  style={matchMode === "FRIENDS" ? {
                    background: "linear-gradient(to right, #f59e0b, #fbbf24)",
                    boxShadow: "0 0 15px rgba(245,158,11,0.5)"
                  } : {}}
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
                      className="flex flex-col items-start p-3.5 transition-all text-left group [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]"
                      style={{ background: "rgba(0,0,0,0.7)", border: "1px solid rgba(168,85,247,0.2)" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.border = "1px solid rgba(168,85,247,0.6)"; (e.currentTarget as HTMLButtonElement).style.background = "rgba(88,28,135,0.3)"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.border = "1px solid rgba(168,85,247,0.2)"; (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,0,0,0.7)"; }}
                    >
                      <Icon size={22} className={cn("mb-2 transition-transform group-hover:scale-110", p.color)} />
                      <span className={cn("text-xs font-black uppercase tracking-wider font-orbitron", p.color)}>
                        {p.name}
                      </span>
                      <span className="text-[8px] font-mono text-neutral-500 uppercase mt-0.5">
                        {p.tags[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-[9px] font-mono text-center uppercase tracking-widest" style={{ color: "rgba(168,85,247,0.5)" }}>
                Win any match → earn free 50,000 PopCoins on sign-in.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}