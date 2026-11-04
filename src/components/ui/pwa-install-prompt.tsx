"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Smartphone, X, Sparkles, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";

export function PWAInstallPrompt() {
  const { play } = useSfx();
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if already installed or dismissed
    if (typeof window !== "undefined") {
      const isStandalone = window.matchMedia("(display-mode: standalone)").matches || (window.navigator as any).standalone;
      const dismissed = localStorage.getItem("pwa_prompt_dismissed");
      if (isStandalone) {
        setIsInstalled(true);
        return;
      }
      if (dismissed) return;

      const handleBeforeInstall = (e: Event) => {
        e.preventDefault();
        setDeferredPrompt(e);
        setShowPrompt(true);
      };

      window.addEventListener("beforeinstallprompt", handleBeforeInstall);
      return () => window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
    }
  }, []);

  const handleInstall = async () => {
    play("click");
    triggerHaptic("heavy");

    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        play("win");
        triggerHaptic("win");
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
      setShowPrompt(false);
    } else {
      // Fallback instructions
      alert("Tap your browser menu (Share or 3 Dots) and select 'Add to Home Screen'!");
    }
  };

  const handleDismiss = () => {
    play("off");
    triggerHaptic("tap");
    setShowPrompt(false);
    if (typeof window !== "undefined") {
      localStorage.setItem("pwa_prompt_dismissed", "true");
    }
  };

  if (isInstalled || !showPrompt) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-16 sm:bottom-6 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-[200] bg-[#0C1017]/98 border-2 border-[#00F0FF]/40 p-4 shadow-[0_0_40px_rgba(0,240,255,0.25)] backdrop-blur-2xl [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,16px_100%,0_calc(100%-16px))]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#131923] border border-[#00F0FF]/40 flex items-center justify-center text-[#00F0FF] shrink-0 shadow-[0_0_15px_rgba(0,240,255,0.3)]">
              <Smartphone size={22} />
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[9px] font-mono font-bold uppercase text-[#00F0FF] tracking-widest px-1.5 py-0.5 bg-[#00F0FF]/15 border border-[#00F0FF]/30">
                  NATIVE APP DISPATCH
                </span>
              </div>
              <h4 className="text-xs font-black text-white uppercase tracking-wide font-orbitron">
                ADD TO HOME SCREEN
              </h4>
              <p className="text-[10px] font-mono text-[#94a3b8] mt-0.5">
                Install Famous Society for 1-tap full-screen gameplay & 0% app store fees.
              </p>
            </div>
          </div>

          <button
            onClick={handleDismiss}
            className="text-[#94a3b8] hover:text-white transition-colors p-1 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/10">
          <Button
            onClick={handleInstall}
            className="flex-1 bg-[#00F0FF] hover:bg-[#38bdf8] text-[#070A10] font-black text-xs uppercase tracking-widest h-9 rounded-none font-orbitron cursor-pointer flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,240,255,0.3)]"
          >
            <Download size={14} /> INSTALL APP (FREE)
          </Button>

          <Button
            variant="ghost"
            onClick={handleDismiss}
            className="text-[#94a3b8] hover:text-white font-mono text-[10px] uppercase h-9 px-3 rounded-none"
          >
            LATER
          </Button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
