# Pay Wise Mall — Current Project State

**Last reviewed:** 29 December 2026

This state reflects repository files and checks observed on the date above. It is not a claim that the application has been deployed or verified in a live environment.

## Repository structure

- `frontend/`: Next.js and React application.
- `backend/`: Express and TypeScript API using PostgreSQL and Prisma.
- `docs/`: project requirements, engineering guidance, and development records.

## Observed technology stack

### Frontend
- Next.js 16.5.3
- React 19.2.4
- TypeScript 5.9.3 (lockfile resolution)
- Tailwind CSS 4
- ESLint 9

### Backend
- Express 5.2.1
- Prisma 7.8.0 and PostgreSQL adapter
- PostgreSQL client `pg`
- TypeScript 6.0.3 (lockfile resolution)
- Zod 4

Versions above reflect package manifests/lockfiles at the last review; verify them against the current repository before upgrading.

## Observed implementation status

- Frontend application code is organized under `frontend/src/`, including `app/`, `components/`, `constants/`, `data/`, `lib/`, and `types/`.
- The public Home page now has a Figma-aligned responsive implementation and page-specific SEO metadata. The Home task record describes the remaining design/data constraints.
- `/products` is implemented from the verified screenshot with modular, visibly labelled sample cards and local search/filter controls; it is not connected to a live catalogue.
- Shared Tailwind design tokens define the PayWise brand palette, gray/status scales, semantic light/dark surfaces, and typography. The selected local UI font remains Inter pending Aeonik assets.
- `frontend/src/components/ui/button.tsx` is the standard reusable Button for native actions and Next.js links. It centralizes semantic variants, sizes, token-based color schemes, responsive widths, icon support, and accessible loading/disabled states; legacy global button utilities and the unused standalone IconButton have been removed.
- `frontend/src/components/ui/card.tsx` is the shared composable Card foundation, with token-based surfaces, configurable layout/spacing/padding, media, badges, semantic section slots, and an accessible progress indicator. Product, promotion, brand, vendor, blog, About contact, and marketplace-highlight cards reuse it; category choices remain standard Buttons and the decorative testimonial frame remains specialized.
- Header navigation now uses existing page and status-section destinations; the mobile drawer has an opaque token-based surface, a viewport-height scrim that dismisses on outside clicks, accessible modal keyboard handling, and close-on-navigation. Its close button also dismisses it. Header search submits to the existing demo catalogue filters. The cart control remains disabled until a supported cart flow exists.
- `/about` is implemented from the supplied desktop screenshot with responsive adaptation; the separate photo/logo assets and operational contact/newsletter integrations remain outstanding.
- `/blog` is a responsive, modular editorial preview listing based on the supplied desktop screenshot, with local search/category filters and page-specific metadata. Separate article imagery, a mobile reference, article-detail routes, and newsletter integration remain outstanding.
- Backend currently contains a basic Express application and health endpoint.
- Prisma schema contains initial User, Vendor, Product, Order, OrderItem, VendorStats, and NewsletterSubscriber models.
- The inspected schema does not yet represent many planned capabilities, including savings, subscription lifecycle, richer vendor verification, payment-provider records, refunds, disputes, or audit trails.
- Monetary columns currently use floating-point types in the inspected schema; this must be addressed before implementing financial calculations.
- The backend server startup path and database connection lifecycle require review.
- The root README describes a different backend stack from the one present in the repository and needs correction.

## Important repository caution

The uploaded archive previously showed many Git working-tree modifications that appeared consistent with line-ending normalization; a content diff that ignored end-of-line differences was empty for the inspected files. Do not run broad restore, reset, or clean commands to make the tree appear clean. Re-check `git status`, inspect actual diffs, and resolve line-ending configuration deliberately.

## Verification status

Home, Products, About, and Blog frontend lint, TypeScript type-checking, and production builds passed; the latest build generated the static routes and renders `/products` on demand for its search query. Blog was browser-checked at mobile, tablet, and desktop widths with no horizontal overflow; search and category filtering returned the expected previews. Products was browser-checked at mobile, tablet, and desktop widths with no horizontal overflow, and sample search/category filtering returned expected results. Header browser checks verified the mobile drawer background, focus handling, close-on-navigation, and the header search returning the expected sample result at 390px, 768px, and 1440px widths. Next.js reported that it ignored `C:\Users\DELL\package-lock.json` because it is outside the repository. No backend tests, database migration, or deployment were run.
