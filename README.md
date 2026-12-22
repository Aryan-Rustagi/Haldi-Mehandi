# Saakshi Rustagi — Haldi & Mehendi Invitation

A mobile-first, luxury editorial wedding invitation built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js (`@react-three/fiber`)**, **Framer Motion**, **GSAP + ScrollTrigger**, and **Lenis**.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (crafted mobile-first for a `390px` viewport and scaling smoothly to desktop).

---

## Project Architecture

```text
src/
├── app/
│   ├── globals.css                  # Royal Ivory & Antique Gold palette, grain, foil shimmer, Lenis styles
│   ├── icon.svg                     # Sacred lotus crest browser favicon
│   ├── layout.tsx                   # Preloaded Cormorant Garamond + Inter fonts, metadata & viewport
│   └── page.tsx                     # Server entry rendering the invitation experience
├── components/
│   ├── GoldHairlineDivider.tsx      # ScrollTrigger-scrubbed SVG gold hairline seam
│   ├── InvitationExperience.tsx     # Root orchestrator (gate, audio, Lenis+GSAP, sections)
│   ├── MandalaMotifs.tsx            # Bespoke Indian lotus & mandala SVG line art
│   ├── NavigationChrome.tsx         # Sticky SR crest bar, mute toggle, Menu drawer
│   ├── PalaceBackdrop.tsx           # Single Haldi-gold & Mehendi-ivory backdrop + scroll fade
│   ├── sections/
│   │   ├── CelebrationsSection.tsx  # Unified Haldi, Mehendi & Dinner schedule card
│   │   ├── HeroSection.tsx          # Self-drawing Mughal Jharokha arch hero
│   │   └── CountdownSection.tsx          # Live countdown to 21 Jan
│   └── three/
│       ├── HeroCanvas.tsx           # Lazy-loaded dynamic wrapper (ssr: false) + WebGL fallback
│       └── RoyalSealScene.tsx       # GPU-instanced Haldi marigold petals, Mehendi leaves & gold dust
├── constants/
│   └── event.ts                     # Single source of truth for name, venue, times & audio
├── hooks/
│   ├── useInvitationAudio.ts        # <audio> auto-unlock on first touch/scroll, 2s fade, mute storage
│   ├── useLenisGsap.ts              # Unified Lenis + GSAP ScrollTrigger RAF ticker & navigation
│   └── useReducedMotion.ts          # SSR-safe prefers-reduced-motion media query hook
└── lib/
    └── motion.ts                    # Shared silk easing [0.22, 1, 0.36, 1] & Framer Motion variants
public/
├── audio/
│   └── royal-ambience.wav           # Upbeat Indian dholak, santoor & sitar celebration track
└── images/
    └── courtyard-haldi.jpg          # Sunlit marigold courtyard architecture backdrop
```

---

## How to Customize Details, Venue, and Times

All event details live in **`src/constants/event.ts`**:

1. **Honoree Name & Monogram** — edit `EVENT_CONFIG.bride` (`firstName`, `lastName`, `fullName`, `monogram`).
2. **Date & Countdown Target** — edit `EVENT_CONFIG.date` (`display`, `countdownTargetIso` ISO-8601 timestamp).
3. **Venue & Google Maps Link** — edit `EVENT_CONFIG.venue` (`name`, `mapsUrl`).
4. **Ceremony Times, Copy & Attire** — edit `CELEBRATION_EVENTS` (`haldi`, `mehendi`, `dinner`) and matching labels in `NAVIGATION_ANCHORS`.

---

## How to Swap the Background Audio (e.g. "Nachde Ne Saare")

The invitation includes a custom-synthesized festive Indian dholak, santoor, and sitar celebration track at `public/audio/royal-ambience.wav` as a ready-to-play default.

Because **"Nachde Ne Saare"** is a copyrighted commercial recording, it is not bundled in the repository. To use your own licensed MP3 file of **"Nachde Ne Saare"** (or any custom track):

1. Save your `.mp3` file directly as **`public/audio/nachde-ne-saare.mp3`** — [src/app/page.tsx](src/app/page.tsx) automatically detects `public/audio/nachde-ne-saare.mp3` and serves it in `<audio>` with no code edits required.
2. Or, to use a different filename (e.g. `public/audio/custom-song.mp3`), update `EVENT_CONFIG.audio.src` in `src/constants/event.ts`:
   ```ts
   audio: {
     src: "/audio/custom-song.mp3",
     preferredCustomFilename: "nachde-ne-saare.mp3",
     targetVolume: 0.48,
     fadeInDuration: 2,
     storageKey: "saakshi-haldi-mehendi-audio-muted",
   }
   ```

Audio starts on the **Tap to open the invitation** gesture, fades volume in over 2 seconds via GSAP, loops smoothly, and persists mute state in `localStorage`.

---

## Deploying to Vercel

### Option 1: GitHub + Vercel Dashboard
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel automatically runs `npm run build` and deploys cleanly.

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

