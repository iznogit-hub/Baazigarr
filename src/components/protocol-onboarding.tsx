"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Globe, Code2, Briefcase, Paintbrush } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSfx } from "@/hooks/use-sfx";

export default function ProtocolOnboarding() {
  const router = useRouter();
  const { play } = useSfx();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    brandName: "",
    mission: "",
    vibe: "Dark & Premium",
  });

  const nextStep = () => {
    play("click");
    if (step < 3) setStep((prev) => prev + 1);
  };

  const handleComplete = async () => {
    play("success");
    // This is where you will update Firebase with their answers
    // await updateDoc(doc(db, "users", user.uid), { brandDetails: formData });
    router.push("/dashboard");
  };

  return (
    <div className="w-full max-w-xl mx-auto p-8 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl relative overflow-hidden">
        
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-1 bg-neutral-900">
            <div 
                className="h-full bg-cyan-500 transition-all duration-500" 
                style={{ width: `${(step / 3) * 100}%` }}
            />
        </div>

        <div className="text-center mb-10 mt-4">
            <Globe className="w-12 h-12 text-cyan-500 mx-auto mb-4" />
            <h2 className="text-2xl font-black uppercase tracking-widest text-white">Project Intake</h2>
            <p className="text-xs font-mono text-neutral-400 mt-2">Answer 3 questions to generate your free Next.js website.</p>
        </div>

        {/* STEP 1: BRAND NAME */}
        {step === 1 && (
            <div className="space-y-6 animate-fade-in">
                <div>
                    <label className="text-xs font-mono text-cyan-500 uppercase tracking-widest mb-2 block">01. What is your Brand Name?</label>
                    <input 
                        type="text" 
                        value={formData.brandName}
                        onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                        placeholder="e.g., Nexus Dynamics"
                        className="w-full bg-neutral-900 border border-white/10 rounded-lg px-4 py-4 text-white font-bold focus:outline-none focus:border-cyan-500 transition-colors"
                        autoFocus
                    />
                </div>
                <button 
                    onClick={nextStep}
                    disabled={!formData.brandName}
                    className="w-full py-4 bg-cyan-600 text-black font-black uppercase tracking-widest hover:bg-cyan-500 disabled:opacity-50 transition-all rounded-lg flex items-center justify-center gap-2"
                >
                    Continue <ArrowRight size={16} />
                </button>
            </div>
        )}

        {/* STEP 2: MISSION */}
        {step === 2 && (
            <div className="space-y-6 animate-fade-in">
                <div>
                    <label className="text-xs font-mono text-cyan-500 uppercase tracking-widest mb-2 block">02. Describe your mission in one sentence.</label>
                    <textarea 
                        value={formData.mission}
                        onChange={(e) => setFormData({ ...formData, mission: e.target.value })}
                        placeholder="e.g., We build autonomous drone software for the agricultural sector."
                        className="w-full bg-neutral-900 border border-white/10 rounded-lg px-4 py-4 text-white font-medium focus:outline-none focus:border-cyan-500 transition-colors h-32 resize-none"
                        autoFocus
                    />
                </div>
                <button 
                    onClick={nextStep}
                    disabled={!formData.mission}
                    className="w-full py-4 bg-cyan-600 text-black font-black uppercase tracking-widest hover:bg-cyan-500 disabled:opacity-50 transition-all rounded-lg flex items-center justify-center gap-2"
                >
                    Continue <ArrowRight size={16} />
                </button>
            </div>
        )}

        {/* STEP 3: VIBE */}
        {step === 3 && (
            <div className="space-y-6 animate-fade-in">
                <div>
                    <label className="text-xs font-mono text-cyan-500 uppercase tracking-widest mb-4 block">03. Select your visual aesthetic.</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {["Dark & Premium", "Minimal & Clean", "Cyberpunk / Web3", "Corporate Trust"].map((vibe) => (
                            <div 
                                key={vibe}
                                onClick={() => {
                                    play("hover");
                                    setFormData({ ...formData, vibe });
                                }}
                                className={cn(
                                    "p-4 border rounded-lg cursor-pointer transition-all flex items-center gap-3",
                                    formData.vibe === vibe ? "border-cyan-500 bg-cyan-900/20 text-white" : "border-white/10 text-neutral-400 hover:border-white/30"
                                )}
                            >
                                <Paintbrush size={16} className={formData.vibe === vibe ? "text-cyan-500" : ""} />
                                <span className="font-bold text-sm">{vibe}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <button 
                    onClick={handleComplete}
                    className="w-full py-5 mt-4 bg-white text-black font-black uppercase tracking-widest hover:bg-cyan-400 transition-all rounded-lg flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                >
                    <Code2 size={20} /> Initialize Deployment
                </button>
            </div>
        )}
    </div>
  );
}