"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Terminal, ShieldAlert, ChevronRight, Globe 
} from "lucide-react";
import { useAuth } from "@/lib/context/auth-context";
import { ThemeToggle } from "@/components/theme-toggle";
import { SoundToggle } from "@/components/sound-toggle";
import { Button } from "@/components/ui/button";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { play } = useSfx();
  const { userData, loading } = useAuth();

  const isAdmin = userData?.email === "iznoatwork@gmail.com";

  // 1. SCROLL LISTENER
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. VISIBILITY LOGIC 
  // Hide on these pages because they have the Sidebar Dock / System UI
  const appPages = ["/dashboard", "/store", "/niche", "/council", "/dossier", "/overseer"];
  const isAppPage = appPages.some(page => pathname.startsWith(page));

  if (isAppPage) return null;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-transparent",
        scrolled ? "bg-black/80 backdrop-blur-xl border-white/5 py-3 shadow-2xl" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* LEFT: LOGO */}
        <Link href="/" className="flex items-center gap-4 group" onClick={() => play("click")}>
          <div className="relative flex items-center justify-center w-10 h-10 bg-cyan-950/30 border border-cyan-500/30 rounded-xl group-hover:border-cyan-400 transition-colors shadow-[0_0_15px_rgba(6,182,212,0.1)]">
             <Terminal size={18} className="text-cyan-500 group-hover:text-cyan-300" />
          </div>
          <div className="flex flex-col">
             <span className="font-black uppercase tracking-tighter text-white leading-none text-xl">LOYALTIES</span>
             <span className="font-mono text-[9px] text-cyan-500 tracking-[0.2em] uppercase mt-1 hidden sm:block">Trustless_Marketing</span>
          </div>
        </Link>

        {/* RIGHT: CONTROLS */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 mr-2 border-r border-white/10 pr-6">
            <SoundToggle />
            <ThemeToggle />
          </div>

          {!loading && (
             userData ? (
                <div className="flex items-center gap-3">
                   {isAdmin && (
                       <Link href="/overseer">
                          <Button variant="outline" size="sm" className="hidden sm:flex h-10 border-red-500/50 text-red-500 hover:bg-red-500/10 transition-colors">
                             <ShieldAlert size={14} className="mr-2" /> OVERSEER
                          </Button>
                       </Link>
                   )}
                   <Link href="/dashboard">
                      <Button className="h-10 px-6 bg-cyan-600 text-black hover:bg-cyan-500 font-bold text-xs uppercase tracking-widest rounded-full transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(8,145,178,0.3)]">
                         Access_Dashboard <ChevronRight size={14} />
                      </Button>
                   </Link>
                </div>
             ) : (
                <div className="flex items-center gap-4">
                   <Link href="/auth/login" className="hidden sm:block text-xs font-bold text-neutral-400 hover:text-white uppercase tracking-widest transition-colors">
                      Login
                   </Link>
                   <Link href="/auth/signup">
                      <Button className="h-10 px-6 bg-white hover:bg-cyan-500 text-black font-black text-xs uppercase tracking-widest rounded-full transition-all flex items-center gap-2 group shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                         <Globe size={14} className="group-hover:animate-pulse" />
                         CLAIM FREE SITE
                      </Button>
                   </Link>
                </div>
             )
          )}
        </div>
      </div>
    </header>
  );
}