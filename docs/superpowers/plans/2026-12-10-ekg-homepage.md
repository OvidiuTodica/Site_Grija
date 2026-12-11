# /ekg "O zi de caravană" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a third homepage at `/ekg`: one day of the caravan from sunrise to dusk. Scrolling moves a camera along a glossy 3D ECG ribbon over a colour-shifting sky, and each beat is a section.

**Architecture:** HTML sections in normal flow, with a fixed full-screen R3F canvas behind them. A small progress store (scroll progress and velocity, from GSAP ScrollTrigger) and a beat clock feed both the 3D scene and CSS variables. Without WebGL, or under reduced motion, the same sections show static day gradients from one shared palette file.

**Tech Stack:** Next.js 16 App Router, React 19, R3F 9 + drei 10 + three 0.187, GSAP 3.15 + ScrollTrigger + @gsap/react, Lenis 1.3 (new), Tailwind v4, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-10-ekg-homepage-design.md` (extends `2026-12-10-homepage-designs-design.md`)

## Global Constraints

- Route `/ekg`; /clasic and /modern unchanged. Same branch `feat/homepage-designs`.
- Romanian copy from `src/content/placeholder.ts`, comma-below ș/ț.
- 3D lazy: `next/dynamic` `ssr:false`, after `requestIdleCallback`. No canvas under `prefers-reduced-motion: reduce` or without WebGL.
- A 3D chunk failure or crash must leave the page whole (import `.catch` + error boundary, as in `src/components/modern/heart/HeartVisual.tsx`).
- No HDR/texture downloads. `dpr` max 1.75 desktop, 1.25 under 768px. Frame loop paused when the tab is hidden.
- No scroll-jacking: no pin, no snap. Lenis smooth scroll only when motion is allowed.
- Text AA contrast (4.5:1 body, 3:1 large) on every stop's fallback background.
- No violet. Brand ink teal `#0b7781` family.
- Heading/body font: Bricolage Grotesque via `next/font/google`, subsets `latin`, `latin-ext`.
- Done = Playwright at 390 and 1440, suite green, `npm run lint` and `npm run build` clean.

## Review Focus

1. Text contrast mid-transition: when the sky is between two stops, light text or glass cards may drop under AA. Expect cards that keep their own surface.
2. iOS/Android address bar: the fixed canvas must not jump or leave a gap when the toolbar hides (`100lvh` canvas).
3. Nav anchor links with Lenis: a click must land with the heading visible under the fixed nav (`scroll-margin-top`), and keyboard focus must follow.
4. Keyboard focus never hides under the fixed nav, and the focus ring stays visible on every stop colour.
5. Background tab or off-screen: frame loop stops, no runaway GPU.

---

### Task 1: Static page, day palette and fallbacks

**Files:**
- Create: `src/components/ekg/day.ts`, `src/components/ekg/ekg.css`, `src/components/ekg/Nav.tsx`, `src/components/ekg/Sections.tsx`, `src/app/ekg/page.tsx`
- Modify: `src/app/page.tsx` (add a link to /ekg), `tests/smoke.spec.ts` (add /ekg to the route list)
- Test: `tests/ekg.spec.ts`

**Interfaces:**
- Produces `day.ts`: `export type Stop = { id: string; label: string; sky: [string, string, string]; ink: "dark" | "light" }` and `export const stops: Stop[]`, with 6 stops in this order of ids: `acasa`, `ce-facem`, `actiuni`, `din-teren`, `despre`, `implica-te`. `sky` is the three hex colours for that time of day: sunrise → morning → midday → afternoon → golden hour → dusk.
- Produces markup: each section is `<section id={stop.id} data-stop={index} class="ekg-stop">`, with its fallback gradient from `stop.sky` set as CSS vars `--s1 --s2 --s3`. The wrapper is `<div class="ekg" data-progress="0">`. The footer has `id="contact"`.
- Nav: fixed, `data-test="ekg-nav"`. Phone menu is a `<details data-test="mobile-menu">` with summary "Meniu" (as in /modern). Desktop links are visible at ≥1024px, plus a Donează button and a beat dot `[data-test=beat-dot]`.
- Sections reuse the content shape of /modern: hero (h1, two buttons), 4 services, the places list plus `routeD`/`placeDots` from `src/components/modern/Places.tsx` (static drawn route), a video rail with 5 vertical phone cards (`data-test="video-card"`), stats and steps, and closing Donează/Voluntar with footer.
- Photo slots: rounded placeholder frames `[data-test=photo-slot]` beside the hero and the services, with a `data-slot` name so real files can drop in later. Task 2 adds a small parallax to them, motion allowed only.

