"use client";

import { useEffect, useRef } from "react";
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
 * Lightweight, mobile-friendly emerald envelope overlay.
 * Never wraps or clips `<main>` scrolling content and unmounts cleanly once open.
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
    const timerId = window.setTimeout(onFinish, 680);
    return () => window.clearTimeout(timerId);
  }, [phase, prefersReducedMotion, onFinish]);

  if (phase === "open") {
    return null;
  }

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
      <div className={styles.frame} />

      <div className={styles.intro}>
        <IndianLotusOrnament className="mx-auto w-40" />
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
              <linearGradient id="envelope-silk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1e5e49" />
                <stop offset="100%" stopColor="#083427" />
              </linearGradient>
            </defs>
            <path
              d="M2 2 H398 L212 138 Q200 147 188 138 Z"
              fill="url(#envelope-silk)"
              stroke="#dfb971"
              strokeWidth="2"
            />
          </svg>
        </span>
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
