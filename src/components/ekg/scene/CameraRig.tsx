"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { dayPosition, progress } from "../motion/progress";
import { skyMidColor } from "./Sky";

type Props = {
  curve: THREE.CatmullRomCurve3;
  stopT: number[];
  headRef: React.RefObject<number>;
  /** Camera sits left of the line on wide screens so the road runs beside the text. */
  side: number;
  /** Camera distance multiplier: narrow screens step back so the line fits. */
  dist: number;
};

/**
 * Turns page progress into a place on the ECG road. At each section's arrival the
 * camera frames that beat's R-peak; between sections it glides along the line.
 */
export function CameraRig({ curve, stopT, headRef, side, dist }: Props) {
  // Scratch state for the frame loop, kept in refs so it can change between frames.
  const v = useRef({
    pos: new THREE.Vector3(),
    look: new THREE.Vector3(),
    want: new THREE.Vector3(),
    wantLook: new THREE.Vector3(),
    fog: new THREE.Color(),
    started: false,
  });

  useFrame((state, delta) => {
    const { pos, look, want, wantLook, fog } = v.current;
    const { index, mix, tail } = dayPosition(progress.value, progress.stops);
    const last = stopT.length - 1;
    let u: number;
    if (index >= last) u = stopT[last] + tail * (0.985 - stopT[last]);
    else u = THREE.MathUtils.lerp(stopT[index], stopT[index + 1], THREE.MathUtils.smootherstep(mix, 0, 1));
    headRef.current = u;

    // Three-quarter side view: the line runs left to right on screen and away into
    // the day, so each beat's PQRST shape reads clearly. `side` slides the aim so the
    // current peak sits beside the text, not under it.
    const at = curve.getPointAt(u);
    want.set(at.x + 7.5 * dist, 2.1 + (dist - 1) * 1.4, at.z + 5.5 * dist);
    wantLook.set(at.x - side * 0.6, 2.1 + (dist - 1) * 1.6, at.z - 1.2 - side * 0.8);

    const cam = state.camera;
    if (!v.current.started) {
      pos.copy(want);
      look.copy(wantLook);
      v.current.started = true;
    }
    const k = Math.min(delta, 0.1);
    pos.x = THREE.MathUtils.damp(pos.x, want.x, 4, k);
    pos.y = THREE.MathUtils.damp(pos.y, want.y, 4, k);
    pos.z = THREE.MathUtils.damp(pos.z, want.z, 4, k);
    look.x = THREE.MathUtils.damp(look.x, wantLook.x, 5, k);
    look.y = THREE.MathUtils.damp(look.y, wantLook.y, 5, k);
    look.z = THREE.MathUtils.damp(look.z, wantLook.z, 5, k);
    cam.position.copy(pos);
    cam.lookAt(look);

    // Far road dissolves into the sky.
    if (state.scene.fog instanceof THREE.Fog) state.scene.fog.color.copy(skyMidColor(fog));

    if (process.env.NODE_ENV !== "production") {
      (window as unknown as { __ekgCam?: number }).__ekgCam = cam.position.z;
    }
  });

  return null;
}
