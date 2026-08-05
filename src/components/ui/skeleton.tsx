import { cn } from "@/lib/utils";

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-white/5 border border-white/10 animate-pulse",
        "[clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,12px_100%,0_calc(100%-12px))]",
        className
      )}
      {...props}
    >
      {/* Cyberpunk Scanline Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:100%_4px] pointer-events-none" />
      {/* Glitch highlight sweep */}
      <div className="absolute top-0 bottom-0 w-8 bg-cyan-500/10 blur-xl animate-[marquee_2s_linear_infinite]" />
    </div>
  );
}

export { Skeleton };