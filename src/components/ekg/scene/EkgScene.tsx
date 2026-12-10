"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { stops } from "../day";
import { buildEkgPath } from "./curve";
import { Sky } from "./Sky";
import { Ribbon } from "./Ribbon";
import { CameraRig } from "./CameraRig";

function FirstFrame({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    onReady();
  });
  return null;
}

function useViewport() {
  const [w, setW] = useState(() => window.innerWidth);
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return w;
}

/** The /ekg background: day sky, ECG road and the scroll camera. */
export default function EkgScene({ onReady }: { onReady: () => void }) {
  const width = useViewport();
  // Phones, in either orientation, get the light settings.
  const lite = width < 768 || window.matchMedia("(pointer: coarse)").matches;
  useEffect(() => {
    document.querySelector("[data-test=ekg-bg]")?.setAttribute("data-quality", lite ? "lite" : "full");
  }, [lite]);
  const [visible, setVisible] = useState(() => !document.hidden);
  useEffect(() => {
    const on = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, []);

  const { curve, stopT } = useMemo(() => buildEkgPath(stops.length), []);
  const head = useRef(0);
  const side = width >= 1024 ? -4.4 : width >= 768 ? -2.2 : 0;

  return (
    <Canvas
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      frameloop={visible ? "always" : "never"}
      camera={{ fov: 42, near: 0.1, far: 120, position: [0, 2, 12] }}
      gl={{ antialias: !lite, alpha: false, powerPreference: "default" }}
      onCreated={({ gl, scene }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        scene.fog = new THREE.Fog("#ffd3bd", 18, 62);
        if (process.env.NODE_ENV !== "production") (window as unknown as { __ekgGl?: unknown }).__ekgGl = gl.info;
      }}
    >
      <Sky blobs={lite ? 2 : 3} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 8, 6]} intensity={1.4} color="#fff4ea" />
      <Environment resolution={lite ? 64 : 256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 6, 4]} scale={[12, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={2} position={[-6, 1, 2]} scale={[3, 8, 1]} color="#ffd2b8" />
        <Lightformer form="rect" intensity={2} position={[6, 0, -4]} scale={[4, 8, 1]} color="#9fe3f0" />
      </Environment>
      <Ribbon curve={curve} headRef={head} lite={lite} />
      <CameraRig curve={curve} stopT={stopT} headRef={head} side={side} dist={lite ? 1.9 : 1} />
      <FirstFrame onReady={onReady} />
    </Canvas>
  );
}
