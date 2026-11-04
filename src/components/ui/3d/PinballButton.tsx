"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";

export type PinballColor = "gold" | "cyan" | "rose" | "emerald" | "purple" | "obsidian";
export type PinballSize = "sm" | "md" | "lg" | "xl";

interface PinballButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  colorVariant?: PinballColor;
  sizeVariant?: PinballSize;
  icon?: React.ReactNode;
  label?: string;
  badge?: string;
  activePulse?: boolean;
}

// 0MS ZERO-LATENCY ACOUSTIC CRUNCH SYNTH
function playMechanicalCrunch() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // 1. Transient Click / Snap (White Noise Burst)
    const bufferSize = ctx.sampleRate * 0.02; // 20ms burst
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = buffer;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "highpass";
    noiseFilter.frequency.setValueAtTime(1400, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.4, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

    whiteNoise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    whiteNoise.start(now);

    // 2. Heavy Sub-Punch Thump (Pitch Drop 180Hz -> 45Hz)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.05);

    oscGain.gain.setValueAtTime(0.6, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.07);
  } catch {}
}

const COLOR_MAP: Record<PinballColor, {
  dome: string;
  glow: string;
  border: string;
  text: string;
  shadow: string;
}> = {
  gold: {
    dome: "bg-gradient-to-b from-[#FCEE0A] via-[#E5B800] to-[#996D00]",
    glow: "shadow-[0_0_20px_rgba(252,238,10,0.5)]",
    border: "border-[#FFF885]",
    text: "text-black",
    shadow: "shadow-[0_6px_0_#5C4300,0_12px_24px_rgba(0,0,0,0.8)]",
  },
  cyan: {
    dome: "bg-gradient-to-b from-[#70FFFF] via-[#00D4FF] to-[#006A80]",
    glow: "shadow-[0_0_20px_rgba(0,240,255,0.5)]",
    border: "border-[#C2FFFF]",
    text: "text-black",
    shadow: "shadow-[0_6px_0_#003E4D,0_12px_24px_rgba(0,0,0,0.8)]",
  },
  rose: {
    dome: "bg-gradient-to-b from-[#FF6B8B] via-[#FF0055] to-[#80002A]",
    glow: "shadow-[0_0_20px_rgba(255,0,85,0.5)]",
    border: "border-[#FFA6BE]",
    text: "text-white",
    shadow: "shadow-[0_6px_0_#4D0019,0_12px_24px_rgba(0,0,0,0.8)]",
  },
  emerald: {
    dome: "bg-gradient-to-b from-[#7DFF85] via-[#20E040] to-[#0B6619]",
    glow: "shadow-[0_0_20px_rgba(32,224,64,0.5)]",
    border: "border-[#B8FFBC]",
    text: "text-black",
    shadow: "shadow-[0_6px_0_#063D0E,0_12px_24px_rgba(0,0,0,0.8)]",
  },
  purple: {
    dome: "bg-gradient-to-b from-[#D885FF] via-[#A820FF] to-[#4F0780]",
    glow: "shadow-[0_0_20px_rgba(168,32,255,0.5)]",
    border: "border-[#EBB8FF]",
    text: "text-white",
    shadow: "shadow-[0_6px_0_#2B0447,0_12px_24px_rgba(0,0,0,0.8)]",
  },
  obsidian: {
    dome: "bg-gradient-to-b from-[#2B2D38] via-[#171821] to-[#0B0C10]",
    glow: "shadow-[0_0_15px_rgba(255,255,255,0.1)]",
    border: "border-white/30",
    text: "text-white",
    shadow: "shadow-[0_6px_0_#050508,0_12px_24px_rgba(0,0,0,0.9)]",
  },
};

const SIZE_MAP: Record<PinballSize, string> = {
  sm: "w-10 h-10 text-xs",
  md: "w-13 h-13 text-sm",
  lg: "w-16 h-16 text-base",
  xl: "w-20 h-20 text-lg",
};

export const PinballButton = React.forwardRef<HTMLButtonElement, PinballButtonProps>(
  (
    {
      colorVariant = "gold",
      sizeVariant = "md",
      icon,
      label,
      badge,
      activePulse = false,
      className,
      onClick,
      disabled,
      ...props
    },
    ref
  ) => {
    const { play } = useSfx();
    const style = COLOR_MAP[colorVariant];
    const size = SIZE_MAP[sizeVariant];

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      playMechanicalCrunch();
      triggerHaptic("heavy");
      if (onClick) onClick(e);
    };

    return (
      <div className="relative inline-flex flex-col items-center group select-none">
        {/* Outer 3D Socket Ring (Casing) */}
        <div className="relative p-1 rounded-full bg-gradient-to-b from-white/20 via-black/80 to-black border border-white/10 shadow-[0_8px_16px_rgba(0,0,0,0.95)]">
          <button
            ref={ref}
            type="button"
            disabled={disabled}
            onClick={handleClick}
            className={cn(
              "relative rounded-full flex items-center justify-center font-mono font-black transition-all cursor-pointer",
              "border-2",
              style.dome,
              style.border,
              style.text,
              style.shadow,
              size,
              // Physical Plunger Depression on Click
              "active:translate-y-1.5 active:shadow-[0_1px_0_rgba(0,0,0,0.8),0_2px_6px_rgba(0,0,0,0.7)]",
              disabled && "opacity-40 grayscale cursor-not-allowed active:translate-y-0",
              activePulse && style.glow,
              className
            )}
            {...props}
          >
            {/* Specular Curved Glare Arc at Top of Dome */}
            <span className="absolute top-1 left-2 right-2 h-1/3 rounded-full bg-gradient-to-b from-white/70 via-white/25 to-transparent pointer-events-none opacity-90" />

            {/* Bottom Inner Shadow for 3D Convex Curvature */}
            <span className="absolute inset-x-2 bottom-1 h-1/4 rounded-full bg-black/40 blur-[1px] pointer-events-none" />

            {/* Centered Icon or Content */}
            <span className="relative z-10 flex items-center justify-center drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
              {icon}
            </span>

            {/* Optional Small Pip Badge */}
            {badge && (
              <span className="absolute -top-1 -right-1 px-1.5 py-0.2 rounded-full bg-rose-600 text-[8px] font-black text-white border border-black shadow-md">
                {badge}
              </span>
            )}
          </button>
        </div>

        {/* Optional Label Beneath Button */}
        {label && (
          <span className="mt-1 text-[9px] font-mono font-black tracking-wider uppercase text-white/80 group-hover:text-white transition-colors">
            {label}
          </span>
        )}
      </div>
    );
  }
);

PinballButton.displayName = "PinballButton";
