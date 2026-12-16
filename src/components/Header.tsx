"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X, ArrowRight, MapPin, Clock, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "faqs", label: "FAQs" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFloating, setShowFloating] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const sections = ["about", "services", "treatment", "faqs", "contact"];
    const onScroll = () => {
      const heroEl = document.getElementById("top");
      const heroHeight = heroEl ? heroEl.offsetHeight : window.innerHeight * 1.5;
      setShowFloating(window.scrollY > heroHeight * 0.68);

      const probe = window.scrollY + window.innerHeight * 0.42;
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id === "treatment" ? "services" : id;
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
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    if (id === "top") {
      window.scrollTo({
        top: 0,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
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
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 pt-3 sm:px-10 sm:pt-5">
          <button
            type="button"
            onClick={() => scrollToSection("top")}
            className="group flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#a8dccf] py-1.5 pr-4 pl-1.5 text-[#0a0a0a] shadow-lg transition-transform hover:scale-[1.02]"
            aria-label={`${CLINIC_INFO.name} home`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
              <img
                src="/logo/Teal Wellness Spine Figure.png"
                alt={`${CLINIC_INFO.name} logo`}
                className="h-6 w-6 object-contain"
              />
            </span>
            <span className="font-display text-sm font-extrabold tracking-tight">
              {CLINIC_INFO.name}
            </span>
          </button>

          <nav aria-label="Primary navigation" className="hidden items-center gap-2 lg:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="group relative h-11 overflow-hidden rounded-full border border-white/15 bg-[#0a0a0a]/65 px-6 text-sm font-semibold text-[#f7f5f0] backdrop-blur-md transition-colors duration-500 hover:text-[#0a0a0a]"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-[#a8dccf] transition-transform duration-500 ease-[var(--ease-soft)] group-hover:translate-y-0" />
                <span className="relative block overflow-hidden">
                  <span className="block transition-transform duration-500 ease-[var(--ease-soft)] group-hover:-translate-y-full">
                    {item.label}
                  </span>
                  <span className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-soft)] group-hover:translate-y-0">
                    {item.label}
                  </span>
                </span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="group hidden min-h-[44px] items-center gap-2.5 overflow-hidden rounded-full bg-[#0f5c5a] pr-4 pl-5 text-sm font-bold text-[#f7f5f0] transition-colors duration-300 hover:bg-[#a8dccf] hover:text-[#0a0a0a] sm:inline-flex"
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
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#a8dccf] px-3.5 text-[#0a0a0a] shadow-md transition-transform hover:scale-105"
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
              <img
                src="/logo/Teal Wellness Spine Figure.png"
                alt=""
                className="h-6 w-6 object-contain"
              />
            </span>
            <span className="display hidden sm:inline">{CLINIC_INFO.name}</span>
          </button>

          <div className="hidden items-center sm:flex">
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
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white sm:hidden"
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
                { id: "treatment", label: "Treatment" },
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
                    className="display block min-h-[56px] w-full text-left text-5xl font-extrabold tracking-tight transition-colors hover:text-[#0f5c5a] sm:text-7xl"
                  >
                    {link.label}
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
