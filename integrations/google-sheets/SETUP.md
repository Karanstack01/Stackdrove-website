# StackDrove Google Sheets Lead Storage — Advanced Service Setup (v2.0)

Both the **Discovery Call Modal** and the **Business Inquiry Form (`/contact`)** post to `POST /api/inquiries`, which validates with Zod and writes rows to your Google Sheet using one unified 17-column schema (`src/lib/lead-schema.ts`).

## Architecture

```
Discovery Call Modal ──┐
                       ├──► POST /api/inquiries (Zod + Rate Limit + Honeypot)
Business Inquiry Form ─┘               │
                                       ▼ (Server-side POST with shared secret)
                    Google Apps Script Web App (Code.gs v2.0)
                      ├── Advanced Sheets API v4 (atomic append + batchUpdate)
                      ├── Zero-downtime fallback to SpreadsheetApp
                      ├── Duplicate Reference ID guard + formula sanitization
                      └── Tabs: "Leads" + "Summary" + "Audit_Log"
```

> Security: Your Google Sheet URL and shared secret stay **server-side only** (`.env.local` / Vercel Environment Variables) and are never exposed in browser code.

## Exact Sheet Columns (1:1 Schema)

| # | Header | JSON Key | Example |
|---|---|---|---|
| 1 | Reference ID | `referenceId` | `SD-MXZX12AB` |
| 2 | Submitted At (IST) | `submittedAt` | `24/12/2026, 16:20:05` |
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
| 15 | Source Page | `sourcePage` | `Hero — Discuss Your System` / `Business Inquiry Form` |
| 16 | Consent | `consent` | `Yes` |
| 17 | Status | `status` | `Discovery Requested` / `Inquiry Received` |

## What v2.0 Advanced Service Adds

1. **Google Sheets API v4 (`Sheets.Spreadsheets.Values.append`)**: Atomic `RAW` appends immune to formula injection and `+91` phone mangling.
2. **One-Shot `batchUpdate` Formatting**: Midnight `#0B1220` headers, frozen row 1, auto-filter across `A:Q`, tuned column widths.
3. **Status Dropdown & Conditional Formatting**: `Discovery Requested`, `Inquiry Received`, `Contacted`, `Scheduled`, `Proposal Sent`, `Won`, `Archived`.
4. **Duplicate Reference ID Guard**: Prevents double rows on network retries.
5. **Live `Summary` Dashboard Tab**: Totals, Lead Types, Status counts, and Source attribution formulas.
6. **`Audit_Log` Tab**: Logs every write, duplicate skip, source page, and engine (`SheetsAPI-v4` vs `SpreadsheetApp-fallback`).
7. **Optional Instant Email Alerts**: Set `NOTIFY_EMAIL` in Script Properties to receive an email on every lead using `MailApp` (no extra API key required).

## Setup / Upgrade Steps

1. Open your Google Sheet → **Extensions → Apps Script**.
2. Replace `Code.gs` with the full contents of [`Code.gs`](./Code.gs) and click **Save**.
3. **Enable Advanced Sheets Service**:
   - In the left sidebar, click **+** next to **Services**.
   - Select **Google Sheets API** (`Identifier: Sheets`, `Version: v4`) → click **Add**.
4. *(Recommended)* Open **Project Settings (gear icon) → Script Properties**:
   - `SHARED_SECRET` — long random string matching `GOOGLE_SHEET_SHARED_SECRET` in `.env.local`
   - `NOTIFY_EMAIL` — e.g. `stackdrove@gmail.com` for instant lead email alerts (optional)
5. Select `setupSpreadsheet` in the toolbar dropdown → click **Run** (approve permissions). This builds/upgrades `Leads`, `Summary`, and `Audit_Log` with dropdowns and conditional formatting.
6. Deploy a **New version**:
   - **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**.
   - Opening the Web App URL in a browser should return `"schemaVersion": "2.0"` and `"engine": "SheetsAPI-v4"`.
