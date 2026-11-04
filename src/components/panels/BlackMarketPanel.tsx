"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { X, ShoppingBag, Coins, Zap, Crown, Shield, Check, Sparkles } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PinballButton } from "@/components/ui/3d/PinballButton";
import { UPIPaymentModal, PaymentPack } from "@/components/game/UPIPaymentModal";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";

interface BlackMarketPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const CHIP_PACKS: PaymentPack[] = [
  { id: "pack_starter", name: "Rookie Exorcist Pack", coins: 50000, chips: 50000, inr: 49, amount: 49, bonus: "+10% BONUS" },
  { id: "pack_shadow", name: "Shadow Operative Stash", coins: 150000, chips: 150000, inr: 149, amount: 149, bonus: "+25% BONUS" },
  { id: "pack_syndicate", name: "Syndicate Enforcer Chest", coins: 500000, chips: 500000, inr: 399, amount: 399, bonus: "+40% BONUS" },
  { id: "pack_archon", name: "Archon Overlord Vault", coins: 2000000, chips: 2000000, inr: 999, amount: 999, bonus: "SSR WEAPON INCLUDED" },
];

export function BlackMarketPanel({ isOpen, onClose }: BlackMarketPanelProps) {
  const { play } = useSfx();
  const [selectedPack, setSelectedPack] = useState<PaymentPack | null>(null);
  const [activeTab, setActiveTab] = useState<"PACKS" | "PASS" | "SKINS">("PACKS");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm select-none font-mono">
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 26, stiffness: 220 }}
        className="w-full max-w-lg h-full bg-[#0B0D15]/95 border-l-2 border-white/20 p-4 sm:p-6 flex flex-col justify-between overflow-y-auto"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#39FF14]" />
            <span className="text-sm font-black text-white uppercase tracking-widest">
              BLACK MARKET // SYNDICATE VAULT
            </span>
          </div>
          <button
            onClick={() => {
              play("click");
              onClose();
            }}
            className="p-1.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Vault Category Tabs */}
        <div className="grid grid-cols-3 gap-2 my-3">
          {(["PACKS", "PASS", "SKINS"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                play("click");
                triggerHaptic("tap");
                setActiveTab(tab);
              }}
              className={`py-2 rounded-xl border text-center text-[10px] font-black uppercase transition-all ${
                activeTab === tab
                  ? "border-[#39FF14] bg-[#39FF14]/15 text-[#39FF14] shadow-[0_0_15px_rgba(57,255,20,0.3)]"
                  : "border-white/10 bg-black/40 text-zinc-400 hover:text-white"
              }`}
            >
              {tab === "PACKS" ? "CHIPS & COINS" : tab === "PASS" ? "SYNDICATE PASS" : "WARDROBE"}
            </button>
          ))}
        </div>

        {/* Tab 1: Chips & Coin Packs */}
        {activeTab === "PACKS" && (
          <div className="flex-1 space-y-3 overflow-y-auto pr-1">
            {CHIP_PACKS.map((pack) => (
              <GlassCard
                key={pack.id}
                className="p-3.5 border-white/15 hover:border-[#39FF14] transition-all flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-cyan-500 flex items-center justify-center text-black font-black">
                    <Coins className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-white">{pack.name}</div>
                    <div className="text-[11px] font-black text-[#FCEE0A]">
                      {pack.chips?.toLocaleString()} 🪙
                    </div>
                    {pack.bonus && (
                      <span className="text-[8px] font-bold px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-300 border border-emerald-500">
                        {pack.bonus}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => {
                    play("click");
                    triggerHaptic("heavy");
                    setSelectedPack(pack);
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-400 text-black font-black text-xs uppercase shadow-[0_0_15px_rgba(57,255,20,0.4)] active:scale-95 transition-all"
                >
                  ₹{pack.inr || pack.amount}
                </button>
              </GlassCard>
            ))}
          </div>
        )}

        {/* Tab 2: Syndicate Pass */}
        {activeTab === "PASS" && (
          <div className="flex-1 space-y-4 overflow-y-auto pr-1">
            <GlassCard className="p-4 border-[#FCEE0A]/40 bg-gradient-to-b from-[#1C1A0F]/60 to-black">
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-5 h-5 text-[#FCEE0A]" />
                <span className="text-sm font-black text-[#FCEE0A] uppercase tracking-wider">
                  SEASON 01 // OCCULT SYNDICATE PASS
                </span>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Unlock 50 Exclusive Tiers: Neon Void Blade skin for Kai, +50% AFK Patrol Harvest, and Special Grade Exorcist title.
              </p>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-zinc-400">UNLIMITED ACCESS</div>
                  <div className="text-base font-black text-white">₹299 / SEASON</div>
                </div>
                <button
                  onClick={() => {
                    setSelectedPack({
                      id: "pass_s1",
                      name: "Occult Syndicate Pass S1",
                      amount: 299,
                      inr: 299,
                      coins: 100000,
                    });
                  }}
                  className="px-4 py-2 rounded-xl bg-[#FCEE0A] text-black font-black text-xs uppercase hover:bg-yellow-400 shadow-[0_0_20px_rgba(252,238,10,0.5)] active:scale-95 transition-all"
                >
                  UPGRADE PASS
                </button>
              </div>
            </GlassCard>
          </div>
        )}

        {/* Tab 3: Wardrobe Skins */}
        {activeTab === "SKINS" && (
          <div className="flex-1 space-y-3 overflow-y-auto pr-1 text-center py-8 text-zinc-400 text-xs">
            <Sparkles className="w-8 h-8 text-[#00F0FF] mx-auto mb-2 animate-spin" />
            <div>NEW SAKUGA WARDROBE DROPPING THIS CHAPTER</div>
          </div>
        )}

        {/* UPI Payment Modal Bridge */}
        {selectedPack && (
          <UPIPaymentModal
            isOpen={!!selectedPack}
            onClose={() => setSelectedPack(null)}
            pack={selectedPack}
            onSuccess={() => {
              setSelectedPack(null);
              toast.success("TRANSACTION VERIFIED // CHIPS DEPOSITED!");
            }}
          />
        )}
      </motion.div>
    </div>
  );
}

export default BlackMarketPanel;
