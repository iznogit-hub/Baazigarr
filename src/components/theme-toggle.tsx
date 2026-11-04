"use client";

import * as React from "react";
import { Zap, Sparkles } from "lucide-react";
import { usePerformance } from "@/lib/performance/PerformanceContext";
import { useSfx } from "@/hooks/use-sfx";
import { triggerHaptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface ThemeToggleProps {
  className?: string;
}

/**
 * REPURPOSED HARDWARE FIDELITY SWITCH
 * Toggles between:
 *  - SAKUGA_1080P: Full frosted glass, 1080p MP4s, post-processing bloom, haptics, CRT scanlines
 *  - POTATO_2D: 120 FPS lightweight line UI, zero blurs, GIFs/720p fallback, zero GPU lag
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const { mode, isPotato, toggleMode } = usePerformance();
  const { play } = useSfx();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className={cn("h-8 w-24 bg-black/40 rounded-full border border-white/10", className)} />;
  }

  const handleToggle = () => {
    play("click");
    triggerHaptic("tap");
    toggleMode();
    if (isPotato) {
      toast.success("SAKUGA HD ENGAGED", {
        description: "1080p cutscenes & tinted glass post-processing enabled.",
      });
    } else {
      toast("POTATO 2D MODE (120 FPS)", {
        description: "Zero blur, lightweight line UI, battery saver active.",
      });
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={cn(
        "h-8 px-2.5 rounded-full border flex items-center gap-1.5 font-mono text-[9px] font-black uppercase tracking-wider transition-all active:scale-95 cursor-pointer shrink-0 select-none shadow-sm",
        isPotato
          ? "border-emerald-500/80 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-900/50"
          : "border-[#FCEE0A]/80 bg-black/60 text-[#FCEE0A] hover:bg-amber-950/40 shadow-[0_0_12px_rgba(252,238,10,0.25)]",
        className
      )}
      title={isPotato ? "Switch to Sakuga 1080p HD" : "Switch to 120 FPS Potato 2D Wireframe"}
      aria-label="Toggle graphics performance"
    >
      {isPotato ? (
        <>
          <Zap size={12} className="text-emerald-400 animate-pulse" />
          <span>2D 120FPS</span>
        </>
      ) : (
        <>
          <Sparkles size={12} className="text-[#FCEE0A] animate-spin" />
          <span>SAKUGA HD</span>
        </>
      )}
    </button>
  );
}

export default ThemeToggle;
