"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, Swords, Shield, Zap, Sparkles, Heart, 
  Crosshair, Gem, Coins, Plus, Check, ArrowUp, RefreshCw, X, Flame
} from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export interface EquipmentItem {
  id: string;
  name: string;
  slot: "WEAPON" | "SUB" | "ARMOR" | "ACCESSORY" | "GREAVES" | "RELIC";
  icon: string;
  tier: "MYTHIC" | "LEGENDARY" | "EPIC" | "RARE" | "COMMON";
  tierColor: string;
  tierBorder: string;
  tierBg: string;
  level: number;
  maxLevel: number;
  cp: number;
  primaryStat: { label: string; value: string };
  secondaryStat: { label: string; value: string };
  isEquipped: boolean;
  upgradeCostCoins: number;
  upgradeCostSlag: number;
}

export const ARMORY_INVENTORY: EquipmentItem[] = [
  {
    id: "eq_1",
    name: "Twin Obsidian Daggers",
    slot: "WEAPON",
    icon: "🗡️",
    tier: "MYTHIC",
    tierColor: "text-[#FF2A4D]",
    tierBorder: "border-[#FF2A4D]",
    tierBg: "bg-[#FF2A4D]/20",
    level: 7,
    maxLevel: 10,
    cp: 24500,
    primaryStat: { label: "ATK", value: "+1,420" },
    secondaryStat: { label: "CRIT RATE", value: "+8.5%" },
    isEquipped: true,
    upgradeCostCoins: 12000,
    upgradeCostSlag: 45,
  },
  {
    id: "eq_2",
    name: "Arcana Void Cards",
    slot: "SUB",
    icon: "🎴",
    tier: "EPIC",
    tierColor: "text-[#B026FF]",
    tierBorder: "border-[#B026FF]",
    tierBg: "bg-[#B026FF]/20",
    level: 4,
    maxLevel: 10,
    cp: 14200,
    primaryStat: { label: "ATK", value: "+680" },
    secondaryStat: { label: "ENERGY REGEN", value: "+12%" },
    isEquipped: true,
    upgradeCostCoins: 8500,
    upgradeCostSlag: 25,
  },
  {
    id: "eq_3",
    name: "Nano-Kevlar Vest",
    slot: "ARMOR",
    icon: "🦺",
    tier: "LEGENDARY",
    tierColor: "text-[#FCEE0A]",
    tierBorder: "border-[#FCEE0A]",
    tierBg: "bg-[#FCEE0A]/20",
    level: 6,
    maxLevel: 10,
    cp: 18400,
    primaryStat: { label: "DEF", value: "+950" },
    secondaryStat: { label: "MAX HP", value: "+4,200" },
    isEquipped: true,
    upgradeCostCoins: 9800,
    upgradeCostSlag: 30,
  },
  {
    id: "eq_4",
    name: "Soul Core Pendant",
    slot: "ACCESSORY",
    icon: "📿",
    tier: "EPIC",
    tierColor: "text-[#B026FF]",
    tierBorder: "border-[#B026FF]",
    tierBg: "bg-[#B026FF]/20",
    level: 5,
    maxLevel: 10,
    cp: 12100,
    primaryStat: { label: "CRIT DMG", value: "+32%" },
    secondaryStat: { label: "ATK", value: "+420" },
    isEquipped: true,
    upgradeCostCoins: 7200,
    upgradeCostSlag: 20,
  },
  {
    id: "eq_5",
    name: "Slipstream Greaves",
    slot: "GREAVES",
    icon: "👢",
    tier: "RARE",
    tierColor: "text-[#00F0FF]",
    tierBorder: "border-[#00F0FF]",
    tierBg: "bg-[#00F0FF]/20",
    level: 4,
    maxLevel: 10,
    cp: 8900,
    primaryStat: { label: "DASH SPEED", value: "+15%" },
    secondaryStat: { label: "DEF", value: "+340" },
    isEquipped: true,
    upgradeCostCoins: 5000,
    upgradeCostSlag: 15,
  },
  {
    id: "eq_6",
    name: "Demonic Idol Emblem",
    slot: "RELIC",
    icon: "👑",
    tier: "MYTHIC",
    tierColor: "text-[#FF2A4D]",
    tierBorder: "border-[#FF2A4D]",
    tierBg: "bg-[#FF2A4D]/20",
    level: 3,
    maxLevel: 10,
    cp: 16100,
    primaryStat: { label: "SUPER MULTIPLIER", value: "+40%" },
    secondaryStat: { label: "STARTING METER", value: "+1 BAR" },
    isEquipped: true,
    upgradeCostCoins: 15000,
    upgradeCostSlag: 50,
  },
  // INVENTORY SPARES
  {
    id: "eq_7",
    name: "Crusher Mallet",
    slot: "WEAPON",
    icon: "🔨",
    tier: "EPIC",
    tierColor: "text-[#B026FF]",
    tierBorder: "border-[#B026FF]",
    tierBg: "bg-[#B026FF]/20",
    level: 3,
    maxLevel: 10,
    cp: 11200,
    primaryStat: { label: "ATK", value: "+750" },
    secondaryStat: { label: "STUN DURATION", value: "+0.5s" },
    isEquipped: false,
    upgradeCostCoins: 6000,
    upgradeCostSlag: 20,
  },
  {
    id: "eq_8",
    name: "Heavy Eridium Fists",
    slot: "WEAPON",
    icon: "🥊",
    tier: "LEGENDARY",
    tierColor: "text-[#FCEE0A]",
    tierBorder: "border-[#FCEE0A]",
    tierBg: "bg-[#FCEE0A]/20",
    level: 5,
    maxLevel: 10,
    cp: 17500,
    primaryStat: { label: "ATK", value: "+1,120" },
    secondaryStat: { label: "GUARD BREAK", value: "+25%" },
    isEquipped: false,
    upgradeCostCoins: 9000,
    upgradeCostSlag: 30,
  },
  {
    id: "eq_9",
    name: "Cyber Trenchcoat",
    slot: "ARMOR",
    icon: "🧥",
    tier: "RARE",
    tierColor: "text-[#00F0FF]",
    tierBorder: "border-[#00F0FF]",
    tierBg: "bg-[#00F0FF]/20",
    level: 2,
    maxLevel: 10,
    cp: 6400,
    primaryStat: { label: "DEF", value: "+420" },
    secondaryStat: { label: "MAX HP", value: "+1,800" },
    isEquipped: false,
    upgradeCostCoins: 3500,
    upgradeCostSlag: 10,
  },
  {
    id: "eq_10",
    name: "Arcana Shuriken Bag",
    slot: "SUB",
    icon: "🎯",
    tier: "RARE",
    tierColor: "text-[#00F0FF]",
    tierBorder: "border-[#00F0FF]",
    tierBg: "bg-[#00F0FF]/20",
    level: 2,
    maxLevel: 10,
    cp: 5800,
    primaryStat: { label: "ATK", value: "+380" },
    secondaryStat: { label: "PROJECTILE SPD", value: "+10%" },
    isEquipped: false,
    upgradeCostCoins: 3200,
    upgradeCostSlag: 10,
  },
];

interface EquipmentArmoryScreenProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EquipmentArmoryScreen({ isOpen, onClose }: EquipmentArmoryScreenProps) {
  const { play } = useSfx();
  const [inventory, setInventory] = useState<EquipmentItem[]>(ARMORY_INVENTORY);
  const [activeTab, setActiveTab] = useState<"ALL" | "WEAPON" | "ARMOR" | "ACCESSORY" | "RELIC">("ALL");
  const [selectedItem, setSelectedItem] = useState<EquipmentItem | null>(ARMORY_INVENTORY[0]);
  const [coins, setCoins] = useState(25000);
  const [soulSlag, setSoulSlag] = useState(120);

  if (!isOpen) return null;

  const equippedItems = inventory.filter(i => i.isEquipped);
  const totalCp = equippedItems.reduce((acc, curr) => acc + curr.cp, 0);

  const filteredInventory = inventory.filter(i => {
    if (activeTab === "ALL") return true;
    if (activeTab === "WEAPON") return i.slot === "WEAPON" || i.slot === "SUB";
    if (activeTab === "ARMOR") return i.slot === "ARMOR" || i.slot === "GREAVES";
    if (activeTab === "ACCESSORY") return i.slot === "ACCESSORY";
    if (activeTab === "RELIC") return i.slot === "RELIC";
    return true;
  });

