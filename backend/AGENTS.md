# Backend Agent Instructions

Follow the repository-level instructions in `../AGENTS.md` and the approved engineering constitution in `../docs/engineering/ENGINEERING_CONSTITUTION.md`.

## Backend-specific rules

- The backend is an Express and TypeScript application using PostgreSQL and Prisma.
- The backend is authoritative for business rules, authentication/authorization enforcement, prices, financial calculations, payment state, vendor verification, and other trusted state transitions.
- Validate environment variables at startup. Never log connection strings, credentials, tokens, or sensitive personal/financial data.
- Establish and verify database connectivity before accepting application traffic.
- Use database constraints and transactions to protect invariants and multi-step operations.
- Use integer minor currency units or an appropriately configured fixed-precision decimal representation; never use JavaScript floating-point values as the authoritative representation of money.
- Design payment operations for idempotency, verified webhooks, auditability, and reconciliation.
- Keep payment, order, and fulfillment state machines distinct.
- Apply least privilege to database access and external service credentials.
- Keep route handlers thin; separate validation, application/business logic, and persistence responsibilities where justified by the existing architecture.
- Add tests for authorization boundaries, state transitions, duplicate requests, and failure paths, especially for financial operations.
- Do not run production migrations, access production data, or change live payment-provider settings without explicit authorization.
