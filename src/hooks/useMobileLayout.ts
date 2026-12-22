import { useSyncExternalStore } from "react";

const query = "(any-pointer: coarse), (hover: none), (max-width: 820px)";

function subscribe(listener: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

// Start lightweight so a phone never initializes desktop graphics during hydration.
export function useMobileLayout() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true);
}
