"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Smartphone, Zap, Users, ChevronRight,
  ShieldCheck, PlayCircle, BookOpen, ArrowRight, 
  Trophy, Flame, IndianRupee, Target, Coins, Gift,
  CheckCircle2
} from "lucide-react";

import { ClientLoginButton } from "@/components/landing-client";
import { TransitionLink } from "@/components/ui/transition-link";
import { NICHE_DATA } from "@/lib/niche-data";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [isVideoMuted] = useState(true);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans overflow-x-hidden selection:bg-blue-200">
      
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-700 text-white pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(at_top_right,#ffffff15_0%,transparent_60%)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12 relative z-10">
          
          {/* Left: Copy & CTAs */}
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full text-sm font-semibold mb-6 border border-white/20 shadow-sm">
              <Flame className="text-orange-400" size={18} />
              1.45 Lakh+ Indians earning daily rewards
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight mb-6">
              Phone Mein Seekho,<br />
              <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
                Roz Kamai Karo
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 max-w-xl mx-auto md:mx-0 leading-relaxed mb-10 font-medium">
              No laptop. No experience. No big investment.<br />
              Practical missions complete karo aur real rewards jeeto.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <ClientLoginButton 
                label="FREE Mein Shuru Karo" 
                className="w-full sm:w-auto px-10 py-4 bg-orange-500 hover:bg-orange-600 text-white text-lg font-bold rounded-2xl shadow-xl transition-transform active:scale-95"
              />
              <a 
                href="#programs" 
                className="w-full sm:w-auto px-10 py-4 flex items-center justify-center bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white/20 text-white text-lg font-semibold rounded-2xl transition-all"
              >
                Dekho Programs <ArrowRight className="ml-2" size={20} />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-8 gap-y-4 mt-12 text-sm font-semibold text-blue-100">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-green-400" size={18} /> UPI Payments
              </div>
              <div className="flex items-center gap-2">
                <Users className="text-green-400" size={18} /> Expert Community
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="text-green-400" size={18} /> Daily Cashback
              </div>
            </div>
          </div>

          {/* Right: Hero Visual Mockup */}
          <div className="flex-1 relative w-full max-w-md mx-auto md:mx-0">
            <div className="aspect-[9/16] bg-slate-900 rounded-[2.5rem] overflow-hidden border-[12px] border-slate-900 shadow-2xl relative">
              <video 
                src="/videos/musician.mp4" 
                autoPlay loop muted={isVideoMuted} playsInline 
                className="w-full h-full object-cover opacity-90" 
              />
              {/* Overlay Mockup Elements */}
              <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-md rounded-2xl p-4 text-white border border-white/10 shadow-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Reward Balance</p>
                    <p className="font-bold text-lg text-emerald-400 flex items-center gap-1"><IndianRupee size={16}/> 2,450</p>
                  </div>
                  <div className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs px-3 py-1.5 rounded-lg font-bold">
                    WITHDRAW
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="bg-white py-6 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center items-center gap-x-12 gap-y-4 text-slate-400 text-sm font-bold uppercase tracking-widest">
          <span className="text-slate-300">Featured in</span>
          <span className="text-slate-600">YourStory</span>
          <span className="text-slate-600">Inc42</span>
          <span className="text-slate-600">Startup India</span>
          <span className="text-slate-600">Economic Times</span>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Sirf 3 Steps Mein Shuru Karo</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Zero technical knowledge chahiye. Sirf apna smartphone aur thoda time lagao.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: Smartphone, color: "text-blue-600", bg: "bg-blue-50", title: "1. Phone Se Access Karo", desc: "Koi laptop nahi, koi heavy software nahi. Pure mobile pe sab kuch easily chalta hai." },
              { icon: BookOpen, color: "text-purple-600", bg: "bg-purple-50", title: "2. Missions Complete Karo", desc: "Boring lectures nahi. Step-by-step practical guides jo aap aaj hi apply kar sakte ho." },
              { icon: Flame, color: "text-orange-600", bg: "bg-orange-50", title: "3. Points Jeeto & Withdraw", desc: "Sahi jawab pe points collect karo. In points ko real rewards ya premium courses mein convert karo." }
            ].map((step, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-3xl p-8 text-center hover:shadow-lg transition-shadow">
                <div className={`w-20 h-20 mx-auto ${step.bg} rounded-2xl flex items-center justify-center mb-6`}>
                  <step.icon size={40} className={step.color} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: THE REWARD ECONOMY SECTION */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-blue-300 mb-6">
              <Gift size={16} /> The Reward Economy
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
              Sikho. Implement Karo.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">
                Real Rewards Jeeto.
              </span>
            </h2>
            <p className="text-lg text-slate-300 leading-relaxed mb-10">
              We don't just give you boring video lectures. Our platform is built like a game. Every time you complete a practical mission, you earn Reward Points. Use these points to unlock premium playbooks or get direct benefits.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center shrink-0 border border-blue-500/30">
                  <Target className="text-blue-400" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2 text-white">Actionable Tasks</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">No theory. Just real-world actions like optimizing a profile, finding local leads, or writing a cold DM.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-2xl bg-orange-500/20 flex items-center justify-center shrink-0 border border-orange-500/30">
                  <Coins className="text-orange-400" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2 text-white">Instant Wallet Top-ups</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">Correct answers and completed tasks instantly add points to your secure digital wallet.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Bento Box */}
          <div className="relative grid grid-cols-2 gap-4">
            <div className="bg-slate-800/80 backdrop-blur border border-slate-700 rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-xl transform translate-y-8">
               <div className="w-16 h-16 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center mb-4">
                 <CheckCircle2 size={32} />
               </div>
               <div className="font-bold text-lg text-white mb-1">Mission Passed</div>
               <div className="text-sm text-slate-400">SEO Audit Module</div>
               <div className="mt-4 bg-white/10 px-4 py-2 rounded-xl text-green-400 font-bold text-sm">
                 +250 Points
               </div>
            </div>
            
            <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl p-6 flex flex-col justify-between shadow-xl">
               <div className="text-white/80 font-bold text-sm uppercase tracking-wider mb-2">Wallet Balance</div>
               <div className="text-4xl font-black text-white mb-6">14,250 <span className="text-lg">Pts</span></div>
               <Button className="w-full bg-white text-orange-600 hover:bg-slate-100 font-bold rounded-xl h-12">
                 Redeem Now
               </Button>
            </div>

            <div className="col-span-2 bg-slate-800/80 backdrop-blur border border-slate-700 rounded-3xl p-6 shadow-xl flex items-center justify-between">
               <div>
                 <div className="font-bold text-white text-lg mb-1">Premium Unlock</div>
                 <div className="text-sm text-slate-400">Freelance Client Acquisition</div>
               </div>
               <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center border border-slate-600">
                 <BookOpen className="text-white" size={20} />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS SECTION */}
      <section id="programs" className="py-24 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Choose Your Playbook</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Free se shuru karo ya fast-track growth ke liye premium playbook unlock karo.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(NICHE_DATA).map(([nicheId, niche]: [string, any]) => {
              const isFree = niche.isFree === true;
              const price = niche.priceINR || niche.basePrice || 999;
              const Icon = niche.icon || BookOpen;

              return (
                <div key={nicheId} className="bg-white rounded-[2rem] overflow-hidden border border-slate-200 hover:shadow-xl transition-all flex flex-col group">
                  <div className="h-52 relative bg-slate-100 flex items-center justify-center overflow-hidden">
                    {niche.imageSrc ? (
                      <Image src={niche.imageSrc} alt={niche.label} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                    ) : (
                      <Icon size={72} className="text-slate-300 group-hover:scale-110 transition-transform duration-500" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                    
                    {isFree && (
                      <div className="absolute top-5 right-5 bg-green-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md">
                        FREE ENTRY
                      </div>
                    )}
                  </div>

                  <div className="p-8 flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold text-slate-900 leading-tight mb-3">{niche.label}</h3>
                    <p className="text-slate-600 line-clamp-3 mb-8 text-sm leading-relaxed flex-1">{niche.description}</p>

                    <div className="mt-auto">
                      <div className="flex items-center justify-between mb-5 border-t border-slate-100 pt-5">
                        <div>
                          <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Enrollment</span>
                          <div className="text-2xl font-extrabold text-slate-900">{isFree ? "₹0" : `₹${price.toLocaleString()}`}</div>
                        </div>

                        {isFree ? (
                          <ClientLoginButton 
                            label="Start Free" 
                            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl text-white font-bold shadow-sm"
                          />
                        ) : (
                          <div className="flex gap-2">
                            <TransitionLink href={`/niche/${nicheId}/demo`} className="px-4 py-3 border border-slate-300 rounded-xl hover:bg-slate-50 text-slate-700 text-sm font-bold transition-colors flex items-center justify-center">
                              <PlayCircle size={18} />
                            </TransitionLink>
                            <ClientLoginButton 
                              label="Enroll" 
                              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl text-white font-bold shadow-sm"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 bg-white text-center px-6 border-t border-slate-200">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
            Ready to start learning<br />and earning?
          </h2>
          <p className="text-xl text-slate-600 mb-10 max-w-xl mx-auto">
            Create your free account today. Your first mission unlocks immediately.
          </p>
          
          <ClientLoginButton 
            label="Create Free Account in 30 Seconds" 
            className="w-full sm:w-auto text-lg px-10 py-5 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl shadow-xl inline-flex items-center justify-center gap-3 transition-transform hover:-translate-y-1"
          />
          
          <p className="text-sm font-medium text-slate-500 mt-8 flex flex-wrap items-center justify-center gap-4">
            <span className="flex items-center gap-1.5"><ShieldCheck size={18} className="text-green-500" /> 100% Secure</span>
            <span className="flex items-center gap-1.5"><Zap size={18} className="text-yellow-500" /> Instant Access</span>
          </p>
        </div>
      </section>
    </main>
  );
}