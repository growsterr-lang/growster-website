import Layout from '../components/site/Layout'
import { Films, Quote, Start } from '../components/site/Parts'

const BRANDS = [['Snitch', 'Menswear. More than 1,500 videos so far.', 'snitch'], ['Virgio', 'Films for cinemas and ads for phones. 30% less spent on each new customer.', 'virgio-red'], ['Bella Vita', 'Soap and perfume, tested on strangers in the street.', 'bella'], ['Libas', '30 films for one festive season.', 'libas'], ['Zouk', 'Bags. Revenue doubled with ads made for the phone.', 'zouk'], ['Rubans', 'Festive jewellery, close enough to touch.', 'rubans'], ['Lucira', 'Diamonds, explained like a friend would.', 'lucira'], ['GoMechanic', 'Car repair, explained so anyone gets it.', 'gomechanic'], ['Skyhigh India', 'We followed people out of a plane.', 'sky'], ['Amodira', 'Perfume, with the box in the plot.', 'amodira'], ['Sawsee', 'Activewear, on an actual court.', 'sawsee'], ['Sober', 'A bottle, a bar and a good story.', 'sober'], ['Cahoot', 'Comfy trousers, sold from an armchair.', 'cahoot']]

export default function Work() {
  return (
    <Layout title="Our work | Growster" desc="Ads and films by Growster for Snitch, Virgio, Bella Vita, Libas, Zouk, Rubans, Lucira, GoMechanic, Skyhigh India and more." path="/work" script="work">
      <section id="index" className="dark"><h1>Ads people didn’t skip</h1><p>Run down the list. Each name opens the glass.</p>
        <div className="names"><ul>{BRANDS.map(([b, p, src], i) => <li key={b}><button data-src={src} aria-pressed={i === 0}><b>{b}</b><small><span>{p}</span></small></button></li>)}</ul><div className="see"><canvas aria-hidden="true" /></div></div></section>
      <section className="frame"><div className="lead" style={{ marginBottom: 0 }}><h2>How we shot 33 ads for Snitch in a day</h2><p><a className="btn big ink" href="/casestudies/snitch">Read the Snitch story</a></p></div></section>
      <Films h="The big ones" />
      <Quote />
      <Start source="Work" h="Yours could go on this list" />
    </Layout>
  )
}
