"use client";

import * as React from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";

export function SoundToggle() {
  const [isMuted, setIsMuted] = React.useState(false);
  const { play } = useSfx();

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleMute}
      className={cn(
        "relative rounded-full border-2 transition-all",
        isMuted ? "border-muted-foreground text-muted-foreground" : "border-primary glow-pink text-primary"
      )}
      title={isMuted ? "Unmute Audio" : "Mute Audio"}
    >
      {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5 animate-pulse" />}
      <span className="sr-only">Toggle sound</span>
    </Button>
  );
}