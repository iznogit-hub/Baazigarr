"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  ShieldAlert, ChevronRight, Swords, Gamepad2 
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
  const appPages = ["/dashboard", "/store", "/niche", "/community", "/profile", "/admin", "/networking"];
  const isAppPage = appPages.some(page => pathname.startsWith(page));

  if (isAppPage) return null;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-transparent",
        scrolled ? "bg-slate-950/80 backdrop-blur-xl border-white/5 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* LEFT: LOGO */}
        <Link href="/" className="flex items-center gap-4 group" onClick={() => play("click")}>
          <div className="relative flex items-center justify-center w-10 h-10 bg-purple-900/30 border border-purple-500/30 rounded-xl group-hover:border-pink-500 transition-colors shadow-[0_0_15px_rgba(168,85,247,0.2)] overflow-hidden">
             {/* Inner glow */}
             <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
             <Swords size={20} className="text-purple-400 group-hover:text-pink-400 transition-colors drop-shadow-md relative z-10" />
          </div>
          <div className="flex flex-col">
             <span className="font-black uppercase tracking-tighter text-white leading-none text-xl drop-shadow-sm">
               LUDO SYNDICATE
             </span>
             <span className="font-mono text-[9px] text-fuchsia-500 font-bold tracking-[0.2em] uppercase mt-1 hidden sm:block">
               Underground_Arena
             </span>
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
                       <Link href="/admin">
                          <Button variant="outline" size="sm" className="hidden sm:flex h-10 bg-red-950/30 border-red-500/50 text-red-500 hover:bg-red-500/20 hover:text-red-400 transition-colors font-bold tracking-widest uppercase text-xs">
                             <ShieldAlert size={14} className="mr-2" /> OVERSEER
                          </Button>
                       </Link>
                   )}
                   <Link href="/dashboard">
                      <Button className="h-10 px-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-black text-xs uppercase tracking-widest rounded-full transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(168,85,247,0.4)] border border-pink-500/30">
                         Access_Lobby <ChevronRight size={14} />
                      </Button>
                   </Link>
                </div>
             ) : (
                <div className="flex items-center gap-4">
                   <Link href="/auth/login" className="hidden sm:block text-xs font-bold text-slate-400 hover:text-white uppercase tracking-widest transition-colors">
                      Login
                   </Link>
                   <Link href="/auth/signup">
                      <Button className="h-10 px-6 bg-white hover:bg-slate-200 text-slate-950 font-black text-xs uppercase tracking-widest rounded-full transition-all flex items-center gap-2 group shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                         <Gamepad2 size={16} className="group-hover:animate-pulse text-purple-600" />
                         PLAY FOR FREE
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