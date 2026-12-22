# Pay Wise Mall — Current Project State

**Last reviewed:** 18 December 2026

This is a baseline from the uploaded repository archive. It is not a claim that the application has been built, deployed, or verified in a live environment.

## Repository structure

- `frontend/`: Next.js and React application.
- `backend/`: Express and TypeScript API using PostgreSQL and Prisma.
- `docs/`: project requirements, engineering guidance, and development records.

## Observed technology stack

### Frontend
- Next.js 16.2.3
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

Versions above reflect the uploaded package manifests/lockfiles at inspection time; verify them against the current repository before upgrading.

## Observed implementation status

- Frontend `src/app/` exists, but several application source directories (`components/`, `constants/`, `data/`, `lib/`, `types/`) are currently outside `src/`.
- The public landing page has existing marketing sections; several other routes are placeholders.
- Backend currently contains a basic Express application and health endpoint.
- Prisma schema contains initial User, Vendor, Product, Order, OrderItem, VendorStats, and NewsletterSubscriber models.
- The inspected schema does not yet represent many planned capabilities, including savings, subscription lifecycle, richer vendor verification, payment-provider records, refunds, disputes, or audit trails.
- Monetary columns currently use floating-point types in the inspected schema; this must be addressed before implementing financial calculations.
- The backend server startup path and database connection lifecycle require review.
- The root README describes a different backend stack from the one present in the repository and needs correction.

## Important repository caution

The uploaded archive previously showed many Git working-tree modifications that appeared consistent with line-ending normalization; a content diff that ignored end-of-line differences was empty for the inspected files. Do not run broad restore, reset, or clean commands to make the tree appear clean. Re-check `git status`, inspect actual diffs, and resolve line-ending configuration deliberately.

## Verification status

No dependency installation, test suite, lint run, type check, production build, database migration, or deployment is claimed by this baseline inspection. Run these checks in the working repository before relying on build or runtime assumptions.
