import Head from 'next/head'
import Layout, { Logo } from '../components/site/Layout'
import { Lead } from '../components/site/Parts'
import { MARK_HAMSTER } from '../lib/growsterMark'

const D = '/brand/growster-'
const CORE: [string, string, string, string][] = [['Night', '#050508', 'The background', '#fff'], ['White', '#ffffff', 'The other one', '#0a0a0a'], ['Ink', '#0a0a0a', 'Words on white', '#fff'], ['Pink', '#ff0080', 'One small thing at a time', '#0a0a0a']]
const QUIET: [string, string, string][] = [['Text', '#4d4d4d', 'Longer reading on white'], ['Grey', '#6e6e6e', 'Small notes on white'], ['Line', '#e4e4e4', 'Hairlines on white'], ['Wash', '#f1f1f3', 'A quiet panel'], ['Light text', '#d4d4da', 'Longer reading on black'], ['Light grey', '#a9a9b4', 'Small notes on black'], ['Dark line', '#26262e', 'Hairlines on black'], ['Good', '#12a56a', 'App only. Done, paid'], ['Waiting', '#0050ff', 'App only. In progress'], ['Problem', '#c81e4a', 'App only. Late, failed']]
export const MOODS: [string, string, string[]][] = [['Day', 'day', ['#ff9a94', '#e0408f', '#7650e0', '#1d4fd8', '#0b1a6e']], ['Dawn', 'dawn', ['#ffd2a0', '#ff9478', '#e0609a', '#8a4fb8', '#3b2a6e']], ['Dusk', 'dusk', ['#d65c98', '#a83f9e', '#6a3cc4', '#3435a8', '#141a5c']], ['Night', 'night', ['#7f8cff', '#4a52d8', '#2f35a8', '#1d2272', '#0d1140']]]
const TYPE: [string, string, string][] = [['1,500', 'Biggest', 'Weight 200, spacing -0.065em, line height 0.9'], ['We make the ads', 'Headline', 'Weight 300, spacing -0.045em, line height 1.04'], ['Shot in a day, live by Friday', 'Subhead', 'Weight 400, spacing -0.03em, line height 1.2'], ['Body text looks like this. It’s easy to read and it never shouts. Money is written the Indian way, ₹1,00,000, and numbers line up in a list.', 'Body', 'Weight 400, 17 px, line height 1.55'], ['SAL/26-27/12/02', 'Codes', 'Geist Mono, for references and account numbers only']]
const SAY: [string, string][] = [['Elevate your brand with scalable creative solutions', 'We make 1,500 ads a month. Some of them could be yours.'], ['Submit', 'Send invoice'], ['Oops! Something went wrong!!', 'That didn’t send. Check your connection and try again.'], ['We are passionate storytellers', 'We thought it up on Monday and shot it on Thursday.'], ['Your request has been successfully processed', 'Got it. We’ll call you tomorrow.']]
const LAYOUT: [string, string][] = [['One idea to a screen', 'If you need the word “and” to describe it, it’s two screens.'], ['Lines, not boxes', 'A hairline between two things does the job of a box around each.'], ['Leave room', 'Empty space is what makes the big words big.'], ['Round corners, a little', '8 px on buttons and fields. 16 px on pictures.'], ['Phone first', 'Most people will meet it on one.'], ['Our own footage', 'It starts behind ribbed glass and clears when you reach it. No stock photos.']]
const DO = ['Let the light stand for something real', 'Use pink once, where it matters', 'Write in sentence case', 'Use a real number or no number', 'Leave the full stop on the logo']
const DONT = ['Put a gradient inside words or buttons', 'Add glows, blurs or drop shadows', 'Write labels in capitals', 'Use emoji', 'Type the logo out in a font']
const Copy = ({ v, children, ...p }: { v: string; children: React.ReactNode } & React.HTMLAttributes<HTMLButtonElement>) => <button type="button" data-copy={v} {...p}>{children}</button>

