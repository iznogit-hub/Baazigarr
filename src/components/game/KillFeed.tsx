"use client";

import { useEffect, useState } from "react";
import { useGameStore } from "@/store/gameStore";

export default function Killfeed() {
  const store = useGameStore((state: any) => state) as any;
  const { currentMatch } = store;

  const [messages, setMessages] = useState<{ id: number; text: string }[]>([]);

  useEffect(() => {
    if (currentMatch?.log) {
      setMessages((prev) => {
        const newFeed = [...prev, { id: Date.now(), text: currentMatch.log }];
        return newFeed.slice(-4);
      });
    }
  }, [currentMatch?.log]);

  if (messages.length === 0) return null;

  return (
    <div
      className="absolute bottom-20 left-4 z-40 w-64 pointer-events-none flex flex-col justify-end gap-1.5 overflow-hidden h-32"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent, black 40%, black 100%)",
      }}
    >
      {messages.map((msg) => (
        <div
          key={msg.id}
          className="bg-neutral-950/90 backdrop-blur-sm px-3 py-1.5 rounded-r-lg border-l-2 border-cyan-500 shadow-lg animate-in slide-in-from-bottom-2 fade-in duration-300"
        >
          <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
            {msg.text}
          </span>
        </div>
      ))}
    </div>
  );
}