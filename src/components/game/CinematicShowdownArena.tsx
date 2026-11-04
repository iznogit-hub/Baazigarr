"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldAlert, Sparkles, Heart, Swords, Shield, Zap, 
  RotateCw, Award, Volume2, VolumeX, Eye, Flame, Crown, Music,
  Skull, Crosshair, Activity, ChevronRight, FastForward
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  KAI_ANIMATIONS, 
  KAI_VIDEO_ACTIONS, 
  CharacterAnimationState 
} from "@/lib/rpg/assets-manifest";
import { AssetCacher } from "@/lib/rpg/asset-cacher";
import { VideoCacheNode, VideoCacheNodeRef } from "@/components/rpg/VideoCacheNode";
import { HapticsEngine } from "@/lib/rpg/haptics-engine";
import { 
  RhythmEngine, 
  DEFAULT_OCCULT_SQUAD 
} from "@/lib/rpg/rhythm-engine";
import { 
  OccultSquadUnit, 
  RhythmHitQuality, 
  RhythmQTEPrompt 
} from "@/lib/rpg/rpg-combat-types";
import { FemaleIdolCommanderHUD } from "@/components/rpg/FemaleIdolCommanderHUD";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";

interface FloatingText {
  id: string;
  text: string;
  color: string;
  x: number;
  y: number;
}

interface OperativeAssist {
  id: string;
  name: string;
  title: string;
  role: string;
  video: string;
  avatar: string;
  color: string;
  damage: number;
  heal: number;
  cooldownSec: number;
  currentCooldown: number;
  voiceLine: string;
}

interface CinematicShowdownArenaProps {
  bossName?: string;
  bossAvatar?: string;
  bossVideo?: string;
  bossMaxHp?: number;
  onVictory?: () => void;
  onDefeat?: () => void;
  className?: string;
}

