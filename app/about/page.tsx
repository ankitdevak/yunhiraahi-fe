import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import JsonLd, { breadcrumbSchema } from '@/components/JsonLd';
import Link from 'next/link';
import CoverImage from '@/components/CoverImage';
import Image from 'next/image';
import Arrow from '@/components/Arrow';
import SiteHeader from '@/components/SiteHeader';
import BrandLogo from '@/components/BrandLogo';

export const metadata: Metadata = pageMetadata({
  title: 'About Us: Slow, Small-Group Himalayan Travel',
  description: 'YunHiRaahi plans small-group trips in Himachal and Uttarakhand, shaped around local people, stories, culture and thoughtful comfort. Meet the raahis behind them.',
  path: '/about',
});

const moments = [
  { src: '/assets/images/sunset-mountain-pause.jpg', alt: 'A traveler sits among Himalayan cedars at sunset', caption: 'A pause to take it all in' },
  { src: '/assets/images/FF0C4859-E82D-4AD5-88EC-0F7C8F1C500D_1_105_c.jpeg', alt: 'A traveller stacking stones beside a rushing mountain river', caption: 'A quiet minute by the river' },
  { src: '/assets/images/F433115F-8E06-41D3-82D1-A8A89B6FAFF7_1_105_c.jpeg', alt: 'A traveler prepares a meal outdoors with fresh ingredients', caption: 'Getting a meal ready together' },
];

