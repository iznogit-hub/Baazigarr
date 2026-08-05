"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Crosshair, Swords, Skull, ShieldAlert, Instagram, Flame, 
  Crown, Search, Filter, Zap, Target, ArrowRight, Coins,
  CheckCircle2, Sparkles, AlertTriangle
} from "lucide-react";
import { useAuth } from "@/lib/context/auth-context";
import { useGameStore } from "@/store/gameStore";
import { IGRouter } from "@/lib/ig-router";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";

import { Background } from "@/components/ui/background";
import { HackerText } from "@/components/ui/hacker-text";
import { MagneticWrapper } from "@/components/ui/magnetic-wrapper";
import { Ping } from "@/components/ui/ping";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import DramaContracts from "@/components/game/DramaContracts";

interface TargetOperative {
  id: number;
  name: string;
  codename: string;
  handle: string;
  bounty: number;
  tier: "KINGPIN" | "BOSS" | "HUSTLER";
  protocol: string;
  protocolName: string;
  threatLevel: "EXTREME" | "HIGH" | "MEDIUM";
  status: "WANTED" | "MOST WANTED" | "HUNTED";
  location: string;
  winRate: string;
  avatarBg: string;
}

const BOUNTY_ROSTER: TargetOperative[] = [
  {
    id: 10,
    name: "Kaelen Voss",
    codename: "VIPER VEX",
    handle: "viper_vex",
    bounty: 250000,
    tier: "KINGPIN",
    protocol: "TEEN_PATTI",
    protocolName: "Teen Patti",
    threatLevel: "EXTREME",
    status: "MOST WANTED",
    location: "Sector 01 // High Roller Lounge",
    winRate: "78%",
    avatarBg: "from-red-600 to-amber-600"
  },
  {
    id: 20,
    name: "Seraphina Rex",
    codename: "SOVEREIGN SCAR",
    handle: "sovereign_scar",
    bounty: 180000,
    tier: "KINGPIN",
    protocol: "POKER",
    protocolName: "Texas Hold'em",
    threatLevel: "EXTREME",
    status: "MOST WANTED",
    location: "Sector 02 // Executive Suite",
    winRate: "74%",
    avatarBg: "from-purple-600 to-pink-600"
  },
  {
    id: 7,
    name: "Dante Drake",
    codename: "PHANTOM KAI",
    handle: "phantom_kai",
    bounty: 95000,
    tier: "BOSS",
    protocol: "BLACKJACK",
    protocolName: "Blackjack",
    threatLevel: "HIGH",
    status: "WANTED",
    location: "Sector 07 // Neon Alley",
    winRate: "68%",
    avatarBg: "from-cyan-600 to-blue-600"
  },
  {
    id: 14,
    name: "Maya Lin",
    codename: "NEXUS CHROME",
    handle: "nexus_chrome",
    bounty: 75000,
    tier: "BOSS",
    protocol: "HI_LO",
    protocolName: "Hi-Lo Arcade",
    threatLevel: "HIGH",
    status: "WANTED",
    location: "Sector 04 // Cyber Pit",
    winRate: "65%",
    avatarBg: "from-emerald-600 to-teal-600"
  },
  {
    id: 30,
    name: "Viktor Petrov",
    codename: "IRON FIST",
    handle: "iron_fist",
    bounty: 320000,
    tier: "KINGPIN",
    protocol: "ANDAR_BAHAR",
    protocolName: "Andar Bahar",
    threatLevel: "EXTREME",
    status: "MOST WANTED",
    location: "Sector 03 // The Vault",
    winRate: "81%",
    avatarBg: "from-yellow-600 to-orange-600"
  },
  {
    id: 5,
    name: "Zoe Sterling",
    codename: "SILENT BLADE",
    handle: "silent_blade",
    bounty: 45000,
    tier: "HUSTLER",
    protocol: "CALL_BREAK",
    protocolName: "Call Break",
    threatLevel: "MEDIUM",
    status: "HUNTED",
    location: "Sector 05 // Slum Docks",
    winRate: "59%",
    avatarBg: "from-indigo-600 to-violet-600"
  },
  {
    id: 40,
    name: "Helena Frost",
    codename: "ICE QUEEN",
    handle: "ice_queen",
    bounty: 400000,
    tier: "KINGPIN",
    protocol: "RUMMY",
    protocolName: "Indian Rummy",
    threatLevel: "EXTREME",
    status: "MOST WANTED",
    location: "Sector 09 // Penthouse Arena",
    winRate: "85%",
    avatarBg: "from-[#ffb185] to-rose-600"
  },
  {
    id: 12,
    name: "Rocco Vance",
    codename: "GHOST DOG",
    handle: "ghost_dog",
    bounty: 60000,
    tier: "BOSS",
    protocol: "BLUFF",
    protocolName: "Bluff (Cheat)",
    threatLevel: "HIGH",
    status: "WANTED",
    location: "Sector 06 // Backroom Den",
    winRate: "62%",
    avatarBg: "from-fuchsia-600 to-pink-600"
  }
];

