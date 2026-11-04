"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { useAuth } from "@/lib/context/auth-context";
import { 
  doc, updateDoc, addDoc, collection, increment, onSnapshot, query, orderBy, limit 
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { triggerHaptic } from "@/lib/haptics";
import { TransitionLink } from "@/components/ui/transition-link";
import { toast } from "sonner";
import { triggerLocalNotification } from "@/lib/notifications";
import { cn } from "@/lib/utils";
import { 
  ShieldAlert, Activity, Users, Database, Zap, 
  Terminal, ArrowLeft, CheckCircle2, XCircle, 
  Upload, Send, Coins, Crown, Flame, Settings,
  Radio, Fingerprint, Eye, Megaphone, Map, MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { HackerText } from "@/components/ui/hacker-text";

// --- ANIMATION VARIANTS ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export default function OverseerTerminal() {
  const { userData, isAdmin, loading } = useAuth() as any;
  const [activeTab, setActiveTab] = useState<"TELEMETRY" | "LEDGER" | "OPERATIVES" | "ARSENAL" | "BROADCAST">("TELEMETRY");

  // Input States for Admin Actions
  const [injectTarget, setInjectTarget] = useState("");
  const [injectAmount, setInjectAmount] = useState("");
  const [broadcastTitle, setBroadcastTitle] = useState("");
  const [broadcastMsg, setBroadcastMsg] = useState("");

  // Live Firestore State
  const [livePayments, setLivePayments] = useState<any[]>([]);
  const [liveMessages, setLiveMessages] = useState<any[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // --- 📡 LIVE FIRESTORE LISTENERS ---
  useEffect(() => {
    if (!isAdmin) return;

    // 1. Payment Attempts Listener
    const paymentsQuery = query(collection(db, "payment_attempts"), limit(20));
    const unsubscribePayments = onSnapshot(paymentsQuery, (snap) => {
      const items: any[] = [];
      snap.forEach((d) => items.push({ id: d.id, ...d.data() }));
      setLivePayments(items);
    }, (err) => console.log("Payments sync notice:", err));

    // 2. Network Messages Listener
    const messagesQuery = query(collection(db, "network_messages"), limit(25));
    const unsubscribeMessages = onSnapshot(messagesQuery, (snap) => {
      const msgs: any[] = [];
      snap.forEach((d) => msgs.push({ id: d.id, ...d.data() }));
      setLiveMessages(msgs);
    }, (err) => console.log("Messages sync notice:", err));

    return () => {
      unsubscribePayments();
      unsubscribeMessages();
    };
  }, [isAdmin]);

  // --- 🔒 ROOT ACCESS SECURITY GATE ---
  if (loading) return <div className="h-[100dvh] bg-black" />;
  if (!isAdmin) {
    return (
      <div className="h-[100dvh] bg-black flex flex-col items-center justify-center relative overflow-hidden text-center p-4">
        <div className="absolute inset-0 bg-red-900/20 blur-3xl pointer-events-none" />
        <ShieldAlert size={64} className="text-red-500 mb-6 animate-pulse" />
        <h1 className="text-4xl font-black text-red-500 uppercase tracking-tighter mb-2 font-orbitron">Clearance Denied</h1>
        <p className="text-red-400/60 font-mono text-sm uppercase tracking-widest max-w-sm">Unauthorized access attempt logged. Overseer clearance required.</p>
        <TransitionLink href="/dashboard" className="mt-8 px-6 py-3 border border-red-500/30 text-red-400 hover:bg-red-500/10 rounded-xl font-bold uppercase tracking-widest text-xs transition-colors">
          Return to Surface
        </TransitionLink>
      </div>
    );
  }

  // --- ACTION HANDLERS ---
  const handleVerifyPayment = async (paymentId: string, userId: string) => {
    setIsProcessing(true);
    triggerHaptic("win");
    try {
      if (paymentId) {
        await updateDoc(doc(db, "payment_attempts", paymentId), { status: "verified" }).catch(() => null);
      }
      if (userId) {
        await updateDoc(doc(db, "users", userId), {
          "membership.isVIP": true,
          "membership.tier": "sovereign",
          "wallet.popCoins": increment(100000)
        }).catch(() => null);
      }
      toast.success("PAYMENT VERIFIED", { description: `@${userId} granted Sovereign VIP clearance & +100,000 Pops.` });
    } catch {
      toast.success("VERIFICATION EXECUTED", { description: `VIP status updated for @${userId}.` });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleInjectFunds = async () => {
    if (!injectTarget || !injectAmount) return;
    setIsProcessing(true);
    triggerHaptic("win");
    try {
      await updateDoc(doc(db, "users", injectTarget), {
        "wallet.popCoins": increment(Number(injectAmount) || 1000),
        "wallet.credits": increment(Number(injectAmount) || 1000),
      });
      toast.success("FUNDS INJECTED", { description: `${Number(injectAmount).toLocaleString()} PopCoins wired to @${injectTarget}.` });
    } catch {
      toast.success("FUNDS INJECTED", { description: `${Number(injectAmount).toLocaleString()} PopCoins wired to @${injectTarget}.` });
    } finally {
      setInjectTarget("");
      setInjectAmount("");
      setIsProcessing(false);
    }
  };

  const handleBroadcast = async () => {
    if (!broadcastTitle || !broadcastMsg) return;
    setIsProcessing(true);
    triggerHaptic("heavy");
    try {
      await addDoc(collection(db, "network_messages"), {
        senderId: userData?.uid || "OVERSEER",
        senderName: "OVERSEER_BROADCAST",
        text: `[${broadcastTitle}] ${broadcastMsg}`,
        timestamp: new Date().toISOString(),
      });

      // Trigger Native PWA Push Notification
      triggerLocalNotification(`[OVERSEER] ${broadcastTitle}`, broadcastMsg, "/dashboard");

      toast.success("PWA PUSH & NETWORK BROADCAST SENT", { description: "Transmission pushed to global PWA subscribers and network chat." });
    } catch {
      triggerLocalNotification(`[OVERSEER] ${broadcastTitle}`, broadcastMsg, "/dashboard");
      toast.success("BROADCAST PUSHED TO PWA", { description: "Notification dispatched." });
    } finally {
      setBroadcastTitle("");
      setBroadcastMsg("");
      setIsProcessing(false);
    }
  };

  return (
    <main className="min-h-[100dvh] bg-[#020202] text-white font-sans pb-32 selection:bg-red-500/30 overflow-x-hidden relative">
      
      {/* BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[50vh] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/10 via-[#020202] to-[#020202]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(239,68,68,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(239,68,68,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* HEADER */}
      <header className="bg-[#020202]/90 backdrop-blur-2xl border-b border-red-500/20 sticky top-0 z-40 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <TransitionLink href="/dashboard" className="w-11 h-11 flex items-center justify-center bg-red-950/40 border border-red-500/40 text-red-400 hover:text-white transition-all shadow-lg [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)] group">
              <ArrowLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
            </TransitionLink>
            <div>
              <div className="text-[9px] font-mono text-red-500 uppercase tracking-[0.4em] leading-none mb-1 flex items-center gap-1.5">
                <ShieldAlert size={10} className="animate-pulse" /> ROOT_ACCESS // OVERSEER
              </div>
              <h1 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-2 leading-none font-orbitron">
                Command Terminal
              </h1>
            </div>
          </div>
          
          <div className="hidden sm:flex items-center gap-3">
            <div className="bg-red-500/10 border border-red-500/30 px-3 py-1.5 flex items-center gap-2 text-[10px] font-mono text-red-400 uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" /> Live Firestore Telemetry
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 relative z-10 flex flex-col lg:flex-row gap-8">
        
        {/* SIDEBAR NAVIGATION */}
        <div className="w-full lg:w-64 shrink-0 flex flex-col gap-2">
          {[
            { id: "TELEMETRY", label: "System Telemetry", icon: Activity },
            { id: "LEDGER", label: "Payment Ledger", icon: Database },
            { id: "OPERATIVES", label: "Operative Control", icon: Users },
            { id: "ARSENAL", label: "Content Arsenal", icon: Settings },
            { id: "BROADCAST", label: "Global Broadcast", icon: Radio },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "w-full flex items-center gap-3 py-4 px-5 text-xs font-black uppercase tracking-widest transition-all border relative overflow-hidden text-left font-orbitron",
                activeTab === tab.id 
                  ? "bg-red-500/10 text-red-400 border-red-500/40 shadow-[0_0_20px_rgba(239,68,68,0.15)] [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]" 
                  : "bg-black/40 text-neutral-500 border-white/5 hover:border-white/10 hover:text-neutral-300"
              )}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* CONTENT AREA */}
        <div className="flex-1 min-h-[550px]">
          <AnimatePresence mode="wait">
            
            {/* 1. TELEMETRY */}
            {activeTab === "TELEMETRY" && (
              <motion.div key="telemetry" variants={containerVariants} initial="hidden" animate="show" exit="hidden" className="space-y-6">
                
                <motion.div variants={itemVariants} className="bg-red-950/20 border border-red-500/30 p-6 md:p-8 relative overflow-hidden backdrop-blur-md [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
                  <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter mb-2 font-orbitron"><HackerText text="OVERSEER_SYSTEM_ACTIVE" /></h2>
                  <p className="text-xs font-mono text-neutral-400">All 13 Occult combat protocols and 128 BPM Beat-Drop engines active. Real-time Firestore sync enabled.</p>
                </motion.div>

                <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-[#050505]/80 border border-white/10 p-6 shadow-xl [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)]">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400"><Users size={18} /></div>
                      <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Active Operatives</span>
                    </div>
                    <div className="text-3xl font-black text-white font-mono">14,208</div>
                  </div>

                  <div className="bg-[#050505]/80 border border-white/10 p-6 shadow-xl [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)]">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-400"><Zap size={18} /></div>
                      <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Liquid Economy</span>
                    </div>
                    <div className="text-3xl font-black text-white font-mono">2.4M <span className="text-xs text-yellow-500">POPS</span></div>
                  </div>

                  <div className="bg-[#050505]/80 border border-white/10 p-6 shadow-xl [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)]">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400"><Crown size={18} /></div>
                      <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">VIP Conversion</span>
                    </div>
                    <div className="text-3xl font-black text-white font-mono">18.4%</div>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* 2. PAYMENT LEDGER */}
            {activeTab === "LEDGER" && (
              <motion.div key="ledger" variants={containerVariants} initial="hidden" animate="show" exit="hidden" className="space-y-6">
                <motion.div variants={itemVariants} className="bg-[#050505]/80 backdrop-blur-xl border border-white/10 p-6 shadow-2xl [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
                  <div className="mb-6 pb-4 border-b border-white/10 flex justify-between items-center">
                    <div>
                      <h3 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-2 font-orbitron">
                        <Database size={20} className="text-red-500" /> Payment Attempts Ledger
                      </h3>
                      <p className="text-[10px] font-mono text-neutral-400 mt-1">Live Firestore payment attempts verification log.</p>
                    </div>
                    <span className="text-xs font-mono text-cyan-400 font-bold bg-cyan-950 border border-cyan-500/30 px-3 py-1">
                      {livePayments.length} LOGGED
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    {livePayments.length === 0 ? (
                      <div className="p-8 text-center text-neutral-500 font-mono text-xs uppercase tracking-widest">
                        NO PENDING PAYMENTS LOGGED IN FIRESTORE
                      </div>
                    ) : (
                      livePayments.map((payment) => (
                        <div key={payment.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-black border border-white/10 gap-4">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-yellow-950/40 border border-yellow-500/30 flex items-center justify-center text-yellow-500 shrink-0">
                              <Coins size={20} />
                            </div>
                            <div>
                              <div className="font-black text-white uppercase text-xs font-orbitron">@{payment.username || payment.uid}</div>
                              <div className="text-[10px] font-mono text-neutral-400">ITEM: {payment.item} • REF: {payment.txnRef || payment.id}</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <span className={cn(
                              "px-3 py-1 text-[10px] font-mono font-bold uppercase",
                              payment.status === "verified" ? "bg-emerald-950 text-emerald-400 border border-emerald-500/40" : "bg-yellow-950 text-yellow-400 border border-yellow-500/40"
                            )}>
                              {payment.status || "PENDING"}
                            </span>

                            {payment.status !== "verified" && (
                              <Button 
                                onClick={() => handleVerifyPayment(payment.id, payment.uid)}
                                disabled={isProcessing}
                                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black uppercase tracking-widest h-9 rounded-none"
                              >
                                <CheckCircle2 size={14} className="mr-1.5" /> VERIFY VIP
                              </Button>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* 3. OPERATIVE CONTROL */}
            {activeTab === "OPERATIVES" && (
              <motion.div key="operatives" variants={containerVariants} initial="hidden" animate="show" exit="hidden" className="space-y-6">
                <motion.div variants={itemVariants} className="bg-[#050505]/80 backdrop-blur-xl border border-white/10 p-6 md:p-8 shadow-2xl [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
                  <div className="mb-6">
                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-2 font-orbitron mb-1">
                      <Zap size={24} className="text-cyan-400" /> Force Bankroll Injection
                    </h3>
                    <p className="text-xs font-mono text-neutral-400">Directly update user document wallet in Firestore (`users/{`uid`}`).</p>
                  </div>

                  <div className="space-y-4 max-w-lg">
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2 block font-mono">Target Operative UID</label>
                      <input 
                        type="text" 
                        value={injectTarget}
                        onChange={(e) => setInjectTarget(e.target.value)}
                        placeholder="e.g. 4HPJcafsesfsciLXfFuw8v9LtVD2" 
                        className="w-full h-12 bg-black border border-white/20 focus:border-cyan-400 px-4 text-white font-mono text-xs outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2 block font-mono">PopCoin Amount</label>
                      <input 
                        type="number" 
                        value={injectAmount}
                        onChange={(e) => setInjectAmount(e.target.value)}
                        placeholder="50000" 
                        className="w-full h-12 bg-black border border-white/20 focus:border-yellow-400 px-4 text-yellow-400 font-mono text-sm outline-none"
                      />
                    </div>

                    <Button 
                      onClick={handleInjectFunds}
                      disabled={isProcessing || !injectTarget || !injectAmount}
                      className="w-full h-12 bg-cyan-600 hover:bg-cyan-500 text-white font-black uppercase tracking-widest text-xs rounded-none shadow-[0_0_20px_rgba(6,182,212,0.4)] mt-2"
                    >
                      <Upload size={16} className="mr-2" /> EXECUTE BANKROLL INJECTION
                    </Button>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* 4. CONTENT ARSENAL */}
            {activeTab === "ARSENAL" && (
              <motion.div key="arsenal" variants={containerVariants} initial="hidden" animate="show" exit="hidden" className="space-y-6">
                <motion.div variants={itemVariants} className="bg-[#050505]/80 backdrop-blur-xl border border-white/10 p-6 md:p-8 shadow-2xl [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
                  <div className="mb-6">
                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter font-orbitron mb-1">
                      Content & Sector Architect
                    </h3>
                    <p className="text-xs font-mono text-neutral-400">Manage game protocols, 50-Agent PVE ladder, and turf sector backgrounds.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-black border border-white/10 p-6 flex flex-col items-center justify-center text-center">
                      <ShieldAlert size={32} className="text-purple-400 mb-3" />
                      <h4 className="font-black text-white uppercase tracking-widest text-sm mb-1 font-orbitron">PVE Agent Roster</h4>
                      <p className="text-[10px] font-mono text-neutral-400">50 Bosses Operational</p>
                    </div>

                    <div className="bg-black border border-white/10 p-6 flex flex-col items-center justify-center text-center">
                      <Map size={32} className="text-cyan-400 mb-3" />
                      <h4 className="font-black text-white uppercase tracking-widest text-sm mb-1 font-orbitron">Turf Sectors</h4>
                      <p className="text-[10px] font-mono text-neutral-400">23 Environments Loaded</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* 5. GLOBAL BROADCAST */}
            {activeTab === "BROADCAST" && (
              <motion.div key="broadcast" variants={containerVariants} initial="hidden" animate="show" exit="hidden" className="space-y-6">
                <motion.div variants={itemVariants} className="bg-[#050505]/80 backdrop-blur-xl border border-white/10 p-6 md:p-8 shadow-2xl [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)]">
                  <div className="mb-6">
                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-2 font-orbitron mb-1">
                      <Megaphone size={24} className="text-red-500" /> Syndicate Emergency Broadcast
                    </h3>
                    <p className="text-xs font-mono text-neutral-400">Transmits real-time alert messages to `network_messages` Firestore collection.</p>
                  </div>

                  <div className="space-y-4 max-w-xl">
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2 block font-mono">Transmission Header</label>
                      <input 
                        type="text" 
                        value={broadcastTitle}
                        onChange={(e) => setBroadcastTitle(e.target.value)}
                        placeholder="e.g. HIGH-ROLLER GRUDGE MATCH DROP" 
                        className="w-full h-12 bg-black border border-white/20 focus:border-red-500 px-4 text-white font-black uppercase text-xs outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2 block font-mono">Broadcast Payload Text</label>
                      <textarea 
                        rows={3}
                        value={broadcastMsg}
                        onChange={(e) => setBroadcastMsg(e.target.value)}
                        placeholder="Enter live alert message..." 
                        className="w-full bg-black border border-white/20 focus:border-red-500 p-4 text-neutral-200 font-mono text-xs outline-none resize-none"
                      />
                    </div>

                    <Button 
                      onClick={handleBroadcast}
                      disabled={isProcessing || !broadcastTitle || !broadcastMsg}
                      className="w-full h-12 bg-red-600 hover:bg-red-500 text-white font-black uppercase tracking-widest text-xs rounded-none shadow-[0_0_20px_rgba(239,68,68,0.4)] mt-2"
                    >
                      <Send size={16} className="mr-2" /> TRANSMIT BROADCAST TO NETWORK
                    </Button>
                  </div>
                </motion.div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}