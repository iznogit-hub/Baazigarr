"use client";

import React from "react";
import { Zap, Skull, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { HackerText } from "@/components/ui/hacker-text";
import { motion } from "framer-motion";

interface PlayerNodeProps {
  name: string;
  avatar?: string;
  tokens: number;
  isActive: boolean;
  isBlind?: boolean;
  hasPacked?: boolean;
  variant?: "operative" | "boss";
}

export default function PlayerNode({
  name,
  avatar,
  tokens,
  isActive,
  isBlind,
  hasPacked,
  variant = "boss",
}: PlayerNodeProps) {
  const isBoss = variant === "boss";

  return (
    <div
      className={cn(
        "flex flex-col items-center transition-all duration-500 z-20",
        hasPacked ? "opacity-35 grayscale" : "opacity-100",
        isActive && !hasPacked ? "scale-[1.04]" : "scale-100"
      )}
    >
      <div
        className={cn(
          "relative w-[76px] h-[76px] md:w-20 md:h-20 rounded-full border-[3px] shadow-2xl transition-all duration-300 overflow-hidden",
          isActive && !isBoss
            ? "border-cyan-400 shadow-[0_0_28px_rgba(6,182,212,0.35)]"
            : "border-neutral-800",
          isActive && isBoss
            ? "border-purple-500 shadow-[0_0_28px_rgba(168,85,247,0.35)]"
            : ""
        )}
      >
        <img
          src={avatar || "/avatars/default.jpg"}
          alt={name}
          className="w-full h-full object-cover contrast-125 saturate-[0.65]"
        />

        {hasPacked && (
          <div className="absolute inset-0 bg-red-950/85 flex items-center justify-center backdrop-blur-[2px]">
            <Skull size={26} className="text-red-500 drop-shadow-md" />
          </div>
        )}

        {isActive && !hasPacked && (
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={cn(
              "absolute -top-0.5 -right-0.5 w-6 h-6 rounded-full flex items-center justify-center border-2 border-black shadow-lg",
              isBoss ? "bg-purple-500" : "bg-cyan-400"
            )}
          >
            {isBoss ? (
              <ShieldAlert size={12} className="text-black" />
            ) : (
              <Zap size={12} className="text-black fill-black" />
            )}
          </motion.div>
        )}
      </div>

      <div
        className={cn(
          "mt-2.5 px-4 py-1.5 rounded-lg border flex flex-col items-center backdrop-blur-md transition-colors",
          isActive && !isBoss
            ? "bg-cyan-950/70 border-cyan-500/45"
            : "bg-black/85 border-white/10",
          isActive && isBoss ? "bg-purple-950/70 border-purple-500/45" : ""
        )}
      >
        <span
          className={cn(
            "text-[11px] font-black uppercase tracking-widest",
            isBoss ? "text-purple-100" : "text-white"
          )}
        >
          <HackerText text={name} speed={20} />
        </span>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span
            className={cn(
              "font-mono text-[9px] font-bold transition-colors",
              isBoss ? "text-purple-400" : "text-cyan-400"
            )}
          >
            {tokens.toLocaleString()} Tkns
          </span>
          {isBlind && (
            <span className="text-[8px] bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded uppercase font-black border border-red-500/30">
              Blind
            </span>
          )}
        </div>
      </div>
    </div>
  );
}