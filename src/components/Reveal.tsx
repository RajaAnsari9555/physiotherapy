"use client";

import { motion, useReducedMotion } from "motion/react";

export const EASE_SOFT = [0.22, 1, 0.36, 1] as const;

/**
 * Masked line-by-line headline reveal. Each line slides up from behind
 * an overflow mask with a slight tilt, staggered as it enters view.
 */
export function RevealLines({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
  stagger = 0.09,
}: {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const reducedMotion = useReducedMotion();

  // The in-view trigger lives on the (untransformed) wrapper. Observing the
  // sliding child itself would never fire: it starts clipped by its mask.
  return (
    <motion.span
      className={`block ${className}`}
      initial={reducedMotion ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {lines.map((line, i) => (
        <span key={i} className={`block overflow-hidden pb-[0.08em] ${lineClassName}`}>
          <motion.span
            variants={{
              hidden: { y: "115%", rotate: 3 },
              show: {
                y: 0,
                rotate: 0,
                transition: { duration: 1, delay: delay + i * stagger, ease: EASE_SOFT },
              },
            }}
            className="block origin-bottom-left"
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Small rounded "(01) label" pill used at the top of every section. */
export function SectionTag({
  index,
  label,
  className = "",
  tone = "mint",
}: {
  index: string;
  label: string;
  className?: string;
  tone?: "mint" | "dark";
}) {
  const reducedMotion = useReducedMotion();
  const toneClass =
    tone === "mint"
      ? "border-[#a8dccf] text-[#a8dccf]"
      : "border-[#0a0a0a]/40 text-[#0a0a0a]";

  return (
    <motion.span
      initial={reducedMotion ? false : { opacity: 0, y: 12, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.7, ease: EASE_SOFT }}
      className={`inline-flex w-max items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold ${toneClass} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />({index}) {label}
    </motion.span>
  );
}

/** Fades and lifts children into view. */
export function FadeUp({
  children,
  className = "",
  delay = 0,
  y = 40,
  amount = 0.25,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  amount?: number;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, delay, ease: EASE_SOFT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Image wipe: the frame un-clips from the bottom while the picture
 * settles from a slight zoom, as it scrolls into view.
 */
export function ImageReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      initial={reducedMotion ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={{
        hidden: { clipPath: "inset(100% 0% 0% 0% round 28px)" },
        show: {
          clipPath: "inset(0% 0% 0% 0% round 28px)",
          transition: { duration: 1.2, delay, ease: EASE_SOFT },
        },
      }}
      className={className}
    >
      <motion.div
        variants={{
          hidden: { scale: 1.25 },
          show: { scale: 1, transition: { duration: 1.6, delay, ease: EASE_SOFT } },
        }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
