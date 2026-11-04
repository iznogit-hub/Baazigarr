"use client";

import React, { useState } from "react";
import { CanvasFightingArena } from "@/components/fighter/CanvasFightingArena";
import { CyberToastBanner } from "@/components/ui/CyberToastBanner";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function DemonIdolPage() {
  const router = useRouter();

  const handleVictory = () => {
    toast.success("CHAPTER 1 CLEARED // CONTRACT SEAL ACQUIRED!", {
      description: "Returning to Agency Headquarters...",
    });
    setTimeout(() => {
      router.push("/dashboard");
    }, 1500);
  };

  const handleDefeat = () => {
    toast.error("VANGUARD INCAPACITATED", {
      description: "Retreating to sanctuary...",
    });
    setTimeout(() => {
      router.push("/dashboard");
    }, 1500);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-2 sm:p-4 overflow-hidden">
      <CanvasFightingArena
        bossName="Min-Jun (Seoul Gangnam Trainee)"
        bossAvatar="/agents/agent (1).jpg"
        bossMaxHp={4500}
        onVictory={handleVictory}
        onDefeat={handleDefeat}
      />
      <CyberToastBanner />
    </div>
  );
}
