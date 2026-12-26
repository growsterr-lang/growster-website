import { useCallback, useEffect, useRef, useState } from 'react'
import { MARK_BOX, MARK_CIRCLE, MARK_HAMSTER, MARK_LETTERS } from '../../lib/growsterMark'
import { BAR, makeCourse, newRun, points, press, speedAt, step, type Run } from '../../lib/lightRun'
import s from './LightRun.module.css'

// Day, dusk, night, dawn. Colours run from the warm foot of a bar to its fading top.
const LIGHT = [['#ff9a94', '#e0408f', '#7650e0', '#1d4fd8', '#0b1a6e'], ['#d65c98', '#a83f9e', '#6a3cc4', '#3435a8', '#141a5c'], ['#7f8cff', '#4a52d8', '#2f35a8', '#1d2272', '#0d1140'], ['#ffd2a0', '#ff9478', '#e0609a', '#8a4fb8', '#3b2a6e']].map(l => l.map(c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16))))
const PHASE = 5200; const HIGH = 500; const WIDE = 580
const LOST: Record<string, string[]> = { fell: ['He found the gap.', 'Down he goes.', 'Mind the dark bits.'], bonk: ['Nose first.', 'That one was taller than it looked.', 'Bonk.'] }
const read = (k: string) => { try { return Number(localStorage.getItem(k)) || 0 } catch { return 0 } }
const keep = (k: string, v: number) => { try { localStorage.setItem(k, String(v)) } catch { /* not remembered */ } }

