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

type Item = { text: string } | { image: string; alt: string };

const ROW_A: Item[] = [
  { text: "Walk" },
  { image: "/images/gait-exoskeleton.webp", alt: "Robotic gait training" },
  { text: "Reach" },
  { image: "/images/robotic-arm.webp", alt: "Upper-limb robotics" },
  { text: "Grip" },
  { image: "/images/robotic-glove.webp", alt: "Robotic glove" },
  { text: "Balance" },
  { image: "/images/balance-system.webp", alt: "Balance platform" },
];

const ROW_B: Item[] = [
  { text: "Repeat" },
  { image: "/images/wearable-exoskeleton.webp", alt: "Wearable exoskeleton" },
  { text: "Measure" },
  { image: "/images/tele-rehab.webp", alt: "Tele-rehab" },
  { text: "Progress" },
  { image: "/images/arm-therapy-session.webp", alt: "Arm therapy session" },
  { text: "Recover" },
  { image: "/images/sensor-training.webp", alt: "Sensor training" },
];

function Row({
  items,
  x,
  outlined,
}: {
  items: Item[];
  x: MotionValue<string> | undefined;
  outlined?: boolean;
}) {
  // Two copies so the row never shows an empty edge while it travels
  const doubled = [...items, ...items];
  return (
    <motion.div
      style={x ? { x } : undefined}
      className="flex w-max items-center gap-5 whitespace-nowrap md:gap-8"
    >
      {doubled.map((item, i) =>
        "text" in item ? (
          <span
            key={i}
            className={`display text-[15vw] leading-none font-extrabold uppercase md:text-[9vw] ${
              outlined
                ? "text-transparent [-webkit-text-stroke:1.5px_rgba(168,220,207,0.55)]"
                : "text-[#a8dccf]"
            }`}
          >
            {item.text}
          </span>
        ) : (
          <span
            key={i}
            className="relative block h-[11vw] w-[22vw] shrink-0 overflow-hidden rounded-full border border-white/10 md:h-[6.6vw] md:w-[13vw]"
          >
            <img
              src={item.image}
              alt={i < items.length ? item.alt : ""}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </span>
        )
      )}
    </motion.div>
  );
}

export function ScrollMarquee() {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 22, mass: 0.4 });
  const xA = useTransform(smooth, [0, 1], ["0%", "-35%"]);
  const xB = useTransform(smooth, [0, 1], ["-35%", "0%"]);
  const rotate = useTransform(smooth, [0, 1], [-4, 2]);

  return (
    <section
      ref={ref}
      aria-label="Walk, reach, grip, balance — repeat, measure, progress, recover"
      className="relative overflow-hidden bg-[#0a0a0a] py-20 md:py-32"
    >
      <motion.div
        style={reducedMotion ? undefined : { rotate }}
        className="flex flex-col gap-4 md:gap-6"
      >
        <Row items={ROW_A} x={reducedMotion ? undefined : xA} />
        <Row items={ROW_B} x={reducedMotion ? undefined : xB} outlined />
      </motion.div>

      {/* Edge fades so rows slide in and out softly */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[12vw] bg-gradient-to-r from-[#0a0a0a] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[12vw] bg-gradient-to-l from-[#0a0a0a] to-transparent" />
    </section>
  );
}
