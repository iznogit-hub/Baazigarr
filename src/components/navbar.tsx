"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  ShieldAlert, ChevronRight, Swords, Gamepad2 
} from "lucide-react";
import { useAuth } from "@/lib/context/auth-context";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { play } = useSfx();
  const { userData, loading } = useAuth();

  const isAdmin = userData?.email === "iznoatwork@gmail.com";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const appPages = ["/dashboard", "/store", "/niche", "/community", "/profile", "/admin", "/networking"];
  const isAppPage = appPages.some(page => pathname.startsWith(page));

  if (isAppPage) return null;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-transparent",
        scrolled ? "bg-[#080508]/90 backdrop-blur-xl border-[#FFB6CC]/10 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)]" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* LEFT: LOGO */}
        <Link href="/" className="flex items-center gap-4 group" onClick={() => play("click")}>
          <div className="relative flex items-center justify-center w-10 h-10 bg-[#1a1214] border border-[#FFB6CC]/30 rounded-xl group-hover:border-[#FFB6CC] transition-colors shadow-[0_0_15px_rgba(255,182,204,0.15)] overflow-hidden">
             <Swords size={20} className="text-[#FFB6CC] transition-colors drop-shadow-md relative z-10" />
          </div>
          <div className="flex flex-col">
             <span className="font-black uppercase tracking-tighter text-white leading-none text-xl">
               FAMOUS SOCIETY
             </span>
             <span className="font-mono text-[9px] text-[#FFB6CC] font-bold tracking-[0.2em] uppercase mt-1 hidden sm:block">
               Underground_Arena
             </span>
          </div>
        </Link>

        {/* RIGHT: CONTROLS */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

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
                   <Link href="/demon-idol">
                      <Button variant="outline" size="sm" className="hidden sm:flex h-10 border-[#FFB6CC]/40 text-[#FFB6CC] hover:bg-[#FFB6CC]/10 text-xs font-bold uppercase tracking-wider">
                         <Gamepad2 size={14} className="mr-2" /> DEMON IDOL
                      </Button>
                   </Link>
                   <Link href="/dashboard">
                      <Button className="h-10 px-6 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest rounded-full transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(255,182,204,0.3)]">
                         Access_Lobby <ChevronRight size={14} />
                      </Button>
                   </Link>
                </div>
             ) : (
                <div className="flex items-center gap-3">
                   <Link href="/demon-idol">
                      <Button variant="outline" size="sm" className="hidden sm:flex h-10 border-[#FFB6CC]/40 text-[#FFB6CC] hover:bg-[#FFB6CC]/10 text-xs font-bold uppercase tracking-wider">
                         <Gamepad2 size={14} className="mr-2" /> DEMON IDOL
                      </Button>
                   </Link>
                   <Link href="/">
                      <Button className="h-10 px-6 bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest transition-all flex items-center gap-2 group shadow-[0_0_20px_rgba(255,182,204,0.3)] [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
                         <Gamepad2 size={16} className="group-hover:animate-pulse text-[#080508]" />
                         ENTER ARENA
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