  const handleUpgradeItem = (item: EquipmentItem) => {
    if (item.level >= item.maxLevel) {
      toast.error("MAX LEVEL REACHED", { description: "This piece is already at peak mastery." });
      return;
    }
    if (coins < item.upgradeCostCoins || soulSlag < item.upgradeCostSlag) {
      play("error");
      toast.error("INSUFFICIENT RESOURCES", {
        description: `Upgrade requires ${item.upgradeCostCoins.toLocaleString()} 🪙 and ${item.upgradeCostSlag} 🔥`,
      });
      return;
    }

    triggerHaptic("win");
    play("win");
    setCoins(prev => prev - item.upgradeCostCoins);
    setSoulSlag(prev => prev - item.upgradeCostSlag);

    const updated = inventory.map(i => {
      if (i.id === item.id) {
        return {
          ...i,
          level: i.level + 1,
          cp: Math.round(i.cp * 1.15),
          upgradeCostCoins: Math.round(i.upgradeCostCoins * 1.25),
          upgradeCostSlag: Math.round(i.upgradeCostSlag * 1.2),
        };
      }
      return i;
    });

    setInventory(updated);
    setSelectedItem(updated.find(i => i.id === item.id) || null);
    toast.success(`UPGRADED TO LEVEL ${item.level + 1}! ✨`, {
      description: `${item.name} CP boosted to ${Math.round(item.cp * 1.15).toLocaleString()}!`,
    });
  };

  const handleToggleEquip = (item: EquipmentItem) => {
    triggerHaptic("heavy");
    play("click");

    const willEquip = !item.isEquipped;
    const updated = inventory.map(i => {
      // If equipping, unequip any other item in the same slot
      if (willEquip && i.slot === item.slot && i.id !== item.id) {
        return { ...i, isEquipped: false };
      }
      if (i.id === item.id) {
        return { ...i, isEquipped: willEquip };
      }
      return i;
    });

    setInventory(updated);
    setSelectedItem(updated.find(i => i.id === item.id) || null);
    toast.success(willEquip ? `EQUIPPED: ${item.name}` : `UNEQUIPPED: ${item.name}`);
  };

