"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Mail,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import {
  CLINIC_INFO,
  PAIN_AREA_OPTIONS,
  type CareMode,
} from "@/data/clinic";

const PREFERRED_TIMES = [
  "Morning",
  "Afternoon",
  "Evening",
  `Flexible (${CLINIC_INFO.hours})`,
] as const;

export function ContactSection({
  selectedArea,
  selectedMode,
  onOpenPrivacy,
}: {
  selectedArea: string;
  selectedMode: CareMode | null;
  onOpenPrivacy: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredTime, setPreferredTime] = useState<string>(
    PREFERRED_TIMES[0]
  );
  const [areaOfPain, setAreaOfPain] = useState<string>(selectedArea || "Neck");
  const [careMode, setCareMode] = useState<CareMode>(selectedMode ?? "Clinic");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedArea) setAreaOfPain(selectedArea);
  }, [selectedArea]);

  useEffect(() => {
    if (selectedMode) setCareMode(selectedMode);
  }, [selectedMode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!phone.trim()) {
      setError("Please enter your phone or WhatsApp number.");
      return;
    }
    if (!consent) {
      setError(
        "Please tick the consent box so we can respond to your physiotherapy enquiry."
      );
      return;
    }

    const summary = [
      `Appointment Request — ${CLINIC_INFO.name}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Preferred time: ${preferredTime}`,
      `Area of pain: ${areaOfPain}`,
      `Preferred mode: ${careMode}`,
    ].join("\n");

    setSubmittedSummary(summary);
  };

  const handleCopy = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#0a0a0a] pt-10"
    >
      {/* Exact-seam curved notch dome top transition */}
      <div className="flex items-end" aria-hidden="true">
        <div className="h-12 flex-1 rounded-tl-[48px] bg-[#0f5c5a] md:h-16 md:rounded-tl-[72px]" />
        <svg
          viewBox="0 0 240 100"
          className="-mx-px h-24 w-[180px] shrink-0 md:h-32 md:w-[240px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0 100V50C50 50 70 0 120 0S190 50 240 50V100Z"
            fill="#0f5c5a"
          />
        </svg>
        <div className="h-12 flex-1 rounded-tr-[48px] bg-[#0f5c5a] md:h-16 md:rounded-tr-[72px]" />
      </div>

      <div className="bg-[#0f5c5a] px-5 pb-12 text-[#f7f5f0] md:px-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid items-stretch gap-10 pt-8 lg:grid-cols-12 lg:pt-12">
            {/* Left Column: Masked tilted headline reveal + Direct contact + Map */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              <div>
                <span className="inline-block rounded-full border border-[#a8dccf] px-4 py-1.5 text-sm font-semibold text-[#a8dccf]">
                  (05) contact
                </span>

                <h2
                  id="contact-heading"
                  className="display mt-6 text-[14vw] leading-[0.94] font-extrabold sm:text-[9vw] lg:text-[5.5vw]"
                >
                  <span className="block overflow-hidden pb-[0.12em]">
                    <motion.span
                      initial={
                        shouldReduceMotion
                          ? false
                          : { y: "110%", rotate: 4 }
                      }
                      whileInView={{ y: 0, rotate: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 1.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="block"
                    >
                      Let&apos;s get
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden pb-[0.14em]">
                    <motion.span
                      initial={
                        shouldReduceMotion
                          ? false
                          : { y: "110%", rotate: 4 }
                      }
                      whileInView={{ y: 0, rotate: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 1.05,
                        delay: 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="block"
                    >
                      <span className="inline-block rounded-full bg-[#a8dccf] px-[0.28em] pt-[0.04em] pb-[0.12em] leading-[0.9] text-[#0a0a0a]">
                        moving.
                      </span>
                    </motion.span>
                  </span>
                </h2>

                <div className="mt-8 space-y-2 text-base font-semibold">
                  <p className="text-[#a8dccf]">{CLINIC_INFO.address}</p>
                  <p className="text-[#f7f5f0]/80">
                    Hours: {CLINIC_INFO.hours} · {CLINIC_INFO.contactDetails}
                  </p>
                </div>

                {/* Direct WhatsApp & Call buttons */}
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      window.open(
                        `https://wa.me/?text=${encodeURIComponent(
                          `Hello ${CLINIC_INFO.name}, I would like to enquire about a physiotherapy session.`
                        )}`,
                        "_blank",
                        "noopener,noreferrer"
                      );
                    }}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#a8dccf] px-5 text-sm font-bold text-[#0a0a0a] transition-transform hover:scale-[1.02]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp {CLINIC_INFO.whatsapp}
                  </a>

                  <a
                    href={`tel:${CLINIC_INFO.phone}`}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#f7f5f0]/35 px-5 text-sm font-bold text-[#f7f5f0] transition-colors hover:bg-[#f7f5f0]/10"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call {CLINIC_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Clinic Map Card */}
              <div
                role="region"
                aria-label={`Map showing ${CLINIC_INFO.address}`}
                className="relative flex min-h-[210px] flex-col items-center justify-center overflow-hidden rounded-[28px] border border-[#a8dccf]/25 bg-[#0a4543] p-6 text-center"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 200"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
                >
                  <path
                    d="M0 45 H400 M0 110 H400 M0 165 H400 M75 0 V200 M195 0 V200 M315 0 V200"
                    stroke="#a8dccf"
                    strokeOpacity="0.2"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path
                    d="M25 180 Q140 95 210 105 T385 28"
                    stroke="#a8dccf"
                    strokeOpacity="0.45"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>

                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#a8dccf] text-[#0a0a0a] shadow-lg ring-8 ring-[#a8dccf]/25">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-3 rounded-full bg-[#0a0a0a]/85 px-4 py-1.5 text-xs font-bold text-[#f7f5f0]">
                    {CLINIC_INFO.name} · {CLINIC_INFO.address}
                  </p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(
                      CLINIC_INFO.address
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#f7f5f0] px-4 text-xs font-bold text-[#0a0a0a] transition-colors hover:bg-[#a8dccf]"
                  >
                    Open in Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Dark Form Card */}
            <motion.div
              initial={shouldReduceMotion ? false : { y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col justify-between rounded-[36px] bg-[#0a0a0a] p-6 text-[#f7f5f0] shadow-2xl md:p-10 lg:col-span-7"
            >
              {submittedSummary ? (
                <div className="flex min-h-[420px] flex-col justify-center gap-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-8 w-8 shrink-0 text-[#a8dccf]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="display text-3xl font-extrabold text-white">
                        Request ready to send.
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/70">
                        This static site has no database. Send your prepared
                        details directly via WhatsApp, email, or copy them below.
                      </p>
                    </div>
                  </div>

                  <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-[#141414] p-4 font-sans text-sm leading-relaxed whitespace-pre-wrap text-[#f7f5f0]">
                    {submittedSummary}
                  </pre>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(
                        submittedSummary
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#a8dccf] px-6 text-sm font-bold text-[#0a0a0a]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Open in WhatsApp
                    </a>
                    <a
                      href={`mailto:${encodeURIComponent(
                        CLINIC_INFO.email
                      )}?subject=${encodeURIComponent(
                        `Physiotherapy enquiry — ${areaOfPain}`
                      )}&body=${encodeURIComponent(submittedSummary)}`}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 px-6 text-sm font-bold text-white hover:border-[#a8dccf]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Send via Email
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-bold text-white hover:border-[#a8dccf]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#a8dccf]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy details
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="self-start text-sm font-semibold text-[#a8dccf] underline underline-offset-4"
                  >
                    Edit request details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <p className="text-sm font-medium text-white/55">
                      Session format
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(["Clinic", "Home", "Online"] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          aria-pressed={careMode === mode}
                          onClick={() => setCareMode(mode)}
                          className={`min-h-[44px] rounded-full border px-5 text-sm font-semibold transition-all duration-300 ${
                            careMode === mode
                              ? "border-[#a8dccf] bg-[#a8dccf] text-[#0a0a0a]"
                              : "border-white/20 text-white hover:border-[#a8dccf]"
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-white/75"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-2 min-h-[48px] w-full border-b-2 border-white/15 bg-transparent pb-2 text-lg text-white placeholder:text-white/35 focus:border-[#a8dccf] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-white/75"
                      >
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={CLINIC_INFO.phone}
                        className="mt-2 min-h-[48px] w-full border-b-2 border-white/15 bg-transparent pb-2 text-lg text-white placeholder:text-white/35 focus:border-[#a8dccf] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-time"
                        className="block text-sm font-semibold text-white/75"
                      >
                        Preferred time
                      </label>
                      <select
                        id="contact-time"
                        name="preferredTime"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="mt-2 min-h-[48px] w-full rounded-2xl border border-white/15 bg-[#141414] px-4 text-base text-white focus:border-[#a8dccf] focus:outline-none"
                      >
                        {PREFERRED_TIMES.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-area"
                        className="block text-sm font-semibold text-white/75"
                      >
                        Area of pain
                      </label>
                      <select
                        id="contact-area"
                        name="areaOfPain"
                        value={areaOfPain}
                        onChange={(e) => setAreaOfPain(e.target.value)}
                        className="mt-2 min-h-[48px] w-full rounded-2xl border border-white/15 bg-[#141414] px-4 text-base text-white focus:border-[#a8dccf] focus:outline-none"
                      >
                        {PAIN_AREA_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-[#141414] p-4">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-5 w-5 shrink-0 accent-[#a8dccf]"
                    />
                    <span className="text-sm leading-relaxed text-white/80">
                      I consent to {CLINIC_INFO.name} contacting me regarding
                      this physiotherapy enquiry. Read our{" "}
                      <button
                        type="button"
                        onClick={onOpenPrivacy}
                        className="font-semibold text-[#a8dccf] underline underline-offset-2"
                      >
                        Privacy Notice
                      </button>
                      .
                    </span>
                  </label>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-2xl border border-red-400/30 bg-red-950/60 px-4 py-3 text-sm font-semibold text-red-200"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="flex items-center gap-2 text-xs text-white/50">
                      <Clock className="h-3.5 w-3.5 text-[#a8dccf]" aria-hidden="true" />
                      Hours: {CLINIC_INFO.hours}
                    </p>
                    <button
                      type="submit"
                      className="group inline-flex min-h-[56px] items-center gap-3 rounded-full bg-[#0f5c5a] pr-6 pl-8 text-base font-bold text-[#f7f5f0] transition-colors duration-300 hover:bg-[#a8dccf] hover:text-[#0a0a0a]"
                    >
                      <span>Prepare request</span>
                      <ArrowRight
                        className="h-5 w-5 transition-transform duration-500 group-hover:-rotate-45"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
