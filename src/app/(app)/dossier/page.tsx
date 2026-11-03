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
import { AdSenseBanner } from "@/components/ui/adsense-banner";

export default function ProfilePage() {
  const { play } = useSfx();
  const { userData, user, loading, logout } = useAuth() as any;
  const router = useRouter();

  const [isEditingIG, setIsEditingIG] = useState(false);
  const [igInput, setIgInput] = useState(userData?.instagramHandle || "");
  const [isSavingIG, setIsSavingIG] = useState(false);

  const isVIP = userData?.membership?.isVIP === true || userData?.membership?.tier === "partner" || userData?.membership?.tier === "sovereign";
  const tierLabel = userData?.membership?.tier ? userData.membership.tier.toUpperCase() : "RECRUIT";
  const tokens = userData?.wallet?.popCoins ?? 2500;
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
      
      {/* 📡 HEADER / PROFILE BAR (BORDERLANDS 3 ECHO DEVICE DOSSIER) */}
      <div className="flex items-center justify-between pb-4 border-b-2 border-black/40">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 flex items-center justify-center bg-[#0C0D12] border-2 border-black hover:border-[#FCEE0A] text-neutral-400 hover:text-white transition-all shadow-[2px_2px_0px_#000] cursor-pointer"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <div className="text-[9px] font-mono text-[#00F0FF] tracking-[0.25em] uppercase font-bold">ECHO DEVICE // HUNTER DOSSIER</div>
            <h1 className="text-2xl font-black uppercase text-white tracking-widest font-orbitron">
              COMMANDER PROFILE
            </h1>
          </div>
        </div>

        {user ? (
          <Button
            onClick={() => { triggerHaptic("heavy"); logout(); }}
            className="h-10 text-xs font-black uppercase tracking-widest cursor-pointer bg-[#FF2A4D] hover:bg-[#ff4d6a] text-white border-2 border-black shadow-[2px_2px_0px_#000] font-orbitron"
          >
            <LogOut size={14} className="mr-1.5" /> Sign Out
          </Button>
        ) : (
          <Button
            onClick={() => router.push("/")}
            className="h-10 bg-[#FCEE0A] hover:bg-[#FFE600] text-black font-black text-xs uppercase tracking-widest border-2 border-black shadow-[2px_2px_0px_#000] cursor-pointer font-orbitron"
          >
            <LogIn size={14} className="mr-1.5" /> Sign In
          </Button>
        )}
      </div>

      {/* 🔑 UNAUTHENTICATED GUEST ALERT BANNER */}
      {!user && (
        <div className="bg-[#101216] border-2 border-black p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[4px_4px_0px_#000] [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#0C0D12] border-2 border-black flex items-center justify-center text-[#FCEE0A] shrink-0 shadow-[2px_2px_0px_#000]">
              <ShieldAlert size={24} />
            </div>
            <div>
              <span className="text-[9px] font-mono text-[#00F0FF] uppercase tracking-widest block font-bold">UNAUTHENTICATED GUEST SESSION</span>
              <h3 className="text-base font-black text-white font-orbitron uppercase">GOOGLE SIGN IN KARO AUR +50,000 POPS CLAIM KARO</h3>
            </div>
          </div>
          <Button
            onClick={() => router.push("/")}
            className="w-full sm:w-auto bg-[#FCEE0A] hover:bg-[#FFE600] text-black font-black text-xs uppercase tracking-widest h-11 px-6 border-2 border-black shadow-[3px_3px_0px_#000] cursor-pointer font-orbitron transition-transform active:translate-x-[1px] active:translate-y-[1px]"
          >
            <LogIn size={16} className="mr-2" /> GOOGLE SIGN IN
          </Button>
        </div>
      )}

      {/* 👤 OPERATIVE PROFILE HERO CARD (CEL-SHADED BORDERLANDS 3) */}
      <ParallaxHero imageSrc="/images/casino (40).jpg" height="h-auto" className="p-6 md:p-8 space-y-6 border-2 border-black shadow-[4px_4px_0px_#000]">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-20 w-full">
          
          {/* Avatar Display */}
          <div className="relative shrink-0">
            <div className={cn(
              "w-28 h-28 sm:w-32 sm:h-32 border-2 border-black bg-black overflow-hidden relative shadow-[4px_4px_0px_#000] [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]",
              isVIP ? "ring-2 ring-[#FCEE0A]" : ""
            )}>
              <img src={currentAvatar} alt="Operative Avatar" className="w-full h-full object-cover contrast-125" />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-black border-2 border-black text-[8px] font-mono font-black text-[#FCEE0A] px-2 py-0.5 whitespace-nowrap shadow-[1px_1px_0px_#000]">
              UID: {userData?.uid?.slice(0, 8) || "GHOST"}
            </div>
          </div>

          {/* Operative Specs */}
          <div className="flex-1 text-center sm:text-left space-y-3 w-full">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <Badge variant="default" className="bg-[#FCEE0A] text-black border-2 border-black shadow-[1px_1px_0px_#000] text-[9px] font-orbitron font-black">
                {isVIP ? <Crown size={12} className="text-black mr-1" /> : <ShieldCheck size={12} className="mr-1" />}
                {tierLabel}
              </Badge>
              <Badge variant="outline" className="border-2 border-black bg-[#0C0D12] text-neutral-300 text-[9px] font-mono shadow-[1px_1px_0px_#000]">
                <MapPin size={10} className="mr-1 text-[#FCEE0A]" /> {locationSector}
              </Badge>
            </div>

            <div>
              <div className="text-[9px] font-mono text-[#00F0FF] uppercase tracking-widest mb-1 drop-shadow-sm font-bold">Codename</div>
              <h2 className="text-3xl sm:text-4xl font-black text-white font-orbitron tracking-tight drop-shadow-md">
                <HackerText text={`@${username}`} speed={20} />
              </h2>
            </div>

            {/* INSTAGRAM BINDING */}
            <div className="pt-2 flex items-center justify-center sm:justify-start gap-2 text-xs font-mono">
              <Instagram size={16} className="text-[#FCEE0A]" />
              {isEditingIG ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={igInput}
                    onChange={(e) => setIgInput(e.target.value)}
                    placeholder="@yourhandle"
                    className="bg-[#0C0D12] border-2 border-black px-2 py-1 text-xs text-white shadow-[2px_2px_0px_#000] outline-none"
                  />
                  <button onClick={handleSaveIG} disabled={isSavingIG} className="bg-[#FCEE0A] text-black border-2 border-black px-2 py-1 text-[10px] font-black uppercase cursor-pointer font-orbitron shadow-[2px_2px_0px_#000]">
                    Save
                  </button>
                  <button onClick={() => setIsEditingIG(false)} className="text-neutral-400 text-[10px] cursor-pointer">Cancel</button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-neutral-300">{igHandle ? `@${igHandle}` : "No Instagram Bound"}</span>
                  {user && (
                    <button onClick={() => setIsEditingIG(true)} className="text-[#FCEE0A] hover:underline text-[10px] uppercase flex items-center gap-1 cursor-pointer font-orbitron font-bold">
                      <Edit3 size={12} /> Edit
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </ParallaxHero>

      {/* ⚔️ SHIKIGAMI & FEMALE IDOL COMMANDER STATUS (DEMON IDOL SPEC V5.0) */}
      <div className="bg-[#101216] border-2 border-black p-4.5 shadow-[4px_4px_0px_#000] [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]">
        <div className="flex items-center justify-between border-b-2 border-black/40 pb-2.5 mb-3">
          <span className="text-[10px] font-mono text-[#FCEE0A] uppercase tracking-widest font-black">
            // IDOL COMMANDER & SHIKIGAMI TELEMETRY
          </span>
          <span className="text-[9px] font-mono text-[#39FF14] font-bold">
            STAGE 1: CYBER HANBOK
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="bg-[#0C0D12] border-2 border-black p-2.5 shadow-[2px_2px_0px_#000]">
            <span className="text-[8px] font-mono text-neutral-400 uppercase block">Intimacy Shield</span>
            <span className="text-sm font-black text-[#00F0FF] font-orbitron">LV. 4 (+10%)</span>
          </div>
          <div className="bg-[#0C0D12] border-2 border-black p-2.5 shadow-[2px_2px_0px_#000]">
            <span className="text-[8px] font-mono text-neutral-400 uppercase block">Idle Slag Rate</span>
            <span className="text-sm font-black text-[#39FF14] font-orbitron">+140 / MIN</span>
          </div>
          <div className="bg-[#0C0D12] border-2 border-black p-2.5 shadow-[2px_2px_0px_#000]">
            <span className="text-[8px] font-mono text-neutral-400 uppercase block">Major Arcana</span>
            <span className="text-sm font-black text-[#FCEE0A] font-orbitron">22 / 22 PACTS</span>
          </div>
          <div className="bg-[#0C0D12] border-2 border-black p-2.5 shadow-[2px_2px_0px_#000]">
            <span className="text-[8px] font-mono text-neutral-400 uppercase block">Shadow Gamble</span>
            <span className="text-sm font-black text-[#FF2A4D] font-orbitron">READY (7/7)</span>
          </div>
        </div>
      </div>

      {/* COMBAT TELEMETRY STATS GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
        <div className="bg-[#101216] border-2 border-black p-3.5 text-center shadow-[3px_3px_0px_#000]">
          <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block mb-1 font-bold">PopCoins</span>
          <span className="text-xl font-black text-[#FCEE0A] font-mono font-orbitron">{tokens.toLocaleString()}</span>
        </div>

        <div className="bg-[#101216] border-2 border-black p-3.5 text-center shadow-[3px_3px_0px_#000]">
          <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block mb-1 font-bold">Win Rate</span>
          <span className="text-xl font-black text-[#39FF14] font-mono font-orbitron">{winRate}%</span>
        </div>

        <div className="bg-[#101216] border-2 border-black p-3.5 text-center shadow-[3px_3px_0px_#000]">
          <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block mb-1 font-bold">Deployments</span>
          <span className="text-xl font-black text-[#00F0FF] font-mono font-orbitron">{deployments}</span>
        </div>

        <div className="bg-[#101216] border-2 border-black p-3.5 text-center shadow-[3px_3px_0px_#000]">
          <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block mb-1 font-bold">Guild Bank</span>
          <span className="text-xl font-black text-[#FF2A4D] font-mono font-orbitron">{(userData?.guildBankContribution || 0).toLocaleString()}</span>
        </div>
      </div>

      {/* GUILD & MISSION INFORMATION */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-[#101216] border-2 border-black p-4.5 shadow-[4px_4px_0px_#000] [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]">
          <span className="text-[9px] font-mono text-[#FCEE0A] uppercase tracking-widest block mb-1 font-black">GUILD AFFILIATION</span>
          <h4 className="text-sm font-black text-white uppercase font-orbitron">{userData?.guildName || "SHADOW_SYNDICATE"}</h4>
          <p className="text-[10px] font-mono text-neutral-400 mt-1">Status: Active Operative</p>
        </div>

        <div className="bg-[#101216] border-2 border-black p-4.5 shadow-[4px_4px_0px_#000] [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]">
          <span className="text-[9px] font-mono text-[#00F0FF] uppercase tracking-widest block mb-1 font-black">LOCATION SECTOR</span>
          <h4 className="text-sm font-black text-white uppercase font-orbitron">{locationSector}</h4>
          <p className="text-[10px] font-mono text-neutral-400 mt-1">Assigned via Google Auth Region</p>
        </div>
      </div>

      {/* SPONSORED AD BANNER */}
      <AdSenseBanner adSlot="dossier_profile_slot" className="mt-6" />

    </div>
  );
}