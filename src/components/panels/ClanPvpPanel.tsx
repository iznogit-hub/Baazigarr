"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Radio, Swords, Users, Copy, Instagram, ShieldCheck, Zap, Coins } from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { useGameStore } from "@/store/gameStore";
import { cn } from "@/lib/utils";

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
    const code = `PACT-${Math.floor(1000 + Math.random() * 9000)}`;
    setCreatedRoomCode(code);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code);
    }
    toast.success("OCCULT PACT ROOM CREATED!", {
      description: `Code: ${code} copied! Share with your rival.`,
    });
  };

  const handleJoinRoom = async () => {
    if (!joinCodeInput.trim()) {
      toast.error("ENTER A VALID ROOM CODE");
      return;
    }
    triggerHaptic("heavy");
    play("click");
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
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(warrantUrl);
    }
    toast.success(`WARRANT ISSUED FOR @${igHandle.replace("@", "")}! 📸`, {
      description: "Direct match wager link copied! Send via Instagram DM.",
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 select-none font-mono"
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          className="relative w-full max-w-5xl h-[94vh] max-h-[860px] bg-[#0c1017] border-2 border-slate-700 rounded-2xl flex flex-col overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)]"
          style={{
            clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))",
          }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-[#131923] border-b border-slate-800">
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  play("click");
                  onClose();
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-600 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">RETURN</span>
              </button>
              <div>
                <h2 className="text-sm sm:text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
                  <Radio className="w-4 h-4 text-purple-400" />
                  <span>CLAN & PVP NETWORK</span>
                  <span className="text-slate-500">//</span>
                  <span className="text-purple-400">3V3 PACT MATCHMAKING</span>
                </h2>
                <div className="text-[10px] text-slate-400">
                  CHALLENGE RIVALS DIRECTLY OR ISSUE PUBLIC INSTAGRAM DM WARRANTS
                </div>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-1.5 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => {
                  play("click");
                  setActiveTab("ROOM");
                }}
                className={cn(
                  "px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition-all",
                  activeTab === "ROOM" ? "bg-purple-600 text-white shadow" : "text-slate-400 hover:text-white"
                )}
              >
                ROOM PACT
              </button>
              <button
                onClick={() => {
                  play("click");
                  setActiveTab("INSTAGRAM");
                }}
                className={cn(
                  "px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider transition-all",
                  activeTab === "INSTAGRAM" ? "bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow" : "text-slate-400 hover:text-white"
                )}
              >
                INSTAGRAM WARRANT
              </button>
            </div>
          </div>

          {/* Main Body */}
          <div className="flex-1 p-5 sm:p-7 overflow-y-auto max-w-3xl mx-auto w-full">
            {activeTab === "ROOM" ? (
              <div className="space-y-6">
                {/* Host a Room */}
                <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-black text-white uppercase">HOST OCCULT PACT ROOM</h3>
                      <p className="text-xs text-slate-400 mt-0.5">Generate a private match code and invite a friend.</p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase border border-emerald-500/30">
                      LIVE SERVER READY
                    </span>
                  </div>

                  <button
                    onClick={handleCreateRoom}
                    className="w-full py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-black text-xs uppercase tracking-widest shadow hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    <Zap className="w-4 h-4" />
                    <span>CREATE PACT ROOM</span>
                  </button>

                  {createdRoomCode && (
                    <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/50 flex items-center justify-between">
                      <div className="text-xs font-mono font-bold text-purple-300">
                        ROOM CODE: <span className="text-white font-black text-base ml-1">{createdRoomCode}</span>
                      </div>
                      <button
                        onClick={() => {
                          if (navigator.clipboard) navigator.clipboard.writeText(createdRoomCode);
                          toast.success("CODE COPIED!");
                        }}
                        className="px-3 py-1 rounded-lg bg-purple-600 text-white text-xs font-bold flex items-center gap-1"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>COPY</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Join a Room */}
                <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-700 space-y-3">
                  <h3 className="text-sm font-black text-white uppercase">JOIN EXISTING ROOM</h3>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="ENTER ROOM CODE (E.G. PACT-4921)"
                      value={joinCodeInput}
                      onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
                      className="flex-1 bg-black/70 border border-slate-700 rounded-xl px-4 py-3 text-xs font-mono text-white uppercase focus:outline-none focus:border-purple-500"
                    />
                    <button
                      onClick={handleJoinRoom}
                      className="px-6 py-3 rounded-xl bg-[#00F0FF] text-black font-black text-xs uppercase shadow hover:brightness-110 active:scale-95 transition-all"
                    >
                      CONNECT
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-700 space-y-4">
                  <div>
                    <h3 className="text-sm font-black text-white uppercase flex items-center gap-2">
                      <Instagram className="w-4 h-4 text-rose-400" />
                      <span>INSTAGRAM DIRECT CHALLENGE WARRANT</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Issue a viral challenge link to any creator or player on Instagram.
                    </p>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase">TARGET USERNAME</label>
                    <input
                      type="text"
                      placeholder="@rival_exorcist"
                      value={igHandle}
                      onChange={(e) => setIgHandle(e.target.value)}
                      className="w-full bg-black/70 border border-slate-700 rounded-xl px-4 py-3 text-xs font-mono text-white mt-1 focus:outline-none focus:border-rose-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
                      <span>WAGER AMOUNT</span>
                      <span className="text-[#FCEE0A] font-black">{wagerAmount} 🪙</span>
                    </div>
                    <div className="flex gap-2 mt-1">
                      {[100, 500, 1000, 5000].map((amt) => (
                        <button
                          key={amt}
                          onClick={() => setWagerAmount(amt)}
                          className={cn(
                            "flex-1 py-1.5 rounded-lg text-xs font-mono font-bold border transition-all",
                            wagerAmount === amt
                              ? "bg-[#FCEE0A] text-black border-[#FCEE0A]"
                              : "bg-slate-800 border-slate-700 text-slate-400"
                          )}
                        >
                          {amt} 🪙
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleSendInstagramWarrant}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-white font-black text-xs uppercase tracking-widest shadow hover:brightness-110 active:scale-95 transition-all"
                  >
                    GENERATE & COPY INSTAGRAM WARRANT 📸
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
