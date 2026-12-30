import type { Metadata } from 'next';
import { absoluteUrl, pageMetadata } from '@/lib/site';
import JsonLd, { breadcrumbSchema, ORG_ID } from '@/components/JsonLd';
import CarouselControls from '@/components/CarouselControls';
import Link from 'next/link';
import CoverImage from '@/components/CoverImage';
import Image from 'next/image';
import Arrow from '@/components/Arrow';
import SiteHeader from '@/components/SiteHeader';
import BrandLogo from '@/components/BrandLogo';

export const metadata: Metadata = pageMetadata({
  title: 'Sangla Holi 2027: Kinnaur Trip from Chandigarh',
  description: 'Celebrate Holi in Sangla, Kinnaur on 20–24 March 2027. 5-day small-group trip from Chandigarh via Kalpa, with cozy stay, breakfast & dinner. From ₹14,999.',
  path: '/journeys/sangla-holi-2027',
  keywords: ['Sangla Holi 2027', 'Holi in Himachal', 'Kinnaur Holi festival', 'Sangla trip from Chandigarh', 'Kalpa Sangla tour', 'Holi trip 2027'],
});

const moments = [
  { src: '/assets/images/sangla-2027/morning-cloudbreak.jpg', alt: 'Clouds lift over a wooded Himalayan valley', caption: 'A morning above the clouds' },
  { src: '/assets/images/sangla-2027/clouds-over-the-valley.jpg', alt: 'A bank of cloud moves across the mountain valley', caption: 'The valley in changing light' },
  { src: '/assets/images/sangla-2027/balcony-and-mountain-view.jpg', alt: 'A traveler takes in a mountain view from a balcony', caption: 'A pause at the stay' },
  { src: '/assets/images/sangla-2027/apples-on-the-tree.jpg', alt: 'Ripe apples hanging among green leaves', caption: 'Apple country, up close' },
  { src: '/assets/images/sangla-2027/picking-an-apple.jpg', alt: 'A traveler reaches for an apple in an orchard', caption: 'A hands-on orchard moment' },
  { src: '/assets/images/sangla-2027/roadside-transfer-stop.jpg', alt: 'A roadside stop on the mountain journey', caption: 'The road into the valley' },
  { src: '/assets/images/sangla-2027/snowy-peak-and-village.jpg', alt: 'A snow-covered peak rising above the village', caption: 'Village life beneath the peaks' },
  { src: '/assets/images/sangla-2027/apple-orchard.jpg', alt: 'Rows of apple trees on the mountain slope', caption: 'The orchards around Sangla' },
  { src: '/assets/images/sangla-2027/orchard-beneath-the-peaks.jpg', alt: 'Apple trees with a snowy Himalayan ridge beyond', caption: 'Orchards and high mountains' },
  { src: '/assets/images/F433115F-8E06-41D3-82D1-A8A89B6FAFF7_1_105_c.jpeg', alt: 'A YunHiRaahi traveler prepares a meal outdoors with vegetables and cooking utensils', caption: 'Preparing a meal together' },
  { src: '/assets/images/sangla-2027/sangla-holi-street-2018.jpg', alt: 'Sangla residents celebrating Holi together on a village street in 2018', caption: 'Sangla Holi, 2018 · archive photo' },
  { src: '/assets/images/sangla-2027/sangla-holi-dance-2018.jpg', alt: 'Sangla residents dancing during Holi in 2018', caption: 'Festival dancing, 2018 · archive photo' },
  { src: '/assets/images/sangla-2027/sangla-holi-ai-illustration.jpg', alt: 'AI-generated illustrative scene of a colorful Sangla Holi gathering with Himalayan mountains behind the village', caption: 'An AI-made festival illustration' },
];

