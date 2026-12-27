// Sections used on more than one page. The scripts in public/site bring them to life.
export const Lead = ({ h, p }: { h: React.ReactNode; p?: React.ReactNode }) => <div className="lead"><h2>{h}</h2>{p && <p>{p}</p>}</div>

export const FILMS = [
  { src: 'virgio-cinema1+virgio-cinema2+virgio-cinema3', name: 'The devil wears Virgio', line: 'A cinema ad that played before The Devil Wears Prada 2 across India. Thought up, shot and finished in 72 hours.', yt: 'rxr6q2wLbx8' },
  { src: 'more1+more2+more3', name: 'We are more than that', line: 'A one-minute film for Virgio, from the first idea to the final cut.', yt: 'eZdbXBqgqn4' },
  { src: 'sky', name: 'Ten years of Skyhigh India', line: 'India’s skydivers turned ten. We followed people out of the plane.' },
]
export const Films = ({ h = 'Then there are the big ones', p = 'Digital films and cinema ads, from the first idea to the final cut.' }) => (
  <section id="films" className="dark"><div className="stage"><canvas aria-hidden="true" /><div className="intro"><h2>{h}</h2><p>{p}</p></div><div className="cap"><h3 /><p /><button className="btn big">Watch the film</button></div>
    <div className="tabs" role="group" aria-label="Films">{FILMS.map((f, i) => <button key={f.name} data-src={f.src} data-yt={f.yt} data-line={f.line} aria-pressed={i === 0}>{f.name}</button>)}</div></div>
    <dialog aria-label="Film"><div /><button className="btn" aria-label="Close the film">Close</button></dialog></section>
)

export const Strips = ({ items, id }: { id: string; items: [string, string, string][] }) => <div className="strips" id={id}>{items.map(([name, line, src], i) => <button key={src} data-src={src} aria-expanded={i === 0} aria-label={`${name}. ${line}`}><canvas /><div><b>{name}</b><small>{line}</small></div></button>)}</div>

