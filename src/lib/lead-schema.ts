import { z } from "zod";

/**
 * Canonical Lead Schema shared across:
 * 1) Discovery Call Booking Modal
 * 2) Business Inquiry Form (/contact)
 * 3) POST /api/inquiries (server validation)
 * 4) Google Sheets Apps Script (integrations/google-sheets/Code.gs)
 *
 * Column order in Google Sheet MUST match SHEET_COLUMNS exactly.
 */
export const SHEET_COLUMNS = [
  "referenceId",
  "submittedAt",
  "leadType",
  "fullName",
  "businessEmail",
  "companyName",
  "phoneNumber",
  "industry",
  "serviceRequired",
  "preferredDate",
  "preferredTimeSlot",
  "timezone",
  "currentChallenge",
  "additionalRequirements",
  "sourcePage",
  "consent",
  "status",
] as const;

export const SHEET_HEADERS = [
  "Reference ID",
  "Submitted At (IST)",
  "Lead Type",
  "Full Name",
  "Business Email",
  "Company Name",
  "Phone Number",
  "Industry",
  "Service Required",
  "Preferred Date",
  "Preferred Time Slot",
  "Timezone",
  "Current Challenge",
  "Additional Requirements",
  "Source Page",
  "Consent",
  "Status",
] as const;

export const leadSchema = z
  .object({
    leadType: z
      .enum(["business_inquiry", "discovery_call"])
      .default("business_inquiry"),
    fullName: z
      .string({ error: "Please enter your full name." })
      .trim()
      .min(2, "Please enter your full name.")
      .max(120),
    businessEmail: z
      .string({ error: "Please enter a valid business email address." })
      .trim()
      .email("Please enter a valid business email address.")
      .max(160),
    companyName: z
      .string({ error: "Please enter your company name." })
      .trim()
      .min(2, "Please enter your company name.")
      .max(160),
    phoneNumber: z
      .string({ error: "Please enter a valid phone number." })
      .trim()
      .min(7, "Please enter a valid phone number.")
      .max(30),
    industry: z
      .string({ error: "Please select an industry." })
      .trim()
      .min(2, "Please select an industry.")
      .max(120),
    serviceRequired: z
      .string({ error: "Please select a service or topic." })
      .trim()
      .min(2, "Please select a service or topic.")
      .max(140),
    preferredDate: z.string().trim().max(40).optional().default(""),
    preferredTimeSlot: z.string().trim().max(60).optional().default(""),
    timezone: z.string().trim().max(60).optional().default("IST (UTC+05:30)"),
    currentChallenge: z
      .string({
        error:
          "Please briefly describe your challenge or goal (at least 10 characters).",
      })
      .trim()
      .min(
        10,
        "Please briefly describe your challenge or goal (at least 10 characters)."
      )
      .max(2000),
    additionalRequirements: z.string().trim().max(2000).optional().default(""),
    sourcePage: z.string().trim().max(200).optional().default("/"),
    consent: z.literal(true, {
      message:
        "Please confirm consent so StackDrove can respond to your request.",
    }),
    // Honeypot field — must stay empty
    website: z.string().max(0, "Invalid submission.").optional().default(""),
  })
  .superRefine((data, ctx) => {
    if (data.leadType === "discovery_call") {
      if (!data.preferredDate) {
        ctx.addIssue({
          code: "custom",
          path: ["preferredDate"],
          message: "Please choose a preferred date for your discovery call.",
        });
      }
      if (!data.preferredTimeSlot) {
        ctx.addIssue({
          code: "custom",
          path: ["preferredTimeSlot"],
          message: "Please select a preferred time slot.",
        });
      }
    }
  });

export type LeadPayload = z.infer<typeof leadSchema>;

export interface GoogleSheetRow {
  referenceId: string;
  submittedAt: string;
  leadType: "Discovery Call" | "Business Inquiry";
  fullName: string;
  businessEmail: string;
  companyName: string;
  phoneNumber: string;
  industry: string;
  serviceRequired: string;
  preferredDate: string;
  preferredTimeSlot: string;
  timezone: string;
  currentChallenge: string;
  additionalRequirements: string;
  sourcePage: string;
  consent: "Yes";
  status: "Discovery Requested" | "Inquiry Received";
}

export function formatIstTimestamp(date: Date): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

export function toGoogleSheetRow(
  input: LeadPayload,
  referenceId: string,
  now = new Date()
): GoogleSheetRow {
  const isDiscovery = input.leadType === "discovery_call";
  const rawSource = (input.sourcePage || "").trim();
  const formattedSource =
    rawSource && rawSource !== "/"
      ? rawSource
      : isDiscovery
      ? "Home (/) — Discovery Call"
      : "Contact (/contact) — Business Inquiry Form";

  return {
    referenceId,
    submittedAt: formatIstTimestamp(now),
    leadType: isDiscovery ? "Discovery Call" : "Business Inquiry",
    fullName: input.fullName,
    businessEmail: input.businessEmail,
    companyName: input.companyName,
    phoneNumber: input.phoneNumber,
    industry: input.industry,
    serviceRequired: input.serviceRequired,
    preferredDate: input.preferredDate || "—",
    preferredTimeSlot: input.preferredTimeSlot || "—",
    timezone: input.timezone || "IST (UTC+05:30)",
    currentChallenge: input.currentChallenge,
    additionalRequirements: input.additionalRequirements || "",
    sourcePage: formattedSource,
    consent: "Yes",
    status: isDiscovery ? "Discovery Requested" : "Inquiry Received",
  };
}

export const DISCOVERY_TIME_SLOTS = [
  "10:00 AM – 10:30 AM",
  "11:00 AM – 11:30 AM",
  "12:00 PM – 12:30 PM",
  "02:00 PM – 02:30 PM",
  "03:30 PM – 04:00 PM",
  "05:00 PM – 05:30 PM",
  "06:30 PM – 07:00 PM",
] as const;

export const LEAD_SERVICE_OPTIONS = [
  "Process Optimization",
  "Workflow Automation",
  "Business Systems Engineering",
  "Dashboards & Operational Intelligence",
  "Intelligent Operations Automation",
  "Operations Enablement",
  "CRM & Sales Pipeline System",
  "HRMS & Employee Management System",
  "Invoice Follow-up & Payment Recovery",
  "MIS & Management Intelligence Dashboard",
  "Data Management Executive (DME)",
  "General Systems Discovery",
] as const;
