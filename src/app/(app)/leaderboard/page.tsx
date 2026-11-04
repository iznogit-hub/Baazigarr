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
import { AdSenseBanner } from "@/components/ui/adsense-banner";
import { ArcadeRankingScreen } from "@/components/panels/ArcadeRankingScreen";
import { useSfx } from "@/hooks/use-sfx";

const DEFAULT_OPERATIVES = [
  { rank: 1, handle: "Viper_09", title: "Special Grade Hunter", bounty: 485000, streak: 14, avatar: "/avatars/assassin_1.jpg", tier: "SPECIAL GRADE" },
  { rank: 2, handle: "ZeroTrace", title: "Apex Idol Commander", bounty: 342000, streak: 9, avatar: "/agents/agent (1).jpg", tier: "GRADE 1" },
  { rank: 3, handle: "MinJun_Slayer", title: "Seoul District Exorcist", bounty: 298500, streak: 11, avatar: "/agents/agent (2).jpg", tier: "GRADE 1" },
  { rank: 4, handle: "Ghost_Operative", title: "Void Blader Vanguard", bounty: 215000, streak: 7, avatar: "/kaigif/kai_idle.gif", tier: "GRADE 2" },
  { rank: 5, handle: "Neon_Kitsune", title: "Akihabara Pulse Master", bounty: 189000, streak: 6, avatar: "/agents/agent (11).jpg", tier: "GRADE 2" },
];

