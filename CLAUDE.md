# Grijă pentru viața ta Timiș — website

## Project
- Website for the NGO **"Grijă pentru viața ta Timiș"**.
- All site content is in **Romanian** (use correct diacritics: ă, â, î, ș, ț — comma-below ș/ț, not cedilla ş/ţ).
- Hosting: **Vercel**. Database: **Supabase**.
- Stack: **Next.js (App Router)** + **React Three Fiber** + **GSAP**.
- Source control: GitHub — https://github.com/OvidiuTodica/Site_Grija

## Design workflow
- `design-taste-frontend` sets the visual direction.
- `impeccable` critiques, audits and polishes.
- Anthropic `frontend-design` is only a baseline.
- If they conflict: **taste > impeccable > frontend-design**.

## 3D rules
- One or two strong 3D moments, not 3D everywhere.
- Lazy-load all 3D (dynamic import, no SSR for the canvas).
- Respect `prefers-reduced-motion`.
- Always keep a static fallback (image or plain layout) for every 3D moment.
- Stay fast on mid-range phones.
- Donations, contact and core info must work **without WebGL**.

## Definition of done for UI
Before saying any UI is done: check it with Playwright at **390px** and **1440px** widths and fix what you see.

## Supabase
- Never run destructive SQL or migrations without asking the owner first.
- No secrets in committed files. Keys go in `.env.local` (gitignored) and in Vercel env vars.
- Frontend code uses only the publishable/anon key; never the `service_role` / secret key.

## Tooling notes
- All Claude Code tooling is project-local: skills in `.claude/skills`, agents in `.claude/agents`, MCP servers in `.mcp.json`.
- Impeccable's engine binary is cached in `.impeccable-engine/` (set via `IMPECCABLE_HOME` in `.claude/settings.json`, gitignored).
