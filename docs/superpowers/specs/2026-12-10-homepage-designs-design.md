# Homepage designs — two versions (design phase)

Date: 2026-12-10
Status: draft, waiting for owner approval

## Intent
Build two visual designs of the home page for "Grijă pentru viața ta Timiș" so the owner can compare them and pick (or mix). This phase is **design only**: real copy, phone numbers, event dates and photos come later, written with the owner.

What the NGO is (from its Facebook page, for tone only): free health-prevention days in rural communes in Timiș (lab tests, internal medicine, cardiology, ECO, EKG), aimed at older and uninsured people, with transport help. Brand: teal/turquoise, heart + pulse-line logo.

## Goals
- Version A **"Clasic"** at `/clasic`: looks like a typical, trusted Romanian NGO site. Calm, simple, familiar.
- Version B **"Modern"** at `/modern`: premium, clean, modern — "made by a $10k studio". 3D and scroll motion, a short-video section (TikTok-style), not sci-fi.
- Both viewable on phone via a Vercel preview link.
- The winner becomes the real home page without a rebuild.

## Non-goals (this phase)
- Final text, real contact details, event schedule.
- Real photos/videos (Facebook media could not be downloaded; owner will supply later).
- Other pages, Supabase, donations backend.

## Anti-goals
- B turns slow or confusing on mid-range phones, or hides basic info behind effects.
- 3D everywhere; sci-fi/neon look.
- A looks broken or cheap (it should be plain, not bad).

## Constraints
- Stack: Next.js App Router + React Three Fiber + GSAP, deployed on Vercel.
- Romanian placeholder text with correct diacritics (e.g. "Titlu principal aici").
- Grey placeholder blocks where photos/videos go.
- 3D rules from CLAUDE.md: one or two 3D moments, lazy-loaded, `prefers-reduced-motion` respected, static fallback, works without WebGL.
- Check both at 390px and 1440px with Playwright before calling them done.
- Higgsfield: at most 1–2 short clips, cost shown to owner and approved before each job.

## Approaches
1. **Real Next.js project with two routes** — chosen by owner. Same stack as final site; winner ships as-is; Vercel previews. Costs a little setup first.
2. HTML mockups — faster first look, but 3D/motion weaker and the winner must be rebuilt. Rejected.

## Design (proposal — builder's call where not decided by owner)

### Shared
- Sections (placeholder content): header/nav, hero, "Ce facem" (services), "Unde am fost" (places), impact numbers, short videos (B only, optional in A), partners, "Cum poți ajuta" (donate / volunteer), footer.
- Brand color derived from the logo teal; one accent; good contrast for older readers (body ≥ 18px).

### A — Clasic
- White background, teal primary, rounded cards, simple sans-serif.
- Header: logo left, menu, "Donează" button right.
- Hero: text left + photo placeholder right, two buttons.
- 3–4 service cards with icons, numbers band, "Ultimele acțiuni" news cards, partner logo row, donate/volunteer band, footer with contact columns.
- Motion: only gentle fade-in on scroll.

### B — Modern
- Warm off-white + deep teal ink, large editorial type, generous space, one strong accent.
- **3D moment 1 (hero):** a soft glass/ceramic heart, lit softly, whose surface carries the logo's pulse line; it beats slowly and follows the cursor/tilt a little. Static image fallback.
- **Scroll moment:** the pulse line leaves the heart and draws down the page, becoming a route that links commune dots (Gavojdia, Știuca, Criciova…) on a simple Timiș map (2D/SVG, GSAP ScrollTrigger).
- **Short videos:** horizontal rail of vertical 9:16 cards framed like phones; muted autoplay when visible; placeholders now, 1 Higgsfield ambient clip optional.
- Numbers that roll up, pinned "how a health day works" steps (3 chapters), closing donate/volunteer section with a lift.
- Reduced motion → no beating, no pinning; static poster for the heart.

## Left to the builder
Exact fonts, palette values, spacing system, icon set, component structure, which Higgsfield clip (if any, after cost approval).
