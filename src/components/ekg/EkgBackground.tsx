"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";

// If the 3D chunk fails to load, render nothing: the day gradients stay.
const EkgScene = dynamic(
  () => import("./scene/EkgScene").catch(() => ({ default: () => null })),
  { ssr: false },
);

class Keep3dSafe extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function webglAvailable(): boolean {
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") ?? c.getContext("webgl")) as WebGLRenderingContext | null;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

const setScene = (on: boolean) => {
  const root = document.querySelector<HTMLElement>(".ekg");
  if (!root) return;
  if (on) root.setAttribute("data-scene", "on");
  else root.removeAttribute("data-scene");
};

/** Loads the 3D day after idle, only when motion and WebGL are allowed. */
export function EkgBackground() {
  const [use3d, setUse3d] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!webglAvailable()) return;
    const start = () => setUse3d(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 300);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => () => setScene(false), []);

  if (!use3d) return null;
  return (
    <div aria-hidden data-test="ekg-bg" className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[100lvh]">
      <Keep3dSafe onError={() => setScene(false)}>
        <EkgScene onReady={() => setScene(true)} />
      </Keep3dSafe>
    </div>
  );
}
