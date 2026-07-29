"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/lib/context/auth-context";
import { useGameStore } from "@/store/gameStore";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { PlayerDeckShowcase } from "@/components/game/player-deck";
import {
  Crosshair,
  ShoppingCart,
  Crown,
  Swords,
  Coins,
  ArrowUpRight,
  SplitSquareHorizontal,
  Spade,
  Layers,
  ShieldAlert,
  Shuffle,
  EyeOff,
  ListOrdered,
  Grid,
  Users,
} from "lucide-react";

const ALL_PROTOCOLS = [
  { id: "TEEN_PATTI", name: "Teen Patti", icon: Swords, desc: "Classic 3-Card PvP.", color: "text-cyan-400" },
  { id: "POKER", name: "Texas Hold'em", icon: Spade, desc: "5-Card Community Pot.", color: "text-yellow-400" },
  { id: "BLACKJACK", name: "Blackjack", icon: Crown, desc: "Beat the house 21.", color: "text-indigo-400" },
  { id: "HI_LO", name: "Hi-Lo Arcade", icon: ArrowUpRight, desc: "Predict multiplier.", color: "text-pink-400" },
  { id: "ANDAR_BAHAR", name: "Andar Bahar", icon: SplitSquareHorizontal, desc: "Joker prediction.", color: "text-emerald-400" },
  { id: "RUMMY", name: "Rummy", icon: Layers, desc: "Sequence & sets.", color: "text-purple-400" },
  { id: "BACCARAT", name: "Baccarat", icon: Coins, desc: "Player/Banker bet.", color: "text-amber-400" },
  { id: "WAR", name: "Casino War", icon: ShieldAlert, desc: "High card battle.", color: "text-red-400" },
  { id: "CALL_BREAK", name: "Call Break", icon: Shuffle, desc: "Trick-taking match.", color: "text-blue-400" },
  { id: "BLUFF", name: "Bluff", icon: EyeOff, desc: "Deception challenge.", color: "text-orange-400" },
  { id: "SATTE_PE_SATTA", name: "Satte Pe Satta", icon: ListOrdered, desc: "Sequence ladder.", color: "text-teal-400" },
  { id: "TEEN_DO_PAANCH", name: "Teen Do Paanch", icon: Grid, desc: "3-2-5 strategic trick.", color: "text-violet-400" },
  { id: "BRIDGE", name: "Bridge", icon: Users, desc: "Tactical partnership.", color: "text-sky-400" },
];

