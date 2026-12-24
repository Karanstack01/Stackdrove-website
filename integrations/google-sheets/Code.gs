/**
 * StackDrove — Unified Lead Storage (Google Apps Script)
 * ------------------------------------------------------
 * Captures BOTH:
 *   1. Discovery Call requests  (leadType = "Discovery Call")
 *   2. Business Inquiry Form    (leadType = "Business Inquiry")
 *
 * Schema matches src/lib/lead-schema.ts (SHEET_COLUMNS) 1:1.
 *
 * SETUP:
 * 1. Create a Google Sheet (e.g. "StackDrove Leads").
 * 2. Open Extensions -> Apps Script, replace Code.gs with this file.
 * 3. (Recommended) Open Project Settings -> Script Properties and add:
 *      SHARED_SECRET = <any long random string>
 *    (Must match GOOGLE_SHEET_SHARED_SECRET in your website .env.local)
 * 4. Click Deploy -> New deployment -> Select type: Web app
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 5. Copy the Web App URL into .env.local as:
 *      GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
 */

var LEADS_SHEET_NAME = "Leads";
var SUMMARY_SHEET_NAME = "Summary";

var SHEET_COLUMNS = [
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
];

var SHEET_HEADERS = [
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
];

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

/**
 * Prevent Google Sheets formula injection when users submit text
 * starting with =, +, -, @, tab, or carriage return.
 */
function sanitizeCell(value) {
  if (value === null || value === undefined) return "";
  var str = String(value);
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function ensureSheets(spreadsheet) {
  var leadsSheet = spreadsheet.getSheetByName(LEADS_SHEET_NAME);
  if (!leadsSheet) {
    leadsSheet = spreadsheet.insertSheet(LEADS_SHEET_NAME);
  }

  // Write & style header row if empty
  if (leadsSheet.getLastRow() === 0) {
    leadsSheet.appendRow(SHEET_HEADERS);
    var headerRange = leadsSheet.getRange(1, 1, 1, SHEET_HEADERS.length);
    headerRange
      .setBackground("#0F1613")
      .setFontColor("#FFFFFF")
      .setFontWeight("bold")
      .setVerticalAlignment("middle")
      .setWrap(true);
    leadsSheet.setRowHeight(1, 36);
    leadsSheet.setFrozenRows(1);

    // Comfortable default column widths
    var widths = [
      135, 165, 140, 160, 220, 180, 145, 180, 210, 125, 155, 130, 320, 260, 140,
      85, 110,
    ];
    for (var i = 0; i < widths.length; i++) {
      leadsSheet.setColumnWidth(i + 1, widths[i]);
    }
  }

  // Create live Summary tab if missing
  var summarySheet = spreadsheet.getSheetByName(SUMMARY_SHEET_NAME);
  if (!summarySheet) {
    summarySheet = spreadsheet.insertSheet(SUMMARY_SHEET_NAME);
    summarySheet.getRange("A1:B1").setValues([["Metric", "Count"]]);
    summarySheet
      .getRange("A1:B1")
      .setBackground("#0F1613")
      .setFontColor("#FFFFFF")
      .setFontWeight("bold");

    summarySheet.getRange("A2:B6").setValues([
      ["Total Leads", "=COUNTA(Leads!A2:A)"],
      ["Discovery Calls", '=COUNTIF(Leads!C2:C,"Discovery Call")'],
      ["Business Inquiries", '=COUNTIF(Leads!C2:C,"Business Inquiry")'],
      ["Discovery Requested", '=COUNTIF(Leads!Q2:Q,"Discovery Requested")'],
      ["Inquiry Received", '=COUNTIF(Leads!Q2:Q,"Inquiry Received")'],
    ]);
    summarySheet.setColumnWidth(1, 220);
    summarySheet.setColumnWidth(2, 120);
    summarySheet.setFrozenRows(1);
  }

  return leadsSheet;
}

/**
 * Health-check endpoint (open the deployed Web App URL in a browser to verify).
 */
function doGet() {
  return jsonResponse({
    ok: true,
    service: "StackDrove Leads Webhook",
    schemaVersion: "1.0",
    columns: SHEET_COLUMNS,
  });
}

/**
 * Receives POST requests from StackDrove Next.js server (/api/inquiries).
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: "Sheet is busy. Please retry.",
    });
  }

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "Empty request body." });
    }

    var body = JSON.parse(e.postData.contents);

    // Optional shared secret verification (recommended for production)
    var expectedSecret =
      PropertiesService.getScriptProperties().getProperty("SHARED_SECRET") ||
      "";
    if (expectedSecret && body.secret !== expectedSecret) {
      return jsonResponse({ ok: false, error: "Unauthorized request." });
    }

    var data = body.data || body;
    if (!data.referenceId || !data.businessEmail || !data.fullName) {
      return jsonResponse({
        ok: false,
        error:
          "Missing required lead fields (referenceId, fullName, businessEmail).",
      });
    }

    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ensureSheets(spreadsheet);

    var rowValues = SHEET_COLUMNS.map(function (key) {
      return sanitizeCell(data[key]);
    });

    sheet.appendRow(rowValues);
    var newRowIndex = sheet.getLastRow();

    return jsonResponse({
      ok: true,
      referenceId: data.referenceId,
      rowNumber: newRowIndex,
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : String(err),
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Run this once manually from the Apps Script editor to initialize the tabs & headers.
 */
function setupSpreadsheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureSheets(ss);
}
