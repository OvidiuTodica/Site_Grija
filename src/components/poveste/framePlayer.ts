/**
 * Draws the story film as a sequence of still frames on a canvas. Every frame
 * is a picture that is already decoded when it is needed, so scrolling (also
 * backwards) shows it at once: no video seeking.
 *
 * Loading: the first few seconds come in full, then the rest in waves (every
 * 16th frame, then every 8th, 4th, 2nd, all), so a coarse version of the whole
 * story is ready early and fills in. Frames near the scroll position always
 * jump the queue.
 *
 * Memory: frames are kept compressed (Blob) and only a small window around the
 * scroll position is decoded into bitmaps; far ones are released.
 *
 * Between two frames the next one is blended in by the fraction of the way
 * there, which keeps slow scrolling smooth at 12 frames per second.
 */

export type FrameSet = {
  count: number;
  fps: number;
  url: (i: number) => string;
};

const PARALLEL = 6;
const AHEAD = 10;
const BEHIND = 4;
const KEEP_DECODED = 40;

export function createFramePlayer(canvas: HTMLCanvasElement, set: FrameSet, onFirstFrame: () => void) {
  const { count } = set;
  const ctx = canvas.getContext("2d", { alpha: false });
  const blobs: (Blob | undefined)[] = new Array(count);
  const bitmaps = new Map<number, ImageBitmap>();
  const fetching = new Set<number>();
  const decoding = new Set<number>();
  const abort = new AbortController();
  let disposed = false;
  let frame = 0; // fractional frame position
  let drawn = "";
  let painted = false;

  /* ---------- loading ---------- */
  const order: number[] = [];
  const queued = new Uint8Array(count);
  const add = (i: number) => {
    if (i >= 0 && i < count && !queued[i]) {
      queued[i] = 1;
      order.push(i);
    }
  };
  for (let i = 0; i < Math.min(count, set.fps * 3); i++) add(i);
  for (const stride of [16, 8, 4, 2, 1]) for (let i = 0; i < count; i += stride) add(i);
  let cursor = 0;

  const wanted = (i: number) => i >= 0 && i < count && !blobs[i] && !fetching.has(i);
  const nextToFetch = () => {
    const c = Math.floor(frame);
    for (let d = 0; d <= AHEAD * 2; d++) {
      if (wanted(c + d)) return c + d;
      if (d <= BEHIND && wanted(c - d)) return c - d;
    }
    while (cursor < order.length && !wanted(order[cursor])) cursor++;
    return cursor < order.length ? order[cursor] : -1;
  };

  const pump = () => {
    while (!disposed && fetching.size < PARALLEL) {
      const i = nextToFetch();
      if (i < 0) return;
      fetching.add(i);
      fetch(set.url(i), { signal: abort.signal })
        .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
        .then((b) => {
          blobs[i] = b;
          if (Math.abs(i - frame) <= AHEAD + 2) decodeAround();
        })
        .catch(() => {})
        .finally(() => {
          fetching.delete(i);
          pump();
        });
    }
  };

  /* ---------- decoding ---------- */
  const decode = (i: number) => {
    const b = blobs[i];
    if (!b || bitmaps.has(i) || decoding.has(i)) return;
    decoding.add(i);
    createImageBitmap(b)
      .then((bmp) => {
        if (disposed) return bmp.close();
        bitmaps.set(i, bmp);
        drawn = ""; // a better frame may be available now
        evict();
      })
      .catch(() => {})
      .finally(() => decoding.delete(i));
  };
  const decodeAround = () => {
    const c = Math.floor(frame);
    for (let d = 0; d <= AHEAD; d++) {
      decode(c + d);
      if (d <= BEHIND) decode(c - d);
    }
  };
  const evict = () => {
    if (bitmaps.size <= KEEP_DECODED) return;
    const far = [...bitmaps.keys()].sort((a, b) => Math.abs(b - frame) - Math.abs(a - frame));
    for (const i of far.slice(0, bitmaps.size - KEEP_DECODED)) {
      bitmaps.get(i)?.close();
      bitmaps.delete(i);
    }
  };

  /* ---------- drawing ---------- */
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * dpr);
    const h = Math.round(canvas.clientHeight * dpr);
    if (w && h && (canvas.width !== w || canvas.height !== h)) {
      canvas.width = w;
      canvas.height = h;
      drawn = "";
    }
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  const cover = (bmp: ImageBitmap, alpha: number) => {
    if (!ctx) return;
    const s = Math.max(canvas.width / bmp.width, canvas.height / bmp.height);
    const w = bmp.width * s;
    const h = bmp.height * s;
    ctx.globalAlpha = alpha;
    ctx.drawImage(bmp, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
  };

  /** the decoded frame closest to i, looking back first (so motion never runs ahead) */
  const nearest = (i: number) => {
    for (let d = 0; d < count; d++) {
      const back = bitmaps.get(i - d);
      if (back) return [i - d, back] as const;
      const fwd = bitmaps.get(i + d);
      if (fwd) return [i + d, fwd] as const;
      if (i - d < 0 && i + d >= count) break;
    }
    return null;
  };

  const render = () => {
    if (!ctx || disposed) return;
    const i0 = Math.floor(frame);
    const mix = frame - i0;
    const base = nearest(i0);
    if (!base) return;
    const next = base[0] === i0 && mix > 0.02 ? bitmaps.get(i0 + 1) : undefined;
    const key = `${base[0]}|${next ? mix.toFixed(2) : 0}|${canvas.width}x${canvas.height}`;
    if (key === drawn) return;
    drawn = key;
    cover(base[1], 1);
    if (next) cover(next, mix);
    if (!painted) {
      painted = true;
      onFirstFrame();
    }
  };

  pump();
  decodeAround();

  return {
    /** move to a time in the film (seconds) and draw it */
    show(seconds: number) {
      const f = Math.max(0, Math.min(count - 1, seconds * set.fps));
      if (Math.floor(f) !== Math.floor(frame)) {
        frame = f;
        decodeAround();
        pump();
      } else frame = f;
      render();
    },
    dispose() {
      disposed = true;
      abort.abort();
      ro.disconnect();
      bitmaps.forEach((b) => b.close());
      bitmaps.clear();
    },
  };
}
