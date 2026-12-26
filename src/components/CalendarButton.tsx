"use client";

import { EVENT_CONFIG } from "@/constants/event";

const { title, details, location, startUtc, endUtc, icsFilename } =
  EVENT_CONFIG.calendar;

function buildGoogleCalendarUrl() {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${startUtc}/${endUtc}`,
    details,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function downloadIcsFile() {
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Saakshi Rustagi//Haldi and Mehendi Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:saakshi-haldi-mehendi-20270121@haldimehandi.vercel.app",
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${details}`,
    `LOCATION:${location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = icsFilename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * One-tap save-the-date button: triggers native `.ics` download on Apple
 * devices and opens Google Calendar elsewhere.
 */
export function CalendarButton() {
  const handleAddToCalendar = () => {
    const isApple =
      typeof navigator !== "undefined" &&
      /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent);

    if (isApple) {
      downloadIcsFile();
      return;
    }

    window.open(buildGoogleCalendarUrl(), "_blank", "noopener,noreferrer");
  };

  return (
    <button
      type="button"
      onClick={handleAddToCalendar}
      className="gold-sheen-btn inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-gold/65 bg-[#FFFDF8] px-5 text-[11px] font-bold tracking-[0.14em] text-[#7c4d0f] uppercase shadow-[0_4px_14px_rgba(80,52,16,0.08)] transition-colors duration-300 hover:border-mehendi hover:text-mehendi focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-4 w-4 text-gold"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </svg>
      <span>Add to Calendar · 21 Jan 2027</span>
    </button>
  );
}
