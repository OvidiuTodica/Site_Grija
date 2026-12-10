"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { beat, progress } from "../motion/progress";

type Props = {
  curve: THREE.CatmullRomCurve3;
  /** Where the camera is looking along the curve (0..1); the pulse runs ahead of it. */
  headRef: React.RefObject<number>;
  lite: boolean;
};

/**
 * The ECG road: a glossy teal tube. On every beat a bright
 * pulse leaves the point you are looking at and runs ahead along the line.
 */
export function Ribbon({ curve, headRef, lite }: Props) {
  const tube = useMemo(() => {
    const g = new THREE.TubeGeometry(curve, lite ? 420 : 960, 0.09, lite ? 8 : 14, false);
    // Copy uv.x (position along the curve) into its own attribute for the pulse shader.
    const uv = g.getAttribute("uv");
    const along = new Float32Array(uv.count);
    for (let i = 0; i < uv.count; i++) along[i] = uv.getX(i);
    g.setAttribute("along", new THREE.BufferAttribute(along, 1));
    return g;
  }, [curve, lite]);

  const pulse = useRef({ uHead: { value: 0 }, uBeat: { value: 0 } });

  const material = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0b7781"),
      roughness: 0.22,
      metalness: 0.05,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      iridescence: lite ? 0 : 0.55,
      iridescenceIOR: 1.35,
      sheen: lite ? 0 : 0.5,
      sheenColor: new THREE.Color("#ffd2b8"),
      emissive: new THREE.Color("#2fd3c6"),
      emissiveIntensity: 0.12,
    });
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uHead = pulse.current.uHead;
      shader.uniforms.uBeat = pulse.current.uBeat;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nattribute float along;\nvarying float vAlong;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvAlong = along;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying float vAlong;\nuniform float uHead;\nuniform float uBeat;")
        .replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
          float d = vAlong - uHead;
          float band = exp(-d * d * 9000.0) + 0.45 * exp(-(d + 0.012) * (d + 0.012) * 2500.0);
          totalEmissiveRadiance += vec3(1.0, 0.86, 0.72) * band * (0.6 + uBeat * 2.4);`,
        );
    };
    return m;
  }, [lite]);

  // R3F does not dispose objects passed in as props; free the old ones when they change.
  useEffect(() => () => tube.dispose(), [tube]);
  useEffect(() => () => material.dispose(), [material]);

  const mesh = useRef<THREE.Mesh>(null);

  useFrame(() => {
    const phase = progress.phase;
    const b = beat(phase);
    const head = headRef.current ?? 0;
    // The pulse leaves the point in view and runs about 1.5 beats ahead in one second.
    pulse.current.uHead.value = head + phase * 0.16;
    pulse.current.uBeat.value = b;
    const m = mesh.current?.material as THREE.MeshPhysicalMaterial | undefined;
    if (m) m.emissiveIntensity = 0.1 + b * 0.55;
    if (process.env.NODE_ENV !== "production") {
      const w = window as unknown as { __ekgPhase?: { dom?: number; gl?: number } };
      w.__ekgPhase = { ...w.__ekgPhase, gl: phase };
    }
  });

  return (
    <group>
      <mesh ref={mesh} geometry={tube} material={material} />
    </group>
  );
}
