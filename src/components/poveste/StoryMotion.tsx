"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { chapters as story, film } from "./chapters";
import { createFramePlayer } from "./framePlayer";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** how fast the shown frame catches up with the scroll (per second); higher = tighter */
const FOLLOW = 14;
/** around each stop the picture holds still for this much scroll (share of the screen height, each side) */
const HOLD = 0.16;
/**
 * A stop rests at least MIN_REST ms. After that, a new push moves on at once;
 * only a dying trackpad momentum tail (pushes getting smaller) is still
 * swallowed, and never longer than MAX_REST. With no input at all the rest
 * ends after QUIET ms of silence.
 */
const MIN_REST = 450;
const MAX_REST = 1500;
const QUIET = 250;

type Stop = { y: number; t: number; card: HTMLElement | null };

/**
 * Where a chapter's words rest on screen (share of the screen height, at
 * their middle). Phones rest them a little higher, so the first of the
 * details under them already shows.
 */
export function restLine() {
  return window.matchMedia("(max-width: 760px)").matches ? 0.4 : 0.5;
}

/**
 * A stop for every chapter: the scroll position where its words are centred
 * on screen, and the film time of its resting scene. Content in a chapter
 * marked data-hold-end (and shown) keeps the scene still until its end is on
 * screen. The help block gets one last stop. Measured from the layout, so it
 * follows resizes.
 */
function measureStops(root: HTMLElement, sections: HTMLElement[]): Stop[] {
  const vh = window.innerHeight;
  const max = document.documentElement.scrollHeight - vh;
  const stops: Stop[] = sections.flatMap((el, i) => {
    const card = el.querySelector<HTMLElement>("[data-card]");
    const t = story[i]?.at ?? 0;
    let y = 0;
    if (i > 0 && card) {
      const r = card.getBoundingClientRect();
      y = r.top + window.scrollY + r.height / 2 - vh * restLine();
    }
    const out: Stop[] = [{ y, t, card }];
    const hold = el.querySelector<HTMLElement>("[data-hold-end]");
    if (hold && hold.getClientRects().length) {
      out.push({ y: hold.getBoundingClientRect().bottom + window.scrollY - vh * 0.8, t, card: null });
    }
    return out;
  });
  const help = root.querySelector<HTMLElement>(".help-in");
  if (help) {
    stops.push({ y: help.getBoundingClientRect().top + window.scrollY - vh * 0.18, t: film.end, card: null });
  }
  let prev = -1;
  for (const s of stops) {
    s.y = Math.round(Math.min(max, Math.max(prev + 1, s.y)));
    prev = s.y;
  }
  return stops;
}

const easeInOut = (p: number) => 0.5 - 0.5 * Math.cos(Math.PI * p);

/**
 * Film time for a scroll position: still around each stop, and between two
 * stops the camera eases out of one scene and into the next, like a dolly.
 */
function timeForScroll(y: number, stops: Stop[]) {
  const hold = window.innerHeight * HOLD;
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i].y + hold;
    const b = stops[i + 1].y - hold;
    if (y <= a) return stops[i].t;
    if (y < b) return stops[i].t + easeInOut((y - a) / (b - a)) * (stops[i + 1].t - stops[i].t);
  }
  return stops[stops.length - 1]?.t ?? 0;
}

/**
 * Soft stops. Each wheel or touch push is checked before it is applied: if it
 * would carry the page past the next stop, the page glides to that stop
 * instead and rests there until the push (and a trackpad's momentum) has died
 * down; the next push moves on. A big flick therefore never skips a chapter.
 * Keyboard, scrollbar and links scroll natively and are never held.
 */
function createSoftStops(lenis: Lenis, getStops: () => Stop[]) {
  let holding = false;
  let restFrom = 0; // when the glide reached the stop (0 while still gliding)
  let lastInput = 0;
  let lastSize = 0;
  let timer = 0;

  const unhold = () => {
    window.clearTimeout(timer);
    holding = false;
    lenis.unlock();
  };
  const release = () => {
    const now = performance.now();
    if (now - restFrom >= MIN_REST && now - lastInput >= QUIET) unhold();
    else timer = window.setTimeout(release, 60);
  };

  /**
   * While resting: is this push a new scroll (move on) or the tail of the
   * last one (keep resting)? Momentum tails shrink push by push; mouse-wheel
   * clicks and a fresh swipe don't.
   */
  const isNewScroll = (size: number, now: number) => {
    if (!restFrom || now - restFrom < MIN_REST) return false;
    if (now - restFrom >= MAX_REST) return true;
    if (now - lastInput > 120) return true; // a push after a short pause
    if (size > lastSize * 1.3 + 2) return true; // pushes clearly growing: a new swipe
    return size >= 40 && size >= lastSize; // big steady pushes: mouse-wheel clicks
  };

  const glideTo = (y: number) => {
    holding = true;
    restFrom = 0;
    lenis.lock(); // wheel and touch are swallowed until the rest ends
    const distance = Math.abs(y - lenis.animatedScroll) / window.innerHeight;
    lenis.scrollTo(y, {
      duration: gsap.utils.clamp(0.55, 1.3, 0.45 + distance * 0.35),
      easing: (x) => 1 - (1 - x) ** 4,
      force: true,
      onComplete: () => {
        restFrom = performance.now();
        release();
      },
    });
  };

  /** Lenis calls this for every wheel or touch event, before using it */
  const check = ({ deltaY, event }: { deltaY: number; event: WheelEvent | TouchEvent }) => {
    if (event.ctrlKey) return true; // pinch zoom
    if (holding) {
      const now = performance.now();
      const size = Math.abs(deltaY);
      const moveOn = isNewScroll(size, now);
      lastInput = now;
      lastSize = size;
      if (!moveOn) return true; // Lenis is locked, so it swallows the event
      unhold(); // and this push carries on below, toward the next stop
    }
    // a finger lifted: Lenis turns the swipe speed into a fling of this size
    const delta =
      event.type === "touchend" ? Math.sign(deltaY) * Math.abs(lenis.velocity) ** lenis.options.touchInertiaExponent : deltaY;
    if (!delta) return true;
    const stops = getStops();
    const from = lenis.targetScroll;
    const to = from + delta;
    if (delta > 0) {
      const next = stops.find((s) => s.y > from + 1);
      if (next && to > next.y) glideTo(next.y);
    } else {
      const prev = stops.findLast((s) => s.y < from - 1);
      if (prev && to < prev.y) glideTo(prev.y);
    }
    return true;
  };

  const dispose = () => {
    window.clearTimeout(timer);
    if (holding) lenis.unlock();
  };
  return { check, dispose };
}

