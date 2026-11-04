"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, UserPlus, Copy, Check, Send, X, Shield, 
  Gamepad2, Search, Sparkles, Crown 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/context/auth-context";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { getRankFromMmr } from "@/lib/mmr-system";

interface FriendsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MOCK_FRIENDS = [
  { id: "op_99", username: "Vikrant_Don", mmr: 2450, isOnline: true, avatar: "/agents/agent (1).jpg", status: "In Live Arena" },
  { id: "op_42", username: "Naina_Queen", mmr: 4800, isOnline: true, avatar: "/avatars/assassin_1.jpg", status: "In Apex Raid Lobby" },
  { id: "op_15", username: "Rawat_Enforcer", mmr: 1850, isOnline: false, avatar: "/agents/agent (11).jpg", status: "Offline (2h ago)" },
  { id: "op_07", username: "Srinivas_Tech", mmr: 3200, isOnline: true, avatar: "/agents/agent (31).jpg", status: "In Domain Purge Arena" },
];

export function FriendsModal({ isOpen, onClose }: FriendsModalProps) {
  const { play } = useSfx();
  const { userData } = useAuth() as any;
  const [copied, setCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [friendsList, setFriendsList] = useState(MOCK_FRIENDS);

  if (!isOpen) return null;

  const myPlayerId = userData?.uid?.slice(0, 8).toUpperCase() || "SYNDICATE_BOSS";
  const myMmr = userData?.stats?.mmr || 1450;
  const myRank = getRankFromMmr(myMmr);

  const handleCopyId = () => {
    play("click");
    triggerHaptic("tap");
    navigator.clipboard.writeText(myPlayerId);
    setCopied(true);
    toast.success("PLAYER ID COPIED", { description: `${myPlayerId} copied to clipboard.` });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInviteFriend = (friendName: string) => {
    play("click");
    triggerHaptic("heavy");
    toast.success(`INVITE DISPATCHED TO @${friendName}!`, {
      description: "Match table invite sent to their terminal.",
    });
  };

  const handleAddFriend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    play("click");
    triggerHaptic("win");
    setFriendsList([
      {
        id: `op_${Date.now()}`,
        username: searchQuery.trim().replace("@", ""),
        mmr: 1200,
        isOnline: true,
        avatar: "/agents/agent (5).jpg",
        status: "Operative Crew Member",
      },
      ...friendsList,
    ]);
    toast.success(`ADDED @${searchQuery} TO CREW!`);
    setSearchQuery("");
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[300] bg-[#070A10]/96 backdrop-blur-2xl flex items-center justify-center p-4 font-sans text-white select-none">
        
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-lg bg-[#0C1017]/98 border-2 border-[#00F0FF]/40 p-6 backdrop-blur-xl shadow-2xl [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,20px_100%,0_calc(100%-20px))]"
        >
          {/* HEADER */}
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#131923] border border-[#00F0FF]/40 flex items-center justify-center text-[#00F0FF] [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]">
                <Users size={20} />
              </div>
              <div>
                <div className="text-[9px] font-mono text-[#00F0FF] tracking-[0.3em] uppercase">SYNDICATE CREW & FRIENDS</div>
                <h3 className="text-base font-black uppercase text-white font-orbitron">
                  OPERATIVE NETWORK
                </h3>
              </div>
            </div>

            <button onClick={onClose} className="text-[#94a3b8] hover:text-white p-1 cursor-pointer">
              <X size={18} />
            </button>
          </div>

          {/* MY RANK BADGE CARD */}
          <div className="bg-[#131923]/90 border border-[#00F0FF]/30 p-3.5 mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-2xl">{myRank.icon}</div>
              <div>
                <div className="text-xs font-black text-white font-orbitron uppercase flex items-center gap-1.5">
                  <span style={{ color: myRank.badgeColor }}>{myRank.name}</span>
                  <span className="text-[10px] font-mono text-neutral-400">({myMmr} MMR)</span>
                </div>
                <div className="text-[9px] font-mono text-[#94a3b8] mt-0.5">
                  ID: <span className="text-white font-bold">{myPlayerId}</span>
                </div>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyId}
              className="h-8 text-[10px] font-mono border-[#00F0FF]/30 text-[#00F0FF] hover:bg-[#00F0FF]/10"
            >
              {copied ? <Check size={12} className="mr-1 text-emerald-400" /> : <Copy size={12} className="mr-1" />}
              {copied ? "COPIED" : "COPY ID"}
            </Button>
          </div>

          {/* SEARCH & ADD FRIEND FORM */}
          <form onSubmit={handleAddFriend} className="flex gap-2 mb-4">
            <div className="relative flex-1">
              <Search size={14} className="absolute left-3 top-3 text-[#94a3b8]" />
              <input
                type="text"
                placeholder="Enter Operative Username / ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#131923] border border-[#00F0FF]/20 pl-9 pr-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#00F0FF]"
              />
            </div>
            <Button type="submit" className="bg-[#00F0FF] hover:bg-[#38bdf8] text-[#070A10] font-black text-xs uppercase px-4">
              <UserPlus size={14} className="mr-1" /> ADD
            </Button>
          </form>

          {/* FRIENDS LIST */}
          <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
            {friendsList.map((friend) => {
              const friendRank = getRankFromMmr(friend.mmr);
              return (
                <div
                  key={friend.id}
                  className="bg-[#131923]/60 border border-[#00F0FF]/15 p-3 flex items-center justify-between hover:border-[#00F0FF]/40 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative w-9 h-9 rounded-md overflow-hidden border border-[#00F0FF]/30 bg-[#070A10]">
                      <img src={friend.avatar} alt={friend.username} className="w-full h-full object-cover" />
                      <div
                        className={`absolute bottom-0.5 right-0.5 w-2 h-2 rounded-full border border-black ${
                          friend.isOnline ? "bg-emerald-400 shadow-[0_0_6px_#34d399]" : "bg-neutral-600"
                        }`}
                      />
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-white font-orbitron">{friend.username}</span>
                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded" style={{ background: friendRank.badgeColor + "20", color: friendRank.badgeColor }}>
                          {friendRank.icon} {friendRank.name}
                        </span>
                      </div>
                      <div className="text-[9px] font-mono text-[#94a3b8] mt-0.5">{friend.status}</div>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    onClick={() => handleInviteFriend(friend.username)}
                    className="h-8 bg-[#00F0FF]/15 hover:bg-[#00F0FF] text-[#00F0FF] hover:text-[#070A10] border border-[#00F0FF]/30 font-black text-[10px] uppercase font-mono"
                  >
                    <Send size={11} className="mr-1" /> INVITE
                  </Button>
                </div>
              );
            })}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
