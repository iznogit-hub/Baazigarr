"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/context/auth-context";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { toast } from "sonner";
import { triggerHaptic } from "@/lib/haptics";
import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function DossierNetwork() {
  const { userData } = useAuth() as any;
  const [handle, setHandle] = useState(userData?.instagramHandle || "");
  const [isLinking, setIsLinking] = useState(false);

  const saveHandle = async () => {
    if (!handle.trim() || !userData?.uid) return;
    setIsLinking(true);
    triggerHaptic("tap");
    try {
      const cleanHandle = handle.replace("@", "").trim();
      await updateDoc(doc(db, "users", userData.uid), {
        instagramHandle: cleanHandle,
      });
      toast.success("HANDLE BOUND", {
        description: `@${cleanHandle} linked to your Famous Society operative profile.`,
      });
    } catch {
      toast.error("LINK FAILED", {
        description: "Could not persist handle to ledger. Please try again.",
      });
    } finally {
      setIsLinking(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 pb-32 text-white">
      <div className="mb-8 pl-4 border-l-4 border-[#FFB6CC]">
        <div className="text-[#FFB6CC] text-[10px] font-black tracking-[0.4em] mb-1 font-mono">
          DOSSIER
        </div>
        <div className="text-white text-3xl font-black tracking-tight uppercase">
          Your Network
        </div>
      </div>

      <div className="bg-[#0d0b0e]/95 backdrop-blur-xl border border-[#FFB6CC]/15 p-6 rounded-3xl mb-8 shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-[#1a1214] border border-[#FFB6CC]/30 rounded-lg">
            <Instagram className="text-[#FFB6CC]" size={18} />
          </div>
          <div>
            <h3 className="text-white font-black uppercase tracking-widest text-lg">
              Social Link
            </h3>
            <p className="text-[#8a7076] text-xs font-mono">
              Bind your IG to challenge targets.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8a7076] font-black">
              @
            </span>
            <Input
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="username"
              className="pl-8 h-14 bg-[#080508] border-[#FFB6CC]/20 text-white font-mono text-lg rounded-xl focus:border-[#FFB6CC]"
            />
          </div>
          <Button
            onClick={saveHandle}
            disabled={isLinking || !handle}
            className="h-14 sm:w-32 rounded-xl bg-[#FFB6CC] hover:bg-[#ffc5d6] text-[#080508] font-black text-xs uppercase tracking-widest shadow-[0_0_15px_rgba(255,182,204,0.3)]"
          >
            {isLinking ? "SECURING" : "LOCK IN"}
          </Button>
        </div>
      </div>
    </div>
  );
}