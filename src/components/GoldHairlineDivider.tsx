"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface GoldHairlineDividerProps {
  prefersReducedMotion: boolean;
  className?: string;
}

/**
 * Thin antique-gold hairline SVG with a central palace diamond ornament
 * whose stroke-dashoffset draws across the screen scrubbed by scroll.
 */
export function GoldHairlineDivider({
  prefersReducedMotion,
  className = "",
}: GoldHairlineDividerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const jewelRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    const jewel = jewelRef.current;
    if (!container || !line || !jewel) return;

    const length = line.getTotalLength();

    if (prefersReducedMotion) {
      gsap.set(line, { strokeDasharray: length, strokeDashoffset: 0 });
      gsap.set(jewel, { opacity: 1, scale: 1, transformOrigin: "center" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(line, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });
      gsap.set(jewel, {
        opacity: 0,
        scale: 0.65,
        transformOrigin: "600px 20px",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 92%",
          end: "top 48%",
          scrub: 0.75,
        },
      });

      tl.to(line, {
        strokeDashoffset: 0,
        ease: "none",
        duration: 1,
      }).to(
        jewel,
        {
          opacity: 1,
          scale: 1,
          ease: "power2.out",
          duration: 0.35,
        },
        0.38
      );
    }, container);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none relative z-10 flex w-full items-center justify-center overflow-hidden py-2 ${className}`}
    >
      <svg
        viewBox="0 0 1200 40"
        fill="none"
        preserveAspectRatio="none"
        className="h-9 w-full max-w-4xl text-gold"
      >
        <path
          ref={lineRef}
          d="M 40 20 L 570 20 M 630 20 L 1160 20"
          stroke="currentColor"
          strokeWidth="1.05"
          strokeLinecap="round"
          opacity="0.65"
        />
        <g ref={jewelRef}>
          <path
            d="M 600 9 L 611 20 L 600 31 L 589 20 Z"
            stroke="currentColor"
            strokeWidth="1"
            fill="#FBF6EB"
          />
          <circle cx="600" cy="20" r="2.2" fill="currentColor" />
          <circle cx="578" cy="20" r="1.2" fill="currentColor" opacity="0.7" />
          <circle cx="622" cy="20" r="1.2" fill="currentColor" opacity="0.7" />
        </g>
      </svg>
    </div>
  );
}
