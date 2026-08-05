"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { HackerText } from "@/components/ui/hacker-text";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  ArrowLeft, LogOut, ShieldCheck, Instagram, Crown, Coins,
  Edit3, LogIn, MapPin, ShieldAlert
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ParallaxHero } from "@/components/ui/parallax-hero";

export default function ProfilePage() {
  const { play } = useSfx();
  const { userData, user, loading, logout } = useAuth() as any;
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
        <div className="text-[#FFB6CC] text-xs font-black tracking-[0.35em] uppercase animate-pulse">
          Decrypting Operative Profile...
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex-1 flex flex-col px-4 md:px-6 max-w-4xl mx-auto min-h-0 text-white select-none py-6 space-y-6">
      
      {/* 📡 HEADER / PROFILE BAR (HINGLISH) */}
      <div className="flex items-center justify-between pb-4 border-b border-[#FFB6CC]/15">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 flex items-center justify-center bg-[#0d0b0e] border border-[#FFB6CC]/30 hover:border-[#FFB6CC] text-[#8a7076] hover:text-white transition-all [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)] cursor-pointer"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <div className="text-[9px] font-mono text-[#FFB6CC] tracking-[0.3em] uppercase">OPERATIVE DOSSIER</div>
            <h1 className="text-2xl font-black uppercase text-white tracking-widest font-orbitron">
              PROFILE FILE
            </h1>
          </div>
        </div>

        {user ? (
          <Button
            onClick={() => { triggerHaptic("heavy"); logout(); }}
            variant="destructive"
            className="h-10 text-xs font-black uppercase tracking-widest cursor-pointer"
          >
            <LogOut size={14} className="mr-1.5" /> Sign Out
          </Button>
        ) : (
          <Button
            onClick={() => router.push("/")}
            className="h-10 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest shadow-[0_0_15px_rgba(255,182,204,0.3)] cursor-pointer"
          >
            <LogIn size={14} className="mr-1.5" /> Sign In
          </Button>
        )}
      </div>

      {/* 🔑 UNAUTHENTICATED GUEST ALERT BANNER (HINGLISH) */}
      {!user && (
        <div className="bg-[#0d0b0e]/95 border-2 border-[#FFB6CC]/40 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_0_30px_rgba(255,182,204,0.12)] [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#1a1214] border border-[#FFB6CC]/40 flex items-center justify-center text-[#FFB6CC] shrink-0">
              <ShieldAlert size={24} />
            </div>
            <div>
              <span className="text-[9px] font-mono text-[#FFB6CC] uppercase tracking-widest block">UNAUTHENTICATED GUEST SESSION</span>
              <h3 className="text-base font-black text-white font-orbitron uppercase">GOOGLE SIGN IN KARO AUR +50,000 POPS CLAIM KARO</h3>
            </div>
          </div>
          <Button
            onClick={() => router.push("/")}
            className="w-full sm:w-auto bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest h-11 px-6 shadow-[0_0_20px_rgba(255,182,204,0.3)] cursor-pointer"
          >
            <LogIn size={16} className="mr-2" /> GOOGLE SIGN IN
          </Button>
        </div>
      )}

      {/* 👤 OPERATIVE PROFILE HERO CARD (MONO-PINK & DARK GREY) */}
      <ParallaxHero imageSrc="/images/casino (40).jpg" height="h-auto" className="p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-20 w-full">
          
          {/* Avatar Display */}
          <div className="relative shrink-0">
            <div className={cn(
              "w-28 h-28 sm:w-32 sm:h-32 border-2 bg-black overflow-hidden relative shadow-2xl [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]",
              isVIP ? "border-[#FFB6CC]" : "border-[#FFB6CC]/50"
            )}>
              <img src={currentAvatar} alt="Operative Avatar" className="w-full h-full object-cover contrast-125" />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#080508]/90 border border-[#FFB6CC]/30 text-[8px] font-mono text-[#FFB6CC] px-2 py-0.5 whitespace-nowrap backdrop-blur-md">
              UID: {userData?.uid?.slice(0, 8) || "GHOST"}
            </div>
          </div>

          {/* Operative Specs */}
          <div className="flex-1 text-center sm:text-left space-y-3 w-full">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <Badge variant="default" className="bg-[#1a1214]/90 border border-[#FFB6CC]/35 text-[#FFB6CC] text-[9px] font-orbitron backdrop-blur-md">
                {isVIP ? <Crown size={12} className="text-[#FFB6CC] mr-1" /> : <ShieldCheck size={12} className="mr-1" />}
                {tierLabel}
              </Badge>
              <Badge variant="outline" className="border-[#FFB6CC]/30 bg-[#080508]/80 text-[#8a7076] text-[9px] backdrop-blur-md">
                <MapPin size={10} className="mr-1 text-[#FFB6CC]" /> {locationSector}
              </Badge>
            </div>

            <div>
              <div className="text-[9px] font-mono text-[#FFB6CC] uppercase tracking-widest mb-1 drop-shadow-sm">Codename</div>
              <h2 className="text-3xl sm:text-4xl font-black text-white font-orbitron tracking-tight drop-shadow-md">
                <HackerText text={`@${username}`} speed={20} />
              </h2>
            </div>

            {/* INSTAGRAM BINDING */}
            <div className="pt-2 flex items-center justify-center sm:justify-start gap-2 text-xs font-mono">
              <Instagram size={16} className="text-[#FFB6CC]" />
              {isEditingIG ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={igInput}
                    onChange={(e) => setIgInput(e.target.value)}
                    placeholder="@yourhandle"
                    className="bg-[#080508] border border-[#FFB6CC]/40 px-2 py-1 text-xs text-white"
                  />
                  <button onClick={handleSaveIG} disabled={isSavingIG} className="bg-[#FFB6CC] text-[#080508] px-2 py-1 text-[10px] font-black uppercase cursor-pointer font-orbitron">
                    Save
                  </button>
                  <button onClick={() => setIsEditingIG(false)} className="text-[#8a7076] text-[10px] cursor-pointer">Cancel</button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-[#8a7076]">{igHandle ? `@${igHandle}` : "No Instagram Bound"}</span>
                  {user && (
                    <button onClick={() => setIsEditingIG(true)} className="text-[#FFB6CC] hover:underline text-[10px] uppercase flex items-center gap-1 cursor-pointer font-orbitron">
                      <Edit3 size={12} /> Edit
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </ParallaxHero>

        {/* COMBAT TELEMETRY STATS GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#FFB6CC]/15">
          <div className="bg-[#1a1214]/60 border border-[#FFB6CC]/15 p-3 text-center [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
            <span className="text-[8px] font-mono text-[#8a7076] uppercase tracking-widest block mb-1">PopCoins</span>
            <span className="text-xl font-black text-[#FFB6CC] font-mono">{tokens.toLocaleString()}</span>
          </div>

          <div className="bg-[#1a1214]/60 border border-[#FFB6CC]/15 p-3 text-center [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
            <span className="text-[8px] font-mono text-[#8a7076] uppercase tracking-widest block mb-1">Win Rate</span>
            <span className="text-xl font-black text-[#FFB6CC] font-mono">{winRate}%</span>
          </div>

          <div className="bg-[#1a1214]/60 border border-[#FFB6CC]/15 p-3 text-center [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
            <span className="text-[8px] font-mono text-[#8a7076] uppercase tracking-widest block mb-1">Deployments</span>
            <span className="text-xl font-black text-[#FFB6CC] font-mono">{deployments}</span>
          </div>

          <div className="bg-[#1a1214]/60 border border-[#FFB6CC]/15 p-3 text-center [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
            <span className="text-[8px] font-mono text-[#8a7076] uppercase tracking-widest block mb-1">Guild Bank</span>
            <span className="text-xl font-black text-[#FFB6CC] font-mono">{(userData?.guildBankContribution || 0).toLocaleString()}</span>
          </div>
        </div>

        {/* GUILD & MISSION INFORMATION */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="bg-[#1a1214]/60 border border-[#FFB6CC]/20 p-4 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]">
            <span className="text-[9px] font-mono text-[#FFB6CC] uppercase tracking-widest block mb-1">GUILD AFFILIATION</span>
            <h4 className="text-sm font-black text-white uppercase font-orbitron">{userData?.guildName || "SHADOW_SYNDICATE"}</h4>
            <p className="text-[10px] font-mono text-[#8a7076] mt-1">Status: Active Operative</p>
          </div>

          <div className="bg-[#1a1214]/60 border border-[#FFB6CC]/20 p-4 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]">
            <span className="text-[9px] font-mono text-[#FFB6CC] uppercase tracking-widest block mb-1">LOCATION SECTOR</span>
            <h4 className="text-sm font-black text-white uppercase font-orbitron">{locationSector}</h4>
            <p className="text-[10px] font-mono text-[#8a7076] mt-1">Assigned via Google Auth Region</p>
          </div>
        </div>

    </div>
  );
}