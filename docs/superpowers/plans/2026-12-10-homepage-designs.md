# Homepage Designs (Clasic + Modern) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Two home page designs for "Grijă pentru viața ta Timiș" at `/clasic` and `/modern`, placeholder content, viewable on a Vercel preview.

**Architecture:** One Next.js App Router app. Shared placeholder content and brand tokens in `src/content` and `src/styles`; each version owns its section components under `src/components/clasic` and `src/components/modern`. 3D is a client-only, dynamically imported R3F canvas with a static poster fallback; scroll motion uses GSAP ScrollTrigger via `@gsap/react`.

**Tech Stack:** Next.js (latest, App Router, TypeScript, Tailwind CSS), three, @react-three/fiber, @react-three/drei, gsap, @gsap/react, @playwright/test.

**Spec:** `docs/superpowers/specs/2026-12-10-homepage-designs-design.md`

## Global Constraints
- All visible text is Romanian placeholder with correct diacritics (ș, ț comma-below); no real phone numbers, dates or claims.
- Grey placeholder blocks (with a short label like "Foto") where photos/videos go.
- Body text ≥ 18px; WCAG AA contrast.
- 3D: max two moments, lazy-loaded, no SSR, `prefers-reduced-motion` → static poster, no WebGL → static poster; page usable without it.
- Done only after checking both routes at 390px and 1440px (Playwright) and fixing what is seen.
- Design direction: design-taste-frontend sets it; impeccable critiques/polishes; frontend-design is baseline only.
- Higgsfield: no job without showing the owner the credit cost first; max 1–2 clips.

## Review Focus
1. Horizontal overflow at 390px (wide type, rails, canvas) → page must not scroll sideways. Test in Task 1 smoke suite, run in every task.
2. `prefers-reduced-motion: reduce` → no WebGL canvas, poster visible, no pinned scroll. Test in Task 4.
3. No WebGL available → poster visible, no error overlay. Test in Task 4.
4. Slow JS / before hydration → hero heading and primary buttons are server-rendered and visible. Test in Task 1 (JS disabled context).
5. Keyboard users → all buttons/links reachable, visible focus ring; video rail scrollable by keyboard. Test in Task 3.

---

### Task 1: Scaffold app, shared content, smoke tests

**Files:**
- Create: Next.js app at repo root (`package.json`, `src/app/**`, `tailwind`/`postcss` config) via `npx create-next-app@latest . --ts --tailwind --app --src-dir --eslint --import-alias "@/*" --use-npm --yes`
- Create: `src/content/placeholder.ts`, `src/app/page.tsx` (index linking to both), `src/app/clasic/page.tsx`, `src/app/modern/page.tsx` (stubs with `<h1>`)
- Create: `playwright.config.ts`, `tests/smoke.spec.ts`

**Interfaces:**
- Produces: `placeholder` object exported from `src/content/placeholder.ts` with keys `nav: {label, href}[]`, `hero: {kicker?, title, lead, primary, secondary}`, `services: {title, text}[]` (4), `stats: {value, label}[]` (3), `places: string[]` (`["Gavojdia","Știuca","Criciova"]`), `steps: {title, text}[]` (3), `help: {title, text, cta}[]` (2), `partners: string[]` (4 placeholder names). Routes `/clasic`, `/modern`.

- [ ] **Step 1:** Scaffold with the command above; install `three @react-three/fiber @react-three/drei gsap @gsap/react` and dev `@playwright/test`; `npx playwright install chromium`.
- [ ] **Step 2: Write failing tests** in `tests/smoke.spec.ts`, for each route in `['/clasic','/modern']` and each width in `[390, 1440]`:
  - `test('renders h1')`: `await expect(page.locator('h1')).toBeVisible()`
  - `test('no horizontal overflow')`: `expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)`
  - `test('h1 visible without JS')` using `browser.newContext({ javaScriptEnabled: false })`.
- [ ] **Step 3:** Run `npx playwright test` → FAIL (routes missing).
- [ ] **Step 4:** Add `placeholder.ts` and stub pages rendering `placeholder.hero.title` in `<h1>`; `playwright.config.ts` uses `webServer: { command: 'npm run dev', port: 3000 }`.
- [ ] **Step 5:** `npx playwright test` → PASS. `npm run build` → success.
- [ ] **Step 6:** Commit `feat: scaffold Next.js app with placeholder content and smoke tests`.

### Task 2: Clasic version

**Files:**
- Create: `src/components/clasic/{Header,Hero,Services,Stats,News,Partners,HelpBand,Footer}.tsx`, `src/components/clasic/FadeIn.tsx`
- Modify: `src/app/clasic/page.tsx`

**Interfaces:**
- Consumes: `placeholder` (Task 1).
- Produces: nothing shared.

