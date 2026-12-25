"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroCanvas } from "@/components/three/HeroCanvas";

gsap.registerPlugin(ScrollTrigger);

interface PalaceBackdropProps {
  prefersReducedMotion: boolean;
}

/**
 * Single sunlit Haldi marigold & Rajasthani sandstone courtyard backdrop
 * shared across the entire scroll narrative, softly fading into serene ivory
 * as the guest scrolls down.
 */
export function PalaceBackdrop({ prefersReducedMotion }: PalaceBackdropProps) {
  const imageLayerRef = useRef<HTMLDivElement>(null);
  const veilLayerRef = useRef<HTMLDivElement>(null);
  const threeLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const imageLayer = imageLayerRef.current;
    const veilLayer = veilLayerRef.current;
    const threeLayer = threeLayerRef.current;
    const heroEl = document.getElementById("hero");
    if (!imageLayer || !veilLayer || !threeLayer || !heroEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        threeLayer,
        { opacity: 1, scale: 1 },
        {
          opacity: 0.45,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: heroEl,
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
          },
        }
      );

      gsap.fromTo(
        imageLayer,
        { opacity: 0.5, scale: 1 },
        {
          opacity: 0.24,
          scale: 1.07,
          ease: "none",
          scrollTrigger: {
            trigger: heroEl,
            start: "top top",
            end: "bottom top",
            scrub: 1.0,
          },
        }
      );

      gsap.fromTo(
        veilLayer,
        { opacity: 0.52 },
        {
          opacity: 0.78,
          ease: "none",
          scrollTrigger: {
            trigger: heroEl,
            start: "top top",
            end: "bottom top",
            scrub: 1.0,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ivory"
    >
      {/* Real Sunlit Rajasthani Marigold Courtyard Backdrop */}
      <div
        ref={imageLayerRef}
        className={`absolute inset-0 origin-center opacity-50 ${prefersReducedMotion ? "" : "will-change-transform"}`}
      >
        <Image
          src="/images/courtyard-haldi.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={75}
          className="object-cover object-center md:brightness-[1.08] md:contrast-[0.92] md:saturate-[0.95]"
        />
      </div>

      {/* Warm Sunlit Ivory & Mehendi-Gold Softening Veil */}
      <div
        ref={veilLayerRef}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,253,247,0.62)_0%,rgba(251,245,230,0.8)_62%,#FFFDF7_100%)] opacity-55"
      />

      {/* Lazy-loaded 3D Sunlit Gold & Emerald Shimmer Sparks */}
      <div
        ref={threeLayerRef}
        className={`absolute inset-0 origin-center ${prefersReducedMotion ? "" : "will-change-transform"}`}
      >
        {!prefersReducedMotion && <HeroCanvas prefersReducedMotion={false} />}
      </div>

      <div className="paper-grain absolute inset-0" />
    </div>
  );
}

