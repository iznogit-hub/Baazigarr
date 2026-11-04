"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Swords, Shield, Zap, Sparkles } from "lucide-react";
import { PinballButton, PinballColor } from "@/components/ui/3d/PinballButton";
import { RhythmHitQuality } from "@/lib/rpg/rpg-combat-types";

export type FretStringCount = 3 | 6 | 8;

interface FretLane {
  id: string;
  name: string;
  key: string;
  color: PinballColor;
  hex: string;
  icon: React.ReactNode;
  actionType: "HEAL" | "STRIKE" | "PARRY" | "SHADOW" | "ASSIST_1" | "ASSIST_2";
}

const LANES_3: FretLane[] = [
  {
    id: "lane-heal",
    name: "HEAL",
    key: "Q",
    color: "emerald",
    hex: "#39FF14",
    icon: <Heart className="w-5 h-5 fill-current" />,
    actionType: "HEAL",
  },
  {
    id: "lane-strike",
    name: "STRIKE",
    key: "W",
    color: "gold",
    hex: "#FCEE0A",
    icon: <Swords className="w-5 h-5" />,
    actionType: "STRIKE",
  },
  {
    id: "lane-parry",
    name: "PARRY",
    key: "E",
    color: "cyan",
    hex: "#00F0FF",
    icon: <Shield className="w-5 h-5" />,
    actionType: "PARRY",
  },
];

interface FallingNote {
  id: string;
  laneIndex: number;
  progress: number; // 0 (top) to 1 (strike line)
  targetTime: number;
}

interface GuitarFretboardQTEProps {
  stringCount?: FretStringCount;
  bpm?: number;
  feverMultiplier?: number;
  onHitAction: (actionType: "HEAL" | "STRIKE" | "PARRY", quality: RhythmHitQuality) => void;
  className?: string;
}