/**
 * Upright phones and tablets get the tall 9:16 frames, so the whole scene
 * fits the screen instead of a thin middle strip. Other small screens get the
 * small wide frames. Bigger screens get the 1920px frames only when the canvas
 * is wider than 1440 device pixels (where 1280px frames would be stretched)
 * and the visitor has not asked to save data.
 */
function pickFrameSet() {
  if (window.matchMedia("(orientation: portrait) and (max-width: 1024px)").matches) return film.tall;
  if (window.matchMedia("(max-width: 760px)").matches) return film.small;
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  const devicePx = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
  return devicePx > 1440 && !saveData ? film.large : film.medium;
}

/**
 * Ties the story film to the scroll: frames drawn on one canvas, the time
 * eased toward the scroll position, the words fading in and out around their
 * stop.
 */
function scrubFrames(canvas: HTMLCanvasElement, getStops: () => Stop[]) {
  const dir = pickFrameSet();
  const player = createFramePlayer(
    canvas,
    { count: film.count, fps: film.fps, url: (i) => `${dir}/${String(i).padStart(4, "0")}.webp` },
    () => canvas.classList.add("is-ready"),
  );

  let shown = -1;
  const tick = (_time: number, deltaMs: number) => {
    const stops = getStops();
    if (!stops.length) return;
    const y = window.scrollY;
    const target = timeForScroll(y, stops);
    if (shown < 0) shown = target;
    else {
      shown += (target - shown) * (1 - Math.exp((-FOLLOW * deltaMs) / 1000));
      if (Math.abs(target - shown) < 0.002) shown = target;
    }
    player.show(shown);

    // words: fully there around their stop, gone half a screen away
    const vh = window.innerHeight;
    for (const s of stops) {
      if (!s.card) continue;
      const d = Math.abs(y - s.y) / vh;
      const o = d <= 0.14 ? 1 : d >= 0.5 ? 0 : 1 - easeInOut((d - 0.14) / 0.36);
      const next = o.toFixed(3);
      if (s.card.style.opacity !== next) s.card.style.opacity = next;
    }
  };
  gsap.ticker.add(tick);

  return () => {
    gsap.ticker.remove(tick);
    player.dispose();
    canvas.classList.remove("is-ready");
    for (const s of getStops()) s.card?.style.removeProperty("opacity");
  };
}

/**
 * Picks the background still for the chapter on screen (always), and adds
 * smooth scroll, soft stops and the scroll-driven film when motion is
 * allowed. Everything you see behind the text comes from the film; nothing is
 * drawn here. Renders nothing.
 */
export function StoryMotion() {
  useGSAP(() => {
    const root = document.querySelector<HTMLElement>(".poveste");
    if (!root) return;
    // only the story's own chapters; anything else marked data-chapter would add film stops
    const sections = gsap.utils.toArray<HTMLElement>("[data-chapter]", root);

    sections.forEach((el, i) => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => {
          if (self.isActive) root.setAttribute("data-active", String(i));
        },
      });
    });

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let stops = measureStops(root, sections);
      const remeasure = () => {
        stops = measureStops(root, sections);
      };
      ScrollTrigger.addEventListener("refresh", remeasure);
      // the words and anything under them settle late (fonts, cards): measure again
      // whenever the page's height changes, which ScrollTrigger skips on phones
      const ro = new ResizeObserver(remeasure);
      ro.observe(document.body);

      const softStops: { check: (d: { deltaY: number; event: WheelEvent | TouchEvent }) => boolean } = {
        check: () => true,
      };
      const lenis = new Lenis({
        autoRaf: false,
        lerp: 0.1,
        // on touch screens Lenis drives the swipe too, so the stops catch flings there as well
        syncTouch: window.matchMedia("(pointer: coarse)").matches,
        virtualScroll: (data) => softStops.check(data),
      });
      const stopper = createSoftStops(lenis, () => stops);
      softStops.check = stopper.check;
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      // people who asked to save data keep the stills
      const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
      const canvas = root.querySelector<HTMLCanvasElement>("canvas.film");
      const stopFilm = canvas && !saveData ? scrubFrames(canvas, () => stops) : () => {};

      return () => {
        stopFilm();
        stopper.dispose();
        ScrollTrigger.removeEventListener("refresh", remeasure);
        ro.disconnect();
        gsap.ticker.remove(raf);
        lenis.destroy();
      };
    });
  });

  return null;
}
