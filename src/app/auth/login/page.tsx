"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { Loader2, BookOpen } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/lib/context/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth(); 
  const [googleLoading, setGoogleLoading] = useState(false);

  // Automatically redirect once Firebase fully synchronizes the user
  useEffect(() => {
    if (!authLoading && user) {
      router.replace("/dashboard");
    }
  }, [user, authLoading, router]);

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    toast.loading("Signing you in...", { id: "google-auth" });
    
    try {
      await signInWithPopup(auth, googleProvider);
      toast.success("Successfully signed in!", { id: "google-auth", description: "Redirecting to your dashboard." });
      // The useEffect above will handle the redirect smoothly once data arrives
    } catch (error: any) {
      console.error("GOOGLE_AUTH_ERROR:", error.code, error.message);
      toast.error("Sign-in failed", { id: "google-auth", description: "Please try again." });
      setGoogleLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white p-8 sm:p-10 border border-slate-200 rounded-3xl shadow-xl flex flex-col justify-center relative z-10 transition-all duration-300">
      
      {/* Loading State during sync or redirect */}
      {(authLoading || user) ? (
        <div className="flex flex-col items-center justify-center py-8 animate-in fade-in duration-300">
          <Loader2 className="animate-spin text-blue-600 w-12 h-12 mb-4" />
          <h2 className="text-xl font-bold text-slate-800 mb-1">Authenticating</h2>
          <p className="text-sm text-slate-500">Preparing your dashboard...</p>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in duration-500">
          
          {/* Header */}
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
              <BookOpen className="h-8 w-8 text-blue-600" />
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2 tracking-tight">
              Welcome Back
            </h1>
            
            <p className="text-sm text-slate-500 leading-relaxed max-w-sm mx-auto">
              Sign in to access your learning modules, track your progress, and earn reward points.
            </p>
          </div>

          {/* Google Auth Button */}
          <button
            onClick={handleGoogleLogin}
            disabled={googleLoading}
            className="w-full h-14 bg-white border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 hover:border-slate-400 disabled:opacity-50 transition-all rounded-xl flex items-center justify-center gap-3 shadow-sm"
          >
            {googleLoading ? (
              <Loader2 className="animate-spin w-5 h-5 text-slate-500" />
            ) : (
              <>
                {/* Standard Google "G" Logo SVG */}
                <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </>
            )}
          </button>
          
          <p className="text-xs text-slate-400 text-center mt-6">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      )}
    </div>
  );
}