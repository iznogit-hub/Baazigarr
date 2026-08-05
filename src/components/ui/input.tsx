"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <div className="relative group w-full">
        <input
          type={type}
          className={cn(
            "flex h-12 w-full bg-[#0d0b0e]/90 border border-[#FFB6CC]/15 px-5 py-2 text-sm font-mono tracking-wider text-white shadow-sm transition-all placeholder:text-[#8a7076]",
            "focus-visible:outline-none focus-visible:border-[#FFB6CC]/50 focus-visible:bg-[#1a1214]/40 focus-visible:shadow-[inset_0_0_20px_rgba(255,182,204,0.08),0_0_12px_rgba(255,182,204,0.18)]",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "[clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,0_100%)]",
            className
          )}
          ref={ref}
          {...props}
        />
        {/* Hardware Corner Accent */}
        <div className="absolute top-0 right-0 w-[12px] h-[12px] border-t-2 border-r-2 border-transparent group-focus-within:border-[#FFB6CC]/60 transition-colors pointer-events-none" />
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };