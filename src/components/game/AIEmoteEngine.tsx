"use client";

import { useEffect, useState } from "react";
import { useGameStore } from "@/store/gameStore";
import { KAI_ANIMATIONS } from "@/lib/rpg/assets-manifest";
import { cn } from "@/lib/utils";

const EMOTES = {
  thinking: ["🤔", "🧐", "⏳"],
  bluff: ["😏", "🃏", "💅"],
  win: ["😎", "💸", "👑"],
  lose: ["😤", "🤬", "💀"],
  yawning: ["🥱", "😴", "⏱️"],
};

const KAI_EMOTE_MAP: Record<string, string> = {
  thinking: KAI_ANIMATIONS.exhausted,
  bluff: KAI_ANIMATIONS.attack,
  win: KAI_ANIMATIONS.victory,
  lose: KAI_ANIMATIONS.defeat,
  yawning: KAI_ANIMATIONS.idle,
};

export default function AIEmoteEngine() {
  const { currentMatch } = useGameStore();
  const [currentEmote, setCurrentEmote] = useState<string | null>(null);
  const [currentKaiGif, setCurrentKaiGif] = useState<string | null>(null);
  const [isThinking, setIsThinking] = useState(false);

  const currentTurn = currentMatch?.gameState?.currentTurn;
  const isHumanTurn = ["PLAYER", "SOUTH", "HUMAN", "player", "south", "human", "PLAYER_1", "P1", "USER"].includes(currentTurn || "");
  const isBotActive = Boolean(currentMatch?.isBotTurn || (currentTurn && !isHumanTurn && !currentMatch?.isPvP));

  useEffect(() => {
    if (isBotActive && currentMatch?.gameState?.status === "ACTIVE") {
      setIsThinking(true);
      setCurrentEmote(null);
      setCurrentKaiGif(null);

      const timeout = setTimeout(() => {
        setIsThinking(false);
        const categories = Object.keys(EMOTES) as (keyof typeof EMOTES)[];
        const randomCat = categories[Math.floor(Math.random() * categories.length)];
        const randomEmote =
          EMOTES[randomCat][Math.floor(Math.random() * EMOTES[randomCat].length)];

        setCurrentEmote(randomEmote);
        setCurrentKaiGif(KAI_EMOTE_MAP[randomCat] || KAI_ANIMATIONS.idle);

        const emoteTimer = setTimeout(() => {
          setCurrentEmote(null);
          setCurrentKaiGif(null);
        }, 3000);
        return () => clearTimeout(emoteTimer);
      }, 500 + Math.random() * 400);

      return () => clearTimeout(timeout);
    } else {
      setIsThinking(false);
    }
  }, [isBotActive, currentMatch?.gameState?.status, currentTurn]);

  return (
    <div className="absolute -top-6 -right-8 z-30 pointer-events-none">
      {isThinking && (
        <div className="bg-[#101216] border-2 border-black px-3 py-1.5 flex items-center gap-2 shadow-[2px_2px_0px_#000] animate-in fade-in slide-in-from-bottom-2">
          <div className="w-6 h-6 border border-black overflow-hidden bg-black">
            <img src={KAI_ANIMATIONS.walk} alt="Kai Thinking" className="w-full h-full object-cover" />
          </div>
          <div className="flex items-center gap-1">
            <span
              className="w-1.5 h-1.5 bg-[#FCEE0A] rounded-full animate-bounce"
              style={{ animationDelay: "0ms" }}
            />
            <span
              className="w-1.5 h-1.5 bg-[#00F0FF] rounded-full animate-bounce"
              style={{ animationDelay: "150ms" }}
            />
            <span
              className="w-1.5 h-1.5 bg-[#FF2A4D] rounded-full animate-bounce"
              style={{ animationDelay: "300ms" }}
            />
          </div>
        </div>
      )}

      {currentEmote && !isThinking && (
        <div className="flex items-center gap-2 bg-[#101216] border-2 border-black p-1.5 shadow-[4px_4px_0px_#000] [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)] animate-in zoom-in duration-200">
          {currentKaiGif && (
            <div className="w-10 h-10 border-2 border-black bg-black overflow-hidden shrink-0 shadow-[1px_1px_0px_#000]">
              <img src={currentKaiGif} alt="Kai Reaction" className="w-full h-full object-cover" />
            </div>
          )}
          <span className="text-3xl drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">{currentEmote}</span>
        </div>
      )}
    </div>
  );
}