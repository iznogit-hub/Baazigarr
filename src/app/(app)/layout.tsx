"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { 
  LogOut, Menu, X, Users, 
  User, ShieldAlert, Swords, Gamepad2, Coins, Crown, Crosshair
} from "lucide-react";
import { cn } from "@/lib/utils";

// Standardized Naming (Kept your original hrefs so routing doesn't break)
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

  const credits = userData?.wallet?.credits ?? 0;
  
  // Syndicate Standardized Tiers
  const rank = userData?.membership?.tier === "sovereign" ? "KINGPIN" : 
               userData?.membership?.tier === "member" ? "BOSS" : "HUSTLER";

  const handleLogout = async (e: React.MouseEvent) => {
    e.preventDefault();
    await signOut(auth);
    router.push("/");
  };

  // Demo bypass logic
  useEffect(() => {
    const isDemoPage = pathname?.endsWith("/demo") || pathname?.includes("/demo");

    if (!loading && !userData && !isDemoPage) {
      router.push("/auth/login");
    }
  }, [userData, loading, router, pathname]);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  if (loading) return null;

  const visibleNavItems = NAV_ITEMS.filter(item => !item.vip || isVIP || isAdmin);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans flex flex-col selection:bg-purple-500/30 overflow-hidden relative">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-purple-900/10 blur-[100px] pointer-events-none z-0" />

      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/50 shadow-sm">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between">

          {/* LEFT: LOGO */}
          <div className="flex items-center gap-4 relative z-10">
            <Link href="/dashboard" className="flex items-center gap-3 group">
              <div className="w-8 h-8 bg-purple-900/30 border border-purple-500/30 text-purple-400 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.2)] group-hover:border-pink-500 group-hover:text-pink-400 transition-colors">
                <Swords size={18} />
              </div>
              <div className="hidden sm:block">
                <div className="font-black text-lg text-white uppercase tracking-tight leading-none drop-shadow-sm">
                  Syndicate
                </div>
              </div>
            </Link>

            {/* User Rank Badge (Desktop) */}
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
                        ? "text-purple-300 bg-purple-500/10 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.15)]" 
                        : "text-slate-400 hover:text-white hover:bg-slate-800/50 border border-transparent"
                    )}
                  >
                    <item.icon size={16} className={isActive ? "text-purple-400" : "text-slate-500"} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          )}

          {/* RIGHT: ACTIONS & MOBILE MENU TOGGLE */}
          <div className="flex items-center gap-3 h-full relative z-10">
            
            {/* Tokens Badge */}
            {userData && (
              <div className="flex items-center gap-1.5 bg-yellow-500/10 border border-yellow-500/20 px-3 py-1.5 rounded-lg shadow-[0_0_10px_rgba(234,179,8,0.15)]">
                <Coins size={16} className="text-yellow-400" />
                <span className="font-black text-sm text-yellow-400 tabular-nums tracking-wider">{credits.toLocaleString()}</span>
                <span className="text-yellow-500/80 text-[10px] font-black uppercase tracking-widest hidden sm:block">Tkns</span>
              </div>
            )}

            {/* Desktop Logout Button */}
            {userData && (
              <div className="hidden sm:flex items-center pl-3 border-l border-slate-800/50 ml-1">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors border border-transparent hover:border-red-500/20"
                  title="Disconnect"
                >
                  <LogOut size={16} />
                  <span className="hidden lg:block">Disconnect</span>
                </button>
              </div>
            )}

            {/* Mobile Menu Toggle Button */}
            {userData && (
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors ml-1 border border-transparent hover:border-slate-700"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            )}

            {/* Guest Mode: Login/Return */}
            {!userData && (
              <Link 
                href="/"
                className="px-4 py-2 text-xs font-black uppercase tracking-widest text-purple-400 bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/20 rounded-lg transition-colors"
              >
                Return to Surface
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* MOBILE DROP-DOWN MENU */}
      {mobileMenuOpen && userData && (
        <div className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-md md:hidden pt-16 animate-in fade-in duration-200">
          <div className="bg-slate-900 border-b border-slate-800 shadow-2xl flex flex-col px-4 py-4 gap-2 animate-in slide-in-from-top-4 duration-300">
            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 px-2">Navigation Console</div>
            
            {visibleNavItems.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 text-sm font-black uppercase tracking-widest py-3 px-4 w-full rounded-xl transition-all border",
                    isActive 
                      ? "bg-purple-500/10 text-purple-300 border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.1)]" 
                      : "text-slate-400 border-transparent hover:bg-slate-800/50 hover:text-white"
                  )}
                >
                  <item.icon size={18} className={isActive ? "text-purple-400" : "text-slate-500"} />
                  {item.label}
                </Link>
              );
            })}

            <div className="h-px bg-slate-800/50 my-2" />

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