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

## Design System, Design Tokens, and UI Architecture

All frontend agents MUST follow the approved Pay Wise Mall design system, Figma designs, established design tokens, and existing frontend architecture. These requirements are mandatory, not optional styling preferences.

### 1. Design source of truth

- Treat the approved Figma designs as the visual source of truth for page layouts, component appearance, spacing, typography, colors, borders, radii, shadows, icons, imagery, and responsive behaviour.
- Treat the existing implemented design system and centralized design tokens as the source of truth for their corresponding frontend implementations.
- Before implementing or modifying a page, inspect the relevant Figma design references, existing global styles, CSS variables, Tailwind theme configuration, typography setup, shared components, and relevant frontend documentation.
- Do not independently redesign, reinterpret, or simplify an approved design without explicit authorization.
- When a design reference is incomplete or unavailable, inspect related approved designs and existing components. Clearly identify unresolved design decisions instead of silently inventing a different design.

### 2. Design-token compliance

- Reuse existing centralized design tokens for colors, typography, spacing, sizing, border radii, shadows, breakpoints, and other shared visual properties.
- Do not introduce arbitrary, duplicated, or conflicting values when an appropriate design token already exists.
- Do not scatter hardcoded color values, font definitions, spacing scales, radii, shadows, or breakpoint values throughout components.
- If an approved design requires a token that does not exist, evaluate whether it should be added to the centralized design system rather than introducing a component-specific workaround.
- Maintain consistent token naming, semantic meaning, and usage across the application.
- Do not create competing design-token systems, independent theme configurations, or duplicate global styling foundations.
- Do not replace, rename, remove, or substantially redefine existing tokens without reviewing their usage and obtaining approval for changes that affect the established design system.

### 3. Component and page architecture

- Reuse existing shared components, layout primitives, design-system components, and established frontend patterns before creating new ones.
- Before creating a component, search the existing codebase for equivalent or closely related components that can be reused or appropriately extended.
- Keep shared components generic and reusable. Keep page-specific composition and presentation in appropriately scoped components.
- Do not create duplicate components that serve substantially the same purpose.
- Do not turn page-specific requirements into unnecessary global abstractions.
- Keep components cohesive and maintainable, with clear responsibilities and appropriate separation of presentation, data access, and business logic.
- Keep page entry files, including `page.tsx`, focused on page composition. Extract substantial sections into appropriately named components.
- Prefer Server Components by default. Introduce Client Components only where browser APIs, state, event handlers, or other client-side capabilities are genuinely required.
- Maintain consistent naming, folder organization, import conventions, and component boundaries throughout the frontend.

### 4. Figma implementation fidelity

- Implement the actual approved design rather than a loosely inspired approximation.
- Preserve the intended visual hierarchy, section ordering, content alignment, proportions, component relationships, and page structure.
- Use the supplied design assets where available. Do not replace actual brand assets, illustrations, icons, or product imagery with arbitrary alternatives.
- Do not use Unicode characters or emoji as substitutes for approved icons or graphical assets.
- Do not introduce unnecessary gradients, animations, decorations, colors, shadows, or visual effects absent from the approved design.
- Preserve the intended desktop, tablet, and mobile layouts. Mobile must be implemented according to its approved design, not merely by shrinking the desktop layout.
- Ensure that shared elements remain visually consistent across all public pages.

### 5. Responsive behavior and accessibility

- Follow the approved responsive layouts and breakpoints.
- Prevent horizontal overflow, unintended clipping, overlapping content, and unusable navigation at supported screen sizes.
- Use semantic HTML, accessible interactive controls, appropriate labels, keyboard navigation, and visible focus states.
- Maintain adequate contrast and meaningful alternative text for informative images.
- Do not sacrifice accessibility or usability to achieve superficial visual similarity.

### 6. Design-system changes and verification

- Before introducing a new shared component, token, styling convention, or UI package, inspect the existing implementation and justify why the change is necessary.
- Keep the design system centralized and document meaningful additions or changes in the appropriate project documentation.
- After implementation, run the application and compare actual browser rendering against the supplied Figma references at corresponding desktop and mobile dimensions.
- Check visual fidelity, responsive behavior, typography, spacing, colors, component reuse, and interaction states.
- Run the applicable lint, TypeScript, and production-build checks.
- Report any visual differences, missing assets, unavailable design references, and unresolved implementation decisions honestly.
- Do not claim that a page matches Figma without actually verifying its rendered appearance against the available design reference.

**Mandatory rule:** No frontend agent may introduce a separate visual system, disregard existing design tokens, duplicate established components, or independently redesign approved Figma layouts for convenience. Any necessary departure must be identified and approved before implementation.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
