import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

const DEFAULT_TRIP = 'Sangla Holi 2027';

const clean = (value: unknown, max: number) => typeof value === 'string' ? value.trim().slice(0, max) : '';

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Please check the form and try again.' }, { status: 400 }); }

  // Honeypot: people never see this field, bots usually fill it in. Pretend success and save nothing.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 100);
  const phone = clean(body.phone, 30);
  const email = clean(body.email, 150);
  const travellers = clean(body.travellers, 1);
  const topic = clean(body.topic, 50);
  const note = clean(body.note, 2000);
  const trip = clean(body.trip, 100) || DEFAULT_TRIP;
  const consent = body.consent === 'yes';
  if (!name || !phone || !email || !consent || !/^\S+@\S+\.\S+$/.test(email) || !/^[1-6]$/.test(travellers)) {
    return NextResponse.json({ error: 'Please complete the required fields with a valid email and traveller count.' }, { status: 400 });
  }

  // Where enquiries go is configured on the host, so the sheet can be switched without a code change.
  const endpoint = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!endpoint) return NextResponse.json({ error: 'The enquiry form is being connected. Please message us on WhatsApp or email yunhiraahi@gmail.com for now.' }, { status: 503 });
  try {
    const result = await fetch(endpoint, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: process.env.ENQUIRY_WEBHOOK_SECRET ?? '', trip, name, phone, email, travellers, topic, note }),
      cache: 'no-store', signal: AbortSignal.timeout(10000),
    });
    if (!result.ok) throw new Error('Sheets endpoint returned an error');
    const resultBody = await result.json().catch(() => ({}));
    if (resultBody.ok !== true) throw new Error(`Sheets endpoint did not accept the enquiry: ${resultBody.error ?? 'unexpected response'}`);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Enquiry could not be saved:', error);
    return NextResponse.json({ error: 'We could not save your enquiry just now. Please WhatsApp or email us and we’ll help.' }, { status: 502 });
  }
}
