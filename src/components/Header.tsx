"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X, ArrowRight, MapPin, Clock, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { LogoMark } from "./Logo";
import { useSmoothScroll } from "./SmoothScroll";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "services", label: "Therapies" },
  { id: "technology", label: "Technology" },
  { id: "conditions", label: "Conditions" },
  { id: "faqs", label: "FAQs" },
];

/** Sections without their own nav item highlight their nearest parent. */
const NAV_ALIAS: Record<string, string> = { neuro: "about" };
const TRACKED_SECTIONS = [
  "about",
  "neuro",
  "services",
  "technology",
  "conditions",
  "treatment",
  "faqs",
  "contact",
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFloating, setShowFloating] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const shouldReduceMotion = useReducedMotion();
  const { scrollTo, lock, unlock } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById("top");
      const heroHeight = heroEl ? heroEl.offsetHeight : window.innerHeight * 1.5;
      setShowFloating(window.scrollY > heroHeight * 0.68);

      const probe = window.scrollY + window.innerHeight * 0.42;
      let current = "";
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= probe) {
          current = NAV_ALIAS[id] ?? id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    lock();
    window.addEventListener("keydown", onKeyDown);
    return () => {
      unlock();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, lock, unlock]);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    // Let the menu's unlock run before scrolling
    requestAnimationFrame(() => scrollTo(id));
  };

  return (
    <>
      {/* Top Hero Header Bar (visible at top before floating pill drops in) */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          showFloating
            ? "pointer-events-none -translate-y-6 opacity-0"
            : "pointer-events-auto translate-y-0 opacity-100"
        }`}
      >
        {/* Row sits inside the hero's dark panel; the logo lives in the mint top notch */}
        <div className="relative mx-3 mt-3 flex h-[64px] items-center justify-between px-4 sm:mx-4 sm:mt-4 md:h-[88px] md:px-8">
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 xl:flex">
            {NAV_ITEMS.slice(0, 3).map((item) => (
              <NavLink key={item.id} label={item.label} onClick={() => scrollToSection(item.id)} />
            ))}
          </nav>
          <span className="xl:hidden" />

          {/* Logo, centred in the notch */}
          <button
            type="button"
            onClick={() => scrollToSection("top")}
            className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-[58%] items-center gap-2 text-[#0a0a0a] transition-transform hover:scale-[1.03] md:gap-2.5"
            aria-label={`${CLINIC_INFO.name} home`}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white md:h-10 md:w-10">
              <LogoMark className="h-5 w-5 md:h-7 md:w-7" />
            </span>
            <span className="flex flex-col items-start leading-none">
              <span className="font-display text-[13px] font-extrabold tracking-tight md:text-lg">
                {CLINIC_INFO.name}
              </span>
              <span className="mt-0.5 hidden text-[9px] font-bold tracking-[0.16em] uppercase opacity-70 md:block">
                Robotic · Neuro Rehab
              </span>
            </span>
          </button>

          <div className="flex items-center gap-1">
            <div className="hidden items-center gap-1 xl:flex">
              {NAV_ITEMS.slice(3).map((item) => (
                <NavLink key={item.id} label={item.label} onClick={() => scrollToSection(item.id)} />
              ))}
            </div>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="group ml-1 hidden min-h-[44px] items-center gap-2.5 overflow-hidden rounded-full bg-[#0f5c5a] pr-4 pl-5 text-sm font-bold text-[#f7f5f0] transition-colors duration-300 hover:bg-[#a8dccf] hover:text-[#0a0a0a] lg:inline-flex"
            >
              <span>Contact</span>
              <span className="relative block h-4 w-4 overflow-hidden">
                <ArrowRight
                  className="absolute inset-0 h-4 w-4 transition-transform duration-500 group-hover:translate-x-5"
                  aria-hidden="true"
                />
                <ArrowRight
                  className="absolute inset-0 h-4 w-4 -translate-x-5 transition-transform duration-500 group-hover:translate-x-0"
                  aria-hidden="true"
                />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open full-screen menu"
              aria-expanded={menuOpen}
              aria-controls="fullscreen-menu"
              className="ml-1 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#a8dccf] text-[#0a0a0a] transition-transform hover:scale-105"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Floating Scroll Pill Dock (drops in once scrolled past Hero) */}
      <motion.div
        initial={false}
        animate={
          showFloating
            ? { y: 0, opacity: 1 }
            : { y: -120, opacity: 0 }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
        }
        className={`fixed inset-x-0 top-3 z-40 flex justify-center px-3 md:top-5 ${
          showFloating ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-1 rounded-full border border-white/15 bg-[#0a0a0a]/92 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <button
            type="button"
            onClick={() => scrollToSection("top")}
            aria-label={`Back to top — ${CLINIC_INFO.name}`}
            className="flex min-h-[44px] items-center gap-2 rounded-full bg-[#a8dccf] pr-3.5 pl-1.5 text-sm font-extrabold tracking-tight text-[#0a0a0a]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
              <LogoMark className="h-6 w-6" />
            </span>
            <span className="display hidden sm:inline">{CLINIC_INFO.name}</span>
          </button>

          <div className="hidden items-center lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative min-h-[44px] rounded-full px-4 text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-[#a8dccf]"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="floating-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/12"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-bold transition-colors ${
              activeSection === "contact"
                ? "bg-[#a8dccf] text-[#0a0a0a]"
                : "bg-[#0f5c5a] text-[#f7f5f0] hover:bg-[#a8dccf] hover:text-[#0a0a0a]"
            }`}
          >
            <span>Contact</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open full-screen menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </motion.div>

      {/* Full-screen Animated Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="fullscreen-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen navigation"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { clipPath: "circle(0% at 92% 5%)" }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { clipPath: "circle(150% at 92% 5%)" }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { clipPath: "circle(0% at 92% 5%)" }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] flex flex-col justify-between overflow-y-auto bg-[#a8dccf] p-6 text-[#0a0a0a] sm:p-10"
          >
            <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
              <span className="display text-2xl font-extrabold sm:text-3xl">
                {CLINIC_INFO.name}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="grid h-12 w-12 place-items-center rounded-full bg-[#0a0a0a] text-[#a8dccf] transition-transform hover:scale-105"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <ul className="mx-auto my-auto w-full max-w-7xl space-y-1 py-8">
              {[
                { id: "top", label: "Home" },
                ...NAV_ITEMS,
                { id: "treatment", label: "Pathway" },
                { id: "contact", label: "Contact" },
              ].map((link, index) => (
                <li key={link.id} className="overflow-hidden">
                  <motion.button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    initial={shouldReduceMotion ? false : { y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: shouldReduceMotion ? 0 : 0.12 + index * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group display flex min-h-[48px] w-full items-baseline gap-4 text-left text-4xl font-extrabold tracking-tight transition-colors hover:text-[#0f5c5a] sm:text-6xl"
                  >
                    <span className="font-mono text-xs font-bold tracking-normal opacity-50 sm:text-sm">
                      0{index + 1}
                    </span>
                    <span className="inline-block transition-transform duration-500 ease-[var(--ease-soft)] group-hover:translate-x-3">
                      {link.label}
                    </span>
                  </motion.button>
                </li>
              ))}
            </ul>

            <div className="mx-auto grid w-full max-w-7xl gap-4 border-t border-[#0a0a0a]/15 pt-6 text-sm font-semibold sm:grid-cols-3">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#0f5c5a]" aria-hidden="true" />
                {CLINIC_INFO.address}
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#0f5c5a]" aria-hidden="true" />
                {CLINIC_INFO.hours}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#0f5c5a]" aria-hidden="true" />
                {CLINIC_INFO.contactDetails}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Plain text link with a mint pill that rolls up on hover. */
function NavLink({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative h-11 overflow-hidden rounded-full px-4 text-sm font-semibold text-[#f7f5f0] transition-colors duration-500 hover:text-[#0a0a0a]"
    >
      <span className="absolute inset-0 translate-y-full rounded-full bg-[#a8dccf] transition-transform duration-500 ease-[var(--ease-soft)] group-hover:translate-y-0" />
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-[var(--ease-soft)] group-hover:-translate-y-full">
          {label}
        </span>
        <span className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-soft)] group-hover:translate-y-0">
          {label}
        </span>
      </span>
    </button>
  );
}