export default function BrandBook() {
  return (
    <Layout title="Brand book | Growster" desc="Growster’s logo, colours, type, light and voice, with everything you need to use them." path="/brandbook" script="brandbook">
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <Head><link rel="stylesheet" href="/site/brandbook.css?v=1" /></Head>
      <section id="book" className="dark"><canvas aria-hidden="true" /><div className="in"><h1>The Growster brand book</h1><p>Everything you need to make something that looks and sounds like us. Take what you like.</p>
        <div className="row"><a className="btn big" href={`${D}logos.zip`} download>Download the logos</a><button type="button" className="quiet asbtn" id="brief">Copy it all for an AI tool</button></div>
        <nav aria-label="In this book">{[['idea', 'The idea'], ['logo', 'Logo'], ['light', 'Light'], ['colour', 'Colour'], ['type', 'Type'], ['voice', 'Voice'], ['layout', 'Layout'], ['motion', 'Motion'], ['hamster', 'The hamster']].map(([k, l]) => <a key={k} href={`#${k}`}>{l}</a>)}</nav></div></section>

      <section id="idea" className="frame"><div className="say"><h2>Light, through ribbed glass</h2><p>Behind the glass is the work: real footage, real people, real numbers. Black and white hold everything still so the light can move.</p><p>If you remember one thing, make it this. The light always stands for something. A finished task, a month of ads, a year of the company. If it doesn’t mean anything, leave it out.</p></div></section>

      <section id="logo" className="frame flush"><Lead h="The logo" p="The word, the full stop, and a hamster cut out of the o. Whatever is behind shows through him." />
        <div className="marks"><div data-on="night"><Logo /><span><a href={`${D}logo-white.svg`} download>White SVG</a><a href={`${D}logo-white.png`} download>White PNG</a></span></div><div data-on="white"><Logo /><span><a href={`${D}logo-black.svg`} download>Black SVG</a><a href={`${D}logo-black.png`} download>Black PNG</a></span></div></div>
        <ul className="list"><li><b>Give it room</b><p>Keep the height of the o clear on every side.</p></li><li><b>Keep it readable</b><p>Never narrower than 96 px on a screen or 25 mm in print.</p></li><li><b>Leave it alone</b><p>White on black or black on white. No new colours, outlines, shadows or tilts, and never typed out in a font.</p></li><li><b>One capital</b><p>In a sentence it’s Growster. In a legal line it’s Grandir Vitae Pvt. Ltd.</p></li></ul></section>

      <section id="light" className="dark make"><canvas id="maker" role="img" aria-label="Ribs of light you can change" /><div className="in"><h2>Make your own light</h2><p>Ribs touch. They’re all one width, stand on the floor and fade out at the top. Move across them, pick a time of day, and take the picture with you.</p>
        <div className="tools"><div className="seg2" role="group" aria-label="Time of day">{MOODS.map(([l, k], i) => <button key={k} type="button" data-mood={k} aria-pressed={i === 0}>{l}</button>)}</div><label>Ribs<input id="ribs" type="range" min="12" max="90" defaultValue="44" /></label><button type="button" className="btn" id="mix">Shuffle</button><button type="button" className="btn" id="take">Save as a picture</button></div></div></section>

      <section id="colour" className="frame flush"><Lead h="Colour" p="Tap any colour to copy its code." />
        <div className="core">{CORE.map(([n, h, u, c]) => <Copy key={n} v={h} style={{ background: h, color: c }}><b>{n}</b><span>{h}</span><small>{u}</small></Copy>)}</div>
        <div className="scales">{MOODS.map(([n, k, l]) => <div key={k}><h3>{n}</h3><div>{l.map(h => <Copy key={h} v={h} aria-label={`Copy ${h}`} title={h} style={{ background: h }}><span>{h}</span></Copy>)}</div></div>)}</div>
        <ul className="quietc">{QUIET.map(([n, h, u]) => <li key={n}><Copy v={h}><i style={{ background: h }} /><b>{n}</b><span>{h}</span><small>{u}</small></Copy></li>)}</ul></section>

      <section id="type" className="frame flush"><Lead h="One typeface, and it’s Geist" p={<>It’s free. <a href="https://vercel.com/font" target="_blank" rel="noreferrer">Get Geist and Geist Mono</a>, or find it on Google Fonts.</>} />
        <ul className="types">{TYPE.map(([t, n, r], i) => <li key={n} data-t={i}><p>{t}</p><div><b>{n}</b><span>{r}</span></div></li>)}</ul></section>

      <section id="voice" className="dark frame dk"><Lead h="Say it like you’d say it" p="Plain, short and warm. Say what we do, then stop. A small joke is welcome. A slogan isn’t." />
        <ul className="list says">{SAY.map(([a, b]) => <li key={a}><s>{a}</s><b>{b}</b></li>)}</ul></section>

      <section id="layout" className="frame"><Lead h="Putting it together" /><ul className="list">{LAYOUT.map(([b, p]) => <li key={b}><b>{b}</b><p>{p}</p></li>)}</ul>
        <div className="bits"><h3>Buttons and fields</h3><div className="row"><button type="button" className="btn ink big">Send invoice</button><button type="button" className="btn line2 big">Cancel</button><label className="fld">Your name<input placeholder="Asha Rao" /></label></div></div></section>

      <section id="motion" className="dark frame dk"><Lead h="Things glide, then settle" p="Tap a lane to see it again." />
        <div className="lanes">{[['Small', '0.25 s', 250, 'Buttons, links, colour'], ['Medium', '0.6 s', 600, 'Words and pictures arriving'], ['Large', '1.2 s', 1200, 'Glass opening, whole scenes']].map(([n, d, ms, u]) => <button key={n as string} type="button" data-ms={ms}><span><b>{n}</b>{d}. {u}</span><i /></button>)}</div>
        <p className="ease">Same curve every time: <Copy v="cubic-bezier(.2, .8, .2, 1)">cubic-bezier(.2, .8, .2, 1)</Copy>. Ribs move one after another, never all at once. If someone has asked their device for less motion, nothing moves.</p></section>

      <section id="hamster" className="frame"><div className="hamrow"><button type="button" id="hambig" aria-label="Make the hamster run"><svg viewBox="173 65 59 55" aria-hidden="true"><path d={MARK_HAMSTER} fill="currentColor" /></svg></button><div className="say"><h2>And the hamster</h2><p>He’s pink, black or white. He runs left to right along the bottom, and shows up when something good happens. One at a time.</p><p>He never talks or wears a costume, and he stays off invoices.</p><div className="row"><a className="btn ink" href={`${D}hamster-pink.svg`} download>Pink SVG</a><a className="btn ink" href={`${D}hamster-black.svg`} download>Black SVG</a><a className="btn ink" href={`${D}hamster-white.svg`} download>White SVG</a></div></div></div></section>

      <section id="rules" className="frame flush"><div className="dos"><div><h2>Do</h2><ul>{DO.map(x => <li key={x}>{x}</li>)}</ul></div><div><h2>Don’t</h2><ul>{DONT.map(x => <li key={x}>{x}</li>)}</ul></div></div></section>

      <section id="last" className="dark"><canvas className="floor" aria-hidden="true" /><div className="in"><h2>Not sure? Ask us</h2><p>Working on something with our name on it? Send it over before it goes out.</p><div className="row"><a className="btn big" href="mailto:work@growster.in?subject=Brand%20question">Write to work@growster.in</a><a className="quiet" href="/brandbook.md">Read this as plain text</a></div></div></section>
      <p id="said" role="status" aria-live="polite" />
    </Layout>
  )
}
