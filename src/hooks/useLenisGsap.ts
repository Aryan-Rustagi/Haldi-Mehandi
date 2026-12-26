"use client";

import { useCallback, useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface UseLenisGsapOptions {
  enabled: boolean;
  prefersReducedMotion: boolean;
}

const CEREMONY_SUB_ANCHORS = new Set(["haldi", "mehendi", "dinner"]);

/**
 * Integrates Lenis inertial scrolling with GSAP ScrollTrigger on a unified RAF ticker.
 */
export function useLenisGsap({
  enabled,
  prefersReducedMotion,
}: UseLenisGsapOptions) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!enabled) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    if (prefersReducedMotion) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.15,
      wheelMultiplier: 0.9,
    });

    lenisRef.current = lenis;

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on("scroll", onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);

    return () => {
      window.clearTimeout(refreshId);
      gsap.ticker.remove(tick);
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled, prefersReducedMotion]);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      if (typeof window === "undefined") return;

      const offset =
        sectionId === "hero"
          ? 0
          : CEREMONY_SUB_ANCHORS.has(sectionId)
            ? -110
            : sectionId === "rsvp"
              ? -92
              : -76;
      const lenis = lenisRef.current;

      if (lenis && !prefersReducedMotion) {
        lenis.scrollTo(`#${sectionId}`, {
          offset,
          duration: 1.4,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
        return;
      }

      const target = document.getElementById(sectionId);
      if (!target) return;
      const top =
        target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    },
    [prefersReducedMotion]
  );

  return { scrollToSection };
}
