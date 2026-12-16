"use client";

import { useSyncExternalStore } from "react";

const WIDE = "(min-width: 761px)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * The formular230.ro form, framed in our page on wide screens only.
 * Phones get the "open" button instead (signing needs the whole screen),
 * so the frame is not mounted there at all; a CSS-hidden iframe would still load.
 */
export function F230Frame({ src }: { src: string }) {
  const wide = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );
  if (!wide) return null;
  return (
    <>
      <div className="f-online-frame">
        <iframe
          src={src}
          title="Formularul 230 online pentru Asociația Grijă pentru Viață Timiș, pe formular230.ro"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <p className="f-online-note">
        Formularul e găzduit gratuit de formular230.ro. Dacă nu se încarcă sau nu te lasă să trimiți, deschide-l{" "}
        <a href={src} target="_blank" rel="noreferrer">
          într-o pagină nouă
        </a>
        .
      </p>
    </>
  );
}
