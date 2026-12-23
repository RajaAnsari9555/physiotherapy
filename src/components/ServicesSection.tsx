"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, type CareMode, type ServiceItem } from "@/data/clinic";
import { EASE_SOFT, RevealLines, SectionTag } from "./Reveal";

const CARE_MODES: CareMode[] = ["Clinic", "Home", "Online"];

/** Left/right gutter that matches the page's 1400px container. */
const GUTTER =
  "px-5 md:px-[max(3rem,calc((100vw_-_1400px)/2_+_3rem))]";

function ServiceCard({
  service,
  index,
  activeMode,
  onMode,
  onBook,
  fill,
}: {
  service: ServiceItem;
  index: number;
  activeMode: CareMode;
  onMode: (mode: CareMode) => void;
  onBook: () => void;
  /** Fill the available height (horizontal track) vs natural height (grid). */
  fill: boolean;
}) {
  return (
    <article
      className={`group relative flex shrink-0 flex-col rounded-[28px] border border-white/10 bg-[#141414] p-2.5 transition-[border-color,transform] duration-500 ease-[var(--ease-soft)] hover:-translate-y-1.5 hover:border-[#a8dccf]/50 ${
        fill ? "h-full max-h-[600px] w-[82vw] sm:w-[360px] lg:w-[380px]" : "w-full"
      }`}
    >
      {/* Image flexes so text never gets cut on short screens */}
      <div
        className={`relative overflow-hidden rounded-[22px] bg-[#0a0a0a] ${
          fill ? "min-h-[120px] flex-1" : "aspect-[4/3]"
        }`}
      >
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          style={{ objectPosition: service.imagePosition }}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.1s] ease-[var(--ease-soft)] group-hover:scale-[1.07]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/40"
        />
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="display text-3xl font-extrabold text-white/85">
            0{index + 1}
          </span>
          <span className="rounded-full bg-[#0a0a0a]/75 px-3 py-1 text-[11px] font-bold tracking-wide text-[#a8dccf] backdrop-blur-md">
            {service.tag}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 flex-col px-2.5 pt-4 pb-1.5">
        <h3 className="display text-[1.4rem] leading-tight font-bold text-white">
          {service.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 min-h-[2.75rem] text-sm leading-[1.375rem] text-white/65">
          {service.summary}
        </p>

        <div
          role="group"
          aria-label={`${service.title} care mode`}
          className="mt-4 grid grid-cols-3 gap-1 rounded-full bg-[#0a0a0a] p-1"
        >
          {CARE_MODES.map((mode) => {
            const isActive = activeMode === mode;
            return (
              <button
                key={mode}
                type="button"
                aria-pressed={isActive}
                onClick={() => onMode(mode)}
                className={`relative min-h-[38px] rounded-full text-xs font-bold transition-colors ${
                  isActive ? "text-[#0a0a0a]" : "text-white/70 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`mode-pill-${service.id}`}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#a8dccf]"
                  />
                )}
                <span className="relative z-10">{mode}</span>
              </button>
            );
          })}
        </div>

        <p className="mt-2.5 line-clamp-2 min-h-[2rem] text-[11px] leading-4 font-medium text-[#a8dccf]">
          {service.modes[activeMode]}
        </p>

        <button
          type="button"
          onClick={onBook}
          className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0f5c5a] px-5 text-sm font-bold text-[#f7f5f0] transition-colors duration-300 hover:bg-[#a8dccf] hover:text-[#0a0a0a]"
        >
          Book this
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export function ServicesSection({
  onBookService,
}: {
  onBookService: (area: string, mode: CareMode) => void;
}) {
  const [selectedModes, setSelectedModes] = useState<Record<string, CareMode>>(
    () =>
      Object.fromEntries(
        SERVICES.map((s) => [s.id, s.id === "tele-rehab" ? "Online" : "Clinic"])
      ) as Record<string, CareMode>
  );

  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxScrollX, setMaxScrollX] = useState(0);
  const [current, setCurrent] = useState(1);

  useEffect(() => {
    const updateMeasure = () => {
      const track = trackRef.current;
      if (!track) return;
      setMaxScrollX(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    updateMeasure();
    const ro = new ResizeObserver(updateMeasure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", updateMeasure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateMeasure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.0005,
  });
  const x = useTransform(smoothProgress, [0, 1], [0, -maxScrollX]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(SERVICES.length, Math.max(1, Math.round(p * (SERVICES.length - 1)) + 1));
    setCurrent((prev) => (prev === next ? prev : next));
  });

  const setMode = (id: string, mode: CareMode) =>
    setSelectedModes((prev) => ({ ...prev, [id]: mode }));

  const heading = (
    <h2
      id="services-heading"
      className="display mt-5 text-[10vw] leading-[0.9] font-extrabold sm:text-[7vw] lg:text-[4.4vw]"
    >
      <RevealLines
        lines={[
          "Robotics guided",
          <>
            by human <span className="text-[#a8dccf]">hands.</span>
          </>,
        ]}
      />
    </h2>
  );

  if (shouldReduceMotion) {
    return (
      <section
        id="services"
        aria-labelledby="services-heading"
        className="bg-[#0a0a0a] px-5 py-24 text-[#f7f5f0] md:px-12"
      >
        <div className="mx-auto max-w-[1400px]">
          <SectionTag index="03" label="therapies" />
          {heading}
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={idx}
                fill={false}
                activeMode={selectedModes[service.id]}
                onMode={(m) => setMode(service.id, m)}
                onBook={() => onBookService(service.title, selectedModes[service.id])}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      id="services"
      aria-labelledby="services-heading"
      style={{ height: `calc(100svh + ${maxScrollX}px)` }}
      className="relative bg-[#0a0a0a] text-[#f7f5f0]"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden pt-24 pb-8 md:pt-28 md:pb-10">
        {/* Heading row (stays put while cards travel) */}
        <div className={`${GUTTER} shrink-0`}>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionTag index="03" label="therapies" />
              {heading}
            </div>

            <div className="flex items-center justify-between gap-6 md:flex-col md:items-end md:gap-4">
              <p className="hidden max-w-[340px] text-sm leading-relaxed text-white/60 md:block md:text-right">
                Six robot-assisted and sensor-led therapies, each led one-to-one
                by a neuro-physiotherapist. Pick Clinic, Home, or Online.
              </p>
              <div className="flex items-center gap-4">
                <span className="display text-sm font-bold tabular-nums text-white/70">
                  <span className="text-[#a8dccf]">0{current}</span> / 0{SERVICES.length}
                </span>
                <span className="relative block h-[3px] w-28 overflow-hidden rounded-full bg-white/15">
                  <motion.span
                    style={{ scaleX: smoothProgress }}
                    className="absolute inset-0 origin-left rounded-full bg-[#a8dccf]"
                  />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal track — fills the remaining height */}
        <div className="mt-6 min-h-0 flex-1 md:mt-8">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className={`${GUTTER} flex h-full w-max items-center gap-4 md:gap-6`}
          >
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, delay: Math.min(index, 3) * 0.08, ease: EASE_SOFT }}
                className="h-full max-h-[600px]"
              >
                <ServiceCard
                  service={service}
                  index={index}
                  fill
                  activeMode={selectedModes[service.id]}
                  onMode={(m) => setMode(service.id, m)}
                  onBook={() => onBookService(service.title, selectedModes[service.id])}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
