"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <div className="relative group w-full">
        <textarea
          className={cn(
            "flex min-h-[120px] w-full bg-[#030306]/80 border border-white/10 px-5 py-4 text-sm font-mono tracking-widest text-white shadow-sm transition-all placeholder:text-neutral-600 resize-none",
            "focus-visible:outline-none focus-visible:border-purple-500 focus-visible:bg-purple-950/20 focus-visible:shadow-[inset_0_0_20px_rgba(168,85,247,0.15),0_0_15px_rgba(168,85,247,0.3)]",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "[clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,0_100%)]",
            className
          )}
          ref={ref}
          {...props}
        />
        <div className="absolute top-0 right-0 w-[12px] h-[12px] border-t-2 border-r-2 border-transparent group-focus-within:border-purple-400 transition-colors pointer-events-none" />
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };