"use client";

import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import { useAuth } from "@/lib/context/auth-context";
import { IGRouter } from "@/lib/ig-router";
import { triggerHaptic } from "@/lib/haptics";
import { toast } from "sonner";
import { TransitionLink } from "@/components/ui/transition-link";
import { cn } from "@/lib/utils";
import { HackerText } from "@/components/ui/hacker-text";
import { 
  Instagram, Share2, Copy, 
  Coins, Users, Crown, Zap, Target,
  Network, Terminal, ArrowLeft, ShieldAlert,
  GitBranch, Activity, MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
};

export default function AffiliateNetworkPage() {
  const { userData, isGuest } = useAuth() as any;
  const [isCopied, setIsCopied] = useState(false);

  const mockNetwork = {
    totalSubNodes: userData?.reputation?.successfulDeployments || 0,
    lifetimeTaxFarmed: (userData?.reputation?.successfulDeployments || 0) * 2500,
    currentRank: "STREET HUSTLER",
    nextRankAt: 10,
    taxRate: "2%"
  };

  const inviteLink = IGRouter.generateInviteLink(userData?.uid || "ghost_operative");

  const handleCopy = async () => {
    triggerHaptic("tap");
    try {
      await navigator.clipboard.writeText(inviteLink);
      setIsCopied(true);
      toast.success("RECRUITMENT VECTOR COPIED", { description: "Link secured to clipboard." });
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      toast.error("ENCRYPTION ERROR", { description: "Could not copy link to clipboard." });
    }
  };

  const handleIGDeepLink = () => {
    triggerHaptic("tap");
    const message = `I'm running a cartel in Famous Society! Use my encrypted vector to get 5,000 free PopCoins and face me in the arena: ${inviteLink}`;
    IGRouter.triggerNativeDMSheet("all", inviteLink);
  };

  const handleWhatsAppBlast = () => {
    triggerHaptic("tap");
    IGRouter.triggerWhatsAppShare(inviteLink);
  };

  const handleNativeShare = async () => {
    triggerHaptic("tap");
    const shared = await IGRouter.triggerNativeWebShare(
      "Famous Society | Join My Cartel",
      "Get 5,000 free PopCoins and enter the underground syndicate card arena!",
      inviteLink
    );
    if (!shared) {
      handleCopy();
    }
  };

  return (
    <main className="min-h-[100dvh] bg-[#030306] text-white font-sans overflow-x-hidden selection:bg-purple-500/30 pb-36 relative">
      
      {/* AMBIENT BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-[60vh] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/30 via-[#030306] to-[#030306]" />
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-pink-600/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-600/10 blur-[150px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_top,black_50%,transparent_80%)]" />
      </div>

      {/* HEADER */}
      <header className="bg-[#030306]/85 backdrop-blur-2xl border-b border-white/10 sticky top-0 z-40 shadow-2xl">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-[72px] flex items-center gap-4">
          <TransitionLink 
            href="/dashboard" 
            className="w-11 h-11 flex items-center justify-center bg-black border border-white/10 hover:border-purple-500/50 text-neutral-400 hover:text-white transition-all shadow-lg [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)] group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
          </TransitionLink>
          <div>
            <div className="text-[9px] font-mono text-purple-400 uppercase tracking-[0.4em] leading-none mb-1 flex items-center gap-1.5">
              <Network size={10} className="animate-pulse" /> NETWORK_EXPANSION
            </div>
            <h1 className="text-xl font-black text-white uppercase tracking-widest leading-none">
              Cartel Operations
            </h1>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 relative z-10">
        <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
          
          {/* HERO GRAPHIC */}
          <motion.div variants={itemVariants} className="text-center flex flex-col items-center pt-4 pb-4">
            <div className="w-24 h-24 mb-4 relative group">
              <div className="absolute inset-0 bg-purple-500 blur-3xl opacity-30 group-hover:opacity-50 transition-opacity animate-pulse" />
              <div className="relative w-full h-full bg-[#050508]/80 border-2 border-purple-500/50 flex items-center justify-center shadow-[0_0_40px_rgba(168,85,247,0.3)] [clip-path:polygon(20%_0%,80%_0%,100%_20%,100%_80%,80%_100%,20%_100%,0%_80%,0%_20%)]">
                <GitBranch size={40} className="text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]" />
              </div>
            </div>

            <div className="text-[10px] font-black uppercase tracking-[0.4em] text-purple-400 mb-2">Build Your Empire</div>
            <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter text-white mb-2 leading-none drop-shadow-lg">
              <HackerText text="EXPAND THE SYNDICATE" />
            </h1>
            <p className="text-neutral-400 font-mono text-xs uppercase tracking-widest max-w-sm mx-auto mt-2 leading-relaxed">
              Recruit sub-operatives across WhatsApp & Instagram. Siphon a percentage of their winnings forever.
            </p>
          </motion.div>

          {/* THE THREE STEPS */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <div className="bg-[#030306]/90 backdrop-blur-xl border border-white/10 p-6 shadow-xl relative overflow-hidden group hover:border-pink-500/40 transition-colors [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]">
              <div className="w-10 h-10 bg-pink-950/40 border border-pink-500/30 flex items-center justify-center mb-4 [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]">
                <Share2 size={18} className="text-pink-400" />
              </div>
              <h3 className="font-black uppercase text-white tracking-widest text-sm mb-1">1. Deploy Vector</h3>
              <p className="text-[10px] font-mono text-neutral-400 leading-relaxed">Broadcast your link on WhatsApp & Instagram.</p>
            </div>

            <div className="bg-[#030306]/90 backdrop-blur-xl border border-white/10 p-6 shadow-xl relative overflow-hidden group hover:border-cyan-500/40 transition-colors [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]">
              <div className="w-10 h-10 bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-center mb-4 [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]">
                <Target size={18} className="text-cyan-400" />
              </div>
              <h3 className="font-black uppercase text-white tracking-widest text-sm mb-1">2. Instant Bounty</h3>
              <p className="text-[10px] font-mono text-neutral-400 leading-relaxed">Target gets 500 Coins. You get <span className="text-cyan-400 font-bold">5,000 TKNs</span> per head.</p>
            </div>

            <div className="bg-[#030306]/90 backdrop-blur-xl border border-white/10 p-6 shadow-xl relative overflow-hidden group hover:border-purple-500/40 transition-colors [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]">
              <div className="w-10 h-10 bg-purple-950/40 border border-purple-500/30 flex items-center justify-center mb-4 [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]">
                <Activity size={18} className="text-purple-400" />
              </div>
              <h3 className="font-black uppercase text-white tracking-widest text-sm mb-1">3. Lifetime Tax</h3>
              <p className="text-[10px] font-mono text-neutral-400 leading-relaxed">Automatically siphon <span className="text-purple-400 font-bold">2% - 5% tax</span> off every pot won.</p>
            </div>

          </motion.div>

          {/* TELEMETRY */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            <div className="sm:col-span-2 bg-[#030306]/90 backdrop-blur-xl border border-purple-500/30 p-6 shadow-xl relative overflow-hidden [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
              <div className="flex items-center justify-between mb-4">
                <div className="text-[10px] font-mono text-purple-400 uppercase tracking-widest">Network Hierarchy</div>
                <div className="bg-purple-950 border border-purple-500/50 px-3 py-1 text-xs font-black uppercase text-purple-300 [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]">
                  {mockNetwork.currentRank}
                </div>
              </div>

              <div className="flex items-end gap-2 mb-2">
                <span className="text-4xl font-black tracking-tighter text-white">{mockNetwork.totalSubNodes}</span>
                <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest pb-1">/ {mockNetwork.nextRankAt} Sub-Nodes</span>
              </div>
              
              <p className="text-[10px] font-mono text-neutral-400">Recruit {mockNetwork.nextRankAt} targets to upgrade your Cartel Rank and increase your Lifetime Tax siphon to <span className="text-pink-400 font-bold">3%</span>.</p>
            </div>

            <div className="bg-[#030306]/90 backdrop-blur-xl border border-white/10 p-6 shadow-xl flex flex-col justify-center [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]">
              <div className="w-10 h-10 bg-yellow-950/40 border border-yellow-500/30 flex items-center justify-center mb-2 [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]">
                <Crown size={18} className="text-yellow-400" />
              </div>
              <div className="text-xs font-black uppercase tracking-widest text-neutral-500 mb-1">Tax Harvested</div>
              <div className="text-3xl font-black text-yellow-400 tracking-tighter tabular-nums drop-shadow-md">
                {mockNetwork.lifetimeTaxFarmed.toLocaleString()}
              </div>
              <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest mt-1">PopCoins</div>
            </div>

          </motion.div>

        </motion.div>
      </div>

      {/* STICKY VIRAL SHARE CONSOLE */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#030306] via-[#030306]/95 to-transparent z-50">
        <div className="max-w-2xl mx-auto space-y-3 bg-[#030306]/95 border border-purple-500/40 p-4 shadow-[0_0_40px_rgba(168,85,247,0.2)] relative overflow-hidden [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,20px_100%,0_calc(100%-20px))]">
          
          {isGuest && (
            <div className="absolute inset-0 z-30 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 border border-red-500/30">
              <div className="flex items-center gap-2 text-red-500 font-black uppercase tracking-widest text-xs mb-1">
                <ShieldAlert size={16} /> Unauthorized Clearance
              </div>
              <p className="text-[10px] font-mono text-neutral-400 max-w-xs text-center">
                Ghost Operatives cannot deploy recruitment vectors. Verify your Google Identity to build a cartel.
              </p>
            </div>
          )}

          <div className={cn("space-y-3 relative z-10", isGuest && "opacity-20 blur-sm pointer-events-none")}>
            
            {/* LINK DISPLAY & COPY */}
            <div className="flex gap-2">
              <div className="flex-1 bg-black border border-purple-900/50 flex items-center px-3 overflow-hidden relative group [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
                <Terminal size={14} className="text-purple-500 mr-2 shrink-0" />
                <span className="text-xs font-mono text-purple-100 truncate select-all">{inviteLink}</span>
              </div>
              <Button 
                onClick={handleCopy}
                className="w-12 h-12 bg-purple-950/50 hover:bg-purple-600 text-purple-300 hover:text-white border border-purple-500/30 shrink-0 transition-all [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]"
              >
                {isCopied ? <Zap size={18} className="text-yellow-400" /> : <Copy size={18} />}
              </Button>
            </div>

            {/* VIRAL SHARE BUTTONS GRID */}
            <div className="grid grid-cols-3 gap-2">
              <Button 
                onClick={handleWhatsAppBlast}
                disabled={isGuest}
                className="h-12 bg-emerald-600 hover:bg-emerald-500 text-white font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-1.5 [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]"
              >
                <MessageSquare size={16} /> WhatsApp
              </Button>

              <Button 
                onClick={handleIGDeepLink}
                disabled={isGuest}
                className="h-12 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:opacity-90 text-white font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-1.5 [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]"
              >
                <Instagram size={16} /> Instagram
              </Button>

              <Button 
                onClick={handleNativeShare}
                disabled={isGuest}
                variant="outline"
                className="h-12 border-cyan-500/50 text-cyan-400 hover:bg-cyan-950/30 font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-1.5 [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]"
              >
                <Share2 size={16} /> Share All
              </Button>
            </div>
            
          </div>
        </div>
      </div>

    </main>
  );
}