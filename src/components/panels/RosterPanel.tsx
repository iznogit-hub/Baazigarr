"use client";

import React from "react";
import { motion } from "framer-motion";
import { X, Users, Sparkles, Check, Zap } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PinballButton } from "@/components/ui/3d/PinballButton";
import { LOBBY_AVATARS, LobbyAvatar } from "@/lib/rpg/assets-manifest";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";

interface RosterPanelProps {
  isOpen: boolean;
  activeAvatar: LobbyAvatar;
  onClose: () => void;
  onSelectAvatar: (avatar: LobbyAvatar) => void;
}

export function RosterPanel({
  isOpen,
  activeAvatar,
  onClose,
  onSelectAvatar,
}: RosterPanelProps) {
  const { play } = useSfx();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm select-none font-mono">
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 26, stiffness: 220 }}
        className="w-full max-w-lg h-full bg-[#0C0D14]/95 border-l-2 border-white/20 p-4 sm:p-6 flex flex-col justify-between overflow-y-auto"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-[#00F0FF]" />
            <span className="text-sm font-black text-white uppercase tracking-widest">
              OPERATIVE ROSTER // SQUAD VAULT
            </span>
          </div>
          <button
            onClick={() => {
              play("click");
              onClose();
            }}
            className="p-1.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 6 Playable Operatives Grid */}
        <div className="flex-1 space-y-3 my-4 overflow-y-auto pr-1">
          {LOBBY_AVATARS.map((avatar) => {
            const isSelected = activeAvatar.id === avatar.id;
            return (
              <GlassCard
                key={avatar.id}
                className={`p-3 border-2 transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#FCEE0A] bg-[#FCEE0A]/10 shadow-[0_0_20px_rgba(252,238,10,0.2)]"
                    : "border-white/10 hover:border-white/30"
                }`}
                onClick={() => {
                  play("click");
                  triggerHaptic("heavy");
                  onSelectAvatar(avatar);
                }}
              >
                <div className="flex items-center justify-between gap-3">
                  {/* Avatar Mini Video / Thumbnail */}
                  <div className="w-16 h-20 rounded-xl overflow-hidden border border-white/20 shrink-0 bg-black">
                    <video
                      src={avatar.hd1080p}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Operative Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-white truncate">{avatar.name}</span>
                      <span
                        className="text-[8px] font-black px-1.5 py-0.2 rounded border"
                        style={{ borderColor: avatar.color, color: avatar.color }}
                      >
                        {avatar.rarity}
                      </span>
                    </div>
                    <div className="text-[10px] text-zinc-400 font-mono mt-0.5">{avatar.title}</div>
                    <div className="text-[9px] text-[#00F0FF] mt-0.5 font-bold">{avatar.role}</div>
                    <div className="text-[8px] text-zinc-500 italic mt-1 line-clamp-1">
                      &quot;{avatar.voiceLine}&quot;
                    </div>
                  </div>

                  {/* Combat Power & Deploy Button */}
                  <div className="text-right shrink-0">
                    <div className="text-xs font-black text-[#FCEE0A]">{avatar.cp}</div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        play("click");
                        triggerHaptic("heavy");
                        onSelectAvatar(avatar);
                      }}
                      className={`mt-2 px-3 py-1 rounded-lg text-[9px] font-black uppercase transition-all ${
                        isSelected
                          ? "bg-emerald-500 text-black shadow-[0_0_10px_#39FF14]"
                          : "bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      {isSelected ? "DEPLOYED" : "SELECT"}
                    </button>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

export default RosterPanel;
