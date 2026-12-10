import * as THREE from "three";

/** Length of one heartbeat along the road (world units). */
export const BEAT_LEN = 14;
const LEAD_IN = 10;
const LEAD_OUT = 22;

// One PQRST complex as (fraction of the beat, height).
const PQRST: [number, number][] = [
  [0.0, 0],
  [0.18, 0],
  [0.25, 0.32],
  [0.32, 0],
  [0.42, -0.42],
  [0.47, 2.6],
  [0.52, -0.95],
  [0.58, 0],
  [0.72, 0.55],
  [0.82, 0],
];

/**
 * The ECG road: runs forward along -z, one PQRST beat per section, swaying
 * gently left and right between beats. `stopT[i]` is the arc-length parameter
 * (0..1, for `getPointAt`) of beat i's R-peak.
 */
export function buildEkgPath(beats: number): { curve: THREE.CatmullRomCurve3; stopT: number[] } {
  const pts: THREE.Vector3[] = [];
  const peaks: THREE.Vector3[] = [];
  const sway = (z: number) => Math.sin(z * 0.09) * 1.6;
  pts.push(new THREE.Vector3(sway(LEAD_IN), 0, LEAD_IN));
  for (let b = 0; b < beats; b++) {
    const z0 = -b * BEAT_LEN;
    for (const [f, y] of PQRST) {
      const z = z0 - f * BEAT_LEN;
      const v = new THREE.Vector3(sway(z), y, z);
      pts.push(v);
      if (y > 2) peaks.push(v);
    }
  }
  const zEnd = -beats * BEAT_LEN - LEAD_OUT;
  pts.push(new THREE.Vector3(sway(zEnd + 8), 0, zEnd + 8), new THREE.Vector3(sway(zEnd), 0, zEnd));

  const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");

  // Arc-length parameter of each R-peak, found by sampling.
  const N = 3000;
  const samples = Array.from({ length: N + 1 }, (_, i) => curve.getPointAt(i / N));
  const stopT = peaks.map((peak) => {
    let best = 0;
    let bestD = Infinity;
    samples.forEach((s, i) => {
      const d = s.distanceToSquared(peak);
      if (d < bestD) {
        bestD = d;
        best = i / N;
      }
    });
    return best;
  });
  return { curve, stopT };
}
