"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { FAQS } from "@/data/clinic";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="relative bg-[#0a0a0a] px-5 py-24 text-[#f7f5f0] md:px-12 md:py-36"
    >
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-[0.85fr_1.15fr]">
        <div className="md:sticky md:top-28 md:self-start">
          <span className="inline-block rounded-full border border-[#a8dccf] px-4 py-1.5 text-sm font-semibold text-[#a8dccf]">
            (07) faqs
          </span>
          <h2
            id="faqs-heading"
            className="display mt-6 text-[15vw] leading-[0.86] font-extrabold md:text-[7.2vw]"
          >
            Good
            <br />
            <span className="text-[#a8dccf]">to know.</span>
          </h2>
          <p className="mt-8 max-w-xs text-base text-white/65">
            Practical answers about robotic therapy, safety, session plans,
            and what to expect on your first visit.
          </p>
        </div>

        <ul className="fq-list">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.li
                key={faq.id}
                initial={shouldReduceMotion ? false : { y: 45, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.8,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border-b border-white/12"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  id={`faq-trigger-${faq.id}`}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className={`group flex min-h-[72px] w-full items-center justify-between gap-6 text-left ${
                    idx === 0 ? "pt-0 pb-6" : "py-6"
                  }`}
                >
                  <span
                    className={`display text-xl font-semibold transition-colors duration-500 md:text-3xl ${
                      isOpen
                        ? "text-[#a8dccf]"
                        : "text-[#f7f5f0] group-hover:text-[#a8dccf]"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-full transition-all duration-500 ease-[var(--ease-soft)] ${
                      isOpen
                        ? "rotate-[135deg] bg-[#a8dccf] text-[#0a0a0a]"
                        : "bg-[#0f5c5a] text-[#f7f5f0] group-hover:rotate-90"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <div
                  id={`faq-panel-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${faq.id}`}
                  className="acc"
                  data-open={isOpen ? "true" : "false"}
                >
                  <div>
                    <p className="max-w-xl pb-8 text-base leading-relaxed text-white/70 md:text-lg">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
