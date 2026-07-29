"use client";

import React, { useState } from "react";
import { 
  ArrowLeft, MessageSquare, Trophy, Megaphone, 
  Flame, MessageCircle, Crown, Calendar, ChevronRight,
  Spade, Zap, Skull
} from "lucide-react";
import { useAuth } from "@/lib/context/auth-context"; 
import { Button } from "@/components/ui/button";
import { TransitionLink } from "@/components/ui/transition-link";
import { cn } from "@/lib/utils";

// --- MOCK DATA (Themed for Famous Society RPG Social Casino) ---

const MOCK_DISCUSSIONS = [
  { id: 1, author: "Rahul M.", avatar: "RM", time: "2 hours ago", title: "Just swept Agent 12 (Goa Cabana) in Teen Patti 🎬", content: "That dramatic slap sound effect on a kill is too addictive. Who wants to run a 5k PopCoin private room?", likes: 24, replies: 8, isVIP: true },
  { id: 2, author: "Priya S.", avatar: "PS", time: "5 hours ago", title: "Neon Cyber Decks in the VIP Shop", content: "Just unlocked the Syndicate Pass. The way the 3D cards leave neon trails when you fold is so clean. Worth the 49 INR.", likes: 56, replies: 12, isVIP: true },
  { id: 3, author: "Amit K.", avatar: "AK", time: "1 day ago", title: "Andar Bahar Strategy?", content: "I keep getting trapped by Agent 4's Mulligan lifeline. Does anyone have a good counter strategy for dodging the AI's predictions?", likes: 18, replies: 5, isVIP: false },
];

const MOCK_LEADERBOARD = [
  { id: 1, name: "Don_Mumbai", points: 154000, badge: "Kingpin" },
  { id: 2, name: "Vikash_007", points: 142500, badge: "Boss" },
  { id: 3, name: "Anjali_G", points: 138000, badge: "Boss" },
  { id: 4, name: "Mohammed R.", points: 121000, badge: "Hustler" },
  { id: 5, name: "Sneha P.", points: 119500, badge: "Hustler" },
];

const MOCK_ANNOUNCEMENTS = [
  { id: 1, date: "Saturday, 8:00 PM", title: "🏆 The 10K PopCoin Weekend Cup", content: "Registration is open! Entry fee is 500 PopCoins. Winner takes home 10,000 Tokens and the permanent 'Champion' gold badge. Secure your spot now." },
  { id: 2, date: "Friday Update", title: "🔥 New AI Agent Drop: The Underworld", content: "High stakes only. Agent 58 (The Don) is dropping this Friday in the Story Mode. Blood-red safe zones and intense intimidation mechanics." },
];

