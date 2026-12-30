import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import JsonLd, { breadcrumbSchema } from '@/components/JsonLd';
import Link from 'next/link';
import CoverImage from '@/components/CoverImage';
import Image from 'next/image';
import Arrow from '@/components/Arrow';
import SiteHeader from '@/components/SiteHeader';
import BrandLogo from '@/components/BrandLogo';
import EnquiryForm from '@/components/EnquiryForm';

export const metadata: Metadata = pageMetadata({
  title: 'Contact & Book the Sangla Holi 2027 Trip',
  description: 'Enquire about the 5-day Sangla Holi 2027 trip to Kinnaur: 6 seats, Chandigarh ISBT 43 pickup, cozy stay, meals included. Call or WhatsApp +91 85955 77908.',
  path: '/contact',
});

export default function ContactPage() {
  return <main className="journey-page contact-page" id="top">
    <JsonLd data={breadcrumbSchema([{ name: 'Contact', path: '/contact' }])} />
    <SiteHeader active="Contact" cta="Plan your place" />

    <section className="contact-hero">
      <CoverImage className="contact-hero-photo" src="/assets/images/10B2EE33-B6DD-4C0A-820D-E50B5EE887D3_1_105_c.jpeg" priority /><div className="contact-hero-shade" />
      <div className="contact-hero-content">
        <p className="journey-breadcrumb"><Link href="/">HOME</Link><span> / </span>CONTACT & BOOK</p>
        <p className="eyebrow"><span className="eyebrow-line" /> A SMALL GROUP · A BIG HELLO</p>
        <h1>Let’s find your<br /><em>place in Sangla.</em></h1>
        <p className="journey-hero-copy">Tell us who’s coming and what you’d like to know. We’ll get back to you personally with the details, availability and any answers you need before deciding.</p>
        <Link className="button button-light" href="#enquiry-form">Ask about the journey <Arrow /></Link>
      </div>
      <div className="journey-hero-caption"><span>SANGLA HOLI · 20–24 MARCH 2027</span><span>ONLY 6 PLACES</span></div>
    </section>

    <section className="contact-overview section-pad">
      <div className="contact-overview-title"><p className="eyebrow dark-eyebrow"><span className="eyebrow-line dark" /> A JOURNEY WITH ROOM TO FEEL</p><h2>Come for the festival.<br /><em>Stay for the feeling.</em></h2><p>Five days in the valley, shaped around local life, thoughtful comfort and time to settle in.</p><Link className="text-link" href="/journeys/sangla-holi-2027">See the full itinerary <Arrow /></Link></div>
      <div className="contact-facts">
        <article><span>WHEN</span><b>20–24 March 2027</b><small>Five days · Holi in Sangla on 23 March</small></article>
        <article><span>PRICE</span><b>From ₹14,999 / person</b><small>Early bird and group discounts available</small></article>
        <article><span>MEET HERE</span><b>Chandigarh ISBT 43</b><small>Pickup and return drop-off at the same point</small></article>
        <article><span>STAY & CARE</span><b>Cozy mixed dorm · 6 seats</b><small>Breakfast, dinner, water bottles and first-aid support included</small></article>
      </div>
    </section>

    <section className="contact-form-section section-pad" id="enquiry-form">
      <div className="contact-form-copy"><p className="eyebrow dark-eyebrow"><span className="eyebrow-line dark" /> START WITH A HELLO</p><h2>Tell us a little<br /><em>about your journey.</em></h2><p>Send an enquiry and we’ll follow up to help you understand the trip, the available seats and group pricing. Your request isn’t a booking or payment.</p><div className="contact-reassurance"><span>01</span><p><b>Small group, personal reply</b><br />With six seats, we’ll confirm current availability directly with you.</p></div><div className="contact-reassurance"><span>02</span><p><b>Travel with care</b><br />We’ll share the final local program and practical details before you commit.</p></div></div>
      <EnquiryForm />
    </section>

    <section className="contact-direct">
      <div><p className="eyebrow"><span className="eyebrow-line" /> WOULD YOU RATHER TALK?</p><h2>We’re just<br /><em>a message away.</em></h2><p>If we miss your call, send us a WhatsApp message. We’ll get back to you as soon as we can.</p></div>
      <div className="contact-channels">
        <div className="contact-channel-card"><span>PRIMARY · CALL OR WHATSAPP</span><b>+91 85955 77908</b><small><a href="tel:+918595577908">Call <Arrow diagonal /></a><a href="https://wa.me/918595577908?text=Hi%20YunHiRaahi%2C%20I%20have%20a%20query%20about%20the%20Sangla%20trip.">WhatsApp <Arrow diagonal /></a></small></div>
        <div className="contact-channel-card"><span>SECONDARY · CALL OR WHATSAPP</span><b>+91 99155 22788</b><small><a href="tel:+919915522788">Call <Arrow diagonal /></a><a href="https://wa.me/919915522788?text=Hi%20YunHiRaahi%2C%20I%20have%20a%20query%20about%20the%20Sangla%20trip.">WhatsApp <Arrow diagonal /></a></small></div>
        <a href="mailto:yunhiraahi@gmail.com"><span>EMAIL US</span><b>yunhiraahi@gmail.com</b><small>We’d love to hear from you <Arrow diagonal /></small></a>
        <div className="contact-social"><span>FOLLOW THE ROAD</span><a href="https://instagram.com/yunhiraahi" target="_blank" rel="noreferrer">Instagram @yunhiraahi <Arrow diagonal /></a><a href="https://youtube.com/@yunhiraahi" target="_blank" rel="noreferrer">YouTube @yunhiraahi <Arrow diagonal /></a></div>
      </div>
    </section>

    <footer><div className="footer-main"><BrandLogo tone="reverse" className="footer-wordmark" /><p>Go a little further.<br />Come back a little different.</p><div className="footer-contact"><span>FOR QUESTIONS & JOURNEY ENQUIRIES</span><div className="footer-contact-details"><a href="mailto:yunhiraahi@gmail.com">yunhiraahi@gmail.com</a><a href="https://yunhiraahi.com" target="_blank" rel="noreferrer">yunhiraahi.com</a></div></div></div><div className="footer-bottom"><span>© 2026 YUNHIRAahi · ALL GOOD THINGS TAKE THE LONG WAY</span><div><a href="https://instagram.com/yunhiraahi" target="_blank" rel="noreferrer">Instagram @yunhiraahi ↗</a><a href="https://youtube.com/@yunhiraahi" target="_blank" rel="noreferrer">YouTube @yunhiraahi ↗</a></div><Link href="#top">BACK TO THE TOP ↑</Link></div></footer>
  </main>;
}
