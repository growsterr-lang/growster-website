import Layout from '../../components/site/Layout'
import { Lead, Quote, Start, Strips } from '../../components/site/Parts'

const DID = [['Start from the data', 'Every brief came from the ad account: which openings held people, which looks sold, what had gone quiet.'], ['Build three sets, not one', 'Tops, bottoms and full looks. Each had its own cameraman, model and camera, all rolling together.'], ['Never repeat an idea', '33 ads shot in a day, and all 33 different.'], ['Send it back round', 'Each week’s results wrote the next week’s brief.']]

export default function Snitch() {
  return (
    <Layout title="How we shot 33 ads for Snitch in a day | Growster" desc="Snitch was wearing out its ads every week. Growster built a way to shoot 33 different ads in a day and has made more than 1,500 videos for them." path="/casestudies/snitch" script="snitch">
      <section className="casehero dark"><canvas data-src="snitch-check" aria-hidden="true" /><div><h1>33 ads shot before dinner</h1><p>Snitch spends more on ads than almost any menswear brand in India. They were running out of ads faster than anyone could make them.</p></div></section>
      <section className="frame"><Lead h="The ads were wearing out" p="People had seen them eight times and more. Each week the good ones stopped working, and there was nothing behind them." /><ol className="list">{DID.map(([b, p]) => <li key={b}><b>{b}</b><p>{p}</p></li>)}</ol></section>
      <section className="dark" style={{ padding: 'clamp(90px,15vh,180px) 0' }}><div className="big3"><p><b>33</b><span>different ads in a single shoot day</span></p><p><b>100</b><span>new ads and more, every month</span></p><p><b>1,500</b><span>videos made together so far, and counting</span></p></div></section>
      <section id="work" className="frame"><Lead h="Some of them" p="Each app install also cost them less than it ever had." /><Strips id="snitches" items={[['First impressions', 'One room, three shirts and a pair of headphones.', 'snitch'], ['Golden hour', 'A sale ad that doesn’t look like one.', 'snitch-gold'], ['In the store', 'Knitwear, straight off the rail.', 'snitch-check'], ['Plain wall, loud shirts', 'No set at all. Just fit.', 'snitch-studio'], ['Repeat after me', 'A pep talk in a changing room.', 'snitch-store']]} /></section>
      <Quote />
      <Start source="Snitch case study" h="Want a day like that?" />
    </Layout>
  )
}
