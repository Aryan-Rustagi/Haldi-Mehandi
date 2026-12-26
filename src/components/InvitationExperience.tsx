"use client";

import { useCallback, useEffect, useState } from "react";
import { Envelope, Farewell, Petals } from "./Stationery";
import { useMobileLayout } from "@/hooks/useMobileLayout";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useInvitationAudio } from "@/hooks/useInvitationAudio";
import { useLenisGsap } from "@/hooks/useLenisGsap";
import { PalaceBackdrop } from "@/components/PalaceBackdrop";
import { NavigationChrome } from "@/components/NavigationChrome";
import { GoldHairlineDivider } from "@/components/GoldHairlineDivider";
import { ScrollProgressThread } from "@/components/ScrollProgressThread";
import { HeroSection } from "@/components/sections/HeroSection";
import { CelebrationsSection } from "@/components/sections/CelebrationsSection";
import { CountdownSection } from "@/components/sections/CountdownSection";

interface InvitationExperienceProps {
  audioSrc: string | null;
}

function requestAppFullscreen() {
  if (typeof document === "undefined" || document.fullscreenElement) return;
  const root = document.documentElement as HTMLElement & {
    webkitRequestFullscreen?: () => Promise<void> | void;
  };
  try {
    if (typeof root.requestFullscreen === "function") {
      void root.requestFullscreen({ navigationUI: "hide" }).catch(() => {});
    } else if (typeof root.webkitRequestFullscreen === "function") {
      void Promise.resolve(root.webkitRequestFullscreen()).catch(() => {});
    }
  } catch {
    // Some mobile browsers (such as iOS Safari) disallow programmatic fullscreen on <html>.
  }
}

export function InvitationExperience({ audioSrc }: InvitationExperienceProps) {
  const prefersReducedMotion = useReducedMotion();
  const mobile = useMobileLayout();
  const [phase, setPhase] = useState<"sealed" | "opening" | "open">("sealed");
  const { audioRef, isMuted, startMusic, toggleMute } = useInvitationAudio();
  const { scrollToSection } = useLenisGsap({
    enabled: phase === "open" && !mobile,
    prefersReducedMotion,
  });

  useEffect(() => {
    const html = document.documentElement;
    if (phase === "sealed") {
      html.dataset.sealed = "true";
    } else {
      delete html.dataset.sealed;
    }
    return () => {
      delete html.dataset.sealed;
    };
  }, [phase]);

  const openInvitation = useCallback(() => {
    if (audioSrc) startMusic();
    requestAppFullscreen();
    setPhase((prev) => {
      if (prev !== "sealed") return prev;
      return prefersReducedMotion ? "open" : "opening";
    });
  }, [audioSrc, startMusic, prefersReducedMotion]);

  const finishOpening = useCallback(() => {
    setPhase("open");
  }, []);

  return (
    <div className="relative min-h-[100dvh] w-full bg-ivory">
      {audioSrc && (
        <audio
          ref={audioRef}
          src={audioSrc}
          loop
          preload="auto"
          autoPlay
          playsInline
        />
      )}

      <Envelope
        phase={phase}
        prefersReducedMotion={prefersReducedMotion}
        onOpen={openInvitation}
        onFinish={finishOpening}
      />

      <Petals />
      <PalaceBackdrop prefersReducedMotion={mobile || prefersReducedMotion} />

      {phase === "open" && (
        <NavigationChrome
          isMuted={audioSrc ? isMuted : null}
          onToggleMute={toggleMute}
          onNavigate={scrollToSection}
          prefersReducedMotion={prefersReducedMotion}
        />
      )}

      <ScrollProgressThread
        visible={phase === "open"}
        prefersReducedMotion={prefersReducedMotion}
      />

      <main className="relative z-10" inert={phase === "sealed"}>
        <HeroSection
          active={phase === "open" && !mobile}
          revealed={phase === "open"}
          prefersReducedMotion={mobile || prefersReducedMotion}
          onExploreClick={() => scrollToSection("celebrations")}
        />

        <GoldHairlineDivider prefersReducedMotion={mobile || prefersReducedMotion} />

        <CelebrationsSection prefersReducedMotion={mobile || prefersReducedMotion} />

        <GoldHairlineDivider prefersReducedMotion={mobile || prefersReducedMotion} />

        <CountdownSection prefersReducedMotion={mobile || prefersReducedMotion} />
        <Farewell />
      </main>
    </div>
  );
}