const PRESS: [string, string, string, string, string][] = [
  ['Campaign India', 'Growster creates cinema-led campaign for Virgio launch', 'May 2026', 'https://www.campaignindia.in/article/growster-creates-cinema-led-campaign-for-virgio-launch/4e959r8smn9pzr4rh9j21h5swn', 'p-devil.jpg'],
  ['MediaNews4U', 'Growster plans to double video output to 3,000 a month in 2027, eyes 200-member workforce', 'December 2026', 'https://www.medianews4u.com/growster-plans-to-double-video-output-to-3000-a-month-in-2027-eyes-200-member-workforce/', ''],
  ['BW Marketing World', 'Libas appoints Growster to develop festive performance marketing creatives', 'October 2026', 'https://www.bwmarketingworld.com/article/libas-appoints-growster-to-develop-festive-performance-marketing-creatives-629808', 'p-libas.jpg'],
  ['Social Samosa', 'The new festive brief is to stay relevant long after the big idea lands', 'Featuring Harshit Arora', 'https://www.socialsamosa.com/experts-speak/new-festive-brief-stay-relevant-long-after-big-idea-lands-12443110', ''],
  ['Campaign India', 'AI has made advertising cheaper. Has it also made it more forgettable?', 'By Harshit Arora', 'https://www.campaignindia.in/article/ai-has-made-advertising-cheaper-has-it-also-made-it-more-forgettable/4tstm5q1fyd8ezxje5vabt535c', 'p-harshit.jpg'],
  ['MediaBrief', 'Diwali 2026: D2C orders rise 30%, but festive growth masks widening brand divide', 'Report by Growster', 'https://mediabrief.com/diwali-2026-d2c-orders-rise-30/', ''],
  ['SMEStreet', 'Growster crosses 1,500+ videos for Snitch', 'June 2026', 'https://smestreet.in/technology/growster-crosses-1500-videos-for-snitch-powering-performance-led-growth-through-creative-scale-12000397', 'p-snitch.jpg'],
  ['Impact', 'Growster rides The Devil Wears Prada 2 buzz with new Virgio campaign', 'May 2026', 'https://www.impactonnet.com/more-from-impact/growster-rides-the-devil-wears-prada-2-buzz-with-new-virgio-campaign-14547.html', ''],
  ['MediaNews4U', 'Creativity doesn’t happen under pressure; it needs time', 'Interview with Harshit Arora', 'https://www.medianews4u.com/creativity-doesnt-happen-under-pressure-it-needs-time-and-thats-true-of-anything-creative-harshit-arora-growster/', 'p-harshit.jpg'],
  ['Adgully', 'Gen Z can spot a brand trying too hard', 'By Harshit Arora', 'https://www.adgully.com/post/22350/gen-z-can-spot-a-brand-trying-too-hard-why-authenticity-is-becoming-the-new-creative-kpi', ''],
  ['MediaBrief', 'Growster develops digital ad creatives for Rubans', 'July 2026', 'https://mediabrief.com/growster-develops-digital-ad-creatives-for-rubans/', 'p-rubans.jpg'],
  ['Marketing Mind', 'Why creative production has become the new growth lever for brands', 'By Harshit Arora', 'https://marketingmind.in/why-creative-production-has-become-the-new-growth-lever-for-brands/', ''],
  ['Social Samosa', 'Libas announces Growster for festive performance marketing', 'October 2026', 'https://www.socialsamosa.com/industry-updates/libas-growster-festive-performance-marketing-12696383', ''],
  ['Impact', 'Is vertical video feature Clips an attempt to redefine OTT discovery through AI?', 'Featuring Harshit Arora', 'https://www.impactonnet.com/impact-stories/is-zee5s-newest-offering-clips-an-attempt-to-redefine-ott-discovery-through-ai-17019.html', ''],
  ['Adgully', 'Growster produces theatre-first campaign for Virgio', 'May 2026', 'https://www.adgully.com/post/15684/growster-produces-theatre-first-campaign-for-virgio-taking-the-devil-wears-prada-2-moment-to-the-big-screen', 'p-devil.jpg'],
  ['MediaNews4U', 'D2C festive sales grow 45%, but one in five brands sees shipments fall over 25%', 'Report by Growster', 'https://www.medianews4u.com/d2c-festive-sales-grow-45-but-one-in-five-brands-sees-shipments-fall-over-25-report/', ''],
  ['SMEStreet', 'Growster targets 3,000 videos monthly in 2027, plans to double revenue', 'December 2026', 'https://smestreet.in/technology/growster-targets-3000-videos-monthly-2027-12946904', 'p-bella.jpg'],
  ['Adgully', 'CTV’s 2026 report card: Record reach, rising FAST and ad monetisation challenge', 'Featuring Harshit Arora', 'https://www.adgully.com/post/24868/ctvs-2026-report-card-record-reach-rising-fast-and-ad-monetisation-challenge', ''],
  ['MediaNews4U', 'Libas partners with Growster to drive festive marketing through 30 films', 'October 2026', 'https://www.medianews4u.com/libas-partners-with-growster-to-drive-festive-marketing-through-30-films/', 'p-libas.jpg'],
  ['Passionate in Marketing', 'Growster pioneers “Predictable Creative Volume” to combat rising media costs', 'July 2026', 'https://www.passionateinmarketing.com/growster-pioneers-predictable-creative-volume-to-combat-rising-media-costs-commits-to-1000-video-deliveries-a-month-by-january/', ''],
]
const mark = (s: string) => s.split(/(Growster|Harshit Arora)/).map((x, i) => i % 2 ? <mark key={i}>{x}</mark> : x)
export const Press = () => (
  <section id="press" className="frame"><canvas className="flute" aria-hidden="true" /><Lead h="In the papers" p="Slide along the line. Open one for the full story." />
    <div className="hang"><div className="line" tabIndex={0} role="region" aria-label="Press clippings"><div className="rope">{PRESS.map(([who, head, when, url, pic]) => <a key={url} href={url} target="_blank" rel="noreferrer" draggable={false}><i aria-hidden="true" /><b>{who}</b><h3>{mark(head)}</h3>{pic && /* eslint-disable-next-line @next/next/no-img-element */ <img src={`/site/a/${pic}`} alt="" loading="lazy" draggable={false} />}<small>{mark(when)}</small></a>)}</div></div></div></section>
)

