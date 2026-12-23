"use client";

import { MotionConfig } from "motion/react";
import { SmoothScrollProvider } from "./SmoothScroll";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>{children}</SmoothScrollProvider>
    </MotionConfig>
  );
}
