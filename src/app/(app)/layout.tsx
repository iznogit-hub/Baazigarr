"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { triggerHaptic } from "@/lib/haptics";
import { 
  LogOut, User, ShieldAlert, Gamepad2, Crosshair, Sparkles, Network, Gift, ShoppingCart, Trophy, Zap, 
  Dices, Layers, ChevronDown, Volume2, VolumeX, Ticket, Crown, Sun, Moon
} from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { SystemContextMenu } from "@/components/ui/system-context-menu";
import { DailyBonusModal } from "@/components/game/DailyBonusModal";

const NAV_ITEMS = [
  { label: "All games", href: "/dashboard", icon: Gamepad2, badge: null },
  { label: "Hit List", href: "/hit-list", icon: Crosshair, badge: "NEW" }, 
  { label: "Syndicate Pass", href: "/syndicate-pass", icon: Ticket, badge: "SEASON 1" },
  { label: "VIP Club", href: "/vip-club", icon: Crown, badge: "VIP" },
  { label: "Store", href: "/store", icon: ShoppingCart, badge: null },
  { label: "Tournaments", href: "/tournaments", icon: Zap, badge: null },
  { label: "Leaderboard", href: "/leaderboard", icon: Trophy, badge: null },
  { label: "Cartel", href: "/referrals", icon: Network, badge: null },
  { label: "Dossier", href: "/dossier", icon: User, badge: null },
  { label: "Overseer", href: "/overseer", icon: ShieldAlert, vip: true, badge: "ADMIN" },
];