const tripSchema = {
  '@context': 'https://schema.org',
  '@type': 'TouristTrip',
  '@id': absoluteUrl('/journeys/sangla-holi-2027#trip'),
  name: 'Sangla Holi 2027 — 5-day small-group trip to Kinnaur',
  description: 'A five-day small-group journey from Chandigarh to Kalpa and Sangla in Kinnaur, Himachal Pradesh, to join the local Sangla Holi celebration on 20–24 March 2027. Cozy mixed dorm stay, breakfast and dinner included, six seats.',
  url: absoluteUrl('/journeys/sangla-holi-2027'),
  image: [absoluteUrl('/og/yunhiraahi-og.jpg'), absoluteUrl('/assets/images/sangla-2027/orchard-beneath-the-peaks.jpg')],
  touristType: ['Culture lovers', 'Festival travellers', 'Small groups', 'Mountain travellers'],
  provider: { '@id': ORG_ID },
  itinerary: {
    '@type': 'ItemList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, item: { '@type': 'Place', name: 'Chandigarh ISBT 43', description: 'Day 1, 20 March 2027: meet at Chandigarh ISBT 43 and travel to Kalpa.' } },
      { '@type': 'ListItem', position: 2, item: { '@type': 'TouristDestination', name: 'Kalpa, Kinnaur', description: 'Day 2, 21 March 2027: local sightseeing in Kalpa, then on to Sangla.' } },
      { '@type': 'ListItem', position: 3, item: { '@type': 'TouristDestination', name: 'Sangla, Kinnaur, Himachal Pradesh', description: '22–23 March 2027: the Sangla Holi celebration with local hosts.' } },
      { '@type': 'ListItem', position: 4, item: { '@type': 'Place', name: 'Chandigarh ISBT 43', description: 'Day 5, 24 March 2027: return drop-off in Chandigarh.' } },
    ],
  },
  offers: {
    '@type': 'Offer',
    price: 14999,
    priceCurrency: 'INR',
    availability: 'https://schema.org/LimitedAvailability',
    url: absoluteUrl('/contact'),
    seller: { '@id': ORG_ID },
    description: 'Starting price per person. Early-bird and group discounts available.',
  },
};

