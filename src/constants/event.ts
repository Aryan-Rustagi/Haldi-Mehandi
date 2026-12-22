/**
 * Central Event Configuration
 * ---------------------------------------------------------------------------
 * Edit the values in this file to personalize the celebration details,
 * venue, times, and background soundtrack.
 */

export type EventThemeId = "haldi" | "mehendi" | "dinner";

export interface CelebrationEvent {
  id: EventThemeId;
  chapter: string;
  name: string;
  time: string;
  venue: string;
  mapsUrl: string;
  description: string;
}

export interface NavigationAnchor {
  id: string;
  label: string;
  subtitle: string;
}

export const EVENT_CONFIG = {
  occasion: "Haldi & Mehendi",
  familyLine: "The Rustagi Family invites you to celebrate",
  bride: {
    firstName: "Saakshi",
    lastName: "Rustagi",
    fullName: "Saakshi Rustagi",
    monogram: "SR",
  },
  hero: {
    welcomeText:
      "Join our family for an afternoon of sunlit haldi, fresh mehendi, folk melodies, and dinner together.",
  },
  date: {
    display: "21 January 2027",
    timeHint: "2:00 PM Onwards",
    /** ISO-8601 target timestamp used by the live countdown timer */
    countdownTargetIso: "2027-01-21T14:00:00+05:30",
  },
  venue: {
    name: "Shikshak Sadan",
    address: "DDA Market, Block B, Surajmal Vihar, New Delhi 110092",
    /** Replace with your exact Google Maps share URL or place query */
    mapsUrl: "https://maps.app.goo.gl/qMaf8NdduqdicNW5A",
  },
  audio: {
    filenames: ["nachde-ne-saare.mp3", "nachde-ne-saare.m4a"],
    targetVolume: 0.48,
    fadeInDuration: 2,
    storageKey: "saakshi-haldi-mehendi-audio-muted",
  },
  celebrations: {
    heading: "Celebrations",
    subtitle: "21 January 2027",
  },

} as const;

export const CELEBRATION_EVENTS: readonly CelebrationEvent[] = [
  {
    id: "haldi",
    chapter: "01",
    name: "Haldi",
    time: "2:00 PM",
    venue: EVENT_CONFIG.venue.name,
    mapsUrl: EVENT_CONFIG.venue.mapsUrl,
    description:
      "Sunlit turmeric blessings, marigold showers, dhol beats, and warm family joy.",
  },
  {
    id: "mehendi",
    chapter: "02",
    name: "Mehendi",
    time: "4:00 PM",
    venue: EVENT_CONFIG.venue.name,
    mapsUrl: EVENT_CONFIG.venue.mapsUrl,
    description:
      "Fresh henna artistry, upbeat wedding songs, and dancing into the evening.",
  },
  {
    id: "dinner",
    chapter: "03",
    name: "Dinner",
    time: "8:00 PM",
    venue: EVENT_CONFIG.venue.name,
    mapsUrl: EVENT_CONFIG.venue.mapsUrl,
    description:
      "An evening feast beneath glowing lights with family and friends.",
  },
] as const;

export const NAVIGATION_ANCHORS: readonly NavigationAnchor[] = [
  {
    id: "hero",
    label: "Invitation",
    subtitle: "Saakshi Rustagi",
  },
  {
    id: "celebrations",
    label: "Schedule",
    subtitle: "21st January",
  },
  {
    id: "haldi",
    label: "Haldi",
    subtitle: "2:00 PM",
  },
  {
    id: "mehendi",
    label: "Mehendi",
    subtitle: "4:00 PM",
  },
  {
    id: "dinner",
    label: "Dinner",
    subtitle: "8:00 PM",
  },

] as const;





