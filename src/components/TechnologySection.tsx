"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { TECHNOLOGY, type TechnologyItem } from "@/data/clinic";
import { EASE_SOFT, FadeUp, ImageReveal, RevealLines, SectionTag } from "./Reveal";

function TechBlock({
  item,
  index,
  onActive,
}: {
  item: TechnologyItem;
  index: number;
  onActive: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.6 });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <div
      ref={ref}
      className="flex flex-col justify-center py-10 lg:min-h-[80svh] lg:py-0"
    >
      {/* Mobile image (desktop uses the sticky panel) */}
      <ImageReveal className="mb-6 lg:hidden">
        <div
          className="relative aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[4/3]"
          style={{ backgroundColor: item.surface }}
        >
          <img
            src={item.image}
            alt={item.imageAlt}
            loading="lazy"
            className={`h-full w-full ${
              item.fit === "contain" ? "object-contain p-4" : "object-cover brightness-[0.88]"
            }`}
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_75%_at_50%_45%,transparent_45%,rgba(10,10,10,0.7)_100%)]" />
        </div>
      </ImageReveal>

      <FadeUp>
        <p className="font-mono text-xs font-bold tracking-[0.22em] text-[#a8dccf] uppercase">
          0{index + 1} · {item.category}
        </p>
        <h3 className="display mt-3 text-4xl leading-[0.95] font-extrabold sm:text-5xl">
          {item.name}
        </h3>
        <p className="mt-5 max-w-md text-base leading-relaxed text-white/70">
          {item.description}
        </p>
        <dl className="mt-7 grid max-w-md gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
          {item.specs.map((spec) => (
            <div
              key={spec.label}
              className="flex items-center justify-between gap-4 bg-[#0a0a0a] px-4 py-3 text-sm"
            >
              <dt className="text-white/50">{spec.label}</dt>
              <dd className="text-right font-semibold text-[#f7f5f0]">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </FadeUp>
    </div>
  );
}

export function TechnologySection() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);



  return (
    <section
      ref={sectionRef}
      id="technology"
      aria-labelledby="technology-heading"
      className="relative bg-[#0a0a0a] px-5 pt-24 pb-16 text-[#f7f5f0] md:px-12 md:pt-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionTag index="04" label="technology" />
            <h2
              id="technology-heading"
              className="display mt-6 text-[12vw] leading-[0.88] font-extrabold md:text-[6vw]"
            >
              <RevealLines
                lines={[
                  "Inside the",
                  <span key="lab" className="text-[#a8dccf]">
                    robotics lab.
                  </span>,
                ]}
              />
            </h2>
          </div>
          <FadeUp className="max-w-sm">
            <p className="text-base text-white/65">
              Clinical-grade devices, each chosen for what it measures and how
              it helps you practise—always guided by a neuro-physiotherapist.
            </p>
          </FadeUp>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-4 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          {/* Scrolling text column */}
          <div>
            {TECHNOLOGY.map((item, i) => (
              <TechBlock key={item.id} item={item} index={i} onActive={setActive} />
            ))}
          </div>

          {/* Sticky visual panel (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-[10svh] h-[80svh]">
              <div
                className="relative h-full overflow-hidden rounded-[40px] border border-white/[0.08] bg-[#101615]"
              >
                {/* Grid backdrop */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(168,220,207,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(168,220,207,0.05)_1px,transparent_1px)] [background-size:40px_40px]"
                />

                {TECHNOLOGY.map((item, i) => {
                  const isActive = i === active;
                  return (
                    <motion.div
                      key={item.id}
                      initial={false}
                      animate={
                        reducedMotion
                          ? { opacity: isActive ? 1 : 0 }
                          : {
                              clipPath: isActive
                                ? "inset(0% 0% 0% 0% round 40px)"
                                : i < active
                                  ? "inset(0% 0% 100% 0% round 40px)"
                                  : "inset(100% 0% 0% 0% round 40px)",
                              scale: isActive ? 1 : 1.12,
                            }
                      }
                      transition={{ duration: 1.05, ease: EASE_SOFT }}
                      className="absolute inset-0"
                      style={{
                        zIndex: isActive ? 2 : 1,
                        backgroundColor: item.surface,
                      }}
                    >
                      {item.fit === "contain" ? (
                        <div className="flex h-full w-full items-center justify-center p-8 pt-16">
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </div>
                      ) : (
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          loading="lazy"
                          className="h-full w-full object-cover brightness-[0.88] contrast-[1.05]"
                        />
                      )}
                      {/* Blend the photo into the dark panel + caption */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_70%_at_55%_45%,transparent_40%,rgba(10,10,10,0.75)_100%)]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-transparent" />
                      <div className="absolute inset-x-8 bottom-7 flex items-end justify-between gap-4">
                        <div>
                          <p className="display text-5xl font-extrabold text-[#a8dccf]">
                            0{i + 1}
                            <span className="text-lg text-white/40"> / 0{TECHNOLOGY.length}</span>
                          </p>
                          <p className="mt-1 font-mono text-[11px] font-bold tracking-[0.22em] text-white/70 uppercase">
                            {item.category}
                          </p>
                        </div>
                        <span className="hidden rounded-full border border-white/15 bg-[#0a0a0a]/60 px-3 py-1 text-xs font-semibold text-white/70 backdrop-blur-md xl:inline-block">
                          {item.specs[2]?.value}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
