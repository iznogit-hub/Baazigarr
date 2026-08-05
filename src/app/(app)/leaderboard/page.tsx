"use client";

import React, { useState, useEffect } from "react";
import { collection, query, orderBy, limit, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Trophy, Crown, Flame, Swords, Shield, Zap, TrendingUp, Sparkles } from "lucide-react";
import { HackerText } from "@/components/ui/hacker-text";
import { useAuth } from "@/lib/context/auth-context";
import { triggerHaptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";

const DEFAULT_OPERATIVES = [
  { rank: 1, handle: "Viper_09", title: "Cartel Sovereign", bounty: 485000, streak: 14, avatar: "/avatars/1.jpg", tier: "SOVEREIGN" },
  { rank: 2, handle: "ZeroTrace", title: "Shadow High Roller", bounty: 342000, streak: 9, avatar: "/avatars/2.jpg", tier: "KINGPIN" },
  { rank: 3, handle: "Scarface_IN", title: "Mumbai Kingpin", bounty: 298500, streak: 11, avatar: "/avatars/3.jpg", tier: "KINGPIN" },
  { rank: 4, handle: "Ghost_Operative", title: "Cyber Syndicate", bounty: 215000, streak: 7, avatar: "/avatars/4.jpg", tier: "BOSS" },
  { rank: 5, handle: "Neon_Assassin", title: "Underworld Enforcer", bounty: 189000, streak: 6, avatar: "/avatars/5.jpg", tier: "BOSS" },
];

export default function LeaderboardPage() {
  const { userData } = useAuth() as any;
  const [activeTab, setActiveTab] = useState<"global" | "weekly" | "grudge">("global");
  const [liveOperatives, setLiveOperatives] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // === REAL-TIME FIRESTORE LEADERBOARD LISTENER ===
  useEffect(() => {
    const usersRef = collection(db, "users");
    const q = query(usersRef, limit(25));

    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const usersList: any[] = [];
        snap.forEach((docSnap) => {
          const data = docSnap.data();
          usersList.push({
            id: docSnap.id,
            handle: data.username || data.handle || "GHOST_OPERATIVE",
            bounty: data.wallet?.popCoins || 50000,
            tier: (data.membership?.tier || "RECRUIT").toUpperCase(),
            title: data.brandData?.name ? `${data.brandData.name} Operative` : "Syndicate Operative",
            avatar: data.avatar || "/avatars/tourist.jpg",
            deployments: data.reputation?.successfulDeployments || 0,
            streak: Math.max(1, Math.floor((data.reputation?.successfulDeployments || 0) / 2)),
          });
        });

        // Sort descending by PopCoin bankroll
        usersList.sort((a, b) => b.bounty - a.bounty);

        const rankedList = usersList.map((op, idx) => ({
          ...op,
          rank: idx + 1,
        }));

        setLiveOperatives(rankedList);
        setLoading(false);
      },
      (error) => {
        console.log("Leaderboard snapshot notice:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const displayList = liveOperatives.length > 0 ? liveOperatives : DEFAULT_OPERATIVES;

  const userCoins = userData?.wallet?.popCoins ?? 50000;
  const userHandle = userData?.username || userData?.handle || "Ghost_Operative";
  const userRankIndex = displayList.findIndex(
    (op) => op.id === userData?.uid || op.handle?.toLowerCase() === userHandle.toLowerCase()
  );
  const userRank = userRankIndex !== -1 ? userRankIndex + 1 : 42;

  const handleTabChange = (tab: "global" | "weekly" | "grudge") => {
    triggerHaptic("tap");
    setActiveTab(tab);
  };

  return (
    <div className="w-full flex-1 flex flex-col px-4 md:px-6 max-w-5xl mx-auto min-h-0 text-white select-none py-6">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-amber-950/40 border-2 border-amber-500 flex items-center justify-center text-amber-400 shadow-[0_0_25px_rgba(245,158,11,0.3)] [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]">
            <Trophy size={24} />
          </div>
          <div>
            <div className="text-[10px] font-mono text-amber-400 tracking-[0.3em] uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Live Firestore Ledger
            </div>
            <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-widest text-white font-orbitron">
              <HackerText text="SYNDICATE_LEADERBOARD" />
            </h1>
          </div>
        </div>

        {/* TAB FILTER */}
        <div className="flex bg-black border border-white/10 p-1 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]">
          {(["global", "weekly", "grudge"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={cn(
                "px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all font-orbitron",
                activeTab === tab
                  ? "bg-amber-500 text-black shadow-[0_0_15px_rgba(245,158,11,0.5)] [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]"
                  : "text-neutral-400 hover:text-white"
              )}
            >
              {tab === "global" ? "All-Time" : tab === "weekly" ? "Weekly Bounty" : "Grudge Arena"}
            </button>
          ))}
        </div>
      </div>

      {/* TOP 3 PODIUM */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {displayList.slice(0, 3).map((op, idx) => {
          const isGold = idx === 0;
          const isSilver = idx === 1;
          const borderColor = isGold ? "border-amber-500" : isSilver ? "border-cyan-400" : "border-purple-500";
          const glowColor = isGold ? "shadow-[0_0_30px_rgba(245,158,11,0.3)]" : isSilver ? "shadow-[0_0_30px_rgba(6,182,212,0.3)]" : "shadow-[0_0_30px_rgba(168,85,247,0.3)]";
          const badgeBg = isGold ? "bg-amber-500 text-black" : isSilver ? "bg-cyan-400 text-black" : "bg-purple-500 text-white";

          return (
            <div
              key={op.handle || idx}
              className={`relative bg-[#030306]/90 border-2 ${borderColor} ${glowColor} p-6 flex flex-col items-center text-center [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,16px_100%,0_calc(100%-16px))]`}
            >
              <div className={`absolute top-0 right-0 ${badgeBg} font-mono font-black text-xs px-3 py-1 uppercase tracking-widest [clip-path:polygon(0_0,100%_0,100%_100%,10px_100%)]`}>
                #{op.rank}
              </div>

              <div className={`w-20 h-20 border-2 ${borderColor} mb-3 overflow-hidden [clip-path:polygon(20%_0%,80%_0%,100%_20%,100%_80%,80%_100%,20%_100%,0%_80%,0%_20%)]`}>
                <img src={op.avatar} alt={op.handle} className="w-full h-full object-cover" />
              </div>

              <div className="text-white font-black text-base uppercase tracking-wider mb-0.5 font-orbitron">@{op.handle}</div>
              <div className="text-neutral-400 font-mono text-[10px] uppercase tracking-widest mb-3">{op.title}</div>

              <div className="w-full bg-black/60 border border-white/10 p-2 flex justify-between items-center text-xs font-mono">
                <span className="text-neutral-500">Bankroll:</span>
                <span className="text-amber-400 font-bold">{op.bounty.toLocaleString()} POPS</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* FULL LEADERBOARD TABLE */}
      <div className="w-full bg-[#030306]/95 border border-white/10 p-4 mb-12 shadow-2xl [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]">
        <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-4 pb-2 border-b border-white/10 flex justify-between">
          <span>RANK & OPERATIVE</span>
          <span>STREAK & BANKROLL</span>
        </div>

        <div className="space-y-2">
          {displayList.map((op) => (
            <div
              key={op.handle || op.rank}
              className="flex items-center justify-between p-3 bg-black/40 border border-white/5 hover:border-cyan-500/50 transition-all [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]"
            >
              <div className="flex items-center gap-3">
                <span className="w-6 font-mono font-bold text-xs text-neutral-500">#{op.rank}</span>
                <div className="w-9 h-9 border border-white/20 overflow-hidden shrink-0 [clip-path:polygon(20%_0%,80%_0%,100%_20%,100%_80%,80%_100%,20%_100%,0%_80%,0%_20%)]">
                  <img src={op.avatar} alt={op.handle} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-white font-bold text-xs uppercase tracking-wider font-orbitron">@{op.handle}</div>
                  <div className="text-cyan-500 font-mono text-[9px] uppercase tracking-widest">{op.tier}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-right">
                <div className="hidden sm:flex items-center text-xs font-mono text-orange-400">
                  <Flame size={12} className="mr-1 animate-pulse" /> {op.streak} W
                </div>
                <div className="font-mono text-xs font-bold text-amber-400">
                  {op.bounty.toLocaleString()} <span className="text-[9px] text-neutral-500">POPS</span>
                </div>
              </div>
            </div>
          ))}

          {/* USER SELF RANK BAR */}
          <div className="mt-4 pt-4 border-t border-cyan-500/30 flex items-center justify-between p-3 bg-cyan-950/30 border-2 border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.2)] [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
            <div className="flex items-center gap-3">
              <span className="font-mono font-black text-xs text-cyan-400 font-orbitron">YOUR RANK: #{userRank}</span>
              <div className="text-white font-black text-xs uppercase tracking-wider font-orbitron">@{userHandle}</div>
            </div>
            <div className="font-mono text-xs font-bold text-cyan-400">
              {userCoins.toLocaleString()} POPS
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
