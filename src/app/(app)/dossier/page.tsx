"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/lib/context/auth-context";
import {
  ArrowLeft, LogOut, User, ShieldCheck,
  Instagram, CheckCircle2, AlertCircle, Info,
  Crown, Coins
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TransitionLink } from "@/components/ui/transition-link";
import { cn } from "@/lib/utils";

export default function ProfileInformationPage() {
  const { userData, loading } = useAuth();
  const router = useRouter();

  const isVIP = userData?.membership?.isVIP === true;
  const tierLabel = isVIP ? "VIP Syndicate" : "Public Hustler";
  const tokens = userData?.wallet?.popCoins ?? userData?.wallet?.credits ?? 0;
  const username = userData?.username || "Ghost Operative";
  const currentAvatar = userData?.avatar || "/avatars/1.jpg";
  const igHandle = (userData as any)?.instagramHandle;
  const joinDate = (userData as any)?.createdAt ? new Date((userData as any).createdAt).toLocaleDateString('en-IN') : "Recently";

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  if (loading || !userData) {
    return (
      <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center">
        <div className="w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mb-4" />
        <div className="text-neutral-400 font-bold tracking-widest uppercase text-sm">Decrypting Profile...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-slate-50 font-sans pb-24 selection:bg-cyan-500/30 overflow-hidden relative">
      
      {/* Ambient Background Glows */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-cyan-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-pink-600/10 blur-[120px] rounded-full pointer-events-none" />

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
            <h1 className="text-xl font-black text-white tracking-tight uppercase">Dossier</h1>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 space-y-6 relative z-10">
        
        {/* PROFILE SUMMARY CARD */}
        <div className="bg-neutral-900/50 backdrop-blur-md rounded-3xl p-6 md:p-8 shadow-2xl border border-neutral-800 flex flex-col sm:flex-row items-center sm:items-start gap-6 relative overflow-hidden">
          {isVIP && <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 blur-[80px] rounded-full pointer-events-none" />}
          
          <div className={cn(
            "relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-[4px] shadow-xl shrink-0 flex items-center justify-center bg-neutral-950",
            isVIP ? "border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.3)]" : "border-neutral-700"
          )}>
            <Image 
              src={currentAvatar} 
              alt="Profile Picture" 
              fill 
              className="object-cover opacity-90" 
            />
          </div>
          
          <div className="flex-1 text-center sm:text-left space-y-2 relative z-10">
            <div className={cn(
              "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-1 border shadow-sm",
              isVIP 
                ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/30" 
                : "bg-neutral-800 text-neutral-400 border-neutral-700"
            )}>
              {isVIP ? <Crown size={14} /> : <ShieldCheck size={14} />} 
              {tierLabel}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">@{username}</h2>
            <p className="text-sm text-neutral-400 flex items-center justify-center sm:justify-start gap-1.5 font-medium">
              <Info size={14} className="text-neutral-500" /> Joined the network on {joinDate}
            </p>
          </div>
        </div>

        {/* TOKEN VAULT CARD */}
        <div className="bg-gradient-to-br from-cyan-950/80 to-neutral-900/60 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-cyan-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 rounded-2xl flex items-center justify-center shadow-[0_0_15px_rgba(234,179,8,0.2)]">
              <Coins size={28} />
            </div>
            <div>
              <h3 className="text-cyan-300/80 text-xs font-bold uppercase tracking-wider mb-1">PopCoin Balance</h3>
              <p className="text-3xl font-black text-white">{tokens.toLocaleString()}</p>
            </div>
          </div>
          <Button className="bg-white/10 hover:bg-white/20 text-white border border-white/10 font-bold rounded-xl px-6 h-12 transition-colors">
            Black Market
          </Button>
        </div>

        {/* ACCOUNT DETAILS CARD */}
        <div className="bg-neutral-900/50 backdrop-blur-md rounded-3xl shadow-2xl border border-neutral-800 overflow-hidden">
          <div className="px-6 py-5 border-b border-neutral-800/50 bg-neutral-950/50">
            <h3 className="font-black text-white flex items-center gap-2 uppercase tracking-wide">
              <User size={18} className="text-cyan-500" /> Player Intel
            </h3>
          </div>
          
          <div className="divide-y divide-neutral-800/50">
            <div className="px-6 py-5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 hover:bg-neutral-800/30 transition-colors">
              <span className="text-sm font-bold text-neutral-500 uppercase tracking-wider">Display Name</span>
              <span className="font-black text-white">@{username}</span>
            </div>
            
            <div className="px-6 py-5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 hover:bg-neutral-800/30 transition-colors">
              <span className="text-sm font-bold text-neutral-500 uppercase tracking-wider flex items-center gap-2">
                <Instagram size={16} /> Instagram Flex Link
              </span>
              {igHandle ? (
                <span className="font-bold text-white flex items-center gap-2 bg-pink-500/10 border border-pink-500/20 px-3 py-1.5 rounded-lg">
                  @{igHandle}
                  <CheckCircle2 size={16} className="text-pink-500" />
                </span>
              ) : (
                <span className="text-sm font-bold text-amber-500 flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-amber-500/20 transition-colors">
                  <AlertCircle size={14} /> Link Account to Flex
                </span>
              )}
            </div>

            <div className="px-6 py-5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 hover:bg-neutral-800/30 transition-colors">
              <span className="text-sm font-bold text-neutral-500 uppercase tracking-wider">Account Status</span>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg shadow-[0_0_10px_rgba(16,185,129,0.1)]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Active
              </span>
            </div>
          </div>
        </div>

        {/* SYSTEM ACTIONS */}
        <div className="pt-6">
          <Button 
            onClick={handleLogout} 
            className="w-full h-14 bg-neutral-900/50 border border-red-500/30 hover:bg-red-500/10 hover:border-red-500 text-red-400 hover:text-red-300 font-black rounded-xl transition-all duration-300 flex items-center justify-center gap-2 text-base shadow-lg hover:shadow-[0_0_20px_rgba(239,68,68,0.2)] uppercase tracking-wide"
          >
            <LogOut size={20} /> Disconnect
          </Button>
        </div>

      </div>
    </main>
  );
}