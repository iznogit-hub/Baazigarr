"use client";

import React from "react";
import HitList from "@/components/game/HitList";

export default function HitListPage() {
  return (
    <div className="w-full h-full flex-1 flex flex-col min-h-0">
      <HitList />
    </div>
  );
}