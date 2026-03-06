# 📊 MPMS Survey Form - Google Sheets Integration Guide

This project is a modern, responsive survey form that connects directly to a **Google Sheet** for real-time data collection. No backend server or complex database is required!

---

## 🚀 Setup Instructions

Follow these 4 simple steps to connect your form:

### 1. Create Your Google Sheet
1. Open [Google Sheets](https://sheets.new) and create a new spreadsheet.
2. Give it a name (e.g., "Field Survey Data").
3. Create headers in the first row matching the form fields:
   - `timestamp`
   - `name`
   - `email`
   - `date`
   - `category`
   - `location`
   - `rating`
   - `remarks`

### 2. Add the Google Apps Script
1. In your Google Sheet, click on **Extensions** > **Apps Script**.
2. Delete any existing code and paste the following:

```javascript
/**
 * Google Apps Script to handle Form POST requests
 */
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    // Header names must exactly match the JSON keys from your JS
    var headers = ["timestamp", "name", "email", "date", "category", "location", "rating", "remarks"];
    
    var rowData = headers.map(function(header) {
      return data[header] || "";
    });
    
    sheet.appendRow(rowData);
    
    return ContentService.createTextOutput(JSON.stringify({"result": "success", "row": data}))
      .setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({"result": "error", "message": error.message}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

### 3. Deploy the Script as a Web App
1. Click the **Deploy** button (top right) > **New deployment**.
2. **Select Type**: "Web app".
3. **Description**: "Survey Form API".
4. **Execute as**: "Me".
5. **Who has access**: "Anyone". (Important: This allows the form to send data).
6. Click **Deploy**. Use the provided **Web App URL**.

### 4. Update the Script URL in your code
1. Open the file `script.js` in your MPMS FORM folder.
2. Replace `PASTE_YOUR_GOOGLE_SCRIPT_URL_HERE` on line 6 with the URL you just copied.
3. Save the file and open `index.html` in your browser.

---

## ✨ Features
- **Modern UI**: Clean, responsive design with glassmorphism and smooth animations.
- **Micro-interactions**: Lucide icons, hover effects, and custom rating stars.
- **Serverless**: Directly connects to Google Sheets via Google Apps Script.
- **Real-time**: Data reflects in your sheet instantly on submission.

Built with ❤️ for Surveyors.
