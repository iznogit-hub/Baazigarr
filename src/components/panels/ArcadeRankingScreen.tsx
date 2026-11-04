"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, Trophy, Swords, Zap, Coins, Crosshair, 
  Flame, Sparkles, RefreshCw, Star, Play
} from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export interface RankingPlayer {
  rank: number;
  name: string;
  flag: string;
  score: number;
  avatar: string;
  tier: "SS" | "S" | "A" | "B";
}

export const LEADERBOARD_DATA: RankingPlayer[] = [
  { rank: 1, name: "Ryuen", flag: "🇺🇸", score: 87456, avatar: "/agents/agent (1).jpg", tier: "SS" },
  { rank: 2, name: "Wlker", flag: "🇩🇪", score: 84472, avatar: "/agents/agent (2).jpg", tier: "SS" },
  { rank: 3, name: "Berserk300", flag: "🇫🇷", score: 82733, avatar: "/agents/agent (3).jpg", tier: "S" },
  { rank: 4, name: "Player 0009", flag: "🇨🇳", score: 81642, avatar: "/agents/agent (4).jpg", tier: "S" },
  { rank: 5, name: "wintercoming", flag: "🇮🇹", score: 79567, avatar: "/agents/agent (5).jpg", tier: "S" },
  { rank: 6, name: "ShadowKaiser", flag: "🇯🇵", score: 75120, avatar: "/agents/agent (6).jpg", tier: "A" },
  { rank: 7, name: "ApexStriker", flag: "🇬🇧", score: 71800, avatar: "/agents/agent (7).jpg", tier: "A" },
];

interface ArcadeRankingScreenProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchArcadeMatch?: () => void;
}

export function ArcadeRankingScreen({
  isOpen,
  onClose,
  onLaunchArcadeMatch,
}: ArcadeRankingScreenProps) {
  const { play } = useSfx();
  const [selectedWeapon, setSelectedWeapon] = useState<string>("Pistol");
  const [dailyPlayCount, setDailyPlayCount] = useState(3);
  const maxDailyPlays = 7;

  if (!isOpen) return null;

  const handleStartArcade = () => {
    triggerHaptic("win");
    play("win");
    toast.success("ARCADE CLASH INITIALIZING!", {
      description: "Entering Season 1 ranked matchmaking...",
    });
    if (onLaunchArcadeMatch) {
      onLaunchArcadeMatch();
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 select-none font-mono"
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          className="relative w-full max-w-5xl h-[94vh] max-h-[860px] bg-[#0c1017] border-2 border-slate-700 rounded-2xl flex flex-col overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)]"
          style={{
            clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))",
          }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-[#131923] border-b border-slate-800">
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  play("click");
                  onClose();
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-600 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">RETURN</span>
              </button>
              <div>
                <h2 className="text-sm sm:text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
                  <span>ARCADE RANKING</span>
                  <span className="text-slate-500">//</span>
                  <span className="text-[#00F0FF]">SEASON 1</span>
                </h2>
                <div className="text-[10px] text-slate-400">
                  RESETS IN: 23H 59M • TOP 100 QUALIFY FOR SYNDICATE FINALS
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-bold text-[#FCEE0A]">
                <Coins className="w-3.5 h-3.5" />
                <span className="font-black">25,000</span>
              </div>
            </div>
          </div>

          {/* Main Body */}
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
            
            {/* LEFT / CENTER: Leaderboard List */}
            <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-3">
              {/* Season Ranking Reward Banner */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-purple-900/60 to-slate-900 border border-purple-500/40 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 border border-purple-400 flex items-center justify-center text-xl text-purple-300">
                    🏆
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider">
                      SEASON 1 RANKING REWARD
                    </h3>
                    <div className="text-[10px] text-purple-300 font-mono">
                      Top 1-10: 10,000 💎 + SS Champion Crest
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-black uppercase border border-purple-500/30">
                  IN PROGRESS
                </span>
              </div>

              {/* User Standing Sticky Row */}
              <div className="p-3 rounded-xl bg-[#00F0FF]/15 border-2 border-[#00F0FF] flex items-center justify-between shadow-md">
                <div className="flex items-center gap-3">
                  <span className="text-base font-black text-[#00F0FF] w-8">#199</span>
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-[#00F0FF]">
                    <img src="/avatars/tourist.jpg" alt="Kai" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-white uppercase flex items-center gap-1.5">
                      <span>OPERATIVE KAI</span>
                      <span>🇰🇷</span>
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">YOU</div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-black text-[#FCEE0A]">
                  <span>3,524</span>
                  <Trophy className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Top Players Rows */}
              <div className="space-y-2 pt-2">
                {LEADERBOARD_DATA.map((player) => (
                  <div
                    key={player.rank}
                    className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between hover:bg-slate-800/60 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className={cn(
                        "text-xs font-black w-8",
                        player.rank === 1
                          ? "text-[#FCEE0A]"
                          : player.rank === 2
                          ? "text-slate-300"
                          : player.rank === 3
                          ? "text-amber-600"
                          : "text-slate-500"
                      )}>
                        #{player.rank}
                      </span>
                      <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-700">
                        <img src={player.avatar} alt={player.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-white uppercase">
                          {player.name}
                        </span>
                        <span className="text-xs">{player.flag}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-mono font-black text-amber-400">
                      <span>{player.score.toLocaleString()}</span>
                      <Trophy className="w-3.5 h-3.5" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT SIDE: Match Preparation Deck */}
            <div className="w-full lg:w-[340px] bg-[#0c1017] border-t lg:border-t-0 lg:border-r border-slate-800 p-5 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Daily Play Bonus */}
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-bold uppercase">DAILY PLAY BONUS:</span>
                    <span className="text-[#00F0FF] font-black">+200% EXP</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                      <div
                        className="h-full bg-gradient-to-r from-[#00F0FF] to-emerald-400"
                        style={{ width: `${(dailyPlayCount / maxDailyPlays) * 100}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 font-bold">
                      {dailyPlayCount}/{maxDailyPlays}
                    </span>
                  </div>
                </div>

                {/* Recommended Weapon */}
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                    RECOMMENDED WEAPON
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-black text-white uppercase">Heavy Pistol 9mm</h4>
                      <div className="text-[10px] text-[#FCEE0A] font-mono">+35% Close Range Crit</div>
                    </div>
                    <div className="text-3xl">🔫</div>
                  </div>
                </div>

                {/* Active Fighter Selection */}
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-[#FF2A4D]/40 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden border border-[#FF2A4D]">
                      <img src="/avatars/tourist.jpg" alt="Kai" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="px-1.5 py-0.2 rounded bg-[#FF2A4D]/20 text-[#FF2A4D] font-black text-[9px]">
                          SS
                        </span>
                        <span className="text-xs font-black text-white uppercase">KAI</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">84,200 CP</div>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">READY</span>
                </div>
              </div>

              {/* Start Arcade Button */}
              <div className="pt-4 border-t border-slate-800">
                <button
                  onClick={handleStartArcade}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#FF2A4D] to-red-600 text-white font-black text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(255,42,77,0.5)] hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>START ARCADE (180 🪙)</span>
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
