"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/lib/context/auth-context";
import {
  AlertTriangle,
  QrCode,
  Loader2,
  CheckCircle2,
  ShoppingCart,
  PlayCircle,
  BookOpen,
  Crown,
  ShieldCheck,
  Award,
  Flame,
  Clock,
  Star,
  Zap,
  TrendingUp,
  Target,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import Link from "next/link";
import { TransitionLink } from "@/components/ui/transition-link";
import { NICHE_DATA } from "@/lib/niche-data";

const MERCHANT = { vpa: "iznoatwork@okicici", name: "Famous_Webb" };

const getDiscountedPrice = (price: number) => {
  if (price === 19999) return 15999;
  return price;
};

export default function Dashboard() {
  const { userData, loading, updateDeployment } = useAuth();
  const { play } = useSfx();

  const [booting, setBooting] = useState(true);
  const [checkoutNiche, setCheckoutNiche] = useState<string | null>(null);
  const [checkoutAddons, setCheckoutAddons] = useState<string[]>([]);
  const [showQR, setShowQR] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const legacyTemplate = userData?.deployment?.selectedTemplate;
  const paymentStatus = userData?.deployment?.paymentStatus || "idle";
  const ownedArray = userData?.deployment?.ownedPlaybooks || [];
  const progressData = userData?.deployment?.playbookProgress || {};

  const ownedNiches = Array.from(
    new Set([
      ...ownedArray,
      ...(legacyTemplate && paymentStatus === "verified" ? [legacyTemplate] : []),
      ...Object.keys(progressData),
    ])
  );

  const activeNicheData = checkoutNiche ? NICHE_DATA[checkoutNiche] : null;
  const basePriceOriginal = activeNicheData ? activeNicheData.basePrice || activeNicheData.priceINR : 0;
  const baseINR = getDiscountedPrice(basePriceOriginal);
  const savings = basePriceOriginal - baseINR;

  const addonsINR = activeNicheData?.addons
    ? checkoutAddons.reduce((sum, addonId) => {
        const addon = activeNicheData.addons?.find((a: any) => a.id === addonId);
        return sum + (addon?.price || 0);
      }, 0)
    : 0;

  const totalINR = baseINR + addonsINR;

  // --- EXISTING LOGIC REMAINS UNCHANGED ---
  const handleOpenCheckout = (nicheId: string) => {
    play("click");
    setCheckoutNiche(nicheId);
    setCheckoutAddons([]);
    setShowQR(false);
  };

  const toggleCheckoutAddon = (id: string) => {
    play("hover");
    setCheckoutAddons((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleGenerateInvoice = () => {
    play("success");
    setShowQR(true);
  };

  const handleConfirmPayment = async () => {
    play("success");
    setShowQR(false);

    const currentOwned = userData?.deployment?.ownedPlaybooks || [];

    await updateDeployment({
      ownedPlaybooks: Array.from(new Set([...currentOwned, checkoutNiche!])),
      selectedAddons: checkoutAddons,
      paymentStatus: "pending_verification",
      startTime: Date.now(),
    });

    setCheckoutNiche(null);
    toast.success("Payment Received Successfully", {
      description: "Your playbook is being unlocked. Verification usually takes 2–5 minutes.",
    });
  };

  if (loading || booting) {
    return (
      <div className="h-screen bg-slate-50 flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
        <div className="text-xl font-semibold text-slate-800">Preparing your learning hub...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-24 selection:bg-blue-200">
      
      {/* HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center shadow-sm">
              <BookOpen size={18} />
            </div>
            <div className="text-xl font-bold text-slate-900 tracking-tight hidden sm:block">Famous Webb</div>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2 bg-orange-50 border border-orange-100 px-4 py-1.5 rounded-full" title="Earn points by completing modules">
              <Award size={18} className="text-orange-500" />
              <span className="font-bold text-orange-800 tabular-nums">
                {userData?.wallet?.credits || 0}
              </span>
              <span className="text-xs text-orange-600 font-semibold hidden sm:inline">Reward Pts</span>
            </div>

            <div className="text-sm font-medium text-slate-600 flex items-center gap-2 border-l border-slate-200 pl-4 sm:pl-6">
              <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-xs">
                {(userData?.username || "U").charAt(0).toUpperCase()}
              </div>
              <span className="hidden md:inline">Hi, {userData?.username || "Student"} 👋</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        
        {/* PAYMENT PENDING ALERT */}
        {paymentStatus === "pending_verification" && (
          <div className="mb-10 bg-amber-50 border border-amber-200 p-6 rounded-2xl flex items-start gap-4 shadow-sm animate-in fade-in slide-in-from-top-4">
            <AlertTriangle size={24} className="text-amber-500 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-amber-900 text-lg mb-1">Payment Verification in Progress</h3>
              <p className="text-amber-700 text-sm leading-relaxed">
                Thank you for your purchase! Your new playbook is currently being secured. It will automatically appear in your learning hub within a few minutes once our team verifies the transaction.
              </p>
            </div>
          </div>
        )}

        <div className="space-y-16">
          
          {/* MY LEARNING SECTION */}
          <section>
            <div className="flex items-end justify-between mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold flex items-center gap-3 text-slate-900">
                <Target size={28} className="text-blue-600" />
                My Playbooks
              </h2>
            </div>

            {ownedNiches.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 text-center shadow-sm flex flex-col items-center">
                <div className="w-20 h-20 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-6">
                  <Sparkles size={40} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Welcome to the Academy</h3>
                <p className="text-slate-500 max-w-md mx-auto mb-8">
                  You haven't enrolled in any courses yet. Browse our top-rated playbooks below to start building your skills today.
                </p>
                <Button onClick={() => window.scrollTo({ top: 500, behavior: 'smooth' })} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 h-12 rounded-xl">
                  Explore Playbooks
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ownedNiches.map((nicheId) => {
                  const niche = NICHE_DATA[nicheId];
                  if (!niche) return null;

                  const completedModules = progressData[nicheId]?.length || 0;
                  const totalModules = niche.totalModules || 3;
                  const progressPercentage = Math.min((completedModules / totalModules) * 100, 100);
                  const isFullyCompleted = completedModules >= totalModules;
                  const Icon = niche.icon || BookOpen;

                  return (
                    <div
                      key={nicheId}
                      className="group bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
                    >
                      <div className="h-40 sm:h-48 relative bg-slate-100 overflow-hidden">
                        {niche.imageSrc ? (
                          <img src={niche.imageSrc} alt={niche.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Icon size={56} className="text-slate-300 group-hover:scale-110 transition-transform duration-500" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                        
                        {isFullyCompleted ? (
                          <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                            <CheckCircle2 size={14} /> COMPLETED
                          </div>
                        ) : (
                          <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                            <TrendingUp size={14} /> IN PROGRESS
                          </div>
                        )}
                        
                        <h3 className="absolute bottom-4 left-5 right-5 font-bold text-xl text-white leading-tight drop-shadow-md">
                          {niche.label}
                        </h3>
                      </div>

                      <div className="p-5 sm:p-6 flex-1 flex flex-col">
                        <div className="mt-auto">
                          <div className="flex justify-between text-xs font-semibold mb-2 text-slate-600">
                            <span>Course Progress</span>
                            <span className={isFullyCompleted ? "text-green-600" : "text-blue-600"}>
                              {Math.round(progressPercentage)}%
                            </span>
                          </div>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden mb-6">
                            <div
                              className={`h-full transition-all duration-1000 ease-out ${isFullyCompleted ? "bg-green-500" : "bg-blue-600"}`}
                              style={{ width: `${progressPercentage}%` }}
                            />
                          </div>

                          <Link href={`/niche/${nicheId}`} className="block">
                            <Button 
                              variant={isFullyCompleted ? "outline" : "default"}
                              className={cn(
                                "w-full h-12 font-semibold rounded-xl text-sm transition-all",
                                isFullyCompleted 
                                  ? "border-slate-200 text-slate-700 hover:bg-slate-50" 
                                  : "bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                              )}
                            >
                              {isFullyCompleted ? "Review Material" : "Continue Learning"}
                              <PlayCircle size={18} className="ml-2" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* COURSE CATALOG */}
          <section>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div className="flex items-center gap-3">
                <ShoppingCart size={28} className="text-blue-600" />
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Unlock New Skills</h2>
              </div>
              <p className="text-sm font-medium text-slate-500 flex items-center gap-1">
                <ShieldCheck size={16}/> 100% Secure Checkout
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(NICHE_DATA).map(([nicheId, niche]: [string, any]) => {
                // Skip rendering in catalog if they already own it
                if (ownedNiches.includes(nicheId)) return null;

                const isFree = niche.isFree === true;
                const currentPrice = niche.priceINR || niche.basePrice || 0;
                const discountedPrice = getDiscountedPrice(currentPrice);
                const savingsAmount = currentPrice - discountedPrice;
                const Icon = niche.icon || BookOpen;

                return (
                  <div
                    key={nicheId}
                    className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group"
                  >
                    <div className="relative h-48 bg-slate-100 flex items-center justify-center overflow-hidden">
                      {niche.imageSrc ? (
                        <img src={niche.imageSrc} alt={niche.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      ) : (
                        <Icon size={64} className="text-slate-300 group-hover:scale-110 transition-transform duration-500" />
                      )}

                      {isFree && (
                        <div className="absolute top-4 right-4 bg-green-500 text-white font-bold text-xs px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1">
                          <Star size={14} fill="currentColor" /> FREE ENTRY
                        </div>
                      )}
                      {savingsAmount > 0 && !isFree && (
                        <div className="absolute top-4 left-4 bg-red-50 text-red-600 border border-red-200 text-xs font-bold px-3 py-1 rounded-lg shadow-sm">
                          SAVE ₹{savingsAmount}
                        </div>
                      )}
                    </div>

                    <div className="p-6 flex-1 flex flex-col">
                      <h4 className="text-xl font-bold text-slate-900 leading-tight mb-2">{niche.label}</h4>
                      <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 mb-6 flex-1">
                        {niche.description}
                      </p>

                      <div className="mt-auto">
                        <div className="flex items-end justify-between mb-5 pt-4 border-t border-slate-100">
                          <div>
                            <span className="block text-xs font-semibold text-slate-400 mb-0.5 uppercase tracking-wider">Enrollment Fee</span>
                            <div className="flex items-center gap-2">
                              {isFree ? (
                                <span className="text-2xl font-bold text-green-600">₹0</span>
                              ) : (
                                <>
                                  <span className="text-2xl font-bold text-slate-900">₹{discountedPrice.toLocaleString()}</span>
                                  {savingsAmount > 0 && (
                                    <span className="text-sm font-medium line-through text-slate-400">₹{currentPrice}</span>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        {isFree ? (
                          <Link href={`/niche/${nicheId}`} className="block">
                            <Button className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl text-base shadow-sm">
                              Start Free Course
                            </Button>
                          </Link>
                        ) : (
                          <div className="space-y-3">
                            <TransitionLink
                              href={`/niche/${nicheId}/demo`}
                              className="block w-full h-11 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors"
                            >
                              <PlayCircle size={18} /> Watch Preview
                            </TransitionLink>

                            <Button
                              onClick={() => handleOpenCheckout(nicheId)}
                              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-base shadow-sm"
                            >
                              Enroll Now
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* SECURE CHECKOUT MODAL */}
      {checkoutNiche && activeNicheData && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            
            <div className="bg-slate-50 p-5 sm:p-6 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                {showQR ? <QrCode className="text-blue-600" /> : <ShieldCheck className="text-blue-600" />}
                {showQR ? "Complete Payment" : "Order Summary"}
              </h2>
              <button
                onClick={() => setCheckoutNiche(null)}
                className="text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-200 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {!showQR ? (
                <>
                  <div className="flex gap-4 sm:gap-5 mb-8 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-white">
                      {activeNicheData.imageSrc && <img src={activeNicheData.imageSrc} alt="" className="object-cover w-full h-full" />}
                    </div>
                    <div className="flex flex-col justify-center">
                      <div className="font-bold text-lg sm:text-xl text-slate-900 leading-tight">{activeNicheData.label}</div>
                      <p className="text-sm font-medium text-green-600 mt-1 flex items-center gap-1">
                        <CheckCircle2 size={14}/> Lifetime Access
                      </p>
                    </div>
                  </div>

                  {activeNicheData.addons?.length > 0 && (
                    <div className="mb-8">
                      <div className="text-sm font-bold text-slate-900 mb-3">Optional Upgrades</div>
                      {activeNicheData.addons.map((addon: any) => (
                        <div
                          key={addon.id}
                          onClick={() => toggleCheckoutAddon(addon.id)}
                          className={cn(
                            "flex justify-between items-center p-4 rounded-xl border-2 mb-3 cursor-pointer transition-all",
                            checkoutAddons.includes(addon.id)
                              ? "border-blue-600 bg-blue-50 shadow-sm"
                              : "border-slate-200 hover:border-slate-300 bg-white"
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={cn(
                                "w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors",
                                checkoutAddons.includes(addon.id) ? "bg-blue-600 border-blue-600" : "border-slate-300"
                              )}
                            >
                              {checkoutAddons.includes(addon.id) && <CheckCircle2 size={14} className="text-white" />}
                            </div>
                            <div>
                              <div className="font-semibold text-sm text-slate-900">{addon.name}</div>
                              <div className="text-xs text-slate-500">{addon.description || "Recommended"}</div>
                            </div>
                          </div>
                          <div className="font-bold text-slate-900 whitespace-nowrap">+₹{addon.price}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="border-t border-slate-200 pt-6 mb-8">
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-slate-600 font-medium">Total Amount</span>
                      <span className="font-bold text-3xl text-slate-900">₹{totalINR.toLocaleString()}</span>
                    </div>
                    {savings > 0 && (
                      <div className="text-green-600 text-sm font-medium flex items-center gap-1 justify-end">
                        You are saving ₹{savings} today
                      </div>
                    )}
                  </div>

                  <Button
                    onClick={handleGenerateInvoice}
                    className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg rounded-xl shadow-sm"
                  >
                    Proceed to Pay Securely
                  </Button>

                  <p className="text-center text-xs text-slate-500 mt-4 flex items-center justify-center gap-1.5 font-medium">
                    <ShieldCheck size={14} className="text-green-600" /> 256-bit Secure Encryption
                  </p>
                </>
              ) : (
                <div className="text-center py-4">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Scan to Pay</h3>
                  <p className="text-slate-600 mb-6 text-sm">Open GPay, PhonePe, or Paytm to scan this code.</p>

                  <div className="inline-block bg-white p-4 rounded-3xl border border-slate-200 shadow-sm mb-6">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
                        `upi://pay?pa=${MERCHANT.vpa}&pn=${MERCHANT.name}&am=${totalINR}&cu=INR&tn=Playbook_${checkoutNiche}`
                      )}`}
                      alt="UPI QR Code"
                      className="w-56 h-56 mx-auto"
                    />
                  </div>
                  
                  <div className="text-3xl font-bold text-slate-900 mb-8">₹{totalINR.toLocaleString()}</div>

                  <Button onClick={handleConfirmPayment} className="w-full h-14 bg-green-600 hover:bg-green-700 text-white font-bold text-lg rounded-xl shadow-sm">
                    I have completed the payment
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}