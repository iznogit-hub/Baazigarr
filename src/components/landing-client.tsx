"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Globe, ArrowRight, Terminal } from "lucide-react";
import { HackerText } from "@/components/ui/hacker-text";
import { useSfx } from "@/hooks/use-sfx";
import { MagneticWrapper } from "@/components/ui/magnetic-wrapper";
import VideoStage from "@/components/canvas/video-stage";
import { cn } from "@/lib/utils";

const TICKER_TEXT = [
  "SYSTEM STATUS: ONLINE // ONE CLICK TRUSTLESS MARKETING",
  "CLAIM YOUR FREE CUSTOM NEXT.JS WEBSITE TODAY",
  "PR SYNDICATION: ACCESSWIRE UK LIVE // BLOOMBERG // YAHOO FINANCE",
  "STOP PAYING FOR MEETINGS. PAY FOR PROGRESS.",
  "CREDIT SYSTEM ACTIVE // 100% TRANSPARENCY // REAL-TIME TRACKING",
];

export function HeroTicker() {
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % TICKER_TEXT.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <HackerText 
      text={TICKER_TEXT[tickerIndex]} 
      className="text-[10px] md:text-xs font-mono text-cyan-400 tracking-[0.2em] uppercase"
    />
  );
}

// 🛡️ UPGRADE: Extends native Button HTML attributes so you can pass onClick, disabled, type, etc.
interface ClientLoginButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline";
  label?: string;
  className?: string;
  children?: React.ReactNode; 
}

export function ClientLoginButton({ 
  variant = "primary", 
  label, 
  className,
  children,
  onClick,
  disabled,
  ...props
}: ClientLoginButtonProps) {
  const router = useRouter();
  const { play } = useSfx();

  // 🛡️ UPGRADE: Respects custom onClick events (like Payments/Deployments) 
  // but defaults to Login routing if no onClick is provided.
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    play("click");
    
    if (onClick) {
      onClick(e);
    } else {
      // THE FIX: Now routes to the consolidated login page
      router.push("/auth/login"); 
    }
  };

  const displayText = children || label || "CLAIM FREE SITE";

  if (variant === "outline") {
    return (
      <MagneticWrapper>
        <button 
          onClick={handleClick} 
          onMouseEnter={() => !disabled && play("hover")}
          disabled={disabled}
          className={cn(
            "group relative px-6 md:px-8 py-4 border-2 border-cyan-500 text-cyan-400 font-black text-sm uppercase tracking-[0.15em] transition-all flex items-center justify-center gap-3 rounded-none w-full overflow-hidden",
            disabled ? "opacity-50 cursor-not-allowed border-neutral-700 text-neutral-500" : "hover:bg-cyan-950/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]",
            className
          )}
          {...props}
        >
          {/* Magical Sweep Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          
          <Globe size={18} className="shrink-0 relative z-10" /> 
          <span className="relative z-10">{displayText}</span> 
          <ArrowRight className="group-hover:translate-x-2 transition-transform shrink-0 relative z-10" />
        </button>
      </MagneticWrapper>
    );
  }

  return (
    <MagneticWrapper>
      <button 
        onClick={handleClick} 
        onMouseEnter={() => !disabled && play("hover")}
        disabled={disabled}
        className={cn(
          "group relative px-8 md:px-12 py-5 bg-cyan-600 text-black font-black text-lg md:text-xl uppercase tracking-[0.15em] transition-all flex items-center justify-center gap-4 border-2 border-cyan-400 shadow-[0_0_40px_rgba(8,145,178,0.4)] w-full rounded-none overflow-hidden",
          disabled ? "opacity-50 cursor-not-allowed bg-neutral-800 border-neutral-600" : "hover:bg-cyan-400 hover:scale-105",
          className
        )}
        {...props}
      >
        {/* Expanding Light Effect */}
        <div className="absolute inset-0 bg-white/20 scale-0 origin-center group-hover:scale-150 rounded-full transition-transform duration-500" />
        
        <Globe size={24} className="shrink-0 group-hover:animate-pulse relative z-10" /> 
        <span className="relative z-10">{displayText}</span> 
        <ArrowRight className="group-hover:translate-x-2 transition-transform shrink-0 relative z-10" />
      </button>
    </MagneticWrapper>
  );
}

export function HeroBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="absolute inset-0 bg-black z-0" />;

  return (
    <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-black">
      <VideoStage 
        src="/videos/naina.mp4" 
        overlayOpacity={0.2} 
        className="!absolute !w-full !h-full !object-cover opacity-40 mix-blend-screen" 
      />
    </div>
  );
}