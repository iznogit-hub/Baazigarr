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
        description: `@${cleanHandle} linked to your Syndicate operative profile.`,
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
    <div className="p-4 sm:p-6 pb-32">
      <div className="mb-8 pl-4 border-l-4 border-cyan-500">
        <div className="text-cyan-500 text-[10px] font-black tracking-[0.4em] mb-1">
          DOSSIER
        </div>
        <div className="text-white text-3xl font-black tracking-tight uppercase">
          Your Network
        </div>
      </div>

      <div className="bg-black/60 backdrop-blur-xl border border-white/8 p-6 rounded-3xl mb-8 shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gradient-to-tr from-pink-500 to-orange-400 rounded-lg">
            <Instagram className="text-white" size={18} />
          </div>
          <div>
            <h3 className="text-white font-black uppercase tracking-widest text-lg">
              Social Link
            </h3>
            <p className="text-neutral-400 text-xs font-mono">
              Bind your IG to challenge targets.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 font-black">
              @
            </span>
            <Input
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="username"
              className="pl-8 h-14 bg-neutral-950 border-neutral-800 text-white font-mono text-lg rounded-xl"
            />
          </div>
          <Button
            variant="syndicate"
            size="lg"
            onClick={saveHandle}
            disabled={isLinking || !handle}
            className="h-14 sm:w-32 rounded-xl"
          >
            {isLinking ? "SECURING" : "LOCK IN"}
          </Button>
        </div>
      </div>
    </div>
  );
}