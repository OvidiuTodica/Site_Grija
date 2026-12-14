"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { ClipDialog, type Clip as ClipT } from "@/components/designs/ui";
import { org } from "@/components/designs/data";

/**
 * A TikTok as a glass widget: a muted loop that plays only while its chapter's
 * widgets are on screen, and opens big on click. Stand-in clips for now.
 */
export function Clip({ clip }: { clip: ClipT }) {
  const video = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState<ClipT | null>(null);

  useEffect(() => {
    const v = video.current;
    const group = v?.closest("[data-group]");
    if (!v || !group) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sync = () => {
      if (group.hasAttribute("data-on")) {
        if (!v.getAttribute("src")) v.src = clip.video;
        v.play().catch(() => {});
      } else v.pause();
    };
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(group, { attributes: true, attributeFilter: ["data-on"] });
    return () => mo.disconnect();
  }, [clip.video]);

  return (
    <>
      <button type="button" className="gw-clip" onClick={() => setOpen(clip)} aria-label={`Pornește clipul: ${clip.title}`}>
        <video ref={video} poster={clip.poster} muted loop playsInline preload="none" style={{ objectPosition: clip.pos }} />
        <span className="gw-clip-bar">
          <span className="gw-clip-play" aria-hidden="true">
            <Play size={12} fill="currentColor" />
          </span>
          <span>
            <small>TikTok</small>
            {clip.title}
          </span>
        </span>
      </button>
      <ClipDialog clip={open} onClose={() => setOpen(null)} handle={org.tiktok} url={org.tiktokUrl} />
    </>
  );
}
