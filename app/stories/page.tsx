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
  title: 'Himachal & Uttarakhand Travel Stories',
  description: 'Stories and photos from our trips to Sangla, Chitkul, Kalpa, Spiti, Jibhi and Sissu in Himachal, and Harshil, Gangotri, Lipulekh and Niti in Uttarakhand.',
  path: '/stories',
  keywords: ['Himachal travel blog', 'Uttarakhand travel stories', 'Chitkul', 'Spiti travel story', 'Harshil Gangotri trip', 'Adi Kailash Om Parvat', 'Niti valley'],
});

const stories = [
  { date: 'OCTOBER 2026', place: 'HIMACHAL PRADESH', title: 'Autumn days in Sangla, Chitkul & Kalpa', intro: 'The mornings arrived crisp, the orchards glowed gold, and the peaks seemed to hold the last light for a little longer. We wandered through Sangla and Chitkul, then crossed towards Kalpa with pockets full of apples and a camera full of mountain skies.', folder: 'sangla-2027', image: 'orchard-beneath-the-peaks.jpg', alt: 'Apple orchard beneath autumn peaks near Sangla', tags: ['Sangla', 'Chitkul', 'Kalpa'] },
  { date: 'JUNE 2026', place: 'HIMACHAL PRADESH', title: 'A softer side of the Seraj Valley', intro: 'Jibhi gave us the kind of days that ask for no grand plan: a path into the trees, a waterfall around the bend, then a long pause where the valley opens. The best part was how easily the day made room for everyone to find their own pace.', folder: 'jibhi-june-2026', image: 'F6D8A18D-05CC-46E3-B517-353FE240C43D_1_105_c.jpeg', alt: 'A green forest path winding through the Seraj Valley', tags: ['Jibhi', 'Seraj Valley'] },
  { date: 'JUNE 2026', place: 'HIMACHAL PRADESH', title: 'The valley in bloom at Sissu', intro: 'Along the Chandra, the water kept us company while wildflowers softened the roadside. We stopped for the view, then for lunch, then once more because nobody was quite ready to leave the river behind.', folder: 'sissu-june-2026', image: 'BFC2CD36-C03D-4BA4-BC92-5E06F3FA49CE_1_105_c.jpeg', alt: 'Prayer flags above a village in the Lahaul Valley', tags: ['Sissu', 'Lahaul'] },
  { date: 'MAY 2026', place: 'HIMACHAL PRADESH', title: 'Small moments, big skies in Spiti', intro: 'Spiti made everything feel both vast and close: the open sky overhead, a warm meal between stops, a familiar laugh in the back seat. We came for the high desert landscapes and kept the small shared moments too.', folder: 'spiti-may-2026', image: 'EB5BB4A2-0556-4193-AFD7-07703E3F9BEC_1_105_c.jpeg', alt: 'A traveller opens their arms to the wide Spiti sky', tags: ['Spiti Valley', 'High desert'] },
  { date: 'DECEMBER 2025', place: 'UTTARAKHAND', title: 'Where the road meets the Bhagirathi', intro: 'Harshil, Lama Top, Gangotri, Lanka Bridge: each name brought another bend, another river view, another reason to pull over. Between cedar scented air and the cold blue Bhagirathi, winter turned the whole route into a quiet invitation to look a little longer.', folder: 'harshil-dec-2025', image: 'F1C2BF08-EA2C-4125-BCD4-3DCB233D85D9_1_105_c.jpeg', alt: 'Winter mountain scenery on the road through Harshil', tags: ['Harshil Village', 'Lama Top', 'Gangotri', 'Lanka Bridge'] },
  { date: 'OCTOBER 2025', place: 'UTTARAKHAND', title: 'Beyond the last bends at Lipulekh', intro: 'The road climbed through Gunji and Nabi towards a horizon that seemed to keep opening. At Lipulekh Pass, the Kelsah view made us quiet for a while; Om Parvat and Adi Kailash carried that stillness on long after we turned back.', folder: 'lipulekh-oct-2025', image: 'AD3BCFC9-CAAD-4AC6-9E0B-19EB5DA78D8A_1_105_c.jpeg', alt: 'Travellers pause beneath high peaks on the Lipulekh route', tags: ['Om Parvat', 'Lipulekh Pass · Kelsah view', 'Gunji & Nabi', 'Adi Kailash', 'Kunti Village'] },
  { date: 'MAY 2025', place: 'UTTARAKHAND', title: 'A quiet morning in Niti', intro: 'A small village under a very big sky. We followed the footpaths slowly, watched the light move across the ridges and let the morning take the time it needed. Niti reminded us that a place can stay with you through its gentleness.', folder: 'niti-may-2025', image: '8289E433-7932-45A8-AAAC-B36B93AE7F21_1_105_c.jpeg', alt: 'Morning light over a village and mountain landscape in Niti', tags: ['Niti Valley', 'Village life'] },
];

