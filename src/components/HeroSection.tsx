"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowDown, ArrowUpRight, RotateCw } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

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

const EASE = [0.22, 1, 0.36, 1] as const;
const MINT = "#a8dccf";
const BIG_WORD = "Rehab".split("");

/* ------------------------------------------------------------------ */
/* Frame notches — mint shapes that cut into the dark panel's edges.  */
/* Fixed-size SVGs anchored to straight edges, so they stay crisp at  */
/* any viewport size.                                                 */
/* ------------------------------------------------------------------ */

/** Top-centre notch that holds the logo. */
function TopNotch({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 440 88" preserveAspectRatio="none" aria-hidden="true" className={className}>
      <path
        d="M0 0H440C404 0 392 8 374 36C354 70 340 88 300 88H140C100 88 86 70 66 36C48 8 36 0 0 0Z"
        fill={MINT}
      />
    </svg>
  );
}

/** Bottom-centre bump that holds the scroll button. */
function BottomBump({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 300 64" preserveAspectRatio="none" aria-hidden="true" className={className}>
      <path
        d="M0 64C40 64 52 56 72 32C92 8 106 0 132 0H168C194 0 208 8 228 32C248 56 260 64 300 64Z"
        fill={MINT}
      />
    </svg>
  );
}

/** Soft wave notch on the left/right edges (mirror for the right side). */
function SideWave({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 240" preserveAspectRatio="none" aria-hidden="true" className={className}>
      <path
        d="M0 0C0 44 6 58 26 82C42 102 48 110 48 120C48 130 42 138 26 158C6 182 0 196 0 240Z"
        fill={MINT}
      />
    </svg>
  );
}

