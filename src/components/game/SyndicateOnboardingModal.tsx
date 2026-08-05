"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldAlert, Gamepad2, Trophy, Instagram, ChevronRight, 
  ChevronLeft, Check, Swords, Sparkles, Coins, Zap, Crosshair
} from "lucide-react";
import { HackerText } from "@/components/ui/hacker-text";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";

interface OnboardingProps {
  onComplete: () => void;
}

const STEPS = [
  {
    step: 1,
    title: "13 SYNDICATE GAME PROTOCOLS",
    tag: "ZERO-FRICTION BROWSER PLAY",
    icon: Gamepad2,
    color: "text-cyan-400",
    borderColor: "border-cyan-500/50",
    glowColor: "shadow-[0_0_40px_rgba(6,182,212,0.25)]",
    description: "Experience 13 high-stakes card game math engines directly in your browser with instant zero-download gameplay.",
    highlights: [
      "Teen Patti, Texas Hold'em, Blackjack & Hi-Lo Arcade",
      "Andar Bahar, Indian Rummy, Call Break & Satte Pe Satta",
      "Casino War, Bluff, Duplicate Bridge, Baccarat & Teen Do Paanch"
    ]
  },
  {
    step: 2,
    title: "50 AGENT PVE CAMPAIGN LADDER",
    tag: "TAKEOVER THE 23 SECTORS",
    icon: Trophy,
    color: "text-yellow-400",
    borderColor: "border-yellow-500/50",
    glowColor: "shadow-[0_0_40px_rgba(234,179,8,0.25)]",
    description: "Battle through 50 AI target agents across 23 city sectors. Claim PopCoin bounties and climb from Rookie Hustler to Sovereign Kingpin.",
    highlights: [
      "Level Progression: Defeat agents to unlock higher ladder tiers",
      "Bounty Claims: Win matches to stack PopCoins in your wallet",
      "AI Emote & Vocalizer Engine: Dynamic boss reactions in live play"
    ]
  },
  {
    step: 3,
    title: "INSTAGRAM DIRECT WARRANTS",
    tag: "ZERO-API SOCIAL INTENT",
    icon: Instagram,
    color: "text-pink-400",
    borderColor: "border-pink-500/50",
    glowColor: "shadow-[0_0_40px_rgba(219,39,119,0.25)]",
    description: "Challenge any rival Instagram handle directly without login barriers using native OS deep-link app schemes.",
    highlights: [
      "Type any @username to connect profile or dispatch wager DM",
      "Native Instagram DM & share sheet fallback",
      "Instant 50,000 PopCoin welcome bonus upon Google authentication"
    ]
  }
];

export default function SyndicateOnboardingModal({ onComplete }: OnboardingProps) {
  const { play } = useSfx();
  const [currentStep, setCurrentStep] = useState(0);

  const activeStepData = STEPS[currentStep];
  const Icon = activeStepData.icon;

  const handleNext = () => {
    play("click");
    triggerHaptic("tap");
    if (currentStep < STEPS.length - 1) {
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
    <div className="fixed inset-0 z-[300] bg-[#030306]/96 backdrop-blur-2xl flex flex-col items-center justify-center p-4 select-none font-sans text-white">
      
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#030306_90%)] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className={cn(
          "relative w-full max-w-lg bg-black/90 border-2 p-6 md:p-8 backdrop-blur-xl shadow-2xl transition-all duration-500",
          activeStepData.borderColor,
          activeStepData.glowColor,
          "[clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,24px_100%,0_calc(100%-24px))]"
        )}
      >
        {/* TOP HEADER STEP INDICATOR */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <ShieldAlert size={18} className="text-cyan-400" />
            <span className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-cyan-400">
              SYNDICATE INTEL BRIEFING
            </span>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-xs font-bold">
            {STEPS.map((s, idx) => (
              <div
                key={s.step}
                className={cn(
                  "w-2.5 h-2.5 transition-all rounded-full",
                  idx === currentStep ? "bg-cyan-400 scale-125 shadow-[0_0_8px_rgba(6,182,212,1)]" : "bg-neutral-800 border border-white/20"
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
                "w-14 h-14 border-2 bg-black flex items-center justify-center shrink-0 shadow-lg",
                activeStepData.borderColor,
                "[clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]"
              )}>
                <Icon size={28} className={activeStepData.color} />
              </div>

              <div>
                <Badge variant="outline" className={cn("text-[9px] font-mono uppercase tracking-widest mb-1", activeStepData.borderColor, activeStepData.color)}>
                  {activeStepData.tag}
                </Badge>
                <h2 className="text-xl md:text-2xl font-black uppercase tracking-wide font-orbitron text-white">
                  {activeStepData.title}
                </h2>
              </div>
            </div>

            <p className="text-xs font-mono text-neutral-300 leading-relaxed bg-neutral-950/80 p-3.5 border border-white/10">
              {activeStepData.description}
            </p>

            {/* HIGHLIGHT BULLETS */}
            <div className="space-y-2 pt-1">
              {activeStepData.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs font-mono text-neutral-300">
                  <div className="w-4 h-4 rounded-full bg-cyan-950 border border-cyan-500/50 flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={10} className="text-cyan-400" />
                  </div>
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* BOTTOM NAVIGATION BUTTONS */}
        <div className="flex items-center justify-between gap-3 mt-8 pt-4 border-t border-white/10">
          <Button
            onClick={handlePrev}
            disabled={currentStep === 0}
            variant="outline"
            className="border-white/10 text-neutral-400 hover:text-white font-mono text-xs uppercase tracking-widest h-11 px-4 rounded-none disabled:opacity-30"
          >
            <ChevronLeft size={16} className="mr-1" /> PREV
          </Button>

          <Button
            onClick={handleNext}
            className="flex-1 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-widest h-11 rounded-none shadow-[0_0_20px_rgba(6,182,212,0.4)] flex items-center justify-center gap-2"
          >
            {currentStep === STEPS.length - 1 ? (
              <>
                <Swords size={16} /> ENTER ARENA // START RADAR SCAN
              </>
            ) : (
              <>
                NEXT BRIEFING <ChevronRight size={16} />
              </>
            )}
          </Button>
        </div>

      </motion.div>
    </div>
  );
}
