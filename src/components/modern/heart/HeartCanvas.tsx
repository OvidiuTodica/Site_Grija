"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Line } from "@react-three/drei";

/** Two-bump heartbeat (lub-dub) in 0..1 for phase p in 0..1. */
function beat(p: number) {
  const g = (x: number, c: number, w: number) => Math.exp(-((x - c) ** 2) / w);
  return g(p, 0.04, 0.0018) + 0.55 * g(p, 0.22, 0.0025);
}

function useHeartGeometry() {
  return useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(5, 5);
    s.bezierCurveTo(5, 5, 4, 0, 0, 0);
    s.bezierCurveTo(-6, 0, -6, 7, -6, 7);
    s.bezierCurveTo(-6, 11, -3, 15.4, 5, 19);
    s.bezierCurveTo(12, 15.4, 16, 11, 16, 7);
    s.bezierCurveTo(16, 7, 16, 0, 10, 0);
    s.bezierCurveTo(7, 0, 5, 5, 5, 5);
    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 1,
      bevelEnabled: true,
      bevelThickness: 4.2,
      bevelSize: 3,
      bevelSegments: 16,
      curveSegments: 64,
    });
    geo.center();
    geo.rotateZ(Math.PI);
    geo.computeVertexNormals();
    return geo;
  }, []);
}

// ECG trace across the heart's front face (geometry units, before the 0.12 scale).
// The extruded front face sits at z = (depth + 2 * bevelThickness) / 2 = 4.7.
const FRONT_Z = 4.92;
const ecg: [number, number, number][] = (
  [
    [-9, 1],
    [-4.2, 1],
    [-2.9, 3.4],
    [-1.4, -3],
    [0.4, 6.6],
    [2, -1.2],
    [3.2, 1],
    [9, 1],
  ] as const
).map(([x, y]) => [x, y, FRONT_Z]);

function Heart() {
  const group = useRef<THREE.Group>(null);
  const pulse = useRef<{ material: { dashOffset: number } } | null>(null);
  const geometry = useHeartGeometry();

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const s = 0.105 * (1 + 0.035 * beat(t % 1));
    g.scale.setScalar(s);
    const targetY = -0.28 + state.pointer.x * 0.35 + Math.sin(t * 0.4) * 0.12;
    const targetX = -state.pointer.y * 0.2;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 3, delta);
    if (pulse.current) pulse.current.material.dashOffset -= delta * 0.9;
  });

  return (
    <group ref={group} scale={0.105}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color="#f1f7f8"
          roughness={0.26}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.12}
          sheen={0.6}
          sheenColor="#9fd3d9"
        />
      </mesh>
      <Line points={ecg} color="#0d7480" lineWidth={3.2} />
      <Line
        // @ts-expect-error drei Line ref exposes the Line2 with its material
        ref={pulse}
        points={ecg}
        color="#7fe3ec"
        lineWidth={5}
        dashed
        dashSize={0.18}
        gapSize={1}
        dashScale={0.05}
      />
    </group>
  );
}

export default function HeartCanvas({ active, onReady }: { active: boolean; onReady: () => void }) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 6], fov: 35 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={() => requestAnimationFrame(onReady)}
      aria-hidden
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 4]} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#bfe6ea" position={[-5, 0, 2]} scale={[3, 6, 1]} />
        <Lightformer form="ring" intensity={2} position={[4, -2, 3]} scale={3} />
        <Lightformer form="rect" intensity={2.5} color="#5fc3cd" position={[3, 1, -4]} scale={[6, 6, 1]} />
      </Environment>
      <Heart />
    </Canvas>
  );
}
