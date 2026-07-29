"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/lib/context/auth-context";
import { useGameStore } from "@/store/gameStore";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import Link from "next/link";

// Custom UI & Game Components
import { Button } from "@/components/ui/button";
import { HackerText } from "@/components/ui/hacker-text";
import { Background } from "@/components/ui/background";
import { GlobalHUD } from "@/components/game/GlobalHUD";
import PlayerStatusCard from "@/components/ui/player-status-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";

import { 
  Gamepad2, 
  Crown, 
  ShieldCheck, 
  PlayCircle, 
  Sparkles, 
  Loader2, 
  Swords, 
  Spade, 
  Flame, 
  Crosshair, 
  Trophy 
} from "lucide-react";

// Syndicate Casino Protocols (All 13 Card Games)
const SYNDICATE_PROTOCOLS = [
  { id: "TEEN_PATTI", name: "Teen Patti", category: "Classic", icon: Swords, desc: "Blind bets, chaal, and pure psychological warfare against AI bosses.", stakes: "100 - 50k Tkns" },
  { id: "BLACKJACK", name: "Blackjack", category: "Casino", icon: Spade, desc: "Race to 21. Dealer stands on 17. Beat the house algorithm.", stakes: "500 - 100k Tkns" },
  { id: "POKER", name: "Texas Hold'em", category: "Strategic", icon: Crown, desc: "Flop, Turn, River. Bleed your opponents dry in high-stakes showdowns.", stakes: "1,000 - 250k Tkns" },
  { id: "HI_LO", name: "Hi-Lo Protocol", category: "Arcade", icon: Flame, desc: "Rapid-fire token generation. Guess if the next card is higher or lower.", stakes: "100 - 20k Tkns" },
  { id: "ANDAR_BAHAR", name: "Andar Bahar", category: "Classic", icon: Gamepad2, desc: "Match the Joker. Lightning-fast 50/50 odds in underground dens.", stakes: "200 - 50k Tkns" },
  { id: "CALL_BREAK", name: "Call Break", category: "Strategic", icon: Crosshair, desc: "Strategic trick-taking. Call your bids accurately to dominate the table.", stakes: "500 - 100k Tkns" },
  { id: "RUMMY", name: "Indian Rummy", category: "Classic", icon: Sparkles, desc: "Form valid sequences and sets before the AI agent cuts your run short.", stakes: "1,000 - 100k Tkns" },
  { id: "BLUFF", name: "Bluff (Cheat)", category: "Arcade", icon: Flame, desc: "Deceive opponents with false claims or catch them red-handed.", stakes: "200 - 25k Tkns" },
  { id: "SATTE_PE_SATTA", name: "Satte Pe Satta", category: "Classic", icon: Spade, desc: "Build card sequences outward from the 7 of Hearts.", stakes: "300 - 30k Tkns" },
  { id: "TEEN_DO_PAANCH", name: "Teen Do Paanch", category: "Strategic", icon: Swords, desc: "The asymmetrical 3-2-5 trick-taking tactical battle.", stakes: "500 - 50k Tkns" },
  { id: "BRIDGE", name: "Duplicate Bridge", category: "Strategic", icon: Crown, desc: "Advanced contract bidding and precision partnership execution.", stakes: "2,000 - 500k Tkns" },
  { id: "WAR", name: "Casino War", category: "Arcade", icon: Flame, desc: "Brutal simplicity. Higher card wins. Go to war on ties.", stakes: "100 - 100k Tkns" },
  { id: "BACCARAT", name: "Punto Banco Baccarat", category: "Casino", icon: Sparkles, desc: "High-roller prediction. Bet on Player, Banker, or Tie.", stakes: "1,000 - 1M Tkns" },
];

