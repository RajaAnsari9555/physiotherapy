"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { SERVICES, type CareMode } from "@/data/clinic";

const CARE_MODES: CareMode[] = ["Clinic", "Home", "Online"];

export function ServicesSection({
  onBookService,
}: {
  onBookService: (area: string, mode: CareMode) => void;
}) {
  const [selectedModes, setSelectedModes] = useState<Record<string, CareMode>>(
    () =>
      Object.fromEntries(
        SERVICES.map((service) => [
          service.id,
          service.id === "home-physiotherapy" ? "Home" : "Clinic",
        ])
      )
  );

  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxScrollX, setMaxScrollX] = useState(0);

  useEffect(() => {
    const updateMeasure = () => {
      const track = trackRef.current;
      if (!track) return;
      const dist = Math.max(0, track.scrollWidth - window.innerWidth);
      setMaxScrollX(dist);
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

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxScrollX]);
  const scrollVelocity = useVelocity(scrollYProgress);
  const rawSkew = useTransform(scrollVelocity, [-1.5, 0, 1.5], [2.5, 0, -2.5]);
  const cardSkew = useSpring(rawSkew, { stiffness: 180, damping: 26 });

  if (shouldReduceMotion) {
    return (
      <section
        id="services"
        aria-labelledby="services-heading"
        className="bg-[#0a0a0a] px-5 py-20 text-[#f7f5f0] md:px-12 md:py-28"
      >
        <div className="mx-auto max-w-[1400px]">
          <span className="inline-block rounded-full border border-[#a8dccf] px-4 py-1.5 text-sm font-semibold text-[#a8dccf]">
            (02) services
          </span>
          <h2
            id="services-heading"
            className="display mt-6 text-4xl leading-[0.9] font-extrabold sm:text-6xl"
          >
            Care you&apos;ll <span className="text-[#a8dccf]">move</span> with.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => {
              const activeMode = selectedModes[service.id] ?? "Clinic";
              return (
                <article
                  key={service.id}
                  className="flex flex-col rounded-[32px] border border-white/10 bg-[#141414] p-3"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-[#0a0a0a]">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="display absolute top-4 left-5 text-5xl font-extrabold text-white/30">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between px-3 pt-5 pb-3">
                    <div>
                      <h3 className="display text-2xl font-bold text-white">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/70">
                        {service.summary}
                      </p>
                      <div
                        role="group"
                        aria-label={`${service.title} care mode`}
                        className="mt-4 grid grid-cols-3 gap-1.5 rounded-full bg-[#0a0a0a] p-1"
                      >
                        {CARE_MODES.map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            aria-pressed={activeMode === mode}
                            onClick={() =>
                              setSelectedModes((prev) => ({
                                ...prev,
                                [service.id]: mode,
                              }))
                            }
                            className={`min-h-[44px] rounded-full text-xs font-bold ${
                              activeMode === mode
                                ? "bg-[#a8dccf] text-[#0a0a0a]"
                                : "text-white/75"
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>
                      <p className="mt-2.5 text-xs text-[#a8dccf]">
                        {service.modes[activeMode]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onBookService(service.title, activeMode)}
                      className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0f5c5a] px-5 text-sm font-bold text-[#f7f5f0]"
                    >
                      <span>Book this</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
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
      style={
        maxScrollX > 0 ? { height: `calc(100svh + ${maxScrollX}px)` } : undefined
      }
      className="relative min-h-[260svh] bg-[#0a0a0a] text-[#f7f5f0]"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex h-full w-max items-center gap-6 pr-[10vw] pl-5 md:gap-8 md:pl-12"
        >
          {/* Intro Heading Column */}
          <div className="flex w-[84vw] shrink-0 flex-col justify-center md:w-[38vw]">
            <span className="w-max rounded-full border border-[#a8dccf] px-4 py-1.5 text-sm font-semibold text-[#a8dccf]">
              (02) services
            </span>

            <h2
              id="services-heading"
              className="display mt-6 text-[13vw] leading-[0.88] font-extrabold md:text-[5.8vw]"
            >
              {["Care", "tailored to", "how you move."].map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    initial={{ y: "110%" }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.95,
                      delay: i * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block"
                  >
                    {i === 2 ? (
                      <>
                        how you{" "}
                        <span className="text-[#a8dccf]">move.</span>
                      </>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65 md:text-base">
              Six core rehabilitation areas. Toggle Clinic, Home, or Online on
              any card to see details and book directly.
            </p>

            <div className="mt-8 flex items-center gap-3 text-sm text-white/55">
              <span className="display text-[#a8dccf]">scroll</span>
              <span className="h-px w-16 bg-white/30" />
              <ArrowRight className="h-4 w-4 text-[#a8dccf]" aria-hidden="true" />
            </div>
          </div>

          {/* 6 Horizontal Scrolling Service Cards with Velocity Skew */}
          {SERVICES.map((service, index) => {
            const activeMode = selectedModes[service.id] ?? "Clinic";
            return (
              <motion.article
                key={service.id}
                style={{ skewX: cardSkew }}
                className="group relative flex h-[min(74svh,590px)] w-[84vw] shrink-0 flex-col rounded-[32px] border border-white/12 bg-[#141414] p-3 transition-colors duration-500 hover:border-[#a8dccf]/65 sm:w-[400px]"
              >
                <div className="relative h-[230px] shrink-0 overflow-hidden rounded-[24px] bg-[#0a0a0a] sm:h-[255px]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/35"
                  />
                  <span className="display relative z-10 inline-block pt-4 pl-5 text-6xl font-extrabold text-white/30">
                    0{index + 1}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-[#0a0a0a] text-[#a8dccf] transition-transform duration-500 group-hover:rotate-90"
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between px-3 pt-4 pb-2">
                  <div>
                    <h3 className="display text-2xl font-bold text-white sm:text-[1.65rem]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/65 sm:text-sm">
                      {service.summary}
                    </p>

                    {/* Clinic / Home / Online toggle */}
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
                            onClick={() =>
                              setSelectedModes((prev) => ({
                                ...prev,
                                [service.id]: mode,
                              }))
                            }
                            className={`min-h-[40px] rounded-full text-xs font-bold transition-colors ${
                              isActive
                                ? "bg-[#a8dccf] text-[#0a0a0a]"
                                : "text-white/70 hover:text-white"
                            }`}
                          >
                            {mode}
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-2.5 min-h-[34px] text-[11px] leading-snug font-medium text-[#a8dccf]">
                      {service.modes[activeMode]}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => onBookService(service.title, activeMode)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0f5c5a] px-5 text-sm font-bold text-[#f7f5f0] transition-colors duration-300 hover:bg-[#a8dccf] hover:text-[#0a0a0a]"
                    >
                      <span>Book this</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom Horizontal Progress Bar */}
        <div
          aria-hidden="true"
          className="absolute right-5 bottom-6 left-5 h-[3px] overflow-hidden rounded-full bg-white/15 md:right-12 md:bottom-8 md:left-12"
        >
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className="h-full origin-left rounded-full bg-[#a8dccf]"
          />
        </div>
      </div>
    </section>
  );
}
