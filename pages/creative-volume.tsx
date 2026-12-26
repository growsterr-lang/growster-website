import Layout from '../components/site/Layout'
import { Lead, Press, Quote, Strips } from '../components/site/Parts'

const HOW = [['We read your ad account', 'Which ads sold, which got ignored, and what nobody has tried yet.'], ['We write', 'A different idea for every ad. No template with the product swapped out.'], ['We shoot', 'Three sets run side by side. On one day for Snitch we shot 33 different ads.'], ['You get finished files', 'Cut, checked and ready to upload to your ad account.'], ['We look at what sold', 'Then it feeds the next batch.']]
const FAQ = [['What does ₹15,000 cover?', 'The script, the shoot, the edit and a finished file for one video. It’s the same price at 30 ads or 200.'], ['What’s the smallest order?', '30 videos a month. It lets us keep the quality and the dates we promise.'], ['Can you do more than 200?', '200 a month is our limit for one brand, so quality doesn’t slip.'], ['Is it made with AI?', 'No. People write, act, shoot and edit. We use AI for research and checks before the shoot.'], ['Can you run the ads too?', 'Yes. Tell us on the call and we’ll add it to your plan.']]

export default function CreativeVolume() {
  return (
    <Layout title="30 to 200 new ads a month | Growster" desc="Pick how many ads you need each month. Growster writes, shoots and edits them for ₹15,000 each. From 30 to 200 a month." path="/creative-volume" script="volume" lean>
      <section className="ask" id="volume"><canvas aria-hidden="true" /><form noValidate data-source="Predictable Creative Volume">
        <div className="step on"><h1>How many new ads do you need a month?</h1><p className="sub">We write, shoot and edit every one. ₹15,000 each.</p>
          <div className="dial"><output htmlFor="ads">60</output><p id="cost">₹9,00,000 a month</p></div>
          <div className="row"><button type="button" className="btn big" data-next>Get my plan</button><span className="sub drag" style={{ margin: 0 }}>Drag the light</span></div></div>
        <div className="step"><h2><span className="n">60</span> ads a month. For which brand?</h2>
          <div className="field"><label htmlFor="v-brand">Brand or website</label><input id="v-brand" name="brand" type="text" autoComplete="organization" placeholder="yourbrand.com" data-need="Tell us the brand so we can look at it first." /></div>
          <div className="field"><span id="v-s">What do you spend on ads a month?</span><div className="chips" role="radiogroup" aria-labelledby="v-s">{['Under ₹10 lakh', '₹10 to 50 lakh', '₹50 lakh to 1 crore', 'Above ₹1 crore'].map(x => <label key={x}><input className="sr" type="radio" name="spend" value={x} /><span>{x}</span></label>)}</div></div>
          <p className="err" role="alert" /><div className="row"><button type="button" className="btn big" data-next>Continue</button><button type="button" className="back" data-back>Back</button></div></div>
        <div className="step"><h2>Who should we call?</h2>
          <div className="two-f"><div className="field"><label htmlFor="v-name">Your name</label><input id="v-name" name="name" type="text" autoComplete="name" data-need="We need a name to ask for." /></div><div className="field"><label htmlFor="v-phone">Phone number</label><input id="v-phone" name="phone" type="tel" autoComplete="tel" data-need="We need a number to call." /></div></div>
          <p className="err" role="alert" /><div className="row"><button className="btn big">Send my plan request</button><button type="button" className="back" data-back>Back</button></div></div>
        <div className="step done"><h2 tabIndex={-1}>Done. We’ll call you within a day.</h2><p className="sub">We’ll look at your brand first, so the call starts with ideas and not questions.</p><div className="row"><a className="btn big" href="/work">See the work</a><a className="quiet" href="https://wa.link/qq521h">WhatsApp us</a></div></div>
        <input className="sr" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="pull"><label className="sr" htmlFor="ads">Ads a month</label><input id="ads" type="range" min="30" max="200" step="5" defaultValue="60" /></div>
      </form></section>
      <section id="tired" className="frame"><Lead h="Every ad gets tired" p="People see it, then stop seeing it. If nothing new is ready, each sale costs you more." />
        <div className="in"><canvas role="img" aria-label="Bars of light fading out, with new ones taking their place when more ads are made" /><div className="key"><div className="seg" role="group" aria-label="Ads a month"><button aria-pressed="true" data-n="8">8 ads a month</button><button aria-pressed="false" data-n="60">60 ads a month</button></div><span>Each bar is one ad. This is a drawing, not client data.</span></div></div></section>
      <section id="founder" className="dark"><div className="in"><div><h2>Harshit, on why good ads never get made</h2><p>Too many opinions, too much polishing. He runs Growster, and he has 22 seconds for you.</p></div><div className="film"><video src="/site/a/founder.mp4" poster="/site/a/founder.jpg" preload="none" playsInline /><button className="btn big">Play with sound</button></div></div></section>
      <section id="work" className="frame"><Lead h="Made this way" p="Every one of these was built to be tested, not framed." /><Strips id="made" items={[['Snitch', 'More than 1,500 videos so far.', 'snitch-gold'], ['Bella Vita', 'Street interviews that sell soap and perfume.', 'bella'], ['Cahoot', 'Comfy trousers, sold from an armchair.', 'cahoot'], ['Lucira', 'Diamonds, explained like a friend would.', 'lucira'], ['Libas', '30 films for one festive season.', 'libas'], ['Sawsee', 'Activewear, on an actual court.', 'sawsee'], ['Sober', 'A bottle, a bar and a good story.', 'sober']]} /></section>
      <section className="frame"><Lead h="What happens after you call" /><ol className="list">{HOW.map(([b, p]) => <li key={b}><b>{b}</b><p>{p}</p></li>)}</ol></section>
      <Quote />
      <Press />
      <section className="frame"><Lead h="Fair questions" /><div className="faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
      <section id="again" className="dark"><canvas className="sky" aria-hidden="true" /><div className="in"><h2>It all starts with one number</h2><a className="btn big" href="#volume">Pick your number</a></div></section>
    </Layout>
  )
}
