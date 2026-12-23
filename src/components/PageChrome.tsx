"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";

/** Thin mint progress line pinned to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[65] h-[3px] origin-left bg-gradient-to-r from-[#0f5c5a] via-[#a8dccf] to-[#f7f5f0]"
    />
  );
}

/**
 * Soft ring that trails the pointer and grows over interactive elements.
 * Only mounts on fine pointers (mouse / trackpad) without reduced motion.
 */
export function CursorFollower() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 520, damping: 42, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 520, damping: 42, mass: 0.6 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches && !reducedMotion);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target as Element | null;
      setHovering(
        Boolean(target?.closest("a, button, select, input, label, [role='tab'], canvas"))
      );
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ x: springX, y: springY }}
        animate={{
          scale: pressed ? 0.7 : hovering ? 1.9 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="pointer-events-none fixed top-0 left-0 z-[80] -mt-4 -ml-4 h-8 w-8 rounded-full border border-[#a8dccf] mix-blend-difference"
      />
      <motion.div
        aria-hidden="true"
        style={{ x, y }}
        animate={{ opacity: visible && !hovering ? 1 : 0 }}
        className="pointer-events-none fixed top-0 left-0 z-[80] -mt-[3px] -ml-[3px] h-1.5 w-1.5 rounded-full bg-[#a8dccf]"
      />
    </>
  );
}
