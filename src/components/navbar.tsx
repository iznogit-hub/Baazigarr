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
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b-2",
        scrolled ? "bg-[#0C0D12]/95 backdrop-blur-xl border-black py-2.5 shadow-[0_4px_20px_rgba(0,0,0,0.8)]" : "bg-transparent py-4 border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        
        {/* LEFT: LOGO */}
        <Link href="/" className="flex items-center gap-3.5 group" onClick={() => play("click")}>
          <div className="relative flex items-center justify-center w-10 h-10 bg-[#0C0D12] border-2 border-black shadow-[2px_2px_0px_#000] group-hover:scale-105 transition-transform overflow-hidden">
             <Swords size={20} className="text-[#FCEE0A] transition-colors drop-shadow-md relative z-10" />
          </div>
          <div className="flex flex-col">
             <div className="flex items-center gap-2">
               <span className="font-black uppercase tracking-tight text-white leading-none text-base sm:text-lg font-orbitron">
                 MY DEMON IDOL
               </span>
               <span className="text-[9px] px-1.5 py-0.5 bg-[#FF2A4D] text-white border border-black font-black uppercase tracking-wider font-orbitron">
                 V5.0
               </span>
             </div>
             <span className="font-mono text-[9px] text-[#00F0FF] font-bold tracking-[0.2em] uppercase mt-0.5 hidden sm:block">
               Iron Legacy &bull; 23 Occult Domains
             </span>
          </div>
        </Link>

        {/* RIGHT: CONTROLS */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          {!loading && (
             userData ? (
                <div className="flex items-center gap-2.5">
                   {/* SOUL SLAG & BLOOD DIAMONDS TELEMETRY */}
                   <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-[#0C0D12] border-2 border-black shadow-[2px_2px_0px_#000] font-mono text-[11px]">
                      <span className="text-[#FCEE0A] font-black" title="Soul Slag">
                         ⚡ {userData.wallet?.credits?.toLocaleString() || 0} Slag
                      </span>
                      <span className="text-white/30">&bull;</span>
                      <span className="text-[#FF2A4D] font-black" title="Blood Diamonds">
                         💎 {userData.wallet?.popCoins?.toLocaleString() || 0}
                      </span>
                   </div>
                   {isAdmin && (
                       <Link href="/admin">
                          <Button size="sm" className="hidden sm:flex h-9 bg-[#FF2A4D] hover:bg-[#ff4d6a] text-white border-2 border-black shadow-[2px_2px_0px_#000] font-orbitron font-black text-xs">
                             <ShieldAlert size={14} className="mr-1.5" /> OVERSEER
                          </Button>
                       </Link>
                   )}
                   <Link href="/demon-idol">
                      <Button size="sm" className="hidden sm:flex h-9 bg-[#101216] hover:bg-[#1a1f29] border-2 border-black text-[#00F0FF] shadow-[2px_2px_0px_#000] text-xs font-black uppercase tracking-wider font-orbitron">
                         <Gamepad2 size={14} className="mr-1.5" /> 3V3 DEMON
                      </Button>
                   </Link>
                   <Link href="/dashboard">
                      <Button className="h-9 px-4 bg-[#FCEE0A] hover:bg-[#FFE600] text-black font-black text-xs uppercase tracking-wider border-2 border-black shadow-[2px_2px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] font-orbitron flex items-center gap-1.5 transition-transform">
                         LOBBY <ChevronRight size={14} />
                      </Button>
                   </Link>
                </div>
             ) : (
                <div className="flex items-center gap-2">
                   <Link href="/demon-idol">
                      <Button size="sm" className="hidden sm:flex h-9 bg-[#101216] hover:bg-[#1a1f29] border-2 border-black text-[#00F0FF] shadow-[2px_2px_0px_#000] text-xs font-black uppercase tracking-wider font-orbitron">
                         <Gamepad2 size={14} className="mr-1.5" /> 3V3 DEMON
                      </Button>
                   </Link>
                   <Link href="/">
                      <Button className="h-9 px-4 bg-[#FCEE0A] hover:bg-[#FFE600] text-black font-black text-xs uppercase tracking-wider border-2 border-black shadow-[2px_2px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] font-orbitron flex items-center gap-1.5 transition-transform">
                         <Gamepad2 size={15} className="text-black" />
                         ENTER
                      </Button>
                   </Link>
                </div>
             )
          )}
        </div>
      </div>
    </header>
  );
  );
}