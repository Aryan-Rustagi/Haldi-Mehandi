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
 * Audio lifecycle:
 * - Attempts autoplay immediately on mount when unmuted
 * - Starts reliably inside the envelope tap or any first click/touch/key gesture
 * - Fades gently in via GSAP and persists mute state in localStorage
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

  const play = useCallback((fromUserGesture = true) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = false;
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
        if (fromUserGesture && audio.paused) {
          setPlayBlocked(true);
        }
      });
  }, []);

  const startMusic = useCallback(() => {
    if (startedRef.current || getStoredMutedSnapshot()) return;
    play(true);
  }, [play]);

  useEffect(() => {
    if (storedMuted) return;

    // Attempt immediate autoplay when browser policy allows it.
    if (!startedRef.current) {
      play(false);
    }

    const cleanup = () => {
      window.removeEventListener("touchend", onFirstGesture);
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
      play(true);
      if (startedRef.current) {
        cleanup();
      }
    };

    window.addEventListener("touchend", onFirstGesture, { passive: true });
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
      play(true);
    }
  }, [isMuted, play]);

  useEffect(() => () => {
    fade.current?.kill();
  }, []);

  return { audioRef, isMuted, startMusic, toggleMute };
}
