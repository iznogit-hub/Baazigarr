"use client";

import React, { useState } from "react";
import { PlayingCard, Suit, CardValue } from "@/components/ui/playing-card";
import { Sparkles, ShieldCheck, Crown, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/context/auth-context";
import { UPIPaymentModal, PaymentPack } from "@/components/game/UPIPaymentModal";
import { logItemEquipped } from "@/lib/analytics";

interface DeckShowcaseProps {
  onEquip?: (deckType: "tourist" | "vip") => void;
  className?: string;
}

export function PlayerDeckShowcase({ onEquip, className }: DeckShowcaseProps) {
  const { isVIP } = useAuth() as any;
  const [equippedDeck, setEquippedDeck] = useState<"tourist" | "vip">("tourist");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPack, setSelectedPack] = useState<PaymentPack | null>(null);

  const handleEquip = (deck: "tourist" | "vip") => {
    if (deck === "vip" && !isVIP) {
      // Prompt user to subscribe or unlock
      setSelectedPack({
        name: "HUSTLER PASS (MONTHLY SERVER ACCESS)",
        tag: "MONTHLY SUBSCRIPTION",
        price: "₹49",
        amountInr: 49,
        interval: "/ month",
        type: "subscription",
        coins: 50000,
      });
      setShowPaymentModal(true);
      return;
    }

    setEquippedDeck(deck);
    logItemEquipped("deck", deck);
    if (onEquip) onEquip(deck);
  };

  const showcaseHand: { suit: Suit; value: CardValue }[] = [
    { suit: "spades", value: "A" },
    { suit: "hearts", value: "K" },
    { suit: "diamonds", value: "10" },
  ];

  return (
    <div className={cn("w-full max-w-6xl mx-auto py-12", className)}>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Choose Your Loadout</h2>
        <p className="text-slate-400">Equip a deck skin before hitting the beach tables.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* === TOURIST DECK (Standard) === */}
        <div 
          className={cn(
            "relative bg-slate-900/50 backdrop-blur-md rounded-[2rem] border-2 p-8 transition-all duration-300",
            equippedDeck === "tourist" ? "border-slate-500 shadow-[0_0_30px_rgba(100,116,139,0.2)]" : "border-slate-800 hover:border-slate-700"
          )}
        >
          <div className="flex justify-between items-start mb-12">
            <div>
              <div className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-1 flex items-center gap-2">
                <ShieldCheck size={16} /> Free Tier
              </div>
              <h3 className="text-2xl font-black text-white">Tourist Deck</h3>
            </div>
            {equippedDeck === "tourist" ? (
              <span className="bg-slate-700 text-white text-xs font-bold px-4 py-2 rounded-full">EQUIPPED</span>
            ) : (
              <button 
                onClick={() => handleEquip("tourist")}
                className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-6 py-2 rounded-full border border-slate-600 transition-colors cursor-pointer"
              >
                EQUIP
              </button>
            )}
          </div>

          <div className="relative h-64 flex items-center justify-center mb-8">
            {showcaseHand.map((card, i) => {
              const rotations = ["-rotate-12 -translate-x-12 translate-y-4", "rotate-0 z-10", "rotate-12 translate-x-12 translate-y-4"];
              return (
                <div key={i} className={cn("absolute transition-transform duration-500 hover:-translate-y-4 cursor-pointer", rotations[i])}>
                  <PlayingCard 
                    suit={card.suit} 
                    value={card.value} 
                    size="md" 
                    isNeon={false} 
                    variant="standard"
                    skinImage="/images/sectors/thumb (1).jpg" 
                  />
                </div>
              );
            })}
          </div>

          <p className="text-slate-400 text-sm text-center">
            Standard casino-grade paper cards. Clean, readable, and perfect for the public beach lobbies.
          </p>
        </div>

        {/* === VIP SYNDICATE DECK (Premium/Neon) === */}
        <div 
          className={cn(
            "relative bg-gradient-to-b from-slate-900 to-slate-950 backdrop-blur-md rounded-[2rem] border-2 p-8 transition-all duration-300 overflow-hidden",
            equippedDeck === "vip" ? "border-purple-500 shadow-[0_0_40px_rgba(168,85,247,0.3)]" : "border-slate-800 hover:border-purple-500/50"
          )}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[200px] bg-purple-600/20 blur-[80px] rounded-full pointer-events-none" />

          <div className="flex justify-between items-start mb-12 relative z-10">
            <div>
              <div className="text-purple-400 text-sm font-bold uppercase tracking-widest mb-1 flex items-center gap-2">
                <Crown size={16} /> Premium VIP
              </div>
              <h3 className="text-2xl font-black text-white">Neon Syndicate Deck</h3>
            </div>
            {equippedDeck === "vip" ? (
              <span className="bg-purple-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.5)]">EQUIPPED</span>
            ) : isVIP ? (
              <button 
                onClick={() => handleEquip("vip")}
                className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold px-6 py-2 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.5)] cursor-pointer"
              >
                EQUIP VIP DECK
              </button>
            ) : (
              <button 
                onClick={() => handleEquip("vip")}
                className="bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 text-xs font-bold px-4 py-2 rounded-full border border-purple-500/50 transition-all flex items-center gap-1 cursor-pointer"
              >
                <Clock size={12} /> VIP PASS (₹49/mo)
              </button>
            )}
          </div>

          <div className="relative h-64 flex items-center justify-center mb-8 z-10">
            {showcaseHand.map((card, i) => {
              const rotations = ["-rotate-12 -translate-x-12 translate-y-4", "rotate-0 z-10", "rotate-12 translate-x-12 translate-y-4"];
              return (
                <div key={i} className={cn("absolute transition-transform duration-500 hover:-translate-y-4 cursor-pointer", rotations[i])}>
                  <PlayingCard 
                    suit={card.suit} 
                    value={card.value} 
                    size="md" 
                    isNeon={true} 
                    variant="premium"
                    skinImage="/images/sectors/thumb (20).jpg" 
                  />
                </div>
              );
            })}
          </div>

          <p className="text-purple-200/70 text-sm text-center relative z-10">
            Custom sector backing and neon glowing borders. Included with VIP Pass (₹49/month) or Sovereign Lifetime Pass.
          </p>
        </div>

      </div>

      <UPIPaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        pack={selectedPack}
      />
    </div>
  );
}