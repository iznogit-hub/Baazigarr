"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/context/auth-context";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { audioDirector } from "@/lib/audio-director";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { HackerText } from "@/components/ui/hacker-text";
import { Loader2, Coins, Swords } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface TrojanAuthModalProps {
  onBypassComplete: () => void;
}

export const TrojanAuthModal = ({ onBypassComplete }: TrojanAuthModalProps) => {
  const { userData, isGuest } = useAuth() as any;
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleInfiltration = async () => {
    setIsDecrypting(true);

    try {
      if (audioDirector && typeof audioDirector.unlockAudioContext === "function") {
        await audioDirector.unlockAudioContext();
        audioDirector.playAmbient("lobby_theme");
      }

      setTimeout(() => {
        onBypassComplete();
      }, 800);
    } catch (error) {
      console.error("Transmission Intercepted - Audio Context Failed:", error);
      setIsDecrypting(false);
      onBypassComplete();
    }
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    toast.loading("Establishing secure connection...", { id: "google-auth" });

    try {
      if (audioDirector && typeof audioDirector.unlockAudioContext === "function") {
        await audioDirector.unlockAudioContext();
        audioDirector.playAmbient("lobby_theme");
      }
      await signInWithPopup(auth, googleProvider);
      toast.success("Access Granted!", {
        id: "google-auth",
        description: "Identity secured in the Syndicate.",
      });
      setGoogleLoading(false);
      onBypassComplete();
    } catch (error: any) {
      console.error("GOOGLE_AUTH_ERROR:", error.code, error.message);
      toast.error("Access Denied", {
        id: "google-auth",
        description: "Authentication failed. Please try again.",
      });
      setGoogleLoading(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={() => {}}>
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-md bg-neutral-950 border-[#ffb185]/40 shadow-[0_0_50px_rgba(255,177,133,0.18)]"
      >
        <DialogHeader className="flex flex-col items-center text-center space-y-3 pt-6">
          <div className="flex flex-col items-center space-y-1 mb-2">
            <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-[0.3em]">
              Identity Status
            </span>
            <span className="text-xl text-[#ffb185] font-mono font-black tracking-widest uppercase">
              <HackerText text={userData?.username || "GHOST_OPERATIVE"} />
            </span>
            <span className="text-xs text-[#ff7a59] font-mono font-bold flex items-center gap-1 mt-1">
              <Coins size={14} /> + {userData?.wallet?.popCoins || 500} Free Tokens
              Secured
            </span>
          </div>

          <DialogTitle className="text-white text-lg font-black uppercase tracking-wider">
            Welcome to the Arena
          </DialogTitle>
          <DialogDescription className="text-neutral-400 text-xs leading-relaxed px-4">
            Sign up free for <span className="text-white font-bold">100+ tokens</span> to
            get started. Defeat your AI agent opponent in any game protocol to secure up
            to <span className="text-[#ffb185] font-bold">1,000 tokens</span>!
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 mb-4 px-6 flex flex-col gap-3">
          {isGuest && (
            <button
              onClick={handleGoogleLogin}
              disabled={googleLoading || isDecrypting}
              className={cn(
                "w-full h-12 font-black uppercase tracking-widest rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-lg border text-xs",
                googleLoading
                  ? "bg-neutral-800 border-neutral-700 text-neutral-500 cursor-not-allowed"
                  : "bg-white/5 hover:bg-white/10 border-white/10 text-white hover:shadow-[0_0_20px_rgba(255,177,133,0.15)]"
              )}
            >
              {googleLoading ? (
                <Loader2 className="animate-spin w-4 h-4 text-neutral-500" />
              ) : (
                <>
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                  Sign in with Google
                </>
              )}
            </button>
          )}

          <Button
            size="lg"
            onClick={handleInfiltration}
            disabled={isDecrypting || googleLoading}
            className="w-full bg-gradient-to-r from-[#ff8c5a] to-[#ff7a59] hover:from-[#ffb185] hover:to-[#ff8c5a] text-[#1a0d06] font-black uppercase tracking-widest h-12 text-xs flex items-center justify-center gap-2 shadow-[0_0_18px_rgba(255,140,90,0.4)] rounded-xl transition-all duration-300"
          >
            {isDecrypting ? (
              "DECRYPTING..."
            ) : (
              <>
                <Swords size={16} /> TAP TO ENTER ARENA
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};