"use client";

import { useEffect, useRef } from "react";
import Image, { getImageProps } from "next/image";
import { EVENT_CONFIG } from "@/constants/event";
import { IndianLotusOrnament, MehendiMandala } from "./MandalaMotifs";
import styles from "./Stationery.module.css";

export function Petals() {
  return (
    <div className={styles.petals} aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `${-i * 2.73}s`,
            animationDuration: `${11 + (i % 7)}s`,
            width: `${6 + (i % 5)}px`,
          }}
        />
      ))}
    </div>
  );
}

interface EnvelopeProps {
  phase: "sealed" | "opening" | "open";
  prefersReducedMotion: boolean;
  onOpen: () => void;
  onFinish: () => void;
}

/**
 * Lightweight, mobile-friendly couture stationery envelope overlay backed by
 * art-directed Gemini photography. Never wraps `<main>` and unmounts on open.
 */
export function Envelope({
  phase,
  prefersReducedMotion,
  onOpen,
  onFinish,
}: EnvelopeProps) {
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    if (phase !== "opening") return;
    if (prefersReducedMotion) {
      onFinish();
      return;
    }
    const timerId = window.setTimeout(onFinish, 780);
    return () => window.clearTimeout(timerId);
  }, [phase, prefersReducedMotion, onFinish]);

  if (phase === "open") {
    return null;
  }

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    alt: "",
    src: "/images/opening-cover.jpg",
    width: 1344,
    height: 756,
    quality: 75,
    sizes: "100vw",
    priority: true,
  });

  const {
    props: { srcSet: mobileSrcSet, ...mobileImgProps },
  } = getImageProps({
    alt: "",
    src: "/images/opening-cover-mobile.jpg",
    width: 756,
    height: 1344,
    quality: 75,
    sizes: "100vw",
    priority: true,
  });

  return (
    <div
      className={styles.cover}
      data-phase={phase}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation envelope"
      onTouchStart={(e) => {
        touchStartYRef.current = e.touches[0]?.clientY ?? null;
      }}
      onTouchMove={(e) => {
        if (phase !== "sealed" || touchStartYRef.current === null) return;
        const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
        if (touchStartYRef.current - currentY > 24) {
          touchStartYRef.current = null;
          onOpen();
        }
      }}
      onTouchEnd={(e) => {
        if (phase !== "sealed" || touchStartYRef.current === null) return;
        const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
        const delta = touchStartYRef.current - endY;
        touchStartYRef.current = null;
        if (delta > 24) {
          onOpen();
        }
      }}
      onWheel={(e) => {
        if (phase === "sealed" && e.deltaY > 10) {
          onOpen();
        }
      }}
    >
      <picture className={styles.coverPicture}>
        <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
        <source srcSet={mobileSrcSet} />
        <img {...mobileImgProps} alt="" className={styles.coverPhoto} />
      </picture>

      <div className={styles.coverScrim} aria-hidden="true" />

      <div className={styles.intro}>
        <IndianLotusOrnament className="mx-auto w-36 text-[#e4bf74] opacity-90" />
        <p className={styles.caption}>An invitation from {EVENT_CONFIG.familyLine}</p>
        <h1>
          Haldi <em>&amp;</em> Mehendi
        </h1>
      </div>

      <button
        type="button"
        className={styles.envelopeButton}
        onClick={onOpen}
        disabled={phase === "opening"}
        aria-label="Tap to open the invitation"
      >
        <span className={styles.back} />
        <span className={styles.peekCard} aria-hidden="true">
          <span className={styles.peekTitle}>{EVENT_CONFIG.bride.fullName}</span>
          <span className={styles.peekSub}>{EVENT_CONFIG.date.display}</span>
        </span>
        <span className={styles.pocket} />
        <span className={styles.flap} aria-hidden="true">
          <svg viewBox="0 0 400 150" preserveAspectRatio="none">
            <defs>
              <linearGradient id="envelope-cotton" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fdf8ec" />
                <stop offset="65%" stopColor="#f1e4c9" />
                <stop offset="100%" stopColor="#e3d0a7" />
              </linearGradient>
            </defs>
            <path
              d="M2 2 H398 L212 138 Q200 147 188 138 Z"
              fill="url(#envelope-cotton)"
              stroke="#c29c59"
              strokeOpacity="0.62"
              strokeWidth="1.5"
            />
          </svg>
        </span>
        <span className={styles.ribbon} aria-hidden="true" />
        <span className={styles.seal} aria-hidden="true">
          <span>{EVENT_CONFIG.bride.monogram}</span>
        </span>
      </button>

      <button
        type="button"
        className={styles.hintButton}
        onClick={onOpen}
        disabled={phase === "opening"}
        aria-label="Open invitation"
      >
        <p className={styles.caption}>Tap seal to open</p>
        <p>{EVENT_CONFIG.date.display}</p>
      </button>
    </div>
  );
}

export function Farewell() {
  return (
    <footer className={styles.farewell}>
      <Image
        src="/images/farewell-courtyard.jpg"
        alt=""
        fill
        loading="lazy"
        sizes="100vw"
        quality={75}
        className={styles.farewellPhoto}
      />
      <div className={styles.farewellScrim} aria-hidden="true" />
      <div className={styles.frame} />
      <MehendiMandala className={styles.halo} />
      <div className={styles.message}>
        <IndianLotusOrnament className="mx-auto w-48" />
        <p>With Love,</p>
        <h2>{EVENT_CONFIG.familyLine}</h2>
        <IndianLotusOrnament className="mx-auto w-48 rotate-180" />
      </div>
    </footer>
  );
}
