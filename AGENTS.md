# Project guide for coding agents

## What this project is

This is a self-hosted attendance journal for school councils and similar groups. The interface is currently in Lithuanian. Each deployment belongs to one organization and its own database; this is not a multi-tenant service.

The app is a static browser client with Vercel serverless API functions, Neon PostgreSQL, and optional SMTP email. `vercel.json` contains generic URL and scheduled-backup settings, not deployment-specific IDs.

## Main areas

- `api/`: server-side API handlers. Keep authentication, permission checks, input validation, and database work on the server.
- `lib/server.js`: shared server helpers, database access, sessions, permissions, and schema migrations.
- `lib/`: shared server-side modules for mail, operations, and WebAuthn.
- Root-level HTML, JavaScript, and CSS: browser UI and attendance tools.
- `forms.js`: generic starter text for the editable document templates.
- `privatumas.html`: a privacy-information starter template, not a finished legal policy.
- `vercel.json`: Vercel routing and scheduled backup configuration.

## Local setup

- Use Node.js 18 or newer and npm.
- Install dependencies with `npm install`.
- For local API and UI development, configure `.env` from `.env.example` and run `npx vercel dev`.
- `DATABASE_URL` and `SESSION_SECRET` are required. SMTP settings and `CRON_SECRET` are optional.
- Never commit `.env` files, credentials, production student data, or screenshots containing personal information.

## Change guidance

- Keep organization names, personal contact details, school-specific content, and custom logos out of generic defaults. Use neutral examples such as `example.org`.
- Keep the UI in Lithuanian unless a translation is requested. Keep contributor and deployment documentation accurate and update the README when setup requirements change.
- Treat the privacy page and document forms as configurable templates. Do not claim that a deployment is legally compliant without a review of its real data practices.
- Database schema changes run through `ensureSchema()` in `lib/server.js`. Bump `SCHEMA_V` when changing its migrations, and preserve the existing migration path for deployed databases.
- Keep secrets in environment variables; update `.env.example` with variable names and safe placeholders only.
- Do not add real credentials, production data, or a shared database to examples, tests, issues, or docs.

## Validation

There is no configured test script in `package.json`. At minimum, check JavaScript syntax with:

```bash
find . -path './vendor' -prune -o -name '*.js' -print0 | xargs -0 -n1 node --check
```

Also validate JSON configuration after changing `manifest.json`, `package.json`, `package-lock.json`, or `vercel.json`. For behavior that depends on Neon or Vercel, use a separate development database and deployment, never production data.
