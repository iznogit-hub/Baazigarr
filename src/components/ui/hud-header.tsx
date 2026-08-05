"use client";

import React from "react";
import { TransitionLink } from "@/components/ui/transition-link";
import { buttonVariants } from "@/components/ui/button";
import { ArrowLeft, type LucideIcon } from "lucide-react";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";

interface HudHeaderProps {
  title: string;
  icon: LucideIcon | React.ComponentType<{ className?: string }>; 
  telemetry: React.ReactNode;
  dotColor?: string; 
  textColor?: string; 
  borderColor?: string; 
  backgroundColor?: string; 
}

export function HudHeader({
  title,
  icon: Icon,
  telemetry,
  dotColor = "bg-primary",
  textColor = "text-primary",
  borderColor = "border-primary/50",
  backgroundColor = "bg-primary/10",
}: HudHeaderProps) {
  const { play } = useSfx();

  return (
    <div className="absolute top-0 left-0 right-0 pt-24 md:pt-32 px-6 md:px-12 flex justify-between items-start pointer-events-none z-30">
      
      <div className="pointer-events-auto">
        <TransitionLink 
          href="/dashboard"
          onMouseEnter={() => play("hover")}
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "group flex items-center gap-3 text-muted-foreground hover:text-primary pl-0 hover:bg-transparent transition-colors"
          )}
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-border bg-background/80 backdrop-blur-md group-hover:border-primary group-hover:glow-pink transition-all">
            <ArrowLeft className="w-5 h-5 text-foreground group-hover:text-primary" />
          </div>
          <span className="flex flex-col items-start text-xs font-mono">
            <span className="uppercase tracking-[0.2em] font-black text-foreground group-hover:text-primary text-glow-pink transition-colors">Abort</span>
            <div className="h-[2px] w-0 bg-primary group-hover:w-full transition-all duration-300 shadow-[0_0_10px_rgba(255,0,127,0.8)]" />
          </span>
        </TransitionLink>
      </div>

      <div className="floating-header flex flex-col items-end gap-2">
        <div className={cn("flex items-center gap-3 border-2 px-5 py-2 backdrop-blur-md shadow-lg", borderColor, backgroundColor, title === "WASTED" ? "border-destructive glow-red" : "glow-pink")}>
          <span className="relative flex h-3 w-3">
            <span className={cn("animate-ping absolute inline-flex h-full w-full opacity-75", dotColor)}></span>
            <span className={cn("relative inline-flex h-3 w-3 shadow-[0_0_10px_currentColor]", dotColor)}></span>
          </span>
          <span className={cn("text-sm font-black uppercase tracking-widest", textColor, title === "WASTED" && "text-gta-wasted")}>
            {title}
          </span>
          <Icon className={cn("h-4 w-4", textColor)} />
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-secondary bg-background/80 px-4 py-1.5 border border-secondary/30 backdrop-blur-xl shadow-inner uppercase tracking-widest">
          {telemetry}
        </div>
      </div>
    </div>
  );
}