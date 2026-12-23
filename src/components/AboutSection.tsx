"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ABOUT_COUNTERS, CLINIC_INFO } from "@/data/clinic";

type StatementToken =
  | string
  | { type: "pill-spine" }
  | { type: "pill-plus" }
  | { type: "highlight"; text: string };

const STATEMENT_TOKENS: StatementToken[] = [
  "Recovery",
  "after",
  "stroke",
  "or",
  "spinal",
  "injury",
  "should",
  "feel",
  "hopeful,",
  { type: "pill-spine" },
  "measurable,",
  "and",
  "yours.",
  "At",
  CLINIC_INFO.name,
  "robotics",
  "deliver",
  "the",
  "repetitions",
  { type: "pill-plus" },
  "while",
  "neuro-physiotherapists",
  "guide",
  "every",
  "step",
  "toward",
  { type: "highlight", text: "independence." },
];

function RevealWord({
  word,
  progress,
  range,
  reducedMotion,
  highlight = false,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  reducedMotion: boolean | null;
  highlight?: boolean;
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);

  if (highlight) {
    return reducedMotion ? (
      <span className="inline-block rounded-full bg-[#a8dccf] px-[0.32em] py-[0.04em] text-[#0a0a0a]">
        {word}
      </span>
    ) : (
      <motion.span
        style={{ opacity }}
        className="inline-block rounded-full bg-[#a8dccf] px-[0.32em] py-[0.04em] text-[#0a0a0a]"
      >
        {word}
      </motion.span>
    );
  }

  return reducedMotion ? (
    <span className="mr-[0.26em] inline-block text-[#f7f5f0]">{word}</span>
  ) : (
    <motion.span
      style={{ opacity }}
      className="mr-[0.26em] inline-block text-[#f7f5f0]"
    >
      {word}
    </motion.span>
  );
}

