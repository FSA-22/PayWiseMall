# Pay Wise Mall — Engineering Constitution

**Status:** Approved
**Approval:** Approved by the project owner on 18 December 2026.
**Purpose:** Establish shared engineering principles, architectural boundaries, infrastructure strategy, security requirements, and AI-agent working rules for PayWise Mall.

## 1. Project identity

PayWise Mall is an online commerce and financial-services platform designed to connect vendors with customers.

It provides:

- A digital marketplace where participating vendors list and sell products.
- Dedicated online storefronts for vendors.
- Vendor subscription plans: Basic, Premium, and Platinum.
- Customer savings towards selected products.
- Potential future financial features such as Easy Pay, instalment payments, and other payment-related services.
- Vendor management, order processing, customer protection, and administrative operations.

PayWise Mall itself is an online platform. It does not operate a physical shopping complex or require vendors to rent shops from PayWise Mall. A vendor may already operate a physical business elsewhere—for example, an existing shop in Ibadan—and use PayWise Mall to reach online customers. The vendor's physical business location is optional business information, not PayWise Mall tenancy.

## 2. Confirmed product requirements

1. PayWise Mall operates as an online platform.
2. Both online-only businesses and businesses with existing physical locations can sell on the platform.
3. Physical shop ownership or rental is not a prerequisite for vendor registration.
4. Vendors have dedicated digital storefronts.
5. Vendors are grouped into Basic, Premium, and Platinum subscription plans.
6. Customers can save towards products they choose.
7. Vendor accountability and customer protection are essential.
8. Financial security is a core architectural requirement.
9. SEO and marketing must be considered throughout product development.
10. The platform must support multiple sustainable revenue streams.
11. The architecture must allow future product and financial capabilities to be introduced without unnecessarily redesigning the existing system.

## 3. Engineering principles

### 3.1 Maintainability

- Prefer clear, modular, understandable code.
- Avoid unnecessary abstractions and premature complexity.
- Keep business logic separate from transport, presentation, and infrastructure concerns.
- Use consistent naming and project conventions.
- Document non-obvious architectural decisions.

### 3.2 Extensibility

The platform should accommodate new business capabilities. Possible future additions include Easy Pay, buy-now-pay-later arrangements, instalment payments, additional savings products, loyalty and rewards, promotions, vendor advertising, delivery integrations, and additional payment providers.

These examples are opportunities for future development, not automatically approved features. Avoid tightly coupling the existing savings implementation to the entire financial architecture.

### 3.3 Type safety and validation

- Use TypeScript consistently across the frontend and backend.
- Validate untrusted input at system boundaries.
- Do not rely on TypeScript types alone for runtime validation.
- Avoid `any` unless there is a documented reason.
- Make error handling explicit and predictable.

### 3.4 Database integrity

- Treat PostgreSQL as the authoritative relational data store.
- Use database constraints to enforce important invariants.
- Use transactions for operations that must succeed or fail together.
- Use appropriate indexes and query patterns.
- Avoid storing derived values as independent sources of truth unless justified.

### 3.5 Financial precision

- Never use floating-point values for monetary calculations.
- Use integer minor currency units, such as kobo, or an appropriately configured fixed-precision decimal representation.
- Store currency explicitly where necessary.
- Define rounding and conversion rules.
- Financial records must be auditable and reconcilable.

## 4. Architectural boundaries

### 4.1 Frontend

The frontend uses Next.js and React.

- Keep application source code organized under `frontend/src/`.
- Keep static assets in `frontend/public/`.
- Separate reusable components, features, utilities, types, and application routes.
- Keep presentation logic separate from financial and business-critical rules.
- Use server-side capabilities appropriately and protect privileged operations.
- Build reusable UI components and consistent design patterns.

### 4.2 Backend

The backend uses Express, TypeScript, PostgreSQL, and Prisma.

- Treat the backend as the authoritative location for business rules and sensitive operations.
- Do not trust client-submitted prices, balances, permissions, payment states, or vendor verification states.
- Organize backend code by clear responsibilities and business domains.
- Validate environment configuration before starting the server.
- Establish database connectivity before accepting requests.
- Use structured logging without exposing secrets or sensitive financial data.

