"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, ShoppingBag, Coins, Gem, Flame, Crown, 
  Shield, Check, Sparkles, Zap, Package, Award, ArrowRight
} from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface BlackMarketPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

type ShopRailCategory = "SPECIAL" | "GOLD" | "BULLET" | "UPGRADE" | "VIP";

export function BlackMarketPanel({ isOpen, onClose }: BlackMarketPanelProps) {
  const { play } = useSfx();
  const [activeCategory, setActiveCategory] = useState<ShopRailCategory>("SPECIAL");
  const [claimedDailyFree, setClaimedDailyFree] = useState(false);

  if (!isOpen) return null;

  const handlePurchase = (itemName: string, costText: string) => {
    triggerHaptic("win");
    play("win");
    toast.success(`PURCHASE SUCCESSFUL: ${itemName}! 🛍️`, {
      description: `${costText} processed via Syndicate Vault.`,
    });
  };

  const handleClaimFreeDailyGold = () => {
    if (claimedDailyFree) return;
    triggerHaptic("win");
    play("win");
    setClaimedDailyFree(true);
    toast.success("FREE DAILY GOLD CLAIMED: +2,500 🪙! 🎁", {
      description: "Daily syndicate stipend credited to your vault.",
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 select-none font-mono"
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          className="relative w-full max-w-5xl h-[94vh] max-h-[860px] bg-[#0c1017] border-2 border-slate-700 rounded-2xl flex flex-col overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)]"
          style={{
            clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))",
          }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-[#131923] border-b border-slate-800">
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  play("click");
                  onClose();
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-600 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">RETURN</span>
              </button>
              <div>
                <h2 className="text-sm sm:text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-[#39FF14]" />
                  <span>BLACK MARKET</span>
                  <span className="text-slate-500">//</span>
                  <span className="text-[#39FF14]">SYNDICATE VAULT</span>
                </h2>
                <div className="text-[10px] text-slate-400">
                  OFFICIAL ARMS SUPPLIER • INSTANT DIGITAL DISPATCH
                </div>
              </div>
            </div>

            {/* Currency Readout */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-bold text-[#FCEE0A]">
                <Coins className="w-3.5 h-3.5" />
                <span className="font-black">25,000</span>
              </div>
              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-bold text-[#00F0FF]">
                <Gem className="w-3.5 h-3.5" />
                <span className="font-black">1,250</span>
              </div>
            </div>
          </div>

          {/* Body: Left Vertical Category Rail + Right Items Grid */}
          <div className="flex-1 flex overflow-hidden">
            
            {/* Left Rail (matching 8b72a8bc, 270cc33f, 67cdfe53) */}
            <div className="w-28 sm:w-44 bg-[#0a0d14] border-r border-slate-800 p-2 sm:p-3 flex flex-col gap-2 shrink-0">
              {[
                { id: "SPECIAL", label: "SPECIAL", icon: "🎁" },
                { id: "GOLD", label: "GOLD", icon: "🪙" },
                { id: "BULLET", label: "BULLET", icon: "🔫" },
                { id: "UPGRADE", label: "UPGRADE", icon: "⚙️" },
                { id: "VIP", label: "VIP SHOP", icon: "👑" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    play("click");
                    triggerHaptic("tap");
                    setActiveCategory(tab.id as ShopRailCategory);
                  }}
                  className={cn(
                    "p-3 rounded-xl border flex flex-col sm:flex-row items-center gap-2 text-left transition-all",
                    activeCategory === tab.id
                      ? "bg-[#00F0FF]/15 border-[#00F0FF] text-white shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                      : "bg-slate-900/40 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                  )}
                >
                  <span className="text-lg">{tab.icon}</span>
                  <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-center sm:text-left">
                    {tab.label}
                  </span>
                </button>
              ))}

              {/* Free User Daily Stipend Card in Rail */}
              <div className="mt-auto p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                <div className="text-[9px] font-black text-[#FCEE0A] uppercase mb-1">
                  DAILY STIPEND
                </div>
                <button
                  disabled={claimedDailyFree}
                  onClick={handleClaimFreeDailyGold}
                  className={cn(
                    "w-full py-1.5 rounded-lg text-[9px] font-black uppercase transition-all",
                    claimedDailyFree
                      ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                      : "bg-gradient-to-r from-amber-500 to-[#FCEE0A] text-black shadow active:scale-95"
                  )}
                >
                  {claimedDailyFree ? "CLAIMED ✓" : "FREE 2.5K 🪙"}
                </button>
              </div>
            </div>

            {/* Right Side: Product Cards Grid */}
            <div className="flex-1 p-4 sm:p-5 overflow-y-auto">
              
              {/* CATEGORY 1: SPECIAL PACKS (67cdfe53) */}
              {activeCategory === "SPECIAL" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-900 border border-amber-500/50 flex flex-col justify-between">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[9px] font-black uppercase">
                        2X VALUE // LIMITED
                      </span>
                      <h3 className="text-base font-black text-white uppercase mt-1">Special Supply</h3>
                      <p className="text-xs text-slate-400 mt-1">Materials 1,000 • Bottle Caps 50 • Barbed Wire 30</p>
                      <div className="text-4xl my-3">📦</div>
                    </div>
                    <button
                      onClick={() => handlePurchase("Special Supply Pack", "USD $1.99")}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#FCEE0A] text-black font-black text-xs uppercase shadow hover:brightness-110 active:scale-95"
                    >
                      USD $1.99 (TEST FREE)
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900 border border-[#00F0FF]/50 flex flex-col justify-between">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-[#00F0FF]/20 text-[#00F0FF] text-[9px] font-black uppercase">
                        5X VALUE // FIRST PURCHASE
                      </span>
                      <h3 className="text-base font-black text-white uppercase mt-1">First Purchase Pack</h3>
                      <p className="text-xs text-slate-400 mt-1">Bullets 1,000 + Permanent 20% XP Booster</p>
                      <div className="text-4xl my-3">🗃️</div>
                    </div>
                    <button
                      onClick={() => handlePurchase("First Purchase Pack", "USD $2.99")}
                      className="w-full py-2.5 rounded-xl bg-[#00F0FF] text-black font-black text-xs uppercase shadow hover:brightness-110 active:scale-95"
                    >
                      USD $2.99 (TEST FREE)
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900 border border-purple-500/50 flex flex-col justify-between">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-400 text-[9px] font-black uppercase">
                        15 DAYS SUBSCRIPTION
                      </span>
                      <h3 className="text-base font-black text-white uppercase mt-1">15 Day Bullet Pass</h3>
                      <p className="text-xs text-slate-400 mt-1">Get 2,000 Daily Bullets delivered to mailbox for 15 days!</p>
                      <div className="text-4xl my-3">📅</div>
                    </div>
                    <button
                      onClick={() => handlePurchase("15 Day Bullet Pass", "USD $9.99")}
                      className="w-full py-2.5 rounded-xl bg-purple-600 text-white font-black text-xs uppercase shadow hover:brightness-110 active:scale-95"
                    >
                      USD $9.99 (TEST FREE)
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900 border border-rose-500/50 flex flex-col justify-between">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 text-[9px] font-black uppercase">
                        SPECIAL CHEST PACK
                      </span>
                      <h3 className="text-base font-black text-white uppercase mt-1">Archon Overlord Chest</h3>
                      <p className="text-xs text-slate-400 mt-1">Materials 10,000 • Bottle Caps 500 • Barbed Wire 300</p>
                      <div className="text-4xl my-3">🧰</div>
                    </div>
                    <button
                      onClick={() => handlePurchase("Archon Overlord Chest", "USD $4.99")}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-500 text-white font-black text-xs uppercase shadow hover:brightness-110 active:scale-95"
                    >
                      USD $4.99 (TEST FREE)
                    </button>
                  </div>
                </div>
              )}

              {/* CATEGORY 2: GOLD PACKS (270cc33f) */}
              {activeCategory === "GOLD" && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400">POPULAR</span>
                      <div className="text-3xl my-2">🪙</div>
                      <div className="text-sm font-black text-white">1,000 PopCoins</div>
                    </div>
                    <button
                      onClick={() => handlePurchase("1,000 PopCoins", "90 Bullets")}
                      className="w-full mt-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[#FCEE0A] font-bold text-xs border border-slate-700"
                    >
                      90 BULLETS 🔫
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900 border border-amber-500/50 text-center flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-amber-400">BEST VALUE (10% BONUS)</span>
                      <div className="text-3xl my-2">💰</div>
                      <div className="text-sm font-black text-white">2,800 PopCoins</div>
                    </div>
                    <button
                      onClick={() => handlePurchase("2,800 PopCoins", "250 Bullets")}
                      className="w-full mt-3 py-2 rounded-lg bg-amber-500 text-black font-black text-xs shadow hover:brightness-110"
                    >
                      250 BULLETS 🔫
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900 border border-purple-500/50 text-center flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-purple-400">35% MEGA BONUS</span>
                      <div className="text-3xl my-2">🏆</div>
                      <div className="text-sm font-black text-white">13,500 PopCoins</div>
                    </div>
                    <button
                      onClick={() => handlePurchase("13,500 PopCoins", "900 Bullets")}
                      className="w-full mt-3 py-2 rounded-lg bg-purple-600 text-white font-black text-xs shadow hover:brightness-110"
                    >
                      900 BULLETS 🔫
                    </button>
                  </div>
                </div>
              )}

              {/* CATEGORY 3: BULLET PACKS */}
              {activeCategory === "BULLET" && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center flex flex-col justify-between">
                    <div>
                      <div className="text-3xl my-2">🔫</div>
                      <div className="text-sm font-black text-white">200 Bullets</div>
                    </div>
                    <button
                      onClick={() => handlePurchase("200 Bullets", "USD $0.99")}
                      className="w-full mt-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[#00F0FF] font-bold text-xs border border-slate-700"
                    >
                      USD $0.99
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900 border border-[#00F0FF]/50 text-center flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-[#00F0FF]">5% BONUS</span>
                      <div className="text-3xl my-2">⚡</div>
                      <div className="text-sm font-black text-white">550 Bullets</div>
                    </div>
                    <button
                      onClick={() => handlePurchase("550 Bullets", "USD $2.99")}
                      className="w-full mt-3 py-2 rounded-lg bg-[#00F0FF] text-black font-black text-xs shadow hover:brightness-110"
                    >
                      USD $2.99
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900 border border-amber-500/50 text-center flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-amber-400">10% BONUS</span>
                      <div className="text-3xl my-2">💎</div>
                      <div className="text-sm font-black text-white">1,200 Bullets</div>
                    </div>
                    <button
                      onClick={() => handlePurchase("1,200 Bullets", "USD $5.99")}
                      className="w-full mt-3 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-[#FCEE0A] text-black font-black text-xs shadow hover:brightness-110"
                    >
                      USD $5.99
                    </button>
                  </div>
                </div>
              )}

              {/* CATEGORY 4: UPGRADE ITEMS (f250b44a) */}
              {activeCategory === "UPGRADE" && (
                <div className="space-y-3">
                  {[
                    { name: "Frag Grenade", tier: "NORMAL", desc: "LV.1 ➔ LV.2 (Damage +700 ➔ +1,000)", cost: 30, icon: "💣" },
                    { name: "Field Manual", tier: "EPIC", desc: "LV.3 ➔ LV.4 (Max Level for all survivors +10 ➔ +12)", cost: 70, icon: "📖" },
                    { name: "Combat Knife", tier: "RARE", desc: "LV.3 ➔ LV.4 (Activation per Play +1 ➔ +2)", cost: 200, icon: "🗡️" },
                    { name: "Stimulant Syringe", tier: "UNIQUE", desc: "LV.1 ➔ LV.2 (Speed +6 ➔ +9)", cost: 100, icon: "💉" },
                  ].map((up, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{up.icon}</span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-black text-white uppercase">{up.name}</span>
                            <span className="px-1.5 py-0.2 rounded bg-slate-800 text-[8px] font-bold text-slate-300 border border-slate-700">
                              {up.tier}
                            </span>
                          </div>
                          <div className="text-xs text-slate-400 font-mono mt-0.5">{up.desc}</div>
                        </div>
                      </div>
                      <button
                        onClick={() => handlePurchase(`${up.name} Upgrade`, `${up.cost} Caps`)}
                        className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase shadow active:scale-95 shrink-0"
                      >
                        {up.cost} CAPS 🪙
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* CATEGORY 5: VIP SHOP */}
              {activeCategory === "VIP" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-gradient-to-r from-purple-900/40 via-slate-900 to-slate-900 border border-purple-500/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-black uppercase">
                        SEASON 1 ACCESS
                      </span>
                      <h3 className="text-base font-black text-white uppercase mt-1">
                        Syndicate Battle Pass [PREMIUM]
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Unlocks 50 tiers of rewards, instant SS Kai Cyber Skin, and 2x daily mission currencies.
                      </p>
                    </div>
                    <button
                      onClick={() => handlePurchase("Syndicate Battle Pass", "USD $9.99")}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-[#FCEE0A] text-black font-black text-xs uppercase shadow hover:brightness-110 active:scale-95 shrink-0"
                    >
                      ACTIVATE ($9.99)
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
