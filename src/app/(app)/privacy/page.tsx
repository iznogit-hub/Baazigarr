"use client";

import React from "react";
import { ShieldCheck, Lock, Trophy, ArrowLeft } from "lucide-react";
import { HackerText } from "@/components/ui/hacker-text";
import { TransitionLink } from "@/components/ui/transition-link";
import { Badge } from "@/components/ui/badge";
import { AdSenseBanner } from "@/components/ui/adsense-banner";

export default function PrivacyPage() {
  return (
    <div className="w-full flex-1 flex flex-col px-4 md:px-6 max-w-4xl mx-auto min-h-0 text-white select-none py-8">
      
      {/* HEADER (HINGLISH LEAN) */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-[#00F0FF]/15">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#131923] border border-[#00F0FF]/40 flex items-center justify-center text-[#00F0FF] shadow-[0_0_25px_rgba(0,240,255,0.15)] [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]">
            <ShieldCheck size={24} />
          </div>
          <div>
            <div className="text-[10px] font-mono text-[#00F0FF] tracking-[0.3em] uppercase">Data Protection & Privacy</div>
            <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-widest text-white font-orbitron">
              <HackerText text="PRIVACY POLICY" />
            </h1>
          </div>
        </div>

        <Badge variant="default" className="text-xs bg-[#131923] border border-[#00F0FF]/35 text-[#00F0FF]">
          SECURE & ENCRYPTED
        </Badge>
      </div>

      {/* CONTENT CARD */}
      <div className="bg-[#0C1017]/95 border border-[#00F0FF]/25 p-6 md:p-8 shadow-2xl space-y-6 [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
        
        {/* 1. SIMPLE PRIVACY GUARANTEE */}
        <section className="bg-[#131923]/60 border border-[#00F0FF]/20 p-5 [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,0_100%)]">
          <h2 className="text-lg font-black text-[#00F0FF] font-orbitron uppercase mb-2 flex items-center gap-2">
            <Lock size={18} /> Simple Privacy Promise
          </h2>
          <p className="text-xs font-sans text-neutral-300 leading-relaxed">
            My Demon Idol: Iron Legacy protects your operative identity and game progression. Google Sign-In secures your account so that Soul Slag, Demon Diamonds, Operative roster levels, and Billboard raid rankings are synchronized in real-time.
          </p>
        </section>

        {/* 2. WHAT WE COLLECT */}
        <section className="space-y-2">
          <h3 className="text-base font-black text-white font-orbitron uppercase">1. Information We Collect</h3>
          <p className="text-xs font-sans text-[#94a3b8] leading-relaxed">
            • Your authenticated commander handle and email address.<br />
            • In-game combat statistics, Soul Slag balances, and Sector clear ratings.<br />
            • Zero banking or sensitive financial information is ever stored or processed on our servers.
          </p>
        </section>

        {/* 3. SECURE FIRESTORE STORAGE */}
        <section className="space-y-2">
          <h3 className="text-base font-black text-white font-orbitron uppercase">2. How Your Data Is Protected</h3>
          <p className="text-xs font-sans text-[#94a3b8] leading-relaxed">
            Sabhi document updates encrypted SSL protocol ke through direct Google Cloud Firestore me real-time rules ke saath save hote hain.
          </p>
        </section>

        {/* 🏆 MAJOR SEASON 1 END TOURNAMENT TEASER */}
        <div className="mt-8 bg-[#131923]/90 border border-[#00F0FF]/40 p-6 relative overflow-hidden shadow-[0_0_30px_rgba(0,240,255,0.12)] [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-[#00F0FF]/20 border border-[#00F0FF] flex items-center justify-center text-[#00F0FF] shrink-0">
              <Trophy size={20} />
            </div>
            <div>
              <span className="text-[10px] font-mono text-[#00F0FF] uppercase tracking-widest block">SEASON 01 SPECIAL ANNOUNCEMENT</span>
              <h4 className="text-lg font-black text-white uppercase font-orbitron">THE SEASON 01 MAJOR TOURNAMENT FINALE</h4>
            </div>
          </div>
          <p className="text-xs font-sans text-neutral-300 leading-relaxed">
            Notice: Season 01 ke finale me top rankers qualify karenge **Underworld Major Tournament Finale** ke liye! Aapna Google profile verify karke rakhein.
          </p>
        </div>

        <div className="pt-4 flex justify-between items-center">
          <TransitionLink href="/dashboard" className="inline-flex items-center gap-2 text-xs font-mono text-[#00F0FF] hover:text-white uppercase tracking-widest">
            <ArrowLeft size={14} /> Back to Command Center
          </TransitionLink>
          <TransitionLink href="/terms" className="text-xs font-mono text-[#94a3b8] hover:text-white uppercase tracking-widest">
            Read Terms & Rules →
          </TransitionLink>
        </div>
      </div>

      {/* SPONSORED AD BANNER */}
      <AdSenseBanner adSlot="privacy_page_slot" className="mt-6" />

    </div>
  );
}
