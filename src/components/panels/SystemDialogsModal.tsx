"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WifiOff, Star, Sparkles, Tv, ShieldAlert, Download, X } from "lucide-react";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";

export type SystemDialogType = "EULA" | "REMOVE_ADS" | "RATE_APP" | "UPDATE_APP" | "NETWORK_ERROR";

interface SystemDialogsModalProps {
  dialogType: SystemDialogType | null;
  onClose: () => void;
  onConfirm?: () => void;
}

export function SystemDialogsModal({
  dialogType,
  onClose,
  onConfirm,
}: SystemDialogsModalProps) {
  const { play } = useSfx();

  if (!dialogType) return null;

  const handleConfirmAction = () => {
    triggerHaptic("win");
    play("win");
    if (onConfirm) onConfirm();
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 select-none font-mono"
      >
        <motion.div
          initial={{ scale: 0.9, y: 15 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 15 }}
          className="relative w-full max-w-md bg-[#0c1017] border-2 border-slate-700 rounded-2xl flex flex-col items-center p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.9)]"
          style={{
            clipPath: "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))",
          }}
        >
          {/* =========================================================================
              1. EULA & TERMS MODAL (b6567d11)
              ========================================================================= */}
          {dialogType === "EULA" && (
            <>
              <div className="w-12 h-12 rounded-xl bg-[#00F0FF]/15 border border-[#00F0FF] flex items-center justify-center text-[#00F0FF] mb-3">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black text-white uppercase mb-2">
                AGREE TO GAME EULA
              </h3>
              <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                Touch Ok button to agree to our EULA and Privacy Protection Policy.
              </p>
              <div className="grid grid-cols-2 gap-3 w-full">
                <button
                  onClick={() => toast.info("TERMS OF SERVICE", { description: "Agency Operating Protocols: v2.4.0" })}
                  className="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase border border-slate-600 transition-colors"
                >
                  TERMS OF SERVICE
                </button>
                <button
                  onClick={handleConfirmAction}
                  className="py-2.5 rounded-xl bg-[#00F0FF] hover:bg-cyan-400 text-black font-black text-xs uppercase shadow transition-all active:scale-95"
                >
                  OK
                </button>
              </div>
            </>
          )}

          {/* =========================================================================
              2. REMOVE ADS DIALOG (2120b1ee)
              ========================================================================= */}
          {dialogType === "REMOVE_ADS" && (
            <>
              <div className="text-5xl mb-3 filter drop-shadow">📺🚫</div>
              <h3 className="text-base font-black text-white uppercase mb-2">
                DO YOU WANT TO REMOVE ADS?
              </h3>
              <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                Enjoy seamless fighting action with instant double rewards and zero sponsored broadcasts.
              </p>
              <div className="grid grid-cols-2 gap-3 w-full">
                <button
                  onClick={onClose}
                  className="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase border border-slate-600 transition-colors"
                >
                  LATER
                </button>
                <button
                  onClick={handleConfirmAction}
                  className="py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-black font-black text-xs uppercase shadow hover:brightness-110 active:scale-95 transition-all"
                >
                  USD 4.99
                </button>
              </div>
            </>
          )}

          {/* =========================================================================
              3. 5-STAR RATING DIALOG (44e4a6f1)
              ========================================================================= */}
          {dialogType === "RATE_APP" && (
            <>
              <div className="text-xs font-bold text-[#00F0FF] uppercase mb-1">
                HAVE YOU ENJOYED MY DEMON IDOL?
              </div>
              <h3 className="text-base font-black text-white uppercase mb-3">
                LEAVE 5 STAR RATINGS IN THE APP STORE!
              </h3>
              <div className="flex items-center justify-center gap-2 my-2 mb-6">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-8 h-8 text-amber-400 fill-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.6)]" />
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 w-full">
                <button
                  onClick={onClose}
                  className="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase border border-slate-600 transition-colors"
                >
                  MAYBE
                </button>
                <button
                  onClick={handleConfirmAction}
                  className="py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#FCEE0A] text-black font-black text-xs uppercase shadow hover:brightness-110 active:scale-95 transition-all"
                >
                  RATE ★★★★★
                </button>
              </div>
            </>
          )}

          {/* =========================================================================
              4. APP UPDATE DETECTED (c6722747)
              ========================================================================= */}
          {dialogType === "UPDATE_APP" && (
            <>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-400 flex items-center justify-center text-emerald-400 mb-3">
                <Download className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black text-white uppercase mb-2">
                UPDATE AVAILABLE
              </h3>
              <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                New version of app detected. Will you update now?
              </p>
              <div className="grid grid-cols-2 gap-3 w-full">
                <button
                  onClick={onClose}
                  className="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase border border-slate-600 transition-colors"
                >
                  LATER
                </button>
                <button
                  onClick={handleConfirmAction}
                  className="py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase shadow hover:brightness-110 active:scale-95 transition-all"
                >
                  UPDATE
                </button>
              </div>
            </>
          )}

          {/* =========================================================================
              5. NETWORK CONNECTION FAILED (fcd091f4)
              ========================================================================= */}
          {dialogType === "NETWORK_ERROR" && (
            <>
              <div className="w-14 h-14 rounded-full bg-rose-500/20 border-2 border-rose-500 flex items-center justify-center text-rose-500 mb-3 animate-pulse">
                <WifiOff className="w-7 h-7" />
              </div>
              <h3 className="text-base font-black text-rose-400 uppercase mb-2">
                NETWORK CONNECTION FAILED.
              </h3>
              <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                Please check your cellular or Wi-Fi connection and retry.
              </p>
              <button
                onClick={onClose}
                className="w-full py-2.5 rounded-xl bg-[#00F0FF] hover:bg-cyan-400 text-black font-black text-xs uppercase shadow transition-all active:scale-95"
              >
                OK
              </button>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
