"use client";

import React, { useState, useMemo, useCallback, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  BookOpen,
  ChevronRight,
  Award,
  Loader2,
  Info,
  Camera,
  MessageSquare,
  Send,
  Heart,
  MapPin,
  Star,
  Search,
  Bell,
  Flame,
  Clock,
  Copy,
  Trophy,
} from "lucide-react";

import { NICHE_DATA } from "@/lib/niche-data";
import { PLAYBOOK_DATA } from "@/lib/playbook-data";
import { useAuth } from "@/lib/context/auth-context";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Image from "next/image";

// =============================================
// EMBEDDED WIDGETS
// =============================================
const EmbeddedSocialDemo = () => (
  <div className="w-full max-w-[280px] mx-auto aspect-[9/16] bg-slate-900 rounded-3xl border-8 border-slate-800 relative overflow-hidden shadow-2xl scale-95">
    <Image src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=600" alt="Reel" fill className="object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40" />
    <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-white">
      <span className="font-bold text-xs">Reels</span>
      <Camera size={16} />
    </div>
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[85%] bg-yellow-400 text-black font-black text-sm text-center p-2 uppercase italic transform -rotate-2 shadow-xl">
      TEXT HOOK DEAD ZONE AVOIDED
    </div>
    <div className="absolute bottom-16 right-3 flex flex-col gap-4 items-center text-white">
      <div className="flex flex-col items-center"><Heart size={20} className="fill-white" /><span className="text-[10px] font-bold mt-1">124K</span></div>
      <div className="flex flex-col items-center"><MessageSquare size={20} /><span className="text-[10px] font-bold mt-1">1.2K</span></div>
      <div className="flex flex-col items-center"><Send size={20} /><span className="text-[10px] font-bold mt-1">45K</span></div>
    </div>
    <div className="absolute bottom-4 left-3 right-16 text-white">
      <div className="flex items-center gap-2 mb-1.5">
        <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center font-bold text-[10px]">C</div>
        <span className="font-bold text-xs">hustle.academy</span>
      </div>
      <p className="text-[10px] line-clamp-2 text-slate-200">The algorithm changed yesterday. Here is exactly how to fix it... <span className="font-bold">more</span></p>
    </div>
  </div>
);

const EmbeddedMapsDemo = () => (
  <div className="w-full bg-white border border-slate-200 p-4 rounded-2xl shadow-sm">
    <header className="mb-4 flex items-center gap-2 bg-slate-50 p-2 rounded-full border border-slate-200">
      <Search size={14} className="text-slate-400 ml-1" />
      <span className="text-xs font-medium text-slate-600">best cafes near me</span>
    </header>
    <div className="bg-white border border-blue-200 rounded-xl p-3 shadow-sm relative mb-3">
      <div className="absolute -top-2 left-3 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">Ranked #1</div>
      <div className="flex gap-3 mt-3">
        <div className="w-16 h-16 bg-slate-100 rounded-lg overflow-hidden shrink-0">
          <Image src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=200" alt="Cafe" width={64} height={64} className="object-cover" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-sm text-slate-900">The Roasters Cafe</h3>
          <div className="flex items-center gap-1 mt-0.5 mb-1">
            <span className="font-bold text-xs">4.9</span>
            <div className="flex text-yellow-400"><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /></div>
          </div>
          <div className="text-[10px] text-slate-500 flex items-center gap-1"><MapPin size={10} /> 0.8 km away</div>
          <Button size="sm" className="h-6 mt-2 bg-blue-600 text-white rounded-md text-[10px] font-semibold px-3">Directions</Button>
        </div>
      </div>
    </div>
    <div className="text-center bg-green-50 text-green-700 text-[10px] font-bold p-2 rounded-lg border border-green-100">Estimated Retainer Value: ₹5,000 / Mo</div>
  </div>
);

const EmbeddedAffiliateDemo = () => (
  <div className="w-full bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden flex flex-col h-[300px]">
    <div className="bg-white border-b border-slate-200 p-3 flex items-center gap-2">
      <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center"><Bell size={14} /></div>
      <div>
        <h2 className="font-bold text-sm text-slate-800">Loot Deals India</h2>
        <p className="text-[9px] text-slate-500 uppercase tracking-wide">124k Subs</p>
      </div>
    </div>
    <div className="flex-1 p-4 flex flex-col justify-end bg-slate-100/50">
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm w-[90%]">
        <div className="font-semibold text-blue-600 text-xs mb-1">Admin</div>
        <p className="text-xs font-medium text-slate-800 mb-3">🚨 MASSIVE GLITCH ALERT 🚨<br />Nike Dunk Low Retro dropping to ₹3,499!</p>
        <Button className="w-full bg-blue-600 h-8 hover:bg-blue-700 text-white font-semibold text-[10px]">BUY NOW (AFFILIATE LINK)</Button>
      </div>
    </div>
  </div>
);

