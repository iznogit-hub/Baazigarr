import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ─────────────────────────────────────────────────────────────────────────────
// FAMOUS SOCIETY — Mono Baby-Pink Button System
// All variants unified to a single #FFB6CC baby-pink accent on void-black dark.
// ─────────────────────────────────────────────────────────────────────────────

export const buttonVariants = cva(
  // Base: Kozuki Gothic uppercase label + bevel clip
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs font-bold uppercase tracking-[0.18em] transition-all duration-200 focus-visible:outline-none disabled:opacity-40 disabled:pointer-events-none active:scale-[0.97] select-none relative overflow-hidden cursor-pointer font-sans",
  {
    variants: {
      variant: {
        // PRIMARY — Solid baby pink fill
        default:
          "bg-[#FFB6CC] text-[#080508] shadow-[0_0_22px_rgba(255,182,204,0.4)] hover:shadow-[0_0_38px_rgba(255,182,204,0.7)] hover:bg-[#ffc5d6] [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",

        // CYAN — Remapped to baby pink (mono)
        cyan:
          "bg-[#FFB6CC] text-[#080508] shadow-[0_0_22px_rgba(255,182,204,0.4)] hover:shadow-[0_0_38px_rgba(255,182,204,0.7)] hover:bg-[#ffc5d6] [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",

        // GOLD — Remapped to pink blush outline glow
        gold:
          "bg-[#FFB6CC] text-[#080508] shadow-[0_0_22px_rgba(255,182,204,0.5)] hover:shadow-[0_0_40px_rgba(255,182,204,0.8)] hover:brightness-105 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",

        // CARNIVAL — Subtle pink gradient (light → deep rose)
        carnival:
          "bg-gradient-to-r from-[#FFB6CC] to-[#c9839a] text-[#080508] shadow-[0_0_28px_rgba(255,182,204,0.5)] hover:shadow-[0_0_45px_rgba(255,182,204,0.7)] hover:brightness-110 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",

        // DESTRUCTIVE — Only exception: muted crimson for loss states
        destructive:
          "bg-gradient-to-r from-[#d1485a] to-[#a83246] text-white shadow-[0_0_18px_rgba(209,72,90,0.35)] hover:shadow-[0_0_32px_rgba(209,72,90,0.6)] hover:brightness-110 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",

        // OUTLINE — Ghost border in baby pink
        outline:
          "bg-[#FFB6CC]/5 border border-[#FFB6CC]/30 text-[#FFB6CC] hover:bg-[#FFB6CC]/15 hover:border-[#FFB6CC]/60 hover:text-white backdrop-blur-sm hover:shadow-[0_0_18px_rgba(255,182,204,0.25)]",

        // OUTLINE CYAN — Remapped to outline pink
        "outline-cyan":
          "bg-[#FFB6CC]/5 border border-[#FFB6CC]/30 text-[#FFB6CC] hover:bg-[#FFB6CC]/15 hover:border-[#FFB6CC]/60 hover:text-white backdrop-blur-sm hover:shadow-[0_0_18px_rgba(255,182,204,0.25)]",

        // GHOST — Ultra minimal
        ghost:
          "hover:bg-[#FFB6CC]/8 text-[#8a7076] hover:text-[#FFB6CC] border border-transparent hover:border-[#FFB6CC]/15",

        // SYNDICATE — Glazed pink panel
        syndicate:
          "bg-[#FFB6CC]/10 border border-[#FFB6CC]/35 text-[#FFB6CC] hover:border-[#FFB6CC]/60 hover:bg-[#FFB6CC]/20 hover:shadow-[0_0_25px_rgba(255,182,204,0.35)] [clip-path:polygon(10px_0,100%_0,100%_calc(100%-10px),calc(100%-10px)_100%,0_100%,0_10px)]",

        // VIP — Solid fill, same as default
        vip:
          "bg-[#FFB6CC] text-[#080508] shadow-[0_0_22px_rgba(255,182,204,0.5)] hover:brightness-110 font-bold",

        // NEON — Deep rose glow
        neon:
          "bg-gradient-to-r from-[#FFB6CC] to-[#c9839a] text-[#080508] shadow-[0_0_22px_rgba(255,182,204,0.5)] hover:shadow-[0_0_40px_rgba(255,182,204,0.8)] hover:brightness-110 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))]",

        // WIN — Baby pink (victory state)
        win:
          "bg-[#FFB6CC] text-[#080508] shadow-[0_0_22px_rgba(255,182,204,0.4)] hover:shadow-[0_0_38px_rgba(255,182,204,0.7)] hover:brightness-110",
      },
      size: {
        default: "h-12 px-7",
        sm: "h-9 px-4 text-[10px]",
        lg: "h-14 px-10 text-sm",
        xl: "h-16 px-12 text-base",
        icon: "size-11",
        "icon-sm": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";