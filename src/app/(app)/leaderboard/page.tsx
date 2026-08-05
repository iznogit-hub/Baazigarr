"use client";

import React, { useState, useEffect } from "react";
import { collection, query, limit, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Trophy, Flame } from "lucide-react";
import { HackerText } from "@/components/ui/hacker-text";
import { useAuth } from "@/lib/context/auth-context";
import { triggerHaptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import { ParallaxHero } from "@/components/ui/parallax-hero";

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
      <ParallaxHero imageSrc="/images/casino (28).jpg" height="h-auto" className="mb-8 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-20 w-full">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#1a1214]/90 border border-[#FFB6CC]/40 flex items-center justify-center text-[#FFB6CC] shadow-[0_0_25px_rgba(255,182,204,0.15)] backdrop-blur-md [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]">
              <Trophy size={24} />
            </div>
            <div>
              <div className="text-[10px] font-mono text-[#FFB6CC] tracking-[0.3em] uppercase flex items-center gap-2 drop-shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#FFB6CC] animate-pulse" /> LIVE FIRESTORE LEDGER
              </div>
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-widest text-white font-orbitron drop-shadow-md">
                <HackerText text="SYNDICATE_LEADERBOARD" />
              </h1>
            </div>
          </div>

          {/* TAB FILTER */}
          <div className="flex bg-[#0d0b0e]/90 border border-[#FFB6CC]/30 p-1 backdrop-blur-md [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]">
            {(["global", "weekly", "grudge"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={cn(
                  "px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all font-orbitron cursor-pointer",
                  activeTab === tab
                    ? "bg-[#FFB6CC] text-[#080508] shadow-[0_0_15px_rgba(255,182,204,0.3)] [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]"
                    : "text-[#8a7076] hover:text-white"
                )}
              >
                {tab === "global" ? "Sabhi-Time Rank" : tab === "weekly" ? "Hafte Ka Bounty" : "Grudge Arena"}
              </button>
            ))}
          </div>
        </div>
      </ParallaxHero>

      {/* TOP 3 PODIUM */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {displayList.slice(0, 3).map((op, idx) => {
          return (
            <div
              key={op.handle || idx}
              className="relative bg-[#0d0b0e]/95 border border-[#FFB6CC]/30 p-6 flex flex-col items-center text-center shadow-[0_0_30px_rgba(255,182,204,0.1)] [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,16px_100%,0_calc(100%-16px))]"
            >
              <div className="absolute top-0 right-0 bg-[#FFB6CC] text-[#080508] font-mono font-black text-xs px-3 py-1 uppercase tracking-widest [clip-path:polygon(0_0,100%_0,100%_100%,10px_100%)]">
                #{op.rank}
              </div>

              <div className="w-20 h-20 border-2 border-[#FFB6CC] mb-3 overflow-hidden [clip-path:polygon(20%_0%,80%_0%,100%_20%,100%_80%,80%_100%,20%_100%,0%_80%,0%_20%)]">
                <img src={op.avatar} alt={op.handle} className="w-full h-full object-cover grayscale" />
              </div>

              <div className="text-white font-black text-base uppercase tracking-wider mb-0.5 font-orbitron">@{op.handle}</div>
              <div className="text-[#8a7076] font-mono text-[10px] uppercase tracking-widest mb-3">{op.title}</div>

              <div className="w-full bg-[#1a1214] border border-[#FFB6CC]/15 p-2 flex justify-between items-center text-xs font-mono">
                <span className="text-[#8a7076]">Bankroll:</span>
                <span className="text-[#FFB6CC] font-bold">{op.bounty.toLocaleString()} POPS</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* FULL LEADERBOARD TABLE */}
      <div className="w-full bg-[#0d0b0e]/95 border border-[#FFB6CC]/20 p-4 mb-12 shadow-2xl [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]">
        <div className="text-[10px] font-mono text-[#FFB6CC] uppercase tracking-widest mb-4 pb-2 border-b border-[#FFB6CC]/15 flex justify-between">
          <span>RANK & OPERATIVE</span>
          <span>STREAK & BANKROLL</span>
        </div>

        <div className="space-y-2">
          {displayList.map((op) => (
            <div
              key={op.handle || op.rank}
              className="flex items-center justify-between p-3 bg-[#080508]/70 border border-[#FFB6CC]/10 hover:border-[#FFB6CC]/40 transition-all [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]"
            >
              <div className="flex items-center gap-3">
                <span className="w-6 font-mono font-bold text-xs text-[#8a7076]">#{op.rank}</span>
                <div className="w-9 h-9 border border-[#FFB6CC]/20 overflow-hidden shrink-0 [clip-path:polygon(20%_0%,80%_0%,100%_20%,100%_80%,80%_100%,20%_100%,0%_80%,0%_20%)]">
                  <img src={op.avatar} alt={op.handle} className="w-full h-full object-cover grayscale" />
                </div>
                <div>
                  <div className="text-white font-bold text-xs uppercase tracking-wider font-orbitron">@{op.handle}</div>
                  <div className="text-[#FFB6CC] font-mono text-[9px] uppercase tracking-widest">{op.tier}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-right">
                <div className="hidden sm:flex items-center text-xs font-mono text-[#FFB6CC]">
                  <Flame size={12} className="mr-1 animate-pulse" /> {op.streak} W
                </div>
                <div className="font-mono text-xs font-bold text-[#FFB6CC]">
                  {op.bounty.toLocaleString()} <span className="text-[9px] text-[#8a7076]">POPS</span>
                </div>
              </div>
            </div>
          ))}

          {/* USER SELF RANK BAR */}
          <div className="mt-4 pt-4 border-t border-[#FFB6CC]/25 flex items-center justify-between p-3 bg-[#1a1214] border border-[#FFB6CC]/40 shadow-[0_0_20px_rgba(255,182,204,0.15)] [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
            <div className="flex items-center gap-3">
              <span className="font-mono font-black text-xs text-[#FFB6CC] font-orbitron">YOUR RANK: #{userRank}</span>
              <div className="text-white font-black text-xs uppercase tracking-wider font-orbitron">@{userHandle}</div>
            </div>
            <div className="font-mono text-xs font-bold text-[#FFB6CC]">
              {userCoins.toLocaleString()} POPS
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