  const handleAutoEquip = () => {
    triggerHaptic("win");
    play("win");
    toast.success("OPTIMAL LOADOUT EQUIPPED! ⚡", {
      description: "Highest CP gear fitted to all 6 operative sockets.",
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
          className="relative w-full max-w-6xl h-[94vh] max-h-[860px] bg-[#0c1017] border-2 border-slate-700 rounded-2xl flex flex-col overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)]"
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
                  <span>ARMORY & EQUIPMENT</span>
                  <span className="text-slate-500">//</span>
                  <span className="text-[#FF2A4D]">KAI [LEADER]</span>
                </h2>
                <div className="text-[10px] text-slate-400">
                  TOTAL COMBAT POWER: <span className="text-[#FCEE0A] font-black">{totalCp.toLocaleString()} CP</span>
                </div>
              </div>
            </div>

            {/* Currency Badges */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-bold text-amber-400">
                <Flame className="w-3.5 h-3.5" />
                <span className="font-black">{soulSlag}</span>
              </div>
              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs font-bold text-[#FCEE0A]">
                <Coins className="w-3.5 h-3.5" />
                <span className="font-black">{coins.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Main Content: Left 6 Sockets + Right Inventory */}
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
            
            {/* LEFT / CENTER: Operative Equipment Sockets & Stats */}
            <div className="w-full lg:w-[420px] bg-[#0c1017] border-b lg:border-b-0 lg:border-r border-slate-800 p-4 sm:p-5 flex flex-col justify-between overflow-y-auto">
              <div>
                {/* 6 Equipped Sockets */}
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2.5 flex items-center justify-between">
                  <span>ACTIVE GEAR MATRIX</span>
                  <button
                    onClick={handleAutoEquip}
                    className="text-[#00F0FF] hover:underline flex items-center gap-1"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>AUTO-EQUIP</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5 mb-4">
                  {(["WEAPON", "SUB", "ARMOR", "ACCESSORY", "GREAVES", "RELIC"] as const).map((slotKey) => {
                    const item = equippedItems.find(i => i.slot === slotKey);
                    return (
                      <div
                        key={slotKey}
                        onClick={() => item && setSelectedItem(item)}
                        className={cn(
                          "p-2.5 rounded-xl border flex items-center gap-2.5 transition-all cursor-pointer",
                          item
                            ? `${item.tierBg} ${item.tierBorder} hover:scale-102`
                            : "bg-slate-900/40 border-slate-800 border-dashed"
                        )}
                      >
                        <div className="w-10 h-10 rounded-lg bg-black/60 border border-slate-700 flex items-center justify-center text-xl shrink-0">
                          {item ? item.icon : "➕"}
                        </div>
                        <div className="overflow-hidden">
                          <div className="text-[9px] font-black text-slate-400 uppercase">
                            {slotKey}
                          </div>
                          <div className="text-xs font-bold text-white truncate">
                            {item ? item.name : "EMPTY SLOT"}
                          </div>
                          {item && (
                            <div className="text-[9px] font-mono text-[#FCEE0A]">
                              Lv. {item.level} • {item.cp.toLocaleString()} CP
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Character Stat Readouts */}
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                    TOTAL OPERATIVE ATTRIBUTES
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 font-bold">HEALTH:</span>
                      <span className="text-emerald-400 font-black">14,250 HP</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 font-bold">ATTACK:</span>
                      <span className="text-[#FF2A4D] font-black">3,840 ATK</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 font-bold">DEFENSE:</span>
                      <span className="text-[#00F0FF] font-black">1,920 DEF</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 font-bold">CRIT CHANCE:</span>
                      <span className="text-amber-400 font-black">24.5%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Selected Item Upgrade Quick Drawer */}
              {selectedItem && (
                <div className="mt-4 p-3.5 rounded-xl bg-[#131923] border border-slate-700 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className={cn(
                        "text-[9px] font-black uppercase px-2 py-0.5 rounded border",
                        selectedItem.tierBg,
                        selectedItem.tierBorder,
                        selectedItem.tierColor
                      )}>
                        {selectedItem.tier}
                      </span>
                      <h4 className="text-xs font-black text-white uppercase mt-1">
                        {selectedItem.name}
                      </h4>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-black text-[#FCEE0A]">
                        {selectedItem.cp.toLocaleString()} CP
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        Lv. {selectedItem.level}/{selectedItem.maxLevel}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] pt-1 border-t border-slate-800">
                    <div>
                      <span className="text-slate-400">{selectedItem.primaryStat.label}: </span>
                      <span className="text-white font-bold">{selectedItem.primaryStat.value}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">{selectedItem.secondaryStat.label}: </span>
                      <span className="text-white font-bold">{selectedItem.secondaryStat.value}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => handleToggleEquip(selectedItem)}
                      className={cn(
                        "flex-1 py-2 rounded-lg text-xs font-black uppercase transition-all",
                        selectedItem.isEquipped
                          ? "bg-slate-800 hover:bg-slate-700 text-rose-400 border border-slate-600"
                          : "bg-[#00F0FF] text-black shadow hover:brightness-110"
                      )}
                    >
                      {selectedItem.isEquipped ? "UNEQUIP" : "EQUIP"}
                    </button>

                    <button
                      onClick={() => handleUpgradeItem(selectedItem)}
                      className="flex-1 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-[#FCEE0A] text-black font-black text-xs uppercase shadow hover:brightness-110 active:scale-95 transition-all"
                    >
                      UPGRADE ({selectedItem.upgradeCostCoins.toLocaleString()} 🪙)
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT SIDE: Filterable Inventory Grid */}
            <div className="flex-1 bg-[#0a0d14] p-4 sm:p-5 flex flex-col overflow-hidden">
              {/* Category Filter Tabs */}
              <div className="flex items-center gap-2 pb-3 border-b border-slate-800 overflow-x-auto">
                {(["ALL", "WEAPON", "ARMOR", "ACCESSORY", "RELIC"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => {
                      play("click");
                      setActiveTab(tab);
                    }}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all shrink-0",
                      activeTab === tab
                        ? "bg-[#00F0FF] text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                        : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Items Grid */}
              <div className="flex-1 overflow-y-auto py-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {filteredInventory.map((item) => {
                    const isSelected = selectedItem?.id === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => {
                          play("click");
                          setSelectedItem(item);
                        }}
                        className={cn(
                          "relative rounded-xl p-3 bg-slate-900 border flex flex-col items-center justify-between cursor-pointer transition-all hover:scale-102",
                          item.tierBorder,
                          isSelected && "ring-2 ring-white shadow-lg",
                          item.isEquipped && "bg-slate-800/80"
                        )}
                      >
                        {/* Equipped Tag */}
                        {item.isEquipped && (
                          <div className="absolute top-1.5 right-1.5 px-1.5 py-0.2 rounded bg-emerald-500 text-black font-black text-[8px] uppercase">
                            EQUIPPED
                          </div>
                        )}

                        {/* Level Notch Top Left */}
                        <div className="w-full text-left text-[9px] font-mono font-bold text-slate-400">
                          Lv.{item.level}
                        </div>

                        {/* Item Icon */}
                        <div className="my-2 text-3xl filter drop-shadow">
                          {item.icon}
                        </div>

                        {/* Item Name & CP */}
                        <div className="w-full text-center">
                          <div className="text-xs font-black text-white truncate">
                            {item.name}
                          </div>
                          <div className="text-[10px] font-mono text-[#FCEE0A] font-bold">
                            {item.cp.toLocaleString()} CP
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