export default function HitList() {
  const { userData } = useAuth();
  const [activeTab, setActiveTab] = useState<"BANTER" | "KINGS" | "DROPS">("BANTER");

  return (
    <main className="min-h-screen bg-neutral-950 text-slate-50 font-sans pb-24 selection:bg-cyan-500/30 overflow-hidden relative">
      
      {/* Ambient Background Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pink-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* HEADER */}
      <header className="bg-neutral-900/60 backdrop-blur-xl border-b border-neutral-800/50 sticky top-0 z-40 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <TransitionLink 
              href="/dashboard" 
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-neutral-800/50 hover:bg-neutral-700 text-neutral-300 transition-colors"
            >
              <ArrowLeft size={20} />
            </TransitionLink>
            <h1 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
              <Spade className="text-cyan-500" /> Syndicate Hub
            </h1>
          </div>
          <Button className="bg-gradient-to-r from-cyan-600 to-pink-600 hover:from-cyan-500 hover:to-pink-500 text-white text-sm font-black uppercase tracking-widest rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.4)] hidden sm:flex transition-all">
            + Issue Warrant
          </Button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 relative z-10">
        
        {/* TAB NAVIGATION */}
        <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-8 bg-neutral-900/50 backdrop-blur-md p-2 rounded-2xl border border-neutral-800 shadow-2xl">
          <button 
            onClick={() => setActiveTab("BANTER")}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-black uppercase tracking-widest transition-all whitespace-nowrap border",
              activeTab === "BANTER" 
                ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.2)]" 
                : "bg-transparent text-neutral-500 border-transparent hover:bg-neutral-800/50 hover:text-neutral-300"
            )}
          >
            <MessageSquare size={18} /> Wire Chatter
          </button>
          <button 
            onClick={() => setActiveTab("KINGS")}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-black uppercase tracking-widest transition-all whitespace-nowrap border",
              activeTab === "KINGS" 
                ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.2)]" 
                : "bg-transparent text-neutral-500 border-transparent hover:bg-neutral-800/50 hover:text-neutral-300"
            )}
          >
            <Trophy size={18} /> Hit List
          </button>
          <button 
            onClick={() => setActiveTab("DROPS")}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-black uppercase tracking-widest transition-all whitespace-nowrap border",
              activeTab === "DROPS" 
                ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]" 
                : "bg-transparent text-neutral-500 border-transparent hover:bg-neutral-800/50 hover:text-neutral-300"
            )}
          >
            <Megaphone size={18} /> Synd. Drops
          </button>
        </div>

        {/* TAB CONTENT: BANTER (DISCUSSIONS) */}
        {activeTab === "BANTER" && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Button className="w-full bg-gradient-to-r from-cyan-600 to-pink-600 text-white font-black uppercase tracking-widest rounded-xl h-14 mb-4 sm:hidden shadow-[0_0_15px_rgba(6,182,212,0.4)]">
              Drop Comms
            </Button>

            {MOCK_DISCUSSIONS.map((post) => (
              <div key={post.id} className="bg-neutral-900/40 backdrop-blur-md p-5 sm:p-6 rounded-3xl border border-neutral-800 shadow-xl hover:border-cyan-500/30 transition-all cursor-pointer group">
                <div className="flex items-center gap-3 mb-4">
                  <div className={cn(
                    "w-12 h-12 font-black flex items-center justify-center rounded-xl text-sm shrink-0 border",
                    post.isVIP ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/50 shadow-[0_0_10px_rgba(234,179,8,0.2)]" : "bg-neutral-800 text-neutral-400 border-neutral-700"
                  )}>
                    {post.avatar}
                  </div>
                  <div>
                    <div className="font-black text-white flex items-center gap-2">
                      @{post.author} {post.isVIP && <Crown size={14} className="text-yellow-400" />}
                    </div>
                    <div className="text-xs font-bold text-neutral-500 uppercase tracking-widest">{post.time}</div>
                  </div>
                </div>
                <h3 className="text-xl font-black text-white mb-2 uppercase tracking-tight group-hover:text-pink-400 transition-colors">{post.title}</h3>
                <p className="text-neutral-400 text-sm mb-4 line-clamp-2 font-medium leading-relaxed">{post.content}</p>
                <div className="flex items-center gap-6 border-t border-neutral-800/50 pt-4 text-neutral-500 text-xs font-black uppercase tracking-widest">
                  <div className="flex items-center gap-1.5 hover:text-pink-400 transition-colors">
                    <Flame size={16} /> {post.likes} Hype
                  </div>
                  <div className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
                    <MessageCircle size={16} /> {post.replies} Replies
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB CONTENT: CITY KINGS (LEADERBOARD) */}
        {activeTab === "KINGS" && (
          <div className="bg-neutral-900/40 backdrop-blur-md rounded-3xl border border-neutral-800 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-gradient-to-br from-yellow-900/40 to-neutral-900/80 p-8 border-b border-yellow-500/20 text-center relative overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-500/10 blur-[80px] rounded-full pointer-events-none" />
              <Crown size={48} className="text-yellow-400 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]" />
              <h2 className="text-3xl font-black text-white uppercase tracking-widest drop-shadow-md">Hit List</h2>
              <p className="text-yellow-400/80 text-sm font-bold uppercase tracking-widest mt-2">Dominate AI agents to climb the ranks.</p>
            </div>
            
            <div className="divide-y divide-neutral-800/50">
              {MOCK_LEADERBOARD.map((user, index) => (
                <div key={user.id} className="p-4 sm:p-6 flex items-center gap-4 hover:bg-neutral-800/50 transition-colors border border-transparent hover:border-neutral-700">
                  <div className={cn(
                    "w-10 text-center font-black text-2xl drop-shadow-md", 
                    index === 0 ? "text-yellow-400" : index === 1 ? "text-slate-300" : index === 2 ? "text-amber-600" : "text-neutral-600"
                  )}>
                    #{index + 1}
                  </div>
                  <div className="w-12 h-12 bg-neutral-950 text-neutral-500 border border-neutral-700 flex items-center justify-center rounded-xl shrink-0 shadow-inner">
                    {index === 0 ? <Crown size={24} className="text-yellow-400" /> : <Skull size={20} />}
                  </div>
                  <div className="flex-1">
                    <div className="font-black text-white uppercase tracking-tight">@{user.name}</div>
                    <div className={cn(
                      "text-[10px] font-black uppercase tracking-widest mt-1",
                      index < 3 ? "text-yellow-500" : "text-neutral-500"
                    )}>{user.badge}</div>
                  </div>
                  <div className="text-right bg-neutral-950 border border-neutral-800 px-4 py-2 rounded-xl shadow-inner">
                    <div className="font-black text-white flex items-center justify-end gap-1.5">
                      {user.points.toLocaleString()} <Zap size={16} className="text-cyan-500" />
                    </div>
                    <div className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">PopCoins</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB CONTENT: SYNDICATE DROPS (ANNOUNCEMENTS) */}
        {activeTab === "DROPS" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {MOCK_ANNOUNCEMENTS.map((announcement) => (
              <div key={announcement.id} className="bg-neutral-900/40 backdrop-blur-md p-6 rounded-3xl border border-neutral-800 shadow-2xl flex flex-col sm:flex-row gap-4 sm:gap-6 relative overflow-hidden group hover:border-emerald-500/30 transition-all">
                <div className="absolute top-0 right-0 w-32 h-full bg-emerald-500/5 blur-[50px] pointer-events-none group-hover:bg-emerald-500/10 transition-colors" />
                
                <div className="w-14 h-14 bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 rounded-2xl flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                  <Megaphone size={24} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-xs font-black text-emerald-500 uppercase tracking-widest mb-3">
                    <Calendar size={14} /> {announcement.date}
                  </div>
                  <h3 className="text-xl font-black text-white mb-2 uppercase tracking-tight">{announcement.title}</h3>
                  <p className="text-neutral-400 text-sm font-medium leading-relaxed mb-4">{announcement.content}</p>
                  <Button variant="ghost" className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 font-black uppercase tracking-widest p-0 h-auto flex items-center gap-1 rounded-lg px-3 py-2 transition-all">
                    Open Briefing <ChevronRight size={16} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}