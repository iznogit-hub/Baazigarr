"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { triggerHaptic } from "@/lib/haptics";
import { motion } from "framer-motion";
import { 
  LogOut, User, ShieldAlert, Gamepad2, Coins, Crown, 
  Crosshair, Sparkles, Network, Gift, ShoppingCart, Trophy, Zap, 
  Flame, Dices, Layers, ChevronDown, Volume2, VolumeX, Settings, Dices as SlotsIcon, Ticket, CircleDollarSign
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SystemContextMenu } from "@/components/ui/system-context-menu";
import { DailyBonusModal } from "@/components/game/DailyBonusModal";

const NAV_ITEMS = [
  { label: "All games", href: "/dashboard", icon: Gamepad2, badge: null },
  { label: "Hit List", href: "/hit-list", icon: Crosshair, badge: "NEW" }, 
  { label: "Store", href: "/store", icon: ShoppingCart, badge: null },
  { label: "Tournaments", href: "/tournaments", icon: Zap, badge: null },
  { label: "Leaderboard", href: "/leaderboard", icon: Trophy, badge: null },
  { label: "Cartel", href: "/referrals", icon: Network, badge: null },
  { label: "Dossier", href: "/dossier", icon: User, badge: null },
  { label: "Overseer", href: "/overseer", icon: ShieldAlert, vip: true, badge: "VIP" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { userData, isVIP, isAdmin, loading, logout } = useAuth() as any;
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
      <div className="h-[100dvh] bg-[#0b0a1d] flex flex-col items-center justify-center text-purple-400 font-sans">
        <div className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-400 rounded-full animate-spin mb-4" />
        <div className="text-xs font-bold tracking-[0.3em] uppercase text-purple-300">Loading Famous-Society...</div>
      </div>
    );
  }

  const visibleNavItems = NAV_ITEMS.filter(item => !item.vip || isVIP || isAdmin);

  return (
    <div className="min-h-[100dvh] bg-[#0a091a] text-white font-sans flex selection:bg-purple-600/40 relative overflow-x-hidden">
      
      <SystemContextMenu />

      {/* AMBIENT GLOW BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[20%] w-[800px] h-[800px] bg-purple-600/10 blur-[200px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[10%] w-[600px] h-[600px] bg-indigo-600/10 blur-[180px] rounded-full" />
        <div className="absolute top-[40%] right-[30%] w-[500px] h-[500px] bg-pink-600/08 blur-[160px] rounded-full" />
      </div>

      {/* ================= 1. DESKTOP METBET LEFT SIDEBAR ================= */}
      {userData && (
        <aside className="hidden lg:flex w-64 shrink-0 bg-[#0e0d26]/95 border-r border-white/05 flex-col z-40 relative h-screen sticky top-0 overflow-y-auto select-none p-4">
          
          {/* BRAND LOGO */}
          <div className="flex items-center justify-between mb-6 px-2">
            <Link href="/dashboard" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-500 to-yellow-500 flex items-center justify-center font-black text-white text-lg shadow-[0_0_20px_rgba(168,85,247,0.5)] group-hover:scale-105 transition-transform">
                FS
              </div>
              <span className="font-black text-base tracking-tight text-white font-sans uppercase">
                FAMOUS<span className="text-purple-400">-SOCIETY</span>
              </span>
            </Link>
            <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/05 text-neutral-400 font-bold border border-white/10 flex items-center gap-1">
              🇮🇳 IN
            </span>
          </div>

          {/* MAIN CATEGORY PILL TABS */}
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#141233] rounded-xl border border-white/05 mb-6">
            <button className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold bg-[#221f4c] text-white shadow-md">
              <Gamepad2 size={15} className="text-purple-400" />
              Casino
            </button>
            <button className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold text-neutral-400 hover:text-white transition-colors">
              <Sparkles size={15} />
              Sports
            </button>
          </div>

          {/* SPIN A WHEEL SIDEBAR PROMO CARD */}
          <div className="relative rounded-2xl bg-gradient-to-br from-[#4c1d95] via-[#5b21b6] to-[#6d28d9] p-4 mb-6 text-white overflow-hidden shadow-lg border border-purple-400/20">
            <div className="absolute right-[-10px] bottom-[-10px] w-24 h-24 opacity-30 pointer-events-none">
              <Dices size={96} className="text-white" />
            </div>
            <div className="text-[9px] font-extrabold uppercase tracking-widest text-purple-200/80 mb-1">
              SPIN A WHEEL
            </div>
            <h4 className="text-sm font-black leading-snug mb-3 pr-4">
              Win up to <span className="text-yellow-300">50,000 Pops</span> now
            </h4>
            <button 
              onClick={() => setShowDailyBonus(true)}
              className="bg-[#22c55e] hover:bg-[#16a34a] text-black font-extrabold text-xs px-4 py-2 rounded-xl shadow-[0_0_15px_rgba(34,197,94,0.4)] transition-all hover:scale-105"
            >
              Spin now
            </button>
          </div>

          {/* MAIN NAVIGATION LIST */}
          <div className="space-y-1 mb-6">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-neutral-500 px-3 mb-2">
              Casino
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
                      ? "bg-[#201d4a] text-white shadow-md border-l-4 border-purple-500" 
                      : "text-neutral-400 hover:text-white hover:bg-white/05"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} className={isActive ? "text-purple-400" : "text-neutral-400 group-hover:text-neutral-200"} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={cn(
                      "text-[9px] font-extrabold px-1.5 py-0.5 rounded-md uppercase tracking-wider",
                      item.badge === "NEW" ? "bg-orange-500/20 text-orange-400 border border-orange-500/30" : "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                    )}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* ADDITIONAL SECTION */}
          <div className="space-y-1 mt-auto pt-4 border-t border-white/05">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-neutral-500 px-3 mb-2 flex items-center justify-between">
              <span>Additional</span>
              <ChevronDown size={12} />
            </div>
            <Link href="/store" className="flex items-center gap-3 px-3 py-2 text-xs font-bold text-neutral-400 hover:text-white rounded-xl hover:bg-white/05 transition-colors">
              <Layers size={16} />
              <span>All providers</span>
            </Link>
            <button onClick={() => setShowDailyBonus(true)} className="flex items-center gap-3 w-full px-3 py-2 text-xs font-bold text-neutral-400 hover:text-white rounded-xl hover:bg-white/05 transition-colors text-left">
              <Ticket size={16} className="text-pink-400" />
              <span>Offers & Drops</span>
            </button>
            <Link href="/dossier" className="flex items-center gap-3 px-3 py-2 text-xs font-bold text-neutral-400 hover:text-white rounded-xl hover:bg-white/05 transition-colors">
              <Crown size={16} className="text-yellow-400" />
              <span>Loyalty program</span>
            </Link>
          </div>

          <div className="mt-4 px-3 text-[10px] text-neutral-600 font-medium">
            All rights reserved. FAMOUS-SOCIETY © 2026
          </div>

        </aside>
      )}

      {/* ================= 2. MAIN CONTAINER ================= */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto z-10 relative">
        
        {/* TOP HEADER BAR */}
        {userData && (
          <header className="h-16 px-4 md:px-8 border-b border-white/05 bg-[#0e0d26]/80 backdrop-blur-xl sticky top-0 z-40 flex items-center justify-between gap-4">
            
            {/* LEFT TOP PILLS */}
            <div className="flex items-center gap-2">
              {/* Mobile Menu Icon / Brand */}
              <Link href="/dashboard" className="lg:hidden flex items-center gap-2 mr-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center font-black text-white text-sm">
                  M
                </div>
              </Link>
              
              <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#181639] border border-white/05 text-xs font-bold text-neutral-300 hover:text-white transition-colors">
                <Gamepad2 size={14} className="text-purple-400" />
                Originals
              </button>
              <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#181639] border border-white/05 text-xs font-bold text-yellow-400 hover:brightness-110 transition-all">
                <Crown size={14} />
                VIP Level
              </button>
            </div>

            {/* RIGHT PROFILE & BALANCE CONTROLS */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              
              {/* POPCOIN BALANCE PILL */}
              <div className="flex items-center gap-2 bg-[#181639] border border-emerald-500/30 px-3.5 py-1.5 rounded-full shadow-inner">
                <div className="w-5 h-5 rounded-full bg-[#22c55e] flex items-center justify-center text-black font-black text-[11px] shrink-0">
                  ₮
                </div>
                <span className="font-extrabold text-xs text-white tabular-nums">
                  {tokens.toLocaleString()} <span className="text-[10px] text-emerald-400 font-bold ml-0.5">POPS</span>
                </span>
              </div>

              {/* MUTE TOGGLE */}
              <button 
                onClick={() => setIsMuted(!isMuted)}
                className="w-9 h-9 rounded-full bg-[#181639] border border-white/05 flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
              >
                {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              </button>

              {/* DAILY BONUS TRIGGER */}
              <button 
                onClick={() => setShowDailyBonus(true)}
                className="w-9 h-9 rounded-full bg-[#181639] border border-yellow-500/30 flex items-center justify-center text-yellow-400 hover:bg-yellow-950/40 transition-colors shadow-[0_0_10px_rgba(234,179,8,0.2)]"
              >
                <Gift size={15} className="animate-bounce" />
              </button>

              {/* USER PROFILE BADGE */}
              <div className="flex items-center gap-2 pl-1 sm:pl-2">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-purple-500/50 bg-purple-950/50 shrink-0">
                  <img src={userAvatar} alt="avatar" className="w-full h-full object-cover" />
                </div>
                <span className="hidden md:inline font-mono text-xs text-neutral-300 font-bold truncate max-w-[100px]">
                  {username}
                </span>
              </div>

              {/* LOGOUT */}
              <button
                onClick={handleLogout}
                className="w-8 h-8 rounded-full bg-red-950/30 hover:bg-red-900/50 border border-red-500/30 text-red-400 flex items-center justify-center transition-colors"
                title="Sign out"
              >
                <LogOut size={14} />
              </button>

            </div>

          </header>
        )}

        {/* MOBILE BOTTOM DOCK (Icons Only) */}
        {userData && (
          <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0e0d26]/95 backdrop-blur-xl border-t border-white/05 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 px-2 shadow-2xl">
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
                        isActive ? "text-purple-400 scale-110" : "text-neutral-500 hover:text-neutral-300"
                      )} 
                    />
                    {isActive && (
                      <span className="w-1.5 h-1.5 bg-purple-400 rounded-full shadow-[0_0_8px_rgba(168,85,247,1)] mt-1" />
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
          <footer className="mt-12 pt-6 border-t border-white/05 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
            <div className="flex items-center gap-2">
              <span className="text-yellow-400 font-extrabold bg-yellow-500/10 border border-yellow-500/20 px-2 py-0.5 rounded-md">
                FAMOUS-SOCIETY SEASON 01
              </span>
              <span>• Complete Underworld Ladder to win grand prizes!</span>
            </div>
            <div className="flex items-center gap-4 text-neutral-400">
              <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
              <span>•</span>
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            </div>
          </footer>
        </main>

      </div>

      <DailyBonusModal isOpen={showDailyBonus} onClose={() => setShowDailyBonus(false)} />

    </div>
  );
}