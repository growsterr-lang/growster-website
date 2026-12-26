import { useEffect, useState, type FormEvent, type HTMLAttributes, type ReactNode } from 'react'
import Head from 'next/head'
import { MARK_BOX, MARK_CIRCLE, MARK_HAMSTER, MARK_LETTERS } from '../lib/growsterMark'
import s from '../styles/vendors.module.css'

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL as string
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string
const rpc = (name: string, body: unknown) => fetch(`${URL_}/rest/v1/rpc/${name}`, { method: 'POST', headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })

type Sent = { id: string; invoice_number: string | null; amount: number; description: string | null; status: string; review_note: string | null; submitted_at: string }
const EMPTY = { amount: '', brand: '', shoot_date: '', description: '', invoice_number: '', invoice_link: '', po_reference: '', name: '', contact_name: '', contact_email: '', contact_phone: '', gst_number: '', pan_number: '', bank_account_name: '', bank_account_number: '', again: '', bank_ifsc: '' }
type Form = typeof EMPTY
type K = keyof Form
// Bank account numbers are never kept on the device
const KEEP: K[] = ['name', 'contact_name', 'contact_email', 'contact_phone', 'gst_number', 'pan_number', 'bank_account_name', 'bank_ifsc']
const STORE = 'growster-vendor'
const digits = (v: string) => v.replace(/[^\d.]/g, '').replace(/(\..*)\./g, '$1')
const money = (v: string | number) => { const [a, b] = String(v).split('.'); return a ? `${Number(a).toLocaleString('en-IN')}${b !== undefined ? `.${b.slice(0, 2)}` : ''}` : '' }
const link = (v: string) => { const t = v.trim(); return t && !/^https?:\/\//i.test(t) ? `https://${t}` : t }
const plain = (v: string) => v.replace(/[\s-]/g, '').toUpperCase()

const RULES: Partial<Record<K, (f: Form) => string>> = {
  amount: f => (Number(f.amount) > 0 ? '' : 'Enter the invoice total.'),
  brand: f => (f.brand.trim() ? '' : 'Tell us which brand this was for.'),
  shoot_date: f => (/^20\d\d-\d\d-\d\d$/.test(f.shoot_date) ? '' : 'Choose the day of the shoot.'),
  invoice_link: f => { try { const u = new URL(link(f.invoice_link)); return u.hostname.includes('.') ? '' : 'Paste the full link.' } catch { return 'Paste a link to the invoice file.' } },
  name: f => (f.name.trim() ? '' : 'Enter your name or your company’s name.'),
  contact_email: f => (/^\S+@\S+\.\S{2,}$/.test(f.contact_email.trim()) ? '' : 'Enter an email we can write to.'),
  gst_number: f => (!f.gst_number || /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/.test(plain(f.gst_number)) ? '' : 'A GSTIN has 15 characters, like 09ABCDE1234F1Z5.'),
  pan_number: f => (!f.pan_number || /^[A-Z]{5}\d{4}[A-Z]$/.test(plain(f.pan_number)) ? '' : 'A PAN has 10 characters, like ABCDE1234F.'),
  bank_account_number: f => (/^\d{6,18}$/.test(plain(f.bank_account_number)) ? '' : 'Enter the account number, digits only.'),
  again: f => (!!f.again && plain(f.again) === plain(f.bank_account_number) ? '' : 'The two account numbers don’t match.'),
  bank_ifsc: f => (/^[A-Z]{4}0[A-Z\d]{6}$/.test(plain(f.bank_ifsc)) ? '' : 'An IFSC has 11 characters, and the fifth is a zero.'),
}
const shot = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
const STEP: Record<string, number> = { submitted: 1, under_review: 1, approved: 2, paid: 3 }
const SAYS: Record<string, string> = { submitted: 'Received', under_review: 'Being checked', approved: 'Approved, payment scheduled', paid: 'Paid', rejected: 'Sent back' }

export default function VendorsPage() {
  const [f, setF] = useState<Form>(EMPTY); const [seen, setSeen] = useState<K[]>([]); const [keep, setKeep] = useState(true); const [known, setKnown] = useState(false)
  const [tab, setTab] = useState<'send' | 'check'>('send'); const [busy, setBusy] = useState(false); const [error, setError] = useState(''); const [done, setDone] = useState<{ amount: string; email: string } | null>(null)
  const [email, setEmail] = useState(''); const [list, setList] = useState<Sent[] | null>(null); const [note, setNote] = useState('')

  useEffect(() => {
    try { const v = JSON.parse(localStorage.getItem(STORE) || 'null'); if (v && typeof v === 'object') { const got = Object.fromEntries(KEEP.filter(k => typeof v[k] === 'string').map(k => [k, v[k]])); setF(x => ({ ...x, ...got })); setEmail(v.contact_email || ''); setKnown(!!v.name) } } catch { /* starts empty */ }
    if (window.location.hash === '#status') setTab('check')
  }, [])
  const wrong = (k: K) => RULES[k]?.(f) || ''
  const set = (k: K, v: string) => { setF(x => ({ ...x, [k]: v })); setError('') }

  const send = async (e: FormEvent) => {
    e.preventDefault(); if (busy) return
    const bad = (Object.keys(RULES) as K[]).filter(k => wrong(k))
    if (bad.length) { setSeen(Object.keys(RULES) as K[]); setError('Some details need another look. They’re marked above.'); document.getElementById(bad[0])?.focus(); return }
    setBusy(true); setError('')
    try {
      const { again, ...d } = f
      const res = await rpc('submit_vendor_invoice', { p: { ...d, brand: d.brand.trim(), description: [`${d.brand.trim()}, shot ${shot(d.shoot_date)}`, d.description.trim()].filter(Boolean).join('\n'), name: d.name.trim(), contact_email: d.contact_email.trim(), amount: d.amount, invoice_link: link(d.invoice_link), gst_number: plain(d.gst_number), pan_number: plain(d.pan_number), bank_account_number: plain(d.bank_account_number), bank_ifsc: plain(d.bank_ifsc) } })
      if (!res.ok) { const m = (await res.json().catch(() => null))?.message; setError(m && /^Invalid /.test(m) ? `${m}. Check it and try again.` : 'Your invoice didn’t go through. Try again, or write to accounts@growster.in.'); return }
      try { if (keep) localStorage.setItem(STORE, JSON.stringify(Object.fromEntries(KEEP.map(k => [k, f[k]])))); else localStorage.removeItem(STORE) } catch { /* not remembered */ }
      setDone({ amount: f.amount, email: f.contact_email.trim() }); setEmail(f.contact_email.trim()); setKnown(keep); setSeen([])
      setF(x => ({ ...x, amount: '', brand: '', shoot_date: '', description: '', invoice_number: '', invoice_link: '', po_reference: '', bank_account_number: '', again: '' })); window.scrollTo({ top: 0 })
    } catch { setError('You seem to be offline. Your details are still here, so try again in a moment.') } finally { setBusy(false) }
  }
  const look = async (e?: FormEvent) => {
    e?.preventDefault(); if (!email.trim()) return; setBusy(true); setNote(''); setList(null)
    try { const r = await rpc('vendor_submission_status', { p_email: email.trim() }); const l = r.ok ? await r.json() : null; if (!Array.isArray(l)) setNote('We couldn’t check just now. Try again in a moment.'); else if (!l.length) setNote('No invoices from that email. Try the one you used when you sent it.'); else setList(l) } catch { setNote('You seem to be offline. Try again in a moment.') } finally { setBusy(false) }
  }
  const forget = () => { try { localStorage.removeItem(STORE) } catch { /* nothing stored */ } setF(EMPTY); setKnown(false); setEmail('') }

  const field = (k: K, label: ReactNode, o: HTMLAttributes<HTMLInputElement> & { placeholder?: string; type?: string; autoComplete?: string; hint?: string; good?: string; cls?: string; show?: (v: string) => string; read?: (v: string) => string } = {}) => {
    const { hint, good, cls = '', show, read, ...rest } = o; const bad = seen.includes(k) ? wrong(k) : ''; const ok = good && f[k] && !wrong(k)
    return <div className={`${s.field} ${cls}`}><label htmlFor={k}>{label}</label><input {...rest} id={k} value={show ? show(f[k]) : f[k]} aria-invalid={!!bad} aria-describedby={bad || hint || ok ? `${k}-h` : undefined} onChange={e => set(k, read ? read(e.target.value) : e.target.value)} onBlur={() => { if (f[k]) setSeen(l => (l.includes(k) ? l : [...l, k])) }} />{(bad || ok || hint) && <small id={`${k}-h`} data-tone={bad ? 'bad' : ok ? 'good' : undefined}>{bad || (ok ? good : hint)}</small>}</div>
  }
  const opt = (t: string) => <>{t} <i>(optional)</i></>

  return (
    <div className={s.page}>
      <Head><title>Send an invoice | Growster</title><meta name="viewport" content="width=device-width, initial-scale=1" /><meta name="description" content="Vendors: send your invoice to Growster and check when it will be paid." /><link rel="icon" href="/favicon.svg" /><style>{'body{margin:0}'}</style></Head>
      <header className={s.top}><div className={s.in}>
        <div className={s.bar}><a href="/" aria-label="Growster home"><svg viewBox={MARK_BOX} aria-hidden="true"><path d={MARK_LETTERS} fill="#fff" /><path d={MARK_CIRCLE} fill="#fff" /><path d={MARK_HAMSTER} fill="#050508" /></svg></a><a href="mailto:accounts@growster.in">accounts@growster.in</a></div>
        <div className={s.hero}><h1>{known && f.contact_name ? `Welcome back, ${f.contact_name.split(' ')[0]}` : 'Get paid by Growster'}</h1><p>Send your invoice here and follow it until the money reaches you.</p></div>
      </div></header>
      <div className={s.tabs} role="tablist">{([['send', 'Send an invoice'], ['check', 'Check a payment']] as const).map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => { setTab(k); setDone(null); if (k === 'check' && email && !list) look() }}>{l}</button>)}</div>

      {tab === 'send' && done && <div className={s.done} role="status"><h2>₹{money(done.amount)} is with us</h2><p>We’ll check it and email {done.email} when it’s paid. You can follow it here any time.</p><div><button className={s.main} onClick={() => { setTab('check'); setDone(null); look() }}>Follow this payment</button><button className={s.plain} onClick={() => setDone(null)}>Send another</button></div></div>}

      {tab === 'send' && !done && <form className={s.split} onSubmit={send} noValidate>
        <div className={s.form}>
          <section><h2>The invoice</h2><div className={s.grid}>
            <div className={`${s.field} ${s.amount} ${s.wide}`}><label htmlFor="amount">Total, including GST</label><div><span aria-hidden="true">₹</span><input id="amount" inputMode="decimal" autoComplete="off" value={money(f.amount)} placeholder="0" aria-invalid={seen.includes('amount') && !!wrong('amount')} onChange={e => set('amount', digits(e.target.value))} /></div>{seen.includes('amount') && wrong('amount') && <small data-tone="bad">{wrong('amount')}</small>}</div>
            {field('brand', 'Brand you shot with', { placeholder: 'The Growster client’s name', autoComplete: 'off' })}{field('shoot_date', 'Shoot date', { type: 'date', hint: 'If it ran over several days, choose the first.' })}
            {field('description', opt('What you did'), { placeholder: 'Camera hire, two days', cls: s.wide })}
            {field('invoice_link', 'Link to the invoice', { placeholder: 'Google Drive or Dropbox link', cls: s.wide, hint: 'Set the file so anyone with the link can view it.' })}
            {field('invoice_number', opt('Invoice number'))}{field('po_reference', opt('PO number'))}
          </div></section>
          <section><h2>You</h2><div className={s.grid}>
            {field('name', 'Your name or company', { autoComplete: 'organization' })}{field('contact_name', opt('Contact person'), { autoComplete: 'name' })}
            {field('contact_email', 'Email', { type: 'email', autoComplete: 'email', hint: 'We write here when you’re paid.' })}{field('contact_phone', opt('Phone'), { type: 'tel', autoComplete: 'tel' })}
            {field('gst_number', opt('GSTIN'), { cls: s.mono, read: v => v.toUpperCase(), good: 'Looks right.' })}{field('pan_number', opt('PAN'), { cls: s.mono, read: v => v.toUpperCase(), good: 'Looks right.' })}
          </div></section>
          <section><h2>Where to pay you</h2><div className={s.grid}>
            {field('bank_account_name', opt('Name on the account'), { cls: s.wide })}
            {field('bank_account_number', 'Account number', { cls: s.mono, inputMode: 'numeric', autoComplete: 'off', read: v => v.replace(/\D/g, '') })}
            {field('again', 'Account number again', { cls: s.mono, inputMode: 'numeric', autoComplete: 'off', read: v => v.replace(/\D/g, ''), good: 'They match.', onPaste: e => e.preventDefault(), hint: 'Type it, so a slip gets caught.' })}
            {field('bank_ifsc', 'IFSC', { cls: s.mono, autoComplete: 'off', read: v => v.toUpperCase(), good: 'Looks right.' })}
          </div><label className={s.check}><input type="checkbox" checked={keep} onChange={e => setKeep(e.target.checked)} /><span>Remember my details on this device for next time. Your account number is never saved.</span></label></section>
          <div className={s.send}>{error && <p className={s.bad} role="alert">{error}</p>}<button className={s.main} disabled={busy}>{busy ? 'Sending' : Number(f.amount) ? `Send invoice for ₹${money(f.amount)}` : 'Send invoice'}</button>{known && <button type="button" className={s.plain} onClick={forget}>Not you? Clear details</button>}</div>
        </div>
        <aside className={s.side}><div><p>You’re sending</p><strong>₹{money(f.amount) || '0'}</strong><dl><div><dt>From</dt><dd>{f.name || 'You'}</dd></div><div><dt>To</dt><dd>Grandir Vitae Pvt. Ltd. (Growster)</dd></div>{f.brand && <div><dt>For</dt><dd>{f.brand}{f.shoot_date ? `, ${shot(f.shoot_date)}` : ''}</dd></div>}{f.invoice_number && <div><dt>Invoice</dt><dd>{f.invoice_number}</dd></div>}{f.bank_account_number.length > 3 && <div><dt>Paid into</dt><dd>Account ending {f.bank_account_number.slice(-4)}</dd></div>}</dl><ol><li>You send the invoice</li><li>We check it</li><li>We pay you and send an email</li></ol></div></aside>
      </form>}

      {tab === 'check' && <div className={s.look}><form onSubmit={look}><div className={s.field}><label htmlFor="look">The email you used</label><input id="look" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} required /></div><button className={s.main} disabled={busy}>{busy ? 'Checking' : 'Check'}</button></form>
        {note && <p className={s.empty} role="status">{note}</p>}
        {list && <ul>{list.map(x => <li key={x.id}><b>₹{money(x.amount)}</b><span>{SAYS[x.status] || x.status}</span><p>{[(x.description || '').split('\n')[0], x.invoice_number].filter(Boolean).join(', ') || 'Invoice'}</p><p>Sent {new Date(x.submitted_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>{x.status === 'rejected' ? <p className={s.note}>{x.review_note || 'We couldn’t accept this one. Write to accounts@growster.in and we’ll sort it out.'}</p> : <div className={s.track}>{['Received', 'Approved', 'Paid'].map((t, i) => <i key={t} data-on={(STEP[x.status] || 0) > i} />)}{['Received', 'Approved', 'Paid'].map((t, i) => <span key={t} data-on={(STEP[x.status] || 0) > i}>{t}</span>)}</div>}</li>)}</ul>}
      </div>}
    </div>
  )
}
