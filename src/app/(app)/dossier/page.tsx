"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/lib/context/auth-context";
import {
  ArrowLeft, LogOut, User, Award, ShieldCheck,
  Instagram, CheckCircle2, AlertCircle, Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TransitionLink } from "@/components/ui/transition-link";

export default function ProfileInformationPage() {
  const { userData, loading } = useAuth();
  const router = useRouter();

  // Standardize the data
  const tier = userData?.membership?.tier || "Learner";
  const credits = userData?.wallet?.credits || 0;
  const username = userData?.username || "New User";
  const currentAvatar = userData?.avatar || "/avatars/1.jpg";
  const igHandle = (userData as any)?.instagramHandle;
  const joinDate = (userData as any)?.createdAt ? new Date((userData as any).createdAt).toLocaleDateString('en-IN') : "Recently";

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  if (loading || !userData) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-slate-500 font-medium">Loading account details...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-24 selection:bg-blue-200">
      
      {/* HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <TransitionLink 
              href="/dashboard" 
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600 transition-colors"
            >
              <ArrowLeft size={20} />
            </TransitionLink>
            <h1 className="text-xl font-bold text-slate-800">Account Information</h1>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 space-y-6">
        
        {/* PROFILE SUMMARY CARD */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200 flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-white shadow-md bg-slate-100 shrink-0">
            <Image 
              src={currentAvatar} 
              alt="Profile Picture" 
              fill 
              className="object-cover" 
            />
          </div>
          
          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold uppercase tracking-wider mb-1 border border-blue-100">
              <ShieldCheck size={14} /> {tier} Level
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{username}</h2>
            <p className="text-sm text-slate-500 flex items-center justify-center sm:justify-start gap-1.5">
              <Info size={14} /> Member since {joinDate}
            </p>
          </div>
        </div>

        {/* REWARD BALANCE CARD */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center">
              <Award size={24} />
            </div>
            <div>
              <h3 className="text-slate-600 text-sm font-medium">Total Reward Points</h3>
              <p className="text-2xl font-bold text-slate-900">{credits.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* ACCOUNT DETAILS CARD */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <User size={18} className="text-slate-500" /> Personal Details
            </h3>
          </div>
          
          <div className="divide-y divide-slate-100">
            <div className="px-6 py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
              <span className="text-sm text-slate-500">Display Name</span>
              <span className="font-medium text-slate-900">{username}</span>
            </div>
            
            <div className="px-6 py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
              <span className="text-sm text-slate-500">Connected Instagram</span>
              {igHandle ? (
                <span className="font-medium text-slate-900 flex items-center gap-2">
                  <Instagram size={16} className="text-slate-400" /> 
                  {igHandle}
                  <CheckCircle2 size={16} className="text-green-500 ml-1" />
                </span>
              ) : (
                <span className="text-sm text-amber-600 flex items-center gap-1.5">
                  <AlertCircle size={14} /> Not Linked
                </span>
              )}
            </div>

            <div className="px-6 py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
              <span className="text-sm text-slate-500">Account Status</span>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-700 bg-green-50 px-2.5 py-0.5 rounded-md">
                <span className="w-2 h-2 rounded-full bg-green-500"></span> Active
              </span>
            </div>
          </div>
        </div>

        {/* SYSTEM ACTIONS */}
        <div className="pt-6">
          <Button 
            onClick={handleLogout} 
            variant="outline"
            className="w-full h-14 bg-white border-2 border-slate-200 hover:border-red-200 hover:bg-red-50 text-red-600 font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 text-base"
          >
            <LogOut size={20} /> Log Out Securely
          </Button>
        </div>

      </div>
    </main>
  );
}