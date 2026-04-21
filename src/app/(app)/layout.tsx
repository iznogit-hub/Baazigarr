"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { 
  LogOut, Menu, X, Home, Users, 
  Gift, User, ShieldCheck, Award, BookOpen
} from "lucide-react";
import { cn } from "@/lib/utils";

// Standardized Naming (Kept your original hrefs so routing doesn't break)
const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: Home },
  { label: "Community", href: "/hit-list", icon: Users }, 
  { label: "Referrals", href: "/referrals", icon: Gift },
  { label: "Profile", href: "/dossier", icon: User },
  { label: "Admin Panel", href: "/overseer", icon: ShieldCheck, vip: true },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { userData, loading, isAdmin, isVIP } = useAuth();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const credits = userData?.wallet?.credits ?? 0;
  
  // Standardized Tiers
  const rank = userData?.membership?.tier === "sovereign" ? "Pro" : 
               userData?.membership?.tier === "member" ? "Member" : "Learner";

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
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-blue-200">
      
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between">

          {/* LEFT: LOGO */}
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center shadow-sm group-hover:bg-blue-700 transition-colors">
                <BookOpen size={18} />
              </div>
              <div className="hidden sm:block">
                <div className="font-bold text-lg text-slate-900 leading-none">Famous Webb</div>
              </div>
            </Link>

            {/* User Rank Badge (Desktop) */}
            {userData && (
              <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 border border-blue-100 rounded-md text-xs font-semibold text-blue-700">
                <ShieldCheck size={14} /> {rank}
              </div>
            )}
          </div>

          {/* CENTER: DESKTOP NAVIGATION */}
          {userData && (
            <nav className="hidden md:flex items-center gap-1 h-full">
              {visibleNavItems.map((item) => {
                const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors",
                      isActive 
                        ? "text-blue-700 bg-blue-50" 
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                    )}
                  >
                    <item.icon size={16} className={isActive ? "text-blue-600" : "text-slate-400"} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          )}

          {/* RIGHT: ACTIONS & MOBILE MENU TOGGLE */}
          <div className="flex items-center gap-3 h-full">
            
            {/* Reward Points Badge */}
            {userData && (
              <div className="flex items-center gap-1.5 bg-orange-50 border border-orange-100 px-3 py-1.5 rounded-full">
                <Award size={16} className="text-orange-600" />
                <span className="font-bold text-sm text-orange-800 tabular-nums">{credits.toLocaleString()}</span>
                <span className="text-orange-600 text-xs font-semibold hidden sm:block">Pts</span>
              </div>
            )}

            {/* Desktop Logout Button */}
            {userData && (
              <div className="hidden sm:flex items-center pl-3 border-l border-slate-200 ml-1">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="Log out"
                >
                  <LogOut size={16} />
                  <span className="hidden lg:block">Log Out</span>
                </button>
              </div>
            )}

            {/* Mobile Menu Toggle Button */}
            {userData && (
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors ml-1"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            )}

            {/* Guest Mode: Login/Return */}
            {!userData && (
              <Link 
                href="/"
                className="px-4 py-2 text-sm font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
              >
                Return to Home
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* MOBILE DROP-DOWN MENU */}
      {mobileMenuOpen && userData && (
        <div className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm md:hidden pt-16 animate-in fade-in duration-200">
          <div className="bg-white border-b border-slate-200 shadow-lg flex flex-col px-4 py-4 gap-2 animate-in slide-in-from-top-4 duration-300">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-2">Navigation</div>
            
            {visibleNavItems.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 text-base font-semibold py-3 px-4 w-full rounded-xl transition-colors",
                    isActive 
                      ? "bg-blue-50 text-blue-700" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <item.icon size={20} className={isActive ? "text-blue-600" : "text-slate-400"} />
                  {item.label}
                </Link>
              );
            })}

            <div className="h-px bg-slate-100 my-2" />

            <button 
              onClick={handleLogout} 
              className="flex items-center gap-3 text-base font-semibold py-3 px-4 w-full text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            >
              <LogOut size={20} /> Log Out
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