/**
 * StackDrove — Unified Lead Storage (Google Apps Script v2.0)
 * -----------------------------------------------------------
 * Uses Google Sheets ADVANCED SERVICE (Sheets API v4) for:
 *   - Atomic batch formatting (Midnight #0B1220 header, frozen row, auto-filter, widths)
 *   - High-speed RAW value appends (immune to formula injection & +91 truncation)
 *   - Duplicate Reference ID idempotency guard
 *   - Status column dropdown Data Validation & conditional formatting badges
 *   - Live "Summary" dashboard tab (Totals, Lead Types, Statuses, Source Pages)
 *   - "Audit_Log" tab tracking every write & engine mode
 *   - Optional MailApp instant owner email notification (NOTIFY_EMAIL property)
 *   - Automatic zero-downtime fallback to SpreadsheetApp if Sheets API v4 is not enabled
 *
 * Schema matches src/lib/lead-schema.ts (SHEET_COLUMNS) 1:1.
 *
 * ENABLE ADVANCED SERVICE (10 seconds):
 * 1. In Apps Script editor left sidebar, click "+" next to "Services".
 * 2. Select "Google Sheets API" (Identifier: Sheets, Version: v4) -> Click "Add".
 * 3. Run "setupSpreadsheet" once from the toolbar to initialize tabs & formatting.
 * 4. Deploy -> Manage deployments -> Edit -> New version -> Deploy.
 *
 * OPTIONAL SCRIPT PROPERTIES (Project Settings -> Script Properties):
 *   SHARED_SECRET = <long random string matching GOOGLE_SHEET_SHARED_SECRET>
 *   NOTIFY_EMAIL  = stackdrove@gmail.com  (optional instant alert on every lead)
 */

var LEADS_SHEET_NAME = "Leads";
var SUMMARY_SHEET_NAME = "Summary";
var AUDIT_SHEET_NAME = "Audit_Log";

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

var STATUS_OPTIONS = [
  "Discovery Requested",
  "Inquiry Received",
  "Contacted",
  "Scheduled",
  "Proposal Sent",
  "Won",
  "Archived",
];

var COLUMN_WIDTHS = [
  140, 170, 145, 165, 225, 185, 150, 185, 215, 130, 160, 135, 320, 260, 185, 85,
  170,
];

function hasAdvancedSheets() {
  return (
    typeof Sheets !== "undefined" &&
    Sheets.Spreadsheets &&
    Sheets.Spreadsheets.Values
  );
}

