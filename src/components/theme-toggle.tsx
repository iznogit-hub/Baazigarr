"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSfx } from "@/hooks/use-sfx";
import { triggerHaptic } from "@/lib/haptics";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { setTheme, resolvedTheme } = useTheme();
  const { play } = useSfx();
  const [mounted, setMounted] = React.useState(false);

  // Avoid hydration mismatch
  React.useEffect(() => setMounted(true), []);

  const isDark = !mounted || resolvedTheme === "dark";

  const handleToggle = () => {
    play("click");
    triggerHaptic("tap");
    const nextTheme = isDark ? "light" : "dark";
    setTheme(nextTheme);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={cn(
        "h-9 px-3 border-2 border-black dark:border-[#FCEE0A] bg-[#14161F] text-[#FCEE0A] light:bg-[#FAF6EB] light:text-[#101216] flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-wider shadow-[2px_2px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer shrink-0 select-none",
        className
      )}
      title={isDark ? "Switch to Pandora Outpost (Light Theme)" : "Switch to Vault Hunter Ops (Dark Theme)"}
      aria-label="Toggle theme"
    >
      {isDark ? (
        <>
          <Sun size={14} className="text-[#FCEE0A] animate-pulse" />
          <span className="hidden sm:inline">OPS_DARK</span>
        </>
      ) : (
        <>
          <Moon size={14} className="text-[#D91438]" />
          <span className="hidden sm:inline">OUTPOST_LIGHT</span>
        </>
      )}
    </button>
  );
}

export default ThemeToggle;