function AnimatedCounter({
  numericValue,
  displayFormat,
  isPlaceholder,
}: {
  numericValue: number | null;
  displayFormat: string;
  isPlaceholder: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [count, setCount] = useState<number>(numericValue ?? 0);

  useEffect(() => {
    if (isPlaceholder || numericValue === null || shouldReduceMotion || !inView) {
      return;
    }
    setCount(0);
    const controls = animate(0, numericValue, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, isPlaceholder, numericValue, shouldReduceMotion]);

  if (isPlaceholder || numericValue === null) {
    return (
      <span
        ref={ref}
        className="display text-5xl font-extrabold tracking-tight text-[#a8dccf] md:text-6xl"
      >
        {displayFormat}
      </span>
    );
  }

  const formatted =
    displayFormat === "1:1"
      ? `${count}:1`
      : count < 10
        ? `0${count}`
        : String(count);

  return (
    <span
      ref={ref}
      className="display text-6xl font-extrabold tracking-tight text-[#a8dccf] md:text-7xl"
    >
      {formatted}
    </span>
  );
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const { scrollYProgress: textProgress } = useScroll({
    target: statementRef,
    offset: ["start 80%", "end 52%"],
  });

  const badgeRotate = useTransform(sectionProgress, [0, 1], [0, 360]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[#0a0a0a] px-5 pt-24 pb-24 text-[#f7f5f0] md:px-12 md:pt-36 md:pb-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex items-center justify-between gap-4 md:mb-16">
          <span
            id="about-heading"
            className="rounded-full border border-[#a8dccf] px-4 py-1.5 text-sm font-semibold text-[#a8dccf]"
          >
            (01) about the centre
          </span>

          {/* Rotating Circular Clinic Stamp Badge */}
          <div className="relative grid h-24 w-24 place-items-center md:h-32 md:w-32">
            <motion.svg
              viewBox="0 0 120 120"
              style={shouldReduceMotion ? undefined : { rotate: badgeRotate }}
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
            >
              <defs>
                <path
                  id="clinic-stamp-circle"
                  d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
                />
              </defs>
              <text
                fill="#0f5c5a"
                fontSize="11.5"
                fontWeight="700"
                letterSpacing="2.4"
              >
                <textPath href="#clinic-stamp-circle">
                  ROBOTICS • NEURO • REHAB •{" "}
                </textPath>
              </text>
            </motion.svg>
            <div className="h-10 w-10 rounded-full bg-[#a8dccf] md:h-14 md:w-14" />
          </div>
        </div>

        {/* Oversized Word-by-Word Scroll Scrub Statement with Popping Pills */}
        <div ref={statementRef}>
          <p className="display text-[8.2vw] leading-[1.12] font-bold md:text-[4.7vw]">
            {STATEMENT_TOKENS.map((token, idx) => {
              const start = idx / STATEMENT_TOKENS.length;
              const end = Math.min(1, start + 1.5 / STATEMENT_TOKENS.length);

              if (typeof token === "string") {
                return (
                  <RevealWord
                    key={`${token}-${idx}`}
                    word={token}
                    progress={textProgress}
                    range={[start, end]}
                    reducedMotion={shouldReduceMotion}
                  />
                );
              }

              if (token.type === "highlight") {
                return (
                  <RevealWord
                    key={`hl-${idx}`}
                    word={token.text}
                    progress={textProgress}
                    range={[start, end]}
                    reducedMotion={shouldReduceMotion}
                    highlight
                  />
                );
              }

              if (token.type === "pill-spine") {
                return (
                  <motion.span
                    key={`pill-spine-${idx}`}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { scale: 0, rotate: -35 }
                    }
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true, amount: 0.7 }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 16,
                    }}
                    aria-hidden="true"
                    className="mr-[0.25em] inline-grid h-[0.82em] w-[1.65em] place-items-center rounded-full bg-[#0f5c5a] align-[-0.1em]"
                  >
                    <svg viewBox="0 0 60 36" className="h-[0.52em]">
                      <circle cx="15" cy="18" r="5" fill="#a8dccf" />
                      <circle cx="30" cy="18" r="6" fill="#f7f5f0" />
                      <circle cx="45" cy="18" r="5" fill="#a8dccf" />
                    </svg>
                  </motion.span>
                );
              }

              return (
                <motion.span
                  key={`pill-plus-${idx}`}
                  initial={
                    shouldReduceMotion ? false : { scale: 0, rotate: -40 }
                  }
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, amount: 0.7 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 16,
                    delay: 0.1,
                  }}
                  aria-hidden="true"
                  className="mr-[0.25em] inline-grid h-[0.82em] w-[0.82em] place-items-center rounded-full bg-[#a8dccf] align-[-0.1em] text-[#0a0a0a]"
                >
                  <svg viewBox="0 0 24 24" className="spin-slow h-[0.42em] w-[0.42em]">
                    <path
                      d="M12 3v18M3 12h18"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </motion.span>
              );
            })}
          </p>
        </div>

        {/* Stat / Number Counters */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-28 lg:grid-cols-4">
          {ABOUT_COUNTERS.map((counter, idx) => (
            <motion.div
              key={counter.id}
              initial={shouldReduceMotion ? false : { y: 55, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.85,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex h-full flex-col justify-between border-t border-[#f7f5f0]/20 pt-6"
            >
              <AnimatedCounter
                numericValue={counter.numericValue}
                displayFormat={counter.displayFormat}
                isPlaceholder={counter.isPlaceholder}
              />
              <div className="mt-4">
                <h3 className="text-base font-bold text-[#f7f5f0]">
                  {counter.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#f7f5f0]/65">
                  {counter.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Clinician Details Strip */}
        <motion.div
          initial={shouldReduceMotion ? false : { y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid gap-6 rounded-[32px] bg-[#0f5c5a] p-6 text-[#f7f5f0] md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#f7f5f0]/15 md:p-8"
        >
          <div className="md:pr-6">
            <p className="text-xs font-bold tracking-[0.2em] text-[#a8dccf] uppercase">
              Physiotherapist
            </p>
            <p className="display mt-2 text-xl font-bold">
              {CLINIC_INFO.physio.name}
            </p>
            <p className="mt-1 text-sm text-[#f7f5f0]/80">
              {CLINIC_INFO.physio.placeholderLine}
            </p>
          </div>
          <div className="md:px-6">
            <p className="text-xs font-bold tracking-[0.2em] text-[#a8dccf] uppercase">
              Address
            </p>
            <p className="mt-2 text-base font-semibold">{CLINIC_INFO.address}</p>
            <p className="mt-1 text-sm text-[#f7f5f0]/80">
              Robotic clinic, home visits & tele-rehab
            </p>
          </div>
          <div className="md:pl-6">
            <p className="text-xs font-bold tracking-[0.2em] text-[#a8dccf] uppercase">
              Hours & Contact
            </p>
            <p className="mt-2 text-base font-semibold">{CLINIC_INFO.hours}</p>
            <p className="mt-1 text-sm text-[#f7f5f0]/80">
              {CLINIC_INFO.contactDetails}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
