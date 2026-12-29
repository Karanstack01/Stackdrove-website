import { NextResponse } from "next/server";
import { leadSchema, SHEET_COLUMNS, toGoogleSheetRow } from "@/lib/lead-schema";

// Per-instance IP rate limiter (8 submissions per 10 minutes per IP)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 8;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "StackDrove Inquiries API",
    schemaVersion: "2.0",
    storageConfigured: {
      googleSheet: Boolean(process.env.GOOGLE_SHEET_WEBHOOK_URL),
      sharedSecret: Boolean(process.env.GOOGLE_SHEET_SHARED_SECRET),
      emailFallback: Boolean(process.env.RESEND_API_KEY),
    },
  });
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for") ?? "unknown";
  const ip = forwarded.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many requests submitted recently. Please wait a few minutes or email stackdrove@gmail.com directly.",
      },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = leadSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Honeypot & fast-bot time-trap silently succeed without forwarding
  const elapsedMs =
    typeof parsed.data.formStartedAt === "number"
      ? Date.now() - parsed.data.formStartedAt
      : null;
  const isSuspiciouslyFast =
    elapsedMs !== null && elapsedMs >= 0 && elapsedMs < 1500;

  if (parsed.data.website.trim().length > 0 || isSuspiciouslyFast) {
    return NextResponse.json({
      ok: true,
      referenceId: "SD-FILTERED",
      storage: { googleSheet: false, email: false, mode: "filtered" },
    });
  }

  const referenceId = `SD-${Date.now().toString(36).toUpperCase()}`;
  const sheetRow = toGoogleSheetRow(parsed.data, referenceId);

  let savedToGoogleSheet = false;
  let sheetEngine: string | null = null;
  let sheetError: string | null = null;
  let forwardedToEmail = false;

  // 1) Primary Storage: Google Sheets Web App (Apps Script)
  const sheetWebhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  const sheetSharedSecret = process.env.GOOGLE_SHEET_SHARED_SECRET || "";

  if (sheetWebhookUrl) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);

      const res = await fetch(sheetWebhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        redirect: "follow",
        signal: controller.signal,
        body: JSON.stringify({
          secret: sheetSharedSecret,
          schemaVersion: "2.0",
          columns: SHEET_COLUMNS,
          data: sheetRow,
        }),
      });
      clearTimeout(timeout);

      const text = await res.text();
      if (res.ok) {
        try {
          const json = JSON.parse(text);
          savedToGoogleSheet = json.ok === true;
          sheetEngine = typeof json.engine === "string" ? json.engine : null;
          if (!savedToGoogleSheet) {
            sheetError = json.error || "Apps Script returned ok:false";
          }
        } catch {
          // Some Apps Script responses return HTML on misconfigured access
          sheetError = "Unexpected response from Google Sheet Web App.";
        }
      } else {
        sheetError = `Google Sheet webhook HTTP ${res.status}`;
      }
    } catch (err) {
      sheetError =
        err instanceof Error ? err.message : "Failed to reach Google Sheet.";
      console.error("[StackDrove Leads] Google Sheet write failed:", sheetError);
    }
  }

  // 2) Optional secondary notification via Resend
  const resendKey = process.env.RESEND_API_KEY;
  const recipientEmail = process.env.INQUIRY_TO_EMAIL || "stackdrove@gmail.com";
  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.INQUIRY_FROM_EMAIL || "onboarding@resend.dev",
          to: [recipientEmail],
          reply_to: sheetRow.businessEmail,
          subject: `[StackDrove ${sheetRow.leadType} ${referenceId}] ${sheetRow.companyName}`,
          text: [
            `Reference ID: ${sheetRow.referenceId}`,
            `Submitted At (IST): ${sheetRow.submittedAt}`,
            `Lead Type: ${sheetRow.leadType}`,
            `Name: ${sheetRow.fullName}`,
            `Email: ${sheetRow.businessEmail}`,
            `Company: ${sheetRow.companyName}`,
            `Phone: ${sheetRow.phoneNumber}`,
            `Industry: ${sheetRow.industry}`,
            `Service / Topic: ${sheetRow.serviceRequired}`,
            `Preferred Date: ${sheetRow.preferredDate}`,
            `Preferred Time: ${sheetRow.preferredTimeSlot} (${sheetRow.timezone})`,
            `Source Page: ${sheetRow.sourcePage}`,
            ``,
            `Current Challenge / Goal:`,
            sheetRow.currentChallenge,
            ``,
            `Additional Requirements:`,
            sheetRow.additionalRequirements || "None",
          ].join("\n"),
        }),
      });
      forwardedToEmail = res.ok;
    } catch (err) {
      console.error("[StackDrove Leads] Resend dispatch failed:", err);
    }
  }

  if (!savedToGoogleSheet && !forwardedToEmail) {
    console.info("[StackDrove Lead — preview/local mode]", {
      referenceId: sheetRow.referenceId,
      leadType: sheetRow.leadType,
      companyName: sheetRow.companyName,
      preferredDate: sheetRow.preferredDate,
      preferredTimeSlot: sheetRow.preferredTimeSlot,
      sheetConfigured: Boolean(sheetWebhookUrl),
      sheetError,
    });
  }

  // If Google Sheet IS configured in production and failed, return 502 so nothing is silently lost
  if (sheetWebhookUrl && !savedToGoogleSheet && !forwardedToEmail) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not save your request right now. Please try again in a moment or email stackdrove@gmail.com directly.",
      },
      { status: 502 }
    );
  }

  const isDiscovery = parsed.data.leadType === "discovery_call";
  const storageMode = savedToGoogleSheet
    ? "google_sheet"
    : forwardedToEmail
    ? "email_only"
    : "local_verified";

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      leadType: parsed.data.leadType,
      storage: {
        googleSheet: savedToGoogleSheet,
        sheetEngine,
        email: forwardedToEmail,
        mode: storageMode,
      },
      message: savedToGoogleSheet
        ? isDiscovery
          ? "Your Discovery Call request has been recorded. We'll confirm your slot shortly."
          : "Your Business Inquiry has been saved. StackDrove will respond shortly."
        : "Validated cleanly in local preview mode. Add GOOGLE_SHEET_WEBHOOK_URL in .env.local to store every submission directly in your Google Sheet.",
    },
    { status: 201 }
  );
}
