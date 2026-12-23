"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";
import Lenis from "lenis";
import { useReducedMotion } from "motion/react";

type ScrollTarget = string | number | HTMLElement;

interface SmoothScrollApi {
  /** Scroll to a section id (without #), element, or pixel offset. */
  scrollTo: (target: ScrollTarget, opts?: { offset?: number }) => void;
  /** Freeze page scrolling (e.g. while a modal or menu is open). */
  lock: () => void;
  unlock: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollApi | null>(null);

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      wheelMultiplier: 1,
      // Native touch scrolling feels best on phones; Lenis still smooths wheel/trackpad.
      syncTouch: false,
      anchors: { offset: -24 },
    });
    lenisRef.current = lenis;
    document.documentElement.classList.add("lenis-active");

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove("lenis-active");
    };
  }, [reducedMotion]);

  const scrollTo = useCallback(
    (target: ScrollTarget, opts?: { offset?: number }) => {
      const resolved =
        typeof target === "string"
          ? target === "top"
            ? 0
            : document.getElementById(target)
          : target;
      if (resolved === null) return;

      const offset = opts?.offset ?? 0;
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(resolved, {
          offset,
          duration: 1.6,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
        return;
      }

      const top =
        typeof resolved === "number"
          ? resolved
          : resolved.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
    },
    [reducedMotion]
  );

  const lock = useCallback(() => {
    lenisRef.current?.stop();
    document.body.style.overflow = "hidden";
  }, []);

  const unlock = useCallback(() => {
    lenisRef.current?.start();
    document.body.style.overflow = "";
  }, []);

  const api = useMemo(() => ({ scrollTo, lock, unlock }), [scrollTo, lock, unlock]);

  return (
    <SmoothScrollContext.Provider value={api}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll(): SmoothScrollApi {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error("useSmoothScroll must be used inside <SmoothScrollProvider>");
  }
  return ctx;
}
