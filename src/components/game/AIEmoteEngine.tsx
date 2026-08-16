"use client";

import { useEffect, useState } from "react";
import { useGameStore } from "@/store/gameStore";
import { cn } from "@/lib/utils";

const EMOTES = {
  thinking: ["🤔", "🧐", "⏳"],
  bluff: ["😏", "🃏", "💅"],
  win: ["😎", "💸", "👑"],
  lose: ["😤", "🤬", "🤡"],
  yawning: ["🥱", "😴", "⏱️"],
};

export default function AIEmoteEngine() {
  const { currentMatch } = useGameStore();
  const [currentEmote, setCurrentEmote] = useState<string | null>(null);
  const [isThinking, setIsThinking] = useState(false);

  const currentTurn = currentMatch?.gameState?.currentTurn;
  const isHumanTurn = ["PLAYER", "SOUTH", "HUMAN", "player", "south", "human", "PLAYER_1", "P1", "USER"].includes(currentTurn || "");
  const isBotActive = Boolean(currentMatch?.isBotTurn || (currentTurn && !isHumanTurn && !currentMatch?.isPvP));

  useEffect(() => {
    if (isBotActive && currentMatch?.gameState?.status === "ACTIVE") {
      setIsThinking(true);
      setCurrentEmote(null);

      const timeout = setTimeout(() => {
        setIsThinking(false);
        const categories = Object.keys(EMOTES) as (keyof typeof EMOTES)[];
        const randomCat = categories[Math.floor(Math.random() * categories.length)];
        const randomEmote =
          EMOTES[randomCat][Math.floor(Math.random() * EMOTES[randomCat].length)];

        setCurrentEmote(randomEmote);

        const emoteTimer = setTimeout(() => setCurrentEmote(null), 2500);
        return () => clearTimeout(emoteTimer);
      }, 500 + Math.random() * 400);

      return () => clearTimeout(timeout);
    } else {
      setIsThinking(false);
    }
  }, [isBotActive, currentMatch?.gameState?.status, currentTurn]);

  return (
    <div className="absolute -top-4 -right-6 z-20 pointer-events-none">
      {isThinking && (
        <div className="bg-slate-950/95 border border-slate-700/80 rounded-full px-3 py-2 flex items-center gap-1.5 shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <span
            className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce"
            style={{ animationDelay: "0ms" }}
          />
          <span
            className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          <span
            className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
        </div>
      )}

      {currentEmote && !isThinking && (
        <div
          key={currentEmote}
          className="text-5xl drop-shadow-[0_10px_25px_rgba(0,0,0,0.65)] animate-in zoom-in spin-in-6 duration-300"
        >
          {currentEmote}
        </div>
      )}
    </div>
  );
}