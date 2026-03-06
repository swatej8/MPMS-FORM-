/**
 * ---------------------------------------------------------------------------------
 * File: Code.gs
 * Description: Google Apps Script to handle survey form submissions
 * ---------------------------------------------------------------------------------
 */

function doPost(e) {
  try {
    // 1. Get the target spreadsheet
    // You can use the ID from the URL: 1oxzoxhyRdJ7jpVuIhu2FCa08dRIppscNoTqQjFLpjiI
    var ss = SpreadsheetApp.openById("1oxzoxhyRdJ7jpVuIhu2FCa08dRIppscNoTqQjFLpjiI");
    var sheet = ss.getSheets()[0]; // Get the first sheet (usually Sheet1)
    
    // 2. Parse incoming JSON data
    var data = JSON.parse(e.postData.contents);
    
    // 3. Define the column mapping (Must match the Name attributes in index.html)
    // IMPORTANT: Top row in Google Sheet must have these headers
    var headers = [
      "timestamp",
      "wardNo",
      "propertyNo",
      "sectionNo",
      "citySurveyNo",
      "nuzulSheetNo",
      "plotNo",
      "pTaxWardNo",
      "pTaxPropertyNo",
      "pTaxSectionNo",
      "propertyName",
      "address",
      "surveyorName",
      "surveyorMobile",
      "surveyDate"
    ];
    
    // 4. Map data to the correct columns
    var rowData = headers.map(function(header) {
      if (header === "timestamp") {
        return new Date(); // Or data.timestamp if you want the client-side one
      }
      return data[header] || "";
    });
    
    // 5. Append row to the sheet
    sheet.appendRow(rowData);
    
    // 6. Return success response
    return ContentService.createTextOutput(JSON.stringify({"result": "success", "row": data}))
      .setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // Return error response
    return ContentService.createTextOutput(JSON.stringify({"result": "error", "message": error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * OPTIONAL: Setup headers automatically
 */
function setupSheet() {
  var ss = SpreadsheetApp.openById("1oxzoxhyRdJ7jpVuIhu2FCa08dRIppscNoTqQjFLpjiI");
  var sheet = ss.getSheets()[0];
  
  var headers = [
    "Timestamp",
    "Ward No.",
    "Property No. (मालमत्ता क्र.)",
    "Section/Part No. (भाग क्र.)",
    "City Survey No.",
    "Nuzul Sheet No.",
    "Plot No.",
    "P.Tax Ward No.",
    "P.Tax Malmatta No.",
    "P.Tax Section/Part No.",
    "Property Name (मालमत्तेचे नाव)",
    "Address (पत्ता)",
    "Surveyor Name",
    "Surveyor Mobile",
    "Survey Date"
  ];
  
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.setFrozenRows(1); // Freeze the header row
  
  // Format columns
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#cfe2f3");
}
