# AgentForge — agent notes

Open-source AI agent platform (Next.js 16, Prisma, Tailwind 4). English is
the original/default UI language; pt-BR is the full alternative (first-open
picker, header globe button, `agentforge-lang` in localStorage — never rename
saved-data keys like `agentforge-projects`). Strings are EN-first via
`tr(lang, "English", "Português")` in `src/lib/i18n.ts`; catalogs keep EN in
the main fields and pt-BR in `*_pt` fields. README.md is the source of
truth, README.pt-BR.md mirrors it.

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
- `bunx tsc --noEmit` (or `npx tsc --noEmit`), `bun run test` (calculator +
  i18n contract) and the CI workflow (lint + build) must pass.
