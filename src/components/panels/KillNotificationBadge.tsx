"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { triggerHaptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";

export type KillTier = "DOUBLE" | "TRIPLE" | "QUADRA" | "PENTA" | "LEGENDARY";

export interface KillBadgeConfig {
  label: string;
  color: string;
  borderColor: string;
  shadowColor: string;
}

export const KILL_TIERS_META: Record<KillTier, KillBadgeConfig> = {
  DOUBLE: {
    label: "DOUBLE KILL!",
    color: "text-[#FCEE0A]",
    borderColor: "border-[#FCEE0A]",
    shadowColor: "rgba(252, 238, 10, 0.6)",
  },
  TRIPLE: {
    label: "TRIPLE KILL!",
    color: "text-[#FF7700]",
    borderColor: "border-[#FF7700]",
    shadowColor: "rgba(255, 119, 0, 0.6)",
  },
  QUADRA: {
    label: "QUADRA KILL!",
    color: "text-[#FF2A4D]",
    borderColor: "border-[#FF2A4D]",
    shadowColor: "rgba(255, 42, 77, 0.7)",
  },
  PENTA: {
    label: "PENTA KILL!",
    color: "text-[#B026FF]",
    borderColor: "border-[#B026FF]",
    shadowColor: "rgba(176, 38, 255, 0.7)",
  },
  LEGENDARY: {
    label: "LEGENDARY KILL!",
    color: "text-[#00F0FF]",
    borderColor: "border-[#00F0FF]",
    shadowColor: "rgba(0, 240, 255, 0.8)",
  },
};

interface KillNotificationBadgeProps {
  tier: KillTier | null;
  onDismiss: () => void;
}

export function KillNotificationBadge({ tier, onDismiss }: KillNotificationBadgeProps) {
  useEffect(() => {
    if (tier) {
      triggerHaptic("heavy");
      const timer = setTimeout(() => {
        onDismiss();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [tier, onDismiss]);

  if (!tier) return null;

  const meta = KILL_TIERS_META[tier];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.5, y: -40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 1.3, y: -20 }}
        transition={{ type: "spring", damping: 15, stiffness: 350 }}
        className="fixed top-24 left-1/2 -translate-x-1/2 z-50 pointer-events-none select-none font-mono flex flex-col items-center"
      >
        {/* Cyber Wings Frame */}
        <div
          className={cn(
            "relative px-8 py-2 rounded-xl bg-black/90 border-2 backdrop-blur-md flex items-center justify-center shadow-2xl",
            meta.borderColor
          )}
          style={{
            boxShadow: `0 0 35px ${meta.shadowColor}`,
            clipPath: "polygon(15% 0%, 85% 0%, 100% 50%, 85% 100%, 15% 100%, 0% 50%)",
          }}
        >
          <span className={cn("text-lg sm:text-2xl font-black uppercase tracking-widest italic", meta.color)}>
            {meta.label}
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
