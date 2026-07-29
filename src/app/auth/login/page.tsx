"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { Loader2, Crown, Spade } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/lib/context/auth-context";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth(); 
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && user) {
      router.replace("/dashboard");
    }
  }, [user, authLoading, router]);

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    toast.loading("Establishing secure connection...", { id: "google-auth" });
    
    try {
      await signInWithPopup(auth, googleProvider);
      toast.success("Access Granted!", { id: "google-auth", description: "Routing to the Syndicate Lobby." });
    } catch (error: any) {
      console.error("GOOGLE_AUTH_ERROR:", error.code, error.message);
      toast.error("Access Denied", { id: "google-auth", description: "Authentication failed. Please try again." });
      setGoogleLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-neutral-900/60 backdrop-blur-xl border border-neutral-800 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col justify-center relative z-10 transition-all duration-300 overflow-hidden">
      
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-cyan-600/20 blur-[60px] pointer-events-none" />

      <div className="p-8 sm:p-10 relative z-10">
        {(authLoading || user) ? (
          <div className="flex flex-col items-center justify-center py-8 animate-in fade-in duration-300">
            <Loader2 className="animate-spin text-cyan-500 w-12 h-12 mb-4" />
            <h2 className="text-xl font-black text-white mb-1 uppercase tracking-tight">Decrypting Profile</h2>
            <p className="text-sm font-bold text-neutral-500 uppercase tracking-widest">Preparing the Lobby...</p>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in duration-500">
            
            <div className="text-center">
              <div className="w-16 h-16 bg-neutral-950 border border-neutral-800 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner relative">
                <Crown className="h-8 w-8 text-yellow-400 drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                <div className="absolute -bottom-2 -right-2 bg-cyan-500/20 border border-cyan-500/50 rounded-full p-1.5 backdrop-blur-sm">
                  <Spade size={14} className="text-cyan-400" />
                </div>
              </div>
              
              <h1 className="text-3xl font-black text-white mb-2 uppercase tracking-tight">
                Enter Famous Society
              </h1>
              
              <p className="text-sm font-medium text-neutral-400 leading-relaxed max-w-sm mx-auto">
                Authenticate to enter the arena, crush AI Bosses, and stack your PopCoins. Zero downloads required.
              </p>
            </div>

            <button
              onClick={handleGoogleLogin}
              disabled={googleLoading}
              className={cn(
                "w-full h-14 font-black uppercase tracking-widest rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-lg border",
                googleLoading 
                  ? "bg-neutral-800 border-neutral-700 text-neutral-500 cursor-not-allowed" 
                  : "bg-white/5 hover:bg-white/10 border-white/10 text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
              )}
            >
              {googleLoading ? (
                <Loader2 className="animate-spin w-5 h-5 text-neutral-500" />
              ) : (
                <>
                  <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Connect via Google
                </>
              )}
            </button>
            
            <p className="text-xs font-bold text-neutral-600 text-center mt-6 uppercase tracking-wider">
              By connecting, you agree to the Syndicate Rules.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}