export function CinematicShowdownArena({
  bossName = "Min-Jun (Gangnam Trainee)",
  bossAvatar = "/agents/agent (1).jpg",
  bossVideo = "/kaivid/boss_skeletal_1080p.mp4",
  bossMaxHp = 4800,
  onVictory,
  onDefeat,
  className = "",
}: CinematicShowdownArenaProps) {
  const { play } = useSfx();
  const videoRef = useRef<VideoCacheNodeRef>(null);
  const rhythmEngine = useRef(new RhythmEngine(128));

  // --- SPRITE & VIDEO ANIMATION STATE ---
  const [kaiState, setKaiState] = useState<CharacterAnimationState>("idle");
  const [bossState, setBossState] = useState<"idle" | "attack" | "hit" | "defeat">("idle");
  const [isAssetsLoaded, setIsAssetsLoaded] = useState(false);

  // --- HEALTH & COMBAT STATS WITH FIGHTING GAME TRAILING HIT-LAG BARS ---
  const [armyHp, setArmyHp] = useState(3600);
  const maxArmyHp = 3600;
  const [trailingArmyHp, setTrailingArmyHp] = useState(3600);

  const [bossHp, setBossHp] = useState(bossMaxHp);
  const [trailingBossHp, setTrailingBossHp] = useState(bossMaxHp);

  const [overdrivePct, setOverdrivePct] = useState(0); // 0 to 100%
  const [isReversed, setIsReversed] = useState(false); // Upright vs Reversed Shadow stance
  const [isDomainExpanded, setIsDomainExpanded] = useState(false);

  // --- ARCADE COMBO COUNTER & FEVER SYSTEM ---
  const [comboCount, setComboCount] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);

  // --- OPERATIVE SQUAD ASSISTS ---
  const [assists, setAssists] = useState<OperativeAssist[]>([
    {
      id: "gauntlet",
      name: "Gauntlet Brawler",
      title: "OVERWATCH CORE",
      role: "Barrier & Stun",
      video: "/kaivid/avatar_gauntlet_1080p.mp4",
      avatar: "/agents/agent (2).jpg",
      color: "#00F0FF",
      damage: 400,
      heal: 550,
      cooldownSec: 10,
      currentCooldown: 0,
      voiceLine: "Gauntlets deployed! Barrier locked on Kai!",
    },
    {
      id: "trickster",
      name: "Neon Trickster",
      title: "CIPHER INFILTRATOR",
      role: "Card Bleed Strike",
      video: "/kaivid/avatar_trickster_1080p.mp4",
      avatar: "/agents/agent (3).jpg",
      color: "#B026FF",
      damage: 650,
      heal: 0,
      cooldownSec: 12,
      currentCooldown: 0,
      voiceLine: "Flipping aces! Watch their HP bleed!",
    },
    {
      id: "alchemist",
      name: "Flame Alchemist",
      title: "PYRO CATALYST",
      role: "Burst Ignition",
      video: "/kaivid/avatar_alchemist_1080p.mp4",
      avatar: "/agents/agent (4).jpg",
      color: "#FF5500",
      damage: 850,
      heal: 0,
      cooldownSec: 14,
      currentCooldown: 0,
      voiceLine: "Snap ignition! Burn to ash!",
    },
    {
      id: "berserker",
      name: "Bio Berserker",
      title: "TITAN SLAMMER",
      role: "Heavy Armor Crush",
      video: "/kaivid/avatar_berserker_1080p.mp4",
      avatar: "/agents/agent (5).jpg",
      color: "#FF2A4D",
      damage: 1100,
      heal: 0,
      cooldownSec: 18,
      currentCooldown: 0,
      voiceLine: "Titan Slam! Shatter their defenses!",
    },
  ]);

  const [activeAssistCutIn, setActiveAssistCutIn] = useState<OperativeAssist | null>(null);

  // --- SQUAD UNITS ---
  const [squad, setSquad] = useState<OccultSquadUnit[]>(DEFAULT_OCCULT_SQUAD);

  // --- RHYTHM & QTE PROMPTS ---
  const [activeQTE, setActiveQTE] = useState<RhythmQTEPrompt | null>(null);
  const [hitQualityFeedback, setHitQualityFeedback] = useState<{
    quality: RhythmHitQuality;
    text: string;
    timestamp: number;
  } | null>(null);
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([]);
  const [isCameraTrauma, setIsCameraTrauma] = useState<"none" | "light" | "heavy">("none");

  // 1. TRAILING HIT-LAG HEALTH DECAY (FIGHTING GAME STYLE)
  useEffect(() => {
    const timer = setTimeout(() => {
      setTrailingArmyHp(armyHp);
    }, 450);
    return () => clearTimeout(timer);
  }, [armyHp]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTrailingBossHp(bossHp);
    }, 450);
    return () => clearTimeout(timer);
  }, [bossHp]);

  // 2. ASSIST COOLDOWN TICKER
  useEffect(() => {
    const interval = setInterval(() => {
      setAssists((prev) =>
        prev.map((a) => ({
          ...a,
          currentCooldown: Math.max(0, a.currentCooldown - 1),
        }))
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // 3. PRELOAD SPRITES & ASSETS
  useEffect(() => {
    const urls = Object.values(KAI_ANIMATIONS);
    AssetCacher.preloadSprites(urls, (prog) => {
      if (prog.isComplete) {
        setIsAssetsLoaded(true);
      }
    });
  }, []);

  // 4. TRIGGER CAMERA TRAUMA UTILITY
  const triggerCameraTrauma = useCallback((type: "light" | "heavy") => {
    setIsCameraTrauma(type);
    setTimeout(() => setIsCameraTrauma("none"), type === "heavy" ? 350 : 180);
  }, []);

  // 5. FLOATING DAMAGE / HEAL TEXT
  const spawnFloatingText = useCallback((text: string, color: string, x = 50, y = 50) => {
    const id = `float_${Date.now()}_${Math.random()}`;
    setFloatingTexts((prev) => [...prev.slice(-6), { id, text, color, x, y }]);
    setTimeout(() => {
      setFloatingTexts((prev) => prev.filter((item) => item.id !== id));
    }, 1100);
  }, []);

  // 6. CONTINUOUS SHOWDOWN AMBIENCE LOOP (Background Clash)
  useEffect(() => {
    if (bossHp <= 0 || armyHp <= 0) return;

    const clashInterval = setInterval(() => {
      // Natural background clash skirmish
      const armyDamage = Math.floor(60 + Math.random() * 40);
      const bossDamage = Math.floor((isReversed ? 160 : 100) + Math.random() * 50);

      setArmyHp((prev) => {
        const next = Math.max(0, prev - armyDamage);
        if (next <= 0 && onDefeat) {
          setKaiState("defeat");
          setTimeout(onDefeat, 2000);
        }
        return next;
      });

      setBossHp((prev) => {
        const next = Math.max(0, prev - bossDamage);
        if (next <= 0) {
          setBossState("defeat");
          setKaiState("victory");
          if (onVictory) setTimeout(onVictory, 2000);
        }
        return next;
      });

      spawnFloatingText(`-${bossDamage}`, isReversed ? "#FF0055" : "#00F0FF", 65 + Math.random() * 10, 45);

      // Periodically generate a Beat-Drop QTE Prompt
      if (!activeQTE && Math.random() > 0.35) {
        const types: Array<"HEAL" | "STRIKE" | "PARRY"> = ["HEAL", "STRIKE", "PARRY"];
        const nextType = types[Math.floor(Math.random() * types.length)];
        setActiveQTE(rhythmEngine.current.generateNextQTE(nextType));
      }
    }, 1800);

    return () => clearInterval(clashInterval);
  }, [bossHp, armyHp, isReversed, activeQTE, spawnFloatingText, onVictory, onDefeat]);

  // 7. RESOLVE 100% OVERDRIVE DOMAIN EXPANSION CLIMAX
  const triggerDomainExpansion = useCallback(() => {
    HapticsEngine.trigger("sakuga_rumble");
    play("win");
    setIsDomainExpanded(true);
    setKaiState("attack");

    // Detonate 1080p MP4 Cutscene via VideoCacheNode
    if (videoRef.current) {
      videoRef.current.playShockwave(() => {
        setIsDomainExpanded(false);
        const finalDamage = isReversed ? 3800 : 2600;
        setBossHp((prev) => {
          const next = Math.max(0, prev - finalDamage);
          if (next <= 0) {
            setBossState("defeat");
            setKaiState("victory");
            toast.success("BOSS TERMINATED // CHAPTER CLEARED!", {
              description: "Domain Expansion shattered the curse seal.",
            });
            if (onVictory) setTimeout(onVictory, 2000);
          } else {
            setKaiState("idle");
          }
          return next;
        });
        setOverdrivePct(0);
        triggerCameraTrauma("heavy");
        spawnFloatingText(`-${finalDamage} SAKUGA CRIT!`, "#FCEE0A", 65, 30);
      });
    }
  }, [isReversed, onVictory, play, spawnFloatingText, triggerCameraTrauma]);

  // Auto-trigger if Overdrive hits 100%
  useEffect(() => {
    if (overdrivePct >= 100 && !isDomainExpanded && bossHp > 0) {
      triggerDomainExpansion();
    }
  }, [overdrivePct, isDomainExpanded, bossHp, triggerDomainExpansion]);

  // 8. COMBO CALCULATOR & MULTIPLIER
  const feverMultiplier = comboCount >= 20 ? 3.0 : comboCount >= 10 ? 2.0 : comboCount >= 5 ? 1.5 : 1.0;

  // 9. HANDLE BEAT-DROP RHYTHM QTE INPUTS
  const handleRhythmInput = (action: "HEAL" | "STRIKE" | "PARRY") => {
    play("click");
    const evaluation = rhythmEngine.current.evaluateInputTiming();

    // Increment combo on Perfect or Good
    if (evaluation.quality === "PERFECT" || evaluation.quality === "GOOD") {
      setComboCount((c) => {
        const next = c + (evaluation.quality === "PERFECT" ? 2 : 1);
        setMaxCombo((m) => Math.max(m, next));
        return next;
      });
    } else {
      setComboCount(0);
      HapticsEngine.trigger("light_tap");
    }

    setHitQualityFeedback({
      quality: evaluation.quality,
      text: evaluation.quality === "PERFECT" 
        ? "⚡ PERFECT BEAT-DROP! 3X" 
        : evaluation.quality === "GOOD" 
        ? "GOOD HIT 1.5X" 
        : "OFF-BEAT MISS // COMBO BROKEN",
      timestamp: Date.now(),
    });

    if (action === "HEAL") {
      const healAmount = Math.floor(450 * evaluation.multiplier * feverMultiplier);
      setArmyHp((prev) => Math.min(maxArmyHp, prev + healAmount));
      setKaiState("pickup");
      setTimeout(() => setKaiState("idle"), 1000);
      spawnFloatingText(`+${healAmount} HEAL`, "#39FF14", 30, 45);
      setOverdrivePct((prev) => Math.min(100, prev + evaluation.overdriveGain));
    } else if (action === "STRIKE") {
      const dmg = Math.floor(380 * evaluation.multiplier * feverMultiplier * (isReversed ? 2.5 : 1.0));
      setBossHp((prev) => {
        const next = Math.max(0, prev - dmg);
        if (next <= 0) {
          setBossState("defeat");
          setKaiState("victory");
          if (onVictory) setTimeout(onVictory, 2000);
        }
        return next;
      });
      setKaiState("attack");
      setBossState("hit");
      setTimeout(() => {
        setKaiState("idle");
        setBossState("idle");
      }, 1200);
      triggerCameraTrauma("light");
      spawnFloatingText(`-${dmg} CRIT!`, "#FCEE0A", 65, 40);
      setOverdrivePct((prev) => Math.min(100, prev + evaluation.overdriveGain));
    } else if (action === "PARRY") {
      if (evaluation.quality === "PERFECT" || evaluation.quality === "GOOD") {
        setKaiState("dodge");
        setBossState("hit");
        const parryCounterDmg = Math.floor(550 * evaluation.multiplier * feverMultiplier);
        setBossHp((prev) => {
          const next = Math.max(0, prev - parryCounterDmg);
          if (next <= 0) {
            setBossState("defeat");
            setKaiState("victory");
            if (onVictory) setTimeout(onVictory, 2000);
          }
          return next;
        });
        spawnFloatingText(`PARRY COUNTER -${parryCounterDmg}`, "#00F0FF", 65, 35);
        setOverdrivePct((prev) => Math.min(100, prev + evaluation.overdriveGain * 1.5));
        setTimeout(() => {
          setKaiState("idle");
          setBossState("idle");
        }, 1100);
      } else {
        // Missed parry
        setKaiState("hit");
        setArmyHp((prev) => Math.max(0, prev - 250));
        spawnFloatingText(`PARRY MISSED! -250`, "#FF2A4D", 30, 40);
        setTimeout(() => setKaiState("idle"), 900);
      }
    }

    setActiveQTE(null);
  };

  // 10. TRIGGER SQUAD OPERATIVE ASSIST
  const handleTriggerAssist = (assist: OperativeAssist) => {
    if (assist.currentCooldown > 0) {
      toast.error(`ASSIST RECHARGING (${assist.currentCooldown}s)`);
      return;
    }

    HapticsEngine.trigger("crit_strike");
    play("deal");

    // Put on cooldown
    setAssists((prev) =>
      prev.map((a) =>
        a.id === assist.id ? { ...a, currentCooldown: a.cooldownSec } : a
      )
    );

    // Show dynamic cut-in
    setActiveAssistCutIn(assist);
    setTimeout(() => setActiveAssistCutIn(null), 1400);

    // Apply Assist Effect
    if (assist.damage > 0) {
      const dmg = Math.floor(assist.damage * feverMultiplier);
      setBossHp((prev) => {
        const next = Math.max(0, prev - dmg);
        if (next <= 0) {
          setBossState("defeat");
          setKaiState("victory");
          if (onVictory) setTimeout(onVictory, 2000);
        }
        return next;
      });
      setBossState("hit");
      setTimeout(() => setBossState("idle"), 900);
      spawnFloatingText(`-${dmg} ${assist.name.toUpperCase()}!`, assist.color, 65, 35);
    }

    if (assist.heal > 0) {
      setArmyHp((prev) => Math.min(maxArmyHp, prev + assist.heal));
      spawnFloatingText(`+${assist.heal} BARRIER`, assist.color, 30, 45);
    }

    // Boost combo & Overdrive
    setComboCount((c) => c + 3);
    setOverdrivePct((prev) => Math.min(100, prev + 15));
    triggerCameraTrauma("light");

    toast.success(`${assist.name.toUpperCase()} ASSIST DEPLOYED!`, {
      description: assist.voiceLine,
    });
  };

  // 11. SHADOW GAMBLE INVERSION TOGGLE
  const toggleShadowGamble = () => {
    HapticsEngine.trigger("crit_strike");
    play("deal");
    setIsReversed((prev) => !prev);
    setKaiState("attack");
    setTimeout(() => setKaiState("idle"), 800);
    toast(isReversed ? "UPRIGHT STANCE RESTORED" : "SHADOW GAMBLE UNLEASHED!", {
      description: isReversed ? "Damage normalized, debt risk cleared." : "3x Damage Active! Recoil penalty armed.",
    });
  };

  // 12. KEYBOARD CONTROLS SHORTCUT (FIGHTING GAME ARCADE MAPPING)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.code === "KeyQ") handleRhythmInput("HEAL");
      else if (e.code === "KeyW") handleRhythmInput("STRIKE");
      else if (e.code === "KeyE") handleRhythmInput("PARRY");
      else if (e.code === "KeyR") toggleShadowGamble();
      else if (e.code === "Space" && overdrivePct >= 100) triggerDomainExpansion();
      else if (e.code === "Digit1" && assists[0]) handleTriggerAssist(assists[0]);
      else if (e.code === "Digit2" && assists[1]) handleTriggerAssist(assists[1]);
      else if (e.code === "Digit3" && assists[2]) handleTriggerAssist(assists[2]);
      else if (e.code === "Digit4" && assists[3]) handleTriggerAssist(assists[3]);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [overdrivePct, assists, isReversed]);

  return (
    <div
      className={`relative w-full max-w-7xl mx-auto flex flex-col justify-between p-2 sm:p-4 font-mono select-none overflow-hidden transition-all duration-300 ${
        isCameraTrauma === "heavy"
          ? "animate-bounce"
          : isCameraTrauma === "light"
          ? "translate-x-1"
          : ""
      } ${className}`}
    >
      {/* ========================================================
          1. HARDWARE-ACCELERATED MP4 VIDEO PRE-WARMING NODE
         ======================================================== */}
      <VideoCacheNode ref={videoRef} />

      {/* ========================================================
          2. FEMALE IDOL COMMANDER OVERWATCH STAGE
         ======================================================== */}
      <FemaleIdolCommanderHUD
        commander={{
          id: "idol-starter",
          name: "Sovereign Aoi",
          title: "Apex K-Pop Demon Hunter",
          wardrobeSkin: isDomainExpanded ? "Stadium Anthem" : "Cyberpunk Neon",
          auraEffect: isReversed ? "OBSIDIAN_VOID" : "CYBER_PINK_HALO",
          intimacyBondLevel: 8,
          hasUsedCommandmentResistThisMatch: false,
          voiceLine: isDomainExpanded
            ? "Now Kai! The spotlights are ours, shatter them!"
            : isReversed
            ? "Don't let the shadow consume you, Kai!"
            : "Keep the beat, Kai. Strike on the drop!",
        }}
        className="mb-2"
      />

      {/* ========================================================
          3. TACTICAL BATTLE ARENA COCKPIT (1080P/720P DUAL VIDEO ENGINE)
         ======================================================== */}
      <div
        className={`relative w-full aspect-[16/9] min-h-[380px] sm:min-h-[480px] rounded-2xl overflow-hidden border-2 transition-all duration-500 shadow-[0_0_50px_rgba(0,0,0,0.95)] flex items-center justify-between px-3 sm:px-12 ${
          isDomainExpanded
            ? "border-[#FCEE0A] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/30 via-purple-950 to-black"
            : isReversed
            ? "border-[#FF0055] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-rose-950/40 via-neutral-950 to-black"
            : "border-[#00F0FF]/40 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-950/30 via-[#07080B] to-black"
        }`}
      >
        {/* COCKPIT SCANLINE & CINEMATIC STADIUM LIGHTING */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.35)_50%)] bg-[length:100%_4px] pointer-events-none z-10 opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_55%,rgba(0,0,0,0.9)_100%)] pointer-events-none z-10" />

        {/* TOP VERSUS ROUND HEADER & BEAT CLOCK */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-4 py-1 rounded-full bg-black/80 border border-white/20 backdrop-blur-md">
          <div className="flex items-center gap-1.5 text-[10px] font-black text-[#FCEE0A] tracking-widest uppercase">
            <Music className="w-3.5 h-3.5 text-[#FCEE0A] animate-spin" />
            <span>128 BPM // STAGE 01</span>
          </div>
          <span className="text-white/30 text-xs">|</span>
          <span className="text-[10px] font-black text-[#00F0FF] uppercase tracking-wider">
            ROUND 1 // CLASH
          </span>
        </div>

        {/* ARCADE COMBO COUNTER & FEVER BADGE */}
        <AnimatePresence>
          {comboCount >= 3 && (
            <motion.div
              initial={{ scale: 0.5, x: 20, opacity: 0 }}
              animate={{ scale: 1, x: 0, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="absolute top-12 left-6 z-40 flex flex-col items-start"
            >
              <div className="text-2xl sm:text-4xl font-black font-orbitron tracking-tight text-[#FCEE0A] drop-shadow-[0_0_15px_rgba(252,238,10,0.8)]">
                COMBO x{comboCount}
              </div>
              <div className="text-[10px] sm:text-xs font-black tracking-widest uppercase px-2 py-0.5 rounded bg-black/70 border border-[#FCEE0A]/60 text-white">
                FEVER {feverMultiplier.toFixed(1)}X // {comboCount >= 20 ? "🔥 SAKUGA CLIMAX" : comboCount >= 10 ? "⚡ UNSTOPPABLE" : "SUPERB"}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* OPERATIVE ASSIST CUT-IN OVERLAY */}
        <AnimatePresence>
          {activeAssistCutIn && (
            <motion.div
              initial={{ scale: 0.8, y: -40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="absolute top-16 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-4 py-2 rounded-xl bg-black/90 border-2 shadow-[0_0_30px_currentColor] backdrop-blur-md"
              style={{ borderColor: activeAssistCutIn.color, color: activeAssistCutIn.color }}
            >
              <video
                src={activeAssistCutIn.video}
                autoPlay
                muted
                playsInline
                className="w-10 h-10 rounded-lg object-cover border border-white/20"
              />
              <div>
                <div className="text-xs font-black uppercase tracking-wider">
                  [ASSIST CALL-IN] {activeAssistCutIn.name}
                </div>
                <div className="text-[10px] text-white/80 font-mono">
                  {activeAssistCutIn.voiceLine}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FLOATING COMBAT NUMBERS */}
        <AnimatePresence>
          {floatingTexts.map((f) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 1, y: 0, scale: 0.9 }}
              animate={{ opacity: 0, y: -50, scale: 1.3 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              style={{ left: `${f.x}%`, top: `${f.y}%`, color: f.color }}
              className="absolute z-40 text-sm sm:text-2xl font-black drop-shadow-[0_0_12px_rgba(0,0,0,0.95)] pointer-events-none font-orbitron"
            >
              {f.text}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* HIT QUALITY FEEDBACK PROMPT (PERFECT / GOOD / MISS) */}
        <AnimatePresence>
          {hitQualityFeedback && (
            <motion.div
              key={hitQualityFeedback.timestamp}
              initial={{ scale: 0.5, opacity: 0, y: -10 }}
              animate={{ scale: 1.1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className={`absolute top-10 left-1/2 -translate-x-1/2 z-50 px-4 py-1.5 rounded-full border text-xs sm:text-sm font-black tracking-widest uppercase drop-shadow-[0_0_20px_currentColor] ${
                hitQualityFeedback.quality === "PERFECT"
                  ? "bg-[#FCEE0A]/20 border-[#FCEE0A] text-[#FCEE0A]"
                  : hitQualityFeedback.quality === "GOOD"
                  ? "bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF]"
                  : "bg-red-500/20 border-red-500 text-red-400"
              }`}
            >
              {hitQualityFeedback.text}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ========================================================
            LEFT FIGHTER: KAI (THE FOOL) - FULL HD 1080P/720P VIDEO
           ======================================================== */}
        <div className="relative z-20 flex flex-col items-center gap-2">
          {/* ARMY HP BAR WITH TRAILING HIT-LAG DECAY */}
          <div className="w-36 sm:w-56 space-y-1">
            <div className="flex justify-between items-center text-[10px] font-bold tracking-widest text-[#00F0FF]">
              <span>KAI & OCCULT ARMY</span>
              <span>{Math.round((armyHp / maxArmyHp) * 100)}%</span>
            </div>
            <div className="relative w-full h-3 bg-black/90 rounded-full border border-cyan-500/50 overflow-hidden p-0.5">
              {/* Trailing Yellow Hit-Lag Bar */}
              <div
                className="absolute inset-y-0.5 left-0.5 bg-amber-400/80 rounded-full transition-all duration-700 ease-out"
                style={{ width: `${(trailingArmyHp / maxArmyHp) * 100}%` }}
              />
              {/* Instant Current HP Bar */}
              <div
                className="relative h-full bg-gradient-to-r from-cyan-500 to-blue-400 rounded-full transition-all duration-150 ease-out shadow-[0_0_10px_#00F0FF]"
                style={{ width: `${(armyHp / maxArmyHp) * 100}%` }}
              />
            </div>
          </div>

          {/* KAI'S ANIMATED VIDEO NODE (1080p Desktop, 720p Mobile Fallback) */}
          <div className="relative group">
            {/* AURA SHADER */}
            <div
              className={`absolute -inset-2 rounded-2xl blur-md opacity-60 animate-pulse ${
                isReversed
                  ? "bg-gradient-to-tr from-rose-600 to-purple-800"
                  : "bg-gradient-to-tr from-cyan-400 to-[#FCEE0A]"
              }`}
            />

            <div className="relative w-36 h-48 sm:w-56 sm:h-72 rounded-xl border-2 border-white/20 bg-black/80 overflow-hidden flex items-center justify-center shadow-[0_0_25px_rgba(0,0,0,0.8)]">
              <video
                key={`kai_${kaiState}`}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover select-none pointer-events-none"
              >
                {/* 1080p Desktop Source */}
                <source 
                  src={KAI_VIDEO_ACTIONS[kaiState]?.hd1080p} 
                  media="(min-width: 768px)" 
                  type="video/mp4" 
                />
                {/* 720p Mobile Fallback Source */}
                <source 
                  src={KAI_VIDEO_ACTIONS[kaiState]?.fallback720p || KAI_VIDEO_ACTIONS[kaiState]?.hd1080p} 
                  type="video/mp4" 
                />
                {/* Fallback Static Image/GIF */}
                <img
                  src={KAI_ANIMATIONS[kaiState] || KAI_ANIMATIONS.idle}
                  alt="Kai The Fool"
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
              </video>

              {/* STANCE BADGE */}
              <div
                className={`absolute bottom-2 left-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider backdrop-blur-md ${
                  isReversed
                    ? "bg-rose-950/80 border border-rose-500 text-rose-300"
                    : "bg-cyan-950/80 border border-cyan-400 text-cyan-200"
                }`}
              >
                {isReversed ? "REVERSED (3X)" : "UPRIGHT"}
              </div>
            </div>
          </div>

          {/* 5-TIER SQUAD UNIT INDICATORS */}
          <div className="flex items-center gap-1 text-[8px] tracking-wider uppercase text-white/70">
            <span className="px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/50">
              FANATICS ({squad[0].count})
            </span>
            <span className="px-1.5 py-0.5 rounded bg-purple-950/80 border border-purple-500/50">
              J
            </span>
            <span className="px-1.5 py-0.5 rounded bg-pink-950/80 border border-pink-500/50">
              Q
            </span>
            <span className="px-1.5 py-0.5 rounded bg-amber-950/80 border border-amber-500/50">
              K
            </span>
            <span className="px-1.5 py-0.5 rounded bg-rose-950/80 border border-rose-500/50">
              A
            </span>
          </div>
        </div>

        {/* ========================================================
            CENTER CLASH: RHYTHM QTE BEAT PROMPT & OVERDRIVE
           ======================================================== */}
        <div className="relative z-30 flex flex-col items-center justify-center gap-3">
          
          {/* DYNAMIC QTE FLASH BANNER */}
          <AnimatePresence>
            {activeQTE && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="p-3 sm:p-4 rounded-xl border-2 border-[#FCEE0A] bg-black/90 backdrop-blur-md text-center shadow-[0_0_30px_rgba(252,238,10,0.5)] animate-pulse"
              >
                <div className="text-xs font-black text-[#FCEE0A] tracking-widest uppercase">
                  {activeQTE.label}
                </div>
                <div className="text-[10px] text-white/70 font-mono tracking-wider mt-0.5">
                  {activeQTE.sublabel}
                </div>
                <div className="mt-2 flex gap-1.5 justify-center">
                  <Button
                    size="sm"
                    onClick={() => handleRhythmInput(activeQTE.actionType)}
                    className="bg-[#FCEE0A] text-black hover:bg-yellow-400 font-black text-xs px-4"
                  >
                    HIT NOW!
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* OVERDRIVE FINISHER CHARGE BAR */}
          <div className="w-32 sm:w-44 space-y-1 text-center">
            <div className="flex justify-between items-center text-[9px] font-bold text-[#FCEE0A] tracking-widest">
              <span>OVERDRIVE</span>
              <span>{Math.round(overdrivePct)}%</span>
            </div>
            <div className="w-full h-2.5 bg-black/80 rounded-full border border-amber-500/50 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-[#FCEE0A] rounded-full transition-all duration-300 shadow-[0_0_10px_#FCEE0A]"
                style={{ width: `${overdrivePct}%` }}
              />
            </div>
          </div>
        </div>

        {/* ========================================================
            RIGHT FIGHTER: ENEMY STORY BOSS & RIVAL SQUAD (VIDEO DRIVEN)
           ======================================================== */}
        <div className="relative z-20 flex flex-col items-center gap-2">
          {/* BOSS HP BAR WITH TRAILING HIT-LAG DECAY */}
          <div className="w-36 sm:w-56 space-y-1">
            <div className="flex justify-between items-center text-[10px] font-bold tracking-widest text-[#FF2A4D]">
              <span>{bossName}</span>
              <span>{Math.round((bossHp / bossMaxHp) * 100)}%</span>
            </div>
            <div className="relative w-full h-3 bg-black/90 rounded-full border border-red-500/50 overflow-hidden p-0.5">
              {/* Trailing Hit-Lag Decay Bar */}
              <div
                className="absolute inset-y-0.5 left-0.5 bg-yellow-400/80 rounded-full transition-all duration-700 ease-out"
                style={{ width: `${(trailingBossHp / bossMaxHp) * 100}%` }}
              />
              {/* Instant Current HP Bar */}
              <div
                className="relative h-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 rounded-full transition-all duration-150 ease-out shadow-[0_0_10px_#FF2A4D]"
                style={{ width: `${(bossHp / bossMaxHp) * 100}%` }}
              />
            </div>
          </div>

          {/* BOSS SPRITE / VIDEO AVATAR */}
          <div className="relative group">
            <div className="absolute -inset-2 rounded-2xl blur-md opacity-50 bg-gradient-to-tr from-red-600 to-purple-900 animate-pulse" />

            <div className="relative w-36 h-48 sm:w-56 sm:h-72 rounded-xl border-2 border-red-500/50 bg-black/80 overflow-hidden flex items-center justify-center shadow-[0_0_25px_rgba(0,0,0,0.8)]">
              <video
                key={`boss_${bossState}`}
                autoPlay
                loop
                muted
                playsInline
                className={`w-full h-full object-cover transition-all duration-200 select-none pointer-events-none ${
                  bossState === "hit" 
                    ? "scale-95 brightness-150 contrast-125 saturate-200 hue-rotate-15" 
                    : "scale-100"
                }`}
              >
                <source src={bossVideo} type="video/mp4" />
                <img
                  src={bossAvatar}
                  alt={bossName}
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
              </video>

              <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-red-950/80 border border-red-500 text-red-200">
                SPECIAL GRADE BOSS
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 text-[8px] tracking-wider uppercase text-red-300/80">
            <span className="px-1.5 py-0.5 rounded bg-red-950/80 border border-red-500/40">
              CURSED FIELD ACTIVE
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================
          4. SQUAD OPERATIVE ASSIST BAR (TAG-TEAM STRIKERS)
         ======================================================== */}
      <div className="mt-2.5 p-2 rounded-xl border border-white/10 bg-black/80 backdrop-blur-md flex items-center justify-between gap-2 overflow-x-auto">
        <span className="text-[10px] font-black tracking-widest text-zinc-400 uppercase shrink-0 flex items-center gap-1">
          <Zap className="w-3 h-3 text-[#FCEE0A]" /> SQUAD ASSISTS:
        </span>
        <div className="flex items-center gap-2">
          {assists.map((assist, idx) => (
            <button
              key={assist.id}
              onClick={() => handleTriggerAssist(assist)}
              disabled={assist.currentCooldown > 0}
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs font-black transition-all active:scale-95 ${
                assist.currentCooldown > 0
                  ? "opacity-50 border-white/10 bg-black/40 text-zinc-500 cursor-not-allowed"
                  : "border-white/20 bg-white/5 hover:bg-white/10 text-white shadow-sm"
              }`}
            >
              <div 
                className="w-5 h-5 rounded-md border flex items-center justify-center text-[10px] font-black"
                style={{ borderColor: assist.color, color: assist.color }}
              >
                {idx + 1}
              </div>
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-wider">{assist.name}</div>
                <div className="text-[8px] text-zinc-400">
                  {assist.currentCooldown > 0 ? `${assist.currentCooldown}s` : assist.role}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ========================================================
          5. IDOL TACTICAL QTE CONSOLE (BOTTOM ARCADE ACTION BAR)
         ======================================================== */}
      <div className="mt-2.5 p-3 rounded-xl border border-white/10 bg-black/80 backdrop-blur-md flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          {/* HEAL ARMY BUTTON */}
          <Button
            size="sm"
            onClick={() => handleRhythmInput("HEAL")}
            className="bg-emerald-600/30 border border-emerald-500 text-emerald-200 hover:bg-emerald-500 hover:text-black font-black flex items-center gap-1.5 transition-all active:scale-95"
          >
            <Heart className="w-3.5 h-3.5" />
            <span>[Q] HEAL ARMY</span>
          </Button>

          {/* CRIT STRIKE BUTTON */}
          <Button
            size="sm"
            onClick={() => handleRhythmInput("STRIKE")}
            className="bg-cyan-600/30 border border-cyan-400 text-cyan-200 hover:bg-cyan-400 hover:text-black font-black flex items-center gap-1.5 transition-all active:scale-95"
          >
            <Swords className="w-3.5 h-3.5" />
            <span>[W] CRIT STRIKE</span>
          </Button>

          {/* AEGIS PARRY BUTTON */}
          <Button
            size="sm"
            onClick={() => handleRhythmInput("PARRY")}
            className="bg-amber-600/30 border border-amber-500 text-amber-200 hover:bg-amber-400 hover:text-black font-black flex items-center gap-1.5 transition-all active:scale-95"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>[E] PARRY</span>
          </Button>
        </div>

        {/* SHADOW GAMBLE & DOMAIN EXPANSION TRIGGER */}
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={toggleShadowGamble}
            className={`font-black flex items-center gap-1.5 border transition-all active:scale-95 ${
              isReversed
                ? "bg-rose-950 border-rose-500 text-rose-300 hover:bg-rose-900"
                : "border-purple-500/60 text-purple-300 hover:bg-purple-950"
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-rose-400" />
            <span>{isReversed ? "[R] REVERSED (3X)" : "[R] SHADOW GAMBLE"}</span>
          </Button>

          <Button
            size="sm"
            disabled={overdrivePct < 100}
            onClick={triggerDomainExpansion}
            className={`font-black uppercase tracking-wider ${
              overdrivePct >= 100
                ? "bg-[#FCEE0A] text-black hover:bg-yellow-400 animate-pulse shadow-[0_0_20px_rgba(252,238,10,0.8)]"
                : "bg-white/10 text-white/40 cursor-not-allowed"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>[SPACE] DOMAIN EXPANSION</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
