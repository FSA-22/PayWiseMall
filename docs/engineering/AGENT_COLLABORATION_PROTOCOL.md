# PayWise Mall — Agent Collaboration Protocol

**Status:** Proposed
**Purpose:** Define how AI agents collaborate on PayWise Mall engineering tasks under human supervision.

## 1. Guiding principles

1. The human owner retains final decision-making authority.
2. Repository documentation and approved ADRs are the project's source of truth.
3. AI agents must follow the root and applicable subsystem `AGENTS.md` instructions.
4. Agents must distinguish confirmed requirements, approved decisions, proposals and unresolved questions.
5. No agent may silently introduce an unapproved product, financial, security or architectural decision.
6. Agents must report actual work and verification results honestly.

## 2. Agent responsibilities

### OpenAI Codex — Primary Engineering Agent

Responsible for:
- Investigating assigned engineering tasks.
- Inspecting relevant code and documentation.
- Preparing implementation plans.
- Implementing approved changes.
- Running relevant tests and checks.
- Reporting changed files, decisions and outstanding issues.

Codex must not treat a proposed plan as implementation authorization.

### GitHub Copilot — Independent Review Agent

Responsible for:
- Independently examining requirements and technical proposals.
- Challenging assumptions and identifying overlooked risks.
- Reviewing implementation for correctness, maintainability and security.
- Examining test coverage and verification evidence.
- Reporting findings with file references and severity.

Copilot should not modify the implementation during an independent review unless explicitly assigned a separate correction task.

### Human Owner — Engineering Decision-Maker

Responsible for:
- Defining and prioritizing tasks.
- Approving requirements and material technical decisions.
- Authorizing implementation.
- Resolving disagreements between agents.
- Approving significant changes and final acceptance.

## 3. Standard task lifecycle

### Phase A — Investigation

The primary agent must:
1. Read applicable project documentation and instructions.
2. Inspect the Git working tree.
3. Inspect relevant implementation files and dependencies.
4. Identify requirements, assumptions and unresolved questions.
5. Present a proposed approach and affected files.

No implementation begins during this phase.

### Phase B — Planning and approval

The agent submits:
- Task objective.
- Confirmed requirements.
- Proposed technical approach.
- Files likely to change.
- Dependencies and risks.
- Testing strategy.
- Unresolved decisions.

The human owner approves, rejects or requests revisions.

### Phase C — Implementation

The assigned implementation agent must:
1. Work only within the approved scope.
2. Preserve unrelated existing changes.
3. Avoid overlapping edits by other agents.
4. Follow existing architecture and coding conventions.
5. Run appropriate validation.
6. Report incomplete work and failures.

Any material scope change requires renewed approval.

### Phase D — Independent review

The review agent should:
1. Inspect the approved requirements.
2. Inspect the actual changes and relevant surrounding code.
3. Check correctness, security, data integrity and maintainability.
4. Examine test evidence.
5. Identify regressions and missing tests.
6. Report findings without assuming the implementation agent is correct.

For important decisions, the reviewer should perform an independent investigation rather than simply endorse the primary agent's conclusions.

### Phase E — Correction and verification

The implementation agent addresses accepted review findings.

The reviewer checks the corrections.

Testing must be based on the actual affected subsystem and the repository's available scripts.

### Phase F — Acceptance

The human owner reviews:
- Implementation summary.
- Changed files.
- Review findings.
- Test results.
- Outstanding risks.
- Documentation updates.

Only the human owner gives final acceptance.

## 4. Approval boundaries

Explicit human approval is required before:
- Implementing unresolved material product requirements.
- Introducing new financial, payment, custody, credit or lending models.
- Making material architectural decisions.
- Performing database migrations or destructive data operations.
- Changing production systems or live payment integrations.
- Installing significant dependencies or external services.
- Expanding an approved task's scope.

Investigation and read-only analysis may proceed without implementation approval.

## 5. Git and file ownership

1. Inspect `git status` before starting work.
2. Preserve existing staged, unstaged and untracked changes.
3. Do not use destructive Git commands without explicit authorization.
4. Never use broad staging such as `git add .` without reviewing the consequences.
5. Assign one implementation owner per file during concurrent work.
6. Independent reviewers should use read-only access where possible.
7. Use separate branches or worktrees for genuinely independent implementation tasks, with an explicit ownership and integration plan.
8. Do not commit or push without authorization.

## 6. Agent handoff format

Every handoff should include:

- **Task:** What is being investigated or implemented?
- **Owner:** Which agent is responsible?
- **Status:** Investigation, awaiting approval, implementation, review or complete.
- **Context:** Relevant documents and files.
- **Scope:** What is included and excluded?
- **Decisions:** Confirmed decisions and unresolved questions.
- **Evidence:** Files inspected, changes made and commands executed.
- **Risks:** Known limitations and potential side effects.
- **Next action:** What should happen next?

## 7. Review severity

Review findings should be classified as:

- **Critical:** Serious security, financial integrity or data-loss risk.
- **High:** Significant correctness, authorization or reliability defect.
- **Medium:** Material maintainability, performance or functional issue.
- **Low:** Minor improvement or non-blocking concern.

Each finding should identify the affected file or code location, explain the impact and recommend a correction.

## 8. Verification and reporting

Agents must distinguish:
- Checks executed and passed.
- Checks executed and failed.
- Checks not executed.
- Checks that could not be executed because of environmental limitations.

Agents must not claim that an application works merely because code compiles.

Relevant tests, linting, type checks and builds should be run according to the task.

## 9. Continuous improvement

The collaboration process should evolve through practical experience.

Do not introduce custom agents, skills, MCP servers or hooks merely because they are available.

Introduce them when repeated engineering work demonstrates a clear need.

Keep shared engineering rules in the repository's authoritative documentation and use provider-specific configuration only where necessary.

---

**End of protocol**
