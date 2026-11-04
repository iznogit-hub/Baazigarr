"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/context/auth-context";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { 
  LogOut, User, ShieldAlert, Gamepad2, Crosshair, Sparkles, Network, Gift, 
  ShoppingCart, Trophy, Zap, ChevronDown, Volume2, VolumeX, Ticket, Crown, 
  Menu, X, MapPin, Swords, Flame, Radio, Activity, Settings, Users
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SystemContextMenu } from "@/components/ui/system-context-menu";
import { DailyBonusModal } from "@/components/game/DailyBonusModal";
import { FriendsModal } from "@/components/game/FriendsModal";
import { PWAInstallPrompt } from "@/components/ui/pwa-install-prompt";

// 🎮 CONSOLIDATED AAA GAME DOCK NAVIGATION (HERO CLASH CENTERED)
const GAME_DOCK_ITEMS = [
  { label: "HQ", sublabel: "BRIDGE", href: "/dashboard", icon: Gamepad2, badge: null, isHero: false, isDrawer: false },
  { label: "MAP", sublabel: "5 CITIES", href: "/map", icon: MapPin, badge: "CH.1", isHero: false, isDrawer: false },
  { label: "SQUAD", sublabel: "OCCULT", href: "/dossier", icon: Users, badge: "5-TIER", isHero: false, isDrawer: false },
  { label: "CLASH", sublabel: "128 BPM", href: "/demon-idol", icon: Swords, badge: "LIVE", isHero: true, isDrawer: false },
  { label: "AUDITION", sublabel: "GACHA", href: "/vip-club", icon: Crown, badge: "SSR", isHero: false, isDrawer: false },
  { label: "ARMORY", sublabel: "VAULT", href: "/store", icon: ShoppingCart, badge: null, isHero: false, isDrawer: false },
  { label: "OPS", sublabel: "DRAWER", href: "#tactical-menu", icon: Crosshair, badge: "MENU", isHero: false, isDrawer: true },
];

