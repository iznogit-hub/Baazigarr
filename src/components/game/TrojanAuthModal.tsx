"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/lib/context/auth-context";
import { HackerText } from "@/components/ui/hacker-text";
import { Loader2, Coins, Swords, ShieldAlert, HelpCircle, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import SyndicateOnboardingModal from "@/components/game/SyndicateOnboardingModal";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/lib/context/language-context";


interface TrojanAuthModalProps {
  onBypassComplete: () => void;
}

export const TrojanAuthModal = ({ onBypassComplete }: TrojanAuthModalProps) => {
  const { play } = useSfx();
  const { upgradeToSyndicate } = useAuth() as any;
  const { language } = useLanguage();
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [showBriefing, setShowBriefing] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isOnboarded = localStorage.getItem("syndicate_onboarded");
      if (!isOnboarded) {
        setShowBriefing(true);
      }
    }
  }, []);

  const handleGhostEntry = () => {
    play("click");
    triggerHaptic("heavy");
    setIsDecrypting(true);
    setTimeout(() => {
      onBypassComplete();
    }, 400);
  };

  const handleGoogleAuth = async () => {
    play("click");
    triggerHaptic("win");
    setIsAuthenticating(true);
    try {
      if (upgradeToSyndicate) {
        await upgradeToSyndicate();
      }
      if (typeof window !== "undefined") {
        window.location.href = "/dashboard";
      }
    } catch {
      setIsAuthenticating(false);
    } finally {
      setIsAuthenticating(false);
    }
  };

  const isEn = language === "en";

  return (
    <>
      {showBriefing && (
        <SyndicateOnboardingModal onComplete={() => setShowBriefing(false)} />
      )}

      <div className="absolute inset-0 z-[100] flex flex-col items-center justify-center p-4 text-white">
        {/* ⚡ BACKDROP WITH LIGHTNING FLASH ANIMATION */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <img
            src="/images/casino (25).jpg"
            alt="Backdrop"
            className="w-full h-full object-cover contrast-125 saturate-125 brightness-105 scale-105"
          />
          <div className="absolute inset-0 bg-white/30 mix-blend-overlay animate-lightning pointer-events-none" />
          <div className="absolute inset-0 bg-[#FFB6CC]/25 mix-blend-color-dodge animate-lightning pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080508]/85 via-[#080508]/70 to-[#080508]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#080508_90%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,182,204,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,182,204,0.03)_1px,transparent_1px)] bg-[size:30px_30px]" />
        </div>

        <div className="relative z-10 w-full max-w-sm bg-[#0d0b0e]/95 border border-[#FFB6CC]/30 p-6 sm:p-8 shadow-[0_0_50px_rgba(255,182,204,0.12)] backdrop-blur-xl [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,20px_100%,0_calc(100%-20px))] overflow-hidden group">

          {/* LANGUAGE TOGGLE BUTTON IN TOP RIGHT */}
          <div className="absolute top-4 right-4 z-20">
            <LanguageToggle />
          </div>

          {/* Terminal Scanline */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FFB6CC]/08 to-transparent h-[200%] -translate-y-full group-hover:animate-[scan_2.5s_linear_infinite] pointer-events-none" />

          <div className="flex justify-center mb-5 mt-2">
            <div className="w-14 h-14 bg-[#1a1214] border border-[#FFB6CC]/40 flex items-center justify-center text-[#FFB6CC] shadow-[0_0_20px_rgba(255,182,204,0.2)] [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]">
              <ShieldAlert size={28} />
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-white text-center tracking-widest uppercase mb-2 font-orbitron">
            <HackerText text={isEn ? "SUMMON COMMANDER" : "COMMANDER ENTRY"} />
          </h2>

          <div className="bg-[#1a1214]/60 border border-[#FFB6CC]/20 px-4 py-2 mb-5 flex items-center justify-between [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
            <div className="flex items-center gap-2">
              <Coins size={14} className="text-[#FFB6CC]" />
              <span className="text-xs font-mono font-bold text-[#FFB6CC]">
                CLAIM <HackerText text="+50,000 BLOOD DIAMONDS" />
              </span>
            </div>
            <span className="text-[9px] font-mono text-rose-300 font-bold uppercase tracking-widest">
              V5.0 SPEC
            </span>
          </div>

          <p className="text-[#8a7076] text-[11px] font-mono leading-relaxed mb-6 text-center uppercase tracking-wider">
            {isEn
              ? "The Concord is shattered. Summon your 22 Shikigami across 23 Occult Combat Domains. Choose Guest Commander to duel instantly or Bind with Google to secure your Agency."
              : "Concord toot chuka hai. 23 Occult Domains me apne 22 Shikigami summon karein. Instant duel ke liye Guest Commander chuney ya Google se apni Agency bind karein."}
          </p>

          <div className="w-full space-y-3 font-orbitron">
            {/* Primary Google Auth Button */}
            <Button
              onClick={handleGoogleAuth}
              disabled={isAuthenticating || isDecrypting}
              className="w-full bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest h-12 rounded-none shadow-[0_0_20px_rgba(255,182,204,0.3)] flex items-center justify-center gap-2 cursor-pointer"
            >
              {isAuthenticating ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <>
                  <LogIn size={18} /> {isEn ? "BIND AGENCY WITH GOOGLE (+50K)" : "AGENCY BIND KARO (+50K)"}
                </>
              )}
            </Button>

            {/* Free Ghost Entry Button */}
            <Button
              variant="outline"
              onClick={handleGhostEntry}
              disabled={isAuthenticating || isDecrypting}
              className="w-full border-[#FFB6CC]/30 text-[#FFB6CC] hover:bg-[#FFB6CC]/10 font-mono text-xs uppercase tracking-widest h-11 rounded-none flex items-center justify-center gap-2 cursor-pointer"
            >
              {isDecrypting ? (
                <Loader2 className="animate-spin" size={16} />
              ) : (
                <>
                  <Swords size={16} /> {isEn ? "GUEST OVERWATCH (INSTANT DUEL)" : "GUEST OVERWATCH (INSTANT DUEL)"}
                </>
              )}
            </Button>

            {/* Briefing Button */}
            <Button
              variant="ghost"
              onClick={() => setShowBriefing(true)}
              className="w-full text-[#8a7076] hover:text-white font-mono text-[10px] uppercase tracking-widest h-8 cursor-pointer"
            >
              <HelpCircle size={12} className="mr-1.5" /> {isEn ? "HOW TO PLAY? (INTEL BRIEFING)" : "KAISE KHELEIN? (INTEL BRIEFING)"}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};