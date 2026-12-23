"use client";

import { useMemo, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { CONDITIONS, type ConditionItem } from "@/data/clinic";
import { EASE_SOFT, FadeUp, RevealLines, SectionTag } from "./Reveal";

type Filter = "All" | ConditionItem["group"];

const FILTERS: Filter[] = ["All", "Neurological", "Spinal", "Paediatric", "Orthopaedic"];

export function ConditionsSection({
  onBookCondition,
}: {
  onBookCondition: (condition: string) => void;
}) {
  const reducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(
    () => (filter === "All" ? CONDITIONS : CONDITIONS.filter((c) => c.group === filter)),
    [filter]
  );

  return (
    <section
      id="conditions"
      aria-labelledby="conditions-heading"
      className="relative overflow-hidden bg-[#0a0a0a] px-5 pt-24 pb-28 text-[#f7f5f0] md:px-12 md:pt-36"
    >
      {/* Decorative oversized outline word */}
      <div
        aria-hidden="true"
        className="display pointer-events-none absolute -top-6 right-[-4vw] text-[22vw] leading-none font-extrabold text-transparent select-none [-webkit-text-stroke:1px_rgba(168,220,207,0.08)]"
      >
        neuro
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionTag index="05" label="conditions we treat" />
            <h2
              id="conditions-heading"
              className="display mt-6 text-[12vw] leading-[0.88] font-extrabold md:text-[6vw]"
            >
              <RevealLines
                lines={[
                  "Built for",
                  <span key="n">
                    <span className="text-[#a8dccf]">neuro</span> recovery.
                  </span>,
                ]}
              />
            </h2>
          </div>

          <FadeUp className="flex min-w-0 flex-col gap-5 lg:items-end">
            <p className="max-w-sm text-base text-white/60 lg:text-right">
              From early recovery to long-standing conditions—filter by
              category, then book an assessment for the one that fits.
            </p>
            <LayoutGroup id="condition-filters">
              <div
                role="tablist"
                aria-label="Filter conditions"
                className="no-scrollbar flex max-w-full gap-1.5 overflow-x-auto rounded-full border border-white/10 bg-[#141414] p-1.5"
              >
                {FILTERS.map((f) => {
                  const isActive = f === filter;
                  return (
                    <button
                      key={f}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setFilter(f)}
                      className={`relative min-h-[40px] shrink-0 rounded-full px-4 text-xs font-bold whitespace-nowrap transition-colors sm:text-sm ${
                        isActive ? "text-[#0a0a0a]" : "text-white/60 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="condition-filter-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#a8dccf]"
                        />
                      )}
                      <span className="relative z-10">{f}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </FadeUp>
        </div>

        <motion.ul layout className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((c, i) => (
              <motion.li
                key={c.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.92, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.55, ease: EASE_SOFT, delay: Math.min(i, 8) * 0.03 }}
              >
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 60, rotateX: -12 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, delay: (i % 4) * 0.08, ease: EASE_SOFT }}
                  style={{ transformPerspective: 900 }}
                  className="h-full"
                >
                <button
                  type="button"
                  onClick={() => onBookCondition(c.name)}
                  className="group relative flex h-full min-h-[190px] w-full flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-[#121212] p-6 text-left transition-[border-color,box-shadow] duration-500 hover:border-[#a8dccf]/40 hover:shadow-[0_24px_60px_-20px_rgba(29,143,138,0.55)]"
                >
                  {/* Fill sweep on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-bottom scale-y-0 rounded-[28px] bg-gradient-to-t from-[#0f5c5a] to-[#0c3f3e] transition-transform duration-500 ease-[var(--ease-soft)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                  />
                  <span className="relative flex items-start justify-between gap-3">
                    <span className="rounded-full border border-[#a8dccf]/30 px-3 py-1 text-[11px] font-bold tracking-wide text-[#a8dccf] transition-colors duration-500 group-hover:border-transparent group-hover:bg-[#a8dccf] group-hover:text-[#0a0a0a]">
                      {c.group}
                    </span>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/5 text-[#a8dccf] transition-transform duration-500 ease-[var(--ease-soft)] group-hover:rotate-45 group-hover:bg-[#a8dccf] group-hover:text-[#0a0a0a]">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                  <span className="relative mt-8 block">
                    <span className="display block text-2xl leading-[1.05] font-bold">
                      {c.name}
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-white/55 transition-colors duration-500 group-hover:text-white/85">
                      {c.detail}
                    </span>
                  </span>
                  <span className="sr-only">Book an assessment for {c.name}</span>
                </button>
                </motion.div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
