"use client";

import React from "react";
import { Globe } from "lucide-react";
import { useLanguage } from "@/lib/context/language-context";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";

interface LanguageToggleProps {
  className?: string;
  variant?: "pill" | "compact";
}

export function LanguageToggle({ className, variant = "pill" }: LanguageToggleProps) {
  const { play } = useSfx();
  const { language, toggleLanguage } = useLanguage();

  const handleClick = () => {
    play("click");
    triggerHaptic("tap");
    toggleLanguage();
  };

  return (
    <button
      onClick={handleClick}
      type="button"
      className={cn(
        "flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1a1214] border border-[#FFB6CC]/30 text-xs font-mono font-bold text-[#FFB6CC] hover:bg-[#FFB6CC]/15 transition-all shadow-[0_0_10px_rgba(255,182,204,0.15)] cursor-pointer select-none",
        className
      )}
      title={language === "en" ? "Switch to Hinglish (हिंदी)" : "Switch to Simple English"}
    >
      <Globe size={14} className="text-[#FFB6CC] shrink-0" />
      {language === "en" ? (
        <span className="font-sans font-bold text-yellow-300">हिंदी</span>
      ) : (
        <span className="font-mono text-white font-bold">English</span>
      )}
    </button>
  );
}
