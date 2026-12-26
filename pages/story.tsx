import Layout from '../components/site/Layout'
import { Lead, Press, Start, Team } from '../components/site/Parts'

const TALE: { y: string; h: string; p: string; img?: string }[] = [
  { y: '2019', h: 'It started with ₹300', p: 'That’s what Harshit had in his bank account. He didn’t ask his family for more, and nobody had invested. He started an agency anyway.' },
  { y: '2019', h: 'The name came from a machine', p: 'A random word generator picked Growster. A random logo maker drew this. The only thing that wasn’t random was the plan to care about the businesses he worked for.', img: 'first-logo.jpg' },
  { y: '2020', h: 'A hundred calls a day', p: 'Covid shut the shops and everyone needed a website. Harshit rang strangers all day and built up to 30 sites a month. The whole company was one person.' },
  { y: '2022', h: 'Then we sold kulchas', p: 'After 200 websites came Kulcha Bros, from Samir Kochhar and Cyrus Sahukar. We sold their food with comics and commentary. People showed up. So did a team.' },
  { y: '2024', h: 'We picked up cameras', p: 'RWDY, Vijay Deverakonda’s label, trusted us with what it said and what it sold. Making the films ourselves stopped being an extra. It became the point.' },
  { y: '2025', h: 'Snitch asked for a hundred', p: 'A hundred new ads, every month. So we worked out how to shoot 33 in a day. Zouk and Virgio came next.' },
  { y: '2026', h: 'Now it’s 1,500 a month', p: 'We made an ad for Indian cinemas in 72 hours. Our revenue doubled. And there’s a room full of people who’d rather be on set than in a meeting.' },
  { y: '2027', h: 'Next, twice that', p: 'We’re planning for 3,000 a month and a team of 200. Still written, shot and cut by people.' },
]
const BELIEVE = [['Good ideas need time', 'So we plan early. Pressure makes fast work, and rarely good work.'], ['Nobody can promise you a result', 'We can promise to keep testing until something works, and to tell you when it doesn’t.'], ['People can tell', 'When nobody cared about an ad, it shows. We write and act ours ourselves.'], ['Be kind or be gone', 'That goes for us, and for the people we work with.']]

export default function Story() {
  return (
    <Layout title="Our story | Growster" desc="Growster started in 2019 with ₹300, a name from a random word generator and a hundred cold calls a day. Now we make 1,500 ads a month." path="/story" script="story">
      <section id="tale"><div className="stick"><canvas role="img" aria-label="One bar of light growing into hundreds as the years pass" /><p className="yr" aria-hidden="true">2019</p>
        <ol>{TALE.map((t, i) => <li key={t.h} data-y={t.y}>{i ? <h2>{t.h}</h2> : <h1>{t.h}</h1>}<p>{t.p}</p>{t.img && /* eslint-disable-next-line @next/next/no-img-element */ <img src={`/site/a/${t.img}`} alt="Growster’s first logo, a globe in a hexagon" />}</li>)}</ol></div></section>
      <section id="man" className="frame"><div className="in"><canvas data-src="t_harshit.jpg" role="img" aria-label="Harshit Arora" /><div><h2>His first job, and his only one</h2><p>Harshit went to boarding school at nine and studied journalism at Amity. Nobody taught him marketing. He learned it on real clients, one call at a time.</p><p>He’s training for a marathon. It’s a similar sort of idea.</p></div></div></section>
      <section className="frame" style={{ paddingTop: 0 }}><Lead h="What we’ve learned so far" /><ul className="list">{BELIEVE.map(([b, p]) => <li key={b}><b>{b}</b><p>{p}</p></li>)}</ul></section>
      <Team />
      <Press />
      <Start source="Our story" h="You could be the next chapter" />
    </Layout>
  )
}
