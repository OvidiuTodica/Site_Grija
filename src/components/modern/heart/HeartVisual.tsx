"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { HeartPoster } from "./HeartPoster";

// If the 3D chunk fails to load, render nothing: the poster stays.
const HeartCanvas = dynamic(
  () => import("./HeartCanvas").catch(() => ({ default: () => null })),
  { ssr: false },
);

/** Keeps a 3D runtime error from taking down the page; the poster stays visible. */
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
    return Boolean(c.getContext("webgl2") ?? c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Poster first; swaps to the 3D heart after idle when motion and WebGL are allowed. */
export function HeartVisual() {
  const box = useRef<HTMLDivElement>(null);
  const [use3d, setUse3d] = useState(false);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);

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

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="absolute inset-0">
      <HeartPoster hidden={ready} />
      {use3d && (
        <Keep3dSafe onError={() => setReady(false)}>
          <HeartCanvas active={inView} onReady={() => setReady(true)} />
        </Keep3dSafe>
      )}
    </div>
  );
}