### 4.3 Vendor and business location separation

A vendor account, digital storefront, subscription, and physical business location are separate concepts. A vendor may operate exclusively online, have an existing physical shop and also sell online, or have multiple business locations subject to approved business rules.

Physical business information may include business address, operating location, contact details, and other relevant information. Do not introduce PayWise Mall shop allocation, mall tenancy, or physical rent management as core platform requirements unless the product direction changes explicitly.

### 4.4 Subscription entitlements

Basic, Premium, and Platinum must be configurable plans.

- Avoid scattering plan-specific conditions throughout the codebase.
- Represent plan features and limits in a maintainable way.
- Enforce subscription entitlements on the backend.
- Preserve historical subscription and billing records.

## 5. Financial architecture and extensibility

Financial capabilities should be designed as related but independently manageable business domains. Potential domains include payments and provider integrations, customer savings, payment plans and instalments, Easy Pay or other future credit/payment services, refunds and reversals, vendor settlements, and financial reporting and reconciliation.

The introduction of one feature must not force unrelated financial features to share inappropriate business rules.

### 5.1 Financial security principles

- Use appropriately regulated financial partners for payment-account and custody operations, subject to legal and regulatory review.
- Do not assume that using a payment provider automatically removes Pay-Wise Mall's regulatory obligations.
- Do not introduce an internal pooled wallet or customer-held balance without an approved legal and financial operating model.
- Verify payment notifications through provider-supported authentication mechanisms.
- Make payment processing idempotent.
- Protect against duplicate webhooks, replay attacks, and inconsistent payment states.
- Maintain auditable transaction records and reconciliation procedures.
- Restrict access to sensitive financial operations.
- Log important administrative and financial actions.

### 5.2 Financial feature boundaries

Customer savings is an approved product capability. Savings goals and progress must be distinguished from actual money custody and provider-held balances.

Future capabilities such as Easy Pay must receive their own business requirements, risk assessment, financial model, and regulatory review before implementation. Do not assume all future financial products work like savings.

## 6. Vendor accountability and customer protection

The architecture must allow the platform to manage vendor onboarding and verification; individual and business documentation; approval, suspension, and rejection; product listing moderation; orders and vendor-specific fulfillment; delivery tracking; returns, cancellations, and refunds; customer complaints and disputes; counterfeit and prohibited-product reports; and vendor performance records.

Do not reduce vendor verification to a single permanent Boolean field. Use a reviewable status and history. Keep order, payment, and fulfillment states separate.

## 7. Infrastructure, cloud platforms, and external services

PayWise Mall should use suitable cloud infrastructure and third-party services where they provide clear technical or business value. The architecture must not assume every capability needs to be built and maintained internally.

Potential service categories and examples for evaluation:

| Category                   | Examples to evaluate                                                           |
| -------------------------- | ------------------------------------------------------------------------------ |
| Application hosting        | Vercel, AWS, Google Cloud, Azure                                               |
| Backend hosting            | AWS, Render, Railway, Fly.io                                                   |
| Database hosting           | Managed PostgreSQL providers                                                   |
| Image and media management | Cloudinary, Cloud Flare, AWS,S3                                                             |
| Authentication             | Auth.js or suitable external identity providers                                |
| Email delivery             | Resend, SendGrid, Amazon SES                                                   |
| SMS and notifications      | Suitable SMS and messaging providers                                           |
| Payments                   | PayStack, Wema Bank and other suitable regulated partners                      |
| Monitoring                 | Sentry and appropriate observability platforms                                 |
| UI components              | shadcn/ui, Radix UI and other suitable libraries                               |
| Analytics                  | Privacy-conscious product and marketing analytics                              |
| Search                     | PostgreSQL search initially, with dedicated search infrastructure if justified |

These are examples for evaluation, not approved dependencies or mandatory providers.

### 7.1 Third-party service selection

Before introducing a service or package, evaluate security and privacy, reliability and availability, cost, vendor lock-in and migration difficulty, scalability, developer experience, maintenance requirements, documentation and community support, stack compatibility, and regulatory or data-residency implications where relevant.

