import * as React from "react";

import { mediaQueryMin } from "@/lib/breakpoints";

const DESKTOP_QUERY = mediaQueryMin("lg");

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

export function useIsMobile() {
  return React.useSyncExternalStore(
    subscribe,
    () => !window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  );
}
