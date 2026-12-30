#!/usr/bin/env node
/**
 * Builds public/downloads/sangla-holi-2027-trip-guide.pdf from the HTML below, using headless Chrome.
 *
 *   node scripts/build-trip-guide.mjs
 *
 * Run it on a Mac: the brand wordmark uses the same fonts as the website header
 * (Brush Script MT for "YunHiRaahi", Arial Bold for the tagline), which ship with macOS.
 * Set CHROME_PATH if Chrome is not in /Applications.
 * Edit the copy in the page templates below; keep it in step with app/journeys/sangla-holi-2027/page.tsx.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, copyFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (p) => path.join(root, 'public', p);
const out = pub('downloads/sangla-holi-2027-trip-guide.pdf');
const chrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const work = mkdtempSync(path.join(tmpdir(), 'trip-guide-'));

// Resize photos so the PDF stays light enough to download on mobile data.
async function photo(src, width, name) {
  const file = path.join(work, name);
  await sharp(pub(src)).resize({ width, withoutEnlargement: true }).jpeg({ quality: 78, mozjpeg: true }).toFile(file);
  return pathToFileURL(file).href;
}
copyFileSync(pub('assets/images/logo-mark-light.svg'), path.join(work, 'logo.svg'));
const logo = pathToFileURL(path.join(work, 'logo.svg')).href;
const img = {
  hero: await photo('assets/images/sangla-2027/sangla-holi-ai-illustration.jpg', 1800, 'hero.jpg'),
  ai: await photo('assets/images/sangla-2027/sangla-holi-ai-illustration.jpg', 600, 'ai.jpg'),
  street: await photo('assets/images/sangla-2027/sangla-holi-street-2018.jpg', 600, 'street.jpg'),
  dance: await photo('assets/images/sangla-2027/sangla-holi-dance-2018.jpg', 600, 'dance.jpg'),
  orchard: await photo('assets/images/sangla-2027/orchard-beneath-the-peaks.jpg', 600, 'orchard.jpg'),
};

const WA1 = 'https://wa.me/918595577908?text=' + encodeURIComponent('Hi YunHiRaahi, I have a query about the Sangla Holi 2027 trip.');
const WA2 = 'https://wa.me/919915522788?text=' + encodeURIComponent('Hi YunHiRaahi, I have a query about the Sangla Holi 2027 trip.');
const shield = '<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const runningHeader = '<header class="run"><span class="brand-inline">YunHiRaahi</span> <span>/ SANGLA HOLI 2027</span></header>';
const footer = (n) => `<footer class="foot"><span><span class="brand-inline">YunHiRaahi</span> · SANGLA HOLI 2027</span><span>${n}</span></footer>`;
const page = (n, body, { cover = false, cls = '' } = {}) => `<section class="page ${cls}"><img class="watermark" src="${logo}" alt="">${cover ? '' : runningHeader}<div class="body">${body}</div>${cover ? '' : footer(n)}</section>`;

const html = `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><title>Sangla Holi 2027 — YunHiRaahi trip guide</title>
<style>
@page{size:Letter;margin:0}
*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
:root{--ink:#17211b;--pine:#26392e;--cream:#f3f0e8;--paper:#eae6dc;--saffron:#dfa04e;--accent:#b87935;--body:#3e423c;--muted:#6f7268;--rule:#d6cfc0}
html,body{margin:0;padding:0;background:var(--cream)}
body{font-family:'Avenir Next',Avenir,'Segoe UI',Helvetica,Arial,sans-serif;color:var(--body);font-size:10.5pt;line-height:1.55}
a{color:inherit;text-decoration:none}
a.u{text-decoration:underline;text-underline-offset:2px}
.page{position:relative;width:8.5in;height:11in;padding:.62in .7in .72in;overflow:hidden;page-break-after:always;break-after:page;background:var(--cream)}
.page:last-child{page-break-after:auto;break-after:auto}
.watermark{position:absolute;width:5.4in;left:50%;top:52%;transform:translate(-50%,-50%);opacity:.045;pointer-events:none}
.body{position:relative}
.serif,h1,h2,h3{font-family:'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif;color:var(--ink);font-weight:400;margin:0}
.eyebrow{font-size:8pt;font-weight:700;letter-spacing:.16em;color:var(--accent);margin:0 0 6pt}
.run{position:absolute;top:.38in;left:.7in;right:.7in;padding-bottom:7pt;border-bottom:1px solid var(--rule);font-size:7.5pt;font-weight:700;letter-spacing:.08em;color:var(--ink)}
.foot{position:absolute;bottom:.36in;left:.7in;right:.7in;padding-top:7pt;border-top:1px solid var(--rule);display:flex;justify-content:space-between;font-size:7.5pt;letter-spacing:.06em;color:var(--muted)}
.brand-inline{letter-spacing:0}
.page:not(.cover) .body{padding-top:.18in}
/* Brand lockup: same fonts as the website header */
.lockup{display:flex;align-items:center;gap:14pt;margin-bottom:16pt}
.lockup img{width:66pt;height:66pt}
.words{display:flex;flex-direction:column;gap:4pt}
.wordmark{font-family:'Brush Script MT','Segoe Script',cursive;font-style:italic;font-weight:600;font-size:34pt;line-height:1;letter-spacing:-.5pt;color:var(--ink)}
.tagline{font-family:Arial,Helvetica,sans-serif;font-weight:700;font-size:8.5pt;letter-spacing:1.9pt;color:#dc6a2c}
/* Page 1 */
.hero{width:100%;height:3.45in;object-fit:cover;display:block}
.cover h1{font-size:40pt;line-height:1.02;letter-spacing:.01em;margin:20pt 0 2pt}
.sub{font-size:13pt;color:var(--muted);margin:0 0 16pt}
.facts{width:100%;border-collapse:collapse;background:var(--paper);border:1px solid var(--rule);margin-bottom:16pt}
.facts td{padding:6pt 10pt;border-left:1px solid var(--rule);vertical-align:top;font-size:10pt;color:var(--ink)}
.facts td:first-child{border-left:0}
.facts tr.l td{font-size:7.5pt;font-weight:700;letter-spacing:.12em;color:var(--accent);padding-top:10pt}
.facts tr.s td{font-size:9pt;color:var(--muted);padding-bottom:10pt}
.lead{font-size:11pt;color:var(--ink);margin:0 0 10pt}
.note{font-size:8.5pt;color:var(--muted);margin:0}
/* Page 2 */
h1.big{font-size:30pt;line-height:1.1;margin:0 0 8pt}
.thumbs{display:grid;grid-template-columns:repeat(4,1fr);gap:10pt;margin:16pt 0 6pt}
.thumbs figure{margin:0}
.thumbs img{width:100%;height:1.15in;object-fit:cover;display:block}
.thumbs figcaption{font-size:7.5pt;color:var(--muted);margin-top:4pt;line-height:1.35}
h2.mid{font-size:19pt;margin:20pt 0 10pt}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:10pt}
.card{background:#f8f5ee;border:1px solid var(--rule);border-left:3px solid var(--accent);padding:11pt 13pt}
.card h3{font-size:13.5pt;font-weight:600;margin:0 0 5pt}
.card p{margin:0;font-size:9.5pt;color:var(--body)}
/* Page 3 */
.day{display:grid;grid-template-columns:1.25in 1fr;gap:10pt;padding:12pt 0;border-bottom:1px solid var(--rule)}
.day:first-of-type{border-top:1px solid var(--rule)}
.day b{font-size:8pt;letter-spacing:.1em;color:var(--accent);padding-top:4pt}
.day h3{font-size:15pt;font-weight:600;margin:0 0 4pt}
.day p{margin:0;font-size:9.8pt}
.small-h{font-size:7.5pt;font-weight:700;letter-spacing:.12em;color:var(--accent);margin:14pt 0 3pt}
/* Page 4: shared travel code, highlighted like the website */
.policy{background:#1f3027;color:#f3f0e8;padding:24pt 24pt 22pt;margin-top:4pt}
.policy .eyebrow{color:rgba(255,255,255,.75)}
.badge{display:inline-flex;align-items:center;gap:6pt;background:var(--saffron);color:#17211b;font-size:7.5pt;font-weight:700;letter-spacing:.14em;padding:5pt 9pt;margin:4pt 0 12pt}
.policy h1{color:#fff;font-size:28pt;line-height:1.1;margin:0 0 10pt}
.policy h1 em{color:#e8ad60}
.policy .intro{color:rgba(255,255,255,.85);font-size:10.5pt;margin:0 0 16pt;max-width:5.6in}
.rules{display:grid;grid-template-columns:1fr 1fr;gap:10pt}
.rule{border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.04);padding:13pt 14pt 14pt}
.rule.imp{border-color:rgba(223,160,78,.8);background:rgba(223,160,78,.09)}
.rule .n{display:flex;align-items:center;gap:7pt;font-size:7.5pt;letter-spacing:.12em;color:#e8ad60}
.rule .n i{font-style:normal;background:rgba(223,160,78,.2);color:#f0bd75;font-weight:700;font-size:6.5pt;letter-spacing:.14em;padding:2pt 5pt}
.rule h3{color:#fff;font-size:15pt;margin:8pt 0 5pt}
.rule p{margin:0;color:rgba(255,255,255,.82);font-size:9.6pt;line-height:1.6}
.callout{display:flex;gap:10pt;align-items:flex-start;margin-top:14pt;padding:11pt 14pt;border-left:3px solid var(--saffron);background:rgba(255,255,255,.07);color:rgba(255,255,255,.9);font-size:9.8pt}
.callout .bang{flex:0 0 16pt;height:16pt;border-radius:50%;background:var(--saffron);color:#17211b;font-weight:800;display:grid;place-items:center;font-size:10pt}
.callout b{color:#fff}
.policy-web{margin:12pt 0 0;font-size:8.5pt;color:var(--muted)}
/* Page 5 (the densest page: slightly tighter type) */
.p5 .lead{font-size:10pt;line-height:1.5;margin-bottom:6pt}
.p5 h2.mid{font-size:17pt;margin:14pt 0 6pt}
.two{display:grid;grid-template-columns:1fr 1fr;background:var(--paper);border:1px solid var(--rule);margin:10pt 0 0}
.two>div{padding:11pt 13pt}
.two>div+div{border-left:1px solid var(--rule)}
.two p{margin:0 0 2pt;font-size:8.9pt;line-height:1.45;color:var(--ink)}
.contact p{margin:0 0 1pt;font-size:9.2pt;line-height:1.5;color:var(--ink)}
.two p.small-h,.contact p.small-h{color:var(--accent);font-size:7.5pt;margin:0 0 4pt}
.contact p.small-h{margin-top:12pt}
.price{border:1.5px solid var(--accent);background:#f8f5ee;padding:11pt 15pt;margin:12pt 0 6pt}
.price h3{font-size:15pt;font-weight:700;letter-spacing:.01em;margin:0 0 4pt}
.price p{margin:0;font-size:9.4pt;line-height:1.5;color:var(--ink)}
</style></head><body>

${page(1, `
  <div class="lockup"><img src="${logo}" alt="YunHiRaahi logo"><div class="words"><span class="wordmark">YunHiRaahi</span><span class="tagline">SAFAR JAARI HAI...</span></div></div>
  <img class="hero" src="${img.hero}" alt="Illustration of a colourful Holi gathering in a Himalayan village">
  <h1>SANGLA HOLI 2027</h1>
  <p class="sub">A five-day journey into the valley · 20–24 March 2027</p>
  <table class="facts">
    <tr class="l"><td>DATES</td><td>START / FINISH</td><td>GROUP</td><td>STAY</td></tr>
    <tr><td>20–24 March 2027</td><td>Chandigarh ISBT 43</td><td>6 seats</td><td>Cozy mixed dorm</td></tr>
    <tr class="s"><td>5 days / 4 nights</td><td>Pickup and drop</td><td>Small group</td><td>Hot water + facilities</td></tr>
  </table>
  <p class="lead">Make time for Sangla’s four-day Holi celebration, then experience the people, stories and everyday culture that give the valley its character. YunHiRaahi brings the group together with shared meals, thoughtful comfort and room to settle into the journey. The trip starts from ₹14,999 per person; early-bird and group-travel discounts are available.</p>
  <p class="note">Festival dates and activities are confirmed locally. The first night is in Kalpa, followed by local sightseeing and onward travel to Sangla on 21 March. Guests stay in Sangla through 23 March and return to Chandigarh on 24 March; verify the four-day program with local organizers before bookings open.</p>
`, { cover: true, cls: 'cover' })}

${page(2, `
  <p class="eyebrow">THE EXPERIENCE</p>
  <h1 class="big">Meet the place behind the festival.</h1>
  <p class="lead">This trip is designed around time with the valley: local sightseeing, conversations, shared cooking and a surprise local experience, alongside the Sangla Holi program. The surprise experience depends on available time, road conditions and local arrangements; we will keep its details for the journey.</p>
  <div class="thumbs">
    <figure><img src="${img.ai}" alt=""><figcaption>AI-generated festival illustration (not a documentary photo)</figcaption></figure>
    <figure><img src="${img.street}" alt=""><figcaption>Sangla Holi street celebration, 2018</figcaption></figure>
    <figure><img src="${img.dance}" alt=""><figcaption>Sangla Holi dancing, 2018</figcaption></figure>
    <figure><img src="${img.orchard}" alt=""><figcaption>Apple orchard on the journey</figcaption></figure>
  </div>
  <p class="note">2018 festival photos: Piyush Choudhary, Wikimedia Commons, <a class="u" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>: <a class="u" href="https://commons.wikimedia.org/wiki/File:Himachali_people_celebrating_Holi_on_the_streets.jpg">street celebration</a> and <a class="u" href="https://commons.wikimedia.org/wiki/File:Himachali_people_covered_in_holi_colours,_dancing._01.jpg">festival dancing</a> (cropped for layout). The AI-made scene is illustrative, not documentary.</p>
  <h2 class="mid">A few ways to experience Sangla</h2>
  <div class="cards">
    <div class="card"><h3>Four-day festival</h3><p>Stay in Sangla for Holi on 23 March and keep a flexible block around the four-day local celebration. Exact timings and participation are set by the local program.</p></div>
    <div class="card"><h3>Local life and stories</h3><p>Take a slow walk through nearby lanes and landmarks, with time to listen, ask questions and understand the place through the people who live there.</p></div>
    <div class="card"><h3>A taste of local life</h3><p>Shared cooking and a surprise local experience may be part of the journey, depending on available time, road conditions and local arrangements. We will keep the surprise under wraps.</p></div>
    <div class="card"><h3>Bonfire and storytelling</h3><p>A relaxed evening story circle and bonfire are planned when weather, safety rules and local permissions allow.</p></div>
  </div>
  <p class="note" style="margin-top:14pt">The personal trip photographs show orchard, roadside, mountain and stay moments; festival archive images and the AI-made illustration are separately labeled and credited above.</p>
`)}

${page(3, `
  <p class="eyebrow">20–24 MARCH 2027 / 5 DAYS, 4 NIGHTS</p>
  <h1 class="big">A flexible five-day flow</h1>
  <p class="lead" style="margin-bottom:16pt">The sequence leaves time for the four-day festival, local sightseeing and a comfortable pace. Festival events are scheduled locally; the trip lead will adapt the days to the confirmed program.</p>
  <div class="day"><b>DAY 01 / 20 MAR</b><div><h3>Chandigarh to Kalpa</h3><p>Meet at Chandigarh ISBT 43 and travel to Kalpa. Settle into the stay, take in the first mountain views, and gather over dinner for a relaxed trip briefing.</p></div></div>
  <div class="day"><b>DAY 02 / 21 MAR</b><div><h3>Kalpa sightseeing, then on to Sangla</h3><p>After breakfast, explore Kalpa and nearby local sights at an unhurried pace. Then leave Kalpa and continue to Sangla, settling into the stay there for the festival days.</p></div></div>
  <div class="day"><b>DAY 03 / 22 MAR</b><div><h3>Festival, stories and a little surprise</h3><p>Join the Sangla Holi celebration as a respectful guest, guided by local hosts. Shared cooking and a surprise local experience may fit into the day, depending on time, road conditions and arrangements.</p></div></div>
  <div class="day"><b>DAY 04 / 23 MAR</b><div><h3>Holi in Sangla</h3><p>Stay in the valley for the state-listed Holi date. Experience the local program with host guidance. A bonfire and storytelling evening is planned if weather, safety rules and permissions allow.</p></div></div>
  <div class="day"><b>DAY 05 / 24 MAR</b><div><h3>Return to Chandigarh</h3><p>Have breakfast, check out and travel back to Chandigarh ISBT 43 for drop-off. The return timing will be shared once routing and road conditions are confirmed.</p></div></div>
  <p class="small-h">SCHEDULE NOTE</p>
  <p class="note">The trip runs 20–24 March: the first night is in Kalpa, with local sightseeing before continuing to Sangla on 21 March, and the group remains in Sangla on 23 March. The four-day festival calendar and any surprise local experience or shared cooking activity depend on available time, road conditions and confirmation with local organizers. If the local program shifts, the final daily schedule may change.</p>
`)}

${page(4, `
  <div class="policy">
    <p class="eyebrow">A SHARED TRAVEL CODE</p>
    <span class="badge">${shield} PLEASE READ BEFORE YOU BOOK</span>
    <h1>Good company makes<br><em>the journey safer.</em></h1>
    <p class="intro">Everyone deserves to feel safe, respected, and at ease throughout the trip. Please follow the trip leader’s safety guidance, respect personal boundaries and privacy, and help keep shared spaces comfortable for all.</p>
    <div class="rules">
      <div class="rule"><span class="n">01</span><h3>Respect one another</h3><p>Harassment, bullying, discrimination, unwanted contact, intimidation, fighting, threats, or repeated disruption are not acceptable.</p></div>
      <div class="rule"><span class="n">02</span><h3>Protect the group</h3><p>Follow the trip leader’s directions and local safety rules. Do not put co-travellers, hosts, or yourself at risk or damage property.</p></div>
      <div class="rule imp"><span class="n">03 <i>IMPORTANT</i></span><h3>Serious misconduct</h3><p>Concerns will be reviewed promptly. Serious safety threats may require immediate protective action; serious or repeated misconduct can end a traveller’s trip.</p></div>
      <div class="rule imp"><span class="n">04 <i>IMPORTANT</i></span><h3>Removal from the trip</h3><p>A traveller removed for serious misconduct receives no refund for the trip or unused portion, to the extent permitted by applicable law. Any onward travel and accommodation costs are the traveller’s responsibility.</p></div>
    </div>
    <div class="callout"><span class="bang">!</span><span><b>Urgent safety concern?</b> Tell the trip leader as soon as it is safe to do so. YunHiRaahi may contact local authorities where necessary.</span></div>
  </div>
  <p class="policy-web">The travel code is also on the trip page: <a class="u" href="https://yunhiraahi.com/journeys/sangla-holi-2027#traveller-policy">yunhiraahi.com/journeys/sangla-holi-2027</a></p>
`)}

${page(5, `
  <p class="eyebrow">THE PRACTICAL DETAILS</p>
  <h1 class="big">Comfort, considered.</h1>
  <p class="lead">A small group and a cozy shared stay leave room for local connection while keeping the essentials looked after.</p>
  <div class="two">
    <div><p class="small-h">PLANNED IN THE TRIP</p>
      <p><b>Group:</b> maximum 6 seats</p><p><b>Pickup and drop:</b> Chandigarh ISBT 43</p><p><b>Stay:</b> comfortable, cozy mixed dormitories with hot water and essential facilities</p><p><b>Meals:</b> breakfast and dinner included</p><p><b>Essentials:</b> water bottles provided; trip leaders carry a first-aid kit and essential emergency medication. Bring any personal prescriptions you need.</p><p><b>Experiences:</b> Sangla Holi program, local sightseeing, shared cooking, a surprise local experience and a bonfire/storytelling evening where available</p></div>
    <div><p class="small-h">CONFIRM BEFORE BOOKING</p>
      <p>The final local festival dates and event access; the property and exact room facilities; transfer timing; shared cooking and surprise experience arrangements, subject to time and road conditions; any local entry or participation fees; discount eligibility and final booking/payment terms. Lunch and personal expenses have not been listed as included.</p></div>
  </div>
  <h2 class="mid">A little preparation</h2>
  <p class="lead">Bring warm layers for cool evenings, comfortable walking shoes and any personal prescriptions. Water bottles are provided, and trip leaders carry a first-aid kit with essential emergency medication. Keep plans flexible: mountain road conditions and local festival schedules can change. Ask before photographing people or entering private spaces, and follow your host’s guidance during cultural events.</p>
  <div class="contact">
    <p class="small-h">CONTACT & FOLLOW ALONG</p>
    <p><b>Call or WhatsApp</b></p>
    <p>Primary: <a class="u" href="tel:+918595577908">+91 85955 77908</a> &nbsp;|&nbsp; Secondary: <a class="u" href="tel:+919915522788">+91 99155 22788</a></p>
    <p>WhatsApp: <a class="u" href="${WA1}">Primary line</a> &nbsp;|&nbsp; <a class="u" href="${WA2}">Secondary line</a></p>
    <p>If we can’t pick up your call, leave your query on WhatsApp and we’ll get back to you promptly.</p>
    <p><b>Email:</b> <a class="u" href="mailto:yunhiraahi@gmail.com">yunhiraahi@gmail.com</a> &nbsp;|&nbsp; <b>Website:</b> <a class="u" href="https://yunhiraahi.com">yunhiraahi.com</a></p>
    <p><b>Instagram:</b> <a class="u" href="https://instagram.com/yunhiraahi">@yunhiraahi</a> &nbsp;|&nbsp; <b>YouTube:</b> <a class="u" href="https://youtube.com/@yunhiraahi">@yunhiraahi</a></p>
  </div>
  <div class="price"><h3>FROM ₹14,999 PER PERSON</h3><p>Early-bird and group-travel discounts are available. Contact YunHiRaahi for current offers and booking details. Six seats make this a smaller, more personal way to experience Sangla.</p></div>
  <p class="note">Confirm festival schedule, accommodation, transfer details, activity availability, and final booking terms before taking payment.</p>
`, { cls: 'p5' })}
</body></html>`;

const htmlFile = path.join(work, 'guide.html');
writeFileSync(htmlFile, html);
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--allow-file-access-from-files', `--print-to-pdf=${out}`, '--virtual-time-budget=10000', pathToFileURL(htmlFile).href], { stdio: 'ignore' });
if (process.env.KEEP_HTML) console.log('HTML kept at', htmlFile); else rmSync(work, { recursive: true, force: true });
console.log(`Wrote ${path.relative(root, out)} (${Math.round(statSync(out).size / 1024)} KB)`);