/** One letter of the giant word; spreads outward as you scroll. */
function BigLetter({
  char,
  index,
  progress,
  reducedMotion,
}: {
  char: string;
  index: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const offset = index - (BIG_WORD.length - 1) / 2; // -2 … 2
  const x = useTransform(progress, [0, 0.8], ["0vw", `${offset * 7}vw`]);
  const y = useTransform(progress, [0, 0.8], ["0vh", `${-Math.abs(offset) * 3 - 4}vh`]);
  const rotate = useTransform(progress, [0, 0.8], [0, offset * 4]);

  return (
    <motion.span
      style={reducedMotion ? undefined : { x, y, rotate }}
      className="inline-block overflow-hidden pb-[0.04em]"
    >
      <motion.span
        initial={reducedMotion ? false : { y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, delay: 0.25 + index * 0.07, ease: EASE }}
        className="inline-block"
      >
        {char}
      </motion.span>
    </motion.span>
  );
}

export function HeroSection({
  onBook,
  onScrollNext,
}: {
  onBook: () => void;
  onScrollNext: () => void;
}) {
  const reducedMotion = Boolean(useReducedMotion());
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [modelReady, setModelReady] = useState(false);
  const [modelFailed, setModelFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const wordOpacity = useTransform(scrollYProgress, [0.35, 0.8], [1, 0]);
  const uiOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const uiY = useTransform(scrollYProgress, [0, 0.25], [0, 20]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setHeroVisible(entries.some((entry) => entry.isIntersecting)),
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

  return (
    <section
      id="top"
      ref={wrapperRef}
      aria-labelledby="hero-heading"
      className={`relative w-full bg-[#a8dccf] ${reducedMotion ? "min-h-[100svh]" : "h-[180svh]"}`}
    >
      <h1 id="hero-heading" className="sr-only">
        {CLINIC_INFO.name} — {CLINIC_INFO.tagline}
      </h1>

      <div
        className={`${
          reducedMotion ? "relative min-h-[100svh]" : "sticky top-0 h-[100svh]"
        } w-full overflow-hidden bg-[#a8dccf]`}
      >
        {/* Dark panel inside the mint frame */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="absolute inset-3 overflow-hidden rounded-[28px] bg-[#0a0a0a] sm:inset-4 sm:rounded-[40px]"
        >
          {/* Notches */}
          <TopNotch className="absolute top-0 left-1/2 z-30 h-[64px] w-[260px] -translate-x-1/2 md:h-[88px] md:w-[440px]" />
          <BottomBump className="absolute bottom-0 left-1/2 z-30 h-[52px] w-[200px] -translate-x-1/2 md:h-[64px] md:w-[300px]" />
          <SideWave className="absolute top-1/2 left-0 z-30 hidden h-[240px] w-[48px] -translate-y-1/2 md:block" />
          <SideWave className="absolute top-1/2 right-0 z-30 hidden h-[240px] w-[48px] -translate-y-1/2 -scale-x-100 md:block" />

          {/* Ambient glow under the model */}
          <motion.div
            aria-hidden="true"
            style={reducedMotion ? undefined : { scale: glowScale }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-[radial-gradient(ellipse_45%_45%_at_50%_70%,rgba(168,220,207,0.14),transparent_100%)]"
          />

          {/* Giant word behind the model */}
          <motion.div
            aria-hidden="true"
            style={reducedMotion ? undefined : { opacity: wordOpacity }}
            className="pointer-events-none absolute inset-x-0 top-[40%] z-0 flex -translate-y-1/2 justify-center md:top-1/2"
          >
            <span className="display flex text-[20vw] leading-[0.8] font-extrabold tracking-[-0.06em] text-[#a8dccf] select-none md:text-[17vw] xl:text-[15.5vw]">
              {BIG_WORD.map((c, i) => (
                <BigLetter
                  key={i}
                  char={c}
                  index={i}
                  progress={scrollYProgress}
                  reducedMotion={reducedMotion}
                />
              ))}
            </span>
          </motion.div>

          {/* 3D stage, in front of the word */}
          <div className="absolute inset-x-0 top-[11%] bottom-[16%] z-10 md:top-[14%] md:bottom-[6%]">
            {modelFailed ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src="/images/gait-trainer-cutout.webp"
                  alt="Patient walking in a robotic gait trainer guided by a therapist"
                  className="h-full w-auto max-w-[86%] object-contain"
                />
              </div>
            ) : (
              <>
                {!modelReady && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-xs font-semibold tracking-[0.16em] text-white/60 uppercase"
                  >
                    <RotateCw
                      aria-hidden="true"
                      className={`h-7 w-7 text-[#a8dccf] ${reducedMotion ? "" : "animate-spin"}`}
                    />
                    Loading 3D scene
                  </div>
                )}
                <ModelErrorBoundary onError={() => setModelFailed(true)}>
                  <motion.div
                    initial={false}
                    animate={
                      modelReady
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: 30, scale: 0.96 }
                    }
                    transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
                    className="h-full w-full"
                  >
                    <HeroBodyCanvas
                      progress={scrollYProgress}
                      onReady={() => setModelReady(true)}
                      isVisible={heroVisible}
                      reducedMotion={reducedMotion}
                    />
                  </motion.div>
                </ModelErrorBoundary>
              </>
            )}
          </div>

          {/* Bottom-left: the one call to action */}
          <motion.div
            style={reducedMotion ? undefined : { opacity: uiOpacity, y: uiY }}
            className="absolute bottom-5 left-5 z-20 md:bottom-8 md:left-10"
          >
            <motion.button
              type="button"
              onClick={onBook}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.8, ease: EASE }}
              className="group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-[#0f5c5a] pr-1.5 pl-5 text-sm font-bold text-[#f7f5f0] transition-colors duration-300 hover:bg-[#a8dccf] hover:text-[#0a0a0a] md:min-h-[52px] md:pl-6"
            >
              <span className="hidden sm:inline">Book an assessment</span>
              <span className="sm:hidden">Book</span>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#a8dccf] text-[#0a0a0a] transition-transform duration-500 ease-[var(--ease-soft)] group-hover:rotate-45 group-hover:bg-[#0a0a0a] group-hover:text-[#a8dccf] md:h-10 md:w-10">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </motion.button>
          </motion.div>

          {/* Bottom-right: short tagline */}
          <motion.div
            style={reducedMotion ? undefined : { opacity: uiOpacity, y: uiY }}
            className="absolute right-5 bottom-6 z-20 hidden text-right sm:block md:right-10 md:bottom-9"
          >
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
              className="max-w-[150px] text-xs leading-snug font-semibold text-white/70 sm:max-w-[240px] md:text-sm"
            >
              Robotic & neuro rehabilitation,{" "}
              <span className="text-[#a8dccf]">guided by human hands.</span>
            </motion.p>
          </motion.div>

          {/* Scroll button sitting in the bottom bump */}
          <button
            type="button"
            onClick={onScrollNext}
            aria-label="Scroll down to About"
            className="absolute bottom-1.5 left-1/2 z-40 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full bg-[#0a0a0a] text-[#a8dccf] transition-transform hover:translate-y-0.5 md:bottom-2 md:h-12 md:w-12"
          >
            <ArrowDown className="h-5 w-5 animate-bounce motion-reduce:animate-none" aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
