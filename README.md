# YunHiRaahi

A cinematic, responsive travel brand homepage built with Next.js App Router, TypeScript, and Tailwind CSS.

## Getting started

Requirements: Node.js 18.17+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To create a production build, run `npm run build`; to serve it, run `npm run start`.

## Project structure

- `app/page.tsx` — homepage content and page sections
- `components/Arrow.tsx` — shared directional link icon
- `app/layout.tsx` — global layout and SEO/social metadata
- `app/globals.css` — responsive visual system and layouts
- `tailwind.config.ts` — Tailwind theme tokens

## Before launch

- Replace the WhatsApp placeholder at `https://chat.whatsapp.com/your-invite-link` with the real community invite URL.
- Confirm Sangla Holi 2027 dates, itinerary, and booking details before publishing them.
- Add the approved logo and social links when available.

No domain has been purchased or configured.


## Contact enquiries to a shared Google Sheet

The `/contact` enquiry form writes to Google Sheets through a Google Apps Script web app. This keeps Google access out of the browser and stores no credentials in the public site. Until the webhook is configured, the form displays WhatsApp and email as contact alternatives.

Every enquiry is saved as a row in the sheet and, optionally, emailed to you. Replying to that email goes straight to the traveller.

1. Sign in to the Google account that should own the enquiries (e.g. yunhiraahi@gmail.com). Create a Google Sheet and copy its spreadsheet ID — the part of the URL between `/d/` and `/edit`.
2. In [script.google.com](https://script.google.com), create a project and paste in `scripts/google-sheets-enquiries.gs`. Under **Project Settings → Script Properties**, add:

   | Property | Value |
   | --- | --- |
   | `SHEET_ID` | The spreadsheet ID from step 1 (required) |
   | `NOTIFY_EMAIL` | Who gets an email for each enquiry, e.g. `yunhiraahi@gmail.com`; comma-separate several (optional) |
   | `CC_EMAIL` | Who is copied on each alert, comma-separated, e.g. `ankitkambojak@gmail.com,poozarathi@gmail.com,vineetdavre@gmail.com` (optional) |
   | `WEBHOOK_SECRET` | A long random string, e.g. from `openssl rand -hex 24` (recommended) |

3. Run `setupEnquirySheet` once and approve the requested access (Sheets and sending email). It creates the `Enquiries` tab and sends a test email to `NOTIFY_EMAIL`.
4. Choose **Deploy → New deployment → Web app**, execute as **Me**, and allow access to **Anyone**. Copy the deployment URL ending in `/exec`.
5. In the hosting provider’s server-side environment variables, set the following, then redeploy the site. Do not prefix them with `NEXT_PUBLIC_`.
   - `GOOGLE_SHEETS_WEBHOOK_URL`: the `/exec` URL.
   - `ENQUIRY_WEBHOOK_SECRET`: the same value as `WEBHOOK_SECRET`.

The `Enquiries` tab has submission time, trip, name, phone, email, number of travellers, topic and note. Keep the sheet shared only with trusted people because enquiries contain personal contact details. Gmail accounts can send about 100 alert emails a day; enquiries are still saved if that limit is reached.

### Switching the sheet or Google account

Nothing about the sheet is hard-coded in the website, so you can move it at any time:

- **A different sheet in the same Google account:** change `SHEET_ID` in Script Properties and run `setupEnquirySheet` once. The web app URL stays the same, so the website needs no change.
- **A sheet owned by another account:** share that sheet with the account that owns the script (Editor access), then change `SHEET_ID` as above.
- **Move everything to a different Google account:** in the new account, repeat steps 1–4. Then update `GOOGLE_SHEETS_WEBHOOK_URL` (and `ENQUIRY_WEBHOOK_SECRET`) on the host and redeploy. To keep old enquiries, copy the old sheet’s rows into the new one. Then archive the old script under **Deploy → Manage deployments** so it stops accepting requests.
- **Changing only who gets alerts:** edit `NOTIFY_EMAIL` or `CC_EMAIL`. No redeploy needed.

After editing the script’s code (not its properties), publish it with **Deploy → Manage deployments → Edit → New version**. This keeps the same URL.
