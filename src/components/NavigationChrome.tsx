"use client";
import { VenueLink } from "@/components/VenueLink";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  EVENT_CONFIG,
  NAVIGATION_ANCHORS,
} from "@/constants/event";
import { HaldiMandala, RoyalCrestFrame } from "@/components/MandalaMotifs";
import {
  SILK_EASE,
  drawerBackdropVariants,
  drawerItemVariants,
  drawerListVariants,
} from "@/lib/motion";

interface NavigationChromeProps {
  isMuted: boolean | null;
  onToggleMute: () => void;
  onNavigate: (sectionId: string) => void;
  prefersReducedMotion: boolean;
}

export function NavigationChrome({
  isMuted,
  onToggleMute,
  onNavigate,
  prefersReducedMotion,
}: NavigationChromeProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const handleLinkClick = (sectionId: string) => {
    setDrawerOpen(false);
    window.setTimeout(() => {
      onNavigate(sectionId);
    }, 180);
  };

  return (
    <>
      {/* Sticky Top Bar */}
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: SILK_EASE }}
        className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 pt-[max(0.85rem,env(safe-area-inset-top))] sm:px-8 sm:pt-5"
      >
        <button
          type="button"
          onClick={() => onNavigate("hero")}
          aria-label="Scroll to top"
          className="pointer-events-auto relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold/65 bg-[#FFFDF7]/94 text-ink shadow-[0_6px_22px_rgba(30,24,18,0.12)] backdrop-blur-md transition-colors duration-500 hover:border-mehendi focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <RoyalCrestFrame className="h-9 w-9 text-gold" />
          <span className="absolute font-serif text-[11px] font-bold tracking-[0.04em] text-ink">
            {EVENT_CONFIG.bride.monogram}
          </span>
        </button>

        <div className="pointer-events-auto flex items-center gap-2.5">
          {isMuted !== null && (
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? "Unmute celebration audio" : "Mute celebration audio"}
            aria-pressed={isMuted}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold/65 bg-[#FFFDF7]/94 text-mehendi shadow-[0_6px_22px_rgba(30,24,18,0.12)] backdrop-blur-md transition-colors duration-500 hover:border-mehendi hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {isMuted ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-[18px] w-[18px]"
                aria-hidden="true"
              >
                <path
                  d="M11 5L6 9H3V15H6L11 19V5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 9.5L21 14.5M21 9.5L16 14.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-[18px] w-[18px]"
                aria-hidden="true"
              >
                <path
                  d="M11 5L6 9H3V15H6L11 19V5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15.5 8.75C16.6 9.7 17.25 10.8 17.25 12C17.25 13.2 16.6 14.3 15.5 15.25"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M18.3 6.4C20.05 7.9 21 9.85 21 12C21 14.15 20.05 16.1 18.3 17.6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
          )}

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full border border-gold/65 bg-[#FFFDF7]/94 px-5 text-[11px] font-bold tracking-[0.22em] text-ink uppercase shadow-[0_6px_22px_rgba(30,24,18,0.12)] backdrop-blur-md transition-colors duration-500 hover:border-mehendi hover:bg-haldi-soft/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span className="flex flex-col gap-1" aria-hidden="true">
              <span className="block h-[1.5px] w-3.5 bg-mehendi" />
              <span className="block h-[1.5px] w-2.5 bg-gold" />
            </span>
            <span>Menu</span>
          </button>
        </div>
      </motion.header>

      {/* Full-Screen Animated Menu Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.nav
            key="royal-menu-drawer"
            aria-label="Invitation sections"
            variants={prefersReducedMotion ? undefined : drawerBackdropVariants}
            initial={prefersReducedMotion ? { opacity: 0 } : "closed"}
            animate={prefersReducedMotion ? { opacity: 1 } : "open"}
            exit={prefersReducedMotion ? { opacity: 0 } : "closed"}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-ivory/97 px-6 py-6 text-ink backdrop-blur-xl sm:px-10 sm:py-8"
          >
            <div
              aria-hidden="true"
              className="paper-grain pointer-events-none fixed inset-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 flex items-center justify-center opacity-[0.09]"
            >
              <HaldiMandala className="animate-mandala-slow h-[380px] w-[380px] text-haldi" />
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative flex h-11 w-11 items-center justify-center text-gold">
                  <RoyalCrestFrame className="h-10 w-10" />
                  <span className="absolute font-serif text-[11px] font-bold tracking-[0.04em] text-ink">
                    {EVENT_CONFIG.bride.monogram}
                  </span>
                </div>
                <span className="text-[11px] font-bold tracking-[0.22em] text-mehendi uppercase">
                  {EVENT_CONFIG.date.display}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-gold/65 bg-[#FFFDF8]/92 px-5 text-[11px] font-bold tracking-[0.22em] text-ink uppercase transition-colors duration-500 hover:border-mehendi focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span>Close</span>
              </button>
            </div>

            <motion.ul
              variants={prefersReducedMotion ? undefined : drawerListVariants}
              initial={prefersReducedMotion ? undefined : "closed"}
              animate={prefersReducedMotion ? undefined : "open"}
              exit={prefersReducedMotion ? undefined : "closed"}
              className="relative z-10 my-auto flex flex-col items-center gap-1.5 py-6"
            >
              {NAVIGATION_ANCHORS.map((item) => (
                <motion.li
                  key={item.id}
                  variants={prefersReducedMotion ? undefined : drawerItemVariants}
                  className="w-full max-w-xs"
                >
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className="group flex min-h-[54px] w-full cursor-pointer flex-col items-center justify-center rounded-2xl px-4 py-2 text-center transition-colors duration-500 hover:bg-haldi-soft/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <span className="font-serif text-[1.85rem] font-bold tracking-[0.08em] text-ink transition-colors duration-500 group-hover:text-mehendi sm:text-3xl">
                      {item.label}
                    </span>
                    <span className="mt-0.5 text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
                      {item.subtitle}
                    </span>
                  </button>
                </motion.li>
              ))}
            </motion.ul>

            <div className="relative z-10 border-t border-gold/30 pt-5 text-center">
              <p className="font-serif text-lg font-bold tracking-[0.1em] text-ink">
                {EVENT_CONFIG.bride.fullName}
              </p>
              <p className="mt-1 text-[10.5px] font-semibold tracking-[0.2em] text-ink-soft uppercase">
                <VenueLink compact />
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

    </>
  );
}








