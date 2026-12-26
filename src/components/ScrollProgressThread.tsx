"use client";

import { useEffect, useRef } from "react";

interface ScrollProgressThreadProps {
  visible: boolean;
  prefersReducedMotion: boolean;
}

/**
 * Subtle right-edge antique-gold scroll progress thread using GPU-only scaleY.
 */
export function ScrollProgressThread({
  visible,
  prefersReducedMotion,
}: ScrollProgressThreadProps) {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible || prefersReducedMotion) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const fill = fillRef.current;
      if (!fill) return;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      fill.style.transform = `scaleY(${Math.max(0.06, ratio)})`;
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [visible, prefersReducedMotion]);

  if (!visible || prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-2.5 top-1/2 z-30 flex -translate-y-1/2 flex-col items-center gap-1.5 sm:right-4"
    >
      <span className="h-1.5 w-1.5 rotate-45 border border-gold/80 bg-ivory" />
      <div className="relative h-24 w-px overflow-hidden rounded-full bg-gold/25 sm:h-32">
        <div
          ref={fillRef}
          className="h-full w-full origin-top bg-gradient-to-b from-gold via-mehendi to-gold"
          style={{ transform: "scaleY(0.06)" }}
        />
      </div>
      <span className="h-1 w-1 rounded-full bg-gold/75" />
    </div>
  );
}
