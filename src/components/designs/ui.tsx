"use client";

import { useEffect, useId, useRef, useState } from "react";

/** The logo's heart with the pulse line (simplified; swap for the real SVG when it arrives). */
export function LogoMark({ className = "" }: { className?: string }) {
  const id = `gpv-${useId().replace(/:/g, "")}`;
  return (
    <svg className={className} viewBox="0 0 32 28" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#2ee6f5" />
          <stop offset="1" stopColor="#3bb3f2" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} d="M16 27 3.6 15.2A7.6 7.6 0 0 1 16 5.4a7.6 7.6 0 0 1 12.4 9.8Z" />
      <path className="beat" fill="none" strokeWidth="1.6" strokeLinejoin="round" d="M1 15h8l2-3 2 3h2l2-8 3 14 2-9 1 3h9" />
    </svg>
  );
}

export function CopyButton({ value, label = "Copiază", className = "" }: { value: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(false), 1800);
    return () => clearTimeout(t);
  }, [done]);
  return (
    <button
      type="button"
      className={`copy ${className}`}
      data-done={done || undefined}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
        } catch {
          /* clipboard blocked: the value is on screen to select by hand */
        }
      }}
    >
      <span aria-live="polite">{done ? "Copiat ✓" : label}</span>
    </button>
  );
}

export type Clip = { id: string; title: string; video: string; poster: string; pos: string };

/**
 * Full-screen player for one vertical clip. Stand-in for the TikTok embed:
 * when the real links arrive, swap the <video> for
 * <iframe src="https://www.tiktok.com/player/v1/{videoId}">, loaded only on click.
 */
export function ClipDialog({
  clip,
  onClose,
  handle,
  url,
  className = "",
}: {
  clip: Clip | null;
  onClose: () => void;
  handle: string;
  url: string;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (clip && !d.open) d.showModal();
    if (!clip && d.open) d.close();
  }, [clip]);
  return (
    <dialog
      ref={ref}
      className={`clip-dialog ${className}`}
      aria-label={clip?.title ?? "Clip"}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {clip && (
        <div className="clip-dialog-in">
          <video src={clip.video} poster={clip.poster} autoPlay muted loop playsInline controls style={{ objectPosition: clip.pos }} />
          <div className="clip-dialog-bar">
            <p>
              <strong>{handle}</strong>
              <span>{clip.title}</span>
            </p>
            <a href={url} target="_blank" rel="noreferrer">
              Vezi pe TikTok
            </a>
          </div>
          <button type="button" className="clip-close" onClick={onClose} aria-label="Închide">
            ×
          </button>
        </div>
      )}
    </dialog>
  );
}

/** Plays muted loops only while they are on screen; rests under reduced motion. */
export function useInViewPlayback(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const vids = Array.from(el.querySelectorAll<HTMLVideoElement>("video[data-loop]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) {
            if (!v.getAttribute("src")) v.src = v.dataset.src ?? "";
            v.play().catch(() => {});
          } else v.pause();
        });
      },
      { rootMargin: "200px 0px" },
    );
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, [root]);
}
