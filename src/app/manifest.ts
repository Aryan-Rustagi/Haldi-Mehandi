import type { MetadataRoute } from "next";
import { EVENT_CONFIG } from "@/constants/event";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${EVENT_CONFIG.bride.fullName} — ${EVENT_CONFIG.occasion}`,
    short_name: EVENT_CONFIG.occasion,
    description: `Haldi, Mehendi & Dinner celebrating ${EVENT_CONFIG.bride.fullName} on ${EVENT_CONFIG.date.display}.`,
    start_url: "/",
    display: "fullscreen",
    display_override: ["fullscreen", "standalone"],
    background_color: "#0d3226",
    theme_color: "#FFFDF6",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
