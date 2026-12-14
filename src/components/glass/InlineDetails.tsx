"use client";

import { useEffect, useRef } from "react";
import { widgetGroups } from "./widgets";

/**
 * Phones only (hidden on bigger screens, where GlassLayer shows them): a chapter's
 * details as glass cards in the page, right under its words. The film holds
 * its scene while they scroll past (data-hold-end tells StoryMotion where the
 * hold ends), then moves on to the next chapter.
 */
export function InlineDetails({ chapter }: { chapter: number }) {
  const root = useRef<HTMLDivElement>(null);
  const group = widgetGroups.find((g) => g.chapter === chapter);

  // data-on while on screen: a TikTok card plays only then
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-on", e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!group) return null;
  return (
    <div ref={root} className="gi" data-group data-hold-end>
      <p className="gi-head">Pe scurt</p>
      {group.widgets.map((w) => (
        <article key={w.id} className="gw" data-size={w.size}>
          {w.node}
        </article>
      ))}
    </div>
  );
}
