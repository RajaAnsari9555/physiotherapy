"use client";

import React, {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import dynamic from "next/dynamic";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  RotateCw,
} from "lucide-react";
import { CLINIC_INFO, HERO_HOTSPOTS, type BodyHotspot } from "@/data/clinic";

const HeroBodyCanvas = dynamic(() => import("./HeroBodyCanvas"), {
  ssr: false,
});

class ModelErrorBoundary extends Component<
  { onError: () => void; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { onError: () => void; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

const FALLBACK_PIN_COORDS: Record<string, { top: string; left: string }> = {
  neck: { top: "22%", left: "50%" },
  shoulder: { top: "29%", left: "61%" },
  "lower-back": { top: "48%", left: "50%" },
  knee: { top: "73%", left: "56%" },
};

export function HeroSection({
  onBookArea,
}: {
  onBookArea: (area: string) => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectionTick, setSelectionTick] = useState(0);
  const [heroVisible, setHeroVisible] = useState(false);
  const [modelReady, setModelReady] = useState(false);
  const [modelFailed, setModelFailed] = useState(false);

  const activeHotspot = HERO_HOTSPOTS[activeIndex];

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const wordLeftX = useTransform(scrollYProgress, [0, 0.75], ["0vw", "-22vw"]);
  const wordRightX = useTransform(scrollYProgress, [0, 0.75], ["0vw", "22vw"]);
  const wordY = useTransform(scrollYProgress, [0, 0.75], ["0vh", "-10vh"]);
  const wordOpacity = useTransform(scrollYProgress, [0.1, 0.55], [1, 0.14]);
  const hudOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const hudY = useTransform(scrollYProgress, [0, 0.35], [0, 24]);
  const endOpacity = useTransform(scrollYProgress, [0.55, 0.85], [0, 1]);
  const endY = useTransform(scrollYProgress, [0.55, 0.85], [32, 0]);
  const frameInset = useTransform(scrollYProgress, [0, 0.75], [14, 0]);
  const frameRadius = useTransform(scrollYProgress, [0, 0.75], [30, 0]);
  const orbitRotation = useTransform(scrollYProgress, [0, 1], [-18, 42]);
  const orbitOpacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.78, 1],
    [0.25, 0.8, 0.65, 0.15]
  );

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setHeroVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        setHeroVisible(isVisible);
      },
      { rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) setModelFailed(true);
      else gl.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      setModelFailed(true);
    }
  }, []);

  const selectHotspot = useCallback((hotspot: BodyHotspot) => {
    const idx = HERO_HOTSPOTS.findIndex((h) => h.id === hotspot.id);
    if (idx >= 0) {
      setActiveIndex(idx);
      setSelectionTick((t) => t + 1);
    }
  }, []);

  const cycleHotspot = (delta: number) => {
    const next =
      (activeIndex + delta + HERO_HOTSPOTS.length) % HERO_HOTSPOTS.length;
    setActiveIndex(next);
    setSelectionTick((t) => t + 1);
  };

  return (
    <section
      id="top"
      ref={wrapperRef}
      aria-label="Hero and interactive 3D body guide"
      className={`relative w-full bg-[#0a0a0a] ${
        shouldReduceMotion ? "min-h-[100svh]" : "h-[190svh]"
      }`}
    >
      <div
        className={`${
          shouldReduceMotion ? "relative min-h-[100svh]" : "sticky top-0 h-[100svh]"
        } w-full overflow-hidden bg-[#a8dccf]`}
      >
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  inset: frameInset,
                  borderRadius: frameRadius,
                }
          }
          className="absolute inset-3 overflow-hidden rounded-[26px] bg-[#0a0a0a] shadow-2xl sm:inset-4 sm:rounded-[32px]"
        >
          {/* Ambient floor glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_48%_40%_at_50%_66%,rgba(168,220,207,0.16),transparent_100%)]"
          />

          {/* Top Split Headline with safe header clearance */}
          <motion.div
            style={
              shouldReduceMotion ? undefined : { opacity: wordOpacity, y: wordY }
            }
            className="pointer-events-none absolute inset-x-0 top-[78px] z-0 flex flex-col items-center px-4 text-center sm:top-[80px]"
          >
            <h1 className="display flex flex-wrap items-center justify-center gap-x-[0.22em] text-[10.5vw] leading-[0.9] font-extrabold tracking-tight text-[#a8dccf] sm:text-[7.2vw] lg:text-[5.8rem]">
              <motion.span
                style={shouldReduceMotion ? undefined : { x: wordLeftX }}
                initial={shouldReduceMotion ? false : { y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                Move freely
              </motion.span>
              <motion.span
                style={shouldReduceMotion ? undefined : { x: wordRightX }}
                initial={shouldReduceMotion ? false : { y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.95,
                  delay: shouldReduceMotion ? 0 : 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block text-[#f7f5f0]"
              >
                again.
              </motion.span>
            </h1>
          </motion.div>

          {/* Scroll-linked orbital guide behind the body */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ rotate: orbitRotation, opacity: orbitOpacity }}
              className="pointer-events-none absolute inset-x-0 top-[126px] bottom-[200px] z-[5] grid place-items-center sm:top-[138px] sm:bottom-[210px] md:top-[128px] md:bottom-[64px] lg:top-[112px] lg:bottom-[48px]"
            >
              <div className="relative aspect-square h-[min(82vw,72svh)] rounded-full border border-[#a8dccf]/15">
                <div className="absolute inset-[13%] rounded-full border border-dashed border-white/10" />
                <span className="absolute top-[12%] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#a8dccf] shadow-[0_0_16px_rgba(168,220,207,0.8)]" />
              </div>
            </motion.div>
          )}

          {/* Interactive 3D Stage: reserve clear space for the fixed header and HUD */}
          <div className="absolute inset-x-0 top-[126px] bottom-[200px] z-10 sm:top-[138px] sm:bottom-[210px] md:top-[128px] md:bottom-[64px] lg:top-[112px] lg:bottom-[48px]">
            {modelFailed ? (
              <div className="absolute inset-0 flex items-center justify-center">
              <img
                src="/service/Teal Athletic Character Portrait.png"
                alt="Human body physiotherapy reference pose"
                className="h-full w-auto max-w-[82%] rounded-3xl object-contain opacity-90"
              />
                {HERO_HOTSPOTS.map((spot) => {
                  const coords = FALLBACK_PIN_COORDS[spot.id];
                  const isActive = spot.id === activeHotspot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => selectHotspot(spot)}
                      style={{ top: coords.top, left: coords.left }}
                      aria-label={`Inspect ${spot.area} treatment (${spot.counter})`}
                      className={`absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 transition-transform ${
                        isActive
                          ? "scale-110 border-[#0a0a0a] bg-[#a8dccf] text-[#0a0a0a] shadow-lg"
                          : "border-[#a8dccf] bg-[#0a0a0a]/90 text-[#a8dccf] shadow-md"
                      }`}
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-current" />
                    </button>
                  );
                })}
              </div>
            ) : !modelReady ? (
              <div
                role="status"
                aria-live="polite"
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center text-xs font-semibold tracking-[0.16em] text-white/55 uppercase"
              >
                <RotateCw
                  aria-hidden="true"
                  className={`h-7 w-7 text-[#a8dccf] ${shouldReduceMotion ? "" : "animate-spin"}`}
                />
                Loading 3D body
              </div>
            ) : null}

            {!modelFailed && (
              <ModelErrorBoundary onError={() => setModelFailed(true)}>
                <HeroBodyCanvas
                  activeHotspot={activeHotspot}
                  selectionTick={selectionTick}
                  onSelectHotspot={selectHotspot}
                  modelReady={modelReady}
                  onReady={() => setModelReady(true)}
                  isVisible={heroVisible}
                  reducedMotion={Boolean(shouldReduceMotion)}
                />
              </ModelErrorBoundary>
            )}
          </div>

            {/* Aligned Bottom HUD */}
            {heroVisible && (
              <motion.div
                style={
                  shouldReduceMotion ? undefined : { opacity: hudOpacity, y: hudY }
                }
                className="pointer-events-none absolute inset-x-4 bottom-4 z-20 mx-auto flex max-w-[1360px] flex-col gap-3 sm:inset-x-8 sm:bottom-6 lg:flex-row lg:items-end lg:justify-between"
              >
                {/* Treatment Card */}
                <div className="pointer-events-auto w-full max-w-[400px] rounded-[24px] border border-white/15 bg-[#0a0a0a]/88 p-4 text-[#f7f5f0] shadow-2xl backdrop-blur-xl sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#a8dccf] uppercase">
                      {activeHotspot.counter}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => cycleHotspot(-1)}
                        aria-label="Previous body area"
                        className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-[#a8dccf] hover:text-[#0a0a0a]"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => cycleHotspot(1)}
                        aria-label="Next body area"
                        className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-[#a8dccf] hover:text-[#0a0a0a]"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Body treatment areas"
                    className="mt-3 grid grid-cols-4 gap-1 rounded-full bg-white/8 p-1"
                  >
                    {HERO_HOTSPOTS.map((spot) => {
                      const isActive = spot.id === activeHotspot.id;
                      return (
                        <button
                          key={spot.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => selectHotspot(spot)}
                          className={`min-h-[36px] rounded-full px-2 text-[11px] font-bold transition-colors ${
                            isActive
                              ? "bg-[#a8dccf] text-[#0a0a0a]"
                              : "text-white/75 hover:text-white"
                          }`}
                        >
                          {spot.area}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeHotspot.id}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="mt-3.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h2 className="display text-xl font-bold text-white sm:text-2xl">
                          {activeHotspot.area}
                        </h2>
                        <span className="text-[11px] font-semibold text-[#a8dccf]">
                          {activeHotspot.title}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/75 sm:text-sm">
                        {activeHotspot.treatment}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                    <button
                      type="button"
                      onClick={() => onBookArea(activeHotspot.area)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0f5c5a] px-5 text-xs font-bold text-[#f7f5f0] transition-colors hover:bg-[#a8dccf] hover:text-[#0a0a0a] sm:text-sm"
                    >
                      <span>Book {activeHotspot.area}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="text-right text-[11px] font-medium text-white/55">
                      {CLINIC_INFO.address}
                    </span>
                  </div>
                </div>

                {/* Right HUD aligned cleanly at bottom-right */}
                <div className="hidden items-center gap-4 rounded-full border border-white/10 bg-[#0a0a0a]/75 py-2 pr-2 pl-5 backdrop-blur-md lg:flex">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-white/70 uppercase">
                    <RotateCw className="spin-slow h-4 w-4 text-[#a8dccf]" aria-hidden="true" />
                    <span>{modelFailed ? "Tap a pin" : "Drag to spin · Tap a dot"}</span>
                  </div>
                  <a
                    href="#about"
                    aria-label="Scroll down to About"
                    className="pointer-events-auto grid h-11 w-11 place-items-center rounded-full bg-[#a8dccf] text-[#0a0a0a] transition-transform hover:translate-y-0.5"
                  >
                    <ArrowDown className="h-5 w-5 animate-bounce motion-reduce:animate-none" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            )}

          {/* End-of-Hero Closing Statement */}
          {!shouldReduceMotion && (
            <motion.div
              style={{ opacity: endOpacity, y: endY }}
              className="pointer-events-none absolute inset-x-0 bottom-[7%] z-20 px-6 text-center"
            >
              <p className="display mx-auto max-w-3xl text-3xl font-extrabold text-[#f7f5f0] sm:text-5xl">
                Hands-on <span className="text-[#a8dccf]">assessment.</span>{" "}
                Guided to{" "}
                <span className="inline-block rounded-full bg-[#0f5c5a] px-4 py-1 whitespace-nowrap text-[#a8dccf]">
                  keep moving.
                </span>
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
