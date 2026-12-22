"use client";
import { VenueLink } from "@/components/VenueLink";

import React, { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EVENT_CONFIG } from "@/constants/event";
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
  prefersReducedMotion: boolean;
  onExploreClick: () => void;
}

export function HeroSection({
  active,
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
      className="relative z-10 flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-3 pt-20 pb-22 text-ink sm:px-6"
    >
      {/* Sunlit Haldi halo behind the Jharokha arch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[45%] left-1/2 z-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(247,183,51,0.38)_0%,rgba(232,155,30,0.12)_42%,transparent_70%)] blur-2xl"
      />

      <div
        ref={frameRef}
        className="relative z-10 flex w-full max-w-[390px] flex-col items-center justify-between overflow-hidden px-9 pt-32 pb-9 text-center will-change-transform sm:max-w-lg sm:px-14 sm:pt-36 sm:pb-12"
      >
        {/* Gilded Jharokha arch that draws itself */}
        <svg
          viewBox="0 0 360 560"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full text-gold drop-shadow-[0_16px_45px_rgba(232,155,30,0.2)]"
        >
          <path className="arch-paper" d={ARCH_PATH} fill="rgba(255, 253, 247, 0.9)" />
          <path
            d={ARCH_PATH}
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d={INNER_ARCH_PATH}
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
        <div className="relative z-10 flex w-full flex-col items-center">
          <div>
            <IndianLotusOrnament className="h-9 w-40 text-gold" />
          </div>
          <h1 className="occasion-title" aria-label={EVENT_CONFIG.occasion}>
            <span>{haldi}</span>
            <span className="occasion-join">
              <i aria-hidden="true"><b>✦</b></i>
              &amp;
              <i aria-hidden="true"><b>✦</b></i>
            </span>
            <span>{mehendi}</span>
          </h1>
          <p
            className="mt-2 max-w-[270px] font-serif text-[1.2rem] italic leading-snug font-semibold text-ink-soft sm:max-w-sm"
          >
            {EVENT_CONFIG.familyLine}
          </p>
        </div>

        {/* Centerpiece Name: Saakshi (burnished gold) and Rustagi */}
        <h2 className="relative z-10 mt-4 mb-4 flex w-full max-w-full flex-col items-center font-serif leading-[1.0] font-bold text-ink">
          <span
            className="gold-foil-text block pb-1.5 text-[clamp(2.85rem,13vw,4.5rem)] tracking-[0.02em]"
          >
            {EVENT_CONFIG.bride.firstName}
          </span>
          <span className="mt-0.5 block overflow-hidden text-[clamp(1.55rem,7vw,2.4rem)] tracking-[0.1em] text-mehendi-deep uppercase">
            {EVENT_CONFIG.bride.lastName}
          </span>
        </h2>

        <div
          aria-hidden="true"
          className="relative z-10 h-px w-40 origin-center bg-gradient-to-r from-transparent via-gold to-transparent"
        />

        {/* Welcome copy */}
        <p
          className="relative z-10 mt-5 max-w-[285px] font-serif text-[1.22rem] leading-[1.42] font-semibold text-ink sm:max-w-sm sm:text-[1.28rem]"
        >
          {EVENT_CONFIG.hero.welcomeText}
        </p>

        {/* Date and venue */}
        <div
          className="relative z-10 mt-6 flex w-full flex-col items-center gap-1"
        >
          <p className="font-serif text-[clamp(1.6rem,7vw,2.2rem)] font-bold tracking-[0.06em] text-ink">
            {EVENT_CONFIG.date.display}
          </p>
          <p className="font-serif text-xl font-bold tracking-[0.04em] text-[#80470c]">
            {EVENT_CONFIG.date.timeHint}
          </p>
          <p className="mt-0.5 max-w-full font-serif text-lg font-semibold tracking-[0.04em] text-ink-soft">
            <VenueLink />
          </p>
        </div>

        {/* Decoupled scroll cue (GSAP fades wrapper, Framer Motion owns spring button) */}
        <div
          className="relative z-10 mt-6 flex w-full justify-center"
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
              animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
              className="block h-5 w-px bg-gradient-to-b from-mehendi to-transparent"
            />
          </motion.button>
        </div>
      </div>
    </section>
  );
}







