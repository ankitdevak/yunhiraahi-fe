/**
 * YunHiRaahi contact form → Google Sheet (+ email alert)
 *
 * Everything that might change lives in Project Settings → Script Properties, not in this code:
 *   SHEET_ID        (required) ID of the spreadsheet to write to — the long part of its URL between /d/ and /edit.
 *   NOTIFY_EMAIL    (optional) Who gets an email for every new enquiry. Comma-separate several addresses.
 *   CC_EMAIL        (optional) Who is copied (CC) on those emails. Comma-separate several addresses.
 *   WEBHOOK_SECRET  (recommended) Any long random string. Must match ENQUIRY_WEBHOOK_SECRET on the website host.
 *
 * Switching to a different sheet later: change SHEET_ID and run setupEnquirySheet() once. No redeploy needed.
 * Moving to a different Google account: see "Switching the sheet or Google account" in README.md.
 */
var HEADERS = ['Submitted at', 'Trip', 'Name', 'Phone / WhatsApp', 'Email', 'Travellers', 'Topic', 'Note'];

function prop_(key) {
  return (PropertiesService.getScriptProperties().getProperty(key) || '').trim();
}

function enquirySheet_() {
  var id = prop_('SHEET_ID');
  if (!id) throw new Error('Set the SHEET_ID script property to your spreadsheet ID first.');
  var book = SpreadsheetApp.openById(id);
  var sheet = book.getSheetByName('Enquiries') || book.insertSheet('Enquiries');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return { book: book, sheet: sheet };
}

/** Run once after setting (or changing) SHEET_ID. It also asks for Sheets and email permissions. */
function setupEnquirySheet() {
  var target = enquirySheet_();
  var notify = prop_('NOTIFY_EMAIL');
  var cc = prop_('CC_EMAIL');
  if (notify) MailApp.sendEmail({ to: notify, cc: cc, subject: 'YunHiRaahi enquiries are connected', body: 'New website enquiries will be saved to:\n' + target.book.getUrl() });
  Logger.log('Ready: ' + target.book.getUrl() + (notify ? ' — test email sent to ' + notify + (cc ? ', cc ' + cc : '') : ' — NOTIFY_EMAIL not set, no alerts will be sent'));
}

function json_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var secret = prop_('WEBHOOK_SECRET');
    if (secret && data.secret !== secret) throw new Error('Unauthorized.');
    if (!data.name || !data.phone || !data.email || !data.trip) throw new Error('Missing required enquiry fields.');

    // Stop spreadsheet formula injection and cap length.
    var safe = function(value) { return String(value || '').replace(/^[=+\-@]/, "'$&").slice(0, 2000); };
    var row = [new Date(), safe(data.trip), safe(data.name), safe(data.phone), safe(data.email), safe(data.travellers), safe(data.topic), safe(data.note)];

    var target = enquirySheet_();
    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try { target.sheet.appendRow(row); } finally { lock.releaseLock(); }

    notify_(data, target.book.getUrl());
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

/** The enquiry is already saved; a failed alert email must not fail the submission. */
function notify_(data, sheetUrl) {
  var to = prop_('NOTIFY_EMAIL');
  if (!to) return;
  try {
    MailApp.sendEmail({
      to: to,
      cc: prop_('CC_EMAIL'),
      replyTo: String(data.email),
      subject: 'New enquiry: ' + String(data.trip) + ' — ' + String(data.name),
      body: [
        'Trip: ' + data.trip,
        'Name: ' + data.name,
        'Phone / WhatsApp: ' + data.phone,
        'Email: ' + data.email,
        'Travellers: ' + (data.travellers || ''),
        'Topic: ' + (data.topic || ''),
        '',
        'Note:',
        String(data.note || '—'),
        '',
        'Reply to this email to answer the traveller directly.',
        'All enquiries: ' + sheetUrl,
      ].join('\n'),
    });
  } catch (err) {
    console.error('Enquiry alert email failed: ' + err);
  }
}
