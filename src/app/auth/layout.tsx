"use client";

import React from "react";
import { SystemContextMenu } from "@/components/ui/system-context-menu";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] bg-[#030306] text-white font-sans flex flex-col items-center justify-center selection:bg-cyan-500/30 overflow-hidden relative p-4">
      <SystemContextMenu />

      {/* AMBIENT HUD BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[10%] w-[800px] h-[800px] bg-cyan-900/10 blur-[200px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[10%] w-[600px] h-[600px] bg-purple-900/10 blur-[150px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <main className="relative z-10 w-full max-w-md">
        {children}
      </main>
    </div>
  );
}
