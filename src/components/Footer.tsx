"use client";

import { useEffect, useRef } from "react";
import { ArrowUp, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { CLINIC_INFO } from "@/data/clinic";
import { useSmoothScroll } from "./SmoothScroll";

const FOOTER_WORD = "Move again.".split("");

export function Footer({
  privacyOpen,
  onOpenPrivacy,
  onClosePrivacy,
}: {
  privacyOpen: boolean;
  onOpenPrivacy: () => void;
  onClosePrivacy: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const wordRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: wordRef,
    offset: ["start end", "end end"],
  });

  const { scrollTo, lock, unlock } = useSmoothScroll();
  const scrollToTop = () => scrollTo("top");

  useEffect(() => {
    if (!privacyOpen) return;
    lock();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClosePrivacy();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      unlock();
      window.removeEventListener("keydown", onKey);
    };
  }, [privacyOpen, lock, unlock, onClosePrivacy]);

  return (
    <>
      <footer className="bg-[#0f5c5a] px-5 pt-6 pb-8 text-[#f7f5f0] md:px-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid items-center gap-8 border-t border-[#f7f5f0]/20 pt-8 text-sm font-semibold sm:grid-cols-3">
            {/* Social Links with roll-up hover */}
            <div className="flex flex-wrap gap-5">
              {[
                { label: "Instagram [link]", href: "#contact" },
                { label: "LinkedIn [link]", href: "#contact" },
                { label: "YouTube [link]", href: "#contact" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="group relative inline-flex min-h-[44px] items-center overflow-hidden"
                >
                  <span className="block transition-transform duration-500 ease-[var(--ease-soft)] group-hover:-translate-y-full">
                    {social.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center translate-y-full text-[#a8dccf] transition-transform duration-500 ease-[var(--ease-soft)] group-hover:translate-y-0"
                  >
                    {social.label}
                  </span>
                </a>
              ))}
            </div>

            <div className="flex flex-col items-start gap-1 text-[#f7f5f0]/80 sm:items-center sm:text-center">
              <p>
                {CLINIC_INFO.name} · {CLINIC_INFO.physio.placeholderLine}
              </p>
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="min-h-[44px] text-[#a8dccf] underline underline-offset-4 hover:text-white"
              >
                Privacy Notice
              </button>
            </div>

            <div className="flex items-center sm:justify-self-end">
              <button
                type="button"
                onClick={scrollToTop}
                className="group inline-flex min-h-[44px] items-center gap-2.5"
              >
                <span>Back to top</span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#a8dccf] text-[#0a0a0a] transition-transform duration-500 group-hover:-translate-y-1">
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>

          {/* Oversized Scroll-Scrubbed Footer Wordmark */}
          <div
            ref={wordRef}
            aria-hidden="true"
            className="display mt-8 flex justify-center overflow-hidden pb-[0.14em] text-[11vw] leading-[0.86] font-extrabold tracking-[-0.045em] text-[#a8dccf] select-none md:text-[9.6vw] xl:text-[9vw]"
          >
            {FOOTER_WORD.map((char, idx) => {
              const start = idx * 0.035;
              const end = Math.min(1, start + 0.55);
              return (
                <FooterLetter
                  key={`${char}-${idx}`}
                  char={char}
                  progress={scrollYProgress}
                  range={[start, end]}
                  reducedMotion={shouldReduceMotion}
                />
              );
            })}
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/70 p-4 backdrop-blur-xs"
            onClick={onClosePrivacy}
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[2rem] bg-[#0a0a0a] p-6 text-[#f7f5f0] shadow-xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <h2
                  id="privacy-modal-title"
                  className="display text-2xl font-bold"
                >
                  Privacy Notice
                </h2>
                <button
                  type="button"
                  onClick={onClosePrivacy}
                  aria-label="Close privacy notice"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white text-[#0a0a0a]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#f7f5f0]/80">
                <p>
                  This website for <strong>{CLINIC_INFO.name}</strong> is a
                  static site with no database or server-side tracking.
                </p>
                <p>
                  Details you enter in the contact form stay in your browser
                  until you choose to send them directly via WhatsApp, phone, or
                  email to {CLINIC_INFO.contactDetails}.
                </p>
                <p>
                  For questions about clinical record handling or privacy, contact{" "}
                  {CLINIC_INFO.physio.name} at {CLINIC_INFO.email}.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function FooterLetter({
  char,
  progress,
  range,
  reducedMotion,
}: {
  char: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
  reducedMotion: boolean | null;
}) {
  const y = useTransform(progress, range, ["100%", "0%"]);

  if (char === " ") {
    return <span className="inline-block w-[0.3em] shrink-0" />;
  }

  return reducedMotion ? (
    <span className="inline-block">{char}</span>
  ) : (
    <motion.span style={{ y }} className="inline-block">
      {char}
    </motion.span>
  );
}
