"use client";

import { usePathname, useRouter } from "next/navigation";
import { animatePageOut } from "@/utils/transition";
import { Slot } from "@radix-ui/react-slot";
import { useSfx } from "@/hooks/use-sfx";
import React from "react";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href: string;
  label?: string;
  asChild?: boolean;
}

export function TransitionLink({
  href,
  label,
  children,
  className,
  onClick,
  onMouseEnter,
  asChild = false,
  ...props 
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const { play } = useSfx();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    play("click");

    if (onClick) {
      onClick(e);
    }

    if (pathname !== href) {
      animatePageOut(href, router);
    }
  };

  const handleHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    play("hover");
    if (onMouseEnter) {
      onMouseEnter(e);
    }
  };

  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={className}
      onClick={handleClick}
      onMouseEnter={handleHover}
      role="link"
      {...props}
    >
      {children || label}
    </Comp>
  );
}