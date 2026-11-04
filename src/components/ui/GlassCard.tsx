"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "dark" | "tinted" | "cyber" | "wireframe";
  specularBorder?: boolean;
}

/**
 * APPLE DARK NEUMORPHIC FROSTED OBSIDIAN GLASS
 * Replaces flat cards with high-speed, optical depth glass panels.
 */
export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ children, variant = "dark", specularBorder = true, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden transition-all duration-200",
          // Base Frosted Glass
          "bg-[#0A0C13]/75 backdrop-blur-xl saturate-180",
          // Specular highlights
          specularBorder && "border-t border-white/20 border-x border-white/8 border-b border-black/80",
          // Deep drop shadow + inner specular bounce
          "shadow-[inset_0_1px_1px_rgba(255,255,255,0.14),0_12px_32px_rgba(0,0,0,0.85)]",
          "rounded-2xl",
          // Variant options
          variant === "tinted" && "bg-gradient-to-b from-[#11131E]/85 to-[#08090E]/90 border-cyan-500/25",
          variant === "cyber" && "border-[#FCEE0A]/30 bg-[#0E0F17]/85 shadow-[0_0_25px_rgba(252,238,10,0.08)]",
          variant === "wireframe" && "bg-black/90 border border-white/10 backdrop-blur-none shadow-none",
          className
        )}
        {...props}
      >
        {/* Subtle Ambient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

        {/* Content Container */}
        <div className="relative z-10">{children}</div>
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";
export default GlassCard;
