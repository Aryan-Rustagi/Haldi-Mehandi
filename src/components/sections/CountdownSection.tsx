"use client";


import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { EVENT_CONFIG } from "@/constants/event";
import {
  IndianLotusOrnament,
  MehendiMandala,
} from "@/components/MandalaMotifs";
import { SILK_EASE, eventCardVariants } from "@/lib/motion";
import { CalendarButton } from "@/components/CalendarButton";

interface CountdownValues {
  days: string;
  hours: string;
  mins: string;
  secs: string;
}

function calculateCountdown(targetIso: string): CountdownValues {
  const targetTime = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, targetTime - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    mins: String(mins).padStart(2, "0"),
    secs: String(secs).padStart(2, "0"),
  };
}

interface CountdownSectionProps {
  prefersReducedMotion: boolean;
}


export function CountdownSection({ prefersReducedMotion }: CountdownSectionProps) {
  const [countdown, setCountdown] = useState<CountdownValues | null>(null);

  useEffect(() => {
    const update = () => {
      setCountdown(calculateCountdown(EVENT_CONFIG.date.countdownTargetIso));
    };
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: "Days", value: countdown?.days ?? "--" },
    { label: "Hours", value: countdown?.hours ?? "--" },
    { label: "Mins", value: countdown?.mins ?? "--" },
    { label: "Secs", value: countdown?.secs ?? "--" },
  ];

  return (
    <section
      id="countdown"
      className="relative z-10 flex w-full flex-col items-center justify-center px-3 pt-8 pb-28 text-ink sm:px-6 sm:pt-12"
    >
      <motion.div
        variants={prefersReducedMotion ? undefined : eventCardVariants}
        initial={prefersReducedMotion ? false : "hidden"}
        whileInView={prefersReducedMotion ? undefined : "visible"}
        viewport={{ once: true, amount: "some" }}
        className="relative w-full max-w-[396px] overflow-hidden rounded-[32px] border-[1.5px] border-gold/55 bg-[#FFFDF8]/94 px-6 py-10 text-center shadow-[0_28px_85px_rgba(30,24,18,0.12)] backdrop-blur-xl sm:px-12 sm:py-12 md:max-w-2xl"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[24px] border border-mehendi/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center text-mehendi/[0.08]"
        >
          <MehendiMandala className="animate-mandala-slow h-76 w-76 sm:h-92 sm:w-92" />
        </div>

        <div className="relative z-10 flex w-full flex-col items-center">
          <IndianLotusOrnament className="h-8 w-36 text-gold" />

          <p className="mt-3.5 text-[11px] font-bold tracking-[0.22em] text-mehendi uppercase">
            Countdown to {EVENT_CONFIG.date.display}
          </p>

          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.85, ease: SILK_EASE }}
            className="haldi-mehendi-title mt-2 max-w-full font-serif text-[clamp(2rem,8.5vw,2.85rem)] leading-[1.08] font-bold tracking-[0.01em]"
          >
            Until we celebrate
          </motion.h2>

          <p className="mx-auto mt-3 max-w-[300px] font-serif text-[1.1rem] leading-[1.5] font-semibold text-ink/90 sm:max-w-md sm:text-lg">
            We look forward to celebrating with you.
          </p>

          {/* Bold Gold Numerals Countdown */}
          <div
            className="mx-auto mt-7 grid w-full max-w-sm grid-cols-4 gap-2 sm:gap-3.5"
            aria-label="Countdown to 21st January"
          >
            {units.map((unit, idx) => (
              <motion.div
                key={unit.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.94 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.8,
                  delay: idx * 0.08,
                  ease: SILK_EASE,
                }}
                className="flex flex-col items-center justify-center rounded-2xl border border-gold/45 bg-[linear-gradient(180deg,rgba(251,229,166,0.42)_0%,rgba(245,233,206,0.65)_100%)] px-1 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
              >
                <span className="font-serif text-[clamp(1.55rem,6.5vw,2.3rem)] leading-none font-bold tracking-[0.03em] text-[#80500d] tabular-nums">
                  {unit.value}
                </span>
                <span className="mt-2 text-[9px] font-bold tracking-[0.16em] text-ink-soft uppercase">
                  {unit.label}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 flex w-full justify-center">
            <CalendarButton />
          </div>

          <div
            id="rsvp"
            className="mt-8 w-full scroll-mt-24 border-t border-gold/30 pt-7"
          >
            <p className="text-[11px] font-bold tracking-[0.22em] text-mehendi uppercase">
              {EVENT_CONFIG.rsvp.heading}
            </p>
            <p className="mx-auto mt-2 max-w-[300px] font-serif text-[1.08rem] leading-[1.45] font-semibold text-ink/90 sm:max-w-md sm:text-lg">
              {EVENT_CONFIG.rsvp.note}
            </p>

            <div className="mx-auto mt-5 grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-2">
              {EVENT_CONFIG.rsvp.contacts.map((contact) => (
                <div
                  key={contact.id}
                  className="flex flex-col items-center rounded-2xl border border-gold/45 bg-[linear-gradient(180deg,rgba(255,253,247,0.95)_0%,rgba(248,238,214,0.68)_100%)] px-3.5 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
                >
                  <p className="font-serif text-[1.15rem] font-bold tracking-[0.03em] text-ink tabular-nums">
                    {contact.displayPhone}
                  </p>
                  <div className="mt-3 grid w-full grid-cols-2 gap-2">
                    <a
                      href={`tel:${contact.tel}`}
                      aria-label={`Call ${contact.displayPhone} to RSVP`}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-gold/60 bg-[#FFFDF8] px-3 text-[11px] font-bold tracking-[0.14em] text-[#7c4d0f] uppercase transition-colors duration-300 hover:border-mehendi hover:text-mehendi focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      Call
                    </a>
                    <a
                      href={contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`RSVP on WhatsApp to ${contact.displayPhone}`}
                      className="gold-sheen-btn inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#ad7626] bg-[linear-gradient(135deg,#185641,#063427)] px-3 text-[11px] font-bold tracking-[0.12em] text-[#fff7df] uppercase shadow-[0_4px_12px_rgba(6,52,39,0.22)] transition-colors duration-300 hover:bg-[#1e684e] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </motion.div>


    </section>
  );
}




