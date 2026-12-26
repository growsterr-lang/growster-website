import Layout from '../components/site/Layout'
import { Films, Lead, Press, Start, Strips, Team } from '../components/site/Parts'

const SERVICES = [['Performance ads', 'A steady supply of new ads, each with its own idea. When one gets tired, the next is already waiting.', 'cahoot'], ['Brand films', 'The big one people quote back to you. We write it, cast it, shoot it and finish it.', 'virgio-red'], ['Paid media', 'We run your Meta and Google ads and tell you plainly what each rupee did.', 'gomechanic'], ['Social media', 'Your page, run by people who’d follow it anyway.', 'sawsee']]
const DAY = [['The brief', 'We start with your numbers. What sold, what didn’t, what to try next.'], ['Three sets roll at once', 'Each has its own camera and crew, so nobody stands around.'], ['Wrap', '33 ideas in the can. No repeats.'], ['Edit and send', 'Cut, checked and ready for your ad account.']]

export default function Home() {
  return (
    <Layout title="Growster. 1,500 ads a month." desc="Growster makes 1,500 ads a month for brands like Snitch, Virgio, Libas and Bella Vita. Brand films, performance ads, paid media and social, all from one team." path="/" script="home">
      <section id="wall"><div className="stick">
        <canvas id="glass" role="img" aria-label="Ads made by Growster, playing behind ribbed glass" />
        <div className="beat b1"><h1>We make 1,500 ads a month. One should be yours.</h1><p>Films, performance ads, paid media and social. One team writes, shoots and runs it all.</p><div className="row"><a className="btn big" href="/grow">Start a project</a><a className="quiet" href="/work">See the work</a></div></div>
        <p className="hint"><span className="mouse">Move across the glass</span><span className="touch">Drag across the glass</span></p>
        <div className="beat b2"><h2>Behind the glass, real ads</h2><p>These ran for Snitch, Libas, Virgio, Zouk, Lucira and more.</p></div>
        <div className="beat b3"><strong id="count">1,500</strong><h2>That’s one month of work</h2><p>About fifty ads a day, written, shot and edited by people.</p></div>
      </div></section>
      <Films />
      <section id="what" className="frame"><Lead h="One team for all of it" p="The person who writes your ad sits next to the person who shoots it. Nothing gets lost between agencies." />
        <div className="two"><ul id="services">{SERVICES.map(([b, t, src], i) => <li key={b}><button aria-pressed={i === 0} data-src={src}><b>{b}</b><span><i>{t}</i></span></button></li>)}</ul><div className="pane"><canvas id="pane" aria-hidden="true" /></div></div></section>
      <section id="work" className="frame"><Lead h="Slide one open" p={<>A few of the brands we make ads for. <a href="/work">See all the work</a></>} />
        <Strips id="strips" items={[['Snitch', 'More than 1,500 videos so far, and new ones every month.', 'snitch'], ['Bella Vita', 'Street interviews that sell soap and perfume.', 'bella'], ['Libas', '30 films for one festive season.', 'libas'], ['Virgio', '30% less spent to win each new customer.', 'virgio'], ['Zouk', 'Revenue doubled with ads made for the phone.', 'zouk'], ['Rubans', 'Jewellery, close enough to touch.', 'rubans'], ['Lucira', 'Diamonds, explained like a friend would.', 'lucira']]} />
        <p className="also">Also on our list: RWDY, Samsung, Google, Troo Good, GoMechanic, Amodira, Sawsee, Cahoot and Nishorama.</p></section>
      <Press />
      <section id="day" className="dark"><div className="stick"><canvas id="sun" aria-hidden="true" /><div className="dayin"><Lead h={<>One shoot day, <span id="made">33</span> different ads</>} /><ol id="steps">{DAY.map(([b, p]) => <li key={b}><b>{b}</b><p>{p}</p></li>)}</ol><p id="clock" aria-hidden="true">8:00 am</p></div></div></section>
      <section id="price" className="frame"><Lead h="Pick a number" p="One price per ad, whatever the volume. Drag the light." />
        <div className="priced"><div className="sum"><p><b id="n">60</b><span>ads a month</span></p><p><b id="rs">₹9,00,000</b><span>a month, at ₹15,000 an ad</span></p></div><div className="lights"><canvas id="lights" aria-hidden="true" /><label className="sr" htmlFor="vol">Ads a month</label><input id="vol" type="range" min="30" max="200" step="5" defaultValue="60" /></div><div className="ends"><span>30 ads</span><span>200 ads</span></div><a id="plan" className="btn big ink" href="/creative-volume">Get a plan for 60 ads</a></div></section>
      <Team />
      <Start source="Homepage" />
    </Layout>
  )
}
