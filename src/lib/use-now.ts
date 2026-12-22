"use client";

import { useSyncExternalStore } from "react";

/** When this module loaded: the build time on the server, the page load in the browser. */
export const LOADED_AT = Date.now();

/**
 * The current time, updated every `stepMs`, or null while the page is being prerendered or hydrated, so the server
 * HTML and the first browser render always match. The value is rounded to the step, so it is stable between ticks.
 */
export function useNow(stepMs: number) {
  return useSyncExternalStore(
    (onChange) => {
      const id = window.setInterval(onChange, stepMs);
      return () => window.clearInterval(id);
    },
    () => Math.floor(Date.now() / stepMs) * stepMs,
    () => null,
  );
}
