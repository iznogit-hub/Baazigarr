"use client";

import React, { useEffect, useRef } from "react";
import { useAuth } from "@/lib/context/auth-context";
import { cn } from "@/lib/utils";

interface AdSenseBannerProps {
  adSlot?: string;
  adFormat?: "auto" | "fluid" | "rectangle" | "horizontal";
  fullWidthResponsive?: boolean;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export function AdSenseBanner({
  adSlot,
  adFormat = "auto",
  fullWidthResponsive = true,
  className,
}: AdSenseBannerProps) {
  const { isVIP } = useAuth() as any;
  const isPushed = useRef(false);

  // Check if adSlot is a valid 10-digit numeric ID or env override
  const resolvedSlot =
    (adSlot && /^\d+$/.test(adSlot) ? adSlot : undefined) ||
    process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID;

  useEffect(() => {
    if (isVIP) return; // VIP Members get 100% ad-free experience

    try {
      if (!isPushed.current && typeof window !== "undefined") {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        isPushed.current = true;
      }
    } catch (err) {
      console.warn("AdSense push warning:", err);
    }
  }, [isVIP]);

  // If user is VIP, render zero ads
  if (isVIP) {
    return null;
  }

  return (
    <div
      className={cn(
        "my-4 w-full flex flex-col items-center justify-center overflow-hidden border border-[#FFB6CC]/15 bg-[#0a070a]/80 backdrop-blur-md p-3 relative rounded-xl shadow-lg select-none",
        className
      )}
    >
      {/* Header Label */}
      <div className="w-full flex items-center justify-between mb-2 text-[9px] font-mono uppercase tracking-widest text-[#FFB6CC]/60 border-b border-[#FFB6CC]/10 pb-1">
        <span>SPONSORED ARENA BANNER</span>
        <span className="text-yellow-400/80 font-bold">VIP = AD FREE</span>
      </div>

      {/* AdSense Ins Container */}
      <div className="w-full flex flex-col justify-center items-center min-h-[90px]">
        <ins
          className="adsbygoogle w-full block text-center"
          data-ad-client="ca-pub-3080380027324783"
          data-ad-slot={resolvedSlot}
          data-ad-format={adFormat}
          data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
          data-ad-test={process.env.NODE_ENV === "development" ? "on" : undefined}
          style={{ display: "block" }}
        />
        {process.env.NODE_ENV === "development" && (
          <div className="text-[10px] font-mono text-yellow-400/70 mt-1.5 uppercase tracking-widest text-center">
            [AdSense Status: {resolvedSlot ? `Slot ID ${resolvedSlot}` : "Auto Responsive Mode"}] • Live ads serve after domain approval on famous-web.store
          </div>
        )}
      </div>
    </div>
  );
}

