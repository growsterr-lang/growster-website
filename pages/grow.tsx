import Layout from '../components/site/Layout'
import { Films, Lead, Press, Quote, Team } from '../components/site/Parts'

const PICKS = [['Performance ads', 'snitch-gold'], ['Brand films', 'virgio-red'], ['Paid media', 'gomechanic'], ['Social media', 'sawsee']]
const NEXT = [['We call within a day', 'A real person, not a bot.'], ['We talk for 30 minutes', 'What you sell, who buys it, and what’s getting in the way.'], ['You get a plain plan', 'What we’d make, what it costs and what we’d expect. If we’re not right for you, we’ll say so.'], ['We start', 'No lock-in contract. You stay because it works.']]

export default function Grow() {
  return (
    <Layout title="Start a project | Growster" desc="Tell Growster what you need: performance ads, brand films, paid media or social. Three quick questions and we call you within a day." path="/grow" script="grow" lean>
      <section className="ask" id="project"><canvas aria-hidden="true" /><form noValidate data-source="Start a project">
        <div className="step on"><h1>What can we take off your plate?</h1><p className="sub">Pick one, or all four. The same team does everything.</p>
          <div className="picks">{PICKS.map(([n, s]) => <label key={n}><canvas data-src={s} aria-hidden="true" /><input className="sr" type="checkbox" name="service" value={n} /><span>{n}</span></label>)}</div>
          <p className="err" role="alert" /><div className="row" style={{ marginTop: 6 }}><button type="button" className="btn big" data-next data-pick="Pick at least one. You can change it on the call.">Continue</button></div></div>
        <div className="step"><h2>What’s the brand?</h2>
          <div className="field"><label htmlFor="g-brand">Brand or website</label><input id="g-brand" name="brand" type="text" autoComplete="organization" placeholder="yourbrand.com" data-need="Tell us the brand so we can look at it first." /></div>
          <div className="field"><span id="g-s">Monthly marketing budget</span><div className="chips" role="radiogroup" aria-labelledby="g-s">{['Under ₹5 lakh', '₹5 to 20 lakh', '₹20 to 50 lakh', 'Above ₹50 lakh', 'Not sure yet'].map(x => <label key={x}><input className="sr" type="radio" name="spend" value={x} /><span>{x}</span></label>)}</div></div>
          <p className="err" role="alert" /><div className="row"><button type="button" className="btn big" data-next>Continue</button><button type="button" className="back" data-back>Back</button></div></div>
        <div className="step"><h2>Who should we call?</h2>
          <div className="two-f"><div className="field"><label htmlFor="g-name">Your name</label><input id="g-name" name="name" type="text" autoComplete="name" data-need="We need a name to ask for." /></div><div className="field"><label htmlFor="g-phone">Phone number</label><input id="g-phone" name="phone" type="tel" autoComplete="tel" data-need="We need a number to call." /></div></div>
          <p className="err" role="alert" /><div className="row"><button className="btn big">Ask for a call</button><button type="button" className="back" data-back>Back</button></div></div>
        <div className="step done"><h2 tabIndex={-1}>Done. We’ll call you within a day.</h2><p className="sub">Meanwhile, have a look around. The work is better than this sentence.</p><div className="row"><a className="btn big" href="/work">See the work</a><a className="quiet" href="https://wa.link/qq521h">WhatsApp us</a></div></div>
        <input className="sr" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      </form></section>
      <section className="frame"><Lead h="What happens next" /><ol className="list">{NEXT.map(([b, p]) => <li key={b}><b>{b}</b><p>{p}</p></li>)}</ol></section>
      <Films h="The kind of thing we make" />
      <Quote />
      <Team />
      <Press />
      <section id="again" className="dark"><canvas className="sky" aria-hidden="true" /><div className="in"><h2>Three questions. That’s it.</h2><a className="btn big" href="#project">Start a project</a></div></section>
    </Layout>
  )
}
