"use client";

import React from "react";
import { ShieldCheck, Lock, Trophy, Sparkles, ArrowLeft } from "lucide-react";
import { HackerText } from "@/components/ui/hacker-text";
import { TransitionLink } from "@/components/ui/transition-link";
import { Badge } from "@/components/ui/badge";

export default function PrivacyPage() {
  return (
    <div className="w-full flex-1 flex flex-col px-4 md:px-6 max-w-4xl mx-auto min-h-0 text-white select-none py-8">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-cyan-950 border-2 border-cyan-500 flex items-center justify-center text-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.3)] [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]">
            <ShieldCheck size={24} />
          </div>
          <div>
            <div className="text-[10px] font-mono text-cyan-400 tracking-[0.3em] uppercase">Data Protection & Privacy</div>
            <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-widest text-white font-orbitron">
              <HackerText text="PRIVACY POLICY" />
            </h1>
          </div>
        </div>

        <Badge variant="default" className="text-xs bg-cyan-950 border-cyan-500 text-cyan-300">
          SECURE & ENCRYPTED
        </Badge>
      </div>

      {/* CONTENT CARD */}
      <div className="bg-[#030306]/95 border-2 border-cyan-500/30 p-6 md:p-8 shadow-2xl space-y-6 [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
        
        {/* 1. SIMPLE PRIVACY GUARANTEE */}
        <section className="bg-cyan-950/20 border border-cyan-500/40 p-5 [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,0_100%)]">
          <h2 className="text-lg font-black text-cyan-400 font-orbitron uppercase mb-2 flex items-center gap-2">
            <Lock size={18} /> Simple Privacy Promise
          </h2>
          <p className="text-xs font-sans text-neutral-300 leading-relaxed">
            Your privacy is completely safe with Famous Society. We only collect basic profile information from Google Sign-In (name, email, avatar) to save your in-game PopCoins and rank progress on Cloud Firestore.
          </p>
        </section>

        {/* 2. WHAT WE COLLECT */}
        <section className="space-y-2">
          <h3 className="text-base font-black text-white font-orbitron uppercase">1. Information We Collect</h3>
          <p className="text-xs font-sans text-neutral-400 leading-relaxed">
            • Your Google profile name & email address for account login.<br />
            • In-game statistics, PopCoin wallet balance, and tournament ranks.<br />
            • No sensitive personal financial data or passwords are ever stored.
          </p>
        </section>

        {/* 3. SECURE FIRESTORE STORAGE */}
        <section className="space-y-2">
          <h3 className="text-base font-black text-white font-orbitron uppercase">2. How Your Data Is Protected</h3>
          <p className="text-xs font-sans text-neutral-400 leading-relaxed">
            All user document updates run over secure SSL connections directly to Google Cloud Firestore with real-time security rules enabled.
          </p>
        </section>

        {/* 🏆 MAJOR SEASON 1 END TOURNAMENT TEASER */}
        <div className="mt-8 bg-gradient-to-r from-yellow-950/40 via-amber-950/30 to-black border-2 border-yellow-500/50 p-6 relative overflow-hidden shadow-[0_0_30px_rgba(234,179,8,0.2)] [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-yellow-500/20 border border-yellow-500 flex items-center justify-center text-yellow-400 shrink-0">
              <Trophy size={20} />
            </div>
            <div>
              <span className="text-[10px] font-mono text-yellow-400 uppercase tracking-widest block">SEASON 01 SPECIAL ANNOUNCEMENT</span>
              <h4 className="text-lg font-black text-white uppercase font-orbitron">THE SEASON 01 MAJOR TOURNAMENT FINALE</h4>
            </div>
          </div>
          <p className="text-xs font-sans text-neutral-300 leading-relaxed">
            Notice: At the end of Season 01, top rankers will qualify for **The Underworld Major Tournament Finale**! Make sure your Google profile is verified so you don't miss your tournament invitation ticket!
          </p>
        </div>

        <div className="pt-4 flex justify-between items-center">
          <TransitionLink href="/dashboard" className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-cyan-300 uppercase tracking-widest">
            <ArrowLeft size={14} /> Back to Command Center
          </TransitionLink>
          <TransitionLink href="/terms" className="text-xs font-mono text-neutral-500 hover:text-white uppercase tracking-widest">
            Read Terms & Rules →
          </TransitionLink>
        </div>
      </div>
    </div>
  );
}
