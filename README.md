<p align="center">
  <img src="docs/banner.svg" alt="A perfect solution for school council attendance" width="100%">
</p>

<p align="center">
  A perfect solution for school council attendance.<br>
  Your own database. Your own deployment. No credentials or organization branding included.
</p>

<p align="center">
  <a href="https://vercel.com/new/clone?repository-url=https://github.com/aarnius/attendance"><img alt="Deploy with Vercel" src="https://vercel.com/button"></a>
</p>

## ✨ What it does

| | |
|---|---|
| 📅 **Attendance** | Track meetings, activities, attendance and excuses |
| 👥 **Members** | Organize students into groups and manage access by role |
| 📊 **Overview** | Review attendance, export reports and keep an action log |
| 📝 **Documents** | Create editable forms, certificates and meeting notes |
| 🔐 **Accounts** | Password sign-in, passkeys and one-time account setup codes |
| 💾 **Backups** | Create database backups and restore them from the admin tools |
| 🎨 **Personalization** | Choose themes and customize document templates |

The interface is currently in Lithuanian. Each deployment is intended for one organization; this project is **not a shared multi-tenant service**. Deploy a separate instance and database for each group.

## 🧭 How it fits together

```mermaid
flowchart LR
  browser["🌐 Browser / PWA"] --> vercel["⚙️ Vercel API functions"]
  vercel --> db["🗄️ Neon PostgreSQL"]
  vercel -. optional .-> smtp["✉️ SMTP email"]
```

| Path | Purpose |
|---|---|
| `api/` | Serverless API endpoints |
| `lib/server.js` | Database schema, sessions, permissions and shared server helpers |
| `*.html`, `*.js`, `*.css` | Browser app and admin interface |
| `forms.js` | Neutral starter templates for generated documents |
| `AGENTS.md` | Project architecture, development guidance and recommendations for coding agents |
| `vercel.json` | Clean URLs and scheduled backup configuration |

## 🚀 Deploy to Vercel

1. Create a **Neon PostgreSQL** database and copy its connection string.
2. Import this public repository into Vercel. The included `vercel.json` is generic; it contains no account or project identifiers.
3. In **Project → Settings → Environment Variables**, set the required variables below. Keep all credentials in Vercel, never in Git.
4. Deploy. The application creates and updates its database schema automatically.
5. Open the site and create the initial administrator account **before sharing the URL**. The first account setup is intentionally available only while the database has no users.
6. Configure your own organization name, document templates, email sender and privacy information before using real data.

### Environment variables

| Variable | Required | What it is |
|---|:---:|---|
| `DATABASE_URL` | ✅ | Neon PostgreSQL connection string |
| `SESSION_SECRET` | ✅ | A unique random secret of at least 16 characters; use 32+ random bytes |
| `PUBLIC_URL` | — | Canonical app URL used in generated email links; usually `https://<your-project>.vercel.app` |
| `CRON_SECRET` | — | Secret for authorizing scheduled backup requests |
| `SMTP_USER`, `SMTP_PASS` | — | SMTP account for email features |
| `SMTP_HOST`, `SMTP_PORT` | — | SMTP server settings; defaults to `smtp.gmail.com` and port `465` |
| `MAIL_FROM`, `MAIL_REPLY_TO` | — | Optional sender and reply-to addresses |

Generate a session secret locally with `openssl rand -base64 32`. Never commit the generated value. `.env.example` lists the variable names without containing credentials.

Email delivery is optional. Configure SMTP before using invitations, reminders or other email actions. Database backups use the included Vercel Cron schedule; configure `CRON_SECRET` in Vercel to protect the scheduled endpoint.

## 🧪 Local development

You need **Node.js 18+**, npm and a PostgreSQL connection string. Copy `.env.example` to `.env`, fill in the required values locally, then run:

```bash
npm install
npx vercel dev
```

The local environment needs the same `DATABASE_URL` and `SESSION_SECRET` as a deployment. Do not use real student data in development, issue reports or screenshots.

For a quick syntax check of the JavaScript files:

```bash
find . -path './vendor' -prune -o -name '*.js' -print0 | xargs -0 -n1 node --check
```

## 💬 Need a hand?

Having trouble setting up or using the system? Upload this public repository, or share its link, with Claude, GitHub Copilot, ChatGPT or Gemini and ask for help. You can also email [Arnas](mailto:arnas@varnezas.lt). Never share student records, passwords, database URLs or other private information in an AI chat or public issue.

## 🛡️ Before using real data

- **No secrets in Git.** Keep database URLs, session secrets, SMTP passwords and cron secrets in environment-variable settings only.
- **Use a separate database per organization.** Never point a public demo at a production database.
- **Finish the privacy page.** `privatumas.html` is a starter checklist, not a legal policy. Replace it with accurate information about your data controller, purposes, legal bases, retention, providers and contact process.
- **Review access and backups.** Create the initial administrator before sharing the URL, configure email only when needed, and test a backup/restore process.
- **Change the schema version for migrations.** Schema changes run through `ensureSchema()` in `lib/server.js`; bump `SCHEMA_V` when changing its migrations.

## 📄 License

This project is available under the custom terms in [LICENSE](LICENSE). They allow internal organizational use and free redistribution of original or modified copies, subject to attribution and change-notice requirements. Selling the project or offering it as a paid hosted service is not permitted. Third-party components remain subject to their own licenses.

The application credit `made by @aarnius on GitHub` must remain visible and unchanged. The license prohibits removing or changing it, but because this is self-hosted software, it cannot technically prevent someone from editing the source; doing so violates the license. The license is based on the rights available under the [Lithuanian Law on Copyright and Related Rights](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/TAIS.81676/uVqCEpFQKv) and is not legal advice. Have it reviewed by a qualified lawyer for your specific use.
