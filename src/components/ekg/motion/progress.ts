// Shared, mutable scroll state for /ekg. Written by EkgMotion, read by the 3D scene
// every frame (no React re-renders).
export const progress = {
  /** 0 at the top of the page, 1 at the bottom. */
  value: 0,
  /** Scroll velocity, roughly px per ms, signed. */
  velocity: 0,
};

export { beat } from "@/lib/beat";
