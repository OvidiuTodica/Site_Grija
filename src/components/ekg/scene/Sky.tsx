"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { stops } from "../day";
import { beat, dayPosition, progress } from "../motion/progress";

const hexToVec = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
};
const palette = stops.map((s) => s.sky.map(hexToVec));

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`;

// Three soft colour fields drifting over a vertical day gradient, plus fine grain.
// Colours arrive already in display (sRGB) space and are written out unchanged.
const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform vec3 uC1;
  uniform vec3 uC2;
  uniform vec3 uC3;
  uniform float uTime;
  uniform float uBeat;
  uniform float uAspect;
  uniform float uBlobs;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  float field(vec2 p, vec2 c, float r) {
    float d = length((p - c) * vec2(uAspect, 1.0));
    return exp(-d * d / (r * r));
  }

  void main() {
    vec2 p = vUv;
    float t = uTime;
    vec3 col = mix(uC3, uC1, smoothstep(0.0, 1.0, p.y));
    vec2 a = vec2(0.22 + 0.10 * sin(t * 0.21), 0.78 + 0.07 * cos(t * 0.17));
    vec2 b = vec2(0.80 + 0.08 * cos(t * 0.19), 0.30 + 0.09 * sin(t * 0.23));
    vec2 c = vec2(0.55 + 0.16 * sin(t * 0.13 + 1.7), 0.55 + 0.12 * cos(t * 0.11));
    col = mix(col, uC2, field(p, a, 0.55) * 0.85);
    col = mix(col, uC1, field(p, b, 0.50) * 0.75);
    if (uBlobs > 2.5) col = mix(col, mix(uC2, uC3, 0.5), field(p, c, 0.38) * 0.55);
    col += vec3(1.0, 0.92, 0.85) * uBeat * 0.035;
    col += (hash(p * 1000.0 + fract(t)) - 0.5) * 0.035;
    gl_FragColor = vec4(col, 1.0);
  }
`;

/** Full-screen day sky. Its colours follow the scroll through the day. */
export function Sky({ blobs = 3 }: { blobs?: number }) {
  const { size } = useThree();
  const uniforms = useMemo(
    () => ({
      uC1: { value: palette[0][0].clone() },
      uC2: { value: palette[0][1].clone() },
      uC3: { value: palette[0][2].clone() },
      uTime: { value: 0 },
      uBeat: { value: 0 },
      uAspect: { value: 1 },
      uBlobs: { value: blobs },
    }),
    [blobs],
  );

  const mat = useRef<THREE.ShaderMaterial>(null);

  useFrame((state, delta) => {
    const u = mat.current?.uniforms;
    if (!u) return;
    const t = state.clock.elapsedTime;
    const { index, mix } = dayPosition(progress.value, progress.stops);
    const next = Math.min(index + 1, palette.length - 1);
    const m = THREE.MathUtils.smoothstep(mix, 0.15, 0.85);
    (["uC1", "uC2", "uC3"] as const).forEach((k, i) => {
      u[k].value.lerpVectors(palette[index][i], palette[next][i], m);
    });
    const speed = 1 + Math.min(Math.abs(progress.velocity), 40) * 0.05;
    u.uTime.value += Math.min(delta, 0.1) * speed;
    u.uBeat.value = beat(t % 1);
    u.uAspect.value = size.width / Math.max(size.height, 1);
  });

  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
        toneMapped={false}
      />
    </mesh>
  );
}

/** The sky's middle colour right now (for fog), in display space. */
export function skyMidColor(target: THREE.Color) {
  const { index, mix } = dayPosition(progress.value, progress.stops);
  const next = Math.min(index + 1, palette.length - 1);
  const m = THREE.MathUtils.smoothstep(mix, 0.15, 0.85);
  const v = new THREE.Vector3().lerpVectors(palette[index][1], palette[next][1], m);
  return target.setRGB(v.x, v.y, v.z, THREE.SRGBColorSpace);
}