function rgb(hex) {
  var clean = hex.replace("#", "");
  return {
    red: parseInt(clean.substring(0, 2), 16) / 255,
    green: parseInt(clean.substring(2, 4), 16) / 255,
    blue: parseInt(clean.substring(4, 6), 16) / 255,
  };
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

/**
 * Guard against formula injection even when using RAW / SpreadsheetApp fallback.
 */
function sanitizeCell(value) {
  if (value === null || value === undefined) return "";
  var str = String(value);
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

/**
 * Prevent duplicate entries if a client retries the same referenceId.
 */
function referenceExists(spreadsheet, referenceId) {
  if (!referenceId) return false;
  var ssId = spreadsheet.getId();
  if (hasAdvancedSheets()) {
    try {
      var resp = Sheets.Spreadsheets.Values.get(
        ssId,
        LEADS_SHEET_NAME + "!A2:A5000",
      );
      var rows = resp.values || [];
      for (var i = 0; i < rows.length; i++) {
        if (rows[i][0] === referenceId) return true;
      }
      return false;
    } catch (e) {
      // fall through
    }
  }
  var sheet = spreadsheet.getSheetByName(LEADS_SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) return false;
  var vals = sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues();
  for (var j = 0; j < vals.length; j++) {
    if (vals[j][0] === referenceId) return true;
  }
  return false;
}

function applyAdvancedFormatting(ssId, leadsSheetId, summarySheetId) {
  var requests = [];

  // 1. Header style (Midnight #0B1220, White bold text, wrap)
  requests.push({
    repeatCell: {
      range: {
        sheetId: leadsSheetId,
        startRowIndex: 0,
        endRowIndex: 1,
        startColumnIndex: 0,
        endColumnIndex: SHEET_HEADERS.length,
      },
      cell: {
        userEnteredFormat: {
          backgroundColor: rgb("#263F35"),
          horizontalAlignment: "LEFT",
          verticalAlignment: "MIDDLE",
          wrapStrategy: "WRAP",
          textFormat: {
            foregroundColor: rgb("#FFFFFF"),
            bold: true,
            fontSize: 10,
          },
        },
      },
      fields:
        "userEnteredFormat(backgroundColor,horizontalAlignment,verticalAlignment,wrapStrategy,textFormat)",
    },
  });

  // 2. Header row height & freeze row 1
  requests.push({
    updateDimensionProperties: {
      range: {
        sheetId: leadsSheetId,
        dimension: "ROWS",
        startIndex: 0,
        endIndex: 1,
      },
      properties: { pixelSize: 40 },
      fields: "pixelSize",
    },
  });

  requests.push({
    updateSheetProperties: {
      properties: {
        sheetId: leadsSheetId,
        gridProperties: { frozenRowCount: 1 },
      },
      fields: "gridProperties.frozenRowCount",
    },
  });

  // 3. Column widths in one batch
  for (var i = 0; i < COLUMN_WIDTHS.length; i++) {
    requests.push({
      updateDimensionProperties: {
        range: {
          sheetId: leadsSheetId,
          dimension: "COLUMNS",
          startIndex: i,
          endIndex: i + 1,
        },
        properties: { pixelSize: COLUMN_WIDTHS[i] },
        fields: "pixelSize",
      },
    });
  }

  // 4. Enable Basic Filter across A:Q
  requests.push({
    setBasicFilter: {
      filter: {
        range: {
          sheetId: leadsSheetId,
          startRowIndex: 0,
          startColumnIndex: 0,
          endColumnIndex: SHEET_HEADERS.length,
        },
      },
    },
  });

  // 5. Status column (index 16 / col Q) dropdown validation
  requests.push({
    setDataValidation: {
      range: {
        sheetId: leadsSheetId,
        startRowIndex: 1,
        endRowIndex: 2000,
        startColumnIndex: 16,
        endColumnIndex: 17,
      },
      rule: {
        condition: {
          type: "ONE_OF_LIST",
          values: STATUS_OPTIONS.map(function (s) {
            return { userEnteredValue: s };
          }),
        },
        showCustomUi: true,
        strict: false,
      },
    },
  });

  // 6. Conditional formatting on Status column
  var statusRules = [
    { text: "Discovery Requested", bg: "#E9F0E9", fg: "#263F35" },
    { text: "Inquiry Received", bg: "#F5F4EC", fg: "#242B27" },
    { text: "Scheduled", bg: "#C9EF36", fg: "#242B27" },
    { text: "Won", bg: "#263F35", fg: "#FFFFFF" },
  ];
  for (var r = 0; r < statusRules.length; r++) {
    var sr = statusRules[r];
    requests.push({
      addConditionalFormatRule: {
        rule: {
          ranges: [
            {
              sheetId: leadsSheetId,
              startRowIndex: 1,
              endRowIndex: 2000,
              startColumnIndex: 16,
              endColumnIndex: 17,
            },
          ],
          booleanRule: {
            condition: {
              type: "TEXT_EQ",
              values: [{ userEnteredValue: sr.text }],
            },
            format: {
              backgroundColor: rgb(sr.bg),
              textFormat: { foregroundColor: rgb(sr.fg), bold: true },
            },
          },
        },
        index: r,
      },
    });
  }

  // 7. Alternating Mist/White Row Banding on Leads tab (clean readability)
  requests.push({
    addBanding: {
      bandedRange: {
        range: {
          sheetId: leadsSheetId,
          startRowIndex: 0,
          endRowIndex: 2000,
          startColumnIndex: 0,
          endColumnIndex: SHEET_HEADERS.length,
        },
        rowProperties: {
          headerColor: rgb("#263F35"),
          firstBandColor: rgb("#FFFFFF"),
          secondBandColor: rgb("#F5F4EC"),
        },
      },
    },
  });

  // 8. Summary header style & live native Google Sheets Bar Chart
  if (summarySheetId !== null && summarySheetId !== undefined) {
    requests.push({
      repeatCell: {
        range: {
          sheetId: summarySheetId,
          startRowIndex: 0,
          endRowIndex: 1,
          startColumnIndex: 0,
          endColumnIndex: 2,
        },
        cell: {
          userEnteredFormat: {
            backgroundColor: rgb("#0B1220"),
            textFormat: {
              foregroundColor: rgb("#FFFFFF"),
              bold: true,
              fontSize: 10,
            },
            verticalAlignment: "MIDDLE",
          },
        },
        fields:
          "userEnteredFormat(backgroundColor,textFormat,verticalAlignment)",
      },
    });
    requests.push({
      updateSheetProperties: {
        properties: {
          sheetId: summarySheetId,
          gridProperties: { frozenRowCount: 1 },
        },
        fields: "gridProperties.frozenRowCount",
      },
    });
    requests.push({
      addChart: {
        chart: {
          spec: {
            title: "StackDrove Leads Overview",
            basicChart: {
              chartType: "BAR",
              legendPosition: "NO_LEGEND",
              axis: [
                { position: "BOTTOM_AXIS", title: "Count" },
                { position: "LEFT_AXIS", title: "" },
              ],
              domains: [
                {
                  domain: {
                    sourceRange: {
                      sources: [
                        {
                          sheetId: summarySheetId,
                          startRowIndex: 1,
                          endRowIndex: 8,
                          startColumnIndex: 0,
                          endColumnIndex: 1,
                        },
                      ],
                    },
                  },
                },
              ],
              series: [
                {
                  series: {
                    sourceRange: {
                      sources: [
                        {
                          sheetId: summarySheetId,
                          startRowIndex: 1,
                          endRowIndex: 8,
                          startColumnIndex: 1,
                          endColumnIndex: 2,
                        },
                      ],
                    },
                  },
                  color: rgb("#263F35"),
                },
              ],
            },
          },
          position: {
            overlayPosition: {
              anchorCell: {
                sheetId: summarySheetId,
                rowIndex: 1,
                columnIndex: 3,
              },
              widthPixels: 480,
              heightPixels: 300,
            },
          },
        },
      },
    });
  }

  Sheets.Spreadsheets.batchUpdate({ requests: requests }, ssId);
}

function ensureSheets(spreadsheet) {
  var ssId = spreadsheet.getId();
  var leadsSheet = spreadsheet.getSheetByName(LEADS_SHEET_NAME);
  if (!leadsSheet) {
    leadsSheet = spreadsheet.insertSheet(LEADS_SHEET_NAME);
  }

  var summarySheet = spreadsheet.getSheetByName(SUMMARY_SHEET_NAME);
  var isNewSummary = false;
  if (!summarySheet) {
    summarySheet = spreadsheet.insertSheet(SUMMARY_SHEET_NAME);
    isNewSummary = true;
  }

  var auditSheet = spreadsheet.getSheetByName(AUDIT_SHEET_NAME);
  if (!auditSheet) {
    auditSheet = spreadsheet.insertSheet(AUDIT_SHEET_NAME);
    auditSheet
      .getRange("A1:E1")
      .setValues([
        ["Timestamp (IST)", "Reference ID", "Action", "Source Page", "Engine"],
      ]);
    auditSheet
      .getRange("A1:E1")
      .setBackground("#263F35")
      .setFontColor("#FFFFFF")
      .setFontWeight("bold");
    auditSheet.setFrozenRows(1);
    auditSheet.setColumnWidth(1, 165);
    auditSheet.setColumnWidth(2, 140);
    auditSheet.setColumnWidth(3, 160);
    auditSheet.setColumnWidth(4, 210);
    auditSheet.setColumnWidth(5, 160);
  }

  var isNewHeader = leadsSheet.getLastRow() === 0;
  if (isNewHeader) {
    leadsSheet.appendRow(SHEET_HEADERS);
  }

  // Always refresh Summary formulas cleanly when created (or during setupSpreadsheet)
  if (isNewSummary) {
    writeSummaryDashboard(summarySheet);
  }

  if ((isNewHeader || isNewSummary) && hasAdvancedSheets()) {
    try {
      applyAdvancedFormatting(
        ssId,
        leadsSheet.getSheetId(),
        summarySheet.getSheetId(),
      );
    } catch (e) {
      // Non-fatal; fallback styling below ensures readable sheet
    }
  } else if (isNewHeader) {
    leadsSheet
      .getRange(1, 1, 1, SHEET_HEADERS.length)
      .setBackground("#263F35")
      .setFontColor("#FFFFFF")
      .setFontWeight("bold")
      .setWrap(true);
    leadsSheet.setRowHeight(1, 36);
    leadsSheet.setFrozenRows(1);
    for (var i = 0; i < COLUMN_WIDTHS.length; i++) {
      leadsSheet.setColumnWidth(i + 1, COLUMN_WIDTHS[i]);
    }
  }

  return leadsSheet;
}

function writeSummaryDashboard(summarySheet) {
  summarySheet.clear();
  summarySheet.getRange("A1:B1").setValues([["Metric", "Count"]]);
  summarySheet.getRange("A2:B11").setValues([
    ["Total Leads", "=COUNTA(Leads!A2:A)"],
    ["Discovery Calls", '=COUNTIF(Leads!C2:C,"Discovery Call")'],
    ["Business Inquiries", '=COUNTIF(Leads!C2:C,"Business Inquiry")'],
    ["Discovery Requested", '=COUNTIF(Leads!Q2:Q,"Discovery Requested")'],
    ["Inquiry Received", '=COUNTIF(Leads!Q2:Q,"Inquiry Received")'],
    ["Scheduled", '=COUNTIF(Leads!Q2:Q,"Scheduled")'],
    ["Won", '=COUNTIF(Leads!Q2:Q,"Won")'],
    ["From Hero CTA", '=COUNTIF(Leads!O2:O,"*Hero*")'],
    ["From Contact Form", '=COUNTIF(Leads!O2:O,"*Business Inquiry*")'],
    ["From Header CTA", '=COUNTIF(Leads!O2:O,"*Header*")'],
  ]);
  summarySheet
    .getRange("A1:B1")
    .setBackground("#000807")
    .setFontColor("#FFFFFF")
    .setFontWeight("bold");
  summarySheet.setColumnWidth(1, 240);
  summarySheet.setColumnWidth(2, 120);
  summarySheet.setFrozenRows(1);
}

function appendAudit(spreadsheet, refId, action, sourcePage, engine) {
  try {
    var audit = spreadsheet.getSheetByName(AUDIT_SHEET_NAME);
    if (!audit) return;
    var ts = Utilities.formatDate(
      new Date(),
      "Asia/Kolkata",
      "dd/MM/yyyy, HH:mm:ss",
    );
    audit.appendRow([ts, refId || "-", action, sourcePage || "-", engine]);
  } catch (e) {
    // Non-fatal
  }
}

function maybeSendEmailAlert(data) {
  try {
    var notifyTo =
      PropertiesService.getScriptProperties().getProperty("NOTIFY_EMAIL") || "";
    if (!notifyTo) return false;
    MailApp.sendEmail({
      to: notifyTo,
      replyTo: data.businessEmail || undefined,
      subject:
        "[StackDrove " +
        (data.leadType || "Lead") +
        " · " +
        data.referenceId +
        "] " +
        (data.companyName || data.fullName),
      body: [
        "Reference ID: " + data.referenceId,
        "Lead Type: " + data.leadType,
        "Status: " + data.status,
        "Source Page: " + data.sourcePage,
        "",
        "Name: " + data.fullName,
        "Email: " + data.businessEmail,
        "Company: " + data.companyName,
        "Phone: " + data.phoneNumber,
        "Industry: " + data.industry,
        "Service / Topic: " + data.serviceRequired,
        "Preferred Slot: " +
          (data.preferredDate || "-") +
          " " +
          (data.preferredTimeSlot || "") +
          " (" +
          (data.timezone || "IST") +
          ")",
        "",
        "Current Challenge:",
        data.currentChallenge || "-",
        "",
        "Additional Requirements:",
        data.additionalRequirements || "None",
      ].join("\n"),
    });
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Health-check endpoint (open deployed Web App URL in a browser to inspect status).
 */
function doGet() {
  return jsonResponse({
    ok: true,
    service: "StackDrove Leads Webhook",
    schemaVersion: "2.0",
    engine: hasAdvancedSheets() ? "SheetsAPI-v4" : "SpreadsheetApp-fallback",
    columns: SHEET_COLUMNS,
    statusOptions: STATUS_OPTIONS,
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
    var engine = hasAdvancedSheets()
      ? "SheetsAPI-v4"
      : "SpreadsheetApp-fallback";

    // Idempotency guard against duplicate retries
    if (referenceExists(spreadsheet, data.referenceId)) {
      appendAudit(
        spreadsheet,
        data.referenceId,
        "DUPLICATE_SKIPPED",
        data.sourcePage,
        engine,
      );
      return jsonResponse({
        ok: true,
        duplicate: true,
        referenceId: data.referenceId,
        engine: engine,
      });
    }

    var rowValues = SHEET_COLUMNS.map(function (key) {
      return sanitizeCell(data[key]);
    });

    var newRowIndex = null;
    if (hasAdvancedSheets()) {
      var res = Sheets.Spreadsheets.Values.append(
        { values: [rowValues] },
        spreadsheet.getId(),
        LEADS_SHEET_NAME + "!A:Q",
        { valueInputOption: "RAW", insertDataOption: "INSERT_ROWS" },
      );
      var range =
        res && res.updates && res.updates.updatedRange
          ? res.updates.updatedRange
          : "";
      var match = range.match(/!A(\d+)/);
      newRowIndex = match ? Number(match[1]) : sheet.getLastRow();
    } else {
      sheet.appendRow(rowValues);
      newRowIndex = sheet.getLastRow();
    }

    appendAudit(
      spreadsheet,
      data.referenceId,
      "APPENDED",
      data.sourcePage,
      engine,
    );
    var emailed = maybeSendEmailAlert(data);

    return jsonResponse({
      ok: true,
      referenceId: data.referenceId,
      rowNumber: newRowIndex,
      engine: engine,
      emailAlert: emailed,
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
 * Run once manually from Apps Script editor to initialize/upgrade tabs,
 * formulas, dropdown validation, conditional formatting, and auto-filter.
 */
function setupSpreadsheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var leadsSheet = ensureSheets(ss);
  var summarySheet = ss.getSheetByName(SUMMARY_SHEET_NAME);
  if (summarySheet) {
    writeSummaryDashboard(summarySheet);
  }
  if (hasAdvancedSheets() && summarySheet) {
    applyAdvancedFormatting(
      ss.getId(),
      leadsSheet.getSheetId(),
      summarySheet.getSheetId(),
    );
  }
}
