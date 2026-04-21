"use client";

import React from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  // No refs, no effects, no hidden classes. Just render the page immediately.
  return (
    <div id="page-transition-container">
      {children}
    </div>
  );
}