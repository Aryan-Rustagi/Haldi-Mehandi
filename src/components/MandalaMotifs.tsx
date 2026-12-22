import React from "react";

interface MotifProps {
  className?: string;
}

/**
 * Radiant marigold & lotus mandala motif.
 */
export function HaldiMandala({ className = "" }: MotifProps) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const rays = Array.from({ length: 32 }, (_, i) => i * 11.25);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="0.7" opacity="0.9">
        <circle cx="200" cy="200" r="186" strokeDasharray="3 6" />
        <circle cx="200" cy="200" r="168" />
        <circle cx="200" cy="200" r="126" strokeDasharray="2 4" />
        <circle cx="200" cy="200" r="82" />
        <circle cx="200" cy="200" r="42" />
        <circle cx="200" cy="200" r="12" />

        {petals.map((angle) => (
          <g key={`outer-${angle}`} transform={`rotate(${angle} 200 200)`}>
            <path d="M200 32 C214 68 214 102 200 118 C186 102 186 68 200 32 Z" />
            <path d="M200 118 C208 136 208 150 200 158 C192 150 192 136 200 118 Z" />
            <circle cx="200" cy="22" r="2" fill="currentColor" />
          </g>
        ))}

        {rays.map((angle) => (
          <line
            key={`ray-${angle}`}
            x1="200"
            y1="44"
            x2="200"
            y2="56"
            transform={`rotate(${angle} 200 200)`}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Intricate henna paisley & scalloped lotus lattice motif.
 */
export function MehendiMandala({ className = "" }: MotifProps) {
  const spokes = Array.from({ length: 12 }, (_, i) => i * 30);
  const outerDots = Array.from({ length: 24 }, (_, i) => i * 15);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="0.72" opacity="0.92">
        <circle cx="200" cy="200" r="184" />
        <circle cx="200" cy="200" r="176" strokeDasharray="1.5 5" />
        <circle cx="200" cy="200" r="134" />
        <circle cx="200" cy="200" r="94" strokeDasharray="3 3" />
        <circle cx="200" cy="200" r="48" />

        {spokes.map((angle) => (
          <g key={`henna-${angle}`} transform={`rotate(${angle} 200 200)`}>
            <path d="M200 24 Q226 58 200 94 Q174 58 200 24 Z" />
            <path d="M200 46 C210 58 209 74 200 84 C191 74 190 58 200 46 Z" />
            <path d="M200 106 C216 122 212 146 200 152 C188 146 184 122 200 106 Z" />
            <path d="M200 152 L200 176" strokeDasharray="1.5 2.5" />
          </g>
        ))}

        {outerDots.map((angle) => (
          <circle
            key={`dot-${angle}`}
            cx="200"
            cy="12"
            r="1.8"
            fill="currentColor"
            transform={`rotate(${angle} 200 200)`}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Architectural Mughal eight-pointed star & palace jharokha rosette motif.
 */
export function DinnerMandala({ className = "" }: MotifProps) {
  const octants = Array.from({ length: 8 }, (_, i) => i * 45);
  const fineTicks = Array.from({ length: 48 }, (_, i) => i * 7.5);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="0.68" opacity="0.9">
        <circle cx="200" cy="200" r="186" />
        <circle cx="200" cy="200" r="154" strokeDasharray="4 4" />
        <circle cx="200" cy="200" r="108" />
        <circle cx="200" cy="200" r="56" />

        <rect x="86" y="86" width="228" height="228" />
        <rect
          x="86"
          y="86"
          width="228"
          height="228"
          transform="rotate(45 200 200)"
        />
        <rect x="122" y="122" width="156" height="156" />
        <rect
          x="122"
          y="122"
          width="156"
          height="156"
          transform="rotate(45 200 200)"
        />

        {octants.map((angle) => (
          <g key={`arch-${angle}`} transform={`rotate(${angle} 200 200)`}>
            <path d="M180 46 Q200 18 220 46" />
            <circle cx="200" cy="22" r="2.2" fill="currentColor" />
            <line x1="200" y1="56" x2="200" y2="144" />
          </g>
        ))}

        {fineTicks.map((angle) => (
          <line
            key={`tick-${angle}`}
            x1="200"
            y1="170"
            x2="200"
            y2="177"
            transform={`rotate(${angle} 200 200)`}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Traditional Indian sacred lotus & kalash filigree crest for section headers.
 */
export function IndianLotusOrnament({ className = "" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 180 42"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="0.95" strokeLinecap="round">
        {/* Horizontal royal hairlines */}
        <path d="M8 24 H64 M116 24 H172" opacity="0.55" />
        <circle cx="70" cy="24" r="1.4" fill="currentColor" opacity="0.7" />
        <circle cx="110" cy="24" r="1.4" fill="currentColor" opacity="0.7" />
        {/* Center lotus petals */}
        <path d="M90 6 C96 14 96 22 90 27 C84 22 84 14 90 6 Z" />
        <path d="M90 27 C99 23 105 16 105 10 C98 12 93 18 90 27 Z" />
        <path d="M90 27 C81 23 75 16 75 10 C82 12 87 18 90 27 Z" />
        <path d="M90 27 C101 27 108 23 111 18 C103 19 96 22 90 27 Z" opacity="0.75" />
        <path d="M90 27 C79 27 72 23 69 18 C77 19 84 22 90 27 Z" opacity="0.75" />
        {/* Lower pedestal dot */}
        <path d="M82 32 Q90 36 98 32" opacity="0.7" />
        <circle cx="90" cy="36.5" r="1.4" fill="currentColor" />
      </g>
    </svg>
  );
}

/**
 * Refined royal crest framing the monogram in the sticky navigation bar.
 */
export function RoyalCrestFrame({ className = "" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeDasharray="2 3"
      />
      <circle cx="32" cy="32" r="25" stroke="currentColor" strokeWidth="1" />
      <path
        d="M32 3 L34.5 7.5 L32 10 L29.5 7.5 Z M32 61 L34.5 56.5 L32 54 L29.5 56.5 Z M3 32 L7.5 29.5 L10 32 L7.5 34.5 Z M61 32 L56.5 29.5 L54 32 L56.5 34.5 Z"
        fill="currentColor"
        opacity="0.85"
      />
    </svg>
  );
}
