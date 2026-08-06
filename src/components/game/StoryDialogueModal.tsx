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
  "Impressive move, Operative. Marine Drive's tides are turning in your favor...",
  "Hats off to your card bluffs! The underworld syndicate acknowledges your dominance.",
  "All regional bosses are taking note of your streak. The next sector won't be this easy!",
];

const AGENT_DIALOGUES_LOSS_EN = [
  "Head back to the practice tables, Operative!",
  "Underworld tables demand real precision. Better luck next hand!",
  "Refine your card strategy. Re-train for the next sector assault!",
];

const AGENT_DIALOGUES_WIN_HINGLISH = [
  "Aapki chaal mein dum tha, Operative. Marine Drive ka mausam badal raha hai...",
  "Hats off to your card bluffs! Underworld syndicate accepts your dominance in this sector.",
  "Sabhi boss tumhare baare mein baat kar rahe hain. Next sector won't be this easy!",
];

const AGENT_DIALOGUES_LOSS_HINGLISH = [
  "Abhi gully mein wapas jao aur Teen Patti ki practice karo, Operative!",
  "Underworld tables request real stakes. Better luck next hand!",
  "Chor Bazaar ka rasta yahin se jata hai. Train for the next sector assault!",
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
      <div className="fixed inset-0 z-[350] bg-[#080508]/96 backdrop-blur-2xl flex items-center justify-center p-4 font-sans text-white select-none">
        
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-lg bg-[#0d0b0e]/98 border-2 border-[#FFB6CC]/40 p-6 backdrop-blur-xl shadow-2xl [clip-path:polygon(0_0,calc(100%-24px)_0,100%_24px,100%_100%,24px_100%,0_calc(100%-24px))]"
        >
          {/* TOP TAG */}
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#FFB6CC]/20">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FFB6CC] animate-ping" />
              <span className="text-[9px] font-mono text-[#FFB6CC] uppercase tracking-[0.25em]">
                {sectorName} // NARRATIVE TRANSMISSION
              </span>
            </div>

            <button onClick={onClose} className="text-[#8a7076] hover:text-white text-xs font-mono flex items-center gap-1 cursor-pointer">
              <SkipForward size={12} /> SKIP
            </button>
          </div>

          {/* AGENT PORTRAIT & SPEECH BOX */}
          <div className="flex flex-col sm:flex-row items-center gap-4 my-3">
            <div className="relative w-24 h-24 rounded-xl overflow-hidden border-2 border-[#FFB6CC]/40 bg-[#1a1214] shrink-0 shadow-[0_0_20px_rgba(255,182,204,0.2)]">
              <img src={agentAvatar} alt={agentName} className="w-full h-full object-cover" />
              <div className="absolute bottom-0 inset-x-0 bg-black/80 text-[8px] font-mono text-center py-0.5 text-[#FFB6CC] font-bold uppercase truncate px-1">
                {agentName}
              </div>
            </div>

            {/* SPEECH BUBBLE */}
            <div className="flex-1 bg-[#1a1214]/90 border border-[#FFB6CC]/30 p-4 rounded-xl relative shadow-inner">
              <div className="text-xs font-mono leading-relaxed text-white font-bold italic">
                &ldquo;{currentText}&rdquo;
              </div>
              <div className="text-[9px] font-mono text-[#FFB6CC]/60 text-right mt-2 font-bold uppercase">
                {isWin ? "🏆 RESPECT EARNED" : "⚔️ SECTOR DEFEAT"}
              </div>
            </div>
          </div>

          {/* FOOTER ACTIONS */}
          <div className="flex items-center justify-between mt-5 pt-3 border-t border-white/10">
            <div className="text-[9px] font-mono text-[#8a7076]">
              STORY PROGRESSION: {dialogueIndex + 1}/{dialogues.length}
            </div>

            <Button
              onClick={handleNext}
              className="bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest px-6 h-10 flex items-center gap-2 shadow-[0_0_15px_rgba(255,182,204,0.3)]"
            >
              <span>CONTINUE</span> <ChevronRight size={14} />
            </Button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
