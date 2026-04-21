"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
  collection, doc, updateDoc, query, increment, onSnapshot, orderBy 
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/context/auth-context";
import { 
  ArrowLeft, Globe, Banknote, CheckCircle2, Zap, Users, ExternalLink, 
  Target, BookOpen, Lock, Activity, Clock, ShieldCheck, Check
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TransitionLink } from "@/components/ui/transition-link";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

import { NICHE_DATA } from "@/lib/niche-data";

export default function AdminDashboardPage() {
  const { userData, loading: authLoading } = useAuth(); 
  const router = useRouter();
  
  const [activeTab, setActiveTab] = useState<"ORDERS" | "ENROLLMENTS" | "TASKS" | "STUDENTS">("ORDERS");
  
  const [clients, setClients] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  
  const [assetLinks, setAssetLinks] = useState<Record<string, string>>({});
  const [proofLinks, setProofLinks] = useState<Record<string, string>>({});
  
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);

  // Security Check
  const isAdmin = userData?.email === "iznoatwork@gmail.com"; 

  useEffect(() => {
    if (!authLoading) {
      if (!userData) router.push("/auth/login");
      else if (!isAdmin) {
        toast.error("Unauthorized Access.");
        router.push("/dashboard");
      }
    }
  }, [isAdmin, authLoading, router, userData]);

  useEffect(() => {
    if (!isAdmin) return;

    const unsubClients = onSnapshot(query(collection(db, "users")), (snap) => {
        setClients(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const unsubPayments = onSnapshot(query(collection(db, "payment_attempts"), orderBy("timestamp", "desc")), (snap) => {
        setPayments(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    setLoading(false);
    return () => { unsubClients(); unsubPayments(); };
  }, [isAdmin]);

  // --- DERIVED DATA ---
  const pendingCourseUnlocks = clients.filter(c => c.deployment?.paymentStatus === "pending_verification");
  const pendingAssets = clients.filter(c => c.deployment?.paymentStatus === "verified" && c.deployment?.status !== "live");
  
  const pendingTasks = clients.flatMap(c => 
    (c.deployment?.tasks || [])
      .filter((t: any) => t.status === "pending")
      .map((t: any, index: number) => ({ 
        client: c, 
        task: t, 
        uniqueKey: `${c.id}_${t.id}_${index}`
      }))
  );

  const pendingTopups = payments.filter(p => p.status === "pending" || p.status === "QR_Shown");

  // --- ACTIONS (Backend logic kept intact) ---
  const handleVerifyEnrollment = async (client: any) => {
      if (!confirm(`Verify payment and unlock course for ${client.username || client.email}?`)) return;
      setProcessing(client.id);
      
      try {
          const selectedTemplate = client.deployment?.selectedTemplate;
          const selectedAddons = client.deployment?.selectedAddons || [];
          const newTasks: any[] = [];
          
          if (selectedTemplate && NICHE_DATA[selectedTemplate]) {
              const niche = NICHE_DATA[selectedTemplate];
              
              newTasks.push({
                  id: `base_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`, 
                  title: `Course Unlock: ${niche.label}`,
                  description: `Configure access to primary modules and prepare resource materials.`,
                  status: "pending",
                  proofUrl: "",
                  pkgName: "BASE_COURSE"
              });

              selectedAddons.forEach((addonId: string) => {
                  const addon = niche.addons?.find((a: any) => a.id === addonId);
                  if (addon) {
                      newTasks.push({
                          id: `addon_${addon.id}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`, 
                          title: `Feature Add-on: ${addon.name}`,
                          description: "Setup and configure this optional module.",
                          status: "pending",
                          proofUrl: "",
                          pkgName: "UPSELL_MODULE"
                      });
                  }
              });
          }

          const existingTasks = client.deployment?.tasks || [];

          await updateDoc(doc(db, "users", client.id), { 
              "deployment.paymentStatus": "verified",
              "websiteStatus": "building", // Kept variable name to not break DB
              "deployment.tasks": [...existingTasks, ...newTasks]
          });
          
          toast.success(`Verified: Course unlocked for user.`);
      } catch (e) { 
        toast.error("Verification failed."); 
      } finally { 
        setProcessing(null); 
      }
  };

  const handleVerifyTopup = async (payment: any) => {
      if (!confirm(`Verify ₹${payment.amount} payment and add reward points?`)) return;
      setProcessing(payment.id);
      
      try {
          const pointsToAdd = Math.floor(payment.amount / 100); 
          await updateDoc(doc(db, "users", payment.uid), { "wallet.credits": increment(pointsToAdd) });
          await updateDoc(doc(db, "payment_attempts", payment.id), { status: "verified" });
          toast.success(`Verified: ${pointsToAdd} points added.`);
      } catch (e) { 
        toast.error("Top-up verification failed."); 
      } finally { 
        setProcessing(null); 
      }
  };

  const handleSendAssets = async (clientId: string) => {
      const link = assetLinks[clientId];
      if (!link) {
        return toast.error("Please enter a valid asset URL (e.g., Google Drive link).");
      }

      setProcessing(clientId);
      try {
          await updateDoc(doc(db, "users", clientId), { 
            websiteStatus: "live",
            "deployment.status": "live",
            "deployment.vercelUrl": link // Re-using variable to not break DB
          });
          toast.success("Assets successfully delivered to the student.");
      } catch (e) { 
        toast.error("Failed to deliver assets."); 
      } finally { 
        setProcessing(null); 
      }
  };

  const handleMarkTaskComplete = async (clientId: string, taskId: string) => {
      const link = proofLinks[taskId] || "";
      setProcessing(taskId);
      
      try {
          const client = clients.find(c => c.id === clientId);
          const updatedTasks = client.deployment.tasks.map((t: any) =>
              t.id === taskId ? { ...t, status: "completed", proofUrl: link } : t
          );
          
          await updateDoc(doc(db, "users", clientId), { "deployment.tasks": updatedTasks });
          toast.success("Task marked as completed.");
      } catch (e) { 
        toast.error("Failed to update task."); 
      } finally { 
        setProcessing(null); 
      }
  };

  if (authLoading || (!isAdmin && !loading)) return null;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-blue-200">
      
      {/* HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm flex-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <TransitionLink href="/dashboard" className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg transition-colors">
              <ArrowLeft size={20} />
            </TransitionLink>
            <div>
              <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <ShieldCheck className="text-blue-600" /> Admin Dashboard
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto hide-scrollbar">
            <div className="bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg flex items-center gap-2 whitespace-nowrap">
                <Banknote size={16} className="text-amber-600" />
                <span className="text-sm font-semibold text-amber-800">
                  {pendingCourseUnlocks.length + pendingTopups.length} Orders
                </span>
            </div>
            <div className="bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-lg flex items-center gap-2 whitespace-nowrap">
                <BookOpen size={16} className="text-blue-600" />
                <span className="text-sm font-semibold text-blue-800">
                  {pendingAssets.length} Assets Pending
                </span>
            </div>
            <div className="bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-2 whitespace-nowrap">
                <Target size={16} className="text-slate-600" />
                <span className="text-sm font-semibold text-slate-800">
                  {pendingTasks.length} Tasks
                </span>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-1 border-t border-slate-100 pt-2 pb-2 overflow-x-auto hide-scrollbar">
          {["ORDERS", "ENROLLMENTS", "TASKS", "STUDENTS"].map((tab) => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab as any)} 
              className={cn(
                "px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap", 
                activeTab === tab ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-100"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <ScrollArea className="flex-1 p-4 sm:p-6 lg:p-8">
          
          {/* --- ORDERS TAB --- */}
          {activeTab === "ORDERS" && (
              <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in duration-300">
                  
                  {/* Course Unlocks */}
                  <section>
                    <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2 pb-2 border-b border-slate-200">
                      <Lock size={18} className="text-blue-600"/> Pending Course Enrollments
                    </h2>
                    {pendingCourseUnlocks.length === 0 && <p className="text-slate-500 text-sm">No pending course orders.</p>}
                    
                    <div className="grid gap-4">
                      {pendingCourseUnlocks.map(c => {
                          const courseLabel = c.deployment?.selectedTemplate ? NICHE_DATA[c.deployment.selectedTemplate]?.label : "Unknown Course";
                          return (
                            <div key={c.id} className="bg-white border border-slate-200 p-5 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                      <h3 className="font-bold text-slate-900">{c.username || c.email}</h3>
                                      <span className="text-xs font-semibold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-md">Action Required</span>
                                    </div>
                                    <p className="text-sm text-slate-500 mb-3">{c.email}</p>
                                    
                                    <div className="flex flex-wrap gap-2">
                                      <span className="text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100 px-2 py-1 rounded-md flex items-center gap-1">
                                        <BookOpen size={12}/> {courseLabel}
                                      </span>
                                      <span className="text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200 px-2 py-1 rounded-md flex items-center gap-1">
                                        <Zap size={12}/> {c.deployment?.selectedAddons?.length || 0} Add-ons
                                      </span>
                                    </div>
                                </div>
                                <Button 
                                  onClick={() => handleVerifyEnrollment(c)} 
                                  disabled={processing === c.id} 
                                  className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg shadow-sm"
                                >
                                    Verify Payment <Check size={16} className="ml-2"/>
                                </Button>
                            </div>
                          );
                      })}
                    </div>
                  </section>

                  {/* Point Topups */}
                  <section>
                    <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2 pb-2 border-b border-slate-200">
                      <Banknote size={18} className="text-blue-600"/> Point Purchases
                    </h2>
                    {pendingTopups.length === 0 && <p className="text-slate-500 text-sm">No pending point purchases.</p>}
                    
                    <div className="grid gap-4">
                      {pendingTopups.map(p => (
                          <div key={p.id} className="bg-white border border-slate-200 p-5 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow">
                              <div>
                                  <h3 className="font-bold text-slate-900 mb-1">{p.brandName || p.username}</h3>
                                  <p className="text-sm font-medium text-slate-600 flex items-center gap-1">
                                    Total Paid: ₹{p.amount?.toLocaleString()}
                                  </p>
                              </div>
                              <Button 
                                onClick={() => handleVerifyTopup(p)} 
                                disabled={processing === p.id} 
                                className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm"
                              >
                                  Add {Math.floor(p.amount / 100)} Points <Zap size={16} className="ml-2"/>
                              </Button>
                          </div>
                      ))}
                    </div>
                  </section>
              </div>
          )}

          {/* --- ENROLLMENTS TAB (Handling Assets) --- */}
          {activeTab === "ENROLLMENTS" && (
              <div className="max-w-5xl mx-auto space-y-4 animate-in fade-in duration-300">
                  {pendingAssets.length === 0 && <p className="text-slate-500 text-sm mt-4 text-center">No students waiting for course materials.</p>}
                  
                  {pendingAssets.map(client => (
                      <div key={client.id} className="bg-white border border-slate-200 p-6 rounded-xl space-y-4 shadow-sm hover:shadow-md transition-shadow">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-4">
                              <div>
                                  <h3 className="font-bold text-slate-900">{client.username || client.email}</h3>
                                  <p className="text-sm text-slate-500 mb-2">{client.email}</p>
                                  <span className="text-xs font-medium bg-blue-50 text-blue-700 px-2 py-1 rounded-md">
                                    {client.deployment?.selectedTemplate ? NICHE_DATA[client.deployment.selectedTemplate]?.label : "Course Access"}
                                  </span>
                              </div>
                              <div className="text-left sm:text-right">
                                <div className="text-xs text-slate-500 uppercase font-semibold">Ordered On</div>
                                <div className="text-sm font-medium text-slate-800 flex items-center gap-1 sm:justify-end mt-1">
                                  <Clock size={14} className="text-slate-400" />
                                  {new Date(client.deployment?.startTime).toLocaleDateString()}
                                </div>
                              </div>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-3 pt-2">
                              <Input 
                                  placeholder="Paste Resource Link (e.g., Google Drive)..." 
                                  className="flex-1 bg-slate-50 border-slate-300 focus:border-blue-500 h-12"
                                  value={assetLinks[client.id] || ""}
                                  onChange={(e) => setAssetLinks({...assetLinks, [client.id]: e.target.value})}
                              />
                              <Button 
                                onClick={() => handleSendAssets(client.id)} 
                                disabled={processing === client.id} 
                                className="h-12 w-full sm:w-auto px-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm"
                              >
                                  Send Materials <Globe size={16} className="ml-2"/>
                              </Button>
                          </div>
                      </div>
                  ))}
              </div>
          )}

          {/* --- TASKS TAB --- */}
          {activeTab === "TASKS" && (
              <div className="max-w-5xl mx-auto space-y-4 animate-in fade-in duration-300">
                  {pendingTasks.length === 0 && <p className="text-slate-500 text-sm mt-4 text-center">No pending student support tasks.</p>}
                  
                  {pendingTasks.map(({ client, task, uniqueKey }) => (
                      <div key={uniqueKey} className="bg-white border border-slate-200 p-6 rounded-xl space-y-4 shadow-sm hover:shadow-md transition-shadow">
                          <div>
                              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                Student: {client.username || client.email}
                              </div>
                              <h3 className="text-lg font-bold text-slate-900">{task.title}</h3>
                              <p className="text-sm text-slate-600 mt-1">{task.description}</p>
                          </div>
                          
                          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100 mt-4">
                              <Input 
                                placeholder="Optional Note or Proof Link..." 
                                className="flex-1 bg-slate-50 border-slate-300 focus:border-blue-500 h-12"
                                value={proofLinks[task.id] || ""}
                                onChange={(e) => setProofLinks({...proofLinks, [task.id]: e.target.value})}
                              />
                              <Button 
                                onClick={() => handleMarkTaskComplete(client.id, task.id)} 
                                disabled={processing === task.id} 
                                className="h-12 w-full sm:w-auto px-8 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg shadow-sm"
                              >
                                  Mark Complete <CheckCircle2 size={16} className="ml-2"/>
                              </Button>
                          </div>
                      </div>
                  ))}
              </div>
          )}

          {/* --- STUDENTS TAB --- */}
          {activeTab === "STUDENTS" && (
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-in fade-in duration-300">
                  {clients.map(c => (
                      <div key={c.id} className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col">
                          <div className="flex items-start gap-4 mb-4 border-b border-slate-100 pb-4">
                            <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold shrink-0">
                              {(c.username || c.email || "U").charAt(0).toUpperCase()}
                            </div>
                            <div className="overflow-hidden">
                              <h3 className="text-base font-bold text-slate-900 truncate">{c.username || "Unnamed Student"}</h3>
                              <p className="text-sm text-slate-500 truncate">{c.email}</p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3 mb-4">
                              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                                  <span className="block text-xs text-slate-500 mb-1">Current Course</span>
                                  <span className="font-semibold text-slate-900 text-sm truncate block">
                                    {c.deployment?.selectedTemplate ? NICHE_DATA[c.deployment.selectedTemplate]?.label : "None"}
                                  </span>
                              </div>
                              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                                  <span className="block text-xs text-slate-500 mb-1">Status</span>
                                  <span className={cn(
                                    "font-semibold text-sm", 
                                    c.websiteStatus === "live" ? "text-green-600" : "text-amber-600"
                                  )}>
                                    {c.websiteStatus === "live" ? "Active" : "Pending Setup"}
                                  </span>
                              </div>
                          </div>

                          {c.deployment?.vercelUrl && (
                              <div className="mt-auto">
                                <a 
                                  href={c.deployment.vercelUrl} 
                                  target="_blank" 
                                  rel="noreferrer" 
                                  className="flex items-center justify-center gap-2 p-3 bg-slate-50 hover:bg-slate-100 transition-colors rounded-lg border border-slate-200 text-slate-700 font-medium text-sm w-full"
                                >
                                  View Student Assets <ExternalLink size={16} className="text-slate-400"/>
                                </a>
                              </div>
                          )}
                      </div>
                  ))}
              </div>
          )}

      </ScrollArea>
    </main>
  );
}