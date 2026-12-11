/** Two-bump heartbeat (lub-dub) in 0..1 for phase p in 0..1. One beat per second = 60 bpm. */
export function beat(p: number) {
  const g = (x: number, c: number, w: number) => Math.exp(-((x - c) ** 2) / w);
  return Math.min(1, g(p, 0.04, 0.0018) + 0.55 * g(p, 0.22, 0.0025));
}
