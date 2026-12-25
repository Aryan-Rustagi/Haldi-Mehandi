"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { EVENT_CONFIG } from "@/constants/event";

const { storageKey, targetVolume, fadeInDuration } = EVENT_CONFIG.audio;

const storageListeners = new Set<() => void>();

function subscribeMuteStore(listener: () => void) {
  storageListeners.add(listener);
  return () => {
    storageListeners.delete(listener);
  };
}

function getStoredMutedSnapshot() {
  try {
    return localStorage.getItem(storageKey) === "true";
  } catch {
    return false;
  }
}

function getServerMutedSnapshot() {
  return false;
}

function writeStoredMuted(muted: boolean) {
  try {
    localStorage.setItem(storageKey, String(muted));
  } catch {
    // Keep control functional even when storage is restricted.
  }
  storageListeners.forEach((listener) => listener());
}

/**
 * Lightweight audio lifecycle:
 * - Never blocks initial page load (`preload="none"` on `<audio>`)
 * - Can be started directly from the envelope tap gesture (`startMusic`)
 * - Falls back to first tap/click/key gesture if started without envelope tap
 * - Persists mute state in localStorage without synchronous effect setState
 */
export function useInvitationAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fade = useRef<gsap.core.Tween | null>(null);
  const startedRef = useRef(false);

  const storedMuted = useSyncExternalStore(
    subscribeMuteStore,
    getStoredMutedSnapshot,
    getServerMutedSnapshot
  );
  const [playBlocked, setPlayBlocked] = useState(false);

  const isMuted = storedMuted || playBlocked;

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = false;
    setPlayBlocked(false);
    fade.current?.kill();

    try {
      audio.volume = 0;
      fade.current = gsap.to(audio, {
        volume: targetVolume,
        duration: fadeInDuration,
        ease: "sine.inOut",
      });
    } catch {
      // Mobile browsers may lock HTMLAudioElement.volume to hardware buttons.
    }

    void audio
      .play()
      .then(() => {
        startedRef.current = true;
        setPlayBlocked(false);
      })
      .catch(() => {
        if (audio.paused) setPlayBlocked(true);
      });
  }, []);

  const startMusic = useCallback(() => {
    if (startedRef.current || getStoredMutedSnapshot()) return;
    play();
  }, [play]);

  useEffect(() => {
    if (storedMuted) return;

    const cleanup = () => {
      window.removeEventListener("click", onFirstGesture);
      window.removeEventListener("keydown", onFirstGesture);
    };

    const onFirstGesture = (event: Event) => {
      if (startedRef.current || getStoredMutedSnapshot()) {
        cleanup();
        return;
      }
      if (
        event.target instanceof Element &&
        event.target.closest('[aria-label*="music" i]')
      ) {
        return;
      }
      cleanup();
      play();
    };

    window.addEventListener("click", onFirstGesture, { passive: true });
    window.addEventListener("keydown", onFirstGesture, { passive: true });

    return cleanup;
  }, [storedMuted, play]);

  const toggleMute = useCallback(() => {
    const next = !isMuted;
    writeStoredMuted(next);
    if (next) {
      fade.current?.kill();
      audioRef.current?.pause();
    } else {
      play();
    }
  }, [isMuted, play]);

  useEffect(() => () => {
    fade.current?.kill();
  }, []);

  return { audioRef, isMuted, startMusic, toggleMute };
}