- [ ] **Step 1:** Add test `clasic has donate button and 4 service cards`: `getByRole('link', { name: 'Donează' })` visible; `page.locator('[data-test=service-card]')` count 4.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Build sections per spec "A — Clasic": white bg, logo-teal primary, rounded cards, header with "Donează", hero text left + photo placeholder right, cards, numbers band, 3 news cards, partners row, donate/volunteer band, footer. `FadeIn` = IntersectionObserver opacity/translate, disabled under reduced motion.
- [ ] **Step 4:** Run smoke + this test → PASS.
- [ ] **Step 5:** Commit `feat: clasic homepage design`.

### Task 3: Modern version — layout, type, video rail, numbers, steps, CTA (no 3D yet)

**Files:**
- Create: `src/components/modern/{Nav,Hero,Services,VideoRail,Numbers,Steps,Places,Closing,Footer}.tsx`, `src/components/modern/useCountUp.ts`
- Modify: `src/app/modern/page.tsx`, `src/app/modern/layout.tsx` (fonts via `next/font`)

**Interfaces:**
- Consumes: `placeholder`.
- Produces: `Hero` renders a slot `<div data-test="hero-visual">` that Task 4 fills; `Places` renders `<svg data-test="route-map">` that Task 5 animates.

- [ ] **Step 1:** Add tests: `video rail has ≥4 vertical cards` (`[data-test=video-card]` count ≥ 4, each with height > width); `video rail reachable by keyboard` (rail element has `tabindex="0"` and focus shows outline).
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Build per spec "B — Modern": warm off-white + deep teal ink, editorial display font, generous spacing; VideoRail = horizontal scroll-snap of 9:16 phone-framed placeholder cards; Numbers roll up once in view (skip under reduced motion); Steps pinned with GSAP ScrollTrigger on ≥1024px only; Closing donate/volunteer.
- [ ] **Step 4:** Run tests → PASS.
- [ ] **Step 5:** Commit `feat: modern homepage layout and sections`.

### Task 4: Modern hero 3D heart

**Files:**
- Create: `src/components/modern/heart/HeartCanvas.tsx` (client, R3F), `src/components/modern/heart/HeartVisual.tsx` (decides canvas vs poster), `public/modern/heart-poster.webp`

**Interfaces:**
- Consumes: Task 3 `hero-visual` slot.
- Produces: `<HeartVisual />` — renders `<img data-test="heart-poster">` or lazily `<canvas>`.

- [ ] **Step 1:** Add tests: `reduced motion shows poster, no canvas` (context `reducedMotion: 'reduce'` → `heart-poster` visible, `canvas` count 0); `no WebGL shows poster` (`addInitScript` overriding `HTMLCanvasElement.prototype.getContext` to return `null` for webgl/webgl2 → poster visible, no console errors).
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** `HeartVisual` loads `HeartCanvas` with `next/dynamic({ ssr:false })` only after idle and when WebGL + motion allowed. Heart: parametric heart geometry, soft glass/ceramic `MeshPhysicalMaterial`, pulse line as a glowing tube on the surface; slow beat (scale ~1.0→1.04 at ~60bpm), small pointer tilt; `dpr={[1,1.75]}`, `frameloop` paused when off-screen. Poster = screenshot of the canvas saved as webp.
- [ ] **Step 4:** Run tests → PASS.
- [ ] **Step 5:** Commit `feat: modern hero 3D heart with fallbacks`.

### Task 5: Modern scroll pulse-line route map

**Files:**
- Modify: `src/components/modern/Places.tsx`; Create: `src/components/modern/usePulseRoute.ts`

**Interfaces:**
- Consumes: `route-map` SVG (Task 3), `placeholder.places`.

- [ ] **Step 1:** Add test `route draws on scroll`: scroll `route-map` into view, `stroke-dashoffset` of `[data-test=route-path]` decreases; under reduced motion it is 0 from the start.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Pulse line (ECG shape) leads into a path connecting place dots on a simple Timiș outline; GSAP ScrollTrigger scrubs `strokeDashoffset`; dots and labels appear as line reaches them.
- [ ] **Step 4:** Run tests → PASS.
- [ ] **Step 5:** Commit `feat: scroll-drawn pulse route map`.

### Task 6: Visual check, polish, preview deploy

- [ ] **Step 1:** Playwright MCP: screenshot `/clasic` and `/modern` at 390 and 1440; fix every visible issue; repeat once.
- [ ] **Step 2:** Run impeccable critique on `/modern` (and audit on both); apply fixes that fit the taste direction.
- [ ] **Step 3:** `npx playwright test` and `npm run build` → all pass.
- [ ] **Step 4:** Commit `chore: polish homepage designs`; push; link Vercel project to the GitHub repo and share the preview URL (ask owner which Vercel account first).
- [ ] **Step 5 (optional):** Show Higgsfield cost for one ambient vertical clip for the video rail; generate only on approval.
