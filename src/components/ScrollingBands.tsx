"use client";

import { useRef } from "react";
import {
  useAnimationFrame,
  useReducedMotion,
  useScroll,
  useVelocity,
} from "motion/react";
import { MARQUEE_PHRASE } from "@/data/clinic";

function SparkStar() {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className="spin-slow h-7 w-7 shrink-0 md:h-11 md:w-11"
    >
      <path
        d="M20 0c2 10 8 16 20 20-12 4-18 10-20 20-2-10-8-16-20-20C12 16 18 10 20 0z"
        fill="currentColor"
      />
    </svg>
  );
}

function VelocityMarqueeRow({
  dir,
  className,
  velocityRef,
  reducedMotion,
}: {
  dir: 1 | -1;
  className: string;
  velocityRef: React.MutableRefObject<number>;
  reducedMotion: boolean | null;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);

  useAnimationFrame((_, delta) => {
    if (reducedMotion) return;
    const el = trackRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth <= 0) return;

    const vel = velocityRef.current;
    const speedBoost = 1 + Math.min(Math.abs(vel) * 0.004, 5.5);
    const directionFlip = vel < -20 ? -1 : 1;

    offsetRef.current += 0.065 * delta * dir * speedBoost * directionFlip;
    if (offsetRef.current <= -halfWidth) offsetRef.current += halfWidth;
    if (offsetRef.current > 0) offsetRef.current -= halfWidth;

    el.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  });

  const phrases = MARQUEE_PHRASE.split("•").map((part) => part.trim());
  const repeated = [...phrases, ...phrases, ...phrases, ...phrases];

  return (
    <div className={`overflow-hidden py-4 md:py-5 ${className}`}>
      <div ref={trackRef} className="flex w-max will-change-transform">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {repeated.map((phrase, idx) => (
              <span
                key={`${dup}-${idx}`}
                className="display flex items-center gap-6 pr-6 text-3xl font-extrabold whitespace-nowrap uppercase sm:text-5xl md:gap-10 md:pr-10 md:text-6xl"
              >
                <span>{phrase}</span>
                <SparkStar />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ScrollingBands() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const velocityRef = useRef(0);

  useAnimationFrame(() => {
    velocityRef.current = scrollVelocity.get();
  });

  return (
    <section
      aria-label="Key care highlights"
      className="relative z-10 h-[220px] overflow-hidden bg-[#0a0a0a] md:h-[290px]"
    >
      {/* Top tilted band moving right */}
      <div className="absolute top-1/2 left-[-5%] w-[110%] -translate-y-1/2 rotate-[4deg]">
        <VelocityMarqueeRow
          dir={1}
          velocityRef={velocityRef}
          reducedMotion={shouldReduceMotion}
          className="bg-[#0f5c5a] text-[#f7f5f0]"
        />
      </div>

      {/* Bottom counter-tilted band moving left */}
      <div className="absolute top-1/2 left-[-5%] w-[110%] -translate-y-1/2 -rotate-[3deg]">
        <VelocityMarqueeRow
          dir={-1}
          velocityRef={velocityRef}
          reducedMotion={shouldReduceMotion}
          className="bg-[#a8dccf] text-[#0a0a0a] shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
        />
      </div>
    </section>
  );
}
