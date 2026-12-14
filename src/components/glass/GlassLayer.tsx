"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FileText, HandHeart, Phone } from "lucide-react";
import { CopyButton } from "@/components/designs/ui";
import { groupIban, org, tel } from "@/components/designs/data";
import { chapters } from "@/components/poveste/chapters";
import { widgetGroups } from "./widgets";
import "./glass.css";

const REST = 0.1;
const SPAN = 0.32;
const GO = 1300;
const COME = 700;
const phoneQuery = "(max-width: 760px)";

/** The floating glass dock: where you are in the story, and the three ways to help. */
function Dock() {
  const [give, setGive] = useState(false);

  useEffect(() => {
    if (!give) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setGive(false);
    const onDown = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest(".gd-give, .gd-give-btn")) setGive(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [give]);

  return (
    <nav className="gd" aria-label="Povestea și cum ajuți">
      <ol className="gd-steps" role="list" aria-hidden="true">
        {chapters.map((c, i) => (
          <li key={c.id} data-step={i}>
            <span />
          </li>
        ))}
      </ol>
      <p className="gd-now" aria-live="polite" data-now>
        {chapters[0].kicker}
      </p>
      <div className="gd-acts">
        <a className="gd-btn" href={tel(org.phones[0])}>
          <Phone size={17} />
          <span>Sună</span>
        </a>
        <Link className="gd-btn" href="/formular-230">
          <FileText size={17} />
          <span>230</span>
        </Link>
        <button
          type="button"
          className="gd-btn gd-btn-main gd-give-btn"
          aria-expanded={give}
          aria-controls="gd-give"
          onClick={() => setGive((v) => !v)}
        >
          <HandHeart size={17} />
          <span>Donează</span>
        </button>
      </div>
      <div className="gd-give" id="gd-give" data-open={give || undefined} inert={!give}>
        <p className="gw-eye">Cont RON · {org.bank}</p>
        <p className="gw-iban">{groupIban(org.ibanRon)}</p>
        <div className="gw-row gw-row-end">
          <a className="gw-meta" href="#contact" onClick={() => setGive(false)}>
            Toate conturile
          </a>
          <CopyButton value={org.ibanRon} label="Copiază IBAN" className="gw-copy" />
        </div>
      </div>
    </nav>
  );
}

/**
 * Mock-up "sticlă": each chapter's details as a bento of glass widgets that
 * curve around you in space, opposite the words. At a stop they rise out of
 * the scene one after another; scroll on and they fly past the camera. The
 * pointer tilts them and moves the light on their edges. A glass dock keeps
 * the story's progress and the ways to help on screen the whole time.
 * Phones: the widgets become a swipeable cover-flow row above the dock.
 */
export function GlassLayer() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = root.current;
    const story = document.querySelector<HTMLElement>(".poveste");
    if (!layer || !story) return;
    const groups = Array.from(layer.querySelectorAll<HTMLElement>("[data-group]"));
    const grids = groups.map((g) => g.querySelector<HTMLElement>(".gc-grid")!);
    const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter] [data-card]"));
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".poveste [data-chapter]"));
    const steps = Array.from(layer.querySelectorAll<HTMLElement>("[data-step]"));
    const now = layer.querySelector<HTMLElement>("[data-now]");
    const end = document.querySelector<HTMLElement>("[data-story-end]");
    const canvas = story.querySelector<HTMLCanvasElement>(".film");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    const phone = window.matchMedia(phoneQuery);

    // each widget turns toward the middle of the screen: together they curve around you
    const curve = (grid: HTMLElement) => {
      const W = window.innerWidth;
      const gl = grid.getBoundingClientRect().left - (phone.matches ? grid.scrollLeft : 0);
      grid.querySelectorAll<HTMLElement>(".gw").forEach((w) => {
        const cx = gl + w.offsetLeft + w.offsetWidth / 2;
        const off = (cx - W / 2) / W;
        const ry = phone.matches ? -off * 55 : -off * 34;
        w.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        w.style.setProperty("--tz", `${(-Math.abs(off) * (phone.matches ? 160 : 60)).toFixed(1)}px`);
      });
    };
    const layout = () => grids.forEach(curve);
    const onGridScroll = (e: Event) => curve(e.currentTarget as HTMLElement);
    grids.forEach((g) => g.addEventListener("scroll", onGridScroll, { passive: true }));

    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;
    let mx = -1;
    let my = -1;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      mx = e.clientX;
      my = e.clientY;
    };

    const on = new Set<number>();
    let current = -1;
    let raf = 0;
    const tick = () => {
      const H = window.innerHeight;
      const still = reduce.matches || !canvas?.classList.contains("is-ready");
      layer.toggleAttribute("data-static", still);
      const pastEnd = !!end && end.getBoundingClientRect().top < H * 0.6;

      if (!still && fine.matches) {
        px += (tx - px) * 0.07;
        py += (ty - py) * 0.07;
        layer.style.setProperty("--px", px.toFixed(4));
        layer.style.setProperty("--py", py.toFixed(4));
      }

      groups.forEach((g) => {
        const c = Number(g.dataset.chapter);
        if (still) {
          g.toggleAttribute("data-on", !pastEnd && Number(story.dataset.active ?? 0) === c);
          g.style.setProperty("--fly", "0");
          g.style.setProperty("--fade", "1");
          return;
        }
        const card = cards[c];
        if (!card) return;
        const r = card.getBoundingClientRect();
        // the opening rests at the top of the page, not where its words are centred
        const d = c === 0 ? -window.scrollY / H : (r.top + r.height / 2 - H / 2) / H;
        const a = Math.min(1, Math.max(0, (Math.abs(d) - REST * 0.6) / SPAN));
        const e = a * a;
        g.style.setProperty("--fly", (d > 0 ? -COME * e : GO * e).toFixed(1));
        g.style.setProperty("--fade", Math.max(0, 1 - a * 1.3).toFixed(3));
        if (pastEnd || a >= 0.8) on.delete(c);
        else if (Math.abs(d) < REST) on.add(c);
        g.toggleAttribute("data-on", on.has(c));
        g.toggleAttribute("data-gone", a >= 0.8);
      });

      // the light on the glass follows the pointer
      if (mx >= 0) {
        layer.querySelectorAll<HTMLElement>(".gc[data-on] .gw").forEach((w) => {
          const r = w.getBoundingClientRect();
          w.style.setProperty("--mx", `${(mx - r.left).toFixed(0)}px`);
          w.style.setProperty("--my", `${(my - r.top).toFixed(0)}px`);
        });
      }

      // dock: how far through the story, and which chapter
      const y = window.scrollY + H / 2;
      let active = 0;
      sections.forEach((s, i) => {
        const top = s.offsetTop;
        const next = sections[i + 1]?.offsetTop ?? top + s.offsetHeight;
        const p = Math.min(1, Math.max(0, (y - top) / (next - top)));
        if (y >= top) active = i;
        steps[i]?.style.setProperty("--p", p.toFixed(3));
      });
      if (active !== current && now) {
        current = active;
        now.textContent = chapters[active]?.kicker ?? "";
      }
      raf = requestAnimationFrame(tick);
    };

    layout();
    document.fonts?.ready.then(layout);
    window.addEventListener("resize", layout);
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", layout);
      window.removeEventListener("pointermove", onMove);
      grids.forEach((g) => g.removeEventListener("scroll", onGridScroll));
    };
  }, []);

  return (
    <div ref={root} className="glass">
      {widgetGroups.map((g, gi) => (
        <section
          key={g.chapter}
          className="gc"
          data-group={gi}
          data-chapter={g.chapter}
          data-side={chapters[g.chapter]?.side ?? "left"}
          aria-label={`Detalii: ${chapters[g.chapter]?.kicker ?? ""}`}
        >
          {/* data-lenis-prevent: on phones this row is swiped sideways, not the page */}
          <div className="gc-grid" data-lenis-prevent>
            {g.widgets.map((w, k) => (
              <article
                key={w.id}
                className="gw"
                data-size={w.size}
                style={{ "--k": k } as React.CSSProperties}
                onClick={(e) => {
                  // phones: tap a widget to see all of it
                  if (!window.matchMedia(phoneQuery).matches) return;
                  if ((e.target as HTMLElement).closest("a, button, summary")) return;
                  e.currentTarget.toggleAttribute("data-open");
                }}
              >
                {w.node}
              </article>
            ))}
          </div>
        </section>
      ))}
      <Dock />
    </div>
  );
}
