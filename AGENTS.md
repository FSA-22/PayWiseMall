# Pay Wise Mall — Repository Instructions

These instructions apply to the entire repository. More specific `AGENTS.md` files may add subsystem rules but must not contradict this file.

## Source of truth

Before changing code, read:
1. `docs/engineering/ENGINEERING_CONSTITUTION.md`
2. `docs/product/PRODUCT_OVERVIEW.md`
3. `docs/development/CURRENT_STATE.md`
4. `docs/development/CURRENT_TASK.md`
5. The relevant subsystem instructions (`frontend/AGENTS.md` or `backend/AGENTS.md`).

Treat repository documentation and approved Architecture Decision Records as the durable project source of truth. Do not rely on a model provider's chat memory as the only record of a requirement or decision.

## Requirement discipline

- Distinguish confirmed requirements, approved technical decisions, proposals, and open questions.
- Do not silently promote a proposal or example into an approved requirement.
- If a task depends on an unresolved business, financial, legal, or architectural decision, identify it before implementing an irreversible assumption.
- Preserve existing behavior unless the assigned task explicitly authorizes changing it.

## Change discipline

- Inspect relevant files and their callers before editing.
- Keep changes focused on the assigned task; avoid unrelated refactors.
- Prefer simple, modular, maintainable solutions over premature abstraction.
- Keep business rules and sensitive operations on the backend; never trust client-submitted prices, balances, permissions, payment states, or verification states.
- Validate untrusted input at runtime and enforce important invariants in the database where appropriate.
- Never use floating-point arithmetic for monetary values.
- Do not expose secrets, tokens, personal data, or sensitive financial data in source code, logs, commits, or documentation.
- Use maintained dependencies and evaluate security, compatibility, cost, operational burden, and lock-in before adding services or packages.
- Keep provider-specific instructions thin; shared project guidance belongs here and in subsystem documentation.

## Financial and security safeguards

- Do not invent or implement a custody, wallet, credit, lending, or payment model that has not been approved and reviewed for applicable legal and regulatory obligations.
- Treat payment-provider webhooks as untrusted until their authenticity is verified. Design payment processing for idempotency and reconciliation.
- Keep order, payment, and fulfilment states distinct.
- Protect privileged operations with server-side authorization and least privilege.
- Do not perform real transactions, alter live provider settings, access production credentials, deploy, or make production data changes without explicit authorization.

## AI-agent workflow

### Before implementation
1. Read the source-of-truth documents listed above and relevant subsystem instructions.
2. Inspect the current implementation and working-tree state.
3. State the task scope, assumptions, dependencies, and likely side effects.
4. Ask for clarification when a material decision is unresolved; do not guess.

### After implementation
1. Run relevant tests, linting, type checks, and builds where available.
2. Report exactly which checks ran and their actual outcomes; identify checks not run.
3. Update affected documentation and record newly approved decisions.
4. Summarize changed files, behavior, risks, and incomplete work.

Never claim that a check, migration, deployment, or external action succeeded unless it was actually executed and verified.

## Git safety

- Review `git status` and diffs before editing or committing.
- Do not discard unexplained working-tree changes.
- Never use `git reset --hard`, `git clean -fd`, or broad restore commands to make a working tree appear clean without explicit authorization and a verified recovery plan.
- Use focused commits and descriptive messages.
- Coordinate concurrent agents; do not let agents edit the same files concurrently without an explicit ownership plan.
