"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface LogoProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  outline?: boolean; 
}

export function Logo({ className, outline = false, ...props }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={outline ? "1.5" : "0"}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("w-10 h-10", className)}
      {...props}
    >
      {/* Outer Radar Ring */}
      <circle 
        cx="12" 
        cy="12" 
        r="10" 
        className={outline ? "" : "fill-primary"} 
        fillOpacity={outline ? 0 : 0.15}
        stroke="currentColor" 
        strokeDasharray="4 2"
      />
      {/* Inner Target Cross */}
      <path d="M12 2V6" stroke="currentColor" />
      <path d="M12 18V22" stroke="currentColor" />
      <path d="M2 12H6" stroke="currentColor" />
      <path d="M18 12H22" stroke="currentColor" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    </svg>
  );
}