const EmbeddedFreelanceDemo = () => (
  <div className="w-full space-y-4">
    <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
      <div className="text-[10px] font-bold tracking-widest uppercase text-slate-400 mb-2">Portfolio Example</div>
      <h2 className="text-lg font-bold mb-2">Sarah Design</h2>
      <div className="grid grid-cols-2 gap-2">
        <div className="aspect-video bg-slate-100 rounded-lg overflow-hidden relative"><Image src="https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=200" alt="Work" fill className="object-cover" /></div>
        <div className="aspect-video bg-slate-100 rounded-lg overflow-hidden relative"><Image src="https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=200" alt="Work" fill className="object-cover" /></div>
      </div>
    </div>
    <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl">
      <div className="text-[10px] font-bold tracking-widest uppercase text-blue-600 mb-2">Cold DM Script</div>
      <div className="bg-white p-3 rounded-lg text-xs leading-relaxed border border-slate-200">"Hey [Founder], I noticed your landing page takes 4s to load..."</div>
    </div>
  </div>
);

// =============================================
// COURSE PLAYER
// =============================================
export default function CoursePlayerModule() {
  const params = useParams();
  const router = useRouter();
  const { userData, loading, addPoints, updateDeployment } = useAuth();

  const id = params?.id as string;
  const niche = useMemo(() => (id ? NICHE_DATA[id] : undefined), [id]);
  const playbook = useMemo(() => (id ? PLAYBOOK_DATA[id] : undefined), [id]);

  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [isInitialized, setIsInitialized] = useState(false); // Prevent hydration mismatch flash

  const [selectedOption, setSelectedOption] = useState<"A" | "B" | "C" | null>(null);
  const [showReveal, setShowReveal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [streak, setStreak] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [revealTab, setRevealTab] = useState<"explanation" | "why" | "action" | "hack">("explanation");
  const [questionRating, setQuestionRating] = useState(0);

  const isFree = niche?.isFree === true;
  const isOwner = userData?.deployment?.ownedPlaybooks?.includes(id) || (userData?.deployment?.selectedTemplate === id && userData?.deployment?.paymentStatus === "verified");
  const isAuthorized = isFree || isOwner;

  const completedModules = userData?.deployment?.playbookProgress?.[id] || [];

  // =============================================
  // LOCAL STORAGE PERSISTENCE LOGIC
  // =============================================
  useEffect(() => {
    if (!playbook || isInitialized || loading) return;

    // 1. Find the first module they haven't completed in Firestore
    const firstIncompleteIndex = playbook.modules.findIndex(
      (m) => !completedModules.includes(m.id)
    );
    const startModIndex = firstIncompleteIndex !== -1 ? firstIncompleteIndex : 0;
    setActiveModuleIndex(startModIndex);

    // 2. Check LocalStorage to see if they were halfway through this specific module
    const currentMod = playbook.modules[startModIndex];
    if (currentMod) {
      const savedQIndex = localStorage.getItem(`course_progress_${id}_${currentMod.id}`);
      if (savedQIndex !== null) {
        setActiveQuestionIndex(parseInt(savedQIndex, 10));
      }
    }

    setIsInitialized(true);
  }, [playbook, completedModules, id, isInitialized, loading]);

  // 3. Save Question Index to LocalStorage whenever it changes
  useEffect(() => {
    if (!isInitialized || !playbook) return;
    const currentMod = playbook.modules[activeModuleIndex];
    if (currentMod) {
      localStorage.setItem(`course_progress_${id}_${currentMod.id}`, activeQuestionIndex.toString());
    }
  }, [activeQuestionIndex, activeModuleIndex, id, isInitialized, playbook]);


  const currentModule = playbook?.modules[activeModuleIndex];
  const currentQuestion = currentModule?.questions[activeQuestionIndex];
  const totalModules = playbook?.modules.length || 0;
  const progressPercent = totalModules ? Math.round((completedModules.length / totalModules) * 100) : 0;

  // Dynamic Widget
  const ActiveVisualWidget = useMemo(() => {
    if (id.includes("instagram") || id.includes("youtube") || id.includes("influencer")) return <EmbeddedSocialDemo />;
    if (id.includes("local") || id.includes("maps") || id.includes("swiggy")) return <EmbeddedMapsDemo />;
    if (id.includes("affiliate") || id.includes("telegram")) return <EmbeddedAffiliateDemo />;
    if (id.includes("resume") || id.includes("dm") || id.includes("freelance")) return <EmbeddedFreelanceDemo />;
    return <EmbeddedSocialDemo />;
  }, [id]);

  const valueContent = useMemo(() => {
    if (!currentQuestion || !niche) return { why: "", action: "", hack: "", template: "" };
    const nicheName = niche.label.toLowerCase();
    return {
      why: `In the ${nicheName} space, this answer directly influences the algorithm / client trust / conversion rate because ${currentQuestion.correctAnswer === "A" ? "specificity wins attention" : currentQuestion.correctAnswer === "B" ? "speed + proof builds authority" : "emotional hooks convert 3× better"}.`,
      action: `Do this in the next 60 seconds:\n1. Open your ${nicheName === "instagram" ? "Reels editor" : nicheName.includes("local") ? "Google Maps listing" : nicheName.includes("affiliate") ? "Telegram channel" : "client outreach tool"}\n2. Apply the exact phrasing from the correct answer\n3. Post / send & track results`,
      hack: `PRO HACK ONLY FOR ${niche.label.toUpperCase()} PLAYBOOK:\n${id.includes("instagram") ? "Add a 3-second text overlay in the first frame → +47% watch time" : id.includes("maps") ? "Claim the 'Most Relevant' badge by adding 5 photos + reply to every review within 2h" : id.includes("affiliate") ? "Use the word 'glitch' in subject line → 68% open rate spike" : "Attach a 7-second Loom showing the before/after → 4× reply rate"}`,
      template: id.includes("instagram") ? "The algorithm changed yesterday. Here's exactly how to fix it in 2026..." : 
                id.includes("maps") ? "Hey, I ranked #1 for 'best cafe near me' in your area. Want the same for your business?" :
                id.includes("affiliate") ? "🚨 MASSIVE GLITCH ALERT 🚨 [Product] dropping to ₹[price] – limited stock!" :
                "Hey [Founder], I spotted a 4s load-time issue costing you conversions. Here's the exact fix (Figma link inside).",
    };
  }, [currentQuestion, niche, id]);

  const handleOptionSelect = useCallback(async (option: "A" | "B" | "C") => {
    if (showReveal || isProcessing || !currentQuestion) return;

    const timeSpent = Date.now() - questionStartTime;
    const isCorrect = option === currentQuestion.correctAnswer;

    setSelectedOption(option);
    setIsProcessing(true);

    let pointsEarned = currentQuestion.points || 100;
    if (isCorrect) {
      const speedBonus = timeSpent < 25000 ? 75 : timeSpent < 40000 ? 40 : 0;
      pointsEarned += speedBonus;
      await addPoints(pointsEarned);

      const newStreak = streak + 1;
      setStreak(newStreak);

      toast.success(`Correct! +${pointsEarned} pts`, {
        description: speedBonus > 0 ? `Speed bonus +${speedBonus} • ${newStreak} streak 🔥` : `Streak at ${newStreak} 🔥`,
      });
    } else {
      setStreak(0);
      toast.error("Not quite right", { description: "Review all 4 tabs below for maximum value" });
    }

    setShowReveal(true);
    setIsProcessing(false);
  }, [showReveal, isProcessing, currentQuestion, questionStartTime, streak, addPoints]);

  const handleNext = useCallback(() => {
    setShowReveal(false);
    setSelectedOption(null);
    setRevealTab("explanation");
    setQuestionRating(0);
    setQuestionStartTime(Date.now());

    if (activeQuestionIndex < (currentModule?.questions.length || 0) - 1) {
      setActiveQuestionIndex((prev) => prev + 1);
    } else {
      handleModuleComplete();
    }
  }, [activeQuestionIndex, currentModule]);

  const handleModuleComplete = useCallback(async () => {
    if (!currentModule || !id) return;
    
    // Clear the local storage for this module since it is now complete
    localStorage.removeItem(`course_progress_${id}_${currentModule.id}`);

    const currentProgress = userData?.deployment?.playbookProgress?.[id] || [];
    if (!currentProgress.includes(currentModule.id)) {
      await updateDeployment({
        playbookProgress: {
          ...(userData?.deployment?.playbookProgress || {}),
          [id]: [...currentProgress, currentModule.id],
        },
      });
    }

    if (activeModuleIndex < playbook!.modules.length - 1) {
      setActiveModuleIndex((prev) => prev + 1);
      setActiveQuestionIndex(0); // This will trigger the useEffect to save '0' into the new module's local storage
      setStreak(0);
      toast.success("Module Completed! 🎉", { description: `${progressPercent}% of course done` });
    } else {
      toast.success("Course Finished! 🏆", { description: "You now own this niche playbook forever" });
      router.push("/dashboard");
    }
  }, [currentModule, id, activeModuleIndex, playbook, userData, updateDeployment, progressPercent, router]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (showReveal) {
        if (e.key === " " || e.key === "Enter") handleNext();
        return;
      }
      if (["A", "B", "C", "1", "2", "3"].includes(e.key.toUpperCase())) {
        const option = e.key.toUpperCase() === "1" ? "A" : e.key.toUpperCase() === "2" ? "B" : e.key.toUpperCase() === "3" ? "C" : e.key.toUpperCase();
        handleOptionSelect(option as "A" | "B" | "C");
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [showReveal, handleNext, handleOptionSelect]);

  // Loading & auth guards
  if (loading || !isInitialized) return <div className="min-h-screen bg-slate-50 flex items-center justify-center"><Loader2 className="animate-spin text-blue-600" size={48} /></div>;
  if (!playbook || !niche) return <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-500">Course Not Found</div>;
  if (!isAuthorized) return <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-500">Enrollment Required</div>;

  return (
    <main className="min-h-screen w-full bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* HEADER */}
      <header className="flex-none bg-white border-b border-slate-200 h-16 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600 transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <div className="hidden sm:block">
              <div className="font-bold text-slate-900">{niche.label}</div>
              <div className="text-xs text-slate-500 font-medium">{currentModule?.title}</div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {/* Streak */}
            <div className="flex items-center gap-2 bg-orange-50 border border-orange-100 px-4 py-1.5 rounded-full">
              <Flame size={18} className="text-orange-600" />
              <span className="font-bold text-sm text-orange-800 tabular-nums">{streak}</span>
              <span className="text-xs text-orange-600 hidden sm:inline">Streak</span>
            </div>

            <div className="text-sm font-medium text-slate-500">
              Module {activeModuleIndex + 1}
              <span className="ml-2 bg-slate-100 px-3 py-1 rounded-md font-bold text-slate-900">
                {activeQuestionIndex + 1} / {currentModule?.questions.length}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* PROGRESS BAR */}
      <div className="h-1 bg-slate-100 sticky top-16 z-30">
        <div className="h-1 bg-gradient-to-r from-blue-600 to-emerald-500 transition-all" style={{ width: `${progressPercent}%` }} />
      </div>

      <div className="flex-1 flex overflow-hidden max-w-7xl mx-auto w-full">
        {/* SIDEBAR SYLLABUS */}
        <aside className="hidden xl:block w-80 bg-white border-r border-slate-200 overflow-y-auto py-6">
          <div className="px-6 text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <BookOpen size={16} /> COURSE SYLLABUS
          </div>
          <div className="px-4 space-y-1">
            {playbook.modules.map((mod, i) => {
              const isActive = activeModuleIndex === i;
              const isDone = completedModules.includes(mod.id);
              return (
                <div key={mod.id} className={cn("p-4 rounded-xl flex items-start gap-3 transition-colors", isActive && "bg-blue-50 border border-blue-100", isDone && "opacity-70")}>
                  <div className="mt-0.5 shrink-0">
                    {isDone ? <CheckCircle2 size={18} className="text-green-500" /> : <div className={cn("w-4 h-4 rounded-full border-2", isActive ? "border-blue-600" : "border-slate-300")} />}
                  </div>
                  <div>
                    <div className={cn("font-semibold text-sm", isActive ? "text-blue-900" : "text-slate-700")}>{mod.title}</div>
                    <div className="text-xs text-slate-500">Section {i + 1}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 lg:p-12">
          <div className="max-w-4xl mx-auto">

            {/* QUESTION */}
            <div className={cn("transition-all max-w-2xl mx-auto", showReveal && "opacity-40 scale-[0.97]")}>
              <span className="inline-block px-3 py-1 bg-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider rounded-md mb-4">QUESTION {activeQuestionIndex + 1}</span>
              <h2 className="text-3xl font-bold leading-tight mb-8">{currentQuestion?.question}</h2>

              <div className="space-y-3">
                {Object.entries(currentQuestion?.options || {}).map(([key, value], idx) => (
                  <button
                    key={key}
                    disabled={showReveal}
                    onClick={() => handleOptionSelect(key as "A" | "B" | "C")}
                    className={cn(
                      "w-full text-left p-5 rounded-2xl border-2 transition-all flex items-center gap-4 group",
                      selectedOption === key ? "bg-blue-50 border-blue-500" : "bg-white border-slate-200 hover:border-blue-400"
                    )}
                  >
                    <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold shrink-0 group-hover:bg-blue-100 transition-colors">{key}</div>
                    <span className="font-medium text-base leading-relaxed">{value}</span>
                  </button>
                ))}
              </div>
              <div className="mt-4 text-xs text-slate-400 flex items-center gap-1">
                <Clock size={14} /> Press <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">A</span> <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">B</span> <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">C</span> or <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">1</span><span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">2</span><span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">3</span> • <span className="text-blue-600">Faster = bigger bonus</span>
              </div>
            </div>

            {/* === MAXIMUM VALUE REVEAL AREA === */}
            {showReveal && currentQuestion && (
              <div className="mt-12 border-t border-slate-200 pt-10 animate-in fade-in slide-in-from-bottom-6">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

                  {/* LEFT: 4-TAB LEARNING ENGINE */}
                  <div className="lg:col-span-3">
                    <div className="flex items-center gap-3 mb-6">
                      <Info size={28} className={selectedOption === currentQuestion.correctAnswer ? "text-green-600" : "text-amber-600"} />
                      <h3 className={cn("text-3xl font-bold", selectedOption === currentQuestion.correctAnswer ? "text-green-700" : "text-amber-700")}>
                        {selectedOption === currentQuestion.correctAnswer ? "Spot On. Maximum Value Unlocked." : "Review the intel"}
                      </h3>
                    </div>

                    {/* TABS */}
                    <div className="flex border-b border-slate-200 mb-6 text-sm">
                      {(["explanation", "why", "action", "hack"] as const).map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setRevealTab(tab)}
                          className={cn(
                            "px-6 py-3 font-medium border-b-2 transition-all -mb-[1px]",
                            revealTab === tab ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-700"
                          )}
                        >
                          {tab === "explanation" && "Core Explanation"}
                          {tab === "why" && "Why It Works"}
                          {tab === "action" && "60-Second Action"}
                          {tab === "hack" && "Niche Pro Hack"}
                        </button>
                      ))}
                    </div>

                    <div className="min-h-[260px]">
                      {revealTab === "explanation" && <p className="text-lg leading-relaxed text-slate-700">{currentQuestion.reveal}</p>}
                      {revealTab === "why" && <p className="text-lg leading-relaxed text-slate-700">{valueContent.why}</p>}
                      {revealTab === "action" && <pre className="text-sm bg-slate-50 p-5 rounded-2xl whitespace-pre-wrap font-medium text-slate-700 border border-slate-100">{valueContent.action}</pre>}
                      {revealTab === "hack" && <p className="text-lg leading-relaxed font-medium text-emerald-700 bg-emerald-50/70 p-5 rounded-2xl border border-emerald-100">{valueContent.hack}</p>}
                    </div>

                    {/* COPY & DEPLOY BUTTON */}
                    <Button
                      onClick={() => {
                        navigator.clipboard.writeText(valueContent.template);
                        toast.success("Template copied!", { description: "Paste it directly into your tool and deploy now" });
                      }}
                      className="mt-6 w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2"
                    >
                      <Copy size={18} /> Copy Ready-to-Deploy Template
                    </Button>

                    {/* RATE FOR BONUS */}
                    <div className="mt-10">
                      <p className="text-xs uppercase tracking-widest text-slate-400 mb-2">How valuable was this lesson?</p>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={async () => {
                              setQuestionRating(star);
                              if (star >= 4) {
                                await addPoints(25);
                                toast.success("Bonus +25 pts", { description: "Thank you – you just unlocked a Mastery Insight" });
                              }
                            }}
                            className="text-3xl transition-transform hover:scale-110"
                          >
                            {star <= questionRating ? "★" : "☆"}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* RIGHT: VISUAL + VISUAL CONFIDENCE */}
                  <div className="lg:col-span-2 bg-slate-100 p-6 rounded-3xl border border-slate-200 flex flex-col items-center">
                    <div className="mb-6 text-center">
                      <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-1 text-xs font-medium text-slate-500 border">
                        <Trophy size={14} className="text-amber-500" /> Real-world example
                      </div>
                    </div>
                    {ActiveVisualWidget}
                  </div>
                </div>

                <Button onClick={handleNext} size="lg" className="mt-10 w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl px-12 py-6 text-lg">
                  Continue to Next Question <ChevronRight className="ml-2" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}