export default function LeaderboardPage() {
  const { userData } = useAuth() as any;
  const { play } = useSfx();
  const [activeTab, setActiveTab] = useState<"global" | "weekly" | "grudge">("global");
  const [liveOperatives, setLiveOperatives] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isArcadeModalOpen, setIsArcadeModalOpen] = useState(false);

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
            bounty: data.wallet?.popCoins || 2500,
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

  const userCoins = userData?.wallet?.popCoins ?? 2500;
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
            <div className="w-12 h-12 bg-[#131923]/90 border border-[#00F0FF]/40 flex items-center justify-center text-[#00F0FF] shadow-[0_0_25px_rgba(0,240,255,0.15)] backdrop-blur-md [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]">
              <Trophy size={24} />
            </div>
            <div>
              <div className="text-[10px] font-mono text-[#00F0FF] tracking-[0.3em] uppercase flex items-center gap-2 drop-shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" /> LIVE FIRESTORE LEDGER
              </div>
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-widest text-white font-orbitron drop-shadow-md">
                <HackerText text="SYNDICATE_LEADERBOARD" />
              </h1>
            </div>
          </div>

          {/* TAB FILTER & ARCADE TIERS BUTTON */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => {
                play("click");
                triggerHaptic("heavy");
                setIsArcadeModalOpen(true);
              }}
              className="px-3.5 py-2 bg-[#FCEE0A] hover:bg-yellow-300 text-black text-[10px] font-mono font-black border-2 border-black shadow-[2px_2px_0px_#000] flex items-center gap-1.5 cursor-pointer uppercase font-orbitron"
            >
              <Trophy size={13} className="text-black" />
              <span>ARCADE TIERS (238EB2C2)</span>
            </button>

            <div className="flex bg-[#0C1017]/90 border border-[#00F0FF]/30 p-1 backdrop-blur-md [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]">
              {(["global", "weekly", "grudge"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => handleTabChange(tab)}
                  className={cn(
                    "px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all font-orbitron cursor-pointer",
                    activeTab === tab
                      ? "bg-[#00F0FF] text-[#070A10] shadow-[0_0_15px_rgba(0,240,255,0.3)] [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]"
                      : "text-[#94a3b8] hover:text-white"
                  )}
                >
                  {tab === "global" ? "Sabhi-Time Rank" : tab === "weekly" ? "Hafte Ka Bounty" : "Grudge Arena"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </ParallaxHero>

      {/* TOP 3 PODIUM */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {displayList.slice(0, 3).map((op, idx) => {
          return (
            <div
              key={op.handle || idx}
              className="relative bg-[#0C1017]/95 border border-[#00F0FF]/30 p-5 rounded-2xl flex flex-col items-center text-center shadow-xl"
            >
              <div className="absolute top-2.5 right-2.5 bg-[#00F0FF] text-[#070A10] font-mono font-black text-xs px-2.5 py-0.5 rounded-md uppercase tracking-wider font-orbitron">
                #{op.rank}
              </div>

              <div className="w-18 h-18 rounded-2xl border-2 border-[#00F0FF] mb-3 overflow-hidden shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                <img src={op.avatar} alt={op.handle} className="w-full h-full object-cover" />
              </div>

              <div className="text-white font-black text-base uppercase tracking-wider mb-0.5 font-orbitron">@{op.handle}</div>
              <div className="text-[#94a3b8] font-mono text-[10px] uppercase tracking-widest mb-3">{op.title}</div>

              <div className="w-full bg-[#131923] border border-[#00F0FF]/20 p-2.5 rounded-xl flex justify-between items-center text-xs font-mono">
                <span className="text-[#94a3b8]">Bankroll:</span>
                <span className="text-[#00F0FF] font-bold">{op.bounty.toLocaleString()} POPS</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* FULL LEADERBOARD TABLE */}
      <div className="w-full bg-[#0C1017]/95 border border-[#00F0FF]/25 p-4 rounded-2xl mb-10 shadow-2xl space-y-3">
        <div className="text-[10px] font-mono text-[#00F0FF] uppercase tracking-widest px-1 pb-2 border-b border-[#00F0FF]/15 flex justify-between">
          <span>RANK & OPERATIVE</span>
          <span>STREAK & BANKROLL</span>
        </div>

        <div className="space-y-2">
          {displayList.map((op) => (
            <div
              key={op.handle || op.rank}
              className="flex items-center justify-between p-3 bg-[#131923]/70 border border-[#00F0FF]/15 hover:border-[#00F0FF]/40 rounded-xl transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="w-6 font-mono font-bold text-xs text-[#94a3b8]">#{op.rank}</span>
                <div className="w-9 h-9 border border-[#00F0FF]/30 rounded-lg overflow-hidden shrink-0">
                  <img src={op.avatar} alt={op.handle} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-white font-bold text-xs uppercase tracking-wider font-orbitron">@{op.handle}</div>
                  <div className="text-[#00F0FF] font-mono text-[9px] uppercase tracking-widest">{op.tier}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-right">
                <div className="hidden sm:flex items-center text-xs font-mono text-[#00F0FF]">
                  <Flame size={12} className="mr-1 animate-pulse" /> {op.streak} W
                </div>
                <div className="font-mono text-xs font-bold text-[#00F0FF]">
                  {op.bounty.toLocaleString()} <span className="text-[9px] text-[#94a3b8]">POPS</span>
                </div>
              </div>
            </div>
          ))}

          {/* USER SELF RANK BAR */}
          <div className="mt-3 pt-3 border-t border-[#00F0FF]/25 flex items-center justify-between p-3 bg-[#131923] border border-[#00F0FF]/40 rounded-xl shadow-lg">
            <div className="flex items-center gap-3">
              <span className="font-mono font-black text-xs text-[#00F0FF] font-orbitron">YOUR RANK: #{userRank}</span>
              <div className="text-white font-black text-xs uppercase tracking-wider font-orbitron">@{userHandle}</div>
            </div>
            <div className="font-mono text-xs font-bold text-[#00F0FF]">
              {userCoins.toLocaleString()} POPS
            </div>
          </div>
        </div>

        {/* SPONSORED AD BANNER */}
        <AdSenseBanner adSlot="leaderboard_page_slot" className="mt-6" />
      </div>

      {/* ARCADE RANKING SCREEN MODAL (SCREENSHOT 238EB2C2) */}
      <ArcadeRankingScreen
        isOpen={isArcadeModalOpen}
        onClose={() => setIsArcadeModalOpen(false)}
      />
    </div>
  );
}
