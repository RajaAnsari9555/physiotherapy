"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { TREATMENT_STEPS } from "@/data/clinic";

const CARD_THEMES = [
  {
    bg: "bg-[#a8dccf]",
    text: "text-[#0a0a0a]",
    sub: "text-[#0a0a0a]/75",
    stroke: "#0a0a0a",
    accent: "#0f5c5a",
  },
  {
    bg: "bg-[#0f5c5a]",
    text: "text-[#f7f5f0]",
    sub: "text-[#f7f5f0]/80",
    stroke: "#a8dccf",
    accent: "#a8dccf",
  },
  {
    bg: "bg-[#0a0a0a] border border-[#a8dccf]/40",
    text: "text-[#f7f5f0]",
    sub: "text-[#f7f5f0]/70",
    stroke: "#a8dccf",
    accent: "#0f5c5a",
  },
  {
    bg: "bg-[#a8dccf]",
    text: "text-[#0a0a0a]",
    sub: "text-[#0a0a0a]/75",
    stroke: "#0a0a0a",
    accent: "#0f5c5a",
  },
] as const;

function StepIllustration({
  index,
  stroke,
  accent,
  progress,
  reducedMotion,
}: {
  index: number;
  stroke: string;
  accent: string;
  progress: MotionValue<number>;
  reducedMotion: boolean | null;
}) {
  const pathLength = useTransform(progress, [0, 0.55], [0, 1]);
  const drawProps = reducedMotion ? {} : { style: { pathLength } };

  if (index === 0) {
    // Assess: Spinal contour & joint alignment points
    return (
      <svg viewBox="0 0 400 320" className="h-full max-h-[380px] w-full" aria-hidden="true">
        <motion.path
          {...drawProps}
          d="M200 42 C185 95, 222 145, 195 200 C175 240, 205 270, 200 292"
          fill="none"
          stroke={stroke}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <motion.path
          {...drawProps}
          d="M110 115 Q200 95 290 115"
          fill="none"
          stroke={stroke}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <motion.path
          {...drawProps}
          d="M130 220 Q200 235 270 220"
          fill="none"
          stroke={stroke}
          strokeWidth="4"
          strokeDasharray="6 8"
          strokeLinecap="round"
        />
        {[
          [200, 62],
          [148, 112],
          [252, 112],
          [198, 192],
          [200, 275],
        ].map(([cx, cy], idx) => (
          <motion.circle
            key={idx}
            cx={cx}
            cy={cy}
            r="10"
            fill={accent}
            initial={reducedMotion ? false : { scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 16,
              delay: idx * 0.08,
            }}
          />
        ))}
      </svg>
    );
  }

  if (index === 1) {
    // Plan: Structured rehabilitation grid & milestones
    return (
      <svg viewBox="0 0 400 320" className="h-full max-h-[380px] w-full" aria-hidden="true">
        {[
          "M70 250 L145 190 L225 205 L325 85",
          "M70 90 H330",
          "M70 165 H330",
          "M70 250 H330",
        ].map((d, idx) => (
          <motion.path
            key={idx}
            {...drawProps}
            d={d}
            fill="none"
            stroke={stroke}
            strokeWidth={idx === 0 ? 8 : 2}
            strokeOpacity={idx === 0 ? 1 : 0.35}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
        {[
          [70, 250],
          [145, 190],
          [225, 205],
          [325, 85],
        ].map(([cx, cy], idx) => (
          <motion.circle
            key={idx}
            cx={cx}
            cy={cy}
            r="12"
            fill={accent}
            stroke={stroke}
            strokeWidth="3"
            initial={reducedMotion ? false : { scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              type: "spring",
              stiffness: 250,
              damping: 15,
              delay: idx * 0.09,
            }}
          />
        ))}
      </svg>
    );
  }

  if (index === 2) {
    // Treat: Layered rehab progression bars
    return (
      <svg viewBox="0 0 400 320" className="h-full max-h-[380px] w-full" aria-hidden="true">
        {[
          { y: 215, h: 66, w: 270, x: 65, opacity: 1, label: "Mobility" },
          { y: 142, h: 60, w: 236, x: 82, opacity: 0.85, label: "Control" },
          { y: 74, h: 54, w: 204, x: 98, opacity: 0.7, label: "Strength" },
        ].map((bar, idx) => (
          <motion.g
            key={bar.label}
            initial={reducedMotion ? false : { scale: 0, y: 20 }}
            whileInView={{ scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 18,
              delay: idx * 0.1,
            }}
          >
            <rect
              x={bar.x}
              y={bar.y}
              width={bar.w}
              height={bar.h}
              rx={bar.h / 2}
              fill={accent}
              opacity={bar.opacity}
            />
            <text
              x="200"
              y={bar.y + bar.h / 2 + 6}
              textAnchor="middle"
              fill="#f7f5f0"
              fontSize="16"
              fontWeight="700"
            >
              {bar.label}
            </text>
          </motion.g>
        ))}
      </svg>
    );
  }

  // Keep moving: Continuous stride wave
  return (
    <svg viewBox="0 0 400 320" className="h-full max-h-[380px] w-full" aria-hidden="true">
      <motion.path
        {...drawProps}
        d="M45 200 C95 85, 165 85, 205 180 C245 270, 315 245, 355 110"
        fill="none"
        stroke={stroke}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <motion.path
        {...drawProps}
        d="M45 240 C115 155, 175 160, 220 215 C265 265, 320 225, 355 155"
        fill="none"
        stroke={accent}
        strokeWidth="4"
        strokeDasharray="8 10"
        strokeLinecap="round"
      />
      <motion.circle
        cx="355"
        cy="110"
        r="16"
        fill={accent}
        initial={reducedMotion ? false : { scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: "spring", stiffness: 260, damping: 16 }}
      />
    </svg>
  );
}

function StackingTreatmentCard({
  step,
  index,
  total,
  reducedMotion,
}: {
  step: (typeof TREATMENT_STEPS)[number];
  index: number;
  total: number;
  reducedMotion: boolean | null;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const theme = CARD_THEMES[index % CARD_THEMES.length];

  const { scrollYProgress: drawProgress } = useScroll({
    target: cardRef,
    offset: ["start 85%", "start 25%"],
  });

  // As this card sits sticky and scroll passes through it, gently scale down & dim behind the next card
  const { scrollYProgress: stackProgress } = useScroll({
    target: cardRef,
    offset: ["start 15%", "end start"],
  });

  const targetScale = 0.9 + index * 0.02;
  const scale = useTransform(stackProgress, [0, 1], [1, targetScale]);
  const brightness = useTransform(stackProgress, [0, 1], [1, 0.55]);
  const filter = useTransform(brightness, (b) => `brightness(${b})`);

  const isLast = index === total - 1;

  return (
    <div
      ref={cardRef}
      className={
        reducedMotion
          ? "mb-6"
          : "sticky mb-[8vh] h-[min(74svh,580px)] min-h-[480px]"
      }
      style={
        reducedMotion
          ? undefined
          : { top: `calc(11vh + ${index * 20}px)` }
      }
    >
      <motion.div
        style={
          reducedMotion || isLast
            ? undefined
            : { scale, filter }
        }
        className={`grid h-full origin-top grid-rows-[auto_1fr] items-center gap-6 overflow-hidden rounded-[36px] p-7 shadow-2xl md:grid-cols-[1.05fr_0.95fr] md:grid-rows-1 md:rounded-[48px] md:p-12 ${theme.bg} ${theme.text}`}
      >
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center gap-4">
            <span className="display text-xl font-bold">{step.number}</span>
            <span className="h-px w-12 bg-current opacity-40" />
            <span className="text-sm font-semibold tracking-[0.2em] uppercase opacity-70">
              step
            </span>
          </div>

          <div className="mt-6 md:mt-auto">
            <h3 className="display text-5xl leading-[0.9] font-extrabold sm:text-6xl lg:text-[5.25rem]">
              {step.title}
            </h3>

            <p className={`mt-4 max-w-md text-base leading-relaxed md:mt-6 md:text-lg ${theme.sub}`}>
              {step.description}
            </p>
          </div>
        </div>

        <div className="relative grid h-[200px] place-items-center sm:h-[260px] lg:h-[340px]">
          <StepIllustration
            index={index}
            stroke={theme.stroke}
            accent={theme.accent}
            progress={drawProgress}
            reducedMotion={reducedMotion}
          />
        </div>
      </motion.div>
    </div>
  );
}

export function TreatmentSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="treatment"
      aria-labelledby="treatment-heading"
      className="relative bg-[#0a0a0a] px-5 pt-28 pb-20 text-[#f7f5f0] md:px-12 md:pt-40"
    >
      <div className="mx-auto mb-14 flex max-w-[1400px] flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
        <div>
          <span className="rounded-full border border-[#a8dccf] px-4 py-1.5 text-sm font-semibold text-[#a8dccf]">
            (06) recovery pathway
          </span>
          <h2
            id="treatment-heading"
            className="display mt-6 text-[12vw] leading-[0.88] font-extrabold md:text-[6vw]"
          >
            Four steps.
            <br />
            <span className="text-[#a8dccf]">Measured progress.</span>
          </h2>
        </div>
        <p className="max-w-sm text-base text-[#f7f5f0]/70">
          Every programme follows a transparent, data-backed pathway—so you
          always know what we are measuring, training, and progressing next.
        </p>
      </div>

      <div className="mx-auto max-w-[1400px]">
        {TREATMENT_STEPS.map((step, idx) => (
          <StackingTreatmentCard
            key={step.number}
            step={step}
            index={idx}
            total={TREATMENT_STEPS.length}
            reducedMotion={shouldReduceMotion}
          />
        ))}
      </div>
    </section>
  );
}
