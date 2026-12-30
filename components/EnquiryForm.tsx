'use client';

import { FormEvent, useState } from 'react';

type FormState = 'idle' | 'sending' | 'sent' | 'error';

export default function EnquiryForm({ trip = 'Sangla Holi 2027' }: { trip?: string }) {
  const [state, setState] = useState<FormState>('idle');
  const [message, setMessage] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState('sending');
    setMessage('');
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    try {
      const response = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'We could not send your enquiry just now.');
      form.reset();
      setState('sent');
      setMessage('Thanks for reaching out. We’ll be in touch soon.');
    } catch (error) {
      setState('error');
      setMessage(error instanceof Error ? error.message : 'Please try WhatsApp or email instead.');
    }
  }

  return <form className="enquiry-form" onSubmit={submit}>
    <input type="hidden" name="trip" value={trip} />
    <div className="enquiry-honeypot" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <div className="enquiry-form-heading"><span>YOUR SANGLA ENQUIRY</span><p>We usually reply as soon as we can.</p></div>
    <label>Your name<input name="name" autoComplete="name" required maxLength={100} placeholder="How should we address you?" /></label>
    <div className="enquiry-form-row"><label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" required maxLength={30} placeholder="+91" /></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={150} placeholder="you@example.com" /></label></div>
    <div className="enquiry-form-row"><label>How many travellers?<select name="travellers" defaultValue="1"><option value="1">1 traveller</option><option value="2">2 travellers</option><option value="3">3 travellers</option><option value="4">4 travellers</option><option value="5">5 travellers</option><option value="6">6 travellers</option></select></label><label>What would you like to know?<select name="topic" defaultValue="availability"><option value="availability">Seat availability</option><option value="itinerary">Itinerary & inclusions</option><option value="discounts">Early bird / group discount</option><option value="other">Something else</option></select></label></div>
    <label>Your note<textarea name="note" rows={4} maxLength={2000} placeholder="Anything you’d like us to know?" /></label>
    <label className="enquiry-consent"><input name="consent" type="checkbox" value="yes" required /><span>I agree that YunHiRaahi may contact me about this enquiry, and I’ll read the <a href="/journeys/sangla-holi-2027#traveller-policy" target="_blank" rel="noreferrer">shared travel code</a> before booking.</span></label>
    <button className="button button-dark enquiry-submit" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send your enquiry'} <span aria-hidden="true">↗</span></button>
    <p className={`enquiry-status enquiry-status-${state}`} role="status" aria-live="polite">{message || 'Your details are only used to respond to this trip enquiry.'}</p>
  </form>;
}
