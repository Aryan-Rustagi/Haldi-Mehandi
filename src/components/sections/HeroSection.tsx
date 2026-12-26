"use client";
import { VenueLink } from "@/components/VenueLink";

import React, { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CELEBRATION_EVENTS, EVENT_CONFIG } from "@/constants/event";
import {
  HaldiMandala,
  IndianLotusOrnament,
} from "@/components/MandalaMotifs";

gsap.registerPlugin(ScrollTrigger);

const ARCH_PATH =
  "M16,548 L16,178 C16,132 52,122 68,98 C84,74 108,56 138,45 C162,36 172,18 180,10 C188,18 198,36 222,45 C252,56 276,74 292,98 C308,122 344,132 344,178 L344,548 Z";

const INNER_ARCH_PATH =
  "M24,540 L24,182 C24,140 56,130 72,106 C88,82 112,64 140,54 C164,45 173,29 180,21 C187,29 196,45 220,54 C248,64 272,82 288,106 C304,130 336,140 336,182 L336,540 Z";

interface HeroSectionProps {
  active: boolean;
  revealed: boolean;
  prefersReducedMotion: boolean;
  onExploreClick: () => void;
}

export function HeroSection({
  active,
  revealed,
  prefersReducedMotion,
  onExploreClick,
}: HeroSectionProps) {
  const [haldi, mehendi] = EVENT_CONFIG.occasion.split(" & ");
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !active || prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { opacity: 1, y: 0 },
          {
            opacity: 0,
            y: -42,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "80% top",
              scrub: 0.85,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, [active, prefersReducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-revealed={revealed ? "true" : "false"}
      className="relative z-10 flex min-h-[100svh] w-full flex-col items-center justify-center overflow-x-clip px-3 pt-12 pb-6 text-ink sm:px-6 sm:pt-20 sm:pb-16"
    >
      {/* Sunlit Haldi halo behind the Jharokha arch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[45%] left-1/2 z-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(247,183,51,0.34)_0%,rgba(232,155,30,0.1)_42%,transparent_70%)] md:blur-2xl"
      />

      <div
        ref={frameRef}
        className="relative z-10 flex w-full max-w-[390px] flex-col items-center justify-between overflow-x-clip px-6 pt-18 pb-7 text-center sm:max-w-lg sm:px-14 sm:pt-32 sm:pb-12"
      >
        {/* Gilded Jharokha arch that draws itself */}
        <svg
          viewBox="0 0 360 560"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full text-gold md:drop-shadow-[0_16px_45px_rgba(232,155,30,0.2)]"
        >
          <path className="arch-paper" d={ARCH_PATH} fill="rgba(255, 253, 247, 0.92)" />
          <path
            className="hero-arch-stroke"
            d={ARCH_PATH}
            pathLength={100}
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            className="hero-arch-inner"
            d={INNER_ARCH_PATH}
            pathLength={100}
            stroke="#0F5C38"
            strokeWidth="0.8"
            opacity="0.5"
          />
        </svg>

        {/* Slowly turning mandala inside the arch */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center text-haldi/[0.13]"
        >
          <HaldiMandala className="animate-mandala-slow h-72 w-72 sm:h-84 sm:w-84" />
        </div>

        {/* Crest and family lead */}
        <div className="hero-stagger hero-stagger-1 relative z-10 flex w-full flex-col items-center">
          <div>
            <IndianLotusOrnament className="h-9 w-40 text-gold" />
          </div>
          <p className="invitation-host">
            <strong>{EVENT_CONFIG.familyLine}</strong>
            <span>warmly invites you to the</span>
          </p>
          <h1 className="occasion-title" aria-label={EVENT_CONFIG.occasion}>
            <span>{haldi}</span>
            <span className="occasion-join">
              <i aria-hidden="true"><b>✦</b></i>
              &amp;
              <i aria-hidden="true"><b>✦</b></i>
            </span>
            <span>{mehendi}</span>
          </h1>
          <p className="invitation-bridge">ceremonies of</p>
        </div>

        <h2 className="invitation-name hero-stagger hero-stagger-2">
          <span>{EVENT_CONFIG.bride.firstName}</span>{" "}
          <span>{EVENT_CONFIG.bride.lastName}</span>
        </h2>

        <div
          aria-hidden="true"
          className="hero-stagger hero-stagger-3 relative z-10 h-px w-40 origin-center bg-gradient-to-r from-transparent via-gold to-transparent"
        />

        {/* Date and venue */}
        <div
          className="hero-stagger hero-stagger-3 relative z-10 mt-4 flex w-full flex-col items-center gap-1 sm:mt-6"
        >
          <p className="font-serif text-[clamp(1.6rem,7vw,2.2rem)] font-semibold tracking-[0.015em] text-ink">
            {EVENT_CONFIG.date.display}
          </p>
          <dl className="invitation-times">
            {CELEBRATION_EVENTS.map(({ id, name, time }) => (
              <div key={id}>
                <dt>{name}</dt>
                <dd>{time}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-0.5 max-w-full font-serif text-lg font-semibold tracking-[0.04em] text-ink-soft">
            <VenueLink />
          </p>
        </div>

        {/* Decoupled scroll cue (GSAP fades wrapper, Framer Motion owns spring button) */}
        <div
          className="hero-stagger hero-stagger-4 relative z-10 mt-4 flex w-full justify-center sm:mt-6"
        >
          <motion.button
            type="button"
            onClick={onExploreClick}
            aria-label="Scroll to celebrations"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="flex min-h-[44px] cursor-pointer flex-col items-center justify-center gap-2 px-4 font-serif text-[0.95rem] font-bold tracking-[0.12em] text-mehendi transition-colors duration-500 hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span>Scroll for schedule</span>
            <motion.span
              aria-hidden="true"
              animate={active && !prefersReducedMotion ? { y: [0, 6, 0] } : undefined}
              transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
              className="block h-5 w-px bg-gradient-to-b from-mehendi to-transparent"
            />
          </motion.button>
        </div>
      </div>
    </section>
  );
}