export default function SanglaHoliPage() {
  return (
    <main className="journey-page" id="top">
      <JsonLd data={[tripSchema, breadcrumbSchema([{ name: 'Sangla Holi 2027', path: '/journeys/sangla-holi-2027' }])]} />
      <SiteHeader active="Journeys" cta="Ask about the trip" ctaHref="/contact?trip=sangla-holi-2027#enquiry-form" />

      <section className="journey-hero">
        <CoverImage className="journey-hero-photo" src="/assets/images/sangla-2027/sangla-holi-ai-illustration.jpg" priority />
        <div className="journey-hero-shade" />
        <div className="journey-hero-content">
          <p className="journey-breadcrumb"><Link href="/">HOME</Link><span> / </span><Link href="/#journeys">JOURNEYS</Link><span> / </span>SANGLA</p>
          <p className="eyebrow"><span className="eyebrow-line" /> A YunHiRaahi JOURNEY · HIMACHAL PRADESH</p>
          <h1>Sangla<br /><em>Holi 2027</em></h1>
          <p className="journey-hero-copy">Experience Sangla’s four-day Holi celebration, local life and mountain scenery with a small group of six, Chandigarh transfers and thoughtful comforts along the way.</p>
          <div className="journey-hero-actions"><Link className="button button-light" href="#trip-plan">View the trip plan <Arrow /></Link><a className="journey-hero-download" href="/downloads/sangla-holi-2027-trip-guide.pdf" download>Download detailed PDF <Arrow diagonal /></a></div>
          <dl className="journey-facts" aria-label="Trip at a glance">
            <div><dt>WHEN</dt><dd><strong>20–24 March 2027</strong></dd></div>
            <div><dt>PICKUP & DROP</dt><dd><strong>Chandigarh ISBT 43</strong></dd></div>
            <div><dt>GROUP</dt><dd><strong>6 seats</strong></dd></div>
            <div className="journey-fact-price"><dt>PRICE FROM</dt><dd><strong>₹14,999 <small>per person</small></strong><small>Early-bird & group discounts</small></dd></div>
          </dl>
        </div>
        <div className="journey-hero-caption"><span>THE HIMALAYAS, EXPERIENCED MORE CLOSELY</span><span>AI-GENERATED FESTIVAL ILLUSTRATION</span></div>
      </section>

      <section className="journey-intro section-pad">
        <div>
          <p className="eyebrow dark-eyebrow"><span className="eyebrow-line dark" /> THE PLACE BEYOND THE POSTCARD</p>
          <h2>Come closer to the <em>everyday life</em> of the valley.</h2>
        </div>
        <div className="journey-intro-copy">
          <p>Join the four-day Sangla Holi celebration, then make room for the valley beyond the festival: local sightseeing, everyday stories and time with the people who call this place home. We’ll confirm the festival program with local hosts before publishing the final schedule.</p>
          <p>Travel together from Chandigarh ISBT 43, settle into a cozy mixed dorm stay with hot water and essential facilities, and enjoy thoughtful local experiences along the way. Breakfast and dinner are included. Shared cooking and a surprise local experience may fit into the journey, depending on time and road conditions—we’ll keep the details for the trip. The group is limited to six seats.</p>
        </div>
      </section>

      <section className="journey-trip-details section-pad" id="trip-details">
        <div className="journey-trip-details-heading"><p className="eyebrow dark-eyebrow"><span className="eyebrow-line dark" /> THE TRIP AT A GLANCE</p><h2>Five days to meet Sangla <em>more closely.</em></h2></div>
        <div className="journey-trip-info-grid">
          <article><span>DATES</span><h3>20-24 March 2027</h3><p>Five days, planned around the Sangla Holi festival calendar.</p></article>
          <article><span>START & FINISH</span><h3>Chandigarh ISBT 43</h3><p>Group pickup and drop-off at the same point.</p></article>
          <article><span>SMALL GROUP</span><h3>6 seats</h3><p>A close-knit group with space for conversation and shared moments.</p></article>
          <article><span>STAY & MEALS</span><h3>Cozy shared comfort</h3><p>Mixed dormitory stay with hot water and facilities; breakfast and dinner included. Water bottles are provided. Trip leaders carry a first-aid kit and essential emergency medication; please bring any personal prescriptions you need.</p></article>
        </div>
      </section>

      <section className="journey-itinerary section-pad" id="trip-plan">
        <div className="journey-itinerary-heading"><p className="eyebrow dark-eyebrow"><span className="eyebrow-line dark" /> A FIVE-DAY FLOW</p><h2>Festival days, local life<br /><em>and room to breathe.</em></h2><p>The first night is in Kalpa. On 21 March, the group will explore locally before continuing to Sangla, stay there through 23 March, and return on 24 March; the exact program and activities will be reconfirmed with local organizers.</p></div>
        <div className="journey-timeline">
          <article><div className="journey-day"><span>DAY 01</span><b>20 MAR</b></div><div><h3>Chandigarh to Kalpa</h3><p>Meet at Chandigarh ISBT 43 and travel to Kalpa. Settle into the stay, take in the first mountain views, and gather over dinner for a relaxed trip briefing.</p></div></article>
          <article><div className="journey-day"><span>DAY 02</span><b>21 MAR</b></div><div><h3>Kalpa sightseeing, then on to Sangla</h3><p>After breakfast, enjoy local sightseeing around Kalpa at an unhurried pace. Then leave Kalpa and continue to Sangla, settling into the stay there for the festival days.</p></div></article>
          <article><div className="journey-day"><span>DAY 03</span><b>22 MAR</b></div><div><h3>Festival days and local stories</h3><p>Join the Sangla Holi celebration as a respectful guest, guided by local hosts. Shared cooking and a surprise local experience may add to the day, depending on available time, road conditions, and arrangements. Make room for conversations and the stories behind the place.</p></div></article>
          <article><div className="journey-day"><span>DAY 04</span><b>23 MAR</b></div><div><h3>Holi in Sangla</h3><p>Stay in the valley for the state-listed Holi date. Experience the local program with guidance from your host, take time to meet people, and enjoy a shared dinner. A bonfire and storytelling evening is planned if weather, safety rules, and local permissions allow.</p></div></article>
          <article><div className="journey-day"><span>DAY 05</span><b>24 MAR</b></div><div><h3>Return to Chandigarh</h3><p>Have breakfast, check out, and travel back to Chandigarh ISBT 43 for drop-off. The return timing will be shared once the route and road conditions are confirmed.</p></div></article>
        </div>
        <p className="journey-itinerary-note">The Sangla festival calendar is set locally. The 20-24 March plan includes a first night in Kalpa, local sightseeing before the drive to Sangla on 21 March, and Holi in Sangla on 23 March; exact event dates, the surprise local experience, cooking arrangements, and bonfire/storytelling depend on available time, road conditions, host availability, weather, safety, and permissions. Confirm the local program before opening bookings.</p>
      </section>

      <section className="journey-values journey-policy" id="traveller-policy" aria-labelledby="traveller-policy-title">
        <div className="journey-values-heading">
          <div>
          <p className="eyebrow dark-eyebrow"><span className="eyebrow-line dark" /> A SHARED TRAVEL CODE</p>
          <p className="policy-badge"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> PLEASE READ BEFORE YOU BOOK</p>
          <h2 id="traveller-policy-title">Good company makes<br /><em>the journey safer.</em></h2>
          </div>
          <p>Everyone deserves to feel safe, respected, and at ease throughout the trip. Please follow the trip leader’s safety guidance, respect personal boundaries and privacy, and help keep shared spaces comfortable for all.</p>
        </div>
        <div className="journey-values-grid">
          <article><span>01</span><h3>Respect one another</h3><p>Harassment, bullying, discrimination, unwanted contact, intimidation, fighting, threats, or repeated disruption are not acceptable.</p></article>
          <article><span>02</span><h3>Protect the group</h3><p>Follow the trip leader’s directions and local safety rules. Do not put co-travellers, hosts, or yourself at risk or damage property.</p></article>
          <article className="policy-important"><span>03 <b>IMPORTANT</b></span><h3>Serious misconduct</h3><p>Concerns will be reviewed promptly. Serious safety threats may require immediate protective action; serious or repeated misconduct can end a traveller’s trip.</p></article>
          <article className="policy-important"><span>04 <b>IMPORTANT</b></span><h3>Removal from the trip</h3><p>A traveller removed for serious misconduct receives no refund for the trip or unused portion, to the extent permitted by applicable law. Any onward travel and accommodation costs are the traveller’s responsibility.</p></article>
        </div>
        <p className="policy-callout"><span aria-hidden="true">!</span><span><b>Urgent safety concern?</b> Tell the trip leader as soon as it is safe to do so. YunHiRaahi may contact local authorities where necessary.</span></p>
      </section>

      <section className="journey-values">
        <div className="journey-values-heading">
          <p className="eyebrow dark-eyebrow"><span className="eyebrow-line dark" /> WHAT MAKES A PLACE STAY WITH YOU</p>
          <h2>More than a view.<br /><em>A feeling of being there.</em></h2>
        </div>
        <div className="journey-values-grid">
          <article><span>01</span><h3>People</h3><p>Meet the people who call the valley home, with time for genuine conversation and a warm welcome.</p></article>
          <article><span>02</span><h3>Stories</h3><p>Listen to the memories and everyday stories that make a landscape personal.</p></article>
          <article><span>03</span><h3>Traditions</h3><p>Experience local customs with respect, guided by the people who know them best.</p></article>
          <article><span>04</span><h3>Comfort</h3><p>Enjoy a more at-ease journey, with thoughtful hosting and breathing room built into the pace.</p></article>
        </div>
      </section>

      <section className="journey-moments section-pad">
        <div className="journey-moments-heading">
          <div><p className="eyebrow dark-eyebrow"><span className="eyebrow-line dark" /> REAL MOMENTS FROM THE ROAD</p><h2>It’s the little things<br /><em>you carry home.</em></h2></div>
          <p>See moments from your travels alongside photographs of past Sangla Holi celebrations and an AI-made scene that imagines the festival atmosphere.</p>
        </div>
        <div className="journey-moments-grid" id="journey-moments-track" role="region" aria-roledescription="carousel" aria-label="Moments from Sangla" tabIndex={0}>
          {moments.map((moment, index) => (
            <figure key={moment.src} className={`journey-moment journey-moment-${index + 1}`}>
              <div className="journey-moment-image"><Image src={moment.src} alt={moment.alt} fill sizes="(max-width: 640px) 80vw, (max-width: 900px) 44vw, 30vw" /></div>
              <figcaption><span>0{index + 1}</span>{moment.caption}</figcaption>
            </figure>
          ))}
        </div>
        <CarouselControls trackId="journey-moments-track" count={moments.length} label="Moments from Sangla" />
        <p className="journey-photo-note">The two 2018 festival photographs are by Piyush Choudhary, via Wikimedia Commons, licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>: <a href="https://commons.wikimedia.org/wiki/File:Himachali_people_celebrating_Holi_on_the_streets.jpg" target="_blank" rel="noreferrer">street celebration</a> and <a href="https://commons.wikimedia.org/wiki/File:Himachali_people_covered_in_holi_colours,_dancing._01.jpg" target="_blank" rel="noreferrer">festival dancing</a> (cropped for display). The AI-generated scene is illustrative, not a documentary photograph. Festival timings and activity access will follow the local program.</p>
      </section>

      <section className="journey-shaping">
        <CoverImage className="journey-shaping-image" src="/assets/images/22D4A88E-400E-4F9B-A1F6-02AEA9E4A8C2_4_5005_c.jpeg" sizes="(max-width: 640px) 100vw, 58vw" />
        <div className="journey-shaping-shade" />
        <div className="journey-shaping-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> IN THE MAKING, WITH CARE</p>
          <h2>Thoughtful plans.<br /><em>Room for real life.</em></h2>
          <p>We’re confirming the local festival calendar, experiences, travel rhythm and comfort details before publishing the final itinerary. When it’s ready, you’ll know what’s planned, what’s flexible and who you’ll be meeting.</p>
          <div className="journey-confirmation"><span>01</span><p><b>Festival schedule</b><br />The four-day program is set locally. We will plan the Sangla days around the confirmed festival calendar and share exact timings before departure.</p></div>
        </div>
      </section>

      <section className="journey-enquiry section-pad" id="trip-enquiry">
        <div><p className="eyebrow dark-eyebrow"><span className="eyebrow-line dark" /> KEEP IN TOUCH</p><h2>Want to hear when<br /><em>the details are ready?</em></h2></div>
        <div className="journey-enquiry-copy"><p>The trip window is 20-24 March 2027. The trip starts at ₹14,999 per person. Early-bird and group-travel discounts are available. Contact us for current offers while the local festival program and final itinerary are confirmed.</p><div className="journey-enquiry-actions"><a className="button button-dark" href="mailto:yunhiraahi@gmail.com?subject=Sangla%20Holi%202027%20journey">Ask about Sangla Holi <Arrow diagonal /></a><a className="button journey-download-button" href="/downloads/sangla-holi-2027-trip-guide.pdf" download>Download the detailed PDF <Arrow /></a></div><p className="journey-contact-details">Primary: <a href="tel:+918595577908">+91 85955 77908</a> (<a href="https://wa.me/918595577908" target="_blank" rel="noreferrer">WhatsApp</a>) · Secondary: <a href="tel:+919915522788">+91 99155 22788</a> (<a href="https://wa.me/919915522788" target="_blank" rel="noreferrer">WhatsApp</a>). If we can’t pick up, leave your query on WhatsApp and we’ll get back to you promptly. Email <a href="mailto:yunhiraahi@gmail.com">yunhiraahi@gmail.com</a> · <a href="https://yunhiraahi.com" target="_blank" rel="noreferrer">yunhiraahi.com</a></p></div>
      </section>

      <footer id="contact">
        <div className="footer-main">
          <BrandLogo tone="reverse" className="footer-wordmark" />
          <p>Go a little further.<br />Come back a little different.</p>
          <div className="footer-contact"><span>FOR NOTES, QUESTIONS & DAYDREAMS</span><a href="mailto:yunhiraahi@gmail.com">yunhiraahi@gmail.com <Arrow diagonal /></a><small><a href="https://yunhiraahi.com" target="_blank" rel="noreferrer">yunhiraahi.com</a> · <a href="https://instagram.com/yunhiraahi" target="_blank" rel="noreferrer">Instagram @yunhiraahi</a> · <a href="https://youtube.com/@yunhiraahi" target="_blank" rel="noreferrer">YouTube @yunhiraahi</a></small></div>
        </div>
        <div className="footer-bottom"><span>© 2026 YunHiRaahi · ALL GOOD THINGS TAKE THE LONG WAY</span><div><a href="https://instagram.com/yunhiraahi" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://youtube.com/@yunhiraahi" target="_blank" rel="noreferrer">YouTube ↗</a></div><Link href="#top">BACK TO THE TOP ↑</Link></div>
      </footer>
    </main>
  );
}