const sharedMoments = [
  { src: '/assets/images/0882A142-0ADE-4A2B-BF56-FBD6EB949DF3_1_105_c.jpeg', alt: 'Two travellers preparing a meal together beside a mountain stream', caption: 'A little something coming together' },
  { src: '/assets/images/jibhi-june-2026/4E75C47B-D14F-46F2-992B-762F46FAA695_1_105_c.jpeg', alt: 'Friends sharing a relaxed evening together at the stay in Jibhi', caption: 'The evening finds its own rhythm' },
  { src: '/assets/images/jibhi-june-2026/647ED9A9-61D2-42E0-9251-2644ADC834A4_1_105_c.jpeg', alt: 'A group of travellers gathered in a forest clearing', caption: 'Strangers, then part of the same picture' },
  { src: '/assets/images/niti-may-2025/AB911223-C5B3-4E6F-80FF-F4E6BCE145A0_1_105_c.jpeg', alt: 'A plate of food with snowy Niti Valley peaks in the distance', caption: 'Lunch with a view we still talk about' },
];

export default function StoriesPage() {
  return <main className="stories-page" id="top">
    <JsonLd data={breadcrumbSchema([{ name: 'Stories', path: '/stories' }])} />
    <SiteHeader active="Stories" cta="See Sangla Holi 2027" ctaHref="/journeys/sangla-holi-2027" />
    <section className="stories-hero">
      <CoverImage className="stories-hero-image" src="/assets/images/8155E6E2-C455-43C2-8CD1-B03C8BB97084_1_105_c.jpeg" priority />
      <div className="stories-hero-shade" />
      <div className="stories-hero-content">
        <p className="journey-breadcrumb"><Link href="/">HOME</Link><span> / </span>STORIES</p>
        <p className="eyebrow"><span className="eyebrow-line" /> POSTCARDS FROM THE HIMALAYAS</p>
        <h1>Places we’ve been.<br /><em>People we remember.</em></h1>
        <p className="journey-hero-copy">A collection of mountain days, village lanes and moments that stayed with us long after the road home.</p>
        <Link className="button button-light" href="#field-notes">Wander through the stories <Arrow /></Link>
      </div>
      <div className="journey-hero-caption"><span>FIELD NOTES · 2025—26</span><span>TAKE THE LONG WAY</span></div>
    </section>

    <section className="stories-intro section-pad"><p className="eyebrow dark-eyebrow"><span className="eyebrow-line dark" /> FROM OUR JOURNEYS</p><h2>Every turn has<br /><em>a story to tell.</em></h2><p>These notes follow the places we’ve explored and the people and everyday moments that made each journey feel like its own.</p></section>

    <section className="stories-list section-pad" id="field-notes">
        <div className="stories-section-heading"><div><p className="eyebrow dark-eyebrow"><span className="eyebrow-line dark" /> NOTES FROM THE ROAD</p><h2>Collected along <em>the way.</em></h2></div><span>LATEST FIRST · 07 JOURNEYS</span></div>
      <div className="stories-timeline">{stories.map((story, index) => <article className="timeline-story" key={story.title}>
        <div className="timeline-date"><span>{story.date}</span><i aria-hidden="true" /></div>
        <div className="timeline-story-card"><div className="travel-story-image"><Image src={`/assets/images/${story.folder}/${story.image}`} alt={story.alt} fill sizes="(max-width: 680px) 88vw, (max-width: 980px) 76vw, 42vw" quality={75} priority={index === 0} loading={index === 0 ? undefined : 'lazy'} /></div>
        <div className="travel-story-copy"><p className="story-category">{story.place}</p><h3>{story.title}</h3><p className="travel-story-intro">{story.intro}</p><div className="story-tags">{story.tags.map(tag => <span key={tag}>{tag}</span>)}</div><span className="timeline-index">FIELD NOTE · {String(index + 1).padStart(2, '0')}</span></div></div>
      </article>)}</div>
    </section>

    <section className="shared-moments section-pad"><div className="shared-moments-heading"><div><p className="eyebrow dark-eyebrow"><span className="eyebrow-line dark" /> A FEW FAVOURITE IN-BETWEEN MOMENTS</p><h2>Good food. Good people.<br /><em>No rush to be anywhere.</em></h2></div><p>Sometimes the view is the reason we stop. Sometimes someone starts chopping vegetables, tea gets passed around, and the best part of the day happens right there.</p></div><div className="shared-moments-grid">{sharedMoments.map((moment, index) => <figure key={moment.src}><div><Image src={moment.src} alt={moment.alt} fill sizes="(max-width: 640px) 86vw, (max-width: 900px) 42vw, 24vw" quality={75} loading="lazy" /></div><figcaption><span>0{index + 1}</span>{moment.caption}</figcaption></figure>)}</div></section>

    <section className="stories-close"><p className="eyebrow"><span className="eyebrow-line" /> KEEP FOLLOWING THE ROAD</p><h2>The next story<br /><em>could be yours.</em></h2><p>Find a journey that feels right, or just say hello. There’s always room for one more conversation.</p><Link className="button button-light" href="/contact">Come along <Arrow diagonal /></Link></section>
    <footer className="stories-footer"><BrandLogo tone="reverse" className="stories-footer-brand" /><span>© 2026 · ALL GOOD THINGS TAKE THE LONG WAY</span><Link href="#top">BACK TO THE TOP ↑</Link></footer>
  </main>;
}
