import { EVENT_CONFIG } from "@/constants/event";

export function VenueLink({ compact = false }: { compact?: boolean }) {
  const { name, address, mapsUrl } = EVENT_CONFIG.venue;
  return (
    <span className="venue-details">
      {!compact && (
        <>
          <strong>{name}</strong>
          <span>{address}</span>
        </>
      )}
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="gold-sheen-btn"
        aria-label={`Get directions to ${name}, ${address} on Google Maps`}
      >
        <svg width="18" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        Get directions
        <span aria-hidden="true">↗</span>
      </a>
    </span>
  );
}
