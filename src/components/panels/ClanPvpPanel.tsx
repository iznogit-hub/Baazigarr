"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { X, Radio, Swords, Users, Copy, Instagram, ShieldCheck, Zap } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { PinballButton } from "@/components/ui/3d/PinballButton";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { useGameStore } from "@/store/gameStore";

interface ClanPvpPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchPvp?: (roomCode: string) => void;
}

export function ClanPvpPanel({ isOpen, onClose, onLaunchPvp }: ClanPvpPanelProps) {
  const { play } = useSfx();
  const createPvPRoom = useGameStore((state: any) => state.createPvPRoom);
  const joinPvPRoom = useGameStore((state: any) => state.joinPvPRoom);

  const [activeTab, setActiveTab] = useState<"ROOM" | "INSTAGRAM">("ROOM");
  const [createdRoomCode, setCreatedRoomCode] = useState<string | null>(null);
  const [joinCodeInput, setJoinCodeInput] = useState("");
  const [igHandle, setIgHandle] = useState("");
  const [wagerAmount, setWagerAmount] = useState(500);

  if (!isOpen) return null;

  const handleCreateRoom = async () => {
    triggerHaptic("heavy");
    play("click");
    if (createPvPRoom) {
      const res = await createPvPRoom("SHOWDOWN", "cyber_stadium");
      const code = res?.code || `PACT-${Math.floor(1000 + Math.random() * 9000)}`;
      setCreatedRoomCode(code);
      if (navigator.clipboard) {
        navigator.clipboard.writeText(code);
      }
      toast.success("OCCULT PACT ROOM CREATED!", {
        description: `Code: ${code} copied! Share with your rival.`,
      });
    } else {
      const code = `PACT-${Math.floor(1000 + Math.random() * 9000)}`;
      setCreatedRoomCode(code);
    }
  };

  const handleJoinRoom = async () => {
    if (!joinCodeInput.trim()) {
      toast.error("ENTER A VALID ROOM CODE");
      return;
    }
    triggerHaptic("heavy");
    play("click");
    if (joinPvPRoom) {
      await joinPvPRoom(joinCodeInput.trim());
    }
    toast.success("CONNECTING TO PACT ARENA...");
    if (onLaunchPvp) onLaunchPvp(joinCodeInput.trim());
  };

  const handleSendInstagramWarrant = () => {
    if (!igHandle.trim()) {
      toast.error("ENTER TARGET INSTAGRAM HANDLE");
      return;
    }
    triggerHaptic("win");
    play("win");
    const warrantUrl = `https://famous-web.store/arena?challenge=${igHandle.replace("@", "")}&wager=${wagerAmount}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(warrantUrl);
    }
    toast.success(`WARRANT ISSUED FOR @${igHandle.replace("@", "")}!`, {
      description: "Direct match wager link copied! Send via Instagram DM.",
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm select-none font-mono">
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 26, stiffness: 220 }}
        className="w-full max-w-lg h-full bg-[#0A0C14]/95 border-l-2 border-white/20 p-4 sm:p-6 flex flex-col justify-between overflow-y-auto"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-purple-400" />
            <span className="text-sm font-black text-white uppercase tracking-widest">
              CLAN & PVP NETWORK // LIVE 3V3 PACT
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

        {/* Category Tabs */}
        <div className="grid grid-cols-2 gap-2 my-3">
          <button
            onClick={() => {
              play("click");
              setActiveTab("ROOM");
            }}
            className={`py-2 rounded-xl border text-center text-xs font-black uppercase transition-all ${
              activeTab === "ROOM"
                ? "border-purple-500 bg-purple-950/40 text-purple-300 shadow-[0_0_15px_rgba(168,32,255,0.3)]"
                : "border-white/10 bg-black/40 text-zinc-400 hover:text-white"
            }`}
          >
            ROOM CODE CLASH
          </button>
          <button
            onClick={() => {
              play("click");
              setActiveTab("INSTAGRAM");
            }}
            className={`py-2 rounded-xl border text-center text-xs font-black uppercase transition-all ${
              activeTab === "INSTAGRAM"
                ? "border-[#FF0055] bg-rose-950/40 text-rose-300 shadow-[0_0_15px_rgba(255,0,85,0.3)]"
                : "border-white/10 bg-black/40 text-zinc-400 hover:text-white"
            }`}
          >
            INSTAGRAM WARRANT
          </button>
        </div>

        {/* Tab 1: Room Code Creation & Join */}
        {activeTab === "ROOM" && (
          <div className="flex-1 space-y-4 overflow-y-auto pr-1">
            {/* Create Room Box */}
            <GlassCard className="p-4 border-purple-500/30">
              <div className="text-xs font-black text-purple-300 uppercase tracking-wider mb-1">
                1. HOST LIVE SHOWDOWN
              </div>
              <p className="text-[10px] text-zinc-400 mb-3">
                Host a private duel arena. Share the secret 6-character pact code with your opponent.
              </p>

              {createdRoomCode ? (
                <div className="p-3 rounded-xl bg-purple-950/60 border border-purple-400 flex items-center justify-between">
                  <div>
                    <div className="text-[9px] text-zinc-400">ACTIVE PACT CODE:</div>
                    <div className="text-xl font-black text-[#FCEE0A]">{createdRoomCode}</div>
                  </div>
                  <button
                    onClick={() => {
                      if (navigator.clipboard) navigator.clipboard.writeText(createdRoomCode);
                      toast.success("COPIED TO CLIPBOARD!");
                    }}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleCreateRoom}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-500 text-white font-black text-xs uppercase shadow-[0_0_20px_rgba(168,32,255,0.5)] active:scale-95 transition-all"
                >
                  CREATE PACT ROOM
                </button>
              )}
            </GlassCard>

            {/* Join Room Box */}
            <GlassCard className="p-4 border-cyan-500/30">
              <div className="text-xs font-black text-[#00F0FF] uppercase tracking-wider mb-1">
                2. JOIN RIVAL ROOM
              </div>
              <div className="flex gap-2 mt-2">
                <input
                  type="text"
                  value={joinCodeInput}
                  onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
                  placeholder="ENTER CODE (E.G. PACT-4921)"
                  className="flex-1 px-3 py-2 rounded-xl bg-black/80 border border-white/20 text-white font-mono text-xs uppercase focus:outline-none focus:border-[#00F0FF]"
                />
                <button
                  onClick={handleJoinRoom}
                  className="px-4 py-2 rounded-xl bg-[#00F0FF] text-black font-black text-xs uppercase hover:bg-cyan-300 transition-all"
                >
                  JOIN
                </button>
              </div>
            </GlassCard>
          </div>
        )}

        {/* Tab 2: Instagram Direct Match Warrant */}
        {activeTab === "INSTAGRAM" && (
          <div className="flex-1 space-y-4 overflow-y-auto pr-1">
            <GlassCard className="p-4 border-[#FF0055]/40 bg-gradient-to-b from-[#1A0A10]/60 to-black">
              <div className="flex items-center gap-2 mb-1">
                <Instagram className="w-5 h-5 text-rose-400" />
                <span className="text-xs font-black text-rose-300 uppercase tracking-wider">
                  INSTAGRAM DIRECT CHALLENGE
                </span>
              </div>
              <p className="text-[10px] text-zinc-300 leading-relaxed mb-3">
                Target any rival by their Instagram handle. Generates a one-click challenge wager link.
              </p>

              <div className="space-y-3">
                <div>
                  <label className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest block mb-1">
                    TARGET INSTAGRAM @HANDLE
                  </label>
                  <input
                    type="text"
                    value={igHandle}
                    onChange={(e) => setIgHandle(e.target.value)}
                    placeholder="@rival_username"
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-white/20 text-white font-mono text-xs focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div>
                  <label className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest block mb-1">
                    TOKEN WAGER: {wagerAmount.toLocaleString()} 🪙
                  </label>
                  <input
                    type="range"
                    min={100}
                    max={10000}
                    step={100}
                    value={wagerAmount}
                    onChange={(e) => setWagerAmount(Number(e.target.value))}
                    className="w-full accent-rose-500"
                  />
                </div>

                <button
                  onClick={handleSendInstagramWarrant}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-500 text-white font-black text-xs uppercase shadow-[0_0_20px_rgba(255,0,85,0.6)] active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Instagram className="w-4 h-4" />
                  <span>COPY INSTAGRAM WARRANT LINK</span>
                </button>
              </div>
            </GlassCard>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default ClanPvpPanel;