- [ ] **Step 1: Write the failing tests** in `tests/ekg.spec.ts`:
  - `"ekg sections follow the day"`: at 1440, `.ekg-stop` count is 6, and ids in order equal the six ids above.
  - `"reduced motion: no canvas, every stop has a coloured background"`: context with `reducedMotion:"reduce"`. After 2500ms, `canvas` count is 0. For each `.ekg-stop`, computed `backgroundImage` contains `"gradient"`.
  - `"text meets AA on each stop"`: under reduced motion, for each stop's h1/h2 and first `p`, run the contrast helper from `tests/review-fixes.spec.ts` (move it to `tests/helpers/contrast.ts` and import it in both files). The ratio is ≥ 3 for headings and ≥ 4.5 for `p`. The background is the gradient's first colour from `--s1`; read the CSS var when the background is a gradient.
  - `"phone menu targets exist"` at 390: open Meniu, then every `[data-test=mobile-menu] a[href^='#']` target has count 1.
  - `tests/smoke.spec.ts`: add `/ekg` so it gets "renders h1", "no horizontal overflow" and "h1 visible without JS". Also add, for every route, "no horizontal overflow after scrolling to the bottom" (scroll to the end, wait 500ms, then `scrollWidth <= innerWidth`).
- [ ] **Step 2: Run** `npx playwright test tests/ekg.spec.ts tests/smoke.spec.ts`. Expected: the /ekg tests FAIL (404). Existing routes still pass the new overflow test. If one fails, that is a real bug: fix it in this task and ledger it.
- [ ] **Step 3: Implement.**
  - Page with Bricolage Grotesque.
  - `ekg.css`:
    - `.ekg-stop` has `min-height: 100svh`, `scroll-margin-top: 88px`, and `background: linear-gradient(160deg, var(--s1), var(--s2) 55%, var(--s3))`.
    - When `.ekg[data-scene="on"]` is set, `.ekg-stop` background is `transparent`.
    - Glass card class `.ekg-card`: a semi-opaque surface (`rgb(255 255 255 / .72)` on day stops, `rgb(8 30 36 / .6)` on dusk) with `backdrop-filter: blur(14px)`, used behind body text. Text colour follows `stop.ink`.
    - Focus ring: 3px, dark on light stops, `#ffe2c8` on dusk.
  - Pick hex values so the AA test passes.
- [ ] **Step 4: Run** the same command. Expected: PASS. Then run `npx playwright test`. Expected: all green.
- [ ] **Step 5: Commit** `feat: /ekg static day page with fallbacks`.

### Task 2: Smooth scroll, progress store and beat clock

**Files:**
- Create: `src/components/ekg/motion/progress.ts`, `src/components/ekg/motion/useSmoothScroll.ts`, `src/components/ekg/motion/useBeat.ts`, `src/components/ekg/motion/EkgMotion.tsx`
- Modify: `src/app/ekg/page.tsx` (mount `<EkgMotion />`), `package.json` (add `lenis@^1.3.30`)
- Test: `tests/ekg-motion.spec.ts`

**Interfaces:**
- `progress.ts`: `export const progress = { value: 0, velocity: 0 }`. It is a plain mutable object, read by the scene in `useFrame`. `export function beat(seconds: number): number` returns 0..1, a lub-dub at 60 bpm (same shape as `beat()` in `HeartCanvas.tsx`; move that function here and import it in both).
- `EkgMotion` (client, renders null):
  - When motion is allowed, starts Lenis (`autoRaf:false`, driven by `gsap.ticker`, `lenis.on('scroll', ScrollTrigger.update)`).
  - One ScrollTrigger on `document.documentElement` (start `top top`, end `bottom bottom`) writes `progress.value` / `progress.velocity` and sets `data-progress` on `.ekg` to 3 decimals. This runs always, even under reduced motion, without Lenis.
  - The beat writes `--beat` (0..1) on `.ekg` each tick, only when motion is allowed.
  - Nav anchor clicks go through `lenis.scrollTo(target, { offset: -88 })`, then focus the target's heading (`tabIndex=-1`).
  - Each `.ekg-stop` h2 gets a one-time rise-and-fade on enter, motion allowed only (`once: true`).

- [ ] **Step 1: Write the failing tests:**
  - `"progress rises with scroll"`: goto, wait 800ms, `data-progress` is `"0.000"` or close to it. Wheel down 2000px, wait 1200ms, and `data-progress` > 0.1.
  - `"Lenis runs only when motion is allowed"`: normal context, `html` has class `lenis`. Reduced context, it does not.
  - `"beat pulses"`: normal, read `--beat` twice 300ms apart, and the values differ. Reduced: `--beat` is empty.
  - `"nav link lands with heading visible"` at 1440: click `Ce facem` in the nav, wait 1500ms, then `#ce-facem h2` has `boundingBox().y` ≥ 60 and inside the viewport.
