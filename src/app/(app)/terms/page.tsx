"use client";

import React from "react";
import { ShieldCheck, FileText, Trophy, Sparkles, Coins, HelpCircle, ArrowLeft } from "lucide-react";
import { HackerText } from "@/components/ui/hacker-text";
import { TransitionLink } from "@/components/ui/transition-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function TermsPage() {
  return (
    <div className="w-full flex-1 flex flex-col px-4 md:px-6 max-w-4xl mx-auto min-h-0 text-white select-none py-8">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-cyan-950 border-2 border-cyan-500 flex items-center justify-center text-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.3)] [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]">
            <FileText size={24} />
          </div>
          <div>
            <div className="text-[10px] font-mono text-cyan-400 tracking-[0.3em] uppercase">Terms of Service & Rules</div>
            <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-widest text-white font-orbitron">
              <HackerText text="TERMS & CONDITIONS" />
            </h1>
          </div>
        </div>

        <Badge variant="default" className="text-xs bg-cyan-950 border-cyan-500 text-cyan-300">
          SEASON 01 LIVE
        </Badge>
      </div>

      {/* CONTENT CARD */}
      <div className="bg-[#030306]/95 border-2 border-cyan-500/30 p-6 md:p-8 shadow-2xl space-y-6 [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
        
        {/* 1. WELCOME TO SEASON 1 */}
        <section className="bg-cyan-950/20 border border-cyan-500/40 p-5 [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,0_100%)]">
          <h2 className="text-lg font-black text-cyan-400 font-orbitron uppercase mb-2 flex items-center gap-2">
            <Sparkles size={18} /> Welcome to Season 01!
          </h2>
          <p className="text-xs font-sans text-neutral-300 leading-relaxed">
            Welcome to Famous Society Season 01. Here you can play Teen Patti, Blackjack, Texas Hold'em, Rummy, and 9 other popular card games directly in your browser without downloading any heavy app.
          </p>
        </section>

        {/* 2. FAIR PLAY RULES */}
        <section className="space-y-2">
          <h3 className="text-base font-black text-white font-orbitron uppercase">1. Simple Game Rules & Fair Play</h3>
          <p className="text-xs font-sans text-neutral-400 leading-relaxed">
            All 13 card games run on standard probability math rules. No cheats or hack tools are allowed. Players found using bots outside of official Tournament Forge AI will have their PopCoin balances reset.
          </p>
        </section>

        {/* 3. VIRTUAL CURRENCY */}
        <section className="space-y-2">
          <h3 className="text-base font-black text-white font-orbitron uppercase">2. PopCoins & Wallet Chips</h3>
          <p className="text-xs font-sans text-neutral-400 leading-relaxed">
            PopCoins and Bubble Points are in-game entertainment credits used for table bets, tournament entry fees, and character skins. They are virtual tokens for gameplay within Famous Society.
          </p>
        </section>

        {/* 4. INSTAGRAM INTENT CONNECT */}
        <section className="space-y-2">
          <h3 className="text-base font-black text-white font-orbitron uppercase">3. Friend Invites & Instagram Deep-Links</h3>
          <p className="text-xs font-sans text-neutral-400 leading-relaxed">
            You can invite your friends directly via Instagram @username app links. No extra personal data is stored beyond your Google Sign-In profile.
          </p>
        </section>

        {/* 🏆 MAJOR SEASON 1 END TOURNAMENT TEASER */}
        <div className="mt-8 bg-gradient-to-r from-yellow-950/40 via-amber-950/30 to-black border-2 border-yellow-500/50 p-6 relative overflow-hidden shadow-[0_0_30px_rgba(234,179,8,0.2)] [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-yellow-500/20 border border-yellow-500 flex items-center justify-center text-yellow-400 shrink-0">
              <Trophy size={20} />
            </div>
            <div>
              <span className="text-[10px] font-mono text-yellow-400 uppercase tracking-widest block">SEASON 01 GRAND FINALE TEASER</span>
              <h4 className="text-lg font-black text-white uppercase font-orbitron">THE UNDERWORLD MAJOR TOURNAMENT</h4>
            </div>
          </div>
          <p className="text-xs font-sans text-neutral-300 leading-relaxed">
            Hint: At the end of Season 01, the Top 100 players on the Live Leaderboard will get an exclusive invite to **The Underworld Grand Prix Major Tournament** with massive prize rewards! Keep playing, boost your rank, and claim your spot!
          </p>
        </div>

        <div className="pt-4 flex justify-between items-center">
          <TransitionLink href="/dashboard" className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-cyan-300 uppercase tracking-widest">
            <ArrowLeft size={14} /> Back to Command Center
          </TransitionLink>
          <TransitionLink href="/privacy" className="text-xs font-mono text-neutral-500 hover:text-white uppercase tracking-widest">
            Read Privacy Policy →
          </TransitionLink>
        </div>
      </div>
    </div>
  );
}
