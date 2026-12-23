"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { NEURO_STAGES } from "@/data/clinic";
import { EASE_SOFT, RevealLines, SectionTag } from "./Reveal";

const NeuroField = dynamic(() => import("./NeuroField"), { ssr: false });

/**
 * Scroll timeline (section is 400svh, progress runs "start end" → "end end"):
 *   0.00–0.25  section scrolls into view, dust cloud gathers into gait loop
 *   0.25–0.50  stage 1 · repetition  (gait loop)
 *   0.50–0.75  stage 2 · feedback    (sensor sphere)
 *   0.75–1.00  stage 3 · plasticity  (brain)
 */
function stageFromProgress(p: number) {
  if (p < 0.5) return 0;
  if (p < 0.75) return 1;
  return 2;
}

export function NeuroSection() {
  const reducedMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const [inView, setInView] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = stageFromProgress(p);
    setStage((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const glowScale = useTransform(scrollYProgress, [0.1, 0.4, 1], [0.6, 1, 1.25]);

  if (reducedMotion) {
    return (
      <section
        id="neuro"
        aria-labelledby="neuro-heading"
        className="relative overflow-hidden bg-[#0a0a0a] px-5 py-24 text-[#f7f5f0] md:px-12"
      >
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-2">
          <div>
            <SectionTag index="02" label="neuroplasticity" />
            <h2 id="neuro-heading" className="display mt-6 text-5xl leading-[0.9] font-extrabold md:text-7xl">
              Rewire <span className="text-[#a8dccf]">movement.</span>
            </h2>
            <div className="mt-10 space-y-10">
              {NEURO_STAGES.map((s) => (
                <div key={s.id}>
                  <p className="font-mono text-xs tracking-[0.2em] text-[#a8dccf] uppercase">{s.kicker}</p>
                  <h3 className="display mt-2 text-2xl font-bold">{s.title}</h3>
                  <p className="mt-2 max-w-md text-white/70">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-[420px]">
            <NeuroField progress={scrollYProgress} active={inView} reducedMotion />
          </div>
        </div>
      </section>
    );
  }

  const current = NEURO_STAGES[stage];

  return (
    <section
      ref={sectionRef}
      id="neuro"
      aria-labelledby="neuro-heading"
      className="relative h-[400svh] bg-[#0a0a0a] text-[#f7f5f0]"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Ambient glow that swells as the shapes form */}
        <motion.div
          aria-hidden="true"
          style={{ scale: glowScale }}
          className="pointer-events-none absolute top-1/2 left-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(29,143,138,0.28)_0%,rgba(15,92,90,0.08)_45%,transparent_70%)] lg:left-[62%]"
        />

        {/* Rotating measurement ring */}
        <motion.div
          aria-hidden="true"
          style={{ rotate: ringRotate }}
          className="pointer-events-none absolute top-1/2 left-1/2 h-[78vmin] w-[78vmin] -translate-x-1/2 -translate-y-1/2 lg:left-[62%]"
        >
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <circle cx="100" cy="100" r="98" fill="none" stroke="rgba(168,220,207,0.14)" strokeWidth="0.4" />
            <circle
              cx="100"
              cy="100"
              r="92"
              fill="none"
              stroke="rgba(168,220,207,0.22)"
              strokeWidth="0.5"
              strokeDasharray="0.6 3.4"
            />
            <circle cx="100" cy="2" r="1.6" fill="#a8dccf" />
            <circle cx="198" cy="100" r="1" fill="#a8dccf" opacity="0.6" />
          </svg>
        </motion.div>

        {/* WebGL particle field */}
        <div className="absolute inset-0 lg:left-[24%]">
          <NeuroField progress={scrollYProgress} active={inView} reducedMotion={false} />
        </div>

        {/* Readability scrim for text on small screens */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/55 to-transparent lg:bg-gradient-to-r lg:from-[#0a0a0a] lg:via-[#0a0a0a]/60 lg:to-transparent"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-between px-5 pt-24 pb-10 md:px-12 lg:pt-28 lg:pb-14">
          <div>
            <SectionTag index="02" label="neuroplasticity" />
            <h2
              id="neuro-heading"
              className="display mt-5 text-[10.5vw] leading-[0.86] font-extrabold sm:text-[9vw] lg:text-[5.6vw]"
            >
              <RevealLines
                lines={[
                  "Rewire",
                  <span key="m" className="text-[#a8dccf]">
                    movement.
                  </span>,
                ]}
              />
            </h2>
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,460px)_1fr]">
            <div className="relative min-h-[250px] sm:min-h-[230px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
                  transition={{ duration: 0.55, ease: EASE_SOFT }}
                  className="absolute inset-x-0 bottom-0"
                >
                  <p className="font-mono text-xs font-bold tracking-[0.22em] text-[#a8dccf] uppercase">
                    {current.kicker}
                  </p>
                  <h3 className="display mt-3 text-3xl leading-[1] font-bold sm:text-4xl">
                    {current.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/72 sm:text-base">
                    {current.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-end justify-between gap-6 lg:flex-col lg:items-end">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.5, ease: EASE_SOFT }}
                  className="text-left lg:text-right"
                >
                  <p className="display text-5xl font-extrabold text-[#a8dccf] sm:text-6xl">
                    {current.metric}
                  </p>
                  <p className="mt-1 max-w-[220px] text-xs font-semibold text-white/60 sm:text-sm">
                    {current.metricLabel}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Stage indicator */}
              <ol aria-label="Neuroplasticity stages" className="flex gap-2 lg:gap-3">
                {NEURO_STAGES.map((s, i) => (
                  <li key={s.id} className="flex items-center gap-2">
                    <span
                      className={`relative block h-1.5 overflow-hidden rounded-full bg-white/15 transition-all duration-500 ${
                        i === stage ? "w-14" : "w-6"
                      }`}
                    >
                      <span
                        className={`absolute inset-0 rounded-full bg-[#a8dccf] transition-transform duration-700 ease-[var(--ease-soft)] ${
                          i <= stage ? "translate-x-0" : "-translate-x-full"
                        }`}
                      />
                    </span>
                    <span className="sr-only">
                      {s.kicker}
                      {i === stage ? " (current)" : ""}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