import { PWAInstallPrompt } from "@/components/ui/pwa-install-prompt";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { userData, isVIP, isAdmin, loading, logout } = useAuth() as any;
  const { theme, setTheme } = useTheme();
  const [showDailyBonus, setShowDailyBonus] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Wallet & Rank
  const tokens = userData?.wallet?.popCoins ?? userData?.wallet?.credits ?? 245500;
  const username = userData?.username || userData?.handle || "0x345...345";
  const userAvatar = userData?.avatar || "/agents/agent (1).jpg";

  const handleLogout = async (e: React.MouseEvent) => {
    e.preventDefault();
    triggerHaptic("heavy");
    if (logout) {
      await logout();
    } else {
      await signOut(auth);
      if (typeof window !== "undefined") {
        window.location.href = "/";
      }
    }
  };

  useEffect(() => {
    const isDemoPage = pathname?.endsWith("/demo") || pathname?.includes("/demo");
    if (!loading && !userData && !isDemoPage) {
      router.push("/");
    }
  }, [userData, loading, router, pathname]);

  if (loading) {
    return (
      <div className="h-[100dvh] bg-[#080508] flex flex-col items-center justify-center font-sans">
        <div className="w-10 h-10 border-[3px] border-[#FFB6CC]/20 border-t-[#FFB6CC] rounded-full animate-spin mb-4" />
        <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#FFB6CC]/70">Entering Famous Society...</div>
      </div>
    );
  }

  const visibleNavItems = NAV_ITEMS.filter(item => !item.vip || isVIP || isAdmin);

  return (
    <div className="min-h-[100dvh] bg-[#080508] text-[#faf0f4] font-sans flex selection:bg-[#FFB6CC]/20 relative overflow-x-hidden">
      
      <SystemContextMenu />

      {/* AMBIENT BABY-PINK DISCO LIGHT SHAFTS */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[20%] w-[700px] h-[700px] rounded-full" style={{ background: "radial-gradient(circle, rgba(255,182,204,0.06) 0%, transparent 70%)", filter: "blur(120px)" }} />
        <div className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgba(201,131,154,0.04) 0%, transparent 70%)", filter: "blur(100px)" }} />
        <div className="absolute top-[40%] right-[30%] w-[400px] h-[400px] rounded-full" style={{ background: "radial-gradient(circle, rgba(255,182,204,0.03) 0%, transparent 70%)", filter: "blur(80px)" }} />
      </div>

      {/* ================= 1. DESKTOP MONO-PINK LEFT SIDEBAR ================= */}
      {userData && (
        <aside className="hidden lg:flex w-64 shrink-0 bg-[#0d0b0e]/97 border-r border-[#FFB6CC]/15 flex-col z-40 relative h-screen sticky top-0 overflow-y-auto select-none p-4">
          
          {/* BRAND LOGO */}
          <div className="flex items-center justify-between mb-6 px-2">
            <Link href="/dashboard" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-[#FFB6CC] flex items-center justify-center font-black text-[#080508] text-lg shadow-[0_0_18px_rgba(255,182,204,0.4)] group-hover:scale-105 transition-transform">
                FS
              </div>
              <span className="font-black text-base tracking-tight text-white font-sans uppercase">
                FAMOUS<span className="text-[#FFB6CC]">-SOCIETY</span>
              </span>
            </Link>
            <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#1a1214] text-[#FFB6CC] font-bold border border-[#FFB6CC]/20 flex items-center gap-1">
              🇮🇳 IN
            </span>
          </div>

          {/* OPERATIVE MEMBER STATUS & LEVEL CARD */}
          <div className="relative rounded-2xl bg-[#1a1214] p-3 mb-4 text-white overflow-hidden border border-[#FFB6CC]/25 shadow-[0_0_20px_rgba(255,182,204,0.08)]">
            {/* Top Row: Membership Status Badge & Level Counter */}
            <div className="flex items-center justify-between gap-1.5 mb-2 min-w-0">
              {isVIP || isAdmin ? (
                <span className="text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FFB6CC]/15 text-[#FFB6CC] border border-[#FFB6CC]/35 flex items-center gap-1 shadow-[0_0_10px_rgba(255,182,204,0.2)] font-mono shrink-0">
                  <Crown size={10} className="text-[#FFB6CC]" /> VIP SOVEREIGN
                </span>
              ) : userData?.email ? (
                <span className="text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-950/90 text-emerald-400 border border-emerald-500/40 flex items-center gap-1 font-mono shrink-0">
                  <Sparkles size={10} className="text-emerald-400" /> VERIFIED MEMBER
                </span>
              ) : (
                <span className="text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-950/90 text-amber-400 border border-amber-500/40 flex items-center gap-1 font-mono shrink-0">
                  <Zap size={10} className="text-amber-400" /> GUEST OPERATIVE
                </span>
              )}

              <span className="text-[9px] font-mono text-[#FFB6CC] uppercase font-bold shrink-0">
                LVL {Math.max(1, Math.min(50, ((userData?.defeatedAgents?.length || 0) + 1)))}/50
              </span>
            </div>

            {/* Level Title & Subtext */}
            <div className="mb-2 min-w-0">
              <div className="text-[11px] font-black uppercase tracking-wide text-white font-orbitron truncate">
                {((userData?.defeatedAgents?.length || 0) + 1) <= 10 ? "Mumbai Marine Operative" :
                 ((userData?.defeatedAgents?.length || 0) + 1) <= 20 ? "Delhi Cannaught Fixer" :
                 ((userData?.defeatedAgents?.length || 0) + 1) <= 30 ? "Goa Mandovi High Roller" :
                 ((userData?.defeatedAgents?.length || 0) + 1) <= 40 ? "Bangalore Tech Architect" :
                 "Kolkata Park Street Sovereign"}
              </div>
              <div className="text-[9px] font-mono text-[#8a7076] truncate mt-0.5">
                {userData?.email ? "Syndicate Account Active" : "Sign in to save progress"}
              </div>
            </div>

            {/* Level XP Progress Bar */}
            <div className="w-full">
              <div className="flex justify-between items-center text-[8px] font-mono text-[#8a7076] mb-1">
                <span>TAKEOVER PROGRESS</span>
                <span className="text-[#FFB6CC] font-bold">{Math.min(100, Math.floor(((userData?.defeatedAgents?.length || 0) / 50) * 100))}%</span>
              </div>
              <div className="h-1.5 w-full bg-[#080508] rounded-full overflow-hidden border border-[#FFB6CC]/15">
                <div 
                  className="h-full rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(255,182,204,0.8)]"
                  style={{ 
                    width: `${Math.max(5, Math.min(100, Math.floor(((userData?.defeatedAgents?.length || 0) / 50) * 100)))}%`, 
                    background: "linear-gradient(to right, #c9839a, #FFB6CC)" 
                  }} 
                />
              </div>
            </div>
          </div>

          {/* SPIN A WHEEL SIDEBAR PROMO CARD */}
          <div className="relative rounded-2xl bg-[#1a1214] p-3.5 mb-4 text-white overflow-hidden shadow-lg border border-[#FFB6CC]/25">
            <div className="absolute right-[-10px] bottom-[-10px] w-20 h-20 opacity-20 pointer-events-none">
              <Dices size={80} className="text-[#FFB6CC]" />
            </div>
            <div className="text-[9px] font-extrabold uppercase tracking-widest text-[#FFB6CC] mb-1 font-mono">
              LUCKY SPIN WHEEL
            </div>
            <h4 className="text-xs font-black leading-snug mb-2.5 pr-2 font-orbitron">
              Spin karke <span className="text-[#FFB6CC]">50,000 Pops</span> jeeto
            </h4>
            <button 
              onClick={() => setShowDailyBonus(true)}
              className="bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-extrabold text-[11px] px-3.5 py-1.5 rounded-xl shadow-[0_0_12px_rgba(255,182,204,0.3)] transition-all hover:scale-105 cursor-pointer font-sans"
            >
              Spin karo
            </button>
          </div>

          {/* MAIN NAVIGATION LIST */}
          <div className="space-y-1 mb-6">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#8a7076] px-3 mb-2">
              Casino Navigation
            </div>
            {visibleNavItems.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 group",
                    isActive 
                      ? "bg-[#1a1214] text-white shadow-md border-l-2 border-[#FFB6CC]" 
                      : "text-[#8a7076] hover:text-white hover:bg-[#1a1214]/50"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} className={isActive ? "text-[#FFB6CC]" : "text-[#8a7076] group-hover:text-white"} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-md uppercase tracking-wider bg-[#FFB6CC]/10 text-[#FFB6CC] border border-[#FFB6CC]/25">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* ADDITIONAL SECTION */}
          <div className="space-y-1 mt-auto pt-4 border-t border-[#FFB6CC]/10">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#8a7076] px-3 mb-2 flex items-center justify-between">
              <span>Additional</span>
              <ChevronDown size={12} />
            </div>
            <Link href="/store" className="flex items-center gap-3 px-3 py-2 text-xs font-bold text-[#8a7076] hover:text-white rounded-xl hover:bg-[#1a1214]/50 transition-colors">
              <Layers size={16} />
              <span>All providers</span>
            </Link>
            <button onClick={() => setShowDailyBonus(true)} className="flex items-center gap-3 w-full px-3 py-2 text-xs font-bold text-[#8a7076] hover:text-white rounded-xl hover:bg-[#1a1214]/50 transition-colors text-left cursor-pointer">
              <Ticket size={16} className="text-[#FFB6CC]" />
              <span>Offers & Drops</span>
            </button>
            <Link href="/dossier" className="flex items-center gap-3 px-3 py-2 text-xs font-bold text-[#8a7076] hover:text-white rounded-xl hover:bg-[#1a1214]/50 transition-colors">
              <Crown size={16} className="text-[#FFB6CC]" />
              <span>Loyalty program</span>
            </Link>
          </div>

          <div className="mt-4 px-3 text-[10px] text-[#8a7076] font-medium">
            All rights reserved. FAMOUS-SOCIETY © 2026
          </div>

        </aside>
      )}

      {/* ================= 2. MAIN CONTAINER ================= */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto z-10 relative">
        
        {/* TOP HEADER BAR */}
        {userData && (
          <header className="h-16 px-4 md:px-8 border-b border-[#FFB6CC]/15 bg-[#0d0b0e]/95 backdrop-blur-xl sticky top-0 z-40 flex items-center justify-between gap-4">
            
            {/* LEFT TOP PILLS */}
            <div className="flex items-center gap-2">
              <Link href="/dashboard" className="lg:hidden flex items-center gap-2 mr-2">
                <div className="w-8 h-8 rounded-lg bg-[#FFB6CC] flex items-center justify-center font-black text-[#080508] text-sm">
                  FS
                </div>
              </Link>
              
              <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1a1214] border border-[#FFB6CC]/20 text-xs font-bold text-[#FFB6CC] hover:bg-[#FFB6CC]/10 transition-colors cursor-pointer">
                <Gamepad2 size={14} className="text-[#FFB6CC]" />
                Originals
              </button>
              <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1a1214] border border-[#FFB6CC]/20 text-xs font-bold text-[#FFB6CC] hover:brightness-110 transition-all cursor-pointer">
                <Crown size={14} />
                VIP Level
              </button>
            </div>

            {/* RIGHT PROFILE & BALANCE CONTROLS */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              
              {/* POPCOIN BALANCE PILL */}
              <div className="flex items-center gap-2 bg-[#1a1214] border border-[#FFB6CC]/30 px-3.5 py-1.5 rounded-full shadow-inner">
                <div className="w-5 h-5 rounded-full bg-[#FFB6CC] flex items-center justify-center text-[#080508] font-black text-[11px] shrink-0">
                  ₮
                </div>
                <span className="font-extrabold text-xs text-white tabular-nums">
                  {tokens.toLocaleString()} <span className="text-[10px] text-[#FFB6CC] font-bold ml-0.5">POPS</span>
                </span>
              </div>

              {/* THEME TOGGLE (DARK / LIGHT MODE) */}
              <button 
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="w-9 h-9 rounded-full bg-[#1a1214] border border-[#FFB6CC]/20 flex items-center justify-center text-[#8a7076] hover:text-[#FFB6CC] transition-colors cursor-pointer"
                title="Toggle Light/Dark Theme"
              >
                {theme === "dark" ? <Sun size={15} className="text-yellow-400" /> : <Moon size={15} className="text-[#080508]" />}
              </button>

              {/* MUTE TOGGLE */}
              <button 
                onClick={() => setIsMuted(!isMuted)}
                className="w-9 h-9 rounded-full bg-[#1a1214] border border-[#FFB6CC]/20 flex items-center justify-center text-[#8a7076] hover:text-[#FFB6CC] transition-colors cursor-pointer"
              >
                {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              </button>

              {/* DAILY BONUS TRIGGER */}
              <button 
                onClick={() => setShowDailyBonus(true)}
                className="w-9 h-9 rounded-full bg-[#1a1214] border border-[#FFB6CC]/30 flex items-center justify-center text-[#FFB6CC] hover:bg-[#FFB6CC]/10 transition-colors shadow-[0_0_10px_rgba(255,182,204,0.2)] cursor-pointer"
              >
                <Gift size={15} className="animate-bounce" />
              </button>

              {/* USER PROFILE BADGE */}
              <div className="flex items-center gap-2 pl-1 sm:pl-2">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-[#FFB6CC]/40 bg-[#1a1214] shrink-0">
                  <img src={userAvatar} alt="avatar" className="w-full h-full object-cover" />
                </div>
                <span className="hidden md:inline font-mono text-xs text-[#8a7076] font-bold truncate max-w-[100px]">
                  {username}
                </span>
              </div>

              {/* LOGOUT */}
              <button
                onClick={handleLogout}
                className="w-8 h-8 rounded-full bg-red-950/40 hover:bg-red-900/60 border border-red-500/40 text-red-400 flex items-center justify-center transition-colors cursor-pointer"
                title="Sign out"
              >
                <LogOut size={14} />
              </button>

            </div>

          </header>
        )}

        {/* MOBILE BOTTOM DOCK */}
        {userData && (
          <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0d0b0e]/97 backdrop-blur-xl border-t border-[#FFB6CC]/15 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 px-2 shadow-2xl">
            <div className="w-full flex items-center justify-around h-12">
              {visibleNavItems.slice(0, 5).map((item) => {
                const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                const Icon = item.icon;
                return (
                  <Link 
                    key={item.href} 
                    href={item.href} 
                    className="relative flex flex-col items-center justify-center w-11 h-11"
                  >
                    <Icon 
                      size={20} 
                      className={cn(
                        "transition-all duration-200",
                        isActive ? "text-[#FFB6CC] scale-110" : "text-[#8a7076] hover:text-white"
                      )} 
                    />
                    {isActive && (
                      <span className="w-1.5 h-1.5 bg-[#FFB6CC] rounded-full shadow-[0_0_8px_rgba(255,182,204,0.9)] mt-1" />
                    )}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}

        {/* MAIN DYNAMIC CONTENT */}
        <main className="flex-1 p-4 md:p-8 pb-28 lg:pb-12 max-w-7xl w-full mx-auto">
          {children}

          {/* FOOTER */}
          <footer className="mt-12 pt-6 border-t border-[#FFB6CC]/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#8a7076]">
            <div className="flex items-center gap-2">
              <span className="text-[#FFB6CC] font-extrabold bg-[#1a1214] border border-[#FFB6CC]/25 px-2 py-0.5 rounded-md">
                FAMOUS-SOCIETY SEASON 01
              </span>
              <span>• Underworld Level Campaign khel kar Grand Prizes jeeto!</span>
            </div>
            <div className="flex items-center gap-4 text-[#8a7076]">
              <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
              <span>•</span>
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            </div>
          </footer>
        </main>

      </div>

      <DailyBonusModal isOpen={showDailyBonus} onClose={() => setShowDailyBonus(false)} />
      <PWAInstallPrompt />
    </div>
  );
}