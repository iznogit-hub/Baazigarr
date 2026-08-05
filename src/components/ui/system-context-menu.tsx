"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  RotateCw, ArrowRight, ShieldAlert, LayoutDashboard, 
  LogOut, Terminal, Minimize2, type LucideIcon, Skull
} from "lucide-react";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/context/auth-context";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

interface MenuPosition {
  x: number;
  y: number;
}

interface ContextItemProps {
  icon: LucideIcon;
  label: string;
  shortcut?: string;
  onClick: () => void;
  destructive?: boolean;
}

export function SystemContextMenu() {
  const { play } = useSfx();
  const router = useRouter();
  const { userData } = useAuth() as any;
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState<MenuPosition>({ x: 0, y: 0 });
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      play("click");

      let x = e.pageX;
      let y = e.pageY;

      if (menuRef.current) {
        const { offsetWidth, offsetHeight } = menuRef.current;
        if (x + offsetWidth > window.innerWidth) x -= offsetWidth;
        if (y + offsetHeight > window.innerHeight) y -= offsetHeight;
      }

      setPosition({ x, y });
      setIsVisible(true);
    };

    const handleClick = () => setIsVisible(false);
    window.addEventListener("contextmenu", handleContextMenu);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("contextmenu", handleContextMenu);
      window.removeEventListener("click", handleClick);
    };
  }, [play]);

  const handleSeverConnection = async () => {
    try {
      await signOut(auth);
      router.replace("/");
    } catch (error) {
      console.error("Disconnect error:", error);
    }
  };

  if (!isVisible) return null;

  return (
    <div
      ref={menuRef}
      style={{ top: position.y, left: position.x }}
      className={cn(
        "fixed z-[9999] min-w-[240px] overflow-hidden bg-[#030306]/95 backdrop-blur-2xl p-2",
        "border border-cyan-500/50 shadow-[0_0_40px_rgba(6,182,212,0.25)]",
        "animate-in fade-in zoom-in-95 duration-100",
        "[clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,16px_100%,0_calc(100%-16px))]"
      )}
    >
      {/* Terminal Header */}
      <div className="px-3 py-2 text-[10px] font-black text-cyan-400 uppercase tracking-[0.3em] border-b border-cyan-500/30 mb-2 flex justify-between items-center bg-cyan-950/20 [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
        <span>SYNDICATE_OS</span>
        <span className="w-2 h-2 bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,1)] animate-pulse" />
      </div>

      {/* Menu Actions */}
      <div className="flex flex-col gap-1 p-1">
        <ContextItem icon={RotateCw} label="Force Reboot" shortcut="⌘R" onClick={() => window.location.reload()} />
        
        {userData ? (
          <>
            <div className="h-px bg-white/10 my-1" />
            <ContextItem icon={LayoutDashboard} label="Lobby Uplink" onClick={() => router.push("/dashboard")} />
            <ContextItem icon={Skull} label="Sever Connection" destructive onClick={handleSeverConnection} />
          </>
        ) : (
          <ContextItem icon={ArrowRight} label="Initialize Session" onClick={() => router.push("/")} />
        )}

        <div className="h-px bg-white/10 my-1" />

        <ContextItem icon={Terminal} label="Network Status" onClick={() => window.open("/api/health", "_blank")} />
        <ContextItem icon={ShieldAlert} label="Cartel Support" onClick={() => window.open("mailto:support@famoussociety.com")} />

        <div className="h-px bg-white/10 my-1" />

        <ContextItem icon={Minimize2} label="Abort Menu" onClick={() => setIsVisible(false)} />
      </div>
    </div>
  );
}

function ContextItem({ icon: Icon, label, shortcut, onClick, destructive }: ContextItemProps) {
  const { play } = useSfx();

  return (
    <button
      onClick={(e) => { 
        e.stopPropagation(); 
        play("click"); 
        onClick(); 
      }}
      onMouseEnter={() => play("hover")}
      className={cn(
        "group flex w-full items-center justify-between px-3 py-2.5 text-[10px] font-black uppercase tracking-widest transition-all duration-200 select-none border border-transparent cursor-pointer",
        "[clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,8px_100%,0_calc(100%-8px))]",
        destructive
          ? "text-red-500 hover:bg-red-950/40 hover:border-red-500/50 hover:shadow-[inset_4px_0_0_rgba(239,68,68,1)]"
          : "text-neutral-400 hover:text-cyan-400 hover:bg-cyan-950/40 hover:border-cyan-500/50 hover:shadow-[inset_4px_0_0_rgba(6,182,212,1)]"
      )}
    >
      <div className="flex items-center gap-3">
        <Icon className={cn("h-4 w-4 transition-transform group-hover:scale-110", destructive ? "text-red-500" : "text-cyan-500 group-hover:text-cyan-400")} />
        <span>{label}</span>
      </div>
      {shortcut && <span className="text-[8px] opacity-50 group-hover:opacity-100 font-mono tracking-widest">{shortcut}</span>}
    </button>
  );
}

export default SystemContextMenu;