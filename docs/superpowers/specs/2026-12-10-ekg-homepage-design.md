# /ekg — third homepage design: "O zi de caravană"

Date: 2026-12-10 · Status: draft for owner approval · Extends: `2026-12-10-homepage-designs-design.md`

## Intent and why

The owner liked /modern but wants a third, much more modern and colourful homepage to compare with /clasic and /modern. The idea is his: a 3D ECG (heartbeat) line in the background that beats in rhythm, and scrolling feels like travelling along that line, arriving at each section in turn.

Direction chosen by the owner: **B · O zi de caravană**. The scroll is one day of the NGO's health caravan through the villages of Timiș. It starts at sunrise, moves through blue sky and green fields, and ends at dusk. The ECG line is the road the caravan travels.

## Goals

- A new route `/ekg`. /clasic and /modern stay as they are.
- A fixed, full-screen 3D background: a glossy ECG ribbon on a soft, colourful background whose colours change with the time of day as you scroll.
- Scroll drives a camera along the ECG line. Each beat (spike) is a stop where a section's content sits.
- The heartbeat (about 60 bpm) pulses the line, the light and a few HTML accents together.
- Very smooth: smooth scrolling, damped camera, 60 fps on desktop, steady on mid-range phones.
- Slots for photos and vertical videos, with placeholders until the owner sends media.

## Non-goals

- Final Romanian copy, phone numbers, event details (written later with the owner; uses `src/content/placeholder.ts`).
- Real photos and videos (owner sends later). Higgsfield stand-ins only after showing the cost.
- Supabase, forms, donations backend.

## Anti-goals (failure even if it "works")

- Scroll-jacking: the page must scroll normally, with the camera following it. No locked scroll and no forced snapping.
- Sci-fi look: no neon tunnel, no HUD, no cyber grid.
- Slow on phones, or a blank page when WebGL fails.
- Donate, contact and core info that need WebGL.

## Constraints (from CLAUDE.md and the first spec)

- Romanian with correct diacritics (ș, ț comma-below).
- One strong 3D moment: here that is the single background scene. Sections are plain HTML on top of it.
- Lazy-load the 3D with `next/dynamic`, `ssr: false`, after idle.
- Respect `prefers-reduced-motion`. Keep a static fallback.
- Fast on mid-range phones.
- Playwright check at 390 and 1440 before calling it done.
- WCAG AA contrast for text over the moving background.

## Approaches considered

- **A · Noapte vie** (dark navy, neon line, aurora): high impact, but cold and close to sci-fi.
- **B · O zi de caravană** (sunrise → day → dusk, glossy ribbon, floating media). **Picked by the owner.** It is warm, colourful and fits "aproape de oameni".
- **C · Tunnel inside the pulse** (camera flies inside rings of light): dropped as sci-fi.

## The design

### Layers

1. **Background scene** (`position: fixed`, full viewport, `pointer-events: none`, behind the content). It is one R3F canvas with:
   - **Sky shader**: a full-screen plane with 2–3 soft colour blobs and fine grain. Its palette is interpolated by scroll progress through the day stops below. It drifts slowly and moves a little faster with scroll velocity.
   - **ECG ribbon**: a `TubeGeometry` along a `CatmullRomCurve3` laid through ECG points. It has one PQRST beat per section stop, running forward in depth. The material is glossy (physical with clearcoat; iridescence on desktop only), deep teal with a warm rim.
   - **Pulse**: a bright travelling highlight runs along the ribbon on every beat, and the ribbon's emission swells on the "lub-dub".
2. **Camera**: its position is the scroll progress (0..1) mapped to a point on the curve, slightly above and behind, looking a little ahead. It is damped, so it glides. At each stop it eases so the spike frames the content.
3. **Content (HTML)**: normal document flow, one section per stop, big bold type, light glass cards where text needs contrast. The nav is fixed with a small dot that beats with `--beat`.

### Stops and day palette (hex values are the builder's to tune)

| # | Section | Time of day | Palette feel |
|---|---------|-------------|--------------|
| 1 | Hero | Sunrise | peach, apricot, soft pink |
| 2 | Ce facem | Morning | warm cream, light sky blue |
| 3 | Unde am fost (map) | Midday | clear sky blue, fresh green |
| 4 | Din teren (vertical videos) | Afternoon | field green, golden yellow |
| 5 | Cifre + Cum lucrăm | Golden hour | amber, coral |
| 6 | Implică-te / Donează + footer | Dusk | coral to deep teal night |

The brand teal (`#0b7781` family) stays the ink and accent throughout. No violet.

### Media

- Photo slots: rounded cards that sit beside the ribbon in HTML, with a small parallax.
- Video slots: the vertical "TikTok" phone frames from /modern, reused in stop 4, as a horizontal rail with keyboard and buttons.
- All slots show tasteful placeholders now, and are named so real files drop in later.

### Motion and smoothness

- Smooth scroll with Lenis, driven by GSAP's ticker so ScrollTrigger and the camera stay in sync. It is off under reduced motion.
- One global beat clock at 60 bpm feeds both the 3D uniforms and a CSS variable `--beat` for HTML accents.
- Each section's heading enters once when it arrives (short rise and fade). Nothing fades out, and no element repeats an animation on every scroll.

### Fallbacks and performance

- **Phones (<768px)**: `dpr` capped at 1.25, fewer tube segments, no iridescence, simpler sky (2 blobs). Same journey.
- **Reduced motion or no WebGL**: no canvas. Each section gets its day colours as a static CSS gradient, and an inline SVG ECG divider links sections. All content is visible.
- **3D chunk fails or crashes**: an error boundary plus an import catch keep the page and the static background (same pattern as /modern).
- **Off-screen or tab hidden**: the frame loop pauses.
- No HDR or texture downloads; lighting uses Lightformers.

### How we test it (Playwright)

- `/ekg` returns 200 and the h1 is visible at 390 and 1440, including without JS.
- No sideways scroll at 390 and 1440, including after scrolling to the bottom.
- Reduced motion: no canvas, and each section has a non-white background.
- No WebGL: no canvas, no errors.
- WebGL with motion allowed: one canvas mounts. Scrolling raises a `data-progress` value exposed on the scene root.
- 3D chunk blocked: Donează and the h1 are still visible.
- Phone menu opens, and every nav target exists.
- Text contrast is AA on each section's fallback background.

## Left to the builder

- Exact palette hex per stop, blob layout, grain strength.
- Curve point layout and camera offsets, as long as every spike frames its section.
- Heading font: a bold, characterful grotesk with Romanian (latin-ext) support, for example Bricolage Grotesque, checked for ș and ț.
- Whether the map reuses the /modern route component or a new one.

## Open, for the owner later

- Real copy, photos and videos.
- Whether to generate stand-in visuals with Higgsfield (cost shown first).
