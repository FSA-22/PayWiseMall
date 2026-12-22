# PayWise Mall

PayWise Mall is an online commerce platform designed to connect vendors with customers. Vendors can create digital storefronts, list products, and reach customers through an online marketplace.

Vendors may operate exclusively online or may already have physical business locations. A physical shop is optional and is not a PayWise Mall tenancy.

## Product Overview

The product is intended to support:

- An online marketplace for vendor products.
- Dedicated vendor storefronts.
- Vendor subscription tiers: Basic, Premium, and Platinum.
- Customer savings towards selected products.
- Vendor accountability and customer-protection workflows.
- Security, search engine optimization (SEO), and marketing.
- Multiple sustainable revenue streams.

These are product requirements and capabilities, not a claim that every feature has already been implemented.

Future possibilities such as Easy Pay, instalment payments, loyalty programmes, and additional financial products require separate product, technical, and risk assessments before implementation.

See [`docs/product/PRODUCT_OVERVIEW.md`](docs/product/PRODUCT_OVERVIEW.md) for the approved product baseline.

## Technology Stack

### Frontend

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Radix UI
- React Hook Form
- Zod
- ESLint

### Backend

- Node.js
- Express 5
- TypeScript
- Prisma ORM
- PostgreSQL database technology
- Supabase as the permanently selected database platform/provider
- Zod
- Pino

### Database Infrastructure

PayWise Mall uses **PostgreSQL** as its database technology and **Supabase** as its permanently selected managed database platform/provider.

The backend connects to Supabase-hosted PostgreSQL through Prisma. The repository's backend is configured to read database connection settings from environment variables; credentials and project-specific connection strings are not stored in the repository.

This provider decision does not imply that Supabase Authentication, Storage, or other Supabase services are implemented.

## Repository Structure

```text
PayWiseMall/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── config/
│   │   ├── lib/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── package.json
│   └── prisma.config.ts
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── constants/
│   │   ├── data/
│   │   ├── lib/
│   │   └── types/
│   ├── public/
│   ├── package.json
│   └── tsconfig.json
│
├── docs/
│   ├── development/
│   ├── engineering/
│   └── product/
│
├── .gitattributes
├── AGENTS.md
└── README.md
```

## Current Implementation Status

### Frontend

The frontend is a Next.js App Router application.

Existing route areas include:

- Authentication: sign-in and sign-up.
- Main application: dashboard, marketplace, activity, goals, account upgrade, order history, and order tracking.
- Public pages: home, about, blog, and products.

The application also contains reusable components, shared utilities, constants, data, and TypeScript types.

The presence of a route or page does not necessarily mean its complete business functionality has been implemented.

### Backend

The backend currently contains an Express application with:

- HTTP server startup.
- Environment configuration.
- PostgreSQL/Prisma configuration.
- A health-check endpoint at `GET /health`.

The current Prisma schema defines these initial models:

- User
- Vendor
- Product
- Order
- OrderItem
- VendorStats
- NewsletterSubscriber

The backend is an evolving foundation. The presence of database models does not imply that all corresponding API endpoints or complete business workflows are available.

### Features Requiring Further Development

The approved product scope includes capabilities that are not yet fully represented in the inspected backend implementation. These include customer savings, subscription lifecycle management, richer vendor verification, payment-provider operations, refunds, disputes, and audit trails.

See [`docs/development/CURRENT_STATE.md`](docs/development/CURRENT_STATE.md) for the inspected implementation baseline.

## Getting Started

### Prerequisites

- Node.js and npm.
- Access to the PayWise Mall Supabase project, or an explicitly authorized development Supabase project.
- Git.

### 1. Clone the Repository

```bash
git clone https://github.com/fsa-22/PayWiseMall.git
cd PayWiseMall
```

### 2. Install Dependencies

Install frontend dependencies:

```bash
cd frontend
npm install
```

Install backend dependencies:

```bash
cd ../backend
npm install
```

### 3. Configure Backend Environment Variables

**Repository configuration:** The backend loads environment variables from a file based on `NODE_ENV` and requires `DATABASE_URL`. The approved database platform is Supabase. No developer-specific credentials or connection strings are included in this repository.

**Steps for a new developer:** Obtain authorized access to the appropriate Supabase project and create the local environment file below. Do not create or use a separate project unless it is authorized for development.

For local development, create:

```text
backend/.env.development.local
```

The backend requires `DATABASE_URL`.

The environment configuration also reads the following variables:

```dotenv
NODE_ENV=development
PORT=5000

DATABASE_URL=your_supabase_postgresql_connection_string
DIRECT_URL=your_supabase_direct_postgresql_connection_string

CLIENT_URL=http://localhost:3000

ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret

ACCESS_TOKEN_EXPIRES_IN=your_access_token_expiry
REFRESH_TOKEN_EXPIRES_IN=your_refresh_token_expiry

RESEND_API_KEY=your_resend_api_key
```

Obtain the PostgreSQL connection details from the authorized Supabase project's database connection settings.

Configure `DATABASE_URL` and `DIRECT_URL` with the appropriate Supabase connection strings for application connections and direct database operations respectively. Follow the connection guidance for your Supabase project and deployment environment.

Keep real credentials, database passwords, and API secrets out of Git. Repository presence of environment-variable handling does not mean that a new developer's local environment has been configured or that database connectivity has been tested.

### 4. Run the Backend

From the `backend` directory:

```bash
npm run dev
```

The backend development script starts the Express server using `tsx watch`.

The current health-check endpoint is:

```text
GET http://localhost:5000/health
```

Expected response:

```json
{
  "status": "OK"
}
```

### 5. Run the Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

The Next.js development server normally serves the application at:

```text
http://localhost:3000
```

## Available Scripts

### Frontend

Run these commands from `frontend/`.

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the frontend for production |
| `npm run start` | Start the production Next.js server |
| `npm run lint` | Run ESLint |

### Backend

Run these commands from `backend/`.

| Command | Purpose |
|---|---|
| `npm run dev` | Start the backend in watch mode |
| `npm run build` | Compile TypeScript |
| `npm run start` | Start the compiled backend |
| `npm run lint` | Run ESLint |

Production build and startup instructions remain subject to verification of the TypeScript output configuration.

## Engineering Documentation

The `docs/` directory contains the project's engineering and product documentation.

- [`docs/product/PRODUCT_OVERVIEW.md`](docs/product/PRODUCT_OVERVIEW.md) — approved product definition, scope, and open product questions.
- [`docs/engineering/ENGINEERING_CONSTITUTION.md`](docs/engineering/ENGINEERING_CONSTITUTION.md) — engineering principles and development standards.
- [`docs/development/CURRENT_STATE.md`](docs/development/CURRENT_STATE.md) — inspected implementation baseline.
- [`docs/development/CURRENT_TASK.md`](docs/development/CURRENT_TASK.md) — current development focus.

Repository-specific instructions are also provided through `AGENTS.md` files.

## Development Principles

Development should follow the approved product requirements and engineering constitution.

In particular:

- Keep product requirements distinct from implemented functionality.
- Prefer clear separation of frontend, backend, and data responsibilities.
- Treat financial operations and customer savings with appropriate security, accuracy, and accountability.
- Avoid introducing unapproved product features.
- Record significant architectural decisions and changes in the documentation.

## Contributing

Contributions should follow the repository's engineering instructions and established development workflow. Review the relevant documentation before making architectural or product-scope changes.
