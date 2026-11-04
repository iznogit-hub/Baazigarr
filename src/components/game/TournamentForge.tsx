"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/store/gameStore";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { 
  Swords, Crown, Flame, Zap, Trophy, ShieldAlert, 
  Users, MapPin, Sparkles, ArrowRight, Activity
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const GLOBAL_RAID_BOSSES = [
  { id: "azazel", name: "Sultan Azazel", location: "Dubai Skyscraper Spire", hp: "1,000,000,000 HP", reward: "5,000,000 🪙 + Apex Title", img: "/agents/agent (41).jpg", threat: "WORLD BOSS", active: true },
  { id: "vance", name: "Archon Vance", location: "New York Shadow District", hp: "500,000,000 HP", reward: "2,500,000 🪙 + Wall Street Relic", img: "/agents/agent (31).jpg", threat: "SPECIAL GRADE", active: true },
  { id: "shogun", name: "Shogun Ryu", location: "Neo-Tokyo Akihabara Hub", hp: "250,000,000 HP", reward: "1,200,000 🪙 + Glitch Katana", img: "/agents/agent (11).jpg", threat: "ARCH-SHOGUN", active: true },
  { id: "blackwood", name: "Lord Blackwood", location: "London Underground Arcana", hp: "150,000,000 HP", reward: "800,000 🪙 + Soulbound Seal", img: "/agents/agent (21).jpg", threat: "GRADE 1", active: false },
];

export default function TournamentForge() {
  const router = useRouter();
  const { play } = useSfx();
  const startBotMatch = useGameStore((state) => state.startBotMatch);

  const [selectedBoss, setSelectedBoss] = useState(GLOBAL_RAID_BOSSES[0]);
  const [raidSquadSize, setRaidSquadSize] = useState<"SOLO" | "3v3" | "FANDOM_50">("3v3");
  const [isDeploying, setIsDeploying] = useState(false);

  const handleLaunchRaid = () => {
    triggerHaptic("win");
    play("win");
    setIsDeploying(true);

    if (startBotMatch) {
      startBotMatch(41, "SHOWDOWN");
    }

    setTimeout(() => {
      router.push("/demon-idol");
    }, 400);
  };

  return (
    <div className="w-full flex-1 flex flex-col p-3 sm:p-6 max-w-5xl mx-auto min-h-full text-foreground select-none">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5 border-b-2 border-black pb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 bg-[#FF2A4D] text-white font-mono font-black text-[9px] uppercase border border-black shadow-[1px_1px_0px_#000]">
              WORLD TOURS
            </span>
            <span className="text-[9px] font-mono text-[#FCEE0A] uppercase tracking-wider">
              WEEKEND RAID EVENT // 1 TRILLION HP POOL
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-mono font-black uppercase text-white tracking-tight">
            APEX WORLD TOURS & RAIDS
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[9px] font-mono text-[#00F0FF] uppercase flex items-center gap-1.5 bg-[#14161F] border border-black px-3 py-1.5 shadow-[2px_2px_0px_#000]">
            <Activity size={12} className="text-[#39FF14] animate-spin" />
            GLOBAL FANDOM DAMAGE POOL: ACTIVE
          </span>
        </div>
      </div>

      {/* RAID BOSS SHOWCASE CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {GLOBAL_RAID_BOSSES.map((boss) => (
          <div
            key={boss.id}
            onClick={() => {
              triggerHaptic("tap");
              setSelectedBoss(boss);
            }}
            className={`p-4 bg-[#10121A] border-2 cursor-pointer transition-all flex items-start gap-4 shadow-[3px_3px_0px_#000] ${
              selectedBoss.id === boss.id 
                ? "border-[#FCEE0A] shadow-[0_0_15px_rgba(252,238,10,0.3)] bg-[#14161F]" 
                : "border-black hover:border-zinc-600"
            }`}
            style={{ clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))" }}
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-black border-2 border-black overflow-hidden shrink-0 shadow-[2px_2px_0px_#000]">
              <img src={boss.img} alt={boss.name} className="w-full h-full object-cover" />
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[8px] font-mono px-1.5 py-0.2 bg-[#FF2A4D] text-white font-black">
                  {boss.threat}
                </span>
                <span className="text-[8px] font-mono text-zinc-400">
                  {boss.location}
                </span>
              </div>

              <div className="font-mono font-black text-sm text-white">
                {boss.name}
              </div>
              <div className="text-[10px] font-mono text-[#00F0FF] font-bold">
                {boss.hp}
              </div>

              <div className="text-[9px] font-mono text-[#FCEE0A] mt-2 flex items-center gap-1">
                <Trophy size={11} /> {boss.reward}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* RAID FORMATION CONTROLS */}
      <div 
        className="w-full bg-[#10121A] border-2 border-black p-4 sm:p-5 shadow-[4px_4px_0px_#000] flex flex-col md:flex-row items-center justify-between gap-4 mt-auto"
        style={{ clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))" }}
      >
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <span className="text-xs font-mono font-black text-zinc-300 uppercase">
            DEPLOYMENT FORMATION:
          </span>

          <div className="flex items-center gap-1.5 p-1 bg-black border border-zinc-700">
            {[
              { id: "SOLO", label: "SOLO STRIKE" },
              { id: "3v3", label: "3v3 SQUAD PACT" },
              { id: "FANDOM_50", label: "50-HUNTER RAID" },
            ].map((fmt) => (
              <button
                key={fmt.id}
                onClick={() => {
                  triggerHaptic("tap");
                  setRaidSquadSize(fmt.id as any);
                }}
                className={`px-3 py-1 font-mono text-[9px] font-black uppercase transition-all ${
                  raidSquadSize === fmt.id 
                    ? "bg-[#FCEE0A] text-black shadow-[1px_1px_0px_#000]" 
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {fmt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Deploy Raid Trigger */}
        <button
          onClick={handleLaunchRaid}
          disabled={isDeploying}
          className="w-full md:w-auto px-6 py-3 bg-[#FF2A4D] hover:bg-red-500 text-white border-2 border-black font-mono font-black text-xs uppercase shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
        >
          <Swords size={16} />
          <span>DEPLOY WORLD RAID // {selectedBoss.name}</span>
          <ArrowRight size={16} />
        </button>
      </div>

    </div>
  );
}