// ⚡ SECONDARY TACTICAL OVERLAY LINKS (Menu Dropdown)
const TACTICAL_SUB_ITEMS = [
  { label: "Rogue Shikigami Bounties", href: "/hit-list", icon: Crosshair, badge: "BOUNTY" },
  { label: "Hunter Syndicate Pass", href: "/syndicate-pass", icon: Ticket, badge: "SEASON 1" },
  { label: "Apex World Tours (Raids)", href: "/tournaments", icon: Zap, badge: "RAIDS" },
  { label: "Billboard Global Charts", href: "/leaderboard", icon: Trophy, badge: "CHARTS" },
  { label: "Agency Fandom Guilds", href: "/referrals", icon: Network, badge: "GUILDS" },
  { label: "Overseer Terminal", href: "/overseer", icon: ShieldAlert, vip: true, badge: "ADMIN" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { play } = useSfx();
  const { userData, isVIP, isAdmin, loading, logout } = useAuth() as any;
  const [showDailyBonus, setShowDailyBonus] = useState(false);
  const [showFriendsModal, setShowFriendsModal] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isTacticalMenuOpen, setIsTacticalMenuOpen] = useState(false);

  // Economy values
  const soulSlag = userData?.wallet?.popCoins ?? userData?.wallet?.credits ?? 245500;
  const bloodDiamonds = userData?.wallet?.diamonds ?? 1250;
  const username = userData?.username || userData?.handle || "HUNTER_001";
  const userAvatar = userData?.avatar || "/avatars/assassin_1.jpg";
  const hunterLevel = Math.max(1, Math.min(50, ((userData?.defeatedAgents?.length || 0) + 1)));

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
      <div className="h-[100dvh] w-screen bg-[#0C0D12] flex flex-col items-center justify-center font-sans relative overflow-hidden select-none text-white">
        <div className="relative">
          <div className="w-20 h-20 border-2 border-black bg-[#FCEE0A] flex items-center justify-center font-black text-black text-3xl shadow-[5px_5px_0px_#000] animate-bounce font-mono">
            DI
          </div>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF2A4D] border border-black animate-ping" />
        </div>
        <div className="mt-6 text-sm font-mono font-black tracking-[0.3em] uppercase text-[#FCEE0A] flex items-center gap-2">
          <Activity size={16} className="animate-spin text-[#00F0FF]" />
          INITIALIZING HUNTER HUD // 60 FPS
        </div>
        <div className="w-64 h-2.5 bg-black border-2 border-black overflow-hidden shadow-[2px_2px_0px_#000] mt-4">
          <div className="h-full bg-gradient-to-r from-[#FCEE0A] via-[#00F0FF] to-[#FF2A4D] animate-[marquee_1s_linear_infinite]" />
        </div>
        <span className="text-[10px] font-mono text-[#8E95A5] mt-2">MY DEMON IDOL: IRON LEGACY</span>
      </div>
    );
  }

  return (
    <div className="h-[100dvh] w-screen bg-[#0C0D12] text-[#F5F6FA] font-sans flex flex-col overflow-hidden select-none relative">
      
      <SystemContextMenu />

      {/* 🌌 CRT SCANLINE & CYBERPUNK AMBIENT BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[10%] w-[600px] h-[600px] rounded-full bg-gradient-to-b from-[#FCEE0A]/10 to-transparent blur-[140px]" />
        <div className="absolute bottom-[-20%] right-[10%] w-[700px] h-[700px] rounded-full bg-gradient-to-t from-[#FF2A4D]/10 to-transparent blur-[160px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
      </div>

      {/* =========================================================================
          1. TOP NATIVE GAME HUD BAR (TACTICAL COMMAND RIBBON)
          ========================================================================= */}
      <header className="h-14 sm:h-16 shrink-0 bg-[#10121A]/95 border-b-2 border-black backdrop-blur-md z-40 px-3 sm:px-5 flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.8)] relative">
        
        {/* LEFT: COMMANDER ID CAPSULE */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/dossier"
            onClick={() => triggerHaptic("tap")}
            className="flex items-center gap-2 group p-1 -m-1"
          >
            <div className="relative">
              <div className="w-9 h-9 sm:w-10 sm:h-10 border-2 border-black bg-black overflow-hidden shadow-[2px_2px_0px_#000] group-hover:scale-105 transition-transform">
                <img src={userAvatar} alt="Commander" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-1 -right-1 px-1 py-0.2 bg-[#FCEE0A] text-black text-[8px] font-mono font-black border border-black shadow-[1px_1px_0px_#000]">
                LV{hunterLevel}
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-mono font-black text-xs sm:text-sm tracking-tight text-white uppercase truncate max-w-[90px] sm:max-w-[140px] group-hover:text-[#FCEE0A] transition-colors">
                  {username}
                </span>
                <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-[#39FF14] animate-pulse" />
              </div>
              <span className="text-[8px] sm:text-[9px] font-mono text-[#00F0FF] font-bold tracking-wider uppercase">
                GRADE {hunterLevel > 20 ? "SPECIAL" : "1"} HUNTER
              </span>
            </div>
          </Link>
        </div>

        {/* CENTER: GAME TITLE & OVERDRIVE FREQUENCY PULSE */}
        <div className="hidden md:flex items-center gap-3 bg-[#0C0D12] border-2 border-black px-4 py-1 shadow-[2px_2px_0px_#000]">
          <div className="w-2.5 h-2.5 bg-[#FF2A4D] rounded-full animate-ping" />
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-mono font-black tracking-widest text-[#FCEE0A] uppercase">
              STAGE HYPE // 128 BPM
            </span>
            <div className="flex items-center gap-1 mt-0.5">
              <div className="w-1.5 h-2.5 bg-[#00F0FF] animate-pulse" />
              <div className="w-1.5 h-3.5 bg-[#FCEE0A] animate-pulse delay-75" />
              <div className="w-1.5 h-4.5 bg-[#FF2A4D] animate-pulse delay-150" />
              <div className="w-1.5 h-3 bg-[#39FF14] animate-pulse delay-100" />
              <span className="text-[8px] font-mono text-zinc-400 ml-1">SYNC: 100%</span>
            </div>
          </div>
        </div>

        {/* RIGHT: TACTICAL RESOURCE VAULT & SETTINGS */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          
          {/* Soul Slag (Soft Currency) */}
          <button 
            onClick={() => {
              triggerHaptic("tap");
              setShowDailyBonus(true);
            }}
            title="Soul Slag Balance (Click for Daily Bonus)"
            className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 bg-[#14161F] border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-[#1B1E2B] transition-colors"
          >
            <span className="text-sm">🪙</span>
            <div className="flex flex-col text-left">
              <span className="text-[7px] font-mono text-zinc-400 font-bold uppercase leading-none hidden sm:block">SOUL SLAG</span>
              <span className="text-[10px] sm:text-xs font-mono font-black text-[#FCEE0A]">
                {soulSlag.toLocaleString()}
              </span>
            </div>
          </button>

          {/* Blood Diamonds (Hard Currency) */}
          <Link 
            href="/store"
            onClick={() => triggerHaptic("tap")}
            title="Blood Diamonds (Gacha & Armory)"
            className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 bg-[#14161F] border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-[#1B1E2B] transition-colors"
          >
            <span className="text-sm">💎</span>
            <div className="flex flex-col text-left">
              <span className="text-[7px] font-mono text-zinc-400 font-bold uppercase leading-none hidden sm:block">DIAMONDS</span>
              <span className="text-[10px] sm:text-xs font-mono font-black text-[#00F0FF]">
                {bloodDiamonds.toLocaleString()}
              </span>
            </div>
          </Link>

          {/* Sound Mute Toggle */}
          <button
            onClick={() => {
              triggerHaptic("tap");
              setIsMuted(!isMuted);
            }}
            className="w-8 h-8 sm:w-9 sm:h-9 bg-[#14161F] border-2 border-black flex items-center justify-center text-zinc-300 hover:text-[#FCEE0A] shadow-[2px_2px_0px_#000] transition-colors"
            title={isMuted ? "Unmute Audio" : "Mute Audio"}
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} className="text-[#39FF14]" />}
          </button>

          {/* Tactical Menu Toggle (Sub-pages & Admin) */}
          <button
            onClick={() => {
              triggerHaptic("heavy");
              setIsTacticalMenuOpen(!isTacticalMenuOpen);
            }}
            className={cn(
              "w-8 h-8 sm:w-9 sm:h-9 border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000] transition-all",
              isTacticalMenuOpen ? "bg-[#FF2A4D] text-white" : "bg-[#FCEE0A] text-black hover:bg-yellow-300"
            )}
            title="Tactical System Menu"
          >
            {isTacticalMenuOpen ? <X size={16} /> : <Settings size={16} className="animate-[spin_6s_linear_infinite]" />}
          </button>
        </div>
      </header>

      {/* =========================================================================
          2. TACTICAL OVERLAY DRAWER (QUICK LINKS & SYSTEM CONTROLS)
          ========================================================================= */}
      {isTacticalMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-start items-center p-4 pt-18 animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-[#10121A] border-2 border-black p-5 shadow-[6px_6px_0px_#000] [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,14px_100%,0_calc(100%-14px))]">
            
            <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#FCEE0A] border border-black" />
                <span className="font-mono font-black text-sm uppercase tracking-wider text-white">
                  TACTICAL SYSTEM OVERLAY
                </span>
              </div>
              <button 
                onClick={() => setIsTacticalMenuOpen(false)}
                className="text-xs font-mono bg-black px-2 py-1 text-[#FF2A4D] border border-zinc-700"
              >
                ESC [X]
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-5">
              {TACTICAL_SUB_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      triggerHaptic("tap");
                      setIsTacticalMenuOpen(false);
                    }}
                    className="flex flex-col p-2.5 bg-[#14161F] border border-black hover:border-[#FCEE0A] hover:bg-[#1B1E2B] transition-all group shadow-[2px_2px_0px_#000]"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Icon size={16} className="text-[#00F0FF] group-hover:text-[#FCEE0A] transition-colors" />
                      {item.badge && (
                        <span className="text-[7px] font-mono px-1 py-0.2 bg-[#FCEE0A] text-black font-black">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <span className="font-mono font-bold text-xs text-zinc-200 group-hover:text-white leading-tight">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-3 border-t-2 border-black">
              <button
                onClick={() => {
                  setShowFriendsModal(true);
                  setIsTacticalMenuOpen(false);
                }}
                className="text-xs font-mono text-[#00F0FF] hover:underline flex items-center gap-1"
              >
                👥 HUNTER ALLIES
              </button>
              
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF2A4D] text-white font-mono font-black text-xs border border-black shadow-[2px_2px_0px_#000] hover:brightness-110 active:translate-x-0.5 active:translate-y-0.5"
              >
                <LogOut size={13} /> DISCONNECT
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          3. MAIN INTERACTIVE GAME STAGE (FULLSCREEN GAMING VIEWPORT)
          ========================================================================= */}
      <main className="flex-1 w-full h-[calc(100dvh-7rem)] sm:h-[calc(100dvh-7.5rem)] relative overflow-y-auto overflow-x-hidden no-scrollbar">
        {children}
      </main>

      {/* =========================================================================
          4. CONSOLIDATED AAA NATIVE GAME DOCK (ARCADE CONTROLLER NAV)
          ========================================================================= */}
      <nav className="h-16 shrink-0 bg-[#090A10]/98 border-t-2 border-[#1E2333] backdrop-blur-xl z-40 px-1 sm:px-4 flex items-center justify-around shadow-[0_-8px_30px_rgba(0,0,0,0.95)] relative pb-[max(0.4rem,env(safe-area-inset-bottom))]">
        {GAME_DOCK_ITEMS.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname?.startsWith(`${item.href}`));
          const Icon = item.icon;

          // HERO CENTER BUTTON: "CLASH" 128 BPM COMBAT ARENA
          if (item.isHero) {
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  play("win");
                  triggerHaptic("heavy");
                }}
                className={cn(
                  "relative -translate-y-3 sm:-translate-y-3.5 z-50 flex flex-col items-center justify-center transition-all group select-none shrink-0 mx-1",
                  "w-13 h-13 sm:w-15 sm:h-15 rounded-2xl bg-gradient-to-t from-[#FF2A4D] via-[#FF0055] to-[#FF7700] text-white border-2 border-white/60 shadow-[0_0_22px_rgba(255,42,77,0.75)] hover:shadow-[0_0_32px_rgba(255,42,77,0.95)] hover:scale-105 active:scale-95"
                )}
                style={{
                  clipPath: "polygon(14% 0%, 86% 0%, 100% 14%, 100% 86%, 86% 100%, 14% 100%, 0% 86%, 0% 14%)"
                }}
                title="Enter 128 BPM Combat Clash"
              >
                <div className="absolute -top-2 px-1.5 py-0.2 bg-[#FCEE0A] text-black text-[7px] font-mono font-black border border-black shadow-[1px_1px_0px_#000] tracking-wider animate-pulse">
                  {item.badge}
                </div>
                <Icon size={22} className="text-white drop-shadow-md group-hover:rotate-12 transition-transform" />
                <span className="font-mono font-black text-[8px] sm:text-[9px] tracking-wider uppercase text-white mt-0.5">
                  {item.label}
                </span>
              </Link>
            );
          }

          // TACTICAL DRAWER TRIGGER: "OPS" MENU
          if (item.isDrawer) {
            const isDrawerActive = isTacticalMenuOpen;
            return (
              <button
                key={item.label}
                onClick={() => {
                  play("click");
                  triggerHaptic("tap");
                  setIsTacticalMenuOpen(!isTacticalMenuOpen);
                }}
                className={cn(
                  "relative flex-1 max-w-[52px] sm:max-w-[85px] h-11 sm:h-12 flex flex-col items-center justify-center transition-all group select-none cursor-pointer",
                  isDrawerActive
                    ? "bg-[#FF2A4D] text-white border-2 border-black shadow-[2px_2px_0px_#000] -translate-y-0.5"
                    : "text-zinc-400 hover:text-white hover:bg-[#1B1E2B]/80 border border-transparent"
                )}
                style={{
                  clipPath: "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))"
                }}
                title="Tactical Operations Drawer"
              >
                <Icon size={16} className={cn("transition-transform group-hover:scale-110", isDrawerActive && "text-white")} />
                <div className="flex flex-col items-center leading-none mt-0.5">
                  <span className={cn(
                    "font-mono font-black text-[8px] sm:text-[9px] tracking-tight uppercase",
                    isDrawerActive ? "text-white" : "text-zinc-300"
                  )}>
                    {item.label}
                  </span>
                  <span className="text-[6px] sm:text-[7px] font-mono uppercase tracking-widest hidden sm:block text-zinc-500">
                    {item.sublabel}
                  </span>
                </div>
              </button>
            );
          }

          // STANDARD DOCK LINKS (HQ, MAP, SQUAD, AUDITION, ARMORY)
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => {
                play("click");
                triggerHaptic(isActive ? "tap" : "heavy");
              }}
              className={cn(
                "relative flex-1 max-w-[52px] sm:max-w-[85px] h-11 sm:h-12 flex flex-col items-center justify-center transition-all group select-none",
                isActive 
                  ? "bg-[#FCEE0A] text-black border-2 border-black shadow-[2px_2px_0px_#000] -translate-y-0.5" 
                  : "text-zinc-400 hover:text-white hover:bg-[#1B1E2B]/80 border border-transparent"
              )}
              style={{
                clipPath: "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))"
              }}
            >
              {/* Badge */}
              {item.badge && !isActive && (
                <span className="absolute -top-1.5 px-1 py-0.2 bg-[#FF2A4D] text-white text-[7px] font-mono font-black border border-black shadow-[1px_1px_0px_#000]">
                  {item.badge}
                </span>
              )}

              {/* Active indicator */}
              {isActive && (
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-black rounded-full" />
              )}

              <Icon size={16} className={cn("transition-transform group-hover:scale-110", isActive && "text-black")} />
              
              <div className="flex flex-col items-center leading-none mt-0.5">
                <span className={cn(
                  "font-mono font-black text-[8px] sm:text-[9px] tracking-tight uppercase",
                  isActive ? "text-black" : "text-zinc-300"
                )}>
                  {item.label}
                </span>
                <span className={cn(
                  "text-[6px] sm:text-[7px] font-mono uppercase tracking-widest hidden sm:block",
                  isActive ? "text-black/70" : "text-zinc-500"
                )}>
                  {item.sublabel}
                </span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* MODALS */}
      <DailyBonusModal 
        isOpen={showDailyBonus} 
        onClose={() => setShowDailyBonus(false)} 
      />

      <FriendsModal
        isOpen={showFriendsModal}
        onClose={() => setShowFriendsModal(false)}
      />

      <PWAInstallPrompt />
    </div>
  );
}