export default function CommandCenter() {
  const { userData } = useAuth() as any;
  const startBotMatch = useGameStore((state) => state.startBotMatch);
  const { play } = useSfx();

  const [activeTab, setActiveTab] = useState<"PROTOCOLS" | "ARMORY" | "HIT_LIST">("PROTOCOLS");

  const popCoins = userData?.wallet?.popCoins ?? userData?.wallet?.credits ?? 500;
  const isVip = userData?.membership?.isVIP ?? false;

  return (
    <div className="absolute inset-0 z-20 flex flex-col pt-20 pb-6 px-4 sm:px-6 max-w-6xl mx-auto w-full animate-in fade-in duration-500 overflow-hidden">
      
      {/* Soft noir texture */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden opacity-[0.12]">
        <img
          src="/images/dashboard-bg.jpg"
          alt=""
          className="w-full h-full object-cover filter contrast-125 saturate-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050508]/80 via-transparent to-[#050508]" />
      </div>

      {/* Ledger header */}
      <div className="flex items-center justify-between bg-neutral-950/90 backdrop-blur-2xl border border-white/8 p-4 sm:p-5 rounded-2xl mb-5 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl overflow-hidden border-2 border-cyan-500/60 shadow-[0_0_15px_rgba(6,182,212,0.25)]">
            <img
              src="/avatars/cyber_1.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="text-[9px] text-neutral-500 font-black uppercase tracking-[0.25em] mb-0.5">
              Active Ledger
            </div>
            <div className="flex items-center gap-2 text-xl sm:text-2xl font-black text-white">
              <Coins className="text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.4)]" size={20} />
              {popCoins.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-[9px] text-neutral-500 font-black uppercase tracking-[0.25em] mb-0.5">
            Rank Status
          </div>
          <div
            className={cn(
              "text-[11px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-lg border",
              isVip
                ? "bg-purple-500/15 text-purple-300 border-purple-500/40 shadow-[0_0_18px_rgba(168,85,247,0.2)]"
                : "bg-cyan-500/10 text-cyan-400 border-cyan-500/25"
            )}
          >
            {isVip ? "VIP Syndicate" : "Tourist Operative"}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1.5 mb-5 bg-black/70 p-1.5 rounded-xl border border-white/6 backdrop-blur-md">
        {[
          { id: "PROTOCOLS", label: "Protocols", icon: Swords, count: ALL_PROTOCOLS.length },
          { id: "ARMORY", label: "Armory", icon: ShoppingCart },
          { id: "HIT_LIST", label: "Hit List", icon: Crosshair },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              play("click");
              setActiveTab(tab.id as any);
            }}
            className={cn(
              "flex-1 py-3 rounded-lg text-[11px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2",
              activeTab === tab.id
                ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shadow-[inset_0_0_18px_rgba(6,182,212,0.15)]"
                : "text-neutral-500 hover:text-white hover:bg-white/5"
            )}
          >
            <tab.icon size={14} className="opacity-80" />
            {tab.label}
            {tab.count && (
              <span className="text-[9px] opacity-60">({tab.count})</span>
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto hide-scrollbar rounded-2xl pb-10">
        <AnimatePresence mode="wait">
          {activeTab === "PROTOCOLS" && (
            <motion.div
              key="protocols"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            >
              {ALL_PROTOCOLS.map((protocol, index) => {
                const Icon = protocol.icon;
                const sectorThumbId = (index % 23) + 1;
                return (
                  <div
                    key={protocol.id}
                    onClick={() => {
                      play("click");
                      startBotMatch(index + 1, protocol.id);
                    }}
                    className="relative bg-neutral-950/85 hover:bg-neutral-900/90 border border-white/8 hover:border-cyan-500/45 p-4.5 rounded-2xl cursor-pointer transition-all duration-300 flex flex-col justify-between group overflow-hidden shadow-lg"
                  >
                    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-15 group-hover:opacity-25 transition-opacity">
                      <img
                        src={`/images/sectors/thumb (${sectorThumbId}).jpg`}
                        alt=""
                        className="w-full h-full object-cover filter contrast-125"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent" />
                    </div>

                    <div className="relative z-10 flex items-center justify-between mb-3.5">
                      <Icon
                        className={cn(
                          "group-hover:scale-110 transition-transform drop-shadow-[0_0_12px_rgba(255,255,255,0.15)]",
                          protocol.color
                        )}
                        size={28}
                      />
                      <span className="text-[8px] font-mono bg-black/70 px-2 py-0.5 rounded text-neutral-400 border border-white/8 tracking-wider">
                        SECURE
                      </span>
                    </div>

                    <div className="relative z-10">
                      <h3 className="text-[13px] font-black uppercase text-white tracking-widest mb-0.5">
                        {protocol.name}
                      </h3>
                      <p className="text-[10px] font-mono text-neutral-400/90 leading-tight">
                        {protocol.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {activeTab === "ARMORY" && (
            <motion.div
              key="armory"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              <div className="flex flex-col items-center justify-center p-7 bg-purple-950/25 border border-purple-500/30 rounded-2xl text-center relative overflow-hidden mb-7">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-purple-600/10 blur-[90px] pointer-events-none" />
                <Crown
                  className="text-purple-400 mb-3.5 drop-shadow-[0_0_18px_rgba(168,85,247,0.5)]"
                  size={42}
                />
                <h2 className="text-xl font-black uppercase text-white mb-1.5 tracking-widest z-10">
                  Syndicate Pass
                </h2>
                <p className="text-purple-200/70 text-sm mb-5 max-w-sm leading-relaxed z-10">
                  Unlock permanent VIP status. Glowing 3D decks, custom avatars, and direct IG warrants.
                </p>
                <button className="bg-purple-600 hover:bg-purple-500 text-white font-black uppercase tracking-widest px-7 py-3.5 rounded-xl shadow-[0_0_25px_rgba(168,85,247,0.35)] z-10 transition-all">
                  Acquire for ₹49
                </button>
              </div>
              <PlayerDeckShowcase onEquip={() => play("click")} />
            </motion.div>
          )}

          {activeTab === "HIT_LIST" && (
            <motion.div
              key="hit_list"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="h-full min-h-[380px] flex flex-col items-center justify-center border border-dashed border-neutral-800/80 rounded-2xl p-8 bg-neutral-950/40"
            >
              <Crosshair className="text-neutral-700 mb-4 animate-pulse" size={36} />
              <p className="text-neutral-600 font-mono text-xs uppercase tracking-[0.25em]">
                Network calibrating hit list...
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}