"use client";

import React from "react";
import CommandCenter from "@/components/game/CommandCenter";
import { DashboardHero } from "@/components/game/DashboardHero";

export default function DashboardPage() {
  return (
    <div className="w-full flex-1 flex flex-col min-h-0">
      {/* Hero: Season banner + user info + daily missions + watch ad */}
      <DashboardHero />
      {/* Main game launcher + campaign ladder */}
      <CommandCenter />
    </div>
  );
}