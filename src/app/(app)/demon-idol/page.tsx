"use client";

import React, { useState } from "react";
import { CinematicShowdownArena } from "@/components/game/CinematicShowdownArena";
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
    <div className="min-h-screen bg-[#07080B] text-foreground pt-14 pb-8 px-2 sm:px-4 flex flex-col items-center justify-center">
      <CinematicShowdownArena
        bossName="Min-Jun (Seoul Gangnam Trainee)"
        bossAvatar="/agents/agent (1).jpg"
        bossMaxHp={4500}
        onVictory={handleVictory}
        onDefeat={handleDefeat}
      />
    </div>
  );
}
