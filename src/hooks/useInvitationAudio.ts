"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { EVENT_CONFIG } from "@/constants/event";

const { storageKey, targetVolume, fadeInDuration } = EVENT_CONFIG.audio;

export function useInvitationAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fade = useRef<gsap.core.Tween | null>(null);
  const [isMuted, setMuted] = useState(false);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = false;
    setMuted(false);
    fade.current?.kill();
    try {
      audio.volume = 0;
      fade.current = gsap.to(audio, {
        volume: targetVolume, duration: fadeInDuration, ease: "sine.inOut",
      });
    } catch {
      // Some phones only allow hardware volume control.
    }
    void audio.play().catch(() => {
      if (audio.paused) setMuted(true);
    });
  }, []);

  function startMusic() {
    try {
      if (localStorage.getItem(storageKey) === "true") {
        setMuted(true);
        return;
      }
    } catch { /* Private browsing can disable storage. */ }
    play();
  }

  function toggleMute() {
    const next = !isMuted;
    try {
      localStorage.setItem(storageKey, String(next));
    } catch { /* Keep the control usable without storage. */ }
    if (next) {
      fade.current?.kill();
      audioRef.current?.pause();
      setMuted(true);
    } else {
      play();
    }
  }

  useEffect(() => () => { fade.current?.kill(); }, []);
  return { audioRef, isMuted, startMusic, toggleMute };
}
