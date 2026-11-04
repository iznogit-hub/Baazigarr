"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldAlert, Gamepad2, Trophy, Instagram,
  ChevronLeft, Check, Swords
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/context/language-context";

interface OnboardingProps {
  onComplete: () => void;
}

const STEPS_EN = [
  {
    step: 1,
    title: "13 COMBAT PROTOCOLS",
    tag: "DIRECT BROWSER GAMEPLAY",
    icon: Gamepad2,
    color: "text-[#00F0FF]",
    borderColor: "border-[#00F0FF]/30",
    glowColor: "shadow-[0_0_40px_rgba(0,240,255,0.12)]",
    description: "Command Kai and the 5-Tier Occult Squad across 13 combat protocols with 128 BPM Beat-Drop mechanics in your browser with zero downloads.",
    highlights: [
      "Tactical Blade Duel, Occult Army Clash, 128 BPM Rhythm Assault & Kinetic Drift QTE",
      "Void Stance Shift, Shikigami Domain Purge, Soul Break Execution & Sector 7 Purge",
      "Frontline Meatgrinder, Arcana Deception, Apex Coronation & Pentagram Seal"
    ]
  },
  {
    step: 2,
    title: "50 SECTOR BOSS LADDER",
    tag: "TAKEOVER 23 CITY SECTORS",
    icon: Trophy,
    color: "text-[#00F0FF]",
    borderColor: "border-[#00F0FF]/30",
    glowColor: "shadow-[0_0_40px_rgba(0,240,255,0.12)]",
    description: "Compete against 50 Rogue Shikigami Bosses across 23 city sectors. Claim bounties to rise from a Rookie Hunter to an Apex Sovereign.",
    highlights: [
      "Level Progression: Defeat sector bosses to unlock higher ladder tiers",
      "Bounty Claims: Win matches and stack Soul Slag and Diamonds in your wallet",
      "AI Emotes & Voice Engine: Real-time reactions and boss vocalizations during matches"
    ]
  },
  {
    step: 3,
    title: "INSTAGRAM DIRECT WARRANTS",
    tag: "CHALLENGE INSTAGRAM RIVALS",
    icon: Instagram,
    color: "text-[#00F0FF]",
    borderColor: "border-[#00F0FF]/30",
    glowColor: "shadow-[0_0_40px_rgba(0,240,255,0.12)]",
    description: "Send direct match warrants to your friends or rivals using their Instagram handle with zero login friction.",
    highlights: [
      "Send direct match duel links to any @username",
      "Native Instagram DM and Share sheet support",
      "Claim an instant +50,000 Soul Slag bonus when signing in with Google"
    ]
  }
];

const STEPS_HINGLISH = [
  {
    step: 1,
    title: "13 COMBAT PROTOCOLS",
    tag: "DIRECT BROWSER GAMEPLAY",
    icon: Gamepad2,
    color: "text-[#00F0FF]",
    borderColor: "border-[#00F0FF]/30",
    glowColor: "shadow-[0_0_40px_rgba(0,240,255,0.12)]",
    description: "Kai aur 5-Tier Occult Squad ko command karein 13 combat protocols aur 128 BPM Beat-Drop mechanics me bina kisi app download ke.",
    highlights: [
      "Tactical Blade Duel, Occult Army Clash, 128 BPM Rhythm Assault & Kinetic Drift QTE",
      "Void Stance Shift, Shikigami Domain Purge, Soul Break Execution & Sector 7 Purge",
      "Frontline Meatgrinder, Arcana Deception, Apex Coronation & Pentagram Seal"
    ]
  },
  {
    step: 2,
    title: "50 UNDERWORLD AGENT LADDER",
    tag: "23 SECTORS TAKEOVER KARO",
    icon: Trophy,
    color: "text-[#00F0FF]",
    borderColor: "border-[#00F0FF]/30",
    glowColor: "shadow-[0_0_40px_rgba(0,240,255,0.12)]",
    description: "50 Underworld Bosses ke khilaaf 23 city sectors me compete karo. Bounties claim karke Rookie Hustler se Sovereign Kingpin bano.",
    highlights: [
      "Level Progression: Agents ko harakar higher ladder tiers unlock karo",
      "Bounty Claims: Match jeeto aur wallet me PopCoins stack karo",
      "AI Emotes & Voice Engine: Match play me bosses ki live reaction voices"
    ]
  },
  {
    step: 3,
    title: "INSTAGRAM DIRECT WARRANTS",
    tag: "INSTAGRAM RIVALS KO CHALLENGE KARO",
    icon: Instagram,
    color: "text-[#00F0FF]",
    borderColor: "border-[#00F0FF]/30",
    glowColor: "shadow-[0_0_40px_rgba(0,240,255,0.12)]",
    description: "Apne dushman ya dost ke Instagram handle par direct match warrant bhejo bina kisi login barrier ke.",
    highlights: [
      "Kisi bhi @username par direct wager link bhejo",
      "Native Instagram DM aur Share sheet support",
      "Google login par 50,000 PopCoins instant welcome bonus"
    ]
  }
];