export default function Dashboard() {
  const { userData, loading } = useAuth();
  const { play } = useSfx();
 const store = useGameStore((state: any) => state) as any;
const { startBotMatch } = store;

  const [booting, setBooting] = useState(true);
  const [activeTab, setActiveTab] = useState("protocols");

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading || booting) {
    return (
      <div className="h-[100dvh] bg-slate-950 flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-cyan-500 mb-4" size={48} />
        <div className="text-xl font-black text-white tracking-widest uppercase font-mono">Decrypting Syndicate Vault...</div>
      </div>
    );
  }

  const handleLaunchProtocol = (protocolId: string) => {
    play("click");
    // Map protocol to bot match initiation
    startBotMatch(1, protocolId);
  };

  return (
    <main className="relative w-full h-[100dvh] bg-neutral-950 text-white font-sans overflow-hidden flex flex-col selection:bg-cyan-500/30">
      <Background />
      <GlobalHUD />

      {/* MAIN CONTAINER */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-12 z-10 flex flex-col md:flex-row gap-8 overflow-hidden">
        
        {/* LEFT COLUMN: THE OPERATIVE DOSSIER */}
        <div className="w-full md:w-[320px] shrink-0 flex flex-col gap-6">
          <div className="text-xs font-mono text-cyan-500 uppercase tracking-[0.3em]">Operative Profile</div>
          <PlayerStatusCard userData={userData} className="w-full mx-auto" />
          
          <div className="bg-black/60 border border-white/10 rounded-xl p-4 backdrop-blur-md">
            <div className="text-[10px] font-mono text-neutral-400 uppercase mb-2">Syndicate Ranking</div>
            <div className="flex items-center justify-between">
              <span className="font-black text-white uppercase tracking-wider text-sm">Underground Elite</span>
              <Trophy className="text-yellow-400" size={18} />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: PROTOCOLS & ARENAS */}
        <div className="flex-1 flex flex-col h-full min-h-0">
          
          <Tabs value={activeTab} onValueChange={(val) => { play("hover"); setActiveTab(val); }} className="w-full h-full flex flex-col">
            
            <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-white">Combat Protocols</h1>
                <p className="text-xs font-mono text-neutral-400 mt-1">Select your mathematical engine to engage AI agents.</p>
              </div>

              <TabsList className="bg-black/50 border border-white/10 rounded-lg p-1 hidden sm:flex gap-1">
                <TabsTrigger value="protocols">All Protocols</TabsTrigger>
                <TabsTrigger value="active">Active Bounties</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="protocols" className="flex-1 h-full min-h-0 data-[state=inactive]:hidden outline-none">
              <ScrollArea className="h-full w-full pr-4" orientation="vertical">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-24">
                  {SYNDICATE_PROTOCOLS.map((protocol) => {
                    const Icon = protocol.icon;
                    return (
                      <div 
                        key={protocol.id}
                        onClick={() => handleLaunchProtocol(protocol.id)}
                        className="group relative bg-neutral-900/40 hover:bg-neutral-900/80 border border-neutral-800 hover:border-cyan-500/50 rounded-2xl p-5 cursor-pointer transition-all duration-300 flex flex-col justify-between backdrop-blur-md overflow-hidden shadow-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-950/20 group-hover:to-transparent transition-colors pointer-events-none" />

                        <div>
                          <div className="flex justify-between items-start mb-4 relative z-10">
                            <div className="p-3 bg-black/60 rounded-xl border border-white/10 text-cyan-400 group-hover:text-cyan-300 transition-colors">
                              <Icon size={22} />
                            </div>
                            <span className="text-[9px] font-mono tracking-widest uppercase bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-neutral-300">
                              {protocol.category}
                            </span>
                          </div>

                          <h3 className="text-lg font-black uppercase tracking-wide text-white mb-1 group-hover:text-cyan-400 transition-colors relative z-10">
                            {protocol.name}
                          </h3>
                          <p className="text-xs font-mono text-neutral-400 mb-6 leading-relaxed relative z-10 line-clamp-2">
                            {protocol.desc}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-white/5 flex items-center justify-between relative z-10">
                          <span className="text-[10px] font-mono text-cyan-500 uppercase font-bold">{protocol.stakes}</span>
                          <span className="text-xs font-black uppercase text-white group-hover:translate-x-1 transition-transform flex items-center gap-1">
                            Engage →
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="active" className="flex-1 h-full min-h-0 data-[state=inactive]:hidden outline-none">
              <div className="p-12 border border-dashed border-neutral-800 rounded-2xl flex flex-col items-center justify-center text-center h-64">
                <ShieldCheck className="text-neutral-600 mb-4 w-12 h-12" />
                <p className="text-neutral-400 font-mono uppercase tracking-widest text-sm">No active bounties currently staked.</p>
                <Button variant="pink" className="mt-4" onClick={() => setActiveTab("protocols")}>Browse Protocols</Button>
              </div>
            </TabsContent>

          </Tabs>

        </div>
      </div>
    </main>
  );
}