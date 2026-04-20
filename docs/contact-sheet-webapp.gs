const SHEET_NAME = "Contact";
const HEADERS = [
  "Thời gian ghi nhận",
  "Thời gian khách gửi",
  "Ngôn ngữ",
  "Họ và tên",
  "Số điện thoại",
  "Email",
  "Nhóm nội dung",
  "Nội dung khác",
  "Chi nhánh liên quan",
  "Lời nhắn",
  "Trang gửi",
  "Thiết bị / Trình duyệt",
  "Nguồn gửi",
];

function doGet() {
  return jsonOutput({ ok: true, service: "contact-sheet-webapp" });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const payload = e?.parameter ?? {};
    const name = pickFirst_(payload, ["Họ và tên", "name"]);
    const phone = pickFirst_(payload, ["Số điện thoại", "phone"]);
    const message = pickFirst_(payload, ["Lời nhắn", "message"]);

    if (!name || !phone || !message) {
      return jsonOutput({ ok: false, error: "missing_required_fields" });
    }

    const sheet = getOrCreateSheet_();
    ensureHeaders_(sheet);

    sheet.appendRow([
      new Date(),
      pickFirst_(payload, ["Thời gian khách gửi", "submittedAt"]),
      pickFirst_(payload, ["Ngôn ngữ", "language"]),
      name,
      phone,
      pickFirst_(payload, ["Email", "email"]),
      pickFirst_(payload, ["Nhóm nội dung", "topicLabel", "topic"]),
      pickFirst_(payload, ["Nội dung khác", "otherTopic"]),
      pickFirst_(payload, ["Chi nhánh liên quan", "branch"]),
      message,
      pickFirst_(payload, ["Trang gửi", "pageUrl"]),
      pickFirst_(payload, ["Thiết bị / Trình duyệt", "userAgent"]),
      pickFirst_(payload, ["Nguồn gửi", "source"]),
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

function pickFirst_(payload, keys) {
  for (let index = 0; index < keys.length; index += 1) {
    const value = payload[keys[index]];

    if (value !== undefined && value !== null && value !== "") {
      return value;
    }
  }

  return "";
}
