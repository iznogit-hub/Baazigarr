"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useSfx } from "@/hooks/use-sfx";

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();
  const { play } = useSfx();

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => {
        play("click");
        setTheme(theme === "dark" ? "light" : "dark");
      }}
      className="relative rounded-full border-2 border-secondary/50 hover:border-secondary glow-cyan"
      title="Toggle Theme Mode"
    >
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-accent" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-secondary" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}