export function GuitarFretboardQTE({
  stringCount = 3,
  bpm = 128,
  feverMultiplier = 1.0,
  onHitAction,
  className = "",
}: GuitarFretboardQTEProps) {
  const lanes = LANES_3; // Can expand to 6 or 8 lanes
  const [notes, setNotes] = useState<FallingNote[]>([]);
  const [flashingLane, setFlashingLane] = useState<number | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const lastSpawnRef = useRef<number>(Date.now());

  const beatIntervalMs = (60 / bpm) * 1000; // ~468ms at 128 BPM
  const travelDurationMs = beatIntervalMs * 3; // 3 full beats to slide down

  // Continuous Beat Animation Loop
  useEffect(() => {
    let active = true;

    const loop = () => {
      const now = Date.now();

      // Spawn new beat note periodically
      if (now - lastSpawnRef.current >= beatIntervalMs * 1.5) {
        lastSpawnRef.current = now;
        const randomLane = Math.floor(Math.random() * lanes.length);
        const newNote: FallingNote = {
          id: `note_${now}_${Math.random()}`,
          laneIndex: randomLane,
          progress: 0,
          targetTime: now + travelDurationMs,
        };
        setNotes((prev) => [...prev.slice(-8), newNote]);
      }

      // Update falling progress for all active notes
      setNotes((prev) =>
        prev
          .map((n) => {
            const timeLeft = n.targetTime - now;
            const progress = 1 - timeLeft / travelDurationMs;
            return { ...n, progress };
          })
          .filter((n) => n.progress <= 1.25) // Despawn after passing strike line
      );

      if (active) {
        animFrameRef.current = requestAnimationFrame(loop);
      }
    };

    animFrameRef.current = requestAnimationFrame(loop);
    return () => {
      active = false;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [bpm, travelDurationMs, lanes.length]);

  // Handle Player Strike on Fret Lane
  const handleStrikeLane = (laneIndex: number) => {
    const lane = lanes[laneIndex];
    if (!lane) return;

    // Trigger visual fret string laser flash
    setFlashingLane(laneIndex);
    setTimeout(() => setFlashingLane(null), 180);

    // Check closest note in this lane near strike line (progress ~ 1.0)
    const matchingNotes = notes.filter((n) => n.laneIndex === laneIndex);
    const closest = matchingNotes.sort(
      (a, b) => Math.abs(a.progress - 1.0) - Math.abs(b.progress - 1.0)
    )[0];

    let quality: RhythmHitQuality = "MISS";
    if (closest) {
      const diff = Math.abs(closest.progress - 1.0);
      if (diff <= 0.12) {
        quality = "PERFECT";
      } else if (diff <= 0.28) {
        quality = "GOOD";
      }
      // Remove struck note
      setNotes((prev) => prev.filter((n) => n.id !== closest.id));
    }

    onHitAction(lane.actionType as any, quality);
  };

  return (
    <div className={`relative w-full max-w-lg mx-auto flex flex-col items-center select-none ${className}`}>
      
      {/* ========================================================
          1. 3-STRING GUITAR FRETBOARD TRACK
         ======================================================== */}
      <div className="relative w-full h-44 sm:h-52 rounded-2xl bg-black/85 border-2 border-white/10 backdrop-blur-md overflow-hidden shadow-[inset_0_0_40px_rgba(0,0,0,0.9)]">
        
        {/* Horizontal Guitar Frets (Dividers across the fretboard) */}
        <div className="absolute inset-0 flex flex-col justify-between py-4 pointer-events-none opacity-25">
          <div className="w-full h-[1px] bg-white" />
          <div className="w-full h-[1px] bg-white" />
          <div className="w-full h-[1px] bg-white" />
          <div className="w-full h-[2px] bg-white/70 shadow-[0_0_8px_white]" />
        </div>

        {/* Vertical Metallic Strings */}
        <div className="absolute inset-0 grid grid-cols-3 pointer-events-none">
          {lanes.map((lane, idx) => (
            <div key={lane.id} className="relative flex items-center justify-center">
              {/* String Core Wire */}
              <div
                className={`w-[2px] h-full transition-all duration-150 ${
                  flashingLane === idx
                    ? "w-[4px] shadow-[0_0_20px_currentColor] brightness-200"
                    : "opacity-60"
                }`}
                style={{ backgroundColor: lane.hex, color: lane.hex }}
              />

              {/* Laser Flash Wave on Hit */}
              {flashingLane === idx && (
                <motion.div
                  initial={{ opacity: 0.9, scaleY: 0 }}
                  animate={{ opacity: 0, scaleY: 1 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-x-0 inset-y-0 bg-gradient-to-t from-white/80 via-transparent to-transparent pointer-events-none"
                  style={{ backgroundColor: `${lane.hex}33` }}
                />
              )}
            </div>
          ))}
        </div>

        {/* TARGET STRIKE LINE & SIGHT COLLAPSE RINGS */}
        <div className="absolute bottom-4 inset-x-0 h-10 flex items-center justify-around pointer-events-none z-20">
          {lanes.map((lane, idx) => (
            <div key={`target_${lane.id}`} className="relative flex items-center justify-center">
              {/* Stationary Target Circle */}
              <div
                className="w-10 h-10 rounded-full border-2 border-dashed flex items-center justify-center transition-transform"
                style={{ borderColor: lane.hex }}
              >
                <div
                  className="w-4 h-4 rounded-full opacity-60 animate-ping"
                  style={{ backgroundColor: lane.hex }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* FALLING RHYTHM ENERGY ORBS / POINTERS */}
        <div className="absolute inset-0 pointer-events-none z-10">
          {notes.map((note) => {
            const lane = lanes[note.laneIndex];
            if (!lane) return null;
            const topPct = Math.min(100, Math.max(0, note.progress * 82)); // 82% reaches target line

            return (
              <div
                key={note.id}
                style={{
                  left: `${(note.laneIndex * 100) / 3 + 100 / 6}%`,
                  top: `${topPct}%`,
                  color: lane.hex,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
              >
                {/* Glowing Beat Core */}
                <div
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white shadow-[0_0_16px_currentColor] flex items-center justify-center animate-pulse"
                  style={{ backgroundColor: lane.hex }}
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-white" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================
          2. ROUND 3D PINBALL STRIKE BUTTONS
         ======================================================== */}
      <div className="w-full mt-3 flex items-center justify-around px-2">
        {lanes.map((lane, idx) => (
          <div key={`btn_${lane.id}`} className="flex flex-col items-center">
            <PinballButton
              colorVariant={lane.color}
              sizeVariant="lg"
              icon={lane.icon}
              label={`[${lane.key}] ${lane.name}`}
              activePulse={flashingLane === idx}
              onClick={() => handleStrikeLane(idx)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default GuitarFretboardQTE;