const TEAM = [['harshit', 'Harshit', 'Founder', 'Master delegator. Thinks his team is family.'], ['gayatri', 'Gayatri', 'Head of brand communications', 'Always has food or a cocktail in front of her.'], ['kriti', 'Kriti', 'Head of production', 'Started as an intern. Now she runs the show.'], ['sneha', 'Sneha', 'Director', 'That’s her secret. She’s always angry.'], ['sukh', 'Sukh', 'Chief cinematographer', 'Hates white lights. Please don’t ask about ISO.'], ['ishika', 'Ishika', 'Production and video editing', 'Loves transitions. Working on one herself.'], ['mayank', 'Mayank', 'Video editor', 'Looks twenty years younger when he shaves.'], ['suraj', 'Suraj', 'Video editor', 'Loves Stranger Things. Is one.'], ['aryan', 'Aryan', 'Lead designer', 'Huge Jackie Shroff fan. From Mumbai. Makes sense.'], ['nehal', 'Nehal', 'Junior designer', 'New here. The hamster is sitting in until her photo’s ready.'], ['urmi', 'Urmi', 'Account manager', 'Photo on its way. The hamster stepped in.'], ['ayushk', 'Ayush K.', 'Cinematographer', 'He likes big cameras and he cannot lie.'], ['ayushjr', 'Ayush Jr.', 'Junior cinematographer', 'We had too many Ayushes.']]
export const Team = () => (
  <section id="team" className="frame"><Lead h="The people behind the glass" p="Slide across slowly. They don’t bite. Sneha might." />
    <div id="faces">{TEAM.map(([k, n, r, f], i) => <button key={k} data-src={`t_${k}.jpg`} aria-expanded={i === 0} aria-label={`${n}, ${r}. ${f}`}><canvas /><div><b>{n}</b><small>{r}</small><i>{f}</i></div></button>)}</div></section>
)

export const Quote = () => (
  <section id="quote" className="frame"><figure><blockquote>“They move fast, iterate faster, and the work converts.”</blockquote><figcaption>Chetan, CMO, Snitch. <a href="https://smestreet.in/technology/growster-crosses-1500-videos-for-snitch-powering-performance-led-growth-through-creative-scale-12000397" target="_blank" rel="noreferrer">Read it in SMEStreet</a></figcaption></figure></section>
)

/** The one-sentence enquiry form that closes most pages. */
export const Start = ({ source, h = 'Tell us what you’re selling' }: { source: string; h?: string }) => (
  <section id="start" className="dark"><canvas className="sky" aria-hidden="true" /><div className="in"><h2>{h}</h2>
    <form id="ask" data-source={source} noValidate><p>I’m <label className="sr" htmlFor="f-name">Your name</label><input id="f-name" name="name" autoComplete="name" placeholder="your name" /> from <label className="sr" htmlFor="f-brand">Your brand</label><input id="f-brand" name="brand" autoComplete="organization" placeholder="your brand" />. We need <label className="sr" htmlFor="f-need">What you need</label><select id="f-need" name="need"><option>performance ads</option><option>a brand film</option><option>paid media</option><option>social media</option><option>all of it</option></select>. Call me on <label className="sr" htmlFor="f-phone">Phone number</label><input id="f-phone" name="phone" type="tel" autoComplete="tel" placeholder="phone number" />.</p>
      <input className="sr" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="row"><button className="btn big">Send</button><a className="quiet" href="https://wa.link/qq521h">Or WhatsApp us</a></div><p className="sent" role="status" /></form></div></section>
)
