# AgentForge — agent notes

Open-source AI agent platform (Next.js 16, Prisma, Tailwind 4). English-first
showcase (landing, metadata, README); the app UI also speaks pt-BR. README.md
is the source of truth, README.pt-BR.md mirrors it.

## Design rules
1. Identity: forge/Jarvis engineering — IBM Plex Sans + IBM Plex Mono,
   emerald `#10b981` on near-black `#0a0e14`, amber `#f5b73d` only as the
   forge spark. Solid colors only: no purple/blue gradients, no glassmorphism
   (no `backdrop-blur` panels), no emoji as icons (Lucide + `public/logo.svg`).
2. The blueprint grid (`.jarvis-grid`) is texture, not decoration to expand.
3. Motion is quiet: `.reveal` scroll-in on the landing, 150–250ms transitions,
   and everything must respect `prefers-reduced-motion` (see globals.css).
4. Keep real contrast: muted text stays readable on card/background tokens;
   focus rings use `--ring`.
5. Never commit secrets. API keys belong in env vars / the user's own settings;
   deploy docs must use placeholders only (see docs/DEPLOY-SUPABASE.md).

## Verify before calling it done
- `bunx tsc --noEmit` (or `npx tsc --noEmit`) and the CI workflow
  (lint + build) must pass.