Prefer established, maintained packages and services over unnecessary custom implementations. Do not add packages merely because they are fashionable or commonly used.

### 7.2 Cloud architecture

- Keep secrets and credentials outside source control.
- Separate development, staging, and production environments.
- Use appropriate access controls for cloud resources.
- Configure backups and recovery procedures.
- Protect uploaded documents and private media.
- Use suitable image optimization and delivery infrastructure.
- Avoid exposing internal service credentials to the browser.
- Design integrations so providers can be replaced without rewriting unrelated business logic.

## 8. Security and privacy

Security must be designed into each feature. Minimum expectations include secure password hashing; secure session and authentication management; multi-factor authentication for privileged accounts where appropriate; role-based and resource-level authorization; least-privilege database and service credentials; rate limiting and abuse protection; secure document uploads; input validation and safe output handling; protection against common web vulnerabilities; audit logs for sensitive actions; secure secret management; and appropriate personal-data handling under applicable Nigerian data protection requirements.

No agent may expose credentials, tokens, private customer data, or production financial information in source code, logs, documentation, or commits.

## 9. SEO and marketing

SEO is an architectural requirement. The application should support crawlable vendor storefronts, product and category pages, appropriate metadata and canonical URLs, XML sitemaps and robots directives, relevant structured data, optimized images and Core Web Vitals, social sharing metadata, and analytics and marketing attribution where appropriate.

Do not generate large numbers of low-quality or duplicate pages merely to increase indexed URLs.

## 10. AI-agent interoperability

The repository, not a particular AI provider's memory, is the project's long-term source of truth.

- Maintain a root `AGENTS.md` for shared project instructions.
- Maintain subsystem-specific instructions where needed.
- Keep provider-specific instruction files short and refer them to shared instructions.
- Store product requirements, architecture decisions, current project state, and active tasks in repository documentation.
- Agents must inspect relevant code before modifying it.
- Agents must not silently convert proposals into approved requirements.
- Agents must identify assumptions and unresolved decisions.
- Agents must report exactly what they changed and which checks they ran.
- Agents must not claim tests, builds, migrations, or deployments succeeded unless they actually ran and succeeded.

### Agent task protocol

Before implementation, an agent must read root and subsystem instructions, review current state and active task, inspect intended files, identify dependencies and side effects, and define scope.

After implementation, an agent must run relevant tests, linting, type checks, and builds where available; report actual results and checks not run; update relevant documentation; record incomplete work and follow-up tasks; and summarize modified files and decisions.

## 11. Git and change management

- Preserve a clean, understandable commit history.
- Use focused changes and descriptive commit messages.
- Avoid unrelated modifications in the same task.
- Review diffs before committing.
- Do not discard unexplained working-tree changes.
- Do not use destructive Git commands to resolve uncertain repository states.
- Use branches or isolated worktrees for independent agent tasks where practical.
- Do not allow multiple agents to modify the same files concurrently without coordination.

## 12. Testing and quality assurance

New features must include appropriate tests. Priority areas include authentication and authorization, vendor onboarding and verification, subscription entitlements, product and inventory operations, order creation and fulfilment, payment processing and webhooks, savings goals and provider reconciliation, future payment-plan and Easy Pay capabilities, refunds and disputes, and administrative operations.

Financial and authorization tests must cover failure cases, duplicate requests, unauthorized access, and inconsistent state transitions.

## 13. Documentation and decision management

Maintain project documentation that distinguishes confirmed requirements, approved technical decisions, proposals, open questions, implemented features, and verified results. Use Architecture Decision Records (ADRs) for significant technical choices.

## 14. Change authorization

Agents may inspect, analyze, propose, and implement work within an explicitly assigned task. They must not independently make production database changes; perform destructive migrations or data deletion; deploy to production; change live payment-provider settings; initiate real financial transactions; modify production credentials or access controls; or introduce a new financial custody or credit model. Such actions require explicit authorization.

---

**Governing principle:** Build PayWise Mall as a secure, maintainable, extensible, and auditable online commerce platform. Preserve approved business requirements, make assumptions visible, choose infrastructure and dependencies deliberately, and keep project knowledge portable across AI agents and development environments.
