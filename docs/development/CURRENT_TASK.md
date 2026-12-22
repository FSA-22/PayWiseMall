# PayWise Mall — Current Engineering Task

**Status:** Ready to begin
**Last updated:** 18 December 2026

## Objective

Establish a portable, repository-based engineering foundation that can be used by AI coding agents across providers and models.

## Completed in this foundation pass

- Approved engineering constitution recorded in `docs/engineering/ENGINEERING_CONSTITUTION.md`.
- Confirmed product baseline recorded in `docs/product/PRODUCT_OVERVIEW.md`.
- Root agent instructions created in `AGENTS.md`.
- Frontend-specific agent instructions updated while retaining a Next.js version-specific documentation requirement.
- Backend-specific agent instructions created in `backend/AGENTS.md`.
- Initial repository state and known cautions recorded in `docs/development/CURRENT_STATE.md`.

## Next tasks — proposed sequence

1. Review the Git working-tree and line-ending issue safely; do not discard unexplained changes.
2. Correct the root README so it accurately describes the current repository and separates implemented features from roadmap items.
3. Review the Next.js upgrade path and peer compatibility, then upgrade only after confirming the working tree is understood.
4. Plan and execute the frontend source-directory consolidation under `frontend/src/`.
5. Review backend startup, environment validation, logging, and database connection lifecycle.
6. Establish a test strategy and add baseline tests before substantial feature work.
7. Define product and domain models incrementally, with explicit approval for unresolved financial and operational decisions.

## Working rules

- Complete one focused task at a time.
- Inspect and report actual diffs before changing existing code.
- Do not mix dependency upgrades, structural moves, and business-feature implementation in one broad change.
- Record the exact commands run and their outcomes.
- Do not modify production systems or initiate real financial operations.
