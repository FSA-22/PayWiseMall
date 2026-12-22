# Frontend Agent Instructions

Follow the repository-level instructions in `../AGENTS.md` and the approved engineering constitution in `../docs/engineering/ENGINEERING_CONSTITUTION.md`.

## Frontend-specific rules

- The frontend is a Next.js and React application written in TypeScript.
- Keep application source code under `frontend/src/`; keep static assets under `frontend/public/`.
- Before using or changing a Next.js API, convention, or configuration, inspect the documentation installed with the exact Next.js version in `node_modules/next/dist/docs/`. Do not assume older Next.js behavior applies.
- Keep UI components reusable and accessible. Keep business-critical decisions, authorization, payment calculations, and trusted state on the backend.
- Treat browser input and data returned by the client as untrusted.
- Do not expose server secrets or privileged credentials to client bundles.
- Evaluate UI libraries and packages (including shadcn/ui) against the existing stack before adding them; do not add dependencies without a concrete need.
- Preserve SEO requirements for public vendor storefronts, products, and categories.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
