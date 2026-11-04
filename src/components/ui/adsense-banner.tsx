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
  const insRef = useRef<HTMLModElement | null>(null);

  // Check if adSlot is a valid 10-digit numeric ID or env override
  const resolvedSlot =
    (adSlot && /^\d+$/.test(adSlot) ? adSlot : undefined) ||
    process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID;

  useEffect(() => {
    if (isVIP) return; // VIP Members get 100% ad-free experience

    // Use a small delay to ensure DOM element is mounted in SPA transitions
    const timer = setTimeout(() => {
      try {
        if (typeof window !== "undefined" && !isPushed.current && insRef.current) {
          const status = insRef.current.getAttribute("data-adsbygoogle-status");
          if (!status) {
            (window.adsbygoogle = window.adsbygoogle || []).push({});
            isPushed.current = true;
          }
        }
      } catch (err) {
        console.warn("AdSense push warning:", err);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [isVIP]);

  // If user is VIP, render zero ads
  if (isVIP) {
    return null;
  }

  return (
    <div
      className={cn(
        "my-4 w-full flex flex-col items-center justify-center overflow-hidden border border-[#00F0FF]/15 bg-[#0a070a]/80 backdrop-blur-md p-3 relative rounded-xl shadow-lg select-none min-h-[110px]",
        className
      )}
    >
      {/* Header Label */}
      <div className="w-full flex items-center justify-between mb-2 text-[9px] font-mono uppercase tracking-widest text-[#00F0FF]/60 border-b border-[#00F0FF]/10 pb-1">
        <span>SPONSORED ARENA BANNER (ca-pub-3080380027324783)</span>
        <span className="text-yellow-400/80 font-bold">VIP = AD FREE</span>
      </div>

      {/* AdSense Ins Container */}
      <div className="w-full flex flex-col justify-center items-center min-h-[90px] relative">
        <ins
          ref={insRef}
          className="adsbygoogle w-full block text-center min-h-[90px]"
          data-ad-client="ca-pub-3080380027324783"
          data-ad-slot={resolvedSlot}
          data-ad-format={adFormat}
          data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
          style={{ display: "block", minHeight: "90px" }}
        />
      </div>
    </div>
  );
}

