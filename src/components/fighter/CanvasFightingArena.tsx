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
import { 
  KAI_SPRITE_ANIMATIONS, 
  KaiAnimationKey, 
  getKaiFrameCoordinates, 
  preloadKaiSprites 
} from "@/lib/rpg/kai-spritesheet-manifest";
import { KaiCharacterShowcaseModal } from "@/components/fighter/KaiCharacterShowcaseModal";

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
  const kaiSpriteCacheRef = useRef<Map<KaiAnimationKey, HTMLImageElement>>(new Map());
  const [isSpriteLabOpen, setIsSpriteLabOpen] = useState(false);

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

  // Intro Transition (matching screenshot 7e15e499)
  const [isIntroActive, setIsIntroActive] = useState(true);

  // Speed and Auto (matching screenshot 20fd1373)
  const [battleSpeed, setBattleSpeed] = useState<"x1" | "x2" | "x4">("x4");
  const [isAutoBattle, setIsAutoBattle] = useState(false);

  // Active Survivor Deck (matching screenshot 20fd1373)
  const [tacticalDeck, setTacticalDeck] = useState([
    { id: "tom", name: "Tom", tier: "B", tierBg: "bg-blue-600", stars: 2, energy: 85, cost: 3, avatar: "/agents/agent (1).jpg" },
    { id: "zeta", name: "Zeta", tier: "S", tierBg: "bg-amber-600", stars: 1, energy: 100, cost: 8, avatar: "/agents/agent (4).jpg" },
    { id: "alpha", name: "Alpha", tier: "A", tierBg: "bg-purple-600", stars: 2, energy: 60, cost: 2, avatar: "/avatars/cyber_1.jpg" },
    { id: "bobby", name: "Bobby", tier: "C", tierBg: "bg-emerald-600", stars: 1, energy: 20, cost: 99, avatar: "/avatars/tourist.jpg" },
  ]);

  // Input State Ref (Continuous polling for 60Hz simulation)
  const inputStateRef = useRef<FighterInputState>({
    left: false, right: false, up: false, down: false,
    lightAttack: false, heavyAttack: false, specialAttack: false, superAttack: false,
  });

  // 1. Initialize Engine & Preload Images
  useEffect(() => {
    const engine = new FighterEngine(bossName, bossMaxHp);
    engineRef.current = engine;

    // Preload Kai High-Definition 16-Action Sprite Sheets
    preloadKaiSprites().then((cache: Map<KaiAnimationKey, HTMLImageElement>) => {
      kaiSpriteCacheRef.current = cache;
    });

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

        // Fixed simulation ticks (paused during intro or pause modal)
        if (!isIntroActive && !isPaused) {
          const speedMultiplier = battleSpeed === "x4" ? 2 : battleSpeed === "x2" ? 1.5 : 1;
          while (accumulator >= (TICK_RATE / speedMultiplier)) {
            engine.tick();
            accumulator -= (TICK_RATE / speedMultiplier);
          }
        } else {
          accumulator = 0;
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
  }, [matchResult, onVictory, onDefeat, isIntroActive, isPaused, battleSpeed]);

  // Auto-battle loop
  useEffect(() => {
    if (!isAutoBattle || isIntroActive || isPaused || matchResult) return;
    const interval = setInterval(() => {
      const inputs = inputStateRef.current;
      const rand = Math.random();
      if (rand < 0.45) {
        inputs.lightAttack = true;
        setTimeout(() => (inputs.lightAttack = false), 80);
      } else if (rand < 0.75) {
        inputs.heavyAttack = true;
        setTimeout(() => (inputs.heavyAttack = false), 80);
      } else if (rand < 0.9) {
        inputs.specialAttack = true;
        setTimeout(() => (inputs.specialAttack = false), 80);
      } else {
        inputs.right = true;
        setTimeout(() => (inputs.right = false), 150);
      }
    }, 400);
    return () => clearInterval(interval);
  }, [isAutoBattle, isIntroActive, isPaused, matchResult]);

  const handleTriggerAssist = (cardId: string) => {
    triggerHaptic("heavy");
    play("click");
    const engine = engineRef.current;
    if (engine) {
      engine.p2.hp = Math.max(0, engine.p2.hp - 450);
      engine.screenShakeFrames = 14;
      engine.screenShakeIntensity = 10;
      engine.spawnFloatingText("TACTICAL STRIKE! -450", "#00F0FF", engine.p2.x, engine.p2.y - 100, 1.5);
      toast.success("TACTICAL STRIKE DEPLOYED!");
    }
  };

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

    // KAI 16-ACTION SPRITESHEET SYSTEM (Arcana 0: The Fool)
    if (isP1) {
      let animKey: KaiAnimationKey = "idle";

      if (f.state === "ATTACK_SUPER") {
        animKey = "ultimate";
      } else if (f.state === "ATTACK_SPECIAL") {
        animKey = "throwCard";
      } else if (f.state === "ATTACK_HEAVY") {
        animKey = "heavyAttack";
      } else if (f.state === "ATTACK_LIGHT") {
        animKey = "lightAttack";
      } else if (f.state === "BLOCK_STUN") {
        animKey = f.stateFrame < 4 ? "parry" : "block";
      } else if (f.state === "HIT_STUN") {
        animKey = "hitLight";
      } else if (f.state === "COUNTER_HIT") {
        animKey = "hitHeavy";
      } else if (f.state === "WALL_SPLAT") {
        animKey = "knockdown";
      } else if (f.state === "KNOCKDOWN") {
        animKey = f.stateFrame < 28 ? "knockdown" : "wakeUp";
      } else if (f.state === "BACKDASH") {
        animKey = "dodge";
      } else if (f.state === "JUMP_STARTUP" || f.state === "JUMP_AIR" || f.state === "JUMP_LANDING") {
        animKey = "dodge";
      } else if (f.state === "WALK_FWD" || f.state === "DASH_FWD") {
        animKey = "walk";
      } else if (f.state === "WALK_BACK") {
        animKey = inputStateRef.current.down ? "lowGuard" : "block";
      } else if (f.state === "VICTORY") {
        animKey = "victory";
      } else if (f.state === "DEFEAT") {
        animKey = "defeat";
      } else {
        animKey = "idle";
      }

      const kaiImg = kaiSpriteCacheRef.current.get(animKey);
      if (kaiImg && kaiImg.complete && kaiImg.naturalWidth > 0) {
        const spec = KAI_SPRITE_ANIMATIONS[animKey];
        let frameIdx = Math.floor((f.stateFrame * spec.fps) / 60);
        if (spec.loop) {
          frameIdx = frameIdx % spec.totalFrames;
        } else {
          frameIdx = Math.min(spec.totalFrames - 1, frameIdx);
        }

        const coords = getKaiFrameCoordinates(animKey, frameIdx);
        const drawHeight = 175;
        const drawWidth = (spec.frameWidth / spec.frameHeight) * drawHeight; // ~156px

        // Overdrive / Void Aura
        if (f.overdrive >= 50) {
          ctx.save();
          ctx.shadowColor = f.overdrive >= 100 ? "#FCEE0A" : "#00F0FF";
          ctx.shadowBlur = 18;
          ctx.strokeStyle = f.overdrive >= 100 ? "rgba(252, 238, 10, 0.7)" : "rgba(0, 240, 255, 0.45)";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(0, -drawHeight / 2, drawWidth * 0.42, drawHeight * 0.48, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Hit-Stun Flash filter
        if (f.state === "HIT_STUN" || f.state === "COUNTER_HIT") {
          ctx.filter = "brightness(2) contrast(1.4)";
        }

        ctx.drawImage(
          kaiImg,
          coords.sx,
          coords.sy,
          coords.sw,
          coords.sh,
          -drawWidth / 2,
          -drawHeight,
          drawWidth,
          drawHeight
        );
        ctx.filter = "none";
        ctx.restore();
        return;
      }
    }

    // Fallback or Boss rendering
    let spriteUrl = isP1 ? KAI_ANIMATIONS.idle : bossAvatar;
    if (isP1) {
      if (f.state === "ATTACK_LIGHT" || f.state === "ATTACK_HEAVY" || f.state === "ATTACK_SPECIAL" || f.state === "ATTACK_SUPER") {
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
      const w = 120;
      const h = 150;

      if (f.state === "HIT_STUN" || f.state === "COUNTER_HIT") {
        ctx.filter = "brightness(1.8) saturate(2)";
      }

      ctx.drawImage(img, -w / 2, -h, w, h);
      ctx.filter = "none";
    }

    ctx.restore();
  };

  // Virtual Controls Trigger Helpers
  const handleTouchAttack = (type: "LIGHT" | "HEAVY" | "SPECIAL" | "SUPER") => {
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
    } else if (type === "SUPER") {
      inputs.superAttack = true;
      setTimeout(() => (inputs.superAttack = false), 60);
    }
  };

  return (
    <div className={`relative w-full max-w-5xl mx-auto flex flex-col justify-between p-2 sm:p-4 select-none font-mono ${className}`}>
      
      {/* ========================================================
          1. AAA BATTLE TOP HUD (MATCHING SCREENSHOT 20fd1373)
         ======================================================== */}
      <div className="relative z-20 flex items-center justify-between gap-2 sm:gap-4 px-3 py-2 rounded-2xl bg-[#0C1017]/95 border-2 border-white/10 backdrop-blur-md shadow-2xl mb-2">
        {/* LEFT PLAYER: AVATAR + NAME + TROPHY + BLUE HP BAR */}
        <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
          {/* Avatar with Angled Corner & Warning Pin */}
          <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden border-2 border-cyan-400 bg-black/80 shrink-0">
            <img src={KAI_ANIMATIONS.idle} alt="Kai" className="w-full h-full object-cover" />
            <div className="absolute top-0 right-0 w-3 h-3 bg-red-600 rounded-bl flex items-center justify-center text-[7px] font-black text-white">
              !
            </div>
          </div>

          <div className="flex-1 min-w-0 space-y-0.5">
            <div className="flex items-center justify-between text-[10px] sm:text-xs font-black">
              <span className="text-white truncate">Player Name</span>
              <span className="text-amber-400 font-bold shrink-0">9250 🏆</span>
            </div>
            {/* Blue HP Bar with numeric fraction */}
            <div className="relative w-full h-3.5 bg-black/90 rounded-md border border-cyan-500/50 overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-amber-400/80 transition-all duration-500"
                style={{ width: `${(p1TrailingHp / 3600) * 100}%` }}
              />
              <div
                className="relative h-full bg-gradient-to-r from-blue-600 via-cyan-500 to-[#00F0FF] transition-all duration-100"
                style={{ width: `${(p1Hp / 3600) * 100}%` }}
              />
              <span className="absolute inset-0 flex items-center justify-center text-[8px] font-black text-white/90 drop-shadow">
                {Math.round(p1Hp).toLocaleString()} / 3,500
              </span>
            </div>
          </div>
        </div>

        {/* CENTER MATCH HUD: BLUE SCORE [7] | TIMER [01:29.9] | RED SCORE [3] */}
        <div className="flex items-center gap-1.5 shrink-0 px-1 sm:px-2">
          {/* Blue Score */}
          <div className="w-7 sm:w-9 h-7 sm:h-8 rounded-lg bg-blue-600/90 border border-blue-400 flex items-center justify-center text-white font-black font-orbitron text-xs sm:text-sm shadow-[0_0_10px_rgba(37,99,235,0.8)]">
            7
          </div>

          {/* Center Timer */}
          <div className="px-2.5 py-1 rounded-xl bg-black/80 border border-white/20 flex flex-col items-center">
            <div className="text-xs sm:text-sm font-black font-orbitron text-white">
              01:{timerSec < 10 ? `0${timerSec}` : timerSec}.9
            </div>
            <div className="text-[7px] text-zinc-400 font-bold uppercase tracking-wider">
              MATCH TIME
            </div>
          </div>

          {/* Red Score */}
          <div className="w-7 sm:w-9 h-7 sm:h-8 rounded-lg bg-red-600/90 border border-red-400 flex items-center justify-center text-white font-black font-orbitron text-xs sm:text-sm shadow-[0_0_10px_rgba(239,68,68,0.8)]">
            3
          </div>
        </div>

        {/* RIGHT OPPONENT: TROPHY + NAME + RED HP BAR + AVATAR */}
        <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0 justify-end">
          <div className="flex-1 min-w-0 space-y-0.5 text-right">
            <div className="flex items-center justify-between text-[10px] sm:text-xs font-black">
              <span className="text-amber-400 font-bold shrink-0">8702 🏆</span>
              <span className="text-white truncate max-w-[110px]">{bossName}</span>
            </div>
            {/* Red HP Bar with numeric fraction */}
            <div className="relative w-full h-3.5 bg-black/90 rounded-md border border-red-500/50 overflow-hidden">
              <div
                className="absolute inset-y-0 right-0 bg-yellow-400/80 transition-all duration-500"
                style={{ width: `${(p2TrailingHp / bossMaxHp) * 100}%` }}
              />
              <div
                className="relative h-full bg-gradient-to-l from-red-600 via-rose-500 to-amber-500 transition-all duration-100 float-right"
                style={{ width: `${(p2Hp / bossMaxHp) * 100}%` }}
              />
              <span className="absolute inset-0 flex items-center justify-center text-[8px] font-black text-white/90 drop-shadow">
                {Math.round(p2Hp).toLocaleString()} / {bossMaxHp.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Boss Avatar */}
          <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden border-2 border-red-500 bg-black/80 shrink-0">
            <img src={bossAvatar} alt={bossName} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* ========================================================
          2. HIGH-SPEED 60 FPS HTML5 CANVAS STAGE
         ======================================================== */}
      <div className="relative w-full aspect-[16/9] min-h-[380px] sm:min-h-[460px] rounded-2xl overflow-hidden border-2 border-white/15 bg-black shadow-[0_0_50px_rgba(0,0,0,0.95)]">
        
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

        {/* ========================================================
            BATTLE INTRO OVERLAY (MATCHING SCREENSHOT 7e15e499)
           ======================================================== */}
        {isIntroActive && (
          <div className="absolute inset-0 z-40 bg-black/60 backdrop-blur-[2px] flex flex-col justify-between items-center py-6 px-4">
            {/* Top Red Warning Caution Banner */}
            <div className="w-full h-10 sm:h-12 bg-gradient-to-r from-red-600 via-rose-600 to-red-700 flex items-center justify-around overflow-hidden shadow-[0_0_30px_rgba(255,0,50,0.8)] border-y-2 border-red-400">
              {Array.from({ length: 6 }).map((_, i) => (
                <span
                  key={i}
                  className="text-white font-black font-orbitron text-sm sm:text-base tracking-widest italic uppercase drop-shadow"
                >
                  WARNING!!
                </span>
              ))}
            </div>

            {/* Center "RESCUE SURVIVOR!" Bracket Title */}
            <div className="relative my-auto flex flex-col items-center">
              <div className="h-[2px] w-48 sm:w-72 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
              <div className="py-3 px-8 text-2xl sm:text-4xl font-black font-orbitron text-amber-400 tracking-widest uppercase drop-shadow-[0_0_25px_rgba(251,191,36,0.8)]">
                RESCUE SURVIVOR!
              </div>
              <div className="h-[2px] w-48 sm:w-72 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
            </div>

            {/* Right Pulsing "GO! ▶" Button */}
            <button
              onClick={() => {
                triggerHaptic("win");
                play("win");
                setIsIntroActive(false);
              }}
              className="absolute right-4 sm:right-10 top-1/2 -translate-y-1/2 w-28 sm:w-36 h-16 sm:h-20 bg-gradient-to-r from-blue-600 via-cyan-500 to-[#00F0FF] hover:brightness-125 active:scale-95 text-white font-black font-orbitron text-2xl sm:text-3xl flex items-center justify-center gap-1 shadow-[0_0_40px_rgba(0,240,255,0.9)] cursor-pointer transition-all rounded-2xl border-2 border-white/40 animate-pulse"
              style={{ clipPath: "polygon(0 0, calc(100% - 18px) 0, 100% 50%, calc(100% - 18px) 100%, 0 100%)" }}
            >
              <span>GO!</span>
            </button>
          </div>
        )}

        {/* ========================================================
            IN-GAME BOTTOM BATTLE DECK & HUD OVERLAY (MATCHING SCREENSHOT 20fd1373)
           ======================================================== */}
        {!isIntroActive && (
          <div className="absolute inset-x-0 bottom-2 z-30 px-3 flex items-end justify-between gap-2 pointer-events-none">
            
            {/* BOTTOM LEFT: MINI TACTICAL RADAR FORMATION */}
            <div className="pointer-events-auto w-24 sm:w-32 h-24 sm:h-32 rounded-2xl bg-black/85 border border-cyan-500/40 p-2 flex flex-col justify-between backdrop-blur-md shadow-xl shrink-0">
              <div className="flex items-center justify-between text-[8px] font-black text-cyan-400">
                <span>RADAR</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              </div>
              <div className="relative flex-1 flex items-center justify-center">
                <div className="w-14 sm:w-18 h-14 sm:h-18 rotate-45 border border-cyan-500/30 flex items-center justify-center">
                  <div className="w-8 sm:w-10 h-8 sm:h-10 border border-cyan-500/50" />
                </div>
                {/* Operative Nodes */}
                <div className="absolute top-1 left-2 text-[10px]">⚠️</div>
                <div className="absolute bottom-2 left-3 text-[10px]">👤</div>
                <div className="absolute top-3 right-3 text-[10px]">💀</div>
                <div className="absolute center text-[10px]">🎯</div>
              </div>
            </div>

            {/* BOTTOM CENTER: 4 SURVIVOR SUPPORT CARDS (Tom, Zeta, Alpha, Bobby) */}
            <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-3 overflow-x-auto py-1">
              {tacticalDeck.map((card) => (
                <div
                  key={card.id}
                  onClick={() => handleTriggerAssist(card.id)}
                  className="relative w-16 sm:w-22 h-24 sm:h-30 rounded-xl bg-slate-900/90 border-2 border-white/20 p-1 flex flex-col justify-between hover:border-cyan-400 hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg shrink-0 overflow-hidden"
                >
                  {/* Hex Tier Badge & Cost Badge */}
                  <div className="flex items-center justify-between z-10">
                    <span className={`w-4 h-4 sm:w-5 sm:h-5 rounded text-[8px] sm:text-[9px] font-black text-white flex items-center justify-center ${card.tierBg}`}>
                      {card.tier}
                    </span>
                    <span className="px-1 rounded bg-black/70 text-[8px] font-black text-cyan-300">
                      {card.cost}
                    </span>
                  </div>

                  {/* Character Avatar */}
                  <div className="absolute inset-0 z-0">
                    <img src={card.avatar} alt={card.name} className="w-full h-full object-cover opacity-80" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  </div>

                  {/* Name & Energy Gauge */}
                  <div className="relative z-10 flex flex-col gap-0.5">
                    <div className="flex items-center text-[7px] text-amber-400">
                      {Array.from({ length: card.stars }).map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-black text-white uppercase truncate">
                      {card.name}
                    </span>
                    {/* Energy Bar */}
                    <div className="w-full h-1 bg-black/80 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full" style={{ width: `${card.energy}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* BOTTOM RIGHT: SPEED x4 + AUTO + PAUSE */}
            <div className="pointer-events-auto flex flex-col gap-1.5 shrink-0">
              <button
                onClick={() => {
                  triggerHaptic("tap");
                  play("click");
                  setBattleSpeed((prev) => (prev === "x1" ? "x2" : prev === "x2" ? "x4" : "x1"));
                }}
                className="px-2.5 py-1.5 rounded-xl bg-black/85 border border-white/20 text-white font-black text-[9px] sm:text-[10px] flex items-center gap-1 hover:bg-white/10 active:scale-95 transition-all cursor-pointer shadow-md"
              >
                <span>▶▶</span>
                <span>{battleSpeed}</span>
              </button>

              <button
                onClick={() => {
                  triggerHaptic("heavy");
                  play("click");
                  setIsAutoBattle((prev) => !prev);
                  toast(isAutoBattle ? "AUTO BATTLE OFF" : "AUTO BATTLE ENGAGED!");
                }}
                className={`px-2.5 py-1.5 rounded-xl border text-[9px] sm:text-[10px] font-black flex items-center gap-1 transition-all cursor-pointer shadow-md ${
                  isAutoBattle
                    ? "bg-[#00F0FF] text-black border-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.7)]"
                    : "bg-black/85 text-zinc-300 border-white/20 hover:bg-white/10"
                }`}
              >
                <span>⚡</span>
                <span>AUTO</span>
              </button>

              <button
                onClick={() => {
                  triggerHaptic("tap");
                  play("click");
                  setIsSpriteLabOpen(true);
                }}
                className="px-2.5 py-1.5 rounded-xl bg-cyan-950/80 border border-[#00F0FF]/50 text-[#00F0FF] font-black text-[9px] sm:text-[10px] flex items-center justify-center gap-1 hover:bg-[#00F0FF]/20 active:scale-95 transition-all cursor-pointer shadow-md"
                title="Preview Kai 16-Action Sprite Lab"
              >
                <span>🥋</span>
                <span>LAB</span>
              </button>

              <button
                onClick={() => {
                  triggerHaptic("tap");
                  play("click");
                  setIsPaused(true);
                }}
                className="w-8 h-8 self-end rounded-xl bg-black/85 border border-white/20 text-zinc-300 flex items-center justify-center hover:bg-white/10 active:scale-95 transition-all cursor-pointer shadow-md"
              >
                <Pause className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        )}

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
          {/* OVERDRIVE ULTIMATE BURST */}
          {p1Overdrive >= 100 && (
            <PinballButton
              colorVariant="gold"
              sizeVariant="md"
              icon={<Crown className="w-4 h-4 text-black animate-pulse" />}
              label="BURST"
              onClick={() => handleTouchAttack("SUPER")}
            />
          )}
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

      {/* Kai 16-Action Sprite Showcase Modal */}
      <KaiCharacterShowcaseModal
        isOpen={isSpriteLabOpen}
        onClose={() => setIsSpriteLabOpen(false)}
      />
    </div>
  );
}

export default CanvasFightingArena;