- [ ] **Step 2: Run** `npx playwright test tests/ekg-motion.spec.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** with `useGSAP` + `gsap.matchMedia`, reverted on unmount. `npm i lenis@^1.3.30`.
- [ ] **Step 4: Run** the file, then the full suite. Expected: PASS.
- [ ] **Step 5: Commit** `feat: /ekg smooth scroll, progress and heartbeat`.

### Task 3: The 3D background (sky, ECG ribbon, camera)

**Files:**
- Create: `src/components/ekg/scene/curve.ts`, `src/components/ekg/scene/Sky.tsx`, `src/components/ekg/scene/Ribbon.tsx`, `src/components/ekg/scene/CameraRig.tsx`, `src/components/ekg/scene/EkgScene.tsx` (default export), `src/components/ekg/EkgBackground.tsx`
- Modify: `src/app/ekg/page.tsx` (mount `<EkgBackground />` as the first child of `.ekg`)
- Test: `tests/ekg-scene.spec.ts`

**Interfaces:**
- `curve.ts`: `export function buildEkgPath(beats: number): { curve: THREE.CatmullRomCurve3; stopT: number[] }`.
  - Points run along −z (forward). Each beat is a PQRST shape in y, with a gentle sway in x between beats.
  - `stopT[i]` is the curve parameter of beat i's R-peak. It is strictly increasing, `stopT[0] > 0`, and the last value is < 1.
- `EkgBackground` (client):
  - Same gate as `HeartVisual`: reduced motion or no WebGL means nothing renders.
  - After idle it loads `EkgScene` via `dynamic(() => import(...).catch(() => ({ default: () => null })), { ssr:false })`, inside an error boundary.
  - On the scene's first frame (`onReady`) it sets `data-scene="on"` on `.ekg`. On an error it removes it, so the gradients come back.
  - Wrapper: `<div aria-hidden className="fixed inset-0 -z-10 h-[100lvh]" data-test="ekg-bg">`.
- `EkgScene({ onReady })`: a Canvas with `frameloop` set to `"never"` while `document.hidden`. It uses `dpr` `[1, 1.75]` on desktop and `[1, 1.25]` under 768px.
  - `<Sky />`: a full-screen quad (`depthWrite:false`, rendered first) with a fragment shader. It mixes 3 soft blobs from colours interpolated between `stops[i].sky` and `stops[i+1].sky` by `progress.value`, plus fine grain. Blob drift speed is `0.05 + min(abs(velocity), 2) * 0.1`.
  - `<Ribbon />`: a `TubeGeometry` on the curve, with radius 0.06 and 900 tubular segments (400 under 768px). It uses `meshPhysicalMaterial` (clearcoat 1, iridescence 0.6 on desktop only, deep teal), with `onBeforeCompile` adding a moving highlight band whose position runs along the tube's uv.x each beat. Emissive intensity is `0.25 + beat(t) * 0.6`.
  - `<CameraRig />`: target `curve.getPointAt(p)` + `(0, 0.35, 1.6)`, looking at `curve.getPointAt(min(p + 0.02, 1))`. `p` maps `progress.value` through `stopT` piecewise, so the stops line up with the sections. Movement is damped with `THREE.MathUtils.damp` (lambda 4).
  - Lighting: drei `Environment` with `Lightformer`s only, `frames={1}`.

- [ ] **Step 1: Write the failing tests:**
  - `"scene mounts and the page switches to the transparent sections"`: `canvas` count is 1 within 15s, and `.ekg` has `data-scene="on"`.
  - `"camera follows scroll"`: expose `window.__ekgCam` (camera z, read-only, set in `CameraRig` only when `process.env.NODE_ENV !== "production"`). Read it, wheel 3000px, wait 1500ms, and z has decreased.
  - `"reduced motion: no canvas"` and `"no WebGL: no canvas, no errors"`: same as `tests/heart.spec.ts`.
  - `"3D chunk blocked keeps the page"`: same route abort as `tests/review-fixes.spec.ts`. Donează, h1 and the stop gradients (`data-scene` absent) stay visible.
- [ ] **Step 2: Run** `npx playwright test tests/ekg-scene.spec.ts`. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** the file, then the full suite and `npx tsc --noEmit`. Expected: PASS and clean.
- [ ] **Step 5: Commit** `feat: /ekg 3D sky, ECG ribbon and scroll camera`.

### Task 4: Look, feel and finish

**Files:** any under `src/components/ekg/`, `src/app/ekg/page.tsx`

- [ ] **Step 1:** Playwright screenshots of each stop at 1440×900 and 390×844, with WebGL and under reduced motion. Fix anything that overlaps, is cut off, crowded or low-contrast. Check that each spike frames its section, that the colours read as sunrise → dusk, and that no violet appears.
- [ ] **Step 2:** Look at the Review Focus list item by item in the browser, and fix what fails. A fix that changes behaviour gets a test first.
- [ ] **Step 3: Run** `npx playwright test`, `npm run lint` and `npm run build`. Expected: all green, and the `/ekg` route is listed as static.
- [ ] **Step 4: Commit** `feat: /ekg polish`.
