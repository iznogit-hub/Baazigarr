"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { 
  LogOut, Menu, X, Users, 
  User, ShieldAlert, Spade, Gamepad2, Coins, Crown, Crosshair
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Lobby", href: "/dashboard", icon: Gamepad2 },
  { label: "Hit List", href: "/hit-list", icon: Crosshair }, 
  { label: "Invites", href: "/referrals", icon: Users },
  { label: "Dossier", href: "/dossier", icon: User },
  { label: "Overseer", href: "/overseer", icon: ShieldAlert, vip: true },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { userData, loading, isAdmin, isVIP } = useAuth();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Fallback to credits if popCoins don't exist yet
  const tokens = userData?.wallet?.popCoins ?? userData?.wallet?.credits ?? 0;
  
  const rank = userData?.membership?.tier === "sovereign" ? "KINGPIN" : 
               userData?.membership?.tier === "member" ? "BOSS" : "HUSTLER";

  const handleLogout = async (e: React.MouseEvent) => {
    e.preventDefault();
    await signOut(auth);
    router.push("/");
  };

  useEffect(() => {
    const isDemoPage = pathname?.endsWith("/demo") || pathname?.includes("/demo");
    if (!loading && !userData && !isDemoPage) {
      router.push("/auth/login");
    }
  }, [userData, loading, router, pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  if (loading) return null;

  const visibleNavItems = NAV_ITEMS.filter(item => !item.vip || isVIP || isAdmin);

  return (
    <div className="min-h-screen bg-neutral-950 text-slate-50 font-sans flex flex-col selection:bg-cyan-500/30 overflow-hidden relative">
      
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-cyan-900/10 blur-[100px] pointer-events-none z-0" />

      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-neutral-900/80 backdrop-blur-xl border-b border-neutral-800/50 shadow-sm">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between">

          {/* LEFT: LOGO */}
          <div className="flex items-center gap-4 relative z-10">
            <Link href="/dashboard" className="flex items-center gap-3 group">
              <div className="w-8 h-8 bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.2)] group-hover:border-pink-500 group-hover:text-pink-400 transition-colors">
                <Spade size={18} />
              </div>
              <div className="hidden sm:block">
                <div className="font-black text-lg text-white uppercase tracking-tight leading-none drop-shadow-sm">
                  Society
                </div>
              </div>
            </Link>

            {userData && (
              <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 bg-pink-500/10 border border-pink-500/20 rounded-md text-[10px] font-black uppercase tracking-widest text-pink-400 shadow-[0_0_10px_rgba(236,72,153,0.1)]">
                {rank === "KINGPIN" || rank === "BOSS" ? <Crown size={12} /> : <ShieldAlert size={12} />} 
                {rank}
              </div>
            )}
          </div>

          {/* CENTER: DESKTOP NAVIGATION */}
          {userData && (
            <nav className="hidden md:flex items-center gap-1 h-full relative z-10">
              {visibleNavItems.map((item) => {
                const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all duration-300",
                      isActive 
                        ? "text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.15)]" 
                        : "text-neutral-400 hover:text-white hover:bg-neutral-800/50 border border-transparent"
                    )}
                  >
                    <item.icon size={16} className={isActive ? "text-cyan-400" : "text-neutral-500"} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          )}

          {/* RIGHT: ACTIONS & MOBILE MENU TOGGLE */}
          <div className="flex items-center gap-3 h-full relative z-10">
            
            {userData && (
              <div className="flex items-center gap-1.5 bg-yellow-500/10 border border-yellow-500/20 px-3 py-1.5 rounded-lg shadow-[0_0_10px_rgba(234,179,8,0.15)]">
                <Coins size={16} className="text-yellow-400" />
                <span className="font-black text-sm text-yellow-400 tabular-nums tracking-wider">{tokens.toLocaleString()}</span>
                <span className="text-yellow-500/80 text-[10px] font-black uppercase tracking-widest hidden sm:block">PopCoins</span>
              </div>
            )}

            {userData && (
              <div className="hidden sm:flex items-center pl-3 border-l border-neutral-800/50 ml-1">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest text-neutral-500 hover:text-red-400 hover:bg-red-500/10 transition-colors border border-transparent hover:border-red-500/20"
                  title="Disconnect"
                >
                  <LogOut size={16} />
                  <span className="hidden lg:block">Disconnect</span>
                </button>
              </div>
            )}

            {userData && (
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-neutral-400 hover:text-white hover:bg-neutral-800/50 rounded-lg transition-colors ml-1 border border-transparent hover:border-neutral-700"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            )}

            {!userData && (
              <Link 
                href="/"
                className="px-4 py-2 text-xs font-black uppercase tracking-widest text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 rounded-lg transition-colors"
              >
                Return to Surface
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* MOBILE DROP-DOWN MENU */}
      {mobileMenuOpen && userData && (
        <div className="fixed inset-0 z-40 bg-neutral-950/80 backdrop-blur-md md:hidden pt-16 animate-in fade-in duration-200">
          <div className="bg-neutral-900 border-b border-neutral-800 shadow-2xl flex flex-col px-4 py-4 gap-2 animate-in slide-in-from-top-4 duration-300">
            <div className="text-[10px] font-black text-neutral-500 uppercase tracking-widest mb-2 px-2">Navigation Console</div>
            
            {visibleNavItems.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 text-sm font-black uppercase tracking-widest py-3 px-4 w-full rounded-xl transition-all border",
                    isActive 
                      ? "bg-cyan-500/10 text-cyan-300 border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.1)]" 
                      : "text-neutral-400 border-transparent hover:bg-neutral-800/50 hover:text-white"
                  )}
                >
                  <item.icon size={18} className={isActive ? "text-cyan-400" : "text-neutral-500"} />
                  {item.label}
                </Link>
              );
            })}

            <div className="h-px bg-neutral-800/50 my-2" />

            <button 
              onClick={handleLogout} 
              className="flex items-center gap-3 text-sm font-black uppercase tracking-widest py-3 px-4 w-full text-red-400 border border-transparent hover:border-red-500/30 hover:bg-red-500/10 rounded-xl transition-all"
            >
              <LogOut size={18} /> Disconnect
            </button>
          </div>
        </div>
      )}

      {/* MAIN CONTENT WRAPPER */}
      <main className="flex-1 pt-16 w-full h-full relative z-0">
        {children}
      </main>

    </div>
  );
}