const INITIAL_CONTRACTS = [
  {
    id: "c1",
    title: "SYNDICATE ELIMINATION",
    description: "Take down 3 Bosses in High-Stakes Teen Patti",
    progress: 2,
    target: 3,
    reward: "50,000 PopCoins + Kingpin Warrant",
    completed: false
  },
  {
    id: "c2",
    title: "GRUDGE MASTER",
    description: "Issue 2 Instagram Warrants and claim victory",
    progress: 1,
    target: 2,
    reward: "25,000 PopCoins + Syndicate Title",
    completed: false
  },
  {
    id: "c3",
    title: "BLACKJACK SWEEP",
    description: "Win 5 consecutive Blackjack hands against target operatives",
    progress: 5,
    target: 5,
    reward: "100,000 PopCoins",
    completed: true
  }
];

export default function HitList() {
  const router = useRouter();
  const { play } = useSfx();
  const { userData } = useAuth() as any;
  const store = useGameStore((state: any) => state) as any;
  const { startBotMatch, setMatchup, setViewState } = store;

  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"ALL" | "KINGPIN" | "GRUDGE" | "CONTRACTS">("ALL");
  const [targetIG, setTargetIG] = useState("");
  const [igWager, setIgWager] = useState(10000);
  const [contracts] = useState(INITIAL_CONTRACTS);

  const tokens = userData?.wallet?.popCoins ?? userData?.wallet?.credits ?? 50000;

  const filteredTargets = BOUNTY_ROSTER.filter((t) => {
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.codename.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.handle.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (activeTab === "KINGPIN") return t.tier === "KINGPIN";
    return true;
  });

  const handleEngageTarget = (target: TargetOperative) => {
    play("click");
    triggerHaptic("heavy");
    if (startBotMatch) {
      startBotMatch(target.id, target.protocol);
    } else if (setMatchup) {
      setMatchup({
        opponentId: `agent_${target.id}`,
        opponentName: target.name,
        protocol: target.protocol,
      });
      setViewState("MATCHMAKING");
    }
    router.push("/");
  };

  const handleDispatchIGWarrant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetIG.trim()) return;

    play("click");
    triggerHaptic("win");

    const inviteLink = IGRouter.generateInviteLink(`grudge_${Date.now()}`);
    IGRouter.triggerNativeDMSheet(targetIG, inviteLink);
    setTargetIG("");
  };

  return (
    <div className="relative flex flex-col w-full h-full min-h-[calc(100dvh-160px)] animate-in fade-in duration-500 text-white">
      <Background />

      {/* TOP CALLOUT TICKER */}
      <div className="w-full max-w-6xl mx-auto mb-4 shrink-0 bg-red-950/40 backdrop-blur-xl border-2 border-red-500/30 p-2.5 flex items-center gap-3 overflow-hidden shadow-[0_0_25px_rgba(239,68,68,0.2)] [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]">
        <div className="bg-red-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 flex items-center gap-2 shrink-0 [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)] shadow-[0_0_10px_rgba(239,68,68,0.5)]">
          <Crosshair size={14} className="animate-spin" /> HIT LIST ACTIVE
        </div>
        <div className="text-[10px] font-mono text-red-400 uppercase tracking-widest whitespace-nowrap animate-[marquee_20s_linear_infinite]">
          <HackerText text="SYNDICATE WARRANTS OPEN // TOTAL ACTIVE BOUNTY POOL: 1,750,000 POPCOINS // ENGAGE HIGH-VALUE TARGETS OR DISPATCH DIRECT IG GRUDGES..." />
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="w-full max-w-6xl mx-auto flex-1 flex flex-col gap-6 relative z-10 pb-12">
        
        {/* HERO HUD BANNER */}
        <div className="relative bg-black/80 backdrop-blur-xl border-2 border-red-500/40 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_40px_rgba(239,68,68,0.15)] [clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,24px_100%,0_calc(100%-24px))]">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-red-950/80 border-2 border-red-500 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(239,68,68,0.4)] [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]">
              <Skull size={32} className="text-red-500 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-red-500">
                  TACTICAL BOUNTY CENTER
                </span>
                <Badge variant="outline" className="border-red-500/50 text-red-400 text-[9px] font-mono">
                  LIVE WARRANTS
                </Badge>
              </div>
              <h1 className="text-2xl md:text-3xl font-black uppercase tracking-wider font-orbitron text-white">
                SYNDICATE <span className="text-red-500">HIT LIST</span>
              </h1>
              <p className="text-xs text-neutral-400 font-mono mt-1">
                Select a target operative to claim wagers, or dispatch custom Instagram warrants to challenge rival hustlers.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-red-950/30 border border-red-500/30 p-4 rounded-none w-full md:w-auto justify-between md:justify-end">
            <div>
              <div className="text-[9px] font-mono uppercase tracking-widest text-neutral-400">YOUR LIQUIDITY</div>
              <div className="text-lg font-black font-mono text-yellow-400 flex items-center gap-1.5">
                <Coins size={16} /> {tokens.toLocaleString()} <span className="text-[10px] text-yellow-500 font-normal">POPS</span>
              </div>
            </div>
            <div className="h-8 w-px bg-red-500/20" />
            <div>
              <div className="text-[9px] font-mono uppercase tracking-widest text-neutral-400">BOUNTY RANK</div>
              <div className="text-lg font-black font-mono text-cyan-400 flex items-center gap-1">
                <Crown size={16} /> HUSTLER #12
              </div>
            </div>
          </div>
        </div>

        {/* TABS & SEARCH BAR */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* TAB BUTTONS */}
          <div className="flex items-center gap-2 bg-black/60 border border-white/10 p-1.5 w-full sm:w-auto">
            <button
              onClick={() => setActiveTab("ALL")}
              className={cn(
                "px-4 py-2 text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2",
                activeTab === "ALL" 
                  ? "bg-red-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]" 
                  : "text-neutral-400 hover:text-white hover:bg-white/5"
              )}
            >
              <Target size={14} /> All Bounties ({BOUNTY_ROSTER.length})
            </button>
            <button
              onClick={() => setActiveTab("KINGPIN")}
              className={cn(
                "px-4 py-2 text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2",
                activeTab === "KINGPIN" 
                  ? "bg-amber-500 text-black font-extrabold shadow-[0_0_15px_rgba(245,158,11,0.4)]" 
                  : "text-neutral-400 hover:text-white hover:bg-white/5"
              )}
            >
              <Crown size={14} /> Kingpins
            </button>
            <button
              onClick={() => setActiveTab("GRUDGE")}
              className={cn(
                "px-4 py-2 text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2",
                activeTab === "GRUDGE" 
                  ? "bg-pink-600 text-white shadow-[0_0_15px_rgba(219,39,119,0.4)]" 
                  : "text-neutral-400 hover:text-white hover:bg-white/5"
              )}
            >
              <Instagram size={14} /> IG Grudges
            </button>
            <button
              onClick={() => setActiveTab("CONTRACTS")}
              className={cn(
                "px-4 py-2 text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2",
                activeTab === "CONTRACTS" 
                  ? "bg-cyan-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]" 
                  : "text-neutral-400 hover:text-white hover:bg-white/5"
              )}
            >
              <Zap size={14} /> Contracts
            </button>
          </div>

          {/* SEARCH INPUT */}
          {activeTab !== "CONTRACTS" && activeTab !== "GRUDGE" && (
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={14} />
              <Input
                type="text"
                placeholder="SEARCH OPERATIVE OR HANDLE..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-black/80 border-white/10 text-xs font-mono placeholder:text-neutral-600 focus:border-red-500 rounded-none"
              />
            </div>
          )}
        </div>

        {/* TAB CONTENTS */}
        {activeTab === "GRUDGE" ? (
          /* INSTAGRAM GRUDGE WARRANT DISPATCHER */
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-black/80 backdrop-blur-xl border-2 border-pink-500/40 p-6 md:p-8 relative shadow-[0_0_30px_rgba(219,39,119,0.15)] [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-pink-950 border border-pink-500 flex items-center justify-center">
                <Instagram size={20} className="text-pink-400" />
              </div>
              <div>
                <h2 className="text-lg font-black uppercase tracking-wider text-white">INSTAGRAM GRUDGE WARRANT</h2>
                <p className="text-xs text-neutral-400 font-mono">Dispatch direct wagers to rival Instagram handles. Winners take the entire pot.</p>
              </div>
            </div>

            <form onSubmit={handleDispatchIGWarrant} className="space-y-6 max-w-xl">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-pink-400 mb-2">
                  TARGET INSTAGRAM HANDLE
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-500 font-mono font-bold">@</span>
                  <Input
                    type="text"
                    required
                    placeholder="rival_handle"
                    value={targetIG}
                    onChange={(e) => setTargetIG(e.target.value)}
                    className="pl-8 bg-black/90 border-pink-500/30 text-white font-mono text-sm focus:border-pink-500 rounded-none h-12"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-pink-400">
                    WAGER STAKE AMOUNT
                  </label>
                  <span className="text-sm font-mono font-black text-yellow-400">
                    {igWager.toLocaleString()} PopCoins
                  </span>
                </div>
                <input
                  type="range"
                  min={1000}
                  max={500000}
                  step={5000}
                  value={igWager}
                  onChange={(e) => setIgWager(Number(e.target.value))}
                  className="w-full accent-pink-500 bg-neutral-900 cursor-pointer h-2 rounded-none"
                />
                <div className="flex justify-between text-[9px] font-mono text-neutral-500 mt-1">
                  <span>1,000 POPS</span>
                  <span>250,000 POPS</span>
                  <span>500,000 POPS</span>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-pink-600 hover:bg-pink-500 text-white font-black uppercase tracking-widest shadow-[0_0_20px_rgba(219,39,119,0.4)] rounded-none"
              >
                <Instagram size={16} className="mr-2" /> DISPATCH INSTAGRAM WARRANT
              </Button>
            </form>
          </motion.div>
        ) : activeTab === "CONTRACTS" ? (
          /* DRAMA CONTRACTS SECTION */
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-black/80 backdrop-blur-xl border-2 border-cyan-500/30 p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-cyan-950 border border-cyan-500 flex items-center justify-center">
                <Zap size={20} className="text-cyan-400" />
              </div>
              <div>
                <h2 className="text-lg font-black uppercase tracking-wider text-white">ACTIVE SYNDICATE CONTRACTS</h2>
                <p className="text-xs text-neutral-400 font-mono">Complete bounty objectives in live games to earn major PopCoin rewards.</p>
              </div>
            </div>

            <DramaContracts contracts={contracts} loading={false} />
          </motion.div>
        ) : (
          /* TARGET BOUNTY GRID */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredTargets.map((target) => (
                <motion.div
                  key={target.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group relative bg-black/80 backdrop-blur-md border border-red-500/30 hover:border-red-500 p-5 flex flex-col justify-between transition-all duration-300 shadow-lg hover:shadow-[0_0_25px_rgba(239,68,68,0.25)] [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)]"
                >
                  {/* CARD HEADER BADGES */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={cn(
                      "text-[9px] font-black uppercase tracking-widest px-2 py-0.5 border",
                      target.tier === "KINGPIN" 
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/40" 
                        : target.tier === "BOSS"
                        ? "bg-purple-500/10 text-purple-400 border-purple-500/40"
                        : "bg-cyan-500/10 text-cyan-400 border-cyan-500/40"
                    )}>
                      {target.tier}
                    </span>

                    <span className="text-[9px] font-mono uppercase tracking-widest text-red-500 flex items-center gap-1 font-bold">
                      <Flame size={10} /> {target.status}
                    </span>
                  </div>

                  {/* TARGET AVATAR & NAME */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={cn(
                      "w-12 h-12 rounded-none border border-white/20 bg-gradient-to-br flex items-center justify-center text-white font-black font-orbitron text-lg shrink-0 shadow-inner",
                      target.avatarBg
                    )}>
                      {target.name[0]}
                    </div>
                    <div className="overflow-hidden">
                      <h3 className="text-sm font-black uppercase tracking-wide text-white truncate font-orbitron">
                        {target.codename}
                      </h3>
                      <p className="text-[10px] text-neutral-400 font-mono truncate">
                        @{target.handle}
                      </p>
                    </div>
                  </div>

                  {/* STATS & REWARD INFO */}
                  <div className="space-y-2 mb-5 bg-neutral-950/80 p-3 border border-white/5">
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-neutral-500">BOUNTY STAKE:</span>
                      <span className="text-yellow-400 font-bold flex items-center gap-1">
                        <Coins size={11} /> {target.bounty.toLocaleString()}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-neutral-500">WEAPON:</span>
                      <span className="text-cyan-400 font-bold">{target.protocolName}</span>
                    </div>

                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-neutral-500">WIN RATE:</span>
                      <span className="text-emerald-400 font-bold">{target.winRate}</span>
                    </div>
                  </div>

                  {/* ENGAGE BUTTON */}
                  <MagneticWrapper>
                    <Button
                      onClick={() => handleEngageTarget(target)}
                      className="w-full bg-red-600 hover:bg-red-500 text-white font-black text-xs uppercase tracking-widest h-10 rounded-none shadow-[0_0_15px_rgba(239,68,68,0.3)] flex items-center justify-center gap-2 group-hover:scale-[1.02] transition-transform"
                    >
                      <Crosshair size={14} /> ENGAGE TARGET
                    </Button>
                  </MagneticWrapper>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

      </div>
    </div>
  );
}
