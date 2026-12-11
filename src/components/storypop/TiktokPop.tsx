"use client";

import { useEffect, useRef, useState } from "react";
import { ClipDialog, LogoMark, type Clip } from "@/components/designs/ui";
import { org } from "@/components/designs/data";

/**
 * A TikTok inside a pop-up: a small vertical clip that plays while its pop-up
 * is open (the parent group gets data-on), and opens big on click.
 * Stand-in clips until the association's TikTok links arrive.
 */
export function TiktokPop({ clip, k }: { clip: Clip; k: number }) {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState<Clip | null>(null);

  useEffect(() => {
    const el = ref.current;
    const v = video.current;
    const group = el?.closest("[data-pop-group]");
    if (!el || !v || !group) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sync = () => {
      if (group.hasAttribute("data-on")) {
        if (!v.getAttribute("src")) v.src = clip.video;
        v.play().catch(() => {});
      } else v.pause();
    };
    const mo = new MutationObserver(sync);
    mo.observe(group, { attributes: true, attributeFilter: ["data-on"] });
    return () => mo.disconnect();
  }, [clip.video]);

  return (
    <article ref={ref} className="pop" data-kind="tiktok" style={{ "--k": k } as React.CSSProperties}>
      <div className="pop-head">
        <span className="pop-app pop-app-tt" aria-hidden="true">
          <LogoMark />
        </span>
        <span className="pop-from">TikTok · {org.tiktok}</span>
        <span className="pop-time">acum</span>
      </div>
      <button type="button" className="pop-tt" onClick={() => setOpen(clip)} aria-label={`Pornește clipul: ${clip.title}`}>
        <span className="pop-tt-frame">
          <video ref={video} poster={clip.poster} muted loop playsInline preload="none" style={{ objectPosition: clip.pos }} />
          <span className="pop-tt-play" aria-hidden="true">
            ▶
          </span>
        </span>
        <span className="pop-tt-text">
          <strong>{clip.title}</strong>
          <span>Vezi clipul</span>
        </span>
      </button>
      <ClipDialog clip={open} onClose={() => setOpen(null)} handle={org.tiktok} url={org.tiktokUrl} />
    </article>
  );
}
