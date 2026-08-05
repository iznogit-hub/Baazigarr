import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center border-l-4 px-3 py-1.5 text-[10px] font-mono font-black uppercase tracking-[0.25em] w-fit whitespace-nowrap shrink-0 gap-1.5 transition-all duration-300 bg-black/60 backdrop-blur-md",
  {
    variants: {
      variant: {
        default:     "border-l-[#FFB6CC] text-[#FFB6CC] shadow-[inset_20px_0_20px_-20px_rgba(255,182,204,0.25)]",
        destructive: "border-l-red-500 text-red-500 shadow-[inset_20px_0_20px_-20px_rgba(239,68,68,0.3)]",
        warning:     "border-l-[#ffb185] text-[#ffb185] shadow-[inset_20px_0_20px_-20px_rgba(255,177,133,0.3)]",
        vip:         "border-l-[#FFB6CC] text-[#FFB6CC] shadow-[inset_20px_0_20px_-20px_rgba(255,182,204,0.3)]",
        outline:     "border border-white/20 text-neutral-400 border-l-white/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };