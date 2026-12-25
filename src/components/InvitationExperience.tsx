"use client";

import { useCallback, useState } from "react";
import { Envelope, Farewell, Petals } from "./Stationery";
import { useMobileLayout } from "@/hooks/useMobileLayout";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useInvitationAudio } from "@/hooks/useInvitationAudio";
import { useLenisGsap } from "@/hooks/useLenisGsap";
import { PalaceBackdrop } from "@/components/PalaceBackdrop";
import { NavigationChrome } from "@/components/NavigationChrome";
import { GoldHairlineDivider } from "@/components/GoldHairlineDivider";
import { HeroSection } from "@/components/sections/HeroSection";
import { CelebrationsSection } from "@/components/sections/CelebrationsSection";
import { CountdownSection } from "@/components/sections/CountdownSection";

interface InvitationExperienceProps {
  audioSrc: string | null;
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

  const openInvitation = useCallback(() => {
    if (audioSrc) startMusic();
    setPhase((prev) => {
      if (prev !== "sealed") return prev;
      return prefersReducedMotion ? "open" : "opening";
    });
  }, [audioSrc, startMusic, prefersReducedMotion]);

  const finishOpening = useCallback(() => {
    setPhase("open");
  }, []);

  return (
    <div className="relative min-h-[100svh] w-full bg-ivory">
      {audioSrc && <audio ref={audioRef} src={audioSrc} loop preload="none" />}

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

      <main className="relative z-10" inert={phase === "sealed"}>
        <HeroSection
          active={phase === "open" && !mobile}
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
