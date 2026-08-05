import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs font-black uppercase tracking-[0.2em] transition-all duration-200 focus-visible:outline-none disabled:opacity-40 disabled:pointer-events-none active:scale-[0.97] select-none relative overflow-hidden cursor-pointer",
  {
    variants: {
      variant: {
        // PRIMARY — Royal Purple gradient
        default:
          "bg-gradient-to-r from-purple-600 via-purple-500 to-fuchsia-500 text-white shadow-[0_0_25px_rgba(168,85,247,0.4)] hover:shadow-[0_0_40px_rgba(168,85,247,0.7)] hover:brightness-110 [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]",

        // CYAN — Electric Cyan
        cyan:
          "bg-gradient-to-r from-cyan-600 via-cyan-500 to-sky-500 text-white shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_40px_rgba(6,182,212,0.7)] hover:brightness-110 [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]",

        // GOLD — PopCoin Gold
        gold:
          "bg-gradient-to-r from-amber-500 via-yellow-400 to-orange-400 text-black shadow-[0_0_25px_rgba(245,158,11,0.5)] hover:shadow-[0_0_40px_rgba(245,158,11,0.8)] hover:brightness-110 [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]",

        // CARNIVAL — Full spectrum gradient
        carnival:
          "bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 text-white shadow-[0_0_30px_rgba(168,85,247,0.5)] hover:shadow-[0_0_50px_rgba(236,72,153,0.6)] hover:brightness-110 [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]",

        // DESTRUCTIVE — Crimson
        destructive:
          "bg-gradient-to-r from-red-700 to-rose-600 text-white shadow-[0_0_20px_rgba(239,68,68,0.35)] hover:shadow-[0_0_35px_rgba(239,68,68,0.6)] hover:brightness-110 [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]",

        // OUTLINE — Glass style
        outline:
          "bg-purple-950/20 border border-purple-500/40 text-purple-300 hover:bg-purple-950/50 hover:border-purple-400 hover:text-white backdrop-blur-sm hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]",

        // OUTLINE CYAN
        "outline-cyan":
          "bg-cyan-950/20 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-950/50 hover:border-cyan-400 hover:text-white backdrop-blur-sm hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]",

        // GHOST — Minimal
        ghost:
          "hover:bg-white/8 text-neutral-400 hover:text-white border border-transparent hover:border-white/10",

        // SYNDICATE — VIP purple
        syndicate:
          "bg-gradient-to-br from-purple-800/60 to-fuchsia-900/40 border border-purple-500/60 text-purple-200 hover:border-purple-400 hover:bg-purple-800/60 hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] [clip-path:polygon(12px_0,100%_0,100%_calc(100%-12px),calc(100%-12px)_100%,0_100%,0_12px)]",

        // VIP — Warm shimmer
        vip:
          "bg-gradient-to-r from-amber-500 via-orange-400 to-yellow-300 text-black shadow-[0_0_25px_rgba(245,158,11,0.5)] hover:brightness-110 font-black",

        // NEON — Hot pink
        neon:
          "bg-gradient-to-r from-pink-600 to-fuchsia-600 text-white shadow-[0_0_25px_rgba(236,72,153,0.5)] hover:shadow-[0_0_40px_rgba(236,72,153,0.8)] hover:brightness-110 [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]",

        // WIN — Green success
        win:
          "bg-gradient-to-r from-emerald-600 to-green-500 text-white shadow-[0_0_25px_rgba(34,197,94,0.4)] hover:shadow-[0_0_40px_rgba(34,197,94,0.7)] hover:brightness-110",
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