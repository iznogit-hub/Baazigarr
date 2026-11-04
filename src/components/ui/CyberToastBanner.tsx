"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type CyberAlertType = "error" | "info" | "reward";

export interface CyberAlertItem {
  id: string;
  type: CyberAlertType;
  message: string;
}

// Global dispatch helper callable anywhere in client components
export function showCyberAlert(type: CyberAlertType, message: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("cyber-alert", {
        detail: { type, message, id: Math.random().toString() },
      })
    );
  }
}

export function CyberToastBanner() {
  const [alerts, setAlerts] = useState<CyberAlertItem[]>([]);

  useEffect(() => {
    const handleAlert = (e: Event) => {
      const customEvent = e as CustomEvent<CyberAlertItem>;
      if (!customEvent.detail) return;

      const newItem = customEvent.detail;
      setAlerts((prev) => [...prev.slice(-2), newItem]);

      // Auto dismiss after 2.6s
      setTimeout(() => {
        setAlerts((prev) => prev.filter((a) => a.id !== newItem.id));
      }, 2600);
    };

    window.addEventListener("cyber-alert", handleAlert);
    return () => window.removeEventListener("cyber-alert", handleAlert);
  }, []);

  if (alerts.length === 0) return null;

  return (
    <div className="fixed inset-x-0 top-1/3 z-50 pointer-events-none flex flex-col items-center gap-3 px-4 select-none font-mono">
      <AnimatePresence>
        {alerts.map((alert) => {
          const isError = alert.type === "error";
          const isInfo = alert.type === "info";
          const isReward = alert.type === "reward";

          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.2 }}
              className="relative flex flex-col items-center w-full max-w-lg"
            >
              {/* TOP NEON HORIZONTAL ACCENT LINE */}
              <div
                className={`w-full max-w-md h-[1.5px] ${
                  isError
                    ? "bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_12px_#EF4444]"
                    : isInfo
                    ? "bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent shadow-[0_0_12px_#00F0FF]"
                    : "bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_12px_#F59E0B]"
                }`}
              />

              {/* CENTER CYBER PILL (MATCHING SCREENSHOT bdae1a2f) */}
              <div
                className={`w-full max-w-md py-3 px-6 my-0.5 text-center backdrop-blur-md border-y transition-all ${
                  isError
                    ? "bg-gradient-to-r from-red-950/80 via-red-900/90 to-red-950/80 border-red-500/50 text-red-200 shadow-[0_0_25px_rgba(239,68,68,0.4)]"
                    : isInfo
                    ? "bg-gradient-to-r from-blue-950/80 via-blue-900/90 to-blue-950/80 border-cyan-500/50 text-cyan-200 shadow-[0_0_25px_rgba(0,240,255,0.4)]"
                    : "bg-gradient-to-r from-amber-950/80 via-amber-900/90 to-amber-950/80 border-amber-500/50 text-amber-200 shadow-[0_0_25px_rgba(245,158,11,0.4)]"
                }`}
              >
                <span className="text-sm sm:text-base font-black font-orbitron tracking-wider drop-shadow">
                  {alert.message}
                </span>
              </div>

              {/* BOTTOM NEON HORIZONTAL ACCENT LINE */}
              <div
                className={`w-full max-w-md h-[1.5px] ${
                  isError
                    ? "bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_12px_#EF4444]"
                    : isInfo
                    ? "bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent shadow-[0_0_12px_#00F0FF]"
                    : "bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_12px_#F59E0B]"
                }`}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