export default function LightRun({ lost }: { lost: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null); const run = useRef<Run | null>(null); const hold = useRef(false); const going = useRef(false)
  const [state, setState] = useState<'ready' | 'on' | 'over'>('ready'); const [score, setScore] = useState(0); const [end, setEnd] = useState({ line: '', points: 0, seeds: 0, best: false }); const [best, setBest] = useState({ today: 0, ever: 0 }); const [copied, setCopied] = useState(false)
  const day = useRef(''); const course = useRef<ReturnType<typeof makeCourse> | null>(null); const endedAt = useRef(0)

  const start = useCallback(() => { const now = new Date().toLocaleDateString('en-CA'); if (now !== day.current) { day.current = now; course.current = makeCourse(now); setBest(b => ({ ...b, today: read(`light-run-${now}`) })) } run.current = newRun(course.current!); going.current = true; setScore(0); setCopied(false); setState('on') }, [])
  const down = useCallback(() => { hold.current = true; if (going.current) { if (run.current) press(run.current) } else if (Date.now() - endedAt.current > 450) start() }, [start])

  useEffect(() => {
    day.current = new Date().toLocaleDateString('en-CA'); course.current = makeCourse(day.current); run.current = newRun(course.current); setBest({ today: read(`light-run-${day.current}`), ever: read('light-run-best') })
    const el = canvas.current!; const g = el.getContext('2d')!; const ham = new Path2D(MARK_HAMSTER); const strip = document.createElement('canvas'); strip.width = 1; strip.height = 340; const sg = strip.getContext('2d')!
    let id = 0; let last = 0; let left = 0; let shown = -1; let idle = 0; const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const key = (e: KeyboardEvent) => { if (!['Space', 'ArrowUp', 'KeyW'].includes(e.code) || (e.target as HTMLElement).closest?.('a, button')) return; e.preventDefault(); if (!e.repeat) down() }
    const up = () => { hold.current = false }; const away = () => { hold.current = false; last = 0 }
    window.addEventListener('keydown', key); window.addEventListener('keyup', up); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); window.addEventListener('blur', away)
    const finish = (r: Run) => {
      going.current = false; endedAt.current = Date.now(); const n = points(r); const k = `light-run-${course.current!.day}`; const today = read(k); const ever = read('light-run-best')
      if (n > today) keep(k, n); if (n > ever) keep('light-run-best', n)
      setEnd({ line: LOST[r.dead!][n % 3], points: n, seeds: r.seeds, best: n > today && today > 0 }); setBest({ today: Math.max(n, today), ever: Math.max(n, ever) }); setScore(n); setState('over')
    }
    const draw = (time: number) => {
      id = requestAnimationFrame(draw); const dt = last ? Math.min(0.05, (time - last) / 1000) : 0; last = time
      const r = run.current!; const c = course.current!
      if (going.current) { left += dt; while (left > 1 / 120) { step(r, c, 1 / 120, hold.current); left -= 1 / 120 } const n = points(r); if (n !== shown && !r.dead) { shown = n; setScore(n) } if (r.dead && r.h < -90) finish(r) } else if (!r.dead && !still) idle += dt
      const dpr = Math.min(2, devicePixelRatio || 1); const cw = el.clientWidth, ch = el.clientHeight; if (el.width !== Math.round(cw * dpr) || el.height !== Math.round(ch * dpr)) { el.width = Math.round(cw * dpr); el.height = Math.round(ch * dpr) }
      const k = Math.min(ch / HIGH, cw / WIDE) * dpr; const W = el.width / k, full = el.height / k; const H = full - 60 - Math.max(0, full - HIGH) * 0.42; const foot = full - H; const hx = W * (W < 760 ? 0.22 : 0.28); const cam = r.x - hx
      g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, W, full)
      const p = (r.x / PHASE) % 4; const a = LIGHT[Math.floor(p)], b = LIGHT[(Math.floor(p) + 1) % 4]; const t = Math.max(0, ((p % 1) - 0.7) / 0.3); const mix = (i: number, o = 1) => `rgba(${a[i].map((v, j) => Math.round(v + (b[i][j] - v) * t)).join(',')},${o})`
      sg.clearRect(0, 0, 1, 340); const lg = sg.createLinearGradient(0, 0, 0, 340); lg.addColorStop(0, mix(4)); lg.addColorStop(0.22, mix(3)); lg.addColorStop(0.42, mix(2)); lg.addColorStop(0.64, mix(1)); lg.addColorStop(1, mix(0)); sg.fillStyle = lg; sg.fillRect(0, 0, 1, 340)
      // A slower, fainter row behind gives depth
      const far = cam * 0.35; g.globalAlpha = 0.13; for (let i = Math.floor(far / 90) - 1; i * 90 - far < W; i++) { const h = 130 + 110 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.61)); g.drawImage(strip, 0, 0, 1, 340, i * 90 - far, H - h - 40, 90.5, h + 40 + foot) } g.globalAlpha = 1
      const first = Math.floor(cam / BAR) - 1
      for (let i = first; i * BAR - cam < W; i++) {
        const h = c.top(i); const x = i * BAR - cam; if (h > 0) {
          const near = Math.abs(i * BAR + BAR / 2 - r.x) < BAR / 2 && r.onBar; const dip = near ? 5 * Math.exp(-r.landed * 9) : 0; const y = H - h + dip
          g.drawImage(strip, 0, 0, 1, 340, x, y, BAR + 0.6, Math.max(260, foot + 150)); if (h + foot > Math.max(260, foot + 150)) { g.fillStyle = mix(0); g.fillRect(x, y + Math.max(260, foot + 150) - 1, BAR + 0.6, h) }
          const edge = g.createLinearGradient(x, 0, x + BAR, 0); edge.addColorStop(0.45, 'rgba(5,5,8,0)'); edge.addColorStop(1, 'rgba(5,5,8,0.36)'); g.fillStyle = edge; g.fillRect(x, y, BAR + 0.6, h + foot + 10)
          g.fillStyle = near ? 'rgba(255,255,255,0.95)' : mix(3); g.fillRect(x, y, BAR + 0.6, 2.5)
        }
        c.seeds(i).forEach((q, n) => { if (r.got.has(`${i}.${n}`)) return; const bob = still ? 0 : Math.sin(time / 300 + i) * 3; g.save(); g.translate(q.x - cam, H - q.h - 14 + bob); g.rotate(0.5); g.fillStyle = '#ffe2b8'; g.beginPath(); g.moveTo(0, -10); g.bezierCurveTo(8, -3, 7, 8, 0, 9); g.bezierCurveTo(-7, 8, -8, -3, 0, -10); g.fill(); g.strokeStyle = 'rgba(70,40,20,0.55)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(0, -5); g.lineTo(0, 5); g.stroke(); g.restore() })
      }
      const trot = r.onBar && (going.current || !still) ? Math.sin((going.current ? r.x / 13 : idle * 3)) : 0; const land = r.onBar ? Math.exp(-r.landed * 12) : 0
      g.save(); g.translate(hx, H - r.h - Math.abs(trot) * (going.current ? 4 : 1.2)); g.rotate(r.dead ? (r.dead === 'bonk' ? -1 : 0.5) * Math.min(2.4, Math.abs(r.v) / 420) : r.onBar ? trot * 0.05 : Math.max(-0.38, Math.min(0.42, -r.v / 1500))); g.scale(1 + land * 0.14, 1 - land * 0.2); g.scale(0.82, 0.82); g.translate(-202.5, -119); g.fillStyle = '#fff'; g.fill(ham); g.restore()
    }
    id = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(id); window.removeEventListener('keydown', key); window.removeEventListener('keyup', up); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); window.removeEventListener('blur', away) }
  }, [down])

  const share = async () => { const text = `Light Run, ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}: I got ${end.points}. Same course for everyone today. growster.in/lost`; try { await navigator.clipboard.writeText(text); setCopied(true) } catch { /* copying is blocked */ } }
  return (
    <main className={s.page}>
      <header className={s.bar}><a href="/" aria-label="Back to Growster"><svg viewBox={MARK_BOX} aria-hidden="true"><path d={MARK_LETTERS} fill="#fff" /><path d={MARK_CIRCLE} fill="#fff" /><path d={MARK_HAMSTER} fill="#050508" /></svg></a><p>{best.ever > 0 && <>Best today <b>{best.today}</b><span>Best ever <b>{best.ever}</b></span></>}</p></header>
      <div className={s.game} onPointerDown={e => { if ((e.target as HTMLElement).closest('a, button')) return; e.preventDefault(); down() }}>
        <canvas ref={canvas} role="img" aria-label="A hamster running along bars of light" />
        {state === 'on' && <strong className={s.score} aria-hidden="true">{score}</strong>}
        {state === 'ready' && <div className={s.words}>{lost && <p>There’s no page at this address</p>}<h1>{lost ? 'He’s lost too' : 'Light Run'}</h1><p>Help him cross today’s bars. Hold to jump further.</p><div><button onClick={start}>Run</button><a href="/">Back home</a></div><small><span>Press space, or this button, to start</span><span>Tap anywhere to start</span></small></div>}
        {state === 'over' && <div className={s.words} role="status"><p>{end.line}{end.best ? ' And your best today.' : ''}</p><h1>{end.points}</h1><p>{end.seeds ? `${end.seeds} seed${end.seeds === 1 ? '' : 's'}, five points each. ` : ''}Everyone gets the same bars until midnight.</p><div><button onClick={start}>Again</button><button onClick={share}>{copied ? 'Copied' : 'Copy my score'}</button><a href="/">Back home</a></div></div>}
      </div>
    </main>
  )
}