export default function SyndicateOnboardingModal({ onComplete }: OnboardingProps) {
  const { play } = useSfx();
  const { language } = useLanguage();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = language === "en" ? STEPS_EN : STEPS_HINGLISH;
  const activeStepData = steps[currentStep];
  const Icon = activeStepData.icon;


  const handleNext = () => {
    play("click");
    triggerHaptic("tap");
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      if (typeof window !== "undefined") {
        localStorage.setItem("syndicate_onboarded", "true");
      }
      onComplete();
    }
  };

  const handlePrev = () => {
    play("click");
    triggerHaptic("tap");
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-[300] bg-[#070A10]/96 backdrop-blur-2xl flex flex-col items-center justify-center p-4 select-none font-sans text-white">
      
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.025)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className={cn(
          "relative w-full max-w-lg bg-[#0C1017]/95 border-2 p-6 md:p-8 backdrop-blur-xl shadow-2xl transition-all duration-500",
          activeStepData.borderColor,
          activeStepData.glowColor,
          "[clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,24px_100%,0_calc(100%-24px))]"
        )}
      >
        {/* TOP HEADER STEP INDICATOR */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <ShieldAlert size={18} className="text-[#00F0FF]" />
            <span className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-[#00F0FF]">
              FAMOUS SOCIETY INTEL BRIEFING
            </span>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-xs font-bold">
            {steps.map((s: any, idx: number) => (
              <div
                key={s.step}
                className={cn(
                  "w-2.5 h-2.5 transition-all rounded-full",
                  idx === currentStep ? "bg-[#00F0FF] scale-125 shadow-[0_0_8px_rgba(0,240,255,1)]" : "bg-[#131923] border border-white/20"
                )}
              />
            ))}
          </div>

        </div>

        {/* STEP CONTENT */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                "w-14 h-14 border-2 bg-[#070A10] flex items-center justify-center shrink-0 shadow-lg",
                activeStepData.borderColor,
                "[clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]"
              )}>
                <Icon size={28} className={activeStepData.color} />
              </div>

              <div>
                <Badge variant="outline" className={cn("text-[9px] font-mono uppercase tracking-widest mb-1", activeStepData.borderColor, activeStepData.color)}>
                  {activeStepData.tag}
                </Badge>
                <h2 className="text-xl md:text-2xl font-black uppercase tracking-wide text-white font-orbitron">
                  {activeStepData.title}
                </h2>
              </div>
            </div>

            <p className="text-xs font-mono text-[#94a3b8] leading-relaxed bg-[#131923]/60 p-3.5 border border-[#00F0FF]/15">
              {activeStepData.description}
            </p>

            {/* HIGHLIGHT BULLETS */}
            <div className="space-y-2 pt-1">
              {activeStepData.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs font-mono text-[#94a3b8]">
                  <div className="w-4 h-4 rounded-full bg-[#131923] border border-[#00F0FF]/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={10} className="text-[#00F0FF]" />
                  </div>
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* BOTTOM NAVIGATION BUTTONS */}
        <div className="flex items-center justify-between gap-3 mt-8 pt-4 border-t border-white/10 font-orbitron">
          <Button
            onClick={handlePrev}
            disabled={currentStep === 0}
            variant="outline"
            className="border-white/10 text-[#94a3b8] hover:text-white font-mono text-xs uppercase tracking-widest h-11 px-4 rounded-none disabled:opacity-30 cursor-pointer"
          >
            <ChevronLeft size={16} className="mr-1" /> PREV
          </Button>

          <Button
            onClick={handleNext}
            className="flex-1 bg-[#00F0FF] hover:bg-[#38bdf8] text-[#070A10] font-black text-xs uppercase tracking-widest h-11 rounded-none shadow-[0_0_20px_rgba(0,240,255,0.3)] flex items-center justify-center gap-2 cursor-pointer"
          >
            {currentStep === steps.length - 1 ? (
              <>
                <Swords size={16} /> {language === "en" ? "ENTER ARENA // START MATCH" : "ARENA ENTER KARO // MATCH SHURU KARO"}
              </>
            ) : (
              <>
                {language === "en" ? "CONTINUE (NEXT BRIEFING) →" : "AAGE BADHO (NEXT BRIEFING) →"}
              </>
            )}

          </Button>
        </div>

      </motion.div>
    </div>
  );
}
