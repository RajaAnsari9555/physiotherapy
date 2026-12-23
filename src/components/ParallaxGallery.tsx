"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

const COLUMNS: { src: string; alt: string; h: string }[][] = [
  [
    { src: "/images/robotic-glove.webp", alt: "Robotic rehabilitation glove gripping a therapy ball", h: "h-[34svh]" },
    { src: "/images/tele-rehab.webp", alt: "Tele-rehabilitation session on a tablet at home", h: "h-[28svh]" },
    { src: "/images/arm-therapy-session.webp", alt: "Patient smiling during arm exoskeleton therapy", h: "h-[30svh]" },
  ],
  [
    { src: "/images/wearable-exoskeleton.webp", alt: "Patient walking in a wearable exoskeleton with crutches", h: "h-[52svh]" },
    { src: "/images/balance-system.webp", alt: "Senior woman training on an interactive balance platform", h: "h-[40svh]" },
  ],
  [
    { src: "/images/robotic-arm.webp", alt: "Gamified robotic arm therapy", h: "h-[30svh]" },
    { src: "/images/gait-exoskeleton.webp", alt: "Robotic treadmill gait training with step analysis", h: "h-[38svh]" },
    { src: "/images/sensor-training.webp", alt: "Wearable sensor upper-limb training", h: "h-[26svh]" },
  ],
];

function Column({
  items,
  y,
  className = "",
}: {
  items: (typeof COLUMNS)[number];
  y: MotionValue<string> | undefined;
  className?: string;
}) {
  return (
    <motion.div style={y ? { y } : undefined} className={`flex flex-col gap-4 ${className}`}>
      {/* Repeated so each column always covers the section while it drifts */}
      {[...items, ...items].map((img, i) => (
        <div
          key={`${img.src}-${i}`}
          className={`group relative w-full overflow-hidden rounded-[28px] bg-[#141414] ${img.h}`}
        >
          <img
            src={img.src}
            alt={i < items.length ? img.alt : ""}
            aria-hidden={i >= items.length || undefined}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-110"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/50 to-transparent" />
        </div>
      ))}
    </motion.div>
  );
}

export function ParallaxGallery() {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  const y1 = useTransform(smooth, [0, 1], ["10%", "-28%"]);
  const y2 = useTransform(smooth, [0, 1], ["-18%", "12%"]);
  const y3 = useTransform(smooth, [0, 1], ["16%", "-36%"]);
  const textScale = useTransform(scrollYProgress, [0.15, 0.5], [0.82, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.15, 0.45], [0, 1]);

  return (
    <section
      ref={ref}
      aria-label="Gallery of robotic rehabilitation in practice"
      className="relative h-[150svh] overflow-hidden bg-[#0a0a0a] md:h-[170svh]"
    >
      <div className="absolute inset-x-0 -top-[10%] grid grid-cols-2 gap-4 px-5 md:grid-cols-3 md:px-12">
        <Column items={COLUMNS[0]} y={reducedMotion ? undefined : y1} />
        <Column items={COLUMNS[1]} y={reducedMotion ? undefined : y2} />
        <Column items={COLUMNS[2]} y={reducedMotion ? undefined : y3} className="hidden md:flex" />
      </div>

      {/* Vignette + centered statement */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,10,10,0.55)_0%,rgba(10,10,10,0.88)_70%)]"
      />
      <div className="pointer-events-none absolute inset-0 grid place-items-center px-6">
        <motion.p
          style={reducedMotion ? undefined : { scale: textScale, opacity: textOpacity }}
          className="display max-w-5xl text-center text-[11vw] leading-[0.92] font-extrabold text-[#f7f5f0] md:text-[6.4vw]"
        >
          Where <span className="text-[#a8dccf]">engineering</span> meets{" "}
          <span className="inline-block rounded-full bg-[#a8dccf] px-[0.3em] pb-[0.08em] text-[#0a0a0a]">
            empathy.
          </span>
        </motion.p>
      </div>
    </section>
  );
}
