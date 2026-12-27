import Head from 'next/head'
import { useEffect } from 'react'
import { MARK_BOX, MARK_CIRCLE, MARK_HAMSTER, MARK_LETTERS } from '../../lib/growsterMark'

const V = '5'
export const Logo = () => <svg viewBox={MARK_BOX} aria-hidden="true"><path d={MARK_LETTERS} fill="currentColor" /><path d={MARK_CIRCLE} fill="currentColor" /><path className="hole" d={MARK_HAMSTER} /></svg>

/** Head, header, footer and the page's script. `lean` drops the menu, for pages people reach from an ad. */
export default function Layout({ title, desc, path, script, lean, children }: { title: string; desc: string; path: string; script: string; lean?: boolean; children: React.ReactNode }) {
  // The scripts work on finished markup, so they load once React is done with it
  useEffect(() => { if (document.getElementById('page-js')) return; const s = document.createElement('script'); s.id = 'page-js'; s.type = 'module'; s.src = `/site/${script}.js?v=${V}`; document.body.appendChild(s) }, [script])
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={desc} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={title} /><meta property="og:description" content={desc} /><meta property="og:type" content="website" /><meta property="og:url" content={`https://www.growster.in${path}`} /><meta property="og:image" content="https://www.growster.in/site/a/og.jpg" /><meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href={`https://www.growster.in${path}`} />
        <link rel="icon" href="/Growster-Favicon.png" />
        <link rel="preload" href="/site/a/Geist.woff2" as="font" type="font/woff2" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href={`/site/style.css?v=${V}`} />
        {[script, 'light', 'common', ...(script === 'home' ? ['wall'] : ['grow', 'volume'].includes(script) ? ['steps'] : [])].map(n => <link key={n} rel="modulepreload" href={`/site/${n}.js?v=${V}`} />)}
      </Head>
      <div id="site" data-u={process.env.NEXT_PUBLIC_SUPABASE_URL} data-k={process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}>
        <header id="bar"><a href="/" className="logo" aria-label="Growster home"><Logo /></a>
          {lean ? <a className="btn" href="tel:+917017251443">Call us</a> : <><nav aria-label="Main"><a href="/work">Work</a><a href="/creative-volume">Ads every month</a><a href="/story">Our story</a></nav><a className="btn" href="/grow">Start a project</a></>}
        </header>
        <main id="top">{children}</main>
        <footer><div className="in"><a href="/" className="logo" aria-label="Growster home"><Logo /></a>
          <nav aria-label="More"><a href="/work">Work</a><a href="/creative-volume">Ads every month</a><a href="/story">Our story</a><a href="/grow">Start a project</a><a href="/vendors">Vendors</a><a href="/brandbook">Brand book</a></nav>
          <nav aria-label="Contact"><a href="mailto:work@growster.in">work@growster.in</a><a href="https://wa.link/qq521h">WhatsApp</a><a href="https://instagram.com/growster.in">Instagram</a></nav>
          <p>Growster is part of Grandir Vitae Pvt. Ltd.</p></div>
          <a id="ham" href="/lost" aria-label="Follow the hamster"><svg viewBox="173 65 59 55"><path d={MARK_HAMSTER} fill="currentColor" /></svg></a></footer>
      </div>
    </>
  )
}
