// @ts-nocheck
// Google Apps Script: paste this whole file into Extensions > Apps Script.

var SPREADSHEET_ID = "1zH4OM0-9UBdQHEIpibX7vgdj3_CD81tOjkf_u1g8AAs";

// One tab per form. "fields" are the values sent by the website, in column order.
var SHEETS = {
  RSVP: {
    headers: ["Timestamp", "Full Name", "Guests", "Dietary Notes", "Attendance"],
    fields: ["name", "guests", "dietary", "attendance"]
  },
  Wishes: {
    headers: ["Timestamp", "Guest Name", "Message"],
    fields: ["name", "message"]
  }
};

// Run this once from the editor: it grants permission and creates both tabs.
function setupSheets() {
  var doc = SpreadsheetApp.openById(SPREADSHEET_ID);
  Object.keys(SHEETS).forEach(function (name) {
    getOrCreateSheet(doc, name);
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();

  try {
    lock.waitLock(20000);

    var params = (e && e.parameter) || {};
    var sheetName = params.sheet;
    if (!Object.prototype.hasOwnProperty.call(SHEETS, sheetName)) {
      throw new Error("Unknown sheet: " + sheetName);
    }

    var doc = SpreadsheetApp.openById(SPREADSHEET_ID);
    var sheet = getOrCreateSheet(doc, sheetName);

    var row = [new Date()];
    SHEETS[sheetName].fields.forEach(function (field) {
      row.push(safeText(params[field]));
    });
    sheet.appendRow(row);

    return jsonResponse({ result: "success" });
  } catch (error) {
    return jsonResponse({ result: "error", error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

// Open the Web App URL in a browser to check that it is running.
function doGet() {
  return jsonResponse({ result: "success", message: "Wedding form endpoint is running." });
}

// Creates the tab if it is missing, and adds the header row if the tab is empty.
function getOrCreateSheet(doc, name) {
  var headers = SHEETS[name].headers;
  var sheet = doc.getSheetByName(name) || doc.insertSheet(name);

  if (sheet.getLastRow() === 0) {
    sheet
      .getRange(1, 1, 1, headers.length)
      .setValues([headers])
      .setFontWeight("bold")
      .setBackground("#722F37")
      .setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Stops guest text such as "=..." or "+1" from being treated as a formula.
function safeText(value) {
  var text = String(value || "").trim();
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
