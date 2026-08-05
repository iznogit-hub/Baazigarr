"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { motion, AnimatePresence } from "framer-motion";
import { HackerText } from "@/components/ui/hacker-text";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  ArrowLeft, LogOut, ShieldCheck, Instagram, Crown, Coins,
  Crosshair, Activity, Zap, Skull, Flame, Award, Terminal,
  Sparkles, Edit3, Check, X, LogIn, MapPin, User, ShieldAlert
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ProfilePage() {
  const { play } = useSfx();
  const { userData, user, loading, logout, addPoints } = useAuth() as any;
  const router = useRouter();

  const [isEditingIG, setIsEditingIG] = useState(false);
  const [igInput, setIgInput] = useState(userData?.instagramHandle || "");
  const [isSavingIG, setIsSavingIG] = useState(false);

  const isVIP = userData?.membership?.isVIP === true || userData?.membership?.tier === "partner" || userData?.membership?.tier === "sovereign";
  const tierLabel = userData?.membership?.tier ? userData.membership.tier.toUpperCase() : "RECRUIT";
  const tokens = userData?.wallet?.popCoins ?? 50000;
  const username = userData?.username || "GHOST_OPERATIVE";
  const currentAvatar = userData?.avatar || "/avatars/tourist.jpg";
  const igHandle = userData?.instagramHandle;
  const locationSector = userData?.brandData?.name || "Mumbai Marine Drive Underworld";
  const deployments = userData?.reputation?.successfulDeployments || 0;
  const winRate = deployments > 0 ? Math.min(92, 65 + (deployments % 20)) : 75;

  const handleSaveIG = async () => {
    triggerHaptic("tap");
    if (!igInput.trim()) return;
    setIsSavingIG(true);
    const cleanHandle = igInput.replace("@", "").trim();

    try {
      if (user?.uid) {
        const userRef = doc(db, "users", user.uid);
        await updateDoc(userRef, { instagramHandle: cleanHandle });
      }
      toast.success("INSTAGRAM BOUND", { description: `@${cleanHandle} linked to your Syndicate dossier.` });
      setIsEditingIG(false);
    } catch {
      toast.error("BINDING ERROR", { description: "Failed to update Instagram handle." });
    } finally {
      setIsSavingIG(false);
    }
  };

  if (loading) {
    return (
      <div className="h-[80dvh] flex flex-col items-center justify-center font-mono">
        <div className="text-cyan-400 text-xs font-black tracking-[0.35em] uppercase animate-pulse">
          Decrypting Operative Profile...
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex-1 flex flex-col px-4 md:px-6 max-w-4xl mx-auto min-h-0 text-white select-none py-6 space-y-6">
      
      {/* 📡 HEADER / PROFILE BAR */}
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 flex items-center justify-center bg-black border border-white/10 hover:border-cyan-500 text-neutral-400 hover:text-white transition-all [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <div className="text-[9px] font-mono text-cyan-400 tracking-[0.3em] uppercase">OPERATIVE DOSSIER</div>
            <h1 className="text-2xl font-black uppercase text-white tracking-widest font-orbitron">
              PROFILE FILE
            </h1>
          </div>
        </div>

        {user ? (
          <Button
            onClick={() => { triggerHaptic("heavy"); logout(); }}
            variant="destructive"
            className="h-10 text-xs font-black uppercase tracking-widest"
          >
            <LogOut size={14} className="mr-1.5" /> Sign Out
          </Button>
        ) : (
          <Button
            onClick={() => router.push("/")}
            variant="default"
            className="h-10 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-widest shadow-[0_0_15px_rgba(6,182,212,0.4)]"
          >
            <LogIn size={14} className="mr-1.5" /> Sign In
          </Button>
        )}
      </div>

      {/* 🔑 UNAUTHENTICATED GUEST ALERT BANNER */}
      {!user && (
        <div className="bg-gradient-to-r from-cyan-950/60 via-purple-950/40 to-black border-2 border-cyan-500/50 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_0_30px_rgba(6,182,212,0.2)] [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-cyan-500/20 border border-cyan-500 flex items-center justify-center text-cyan-400 shrink-0">
              <ShieldAlert size={24} />
            </div>
            <div>
              <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest block">UNAUTHENTICATED GUEST SESSION</span>
              <h3 className="text-base font-black text-white font-orbitron uppercase">SIGN IN TO CLAIM +50,000 POPS & SAVE PROGRESS</h3>
            </div>
          </div>
          <Button
            onClick={() => router.push("/")}
            variant="default"
            className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-black text-xs uppercase tracking-widest h-11 px-6 shadow-[0_0_20px_rgba(245,158,11,0.4)]"
          >
            <LogIn size={16} className="mr-2" /> SIGN IN WITH GOOGLE
          </Button>
        </div>
      )}

      {/* 👤 OPERATIVE PROFILE HERO CARD */}
      <div className="bg-[#030306]/95 border-2 border-cyan-500/30 p-6 md:p-8 shadow-2xl space-y-6 [clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,0_100%)] relative">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          
          {/* Avatar Display */}
          <div className="relative shrink-0">
            <div className={cn(
              "w-28 h-28 sm:w-32 sm:h-32 border-2 bg-black overflow-hidden relative shadow-2xl [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]",
              isVIP ? "border-purple-500" : "border-cyan-500"
            )}>
              <img src={currentAvatar} alt="Operative Avatar" className="w-full h-full object-cover contrast-125" />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-black/90 border border-cyan-500/40 text-[8px] font-mono text-cyan-400 px-2 py-0.5 whitespace-nowrap">
              UID: {userData?.uid?.slice(0, 8) || "GHOST"}
            </div>
          </div>

          {/* Operative Specs */}
          <div className="flex-1 text-center sm:text-left space-y-3 w-full">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <Badge variant="default" className="bg-cyan-950 border-cyan-500 text-cyan-300 text-[9px] font-orbitron">
                {isVIP ? <Crown size={12} className="text-yellow-400 mr-1" /> : <ShieldCheck size={12} className="mr-1" />}
                {tierLabel}
              </Badge>
              <Badge variant="outline" className="border-white/20 text-neutral-400 text-[9px]">
                <MapPin size={10} className="mr-1 text-cyan-400" /> {locationSector}
              </Badge>
            </div>

            <div>
              <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest mb-1">Codename</div>
              <h2 className="text-3xl sm:text-4xl font-black text-white font-orbitron tracking-tight">
                <HackerText text={`@${username}`} speed={20} />
              </h2>
            </div>

            {/* INSTAGRAM BINDING */}
            <div className="pt-2 flex items-center justify-center sm:justify-start gap-2 text-xs font-mono">
              <Instagram size={16} className="text-pink-400" />
              {isEditingIG ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={igInput}
                    onChange={(e) => setIgInput(e.target.value)}
                    placeholder="@yourhandle"
                    className="bg-black border border-cyan-500 px-2 py-1 text-xs text-white"
                  />
                  <button onClick={handleSaveIG} disabled={isSavingIG} className="bg-cyan-600 text-black px-2 py-1 text-[10px] font-black uppercase">
                    Save
                  </button>
                  <button onClick={() => setIsEditingIG(false)} className="text-neutral-400 text-[10px]">Cancel</button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-neutral-300">{igHandle ? `@${igHandle}` : "No Instagram Bound"}</span>
                  {user && (
                    <button onClick={() => setIsEditingIG(true)} className="text-cyan-400 hover:text-cyan-300 text-[10px] uppercase underline flex items-center gap-1">
                      <Edit3 size={10} /> Bind
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* COMBAT TELEMETRY STATS GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10">
          <div className="bg-black/60 border border-white/10 p-3 text-center [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
            <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest block mb-1">PopCoins</span>
            <span className="text-xl font-black text-yellow-400 font-mono">{tokens.toLocaleString()}</span>
          </div>

          <div className="bg-black/60 border border-white/10 p-3 text-center [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
            <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest block mb-1">Win Rate</span>
            <span className="text-xl font-black text-emerald-400 font-mono">{winRate}%</span>
          </div>

          <div className="bg-black/60 border border-white/10 p-3 text-center [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
            <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest block mb-1">Deployments</span>
            <span className="text-xl font-black text-cyan-400 font-mono">{deployments}</span>
          </div>

          <div className="bg-black/60 border border-white/10 p-3 text-center [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
            <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest block mb-1">Guild Bank</span>
            <span className="text-xl font-black text-purple-400 font-mono">{(userData?.guildBankContribution || 0).toLocaleString()}</span>
          </div>
        </div>

        {/* GUILD & MISSION INFORMATION */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="bg-purple-950/20 border border-purple-500/40 p-4 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]">
            <span className="text-[9px] font-mono text-purple-400 uppercase tracking-widest block mb-1">GUILD AFFILIATION</span>
            <h4 className="text-sm font-black text-white uppercase font-orbitron">{userData?.guildName || "SHADOW_SYNDICATE"}</h4>
            <p className="text-[10px] font-mono text-neutral-400 mt-1">Status: Active Operative</p>
          </div>

          <div className="bg-cyan-950/20 border border-cyan-500/40 p-4 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]">
            <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest block mb-1">LOCATION SECTOR</span>
            <h4 className="text-sm font-black text-white uppercase font-orbitron">{locationSector}</h4>
            <p className="text-[10px] font-mono text-neutral-400 mt-1">Assigned via Google Auth Region</p>
          </div>
        </div>

      </div>
    </div>
  );
}