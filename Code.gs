// As-Sa'adah Admission Form — Google Apps Script
// Sheet se connect karne ke liye ye code use karein.
// Setup: Google Sheet kholein > Extensions > Apps Script > ye pura code paste karein > Deploy > New deployment > Web app

const SHEET_NAME = "Responses";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(["Timestamp","Ref ID","Full Name","Guardian Name","Guardian Phone","CNIC","WhatsApp","City","Madrasah","Reference","Religious Edu","Formal Edu","Track","Tech Readiness","Scenario (3 Steps)","Availability","Motivation","Correct","Total Qs","Test Score","Speed Bonus","Time Penalty","Violation Penalty","Violations","Time Taken (sec)","Final Score"]);
    }
    // Duplicate CNIC check — ek CNIC par sirf ek submission
    const cnicCol = sheet.getRange(2, 6, Math.max(sheet.getLastRow()-1, 1), 1).getValues().flat();
    if (cnicCol.indexOf(String(data.cnic)) !== -1) {
      return ContentService.createTextOutput(JSON.stringify({status:"duplicate", message:"Is CNIC par pehle hi form jama ho chuka hai."})).setMimeType(ContentService.MimeType.JSON);
    }
    sheet.appendRow([
      data.timestamp, data.refId, data.fullName, data.guardianName, data.guardianPhone,
      String(data.cnic), data.whatsapp, data.city, data.madrasah, data.reference,
      data.religiousEdu, data.formalEdu, data.track, data.techReadiness,
      data.scenario, data.availability, data.motivation,
      data.correctAnswers, data.totalQuestions, data.testScore, data.speedBonus,
      data.timePenalty, data.violationPenalty, data.violations, data.timeTakenSec, data.finalScore
    ]);
    return ContentService.createTextOutput(JSON.stringify({status:"ok", refId:data.refId})).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({status:"error", message:String(err)})).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({status:"ok", message:"As-Sa'adah Admission Form API is running."})).setMimeType(ContentService.MimeType.JSON);
}
