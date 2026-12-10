// Shared, mutable scroll state for /ekg. Written by EkgMotion, read by the 3D scene
// every frame (no React re-renders).
export const progress = {
  /** 0 at the top of the page, 1 at the bottom. */
  value: 0,
  /** Scroll velocity, roughly px per frame, signed. */
  velocity: 0,
  /** Page progress (0..1) at which each `.ekg-stop` reaches the top of the viewport. */
  stops: [] as number[],
  /** Heartbeat phase 0..1 (60 bpm), from the one beat clock in EkgMotion. */
  phase: 0,
};

/**
 * Where we are in the day: 0 at the first stop, 1 at the second, … and up to
 * `stops.length - 1 + tail` past the last stop (tail grows 0..1 over the rest of the page).
 */
export function dayPosition(p: number, stops: number[]): { index: number; mix: number; tail: number } {
  const n = stops.length;
  if (n === 0) return { index: 0, mix: 0, tail: 0 };
  if (p <= stops[0]) return { index: 0, mix: 0, tail: 0 };
  for (let i = 0; i < n - 1; i++) {
    if (p < stops[i + 1]) {
      const span = Math.max(stops[i + 1] - stops[i], 1e-6);
      return { index: i, mix: (p - stops[i]) / span, tail: 0 };
    }
  }
  const rest = Math.max(1 - stops[n - 1], 1e-6);
  return { index: n - 1, mix: 0, tail: Math.min(1, (p - stops[n - 1]) / rest) };
}

/** Reads where each section starts, as page progress. */
export function measureStops(): number[] {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  return Array.from(document.querySelectorAll<HTMLElement>(".ekg-stop")).map((s) =>
    Math.min(1, (s.getBoundingClientRect().top + window.scrollY) / max),
  );
}

export { beat } from "@/lib/beat";
