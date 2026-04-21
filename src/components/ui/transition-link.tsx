"use client";

import { usePathname, useRouter } from "next/navigation";
import { animatePageOut } from "@/utils/transition";
import { Slot } from "@radix-ui/react-slot";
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
  asChild = false,
  ...props 
}: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (onClick) {
      onClick(e);
    }

    if (pathname !== href) {
      // 🛡️ The animation utility MUST handle the routing.
      // Make sure animatePageOut calls router.push(href) internally ONLY AFTER the exit animation completes.
      animatePageOut(href, router);
    }
  };

  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={className}
      onClick={handleClick}
      role="link"
      {...props}
    >
      {children || label}
    </Comp>
  );
}