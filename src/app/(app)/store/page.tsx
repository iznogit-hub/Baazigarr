"use client";

import React, { useState } from "react";
import BlackMarket from "@/components/game/BlackMarket";
import { EquipmentArmoryScreen } from "@/components/panels/EquipmentArmoryScreen";
import { Shield, ShoppingBag } from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";

export default function StorePage() {
  const { play } = useSfx();
  const [isArmoryOpen, setIsArmoryOpen] = useState(false);

  return (
    <div className="w-full flex-1 flex flex-col min-h-0 relative">
      {/* QUICK FLOATING ARMORY SWITCH BUTTON */}
      <div className="fixed top-20 right-4 z-40">
        <button
          onClick={() => {
            play("click");
            triggerHaptic("heavy");
            setIsArmoryOpen(true);
          }}
          className="px-3 py-1.5 bg-[#FCEE0A] hover:bg-yellow-300 text-black font-mono font-black text-xs uppercase border-2 border-black shadow-[3px_3px_0px_#000] flex items-center gap-1.5 cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
        >
          <Shield size={14} className="text-black" />
          <span>OPEN ARMORY FORGE</span>
        </button>
      </div>

      <BlackMarket />

      {/* FULL EQUIPMENT ARMORY SCREEN (SCREENSHOT F2B44454) */}
      <EquipmentArmoryScreen
        isOpen={isArmoryOpen}
        onClose={() => setIsArmoryOpen(false)}
      />
    </div>
  );
}
