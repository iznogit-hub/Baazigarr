"use client";

import React from "react";
import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full bg-slate-50 flex flex-col relative overflow-hidden font-sans selection:bg-blue-200">
      
      {/* --- SUBTLE BACKGROUND ATMOSPHERE --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         {/* Soft gradient blobs to add depth without distraction */}
         <div className="absolute top-[-10%] -left-[10%] w-[500px] h-[500px] bg-blue-400/10 blur-[100px] rounded-full mix-blend-multiply" />
         <div className="absolute bottom-[-10%] -right-[10%] w-[600px] h-[600px] bg-orange-400/10 blur-[100px] rounded-full mix-blend-multiply" />
      </div>

      {/* --- SIMPLE TOP BRANDING --- */}
      <div className="relative z-10 w-full p-6 md:p-8 flex justify-between items-start pointer-events-none">
        <Link href="/" className="flex items-center gap-2 pointer-events-auto group">
          <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center shadow-sm group-hover:bg-blue-700 transition-colors">
            <BookOpen size={18} />
          </div>
          <span className="font-bold text-lg text-slate-900 tracking-tight">Famous Webb</span>
        </Link>
      </div>

      {/* --- CONTENT STAGE (The Login Card Injects Here) --- */}
      <div className="relative z-20 flex-1 w-full flex items-center justify-center p-4">
        <div className="w-full flex justify-center animate-in fade-in zoom-in-95 duration-500">
          {children}
        </div>
      </div>

      {/* --- MINIMAL FOOTER --- */}
      <div className="relative z-10 w-full py-6 text-center flex-none">
        <p className="text-xs font-medium text-slate-400">
          Secure, seamless access to your learning hub.
        </p>
      </div>

    </div>
  );
}