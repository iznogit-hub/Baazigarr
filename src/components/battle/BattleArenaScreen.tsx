"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Fighter } from "@/components/fighter-select/FighterSelectScreen";
import { KaiSpriteCharacter } from "@/components/fighter/KaiSpriteCharacter";
import { KaiAnimationKey } from "@/lib/rpg/kai-spritesheet-manifest";

interface BattleArenaScreenProps {
  p1Fighter?: Fighter | null;
  p2Fighter?: Fighter | null;
  onExitToHub?: () => void;
}

const SPRITE_MAP: Record<string, string> = {
  mira: "/assets/gameplay/fighters/mira_body.png",
  sena: "/assets/gameplay/fighters/sena_body.png",
  yuna: "/assets/gameplay/fighters/yuna_body.png",
  ren: "/assets/gameplay/fighters/ren_body.png",
  tao: "/assets/gameplay/fighters/tao_body.png",
  jin: "/assets/gameplay/fighters/jin_body.png",
};

type AttackType = "LIGHT" | "MEDIUM" | "HEAVY" | null;
type FighterState = "IDLE" | "WALK" | "DASH" | "JUMP" | "ATTACK" | "HITSTUN" | "BLOCKSTUN" | "KNOCKDOWN" | "LANDING";

export default function BattleArenaScreen({
  p1Fighter,
  p2Fighter,
  onExitToHub,
}: BattleArenaScreenProps) {
  // Fighter resolution (Player 1 uses official Kai test sprites)
  const p1Name = "KAI";
  const p2Name = (p2Fighter?.name || "SENA").toUpperCase();
  const p2Sprite = SPRITE_MAP[p2Name.toLowerCase()] || "/assets/gameplay/fighters/sena_body.png";

  // Match State
  const [currentRound, setCurrentRound] = useState(1);
  const [timer, setTimer] = useState(99);
  const [p1Health, setP1Health] = useState(100);
  const [p2Health, setP2Health] = useState(100);
  const [p1RoundsWon, setP1RoundsWon] = useState(0);
  const [p2RoundsWon, setP2RoundsWon] = useState(0);

  // Positions & Physics (percentages on screen)
  const [p1X, setP1X] = useState(24);
  const [p2X, setP2X] = useState(70);
  const [p1Y, setP1Y] = useState(0); // vertical jump offset in px
  const [p2Y, setP2Y] = useState(0);

  // States
  const [p1State, setP1State] = useState<FighterState>("IDLE");
  const [p2State, setP2State] = useState<FighterState>("IDLE");
  const [activeAttack, setActiveAttack] = useState<AttackType>(null);

  // Combo system
  const [comboCount, setComboCount] = useState(0);
  const comboResetTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Impact feedback
  const [hitstop, setHitstop] = useState(false);
  const [screenShake, setScreenShake] = useState(false);
  const [impactEffect, setImpactEffect] = useState<{ x: number; y: number; type: "slash" | "burst" } | null>(null);

  // Banners & Modals
  const [isPaused, setIsPaused] = useState(false);
  const [bannerRoundText, setBannerRoundText] = useState<string>("ROUND 1");
  const [showRoundBanner, setShowRoundBanner] = useState(true);
  const [showKoBanner, setShowKoBanner] = useState(false);
  const [showVictoryBanner, setShowVictoryBanner] = useState(false);
  const [matchOver, setMatchOver] = useState(false);

  // Movement Physics Refs
  const jumpVelocityRef = useRef(0);
  const isJumpingRef = useRef(false);
  const lastTapRef = useRef<{ key: string; time: number }>({ key: "", time: 0 });

  // 1. Initial Round Start Banner
  useEffect(() => {
    setShowRoundBanner(true);
    const t = setTimeout(() => {
      setShowRoundBanner(false);
    }, 2000);
    return () => clearTimeout(t);
  }, [currentRound]);

  // 2. Timer Countdown
  useEffect(() => {
    if (isPaused || showRoundBanner || showKoBanner || showVictoryBanner || timer <= 0) {
      return;
    }
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleRoundTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isPaused, showRoundBanner, showKoBanner, showVictoryBanner, timer]);

  // 3. Jump Physics Loop
  useEffect(() => {
    let animFrame: number;
    const gravity = 0.85;

    const updatePhysics = () => {
      if (isJumpingRef.current && !hitstop) {
        setP1Y((prev) => {
          jumpVelocityRef.current -= gravity;
          const next = prev + jumpVelocityRef.current;
          if (next <= 0) {
            isJumpingRef.current = false;
            jumpVelocityRef.current = 0;
            // Landing recovery frame
            setP1State("LANDING");
            setTimeout(() => setP1State("IDLE"), 110);
            return 0;
          }
          return next;
        });
      }
      animFrame = requestAnimationFrame(updatePhysics);
    };

    animFrame = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(animFrame);
  }, [hitstop]);

  // 4. Attack Execution & Hit Registration
  const triggerAttack = useCallback((type: AttackType) => {
    if (p1State === "ATTACK" || p1State === "HITSTUN" || p1State === "KNOCKDOWN" || p1State === "LANDING" || hitstop) {
      return;
    }

    setP1State("ATTACK");
    setActiveAttack(type);

    // Startup & Damage specs
    let startup = 80;
    let recovery = 120;
    let damage = 5;
    let range = 14;
    let pushback = 3;
    let hitstopDuration = 80;
    let isHeavy = false;

    if (type === "MEDIUM") {
      startup = 150;
      recovery = 200;
      damage = 11;
      range = 18;
      pushback = 5;
      hitstopDuration = 120;
    } else if (type === "HEAVY") {
      startup = 260;
      recovery = 360;
      damage = 22;
      range = 22;
      pushback = 9;
      hitstopDuration = 180;
      isHeavy = true;
    }

    // Startup window before hit check
    setTimeout(() => {
      // Hit detection: distance check between P1 and P2
      const distance = Math.abs(p1X - p2X);

      if (distance <= range && p2State !== "KNOCKDOWN") {
        // HIT CONNECTED!
        // Hitstop freeze
        setHitstop(true);
        setTimeout(() => setHitstop(false), hitstopDuration);

        // Screen shake on heavy attacks
        if (isHeavy) {
          setScreenShake(true);
          setTimeout(() => setScreenShake(false), 180);
        }

        // Spawn ink impact flash at contact point
        const impactX = (p1X + p2X) / 2;
        setImpactEffect({
          x: impactX,
          y: p1Y + 30,
          type: isHeavy ? "burst" : "slash",
        });
        setTimeout(() => setImpactEffect(null), 160);

        // Calculate Combo count
        setComboCount((prev) => {
          const next = prev + 1;
          if (comboResetTimerRef.current) clearTimeout(comboResetTimerRef.current);
          comboResetTimerRef.current = setTimeout(() => {
            setComboCount(0);
          }, 850);
          return next;
        });

        // Apply Damage
        setP2Health((prevHp) => {
          const newHp = Math.max(0, prevHp - damage);
          if (newHp <= 0) {
            handleRoundEnd("P1");
          }
          return newHp;
        });

        // Knockback displacement
        setP2X((prev) => Math.min(88, prev + pushback));

        // Knockdown vs Hitstun
        if (isHeavy || comboCount >= 4) {
          setP2State("KNOCKDOWN");
          setTimeout(() => {
            setP2State("IDLE");
          }, 650);
        } else {
          setP2State("HITSTUN");
          setTimeout(() => {
            setP2State("IDLE");
          }, 240);
        }
      }

      // Attack recovery window
      setTimeout(() => {
        setP1State("IDLE");
        setActiveAttack(null);
      }, recovery);
    }, startup);
  }, [p1State, hitstop, p1X, p2X, p1Y, p2State, comboCount]);

  // 5. Jump Trigger
  const triggerJump = useCallback(() => {
    if (isJumpingRef.current || p1State === "ATTACK" || p1State === "HITSTUN" || p1State === "KNOCKDOWN") return;
    isJumpingRef.current = true;
    jumpVelocityRef.current = 13.5;
    setP1State("JUMP");
  }, [p1State]);

  // 6. Dash Trigger (double tap direction or Shift)
  const triggerDash = useCallback((direction: "left" | "right") => {
    if (isJumpingRef.current || p1State === "DASH" || p1State === "ATTACK" || p1State === "HITSTUN") return;
    setP1State("DASH");
    const delta = direction === "right" ? 10 : -10;
    setP1X((prev) => Math.max(8, Math.min(86, prev + delta)));
    // Dash recovery
    setTimeout(() => {
      setP1State("IDLE");
    }, 180);
  }, [p1State]);

  // 7. Keyboard Input Controller
  useEffect(() => {
    if (isPaused || showRoundBanner || showKoBanner || showVictoryBanner || matchOver) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (hitstop) return;

      const now = Date.now();
      const doubleTapThreshold = 260;

      // Jump
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W" || e.key === " ") {
        triggerJump();
        return;
      }

      // Left Move & Dash
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        if (lastTapRef.current.key === "left" && now - lastTapRef.current.time < doubleTapThreshold) {
          triggerDash("left");
        } else {
          if (!isJumpingRef.current && p1State !== "ATTACK") {
            setP1State("WALK");
          }
          const moveStep = isJumpingRef.current ? 1.0 : 2.0;
          setP1X((prev) => Math.max(8, prev - moveStep));
        }
        lastTapRef.current = { key: "left", time: now };
        return;
      }

      // Right Move & Dash
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        if (lastTapRef.current.key === "right" && now - lastTapRef.current.time < doubleTapThreshold) {
          triggerDash("right");
        } else {
          if (!isJumpingRef.current && p1State !== "ATTACK") {
            setP1State("WALK");
          }
          const moveStep = isJumpingRef.current ? 1.0 : 2.0;
          setP1X((prev) => Math.min(86, prev + moveStep));
        }
        lastTapRef.current = { key: "right", time: now };
        return;
      }

      // Attacks: Light (J / Z), Medium (K / X), Heavy (L / C)
      if (e.key === "j" || e.key === "J" || e.key === "z" || e.key === "Z") {
        triggerAttack("LIGHT");
      } else if (e.key === "k" || e.key === "K" || e.key === "x" || e.key === "X") {
        triggerAttack("MEDIUM");
      } else if (e.key === "l" || e.key === "L" || e.key === "c" || e.key === "C") {
        triggerAttack("HEAVY");
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if ((e.key === "ArrowLeft" || e.key === "a" || e.key === "ArrowRight" || e.key === "d") && p1State === "WALK") {
        setP1State("IDLE");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [isPaused, showRoundBanner, showKoBanner, showVictoryBanner, matchOver, hitstop, p1State, triggerAttack, triggerJump, triggerDash]);

  // 8. Round End / Timeout Handling
  const handleRoundEnd = (winner: "P1" | "P2") => {
    setShowKoBanner(true);

    if (winner === "P1") {
      const nextP1Wins = p1RoundsWon + 1;
      setP1RoundsWon(nextP1Wins);
      if (nextP1Wins >= 2) {
        // Match Over - VICTORY
        setTimeout(() => {
          setShowKoBanner(false);
          setShowVictoryBanner(true);
          setMatchOver(true);
        }, 1600);
        return;
      }
    } else {
      const nextP2Wins = p2RoundsWon + 1;
      setP2RoundsWon(nextP2Wins);
      if (nextP2Wins >= 2) {
        // Opponent Match Over
        setTimeout(() => {
          setMatchOver(true);
        }, 1600);
        return;
      }
    }

    // Reset for next round (Best of 3)
    setTimeout(() => {
      setShowKoBanner(false);
      setCurrentRound((prev) => {
        const nextRound = prev + 1;
        setBannerRoundText(nextRound >= 3 ? "FINAL ROUND" : `ROUND ${nextRound}`);
        return nextRound;
      });
      setP1Health(100);
      setP2Health(100);
      setP1X(24);
      setP2X(70);
      setP1Y(0);
      setP2Y(0);
      setP1State("IDLE");
      setP2State("IDLE");
      setTimer(99);
      setComboCount(0);
    }, 2400);
  };

  const handleRoundTimeout = () => {
    if (p1Health > p2Health) {
      handleRoundEnd("P1");
    } else {
      handleRoundEnd("P2");
    }
  };

  // Facing calculation
  const p1FacesRight = p1X <= p2X;
  const p2FacesLeft = p2X >= p1X;

  // Kai 16-Action Sprite Sheet Animation Selector
  const getKaiAnimation = useCallback((): KaiAnimationKey => {
    if (showVictoryBanner) return "victory";
    if (showKoBanner && p1Health <= 0) return "defeat";
    if (p1State === "KNOCKDOWN") return "knockdown";
    if (p1State === "HITSTUN") return "hitLight";
    if (p1State === "BLOCKSTUN") return "block";
    if (p1State === "DASH") return "dodge";
    if (p1State === "JUMP") return "dodge";
    if (p1State === "ATTACK") {
      if (activeAttack === "LIGHT") return "lightAttack";
      if (activeAttack === "MEDIUM") return "throwCard";
      if (activeAttack === "HEAVY") return "heavyAttack";
    }
    if (p1State === "WALK") return "walk";
    return "idle";
  }, [showVictoryBanner, showKoBanner, p1Health, p1State, activeAttack]);

  return (
    <div
      className={`fixed inset-0 z-[999999] w-screen h-[100dvh] overflow-hidden bg-black flex items-center justify-center select-none ${
        screenShake ? "animate-[shake_0.15s_ease-in-out_infinite]" : ""
      }`}
      style={{ userSelect: "none", touchAction: "none" }}
    >
      {/* =========================================================================
          STAGE: Ancient Temple Ruins Night Stage (Full-bleed 16:9, object-fit: cover)
          ========================================================================= */}
      <img
        src="/assets/gameplay/stage_temple_ruins_night.jpg"
        alt="Ancient Temple Ruins Night Stage"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        draggable={false}
      />

      {/* =========================================================================
          COMBO COUNTER (Left side of screen, matching video reference)
          ========================================================================= */}
      {comboCount >= 2 && (
        <div className="absolute left-6 sm:left-12 top-[34%] z-30 flex flex-col items-start pointer-events-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] animate-pulse">
          <div className="flex items-baseline gap-2">
            <span className="font-sans font-black text-4xl sm:text-6xl text-[#C73E2E] tracking-tighter">
              {comboCount}
            </span>
            <span className="font-sans font-bold text-lg sm:text-2xl text-[#F5F2EB] tracking-[0.2em] uppercase">
              COMBO
            </span>
          </div>
        </div>
      )}

      {/* =========================================================================
          FIGHTERS ON GROUND PLANE (Solid Stone Platform, No Floating)
          ========================================================================= */}
      {/* P1 Fighter: KAI 16-Action Sprite Sheet Animation Engine */}
      <div
        className="absolute bottom-[17.5%] sm:bottom-[18%] flex flex-col items-center pointer-events-none z-10 transition-[left] duration-75"
        style={{
          left: `${p1X}%`,
          transform: `translateY(-${p1Y}px)`,
        }}
      >
        {/* Ground Contact Shadow (anchored, scales and fades with jump height) */}
        <div
          className="w-28 sm:w-36 h-3.5 bg-black/65 rounded-full blur-[3px] -mb-1 transition-all duration-75"
          style={{
            transform: `scale(${Math.max(0.35, 1 - p1Y / 150)})`,
            opacity: Math.max(0.2, 1 - p1Y / 170),
          }}
        />
        <KaiSpriteCharacter
          animation={getKaiAnimation()}
          facing={p1FacesRight ? 1 : -1}
          width={240}
          height={270}
          showShadow={false}
          isHitStun={p1State === "HITSTUN"}
          className="select-none pointer-events-none"
        />
      </div>

      {/* P2 Fighter */}
      <div
        className="absolute bottom-[17.5%] sm:bottom-[18.5%] flex flex-col items-center pointer-events-none z-10 transition-[left] duration-75"
        style={{
          left: `${p2X}%`,
          transform: `translateY(-${p2Y}px)`,
        }}
      >
        {/* Ground Contact Shadow */}
        <div
          className="w-28 sm:w-36 h-4 bg-black/60 rounded-full blur-[4px] -mb-2 transition-all duration-75"
          style={{
            transform: `scale(${Math.max(0.4, 1 - p2Y / 160)})`,
            opacity: Math.max(0.2, 1 - p2Y / 180),
          }}
        />
        <img
          src={p2Sprite}
          alt={p2Name}
          className={`h-[42vh] sm:h-[48vh] max-h-[380px] w-auto object-contain select-none transition-all duration-100 ${
            p2FacesLeft ? "scale-x-[-1]" : "scale-x-1"
          } ${
            p2State === "HITSTUN"
              ? "brightness-150 contrast-125 translate-x-2 filter-none"
              : p2State === "KNOCKDOWN"
              ? "rotate-[85deg] translate-y-12 opacity-85"
              : ""
          }`}
          draggable={false}
        />
      </div>

      {/* =========================================================================
          IMPACT FLASH VFX (Ink Splash Bursts, No Cyber Neon)
          ========================================================================= */}
      {impactEffect && (
        <div
          className="absolute z-30 pointer-events-none -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${impactEffect.x}%`,
            bottom: `calc(28% + ${impactEffect.y}px)`,
          }}
        >
          <img
            src={
              impactEffect.type === "slash"
                ? "/assets/gameplay/vfx/impact_claw_slash.png"
                : "/assets/gameplay/vfx/impact_star_burst.png"
            }
            alt="Impact Flash"
            className="w-24 h-24 sm:w-32 sm:h-32 object-contain animate-ping drop-shadow-[0_0_12px_rgba(199,62,46,0.9)]"
            draggable={false}
          />
        </div>
      )}

      {/* =========================================================================
          AUTHENTIC FIGHTING HUD (Matching HUD Template Exactly)
          ========================================================================= */}
      <div className="absolute top-2 sm:top-3 left-1/2 -translate-x-1/2 w-[96%] max-w-[980px] z-20 pointer-events-none">
        <div className="relative w-full aspect-[984/154]">
          {/* P1 Health Bar Fill (left side, drains from right to left) */}
          <div className="absolute top-[28%] left-[3.5%] w-[41%] h-[26%] bg-[#18181B] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#C73E2E] via-[#D94837] to-[#C79748] transition-all duration-150"
              style={{ width: `${p1Health}%`, float: "right" }}
            />
          </div>

          {/* P2 Health Bar Fill (right side, drains from left to right) */}
          <div className="absolute top-[28%] right-[3.5%] w-[41%] h-[26%] bg-[#18181B] overflow-hidden">
            <div
              className="h-full bg-gradient-to-l from-[#C73E2E] via-[#D94837] to-[#C79748] transition-all duration-150"
              style={{ width: `${p2Health}%` }}
            />
          </div>

          {/* Master Calligraphic HUD Frame Asset */}
          <img
            src="/assets/gameplay/hud/hud_top_bar.png"
            alt="Fighting HUD Frame"
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none drop-shadow-md"
            draggable={false}
          />

          {/* P1 Round Indicators (3 circles on left) */}
          <div className="absolute bottom-[14%] left-[8.5%] flex items-center gap-2 sm:gap-2.5">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all ${
                  idx < p1RoundsWon ? "bg-[#C73E2E] shadow-[0_0_6px_#C73E2E]" : "bg-transparent"
                }`}
              />
            ))}
          </div>

          {/* P2 Round Indicators (3 circles on right) */}
          <div className="absolute bottom-[14%] right-[8.5%] flex items-center gap-2 sm:gap-2.5">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all ${
                  idx < p2RoundsWon ? "bg-[#C73E2E] shadow-[0_0_6px_#C73E2E]" : "bg-transparent"
                }`}
              />
            ))}
          </div>

          {/* Center Timer ("99" down to 0) */}
          <div className="absolute top-[16%] left-1/2 -translate-x-1/2 w-[18%] h-[68%] flex items-center justify-center">
            <span className="font-sans font-black text-2xl sm:text-4xl text-[#F5F2EB] tracking-tighter drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
              {timer}
            </span>
          </div>

          {/* Fighter Name Labels */}
          <div className="absolute -bottom-4 left-[4%] text-[10px] sm:text-[11px] font-sans font-bold tracking-[0.2em] text-[#F5F2EB] drop-shadow-md uppercase">
            {p1Name}
          </div>
          <div className="absolute -bottom-4 right-[4%] text-[10px] sm:text-[11px] font-sans font-bold tracking-[0.2em] text-[#F5F2EB] drop-shadow-md uppercase">
            {p2Name}
          </div>
        </div>
      </div>

      {/* =========================================================================
          BOTTOM HUD: SUPER/SPECIAL METERS (Left P1, Right P2 Mirror)
          ========================================================================= */}
      {/* Bottom Left: P1 Super Meter */}
      <div className="absolute bottom-3 left-4 sm:bottom-4 sm:left-6 z-20 pointer-events-none">
        <img
          src="/assets/gameplay/hud/super_meter_p1.png"
          alt="P1 Super Meter"
          className="h-9 sm:h-11 w-auto object-contain select-none drop-shadow-md"
          draggable={false}
        />
      </div>

      {/* Bottom Right: P2 Super Meter (Mirrored) */}
      <div className="absolute bottom-3 right-4 sm:bottom-4 sm:right-6 z-20 pointer-events-none">
        <img
          src="/assets/gameplay/hud/super_meter_p1.png"
          alt="P2 Super Meter"
          className="h-9 sm:h-11 w-auto object-contain select-none drop-shadow-md scale-x-[-1]"
          draggable={false}
        />
      </div>

      {/* =========================================================================
          ON-SCREEN ACTION TOUCH CONTROLS (For mobile landscape & touch accessibility)
          ========================================================================= */}
      <div className="absolute bottom-4 right-20 sm:right-28 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={() => triggerAttack("LIGHT")}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#18181B]/85 hover:bg-[#18181B] active:scale-90 text-[#F5F2EB] border border-[#F5F2EB]/40 font-sans font-bold text-xs uppercase cursor-pointer flex items-center justify-center shadow-md"
          aria-label="Light Attack"
        >
          L
        </button>
        <button
          type="button"
          onClick={() => triggerAttack("MEDIUM")}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#18181B]/85 hover:bg-[#18181B] active:scale-90 text-[#C79748] border border-[#C79748]/60 font-sans font-bold text-xs uppercase cursor-pointer flex items-center justify-center shadow-md"
          aria-label="Medium Attack"
        >
          M
        </button>
        <button
          type="button"
          onClick={() => triggerAttack("HEAVY")}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#6A2119]/90 hover:bg-[#6A2119] active:scale-90 text-white border border-[#C73E2E] font-sans font-bold text-xs uppercase cursor-pointer flex items-center justify-center shadow-md"
          aria-label="Heavy Attack"
        >
          H
        </button>
      </div>

      {/* =========================================================================
          PAUSE BUTTON (Top Right Corner)
          ========================================================================= */}
      <button
        type="button"
        onClick={() => setIsPaused((prev) => !prev)}
        aria-label="Pause Game"
        className="absolute top-4 right-4 sm:top-5 sm:right-6 z-30 p-0 bg-transparent border-none outline-none cursor-pointer hover:opacity-80 active:scale-95 transition-all"
      >
        <img
          src="/assets/gameplay/hud/btn_pause.png"
          alt="Pause"
          className="w-8 h-8 sm:w-10 sm:h-10 select-none pointer-events-none drop-shadow-md"
          draggable={false}
        />
      </button>

      {/* =========================================================================
          BANNERS: ROUND START, K.O., VICTORY
          ========================================================================= */}
      {/* Round Start Banner */}
      {showRoundBanner && (
        <div className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none">
          <img
            src="/assets/gameplay/hud/banner_round_1.png"
            alt={bannerRoundText}
            className="w-[320px] sm:w-[440px] h-auto object-contain drop-shadow-2xl select-none"
            draggable={false}
          />
        </div>
      )}

      {/* K.O. Explosion Banner */}
      {showKoBanner && (
        <div className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none">
          <img
            src="/assets/gameplay/hud/banner_ko.png"
            alt="K.O."
            className="w-[280px] sm:w-[380px] h-auto object-contain drop-shadow-2xl select-none"
            draggable={false}
          />
        </div>
      )}

      {/* VICTORY Banner (Final Match Result) */}
      {showVictoryBanner && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/45">
          <img
            src="/assets/gameplay/hud/banner_victory.png"
            alt="VICTORY"
            className="w-[340px] sm:w-[480px] h-auto object-contain drop-shadow-2xl select-none mb-6"
            draggable={false}
          />
          <button
            type="button"
            onClick={onExitToHub}
            className="px-6 py-2.5 bg-[#18181B] text-[#F5F2EB] border-2 border-[#C73E2E] font-sans font-bold text-xs tracking-[0.2em] uppercase hover:bg-[#27272A] active:scale-95 transition-all cursor-pointer shadow-lg"
          >
            RETURN TO HUB
          </button>
        </div>
      )}

      {/* =========================================================================
          PAUSE OVERLAY
          ========================================================================= */}
      {isPaused && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="w-full max-w-[280px] bg-[#FAF8F4] border-2 border-[#18181B] shadow-[8px_8px_0px_#18181B] p-5 flex flex-col items-center select-none">
            <div className="text-sm font-sans font-bold text-[#18181B] tracking-[0.2em] uppercase mb-4">
              MATCH PAUSED
            </div>
            <button
              type="button"
              onClick={() => setIsPaused(false)}
              className="w-full py-2.5 bg-[#18181B] text-[#FAF8F4] font-sans font-bold text-xs tracking-[0.2em] uppercase mb-2 hover:bg-[#27272A] active:scale-[0.98] transition-all cursor-pointer"
            >
              RESUME
            </button>
            <button
              type="button"
              onClick={onExitToHub}
              className="w-full py-2 bg-transparent text-[#18181B] border border-[#18181B]/40 font-sans font-semibold text-xs tracking-[0.2em] uppercase hover:bg-black/5 active:scale-[0.98] transition-all cursor-pointer"
            >
              QUIT TO HUB
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