export default function AboutPage() {
  return (
    <main className="journey-page about-page" id="top">
      <JsonLd data={breadcrumbSchema([{ name: 'Our story', path: '/about' }])} />
      <SiteHeader active="Our story" cta="See Sangla Holi 2027" ctaHref="/journeys/sangla-holi-2027" />

      <section className="journey-hero about-hero">
        <CoverImage className="journey-hero-photo about-hero-photo" src="/assets/images/sunset-mountain-pause.jpg" priority />
        <div className="journey-hero-shade" />
        <div className="journey-hero-content">
          <p className="journey-breadcrumb"><Link href="/">HOME</Link><span> / </span>OUR STORY</p>
          <p className="eyebrow"><span className="eyebrow-line" /> A WAY OF TRAVELLING, A WAY OF MEETING</p>
          <h1>Yun hi mile,<br /><em>raahi ban gaye.</em></h1>
          <p className="journey-hero-copy">We believe the best way to know a place is to spend time with it — and with the people who call it home.</p>
          <div className="journey-hero-actions"><Link className="button button-light" href="#our-way">Get to know our way <Arrow /></Link><Link className="journey-hero-download" href="/#journeys">See where we’re going <Arrow diagonal /></Link></div>
        </div>
        <div className="journey-hero-caption"><span>PEOPLE · STORIES · EVERYDAY CULTURE</span><span>A NOTE FROM THE ROAD</span></div>
      </section>

      <section className="about-origin section-pad" id="our-way">
        <div className="about-origin-copy">
          <p className="eyebrow dark-eyebrow"><span className="eyebrow-line dark" /> WHY WE TRAVEL THIS WAY</p>
          <h2>Not just the places.<br /><em>The feeling of being there.</em></h2>
          <p>A view can take your breath away. But it is the conversations, small traditions, shared food and ordinary moments that help a place stay with you.</p>
          <p>That is what we want to make room for at YunHiRaahi: time to meet local people, hear their stories and experience a place beyond its familiar viewpoints. We plan for a gentler pace and add thoughtful comfort, so you can settle in instead of hurrying through.</p>
          <Link className="text-link" href="/#journeys">Find a journey <Arrow /></Link>
        </div>
        <figure className="about-origin-image">
          <Image src="/assets/images/DEF99F55-0AC0-4AE8-B5E7-A3327D8C586E_1_105_c.jpeg" alt="A traveller sitting on a hillside, looking out over the valley" fill sizes="(max-width: 800px) 86vw, 42vw" style={{ objectFit: 'cover', objectPosition: '18% center' }} />
          <figcaption>A QUIET MORNING IN THE VALLEY</figcaption>
        </figure>
      </section>

      <section className="about-principles journey-values">
        <div className="journey-values-heading">
          <p className="eyebrow dark-eyebrow"><span className="eyebrow-line dark" /> WHAT MATTERS TO US</p>
          <h2>More time for what<br /><em>makes a place itself.</em></h2>
        </div>
        <div className="journey-values-grid">
          <article><span>01</span><h3>People before pins</h3><p>We want the place to come alive through the people who live there, their stories and the way they welcome us.</p></article>
          <article><span>02</span><h3>Room to slow down</h3><p>A good day can include a walk, a long conversation, a cup of tea and enough time to simply look around.</p></article>
          <article><span>03</span><h3>Culture with care</h3><p>We meet local traditions with curiosity and respect, following the lead of the people who know them best.</p></article>
          <article><span>04</span><h3>Comfort comes along</h3><p>Thoughtful stays, warm meals and considered planning make it easier to feel at ease while discovering somewhere new.</p></article>
        </div>
      </section>

      <section className="about-social-stories section-pad">
        <div className="about-social-heading">
          <p className="eyebrow dark-eyebrow"><span className="eyebrow-line dark" /> LITTLE STORIES, KEPT CLOSE</p>
          <h2>Some of our favourite moments<br /><em>never make an itinerary.</em></h2>
          <p>These are the kinds of moments we share in our reels and Shorts: everyday, a little unexpected, and better because they happened along the way.</p>
        </div>
        <div className="about-social-grid">
          <article className="about-social-card">
            <span>FROM A YUNHIRAahi YOUTUBE SHORT · SOLAN</span>
            <h3>A rainy stop.<br /><em>A very good bun tikki.</em></h3>
            <p>We had eaten plenty of bun tikkis in Dehradun. Then, in rainy Solan, a roadside stall and one hot first bite won us over. Sometimes the best food memory comes from the small place you nearly drove past.</p>
          </article>
          <article className="about-social-card about-social-card-dark">
            <span>WORDS FROM A YUNHIRAahi REEL</span>
            <blockquote>“Duniya ke saath chal lenge,<br />par khud ko peeche chhod ke nahi.”</blockquote>
            <p>We’ll go along with the world, but we won’t leave ourselves behind. A reminder to travel in a way that still feels like you.</p>
          </article>
        </div>
        <a className="text-link" href="https://instagram.com/yunhiraahi" target="_blank" rel="noreferrer">Follow the little moments on Instagram <Arrow diagonal /></a>
      </section>

      <section className="about-moments section-pad">
        <div className="about-moments-heading">
          <div><p className="eyebrow dark-eyebrow"><span className="eyebrow-line dark" /> A FEW MOMENTS FROM OUR ROADS</p><h2>Take your time.<br /><em>Look around.</em></h2></div>
          <p>From an orchard walk to a meal prepared together, the small pauses are part of the journey too.</p>
        </div>
        <div className="about-moments-grid">
          {moments.map((moment, i) => <figure key={moment.src}><div><Image src={moment.src} alt={moment.alt} fill sizes="(max-width: 700px) 88vw, 30vw" /></div><figcaption><span>0{i + 1}</span>{moment.caption}</figcaption></figure>)}
        </div>
      </section>

      <section className="about-cta">
        <p className="eyebrow"><span className="eyebrow-line" /> THE ROAD IS BETTER SHARED</p>
        <h2>Come as you are.<br /><em>Leave with a story.</em></h2>
        <p>See the Sangla Holi journey, or get in touch and tell us what kind of place you’d like to experience more closely.</p>
        <div><Link className="button button-light" href="/journeys/sangla-holi-2027">Explore Sangla Holi <Arrow /></Link><Link className="about-cta-link" href="/contact">Say hello <Arrow diagonal /></Link></div>
      </section>

      <footer id="contact">
        <div className="footer-main">
          <BrandLogo tone="reverse" className="footer-wordmark" />
          <p>Go a little further.<br />Come back a little different.</p>
          <div className="footer-contact"><span>FOR NOTES, QUESTIONS & DAYDREAMS</span><a href="mailto:yunhiraahi@gmail.com">yunhiraahi@gmail.com <Arrow diagonal /></a><small><a href="https://yunhiraahi.com" target="_blank" rel="noreferrer">yunhiraahi.com</a></small></div>
        </div>
        <div className="footer-bottom"><span>© 2026 YUNHIRAahi · ALL GOOD THINGS TAKE THE LONG WAY</span><div><a href="https://instagram.com/yunhiraahi" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://youtube.com/@yunhiraahi" target="_blank" rel="noreferrer">YouTube ↗</a></div><Link href="#top">BACK TO THE TOP ↑</Link></div>
      </footer>
    </main>
  );
}
