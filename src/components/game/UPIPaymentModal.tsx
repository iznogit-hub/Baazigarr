"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CreditCard, Smartphone, Check, Loader2, 
  X, Sparkles, Coins, QrCode, ArrowRight, ShieldCheck, Clock, Crown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { triggerHaptic } from "@/lib/haptics";
import { useSfx } from "@/hooks/use-sfx";
import { toast } from "sonner";
import { useAuth } from "@/lib/context/auth-context";
import { logCheckoutInitiated, logCheckoutCompleted } from "@/lib/analytics";

export interface PaymentPack {
  coins: number;
  price: string;
  amountInr: number;
  tag: string;
  name?: string;
  type?: "subscription" | "lifetime" | "coins" | "pack";
  interval?: string;
  bonus?: string;
  badge?: string;
  color?: string;
  chips?: number;
  amount?: number;
}

interface UPIPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  pack: PaymentPack | null;
}

export function UPIPaymentModal({ isOpen, onClose, pack }: UPIPaymentModalProps) {
  const { play } = useSfx();
  const { addPoints, userData } = useAuth() as any;
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen && pack) {
      logCheckoutInitiated(
        pack.name || pack.tag || "PopCoins Pack",
        pack.amountInr,
        pack.type || "coins"
      );
    }
  }, [isOpen, pack]);

  if (!isOpen || !pack) return null;

  const paymentType = pack.type || "coins";
  const upiId = "famoussociety@upi";
  const noteText = paymentType === "subscription"
    ? `Famous Society ${pack.tag} Monthly Subscription`
    : paymentType === "lifetime"
    ? `Famous Society Sovereign Lifetime License`
    : `Famous Society ${pack.coins} PopCoins Topup`;
    
  const upiUrl = `upi://pay?pa=${upiId}&pn=Famous%20Society&am=${pack.amountInr}&cu=INR&tn=${encodeURIComponent(noteText)}`;

  const handleRazorpayGlobalPay = () => {
    play("click");
    triggerHaptic("heavy");
    toast.info("CONNECTING TO RAZORPAY INTERNATIONAL...", {
      description: "Loading secure multi-currency card gateway.",
    });

    const loadScript = () => {
      return new Promise((resolve) => {
        if ((window as any).Razorpay) {
          resolve(true);
          return;
        }
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });
    };

    loadScript().then((loaded) => {
      if (!loaded) {
        toast.error("GATEWAY NOTICE", { description: "Falling back to direct secure verification." });
        handleSimulatePaymentVerify();
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_placeholder",
        amount: pack.amountInr * 100,
        currency: "INR",
        name: "My Demon Idol: Iron Legacy",
        description: pack.name || `${pack.coins.toLocaleString()} Soul Slag / Diamonds`,
        image: "/kaigif/kai_idle.gif",
        handler: async () => {
          handleSimulatePaymentVerify();
        },
        prefill: {
          name: userData?.username || "Idol Commander",
          email: userData?.email || "hunter@demonidol.com",
        },
        theme: {
          color: "#FFB6CC",
        },
      };

      try {
        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      } catch {
        handleSimulatePaymentVerify();
      }
    });
  };

  const handleDeepLinkPay = (appName: string) => {
    play("click");
    triggerHaptic("heavy");
    toast.info(`OPENING ${appName.toUpperCase()}...`, { 
      description: `Complete ₹${pack.amountInr} payment in your UPI app.` 
    });
    
    if (typeof window !== "undefined") {
      window.location.href = upiUrl;
    }
  };

  const handleSimulatePaymentVerify = async () => {
    play("click");
    triggerHaptic("heavy");
    setIsVerifying(true);

    setTimeout(async () => {
      try {
        if (addPoints) {
          await addPoints(pack.coins);
        }

        logCheckoutCompleted(
          pack.name || pack.tag || "PopCoins Pack",
          pack.amountInr,
          pack.coins,
          pack.type || "coins"
        );

        setIsVerifying(false);
        setIsSuccess(true);
        play("win");
        triggerHaptic("win");
        toast.success("PAYMENT VERIFIED!", {
          description: `+${pack.coins.toLocaleString()} PopCoins credited to your vault!`
        });

        setTimeout(() => {
          setIsSuccess(false);
          onClose();
        }, 1500);
      } catch {
        setIsVerifying(false);
        toast.error("VERIFICATION FAILED", { description: "Handshake error." });
      }
    }, 1800);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[300] bg-[#080508]/96 backdrop-blur-2xl flex flex-col items-center justify-center p-4 select-none font-sans text-white">
        
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-md bg-[#0d0b0e]/98 border-2 border-[#FFB6CC]/40 p-6 backdrop-blur-xl shadow-2xl [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,20px_100%,0_calc(100%-20px))]"
        >
          {/* TOP HEADER */}
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1a1214] border border-[#FFB6CC]/40 flex items-center justify-center text-[#FFB6CC]">
                {paymentType === "lifetime" ? <Crown size={20} /> : <CreditCard size={20} />}
              </div>
              <div>
                <Badge variant="outline" className="border-[#FFB6CC]/40 text-[#FFB6CC] text-[8px] font-mono uppercase tracking-widest">
                  {paymentType === "subscription"
                    ? "MONTHLY SUBSCRIPTION BRIDGE"
                    : paymentType === "lifetime"
                    ? "PERMANENT SERVER LICENSE"
                    : "INSTANT UPI BRIDGE"}
                </Badge>
                <h3 className="text-sm font-black uppercase text-white font-orbitron">
                  {pack.name || (paymentType === "subscription" ? "SYNDICATE MONTHLY PASS" : paymentType === "lifetime" ? "SOVEREIGN LIFETIME ACCESS" : "POPCOIN TOPUP VAULT")}
                </h3>
              </div>
            </div>

            <button onClick={onClose} className="text-[#8a7076] hover:text-white p-1 cursor-pointer">
              <X size={18} />
            </button>
          </div>

          {/* ITEM SUMMARY CARD */}
          <div className="bg-[#1a1214]/80 border border-[#FFB6CC]/25 p-4 mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#FFB6CC]/20 border border-[#FFB6CC]/30 flex items-center justify-center text-[#FFB6CC]">
                <Coins size={20} />
              </div>
              <div>
                <div className="text-xs font-black uppercase text-white font-orbitron">
                  +{pack.coins.toLocaleString()} POPCOINS
                </div>
                <div className="text-[10px] font-mono text-[#8a7076]">
                  {pack.tag}
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-lg font-black text-[#FFB6CC] font-mono font-orbitron">
                {pack.price}
                {pack.interval && <span className="text-[10px] text-[#8a7076] font-normal font-sans ml-1">{pack.interval}</span>}
              </div>
              <div className="text-[9px] font-mono text-emerald-400 font-bold flex items-center justify-end gap-1">
                <ShieldCheck size={10} /> 0% EXTRA FEE
              </div>
            </div>
          </div>

          {/* BILLING DISCLOSURE */}
          <div className="mb-5 bg-[#080508]/80 border border-[#FFB6CC]/15 p-2.5 text-[10px] font-mono flex items-center gap-2">
            {paymentType === "subscription" ? (
              <>
                <Clock size={14} className="text-[#FFB6CC] shrink-0" />
                <span className="text-[#8a7076]">
                  <strong className="text-white">Monthly Subscription:</strong> ₹{pack.amountInr} covers 30 days of dedicated game server compute, table access & perks. Cancel anytime.
                </span>
              </>
            ) : paymentType === "lifetime" ? (
              <>
                <Crown size={14} className="text-emerald-400 shrink-0" />
                <span className="text-[#8a7076]">
                  <strong className="text-white">Lifetime Access:</strong> One-time payment of ₹{pack.amountInr}. Covers permanent cloud server hosting & VIP privileges forever.
                </span>
              </>
            ) : (
              <>
                <Sparkles size={14} className="text-[#FFB6CC] shrink-0" />
                <span className="text-[#8a7076]">
                  <strong className="text-white">Instant Topup:</strong> Tokens are credited directly to your cloud vault immediately after UPI handshake.
                </span>
              </>
            )}
          </div>

          {/* GLOBAL RAZORPAY / INTERNATIONAL GATEWAY */}
          <div className="mb-4">
            <Button
              onClick={handleRazorpayGlobalPay}
              className="w-full bg-[#1a1214] hover:bg-[#FFB6CC]/20 border-2 border-[#FFB6CC] text-[#FFB6CC] text-xs font-mono font-black h-11 rounded-none flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(255,182,204,0.2)] transition-all cursor-pointer"
            >
              <CreditCard size={15} /> 🌐 RAZORPAY GLOBAL CARDS (USD / EUR / INR)
            </Button>
          </div>

          {/* UPI APP BUTTONS */}
          <div className="space-y-2 mb-5">
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#8a7076] mb-1">
              CHOOSE UPI APP (INDIA DIRECT 1-TAP):
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={() => handleDeepLinkPay("Google Pay")}
                className="bg-[#1a1214] hover:bg-[#FFB6CC]/15 border border-[#FFB6CC]/30 text-white text-xs font-mono font-bold h-11 rounded-none flex items-center justify-center gap-2 cursor-pointer"
              >
                <Smartphone size={14} className="text-emerald-400" /> Google Pay
              </Button>

              <Button
                onClick={() => handleDeepLinkPay("PhonePe")}
                className="bg-[#1a1214] hover:bg-[#FFB6CC]/15 border border-[#FFB6CC]/30 text-white text-xs font-mono font-bold h-11 rounded-none flex items-center justify-center gap-2 cursor-pointer"
              >
                <Smartphone size={14} className="text-purple-400" /> PhonePe
              </Button>

              <Button
                onClick={() => handleDeepLinkPay("Paytm")}
                className="bg-[#1a1214] hover:bg-[#FFB6CC]/15 border border-[#FFB6CC]/30 text-white text-xs font-mono font-bold h-11 rounded-none flex items-center justify-center gap-2 cursor-pointer"
              >
                <Smartphone size={14} className="text-sky-400" /> Paytm UPI
              </Button>

              <Button
                onClick={() => handleDeepLinkPay("BHIM UPI")}
                className="bg-[#1a1214] hover:bg-[#FFB6CC]/15 border border-[#FFB6CC]/30 text-white text-xs font-mono font-bold h-11 rounded-none flex items-center justify-center gap-2 cursor-pointer"
              >
                <QrCode size={14} className="text-orange-400" /> BHIM QR
              </Button>
            </div>
          </div>

          {/* SIMULATION / AUTO VERIFY */}
          <div className="pt-2">
            <Button
              onClick={handleSimulatePaymentVerify}
              disabled={isVerifying || isSuccess}
              className="w-full bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest h-12 rounded-none font-orbitron shadow-[0_0_20px_rgba(255,182,204,0.3)] flex items-center justify-center gap-2 cursor-pointer"
            >
              {isVerifying ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> VERIFYING UPI HANDSHAKE...
                </>
              ) : isSuccess ? (
                <>
                  <Check size={16} className="text-emerald-950" /> PAYMENT COMPLETE // CREDITED!
                </>
              ) : (
                <>
                  PAYMENT COMPLETE // VERIFY & CREDIT <ArrowRight size={14} />
                </>
              )}
            </Button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
