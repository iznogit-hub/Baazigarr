"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Video, Gift, Check, Coins, Flame, Gem } from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export interface MailMessage {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  rewardText: string;
  expiresIn: string;
  isAdRequired?: boolean;
  isClaimed: boolean;
}

const INITIAL_MAILS: MailMessage[] = [
  {
    id: "mail_1",
    title: "You received a gift.",
    subtitle: "You can claim it after watching a sponsored broadcast.",
    icon: "🎁",
    rewardText: "+100 💎 Cache",
    expiresIn: "7d left",
    isAdRequired: true,
    isClaimed: false,
  },
  {
    id: "mail_2",
    title: "You received a login reward.",
    subtitle: "Thanks for joining us! Exorcist agency initial grant.",
    icon: "🪙",
    rewardText: "+300 PopCoins",
    expiresIn: "6d left",
    isClaimed: false,
  },
  {
    id: "mail_3",
    title: "Thanks so much for joining us again!",
    subtitle: "You received a welcome back gift. Special grade armaments.",
    icon: "🔫",
    rewardText: "+10 Demon Bullets",
    expiresIn: "6d left",
    isClaimed: false,
  },
  {
    id: "mail_4",
    title: "Syndicate Maintenance Compensation",
    subtitle: "Server optimization complete. 120 FPS high fidelity enabled.",
    icon: "🔩",
    rewardText: "+5 Eridium Parts",
    expiresIn: "5d left",
    isClaimed: false,
  },
];

interface InboxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InboxModal({ isOpen, onClose }: InboxModalProps) {
  const { play } = useSfx();
  const [mails, setMails] = useState<MailMessage[]>(INITIAL_MAILS);

  if (!isOpen) return null;

  const handleClaimMail = (mail: MailMessage) => {
    if (mail.isClaimed) return;
    triggerHaptic("win");
    play("win");
    setMails(prev => prev.map(m => m.id === mail.id ? { ...m, isClaimed: true } : m));
    toast.success(`CLAIMED: ${mail.rewardText}! 📬`, {
      description: mail.title,
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-5 select-none font-mono"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl max-h-[85vh] bg-[#0c1017] border-2 border-slate-700 rounded-2xl flex flex-col overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)] p-5 sm:p-7"
          style={{
            clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))",
          }}
        >
          {/* Header */}
          <div className="w-full flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-base sm:text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
                <Mail className="w-5 h-5 text-[#00F0FF]" />
                <span>INBOX // AGENCY DISPATCH</span>
              </h2>
              <div className="text-[11px] text-slate-400">
                Up to 100 gifts can be stored for 7 days.
              </div>
            </div>

            <button
              onClick={() => {
                play("click");
                onClose();
              }}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mail List */}
          <div className="my-4 overflow-y-auto space-y-3 flex-1">
            {mails.map((mail) => (
              <div
                key={mail.id}
                className={cn(
                  "p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all",
                  mail.isClaimed
                    ? "bg-slate-900/40 border-slate-800/60 opacity-50"
                    : mail.isAdRequired
                    ? "bg-purple-950/20 border-purple-500/40"
                    : "bg-slate-900/80 border-slate-700"
                )}
              >
                {/* Left: Icon & Description */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-black/60 border border-slate-700 flex items-center justify-center text-xl shrink-0">
                    {mail.icon}
                  </div>
                  <div>
                    <div className="text-xs font-black text-white uppercase">
                      {mail.title}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {mail.subtitle}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-mono text-[#FCEE0A] font-bold">
                        {mail.rewardText}
                      </span>
                      <span className="text-[9px] text-slate-500">
                        • {mail.expiresIn}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Claim Button */}
                <button
                  disabled={mail.isClaimed}
                  onClick={() => handleClaimMail(mail)}
                  className={cn(
                    "px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shrink-0",
                    mail.isClaimed
                      ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                      : mail.isAdRequired
                      ? "bg-gradient-to-r from-amber-500 to-[#FCEE0A] text-black shadow hover:brightness-110 active:scale-95"
                      : "bg-[#00F0FF] text-black shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:brightness-110 active:scale-95"
                  )}
                >
                  {mail.isAdRequired && !mail.isClaimed && <Video className="w-3.5 h-3.5" />}
                  <span>{mail.isClaimed ? "CLAIMED ✓" : "CLAIM"}</span>
                </button>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="w-full flex items-center justify-between pt-4 border-t border-slate-800 text-xs text-slate-400">
            <span>UNCLAIMED MESSAGES: {mails.filter(m => !m.isClaimed).length}</span>
            <button
              onClick={() => {
                triggerHaptic("win");
                play("win");
                setMails(prev => prev.map(m => ({ ...m, isClaimed: true })));
                toast.success("ALL GIFTS CLAIMED! 📬✨");
              }}
              className="text-[#00F0FF] hover:underline font-bold"
            >
              CLAIM ALL
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
