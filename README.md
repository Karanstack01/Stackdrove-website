# StackDrove Website

Official website for **StackDrove** — Business Systems Engineering & Operations Automation.

Built with **Next.js 16** (App Router, `cacheComponents`, `partialPrefetching`), **React 19**, **TypeScript**, **Tailwind CSS v4**, **Lucide Icons**, and **Zod**.

## Theme Palette

| Role | Color | Hex |
| --- | --- | --- |
| Primary | Midnight | `#0B1220` |
| Signature Accent | Signal Orange | `#FF8A00` |
| Secondary | Slate | `#475569` |
| Light Background | Mist | `#F1F5F9` |
| Contrast | White | `#FFFFFF` |

Includes Light / Dark theme toggle (`localStorage`-persisted).

## Key Routes

- `/` — Home
- `/solutions` — Solutions Hub
- `/solutions/custom-business-systems` — Custom Business Systems
- `/solutions/workflow-automation` — Workflow Automation
- `/solutions/system-integration` — System Integration
- `/solutions/saas-development` — SaaS Development
- `/systems` & `/systems/[slug]` — 12-System Portfolio
- `/services` — Engineering Services
- `/industries` — Target Sectors
- `/how-we-work` — 8-Stage Delivery Process
- `/case-studies` — Architecture Blueprints
- `/dme` — Data Management & Engineering (Solution Concept)
- `/insights` & `/insights/[slug]` — Operations Notes
- `/about` — Company & Approach
- `/contact` — Business Inquiry Form & Discovery Call booking
- `/api/inquiries` — Server-side lead ingestion endpoint (Google Sheets + optional email)

## Local Development

```bash
npm install
npm run dev
```

For production verification:

```bash
npm run lint
npm run build
npm run start
```

## Environment Variables

Copy `.env.example` to `.env.local` for local development or configure these variables in your host (e.g., Vercel Environment Variables):

- `GOOGLE_SHEET_WEBHOOK_URL` — Apps Script Web App URL for lead storage (see `integrations/google-sheets/SETUP.md`)
- `GOOGLE_SHEET_SHARED_SECRET` — Optional shared secret verified by `integrations/google-sheets/Code.gs`
- `RESEND_API_KEY`, `INQUIRY_FROM_EMAIL`, `INQUIRY_TO_EMAIL` — Optional email notifications via Resend

Never expose these variables with `NEXT_PUBLIC_` prefixes.
