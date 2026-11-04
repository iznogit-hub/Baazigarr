"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, SkipForward, Award, Swords, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { useLanguage } from "@/lib/context/language-context";

interface StoryDialogueModalProps {
  isOpen: boolean;
  onClose: () => void;
  agentName?: string;
  agentAvatar?: string;
  isWin?: boolean;
  sectorName?: string;
}

const AGENT_DIALOGUES_WIN_EN = [
  "Incredible execution, Hunter. The agency's demonic frequency is synchronizing in your favor...",
  "Flawless rhythm timing! Kai's dual blades sliced clean through my Shikigami wards.",
  "All Sector commanders are taking note of your streak. The next agency tower won't be this easy!",
];

const AGENT_DIALOGUES_LOSS_EN = [
  "Your 128 BPM rhythm fell out of sync, Hunter! Recalibrate and strike again.",
  "Rogue Shikigami demons grant zero mercy. Perfect your parry window before returning!",
  "Refine your squad formation. Re-train with Sovereign Aoi for the next sector assault!",
];

const AGENT_DIALOGUES_WIN_HINGLISH = [
  "Shandar execution, Hunter! Agency towers ka demonic frequency aapke favor me sync ho raha hai...",
  "Kamaal ka rhythm timing! Kai ke obsidian blades ne Shikigami barrier ko dharashayi kar diya.",
  "Sabhi Sector bosses tumhari streak notice kar rahe hain. Next agency tower will be brutal!",
];

const AGENT_DIALOGUES_LOSS_HINGLISH = [
  "Aapka 128 BPM rhythm drop out-of-sync tha, Hunter! Recalibrate karke wapas aao.",
  "Rogue Shikigami demons reham nahi karte. Parry timing perfect karo boss!",
  "Squad formation improve karo. Sovereign Aoi ke saath train karke agla sector assault launch karo!",
];


export function StoryDialogueModal({
  isOpen,
  onClose,
  agentName = "Don Vikrant",
  agentAvatar = "/agents/agent (1).jpg",
  isWin = true,
  sectorName = "Mumbai Marine Drive",
}: StoryDialogueModalProps) {
  const { play } = useSfx();
  const { language } = useLanguage();
  const [dialogueIndex, setDialogueIndex] = useState(0);

  if (!isOpen) return null;

  const winDialogues = language === "en" ? AGENT_DIALOGUES_WIN_EN : AGENT_DIALOGUES_WIN_HINGLISH;
  const lossDialogues = language === "en" ? AGENT_DIALOGUES_LOSS_EN : AGENT_DIALOGUES_LOSS_HINGLISH;
  const dialogues = isWin ? winDialogues : lossDialogues;
  const currentText = dialogues[dialogueIndex % dialogues.length];


  const handleNext = () => {
    play("click");
    triggerHaptic("tap");
    if (dialogueIndex + 1 >= dialogues.length) {
      onClose();
    } else {
      setDialogueIndex((prev) => prev + 1);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[350] bg-[#070A10]/96 backdrop-blur-2xl flex items-center justify-center p-4 font-sans text-white select-none">
        
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-lg bg-[#0C1017]/98 border-2 border-[#00F0FF]/40 p-6 backdrop-blur-xl shadow-2xl [clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,24px_100%,0_calc(100%-24px))]"
        >
          {/* TOP TAG */}
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#00F0FF]/20">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-ping" />
              <span className="text-[9px] font-mono text-[#00F0FF] uppercase tracking-[0.25em]">
                {sectorName} // NARRATIVE TRANSMISSION
              </span>
            </div>

            <button onClick={onClose} className="text-[#94a3b8] hover:text-white text-xs font-mono flex items-center gap-1 cursor-pointer">
              <SkipForward size={12} /> SKIP
            </button>
          </div>

          {/* AGENT PORTRAIT & SPEECH BOX */}
          <div className="flex flex-col sm:flex-row items-center gap-4 my-3">
            <div className="relative w-24 h-24 rounded-xl overflow-hidden border-2 border-[#00F0FF]/40 bg-[#131923] shrink-0 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
              <img src={agentAvatar} alt={agentName} className="w-full h-full object-cover" />
              <div className="absolute bottom-0 inset-x-0 bg-black/80 text-[8px] font-mono text-center py-0.5 text-[#00F0FF] font-bold uppercase truncate px-1">
                {agentName}
              </div>
            </div>

            {/* SPEECH BUBBLE */}
            <div className="flex-1 bg-[#131923]/90 border border-[#00F0FF]/30 p-4 rounded-xl relative shadow-inner">
              <div className="text-xs font-mono leading-relaxed text-white font-bold italic">
                &ldquo;{currentText}&rdquo;
              </div>
              <div className="text-[9px] font-mono text-[#00F0FF]/60 text-right mt-2 font-bold uppercase">
                {isWin ? "🏆 RESPECT EARNED" : "⚔️ SECTOR DEFEAT"}
              </div>
            </div>
          </div>

          {/* FOOTER ACTIONS */}
          <div className="flex items-center justify-between mt-5 pt-3 border-t border-white/10">
            <div className="text-[9px] font-mono text-[#94a3b8]">
              STORY PROGRESSION: {dialogueIndex + 1}/{dialogues.length}
            </div>

            <Button
              onClick={handleNext}
              className="bg-[#00F0FF] hover:bg-[#38bdf8] text-[#070A10] font-black text-xs uppercase tracking-widest px-6 h-10 flex items-center gap-2 shadow-[0_0_15px_rgba(0,240,255,0.3)]"
            >
              <span>CONTINUE</span> <ChevronRight size={14} />
            </Button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
