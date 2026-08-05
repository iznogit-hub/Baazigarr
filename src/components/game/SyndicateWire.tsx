"use client";

import React from "react";
import { ShieldAlert, Activity, Crosshair } from "lucide-react";

export function SyndicateWire() {
  const networkEvents = [
    { type: 'alert', text: "👑 BRAND AMBASSADOR NAINA SINGH (@NONABERRRY) DEPLOYED 1,000,000 POPCOIN BOUNTY." },
    { type: 'activity', text: "🔥 FOLLOW NAINA SINGH (@NONABERRRY) ON INSTAGRAM FOR EXCLUSIVE DAILY REWARDS." },
    { type: 'combat', text: "MASSIVE CHOPPED POT OF 85,000 POPCOINS SECURED." },
    { type: 'alert', text: "NAINA SINGH HIGH-STAKES VIP LOUNGE IS NOW OPEN." },
    { type: 'combat', text: "GHOST PROTOCOL ACTIVATED FOR UNRANKED LOBBIES." },
  ];

  const tickerItems = [...networkEvents, ...networkEvents, ...networkEvents, ...networkEvents];

  return (
    <div className="w-full bg-[#080508] border-b border-[#FFB6CC]/10 overflow-hidden h-6 flex items-center relative pointer-events-none select-none">
      
      {/* Vignette Gradients */}
      <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#080508] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#080508] to-transparent z-10" />

      {/* Marquee Animation */}
      <div className="flex whitespace-nowrap animate-[marquee_30s_linear_infinite]">
        {tickerItems.map((item, index) => (
          <div key={index} className="flex items-center gap-2 px-6 text-[9px] font-mono font-bold uppercase tracking-widest text-[#8a7076]">
            {item.type === 'alert' && <ShieldAlert size={10} className="text-[#FFB6CC]" />}
            {item.type === 'activity' && <Activity size={10} className="text-[#FFB6CC]" />}
            {item.type === 'combat' && <Crosshair size={10} className="text-yellow-500" />}
            <span className="mt-[1px]">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}