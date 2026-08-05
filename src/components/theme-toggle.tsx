"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useSfx } from "@/hooks/use-sfx";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const { play } = useSfx();
  const [mounted, setMounted] = React.useState(false);

  // Avoid hydration mismatch
  React.useEffect(() => setMounted(true), []);

  const isDark = !mounted || resolvedTheme === "dark";

  const handleToggle = () => {
    play("click");
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={handleToggle}
      className="relative rounded-full border-2 border-[#FFB6CC]/30 hover:border-[#FFB6CC]/60 bg-transparent hover:bg-[#FFB6CC]/10 transition-all"
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      <Sun
        className={`h-[1.2rem] w-[1.2rem] text-[#FFB6CC] transition-all duration-300 ${
          isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0 absolute"
        }`}
      />
      <Moon
        className={`h-[1.2rem] w-[1.2rem] text-[#FFB6CC] transition-all duration-300 ${
          isDark ? "rotate-90 scale-0 opacity-0 absolute" : "rotate-0 scale-100 opacity-100"
        }`}
      />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}