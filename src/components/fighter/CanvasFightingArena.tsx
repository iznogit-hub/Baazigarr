"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { FighterEngine } from "@/lib/fighter/FighterEngine";
import { FighterInputState } from "@/lib/fighter/fighter-types";
import { KAI_ANIMATIONS } from "@/lib/rpg/assets-manifest";
import { PinballButton } from "@/components/ui/3d/PinballButton";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { 
  Swords, Shield, Zap, Sparkles, ChevronLeft, ChevronRight, 
  ChevronUp, Crown, Flame, RotateCw, Volume2, Pause 
} from "lucide-react";
import { toast } from "sonner";
import { CombatPauseModal } from "@/components/panels/CombatPauseModal";
import { StageClearEvaluationModal } from "@/components/panels/StageClearEvaluationModal";
import { InfectionDefeatModal } from "@/components/panels/InfectionDefeatModal";
import { KillNotificationBadge, KillTier } from "@/components/panels/KillNotificationBadge";

interface CanvasFightingArenaProps {
  bossName?: string;
  bossAvatar?: string;
  bossMaxHp?: number;
  onVictory?: () => void;
  onDefeat?: () => void;
  className?: string;
}

export function CanvasFightingArena({
  bossName = "Min-Jun (Seoul Gangnam Trainee)",
  bossAvatar = "/agents/agent (1).jpg",
  bossMaxHp = 4500,
  onVictory,
  onDefeat,
  className = "",
}: CanvasFightingArenaProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<FighterEngine | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const { play } = useSfx();

  // Preloaded Image Cache
  const spriteCacheRef = useRef<Map<string, HTMLImageElement>>(new Map());

  // React State for HUD
  const [p1Hp, setP1Hp] = useState(3600);
  const [p1TrailingHp, setP1TrailingHp] = useState(3600);
  const [p1Overdrive, setP1Overdrive] = useState(0);

  const [p2Hp, setP2Hp] = useState(bossMaxHp);
  const [p2TrailingHp, setP2TrailingHp] = useState(bossMaxHp);
  const [timerSec, setTimerSec] = useState(99);

  const [comboCount, setComboCount] = useState(0);
  const [matchResult, setMatchResult] = useState<"WIN" | "DEFEAT" | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [killBadge, setKillBadge] = useState<KillTier | null>(null);

  // Input State Ref (Continuous polling for 60Hz simulation)
  const inputStateRef = useRef<FighterInputState>({
    left: false, right: false, up: false, down: false,
    lightAttack: false, heavyAttack: false, specialAttack: false, superAttack: false,
  });

  // 1. Initialize Engine & Preload Images
  useEffect(() => {
    const engine = new FighterEngine(bossName, bossMaxHp);
    engineRef.current = engine;

    // Preload Sprites
    const urlsToPreload = [
      KAI_ANIMATIONS.idle,
      KAI_ANIMATIONS.attack,
      KAI_ANIMATIONS.dodge,
      KAI_ANIMATIONS.hit,
      KAI_ANIMATIONS.victory,
      KAI_ANIMATIONS.defeat,
      KAI_ANIMATIONS.walk,
      KAI_ANIMATIONS.sprint,
      bossAvatar,
    ];

    urlsToPreload.forEach((url) => {
      if (!spriteCacheRef.current.has(url)) {
        const img = new Image();
        img.src = url;
        spriteCacheRef.current.set(url, img);
      }
    });

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [bossName, bossMaxHp, bossAvatar]);

  // 2. Keyboard Event Listeners (Classic Fighting Game Mapping)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const inputs = inputStateRef.current;
      if (e.code === "KeyA" || e.code === "ArrowLeft") inputs.left = true;
      if (e.code === "KeyD" || e.code === "ArrowRight") inputs.right = true;
      if (e.code === "KeyW" || e.code === "ArrowUp") inputs.up = true;
      if (e.code === "KeyS" || e.code === "ArrowDown") inputs.down = true;

      if (e.code === "KeyJ" || e.code === "KeyQ") inputs.lightAttack = true;
      if (e.code === "KeyK" || e.code === "KeyW") inputs.heavyAttack = true;
      if (e.code === "KeyL" || e.code === "KeyE") inputs.specialAttack = true;
      if (e.code === "Space") inputs.superAttack = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const inputs = inputStateRef.current;
      if (e.code === "KeyA" || e.code === "ArrowLeft") inputs.left = false;
      if (e.code === "KeyD" || e.code === "ArrowRight") inputs.right = false;
      if (e.code === "KeyW" || e.code === "ArrowUp") inputs.up = false;
      if (e.code === "KeyS" || e.code === "ArrowDown") inputs.down = false;

      if (e.code === "KeyJ" || e.code === "KeyQ") inputs.lightAttack = false;
      if (e.code === "KeyK" || e.code === "KeyW") inputs.heavyAttack = false;
      if (e.code === "KeyL" || e.code === "KeyE") inputs.specialAttack = false;
      if (e.code === "Space") inputs.superAttack = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // 3. Fixed 60Hz Game Loop + Canvas Rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let accumulator = 0;
    let lastTime = performance.now();
    const TICK_RATE = 1000 / 60; // 16.66ms deterministic tick

    const loop = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;
      accumulator += delta;

      const engine = engineRef.current;
      if (engine) {
        // Send current buffered inputs to engine
        engine.setP1Inputs(inputStateRef.current);

        // Fixed simulation ticks
        while (accumulator >= TICK_RATE) {
          engine.tick();
          accumulator -= TICK_RATE;
        }

        // Sync React HUD state
        setP1Hp(engine.p1.hp);
        setP1TrailingHp(engine.p1.trailingHp);
        setP1Overdrive(engine.p1.overdrive);

        setP2Hp(engine.p2.hp);
        setP2TrailingHp(engine.p2.trailingHp);
        setTimerSec(engine.matchTimerSec);
        setComboCount(engine.p1.comboHits);

        if (engine.isMatchOver && !matchResult) {
          if (engine.winner === "P1") {
            setMatchResult("WIN");
            if (onVictory) setTimeout(onVictory, 2000);
          } else {
            setMatchResult("DEFEAT");
            if (onDefeat) setTimeout(onDefeat, 2000);
          }
        }

        // Render Canvas Frame
        renderCanvas(ctx, engine);
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [matchResult, onVictory, onDefeat]);

  // =========================================================================
  // HIGH-PERFORMANCE 60 FPS CANVAS RENDERING FUNCTION
  // =========================================================================
  const renderCanvas = (ctx: CanvasRenderingContext2D, engine: FighterEngine) => {
    const { stageWidth, stageHeight, floorY } = engine;

    ctx.save();

    // 1. Camera Shake (Screen micro-rumble on crits & heavy hits)
    if (engine.screenShakeFrames > 0) {
      const shakeX = (Math.random() - 0.5) * engine.screenShakeIntensity * 2;
      const shakeY = (Math.random() - 0.5) * engine.screenShakeIntensity * 2;
      ctx.translate(shakeX, shakeY);
    }

    // 2. Clear Screen to Pure Void Black (#000000)
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, stageWidth, stageHeight);

    // 3. Stage Arena Floor Baseline & Perspective Grid
    ctx.strokeStyle = "rgba(0, 240, 255, 0.25)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(engine.stageMinX, floorY);
    ctx.lineTo(engine.stageMaxX, floorY);
    ctx.stroke();

    // Corner Stage Boundary Brackets
    ctx.strokeStyle = "#FCEE0A";
    ctx.strokeRect(engine.stageMinX - 8, floorY - 180, 8, 180);
    ctx.strokeStyle = "#FF2A4D";
    ctx.strokeRect(engine.stageMaxX, floorY - 180, 8, 180);

    // 4. Render Dynamic Shadow under Fighters
    renderShadow(ctx, engine.p1.x, floorY);
    renderShadow(ctx, engine.p2.x, floorY);

    // 5. Render Fighter Sprites (Flipped dynamically for Left/Right)
    renderFighterSprite(ctx, engine.p1, true);
    renderFighterSprite(ctx, engine.p2, false);

    // 6. Render Particle Sparks & Hit Flares
    engine.particles.forEach((p) => {
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.shadowBlur = 0;

    // 7. Render Floating Fighting Game Text
    engine.floatingTexts.forEach((t) => {
      ctx.fillStyle = t.color;
      ctx.font = `900 ${Math.floor(16 * t.scale)}px monospace`;
      ctx.shadowColor = "#000000";
      ctx.shadowBlur = 6;
      ctx.fillText(t.text, t.x, t.y);
    });
    ctx.shadowBlur = 0;

    ctx.restore();
  };

  const renderShadow = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    ctx.fillStyle = "rgba(0, 240, 255, 0.15)";
    ctx.beginPath();
    ctx.ellipse(x, y + 4, 35, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  };

  const renderFighterSprite = (
    ctx: CanvasRenderingContext2D,
    f: any,
    isP1: boolean
  ) => {
    ctx.save();
    ctx.translate(f.x, f.y);

    // Dynamic Facing Scale (-1 flips horizontally)
    ctx.scale(f.facing, 1);

    // Select sprite based on action state
    let spriteUrl = isP1 ? KAI_ANIMATIONS.idle : bossAvatar;
    if (isP1) {
      if (f.state === "ATTACK_LIGHT" || f.state === "ATTACK_HEAVY" || f.state === "ATTACK_SPECIAL") {
        spriteUrl = KAI_ANIMATIONS.attack;
      } else if (f.state === "WALK_FWD" || f.state === "DASH_FWD") {
        spriteUrl = KAI_ANIMATIONS.sprint;
      } else if (f.state === "WALK_BACK" || f.state === "BACKDASH") {
        spriteUrl = KAI_ANIMATIONS.dodge;
      } else if (f.state === "HIT_STUN" || f.state === "COUNTER_HIT") {
        spriteUrl = KAI_ANIMATIONS.hit;
      } else if (f.state === "VICTORY") {
        spriteUrl = KAI_ANIMATIONS.victory;
      } else if (f.state === "DEFEAT") {
        spriteUrl = KAI_ANIMATIONS.defeat;
      }
    }

    const img = spriteCacheRef.current.get(spriteUrl);
    if (img && img.complete) {
      // Draw anchored at feet (0, 0)
      const w = 120;
      const h = 150;

      // Hit-Stun Flash filter
      if (f.state === "HIT_STUN" || f.state === "COUNTER_HIT") {
        ctx.filter = "brightness(1.8) saturate(2)";
      }

      ctx.drawImage(img, -w / 2, -h, w, h);
      ctx.filter = "none";
    }

    ctx.restore();
  };

  // Virtual Controls Trigger Helpers
  const handleTouchAttack = (type: "LIGHT" | "HEAVY" | "SPECIAL") => {
    const inputs = inputStateRef.current;
    if (type === "LIGHT") {
      inputs.lightAttack = true;
      setTimeout(() => (inputs.lightAttack = false), 60);
    } else if (type === "HEAVY") {
      inputs.heavyAttack = true;
      setTimeout(() => (inputs.heavyAttack = false), 60);
    } else if (type === "SPECIAL") {
      inputs.specialAttack = true;
      setTimeout(() => (inputs.specialAttack = false), 60);
    }
  };

  return (
    <div className={`relative w-full max-w-5xl mx-auto flex flex-col justify-between p-2 sm:p-4 select-none font-mono ${className}`}>
      
      {/* ========================================================
          1. TEKKEN / KOF SEGMENTED TRAILING HP BARS & ROUND TIMER
         ======================================================== */}
      <div className="relative z-20 flex items-center justify-between gap-3 px-3 py-2 rounded-2xl bg-[#0A0C14]/90 border border-white/10 backdrop-blur-md shadow-2xl mb-2">
        {/* P1 KAI HEALTH BAR */}
        <div className="flex-1 space-y-1">
          <div className="flex justify-between items-center text-[10px] font-black text-[#00F0FF]">
            <span>KAI: THE FOOL</span>
            <span>{Math.round((p1Hp / 3600) * 100)}%</span>
          </div>
          <div className="relative w-full h-3.5 bg-black/90 rounded-full border border-cyan-500/50 overflow-hidden p-0.5">
            {/* Trailing Yellow Hit-Lag Bar */}
            <div
              className="absolute inset-y-0.5 left-0.5 bg-amber-400/80 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${(p1TrailingHp / 3600) * 100}%` }}
            />
            {/* Current Real-Time HP Bar */}
            <div
              className="relative h-full bg-gradient-to-r from-cyan-500 to-blue-400 rounded-full transition-all duration-100 ease-out shadow-[0_0_10px_#00F0FF]"
              style={{ width: `${(p1Hp / 3600) * 100}%` }}
            />
          </div>
        </div>

        {/* CENTER MATCH TIMER & ROUND + PAUSE */}
        <div className="flex flex-col items-center justify-center shrink-0 px-3">
          <div className="flex items-center gap-1.5">
            <div className="text-xl sm:text-2xl font-black font-orbitron text-[#FCEE0A] drop-shadow-[0_0_10px_rgba(252,238,10,0.8)]">
              {timerSec}
            </div>
            <button
              onClick={() => {
                triggerHaptic("tap");
                play("click");
                setIsPaused(true);
              }}
              className="p-1 rounded-md bg-white/10 hover:bg-white/20 text-slate-300 transition-colors cursor-pointer"
            >
              <Pause className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="text-[8px] font-black text-white/60 uppercase tracking-widest">
            ROUND 1
          </div>
        </div>

        {/* P2 BOSS HEALTH BAR */}
        <div className="flex-1 space-y-1 text-right">
          <div className="flex justify-between items-center text-[10px] font-black text-[#FF2A4D]">
            <span>{Math.round((p2Hp / bossMaxHp) * 100)}%</span>
            <span className="truncate max-w-[120px]">{bossName}</span>
          </div>
          <div className="relative w-full h-3.5 bg-black/90 rounded-full border border-red-500/50 overflow-hidden p-0.5">
            {/* Trailing Hit-Lag Bar */}
            <div
              className="absolute inset-y-0.5 right-0.5 bg-yellow-400/80 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${(p2TrailingHp / bossMaxHp) * 100}%` }}
            />
            {/* Current Real-Time HP Bar */}
            <div
              className="relative h-full bg-gradient-to-l from-red-600 via-rose-500 to-amber-500 rounded-full transition-all duration-100 ease-out shadow-[0_0_10px_#FF2A4D]"
              style={{ width: `${(p2Hp / bossMaxHp) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* ========================================================
          2. HIGH-SPEED 60 FPS HTML5 CANVAS STAGE
         ======================================================== */}
      <div className="relative w-full aspect-[16/9] min-h-[360px] sm:min-h-[440px] rounded-2xl overflow-hidden border-2 border-white/15 bg-black shadow-[0_0_50px_rgba(0,0,0,0.95)]">
        
        {/* Dynamic Combo Counter */}
        {comboCount >= 2 && (
          <div className="absolute top-4 left-6 z-30 flex flex-col items-start animate-pulse">
            <div className="text-2xl sm:text-4xl font-black font-orbitron text-[#FCEE0A] drop-shadow-[0_0_15px_#FCEE0A]">
              COMBO x{comboCount}
            </div>
            <div className="text-[9px] font-black px-2 py-0.5 rounded bg-black/80 border border-[#FCEE0A] text-white">
              {comboCount >= 4 ? "🔥 SAKUGA CRIT!" : "CLEAN HIT"}
            </div>
          </div>
        )}

        {/* 60 FPS Render Canvas */}
        <canvas
          ref={canvasRef}
          width={800}
          height={450}
          className="w-full h-full object-cover"
        />

        {/* Match Result Overlay */}
        {matchResult && (
          <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center z-50">
            <h2 className="text-3xl sm:text-5xl font-black font-orbitron uppercase text-[#FCEE0A] drop-shadow-[0_0_30px_#FCEE0A] animate-bounce">
              {matchResult === "WIN" ? "VICTORY // K.O." : "DEFEAT"}
            </h2>
            <p className="text-xs text-white/70 mt-2">
              {matchResult === "WIN" ? "Target exorcism complete." : "Retreating to sanctuary..."}
            </p>
          </div>
        )}
      </div>

      {/* ========================================================
          3. MARVEL-STYLE VIRTUAL CONTROLS (UP/DOWN + 4 PINBALL PLUNGERS)
         ======================================================== */}
      <div className="mt-3 flex items-center justify-between gap-4 px-2">
        {/* Left Hand: Vertical Movement (JUMP & CROUCH) */}
        <div className="flex flex-col gap-2">
          <button
            onPointerDown={() => (inputStateRef.current.up = true)}
            onPointerUp={() => (inputStateRef.current.up = false)}
            className="w-13 h-11 rounded-xl bg-black/85 border-2 border-white/20 text-[#FCEE0A] flex items-center justify-center active:scale-95 transition-all shadow-md active:bg-amber-950 font-black text-xs"
          >
            ▲ JUMP
          </button>
          <button
            onPointerDown={() => (inputStateRef.current.down = true)}
            onPointerUp={() => (inputStateRef.current.down = false)}
            className="w-13 h-11 rounded-xl bg-black/85 border-2 border-white/20 text-[#00F0FF] flex items-center justify-center active:scale-95 transition-all shadow-md active:bg-cyan-950 font-black text-xs"
          >
            ▼ CROUCH
          </button>
        </div>

        {/* Center: Overdrive Gauge */}
        <div className="w-32 sm:w-44 space-y-1 text-center">
          <div className="flex justify-between items-center text-[9px] font-black text-[#FCEE0A]">
            <span>OVERDRIVE</span>
            <span>{Math.round(p1Overdrive)}%</span>
          </div>
          <div className="w-full h-2.5 bg-black/90 rounded-full border border-amber-500/50 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-[#FCEE0A] rounded-full transition-all duration-200 shadow-[0_0_10px_#FCEE0A]"
              style={{ width: `${p1Overdrive}%` }}
            />
          </div>
        </div>

        {/* Right Hand: 4 Marvel Combat Pinball Plungers */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* BACK DASH */}
          <PinballButton
            colorVariant="obsidian"
            sizeVariant="md"
            icon={<span className="text-xs font-black">◀◀</span>}
            label="BACK"
            onPointerDown={() => (inputStateRef.current.left = true)}
            onPointerUp={() => (inputStateRef.current.left = false)}
          />
          {/* FORWARD DASH */}
          <PinballButton
            colorVariant="cyan"
            sizeVariant="md"
            icon={<span className="text-xs font-black">▶▶</span>}
            label="RUSH"
            onPointerDown={() => (inputStateRef.current.right = true)}
            onPointerUp={() => (inputStateRef.current.right = false)}
          />
          {/* ATTACK */}
          <PinballButton
            colorVariant="gold"
            sizeVariant="md"
            icon={<Swords className="w-4 h-4" />}
            label="ATK"
            onClick={() => handleTouchAttack("LIGHT")}
          />
          {/* PARRY */}
          <PinballButton
            colorVariant="rose"
            sizeVariant="md"
            icon={<Shield className="w-4 h-4" />}
            label="PARRY"
            onClick={() => handleTouchAttack("HEAVY")}
          />
        </div>
      </div>

      {/* ========================================================
          4. OVERLAY PANELS MATCHING REFERENCE SCREENSHOTS
         ======================================================== */}
      <KillNotificationBadge
        tier={killBadge}
        onDismiss={() => setKillBadge(null)}
      />

      <CombatPauseModal
        isOpen={isPaused}
        stageName={`Chapter 2-3 // ${bossName}`}
        onResume={() => setIsPaused(false)}
        onRestart={() => {
          setIsPaused(false);
          setMatchResult(null);
          setP1Hp(3600);
          setP1TrailingHp(3600);
          setP2Hp(bossMaxHp);
          setP2TrailingHp(bossMaxHp);
          setTimerSec(99);
        }}
        onOpenSettings={() => {
          setIsPaused(false);
          toast.info("SYSTEM SETTINGS AVAILABLE IN LOBBY MENU");
        }}
        onGiveUp={() => {
          setIsPaused(false);
          if (onDefeat) onDefeat();
        }}
      />

      <StageClearEvaluationModal
        isOpen={matchResult === "WIN"}
        stageName={`Chapter 2-3 // ${bossName}`}
        starsAchieved={3}
        onConfirm={() => {
          setMatchResult(null);
          if (onVictory) onVictory();
        }}
      />

      <InfectionDefeatModal
        isOpen={matchResult === "DEFEAT"}
        onReviveWithSyringe={() => {
          setMatchResult(null);
          setP1Hp(1800);
          setP1TrailingHp(1800);
          toast.success("REVIVED: +50% HEALTH RESTORED! 💉");
        }}
        onReviveWithDiamonds={() => {
          setMatchResult(null);
          setP1Hp(3600);
          setP1TrailingHp(3600);
          toast.success("REVIVED: FULL HEALTH OVERCHARGED! 💎");
        }}
        onReviveWithAd={() => {
          setMatchResult(null);
          setP1Hp(1800);
          setP1TrailingHp(1800);
          toast.success("REVIVED: SECOND CHANCE DEPLOYED! 🎬");
        }}
        onGiveUp={() => {
          setMatchResult(null);
          if (onDefeat) onDefeat();
        }}
      />
    </div>
  );
}

export default CanvasFightingArena;
