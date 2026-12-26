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
  dressCode: string;
}

export interface NavigationAnchor {
  id: string;
  label: string;
  subtitle: string;
}

export const EVENT_CONFIG = {
  occasion: "Haldi & Mehendi",
  familyLine: "The Rustagi family",
  bride: {
    firstName: "Saakshi",
    lastName: "Rustagi",
    fullName: "Saakshi Rustagi",
    monogram: "SR",
  },
  date: {
    display: "21 January 2027",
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
    filenames: [
      "nachde-ne-saare.mp3",
      "nachde-ne-saare.m4a",
      "shaadi-dhol.wav",
      "royal-ambience.wav",
    ],
    targetVolume: 0.45,
    fadeInDuration: 2,
    storageKey: "saakshi-haldi-mehendi-audio-muted",
  },
  celebrations: {
    heading: "Celebrations",
    subtitle: "21 January 2027",
  },
  calendar: {
    title: "Saakshi Rustagi — Haldi & Mehendi",
    details:
      "Haldi at 2:00 PM, Mehendi at 4:00 PM, and Dinner at 8:00 PM. Warmly hosted by The Rustagi family.",
    location:
      "Shikshak Sadan, DDA Market, Block B, Surajmal Vihar, New Delhi 110092",
    /** 21 Jan 2027 14:00–23:00 IST converted to UTC for calendar portability */
    startUtc: "20270121T083000Z",
    endUtc: "20270121T173000Z",
    icsFilename: "Saakshi-Haldi-Mehendi.ics",
  },
  rsvp: {
    heading: "RSVP",
    note: "Kindly confirm your presence with us.",
    contacts: [
      {
        id: "rsvp-1",
        displayPhone: "+91 85807 99610",
        tel: "+918580799610",
        whatsappUrl:
          "https://wa.me/918580799610?text=Namaste!%20Delighted%20to%20RSVP%20for%20Saakshi%20Rustagi%27s%20Haldi%20%26%20Mehendi%20on%2021%20January%202027.",
      },
      {
        id: "rsvp-2",
        displayPhone: "+91 98823 40496",
        tel: "+919882340496",
        whatsappUrl:
          "https://wa.me/919882340496?text=Namaste!%20Delighted%20to%20RSVP%20for%20Saakshi%20Rustagi%27s%20Haldi%20%26%20Mehendi%20on%2021%20January%202027.",
      },
    ],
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
    dressCode: "Marigold, Mustard & Ivory",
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
    dressCode: "Emerald, Mehendi & Gold",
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
    dressCode: "Festive Indian Formals",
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
    subtitle: "21 January 2027",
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
  {
    id: "countdown",
    label: "Countdown",
    subtitle: "21 January 2027",
  },
  {
    id: "rsvp",
    label: "RSVP",
    subtitle: "Confirm your presence",
  },
] as const;
