# StackDrove Google Sheets Lead Storage — Setup Guide

Both the **Discovery Call Modal** and the **Business Inquiry Form (`/contact`)** post to the same secure Next.js API endpoint (`POST /api/inquiries`), which validates input with Zod and writes rows to your Google Sheet using one unified 17-column schema (`src/lib/lead-schema.ts`).

## Data Architecture

```
Discovery Call Modal ──┐
                       ├──► POST /api/inquiries (Zod + Rate Limit + Honeypot)
Business Inquiry Form ─┘               │
                                       ▼ (Server-side POST with shared secret)
                           Google Apps Script Web App (Code.gs)
                                       │
                                       ▼
                        Google Sheet: "Leads" tab + "Summary" tab
```

> Security: Your Google Sheet URL and shared secret are **server-side only** (`.env.local`) and never exposed in browser code.

## Exact Sheet Columns (1:1 Schema)

| # | Header | JSON Key | Example |
|---|---|---|---|
| 1 | Reference ID | `referenceId` | `SD-MXZX12AB` |
| 2 | Submitted At (IST) | `submittedAt` | `23/12/2026, 16:20:05` |
| 3 | Lead Type | `leadType` | `Discovery Call` or `Business Inquiry` |
| 4 | Full Name | `fullName` | `Rohan Mehta` |
| 5 | Business Email | `businessEmail` | `rohan@company.com` |
| 6 | Company Name | `companyName` | `Acme Ops Pvt Ltd` |
| 7 | Phone Number | `phoneNumber` | `+91 9876543210` |
| 8 | Industry | `industry` | `Growing SMEs` |
| 9 | Service Required | `serviceRequired` | `Workflow Automation` |
| 10 | Preferred Date | `preferredDate` | `2026-12-28` (or `—`) |
| 11 | Preferred Time Slot | `preferredTimeSlot` | `11:00 AM – 11:30 AM` (or `—`) |
| 12 | Timezone | `timezone` | `IST (UTC+05:30)` |
| 13 | Current Challenge | `currentChallenge` | `Tracking leads in spreadsheets...` |
| 14 | Additional Requirements | `additionalRequirements` | `WhatsApp reminders` |
| 15 | Source Page | `sourcePage` | `/` or `/contact` or `/systems/crm` |
| 16 | Consent | `consent` | `Yes` |
| 17 | Status | `status` | `New` |

## 3-Minute Setup

1. Create a new Google Sheet named **StackDrove Leads**.
2. Go to **Extensions → Apps Script**, delete any boilerplate, and paste the full contents of [`Code.gs`](./Code.gs).
3. Click **Save**, select `setupSpreadsheet` in the toolbar dropdown, and click **Run** (approve Google permissions). This creates both the formatted **`Leads`** tab and live **`Summary`** tab.
4. *(Recommended)* Open **Project Settings (gear icon) → Script Properties → Add property**:
   - Property: `SHARED_SECRET`
   - Value: generate any long random string
5. Click **Deploy → New deployment**:
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy** and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).
6. Create `.env.local` at the project root (copy from `.env.example`) and add:
   ```env
   GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_ID/exec
   GOOGLE_SHEET_SHARED_SECRET=YOUR_SAME_RANDOM_SECRET
   ```
7. Restart your Next.js server (`npm run dev` or rebuild + `npm run start`). Every Discovery Call request and Business Inquiry will now appear instantly in your Google Sheet!

> Note: When updating `Code.gs` in the future, always create a **New version** under **Deploy → Manage deployments** so the live URL runs your latest code.
