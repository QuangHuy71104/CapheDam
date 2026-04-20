const SHEET_NAME = "Contact";
const HEADERS = [
  "Created At",
  "Submitted At ISO",
  "Language",
  "Name",
  "Phone",
  "Email",
  "Topic Value",
  "Topic Label",
  "Branch",
  "Message",
  "Page URL",
  "User Agent",
  "Source",
];

function doGet() {
  return jsonOutput({ ok: true, service: "contact-sheet-webapp" });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const payload = e?.parameter ?? {};

    if (!payload.name || !payload.phone || !payload.message) {
      return jsonOutput({ ok: false, error: "missing_required_fields" });
    }

    const sheet = getOrCreateSheet_();
    ensureHeaders_(sheet);

    sheet.appendRow([
      new Date(),
      payload.submittedAt || "",
      payload.language || "",
      payload.name || "",
      payload.phone || "",
      payload.email || "",
      payload.topic || "",
      payload.topicLabel || "",
      payload.branch || "",
      payload.message || "",
      payload.pageUrl || "",
      payload.userAgent || "",
      payload.source || "",
    ]);

    return jsonOutput({ ok: true });
  } catch (error) {
    return jsonOutput({
      ok: false,
      error: error && error.message ? error.message : String(error),
    });
  } finally {
    lock.releaseLock();
  }
}

function getOrCreateSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  return spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() > 0) {
    return;
  }

  sheet.appendRow(HEADERS);
  sheet.setFrozenRows(1);
}

function jsonOutput(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
