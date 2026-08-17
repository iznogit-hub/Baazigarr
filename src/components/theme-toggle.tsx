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
        "w-9 h-9 rounded-full border border-[#FFB6CC]/30 hover:border-[#FFB6CC] bg-[#1a1214] flex items-center justify-center text-[#FFB6CC] hover:bg-[#FFB6CC]/15 transition-all shadow-[0_0_10px_rgba(255,182,204,0.15)] cursor-pointer shrink-0 relative overflow-hidden",
        className
      )}
      title={isDark ? "Switch to Light Mode (Pink Porcelain)" : "Switch to Dark Mode (Obsidian Cyber)"}
      aria-label="Toggle theme"
    >
      <Sun
        size={16}
        className={cn(
          "text-[#FFB6CC] transition-all duration-300",
          isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0 absolute"
        )}
      />
      <Moon
        size={16}
        className={cn(
          "text-[#FFB6CC] transition-all duration-300",
          isDark ? "rotate-90 scale-0 opacity-0 absolute" : "rotate-0 scale-100 opacity-100"
        )}
      />
    </button>
  );
}

export default ThemeToggle;