// Light Run: the hamster runs along the tops of the light bars. Same course for everyone on the same day.
// Rules only, no drawing, so the course can be tested by a computer player.
export const BAR = 54
export type Seed = { x: number; h: number }
export type Course = { top: (i: number) => number; seeds: (i: number) => Seed[]; day: string }
export type Run = { x: number; h: number; v: number; onBar: boolean; held: number; coyote: number; want: number; jumped: boolean; seeds: number; got: Set<string>; dead: null | 'fell' | 'bonk'; landed: number }

export const speedAt = (x: number) => 270 + 360 * (1 - Math.exp(-x / 13000))
const G = 2000; const JUMP = 600; const HOLD = 0.2; const STEP = 16

const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return h >>> 0 }
const random = (a: number) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }

export function makeCourse(day: string): Course {
  const r = random(hash(`light-run-${day}`)); const tops: number[] = []; const seeds: Seed[][] = []
  const add = (h: number, s: Seed[] = []) => { tops.push(h); seeds.push(s) }
  let level = 110
  for (let i = 0; i < 14; i++) add(level + Math.round(r() * 10))
  const grow = () => {
    const x = tops.length * BAR; const v = speedAt(x); const hard = Math.min(1, x / 16000); const kind = r()
    if (kind < 0.5) { // a gap, never wider than a good jump at this speed
      const n = Math.max(1, Math.min(4, Math.floor((v * (0.3 + 0.24 * hard * r() + 0.1 * r())) / BAR))); const mid = (tops.length + n / 2) * BAR
      const seed = r() < 0.7 ? [{ x: mid, h: level + 92 }] : []
      for (let i = 0; i < n; i++) add(0, i === Math.floor(n / 2) ? seed : [])
      level = Math.max(60, Math.min(190, level + Math.round((r() - 0.55) * 70)))
    } else if (kind < 0.8) level = level > 150 ? level - 40 - Math.round(r() * 50) : level + 34 + Math.round(r() * (18 + 16 * hard)) // a wall to hop
    else level = Math.max(60, level - 30 - Math.round(r() * 40)) // a drop
    level = Math.max(60, Math.min(200, level))
    const run = Math.max(4, Math.ceil((v * (0.95 - 0.3 * hard)) / BAR)) + Math.floor(r() * 4); const treat = r() < 0.5 ? 1 + Math.floor(r() * (run - 2)) : -1
    for (let i = 0; i < run; i++) { const h = level + Math.round(r() * 10); add(h, i === treat ? [{ x: (tops.length + 0.5) * BAR, h: h + 34 }] : []) }
  }
  const need = (i: number) => { while (tops.length <= i) grow() }
  return { day, top: i => { if (i < 0) return 110; need(i); return tops[i] }, seeds: i => { if (i < 0) return []; need(i); return seeds[i] } }
}

export const newRun = (c: Course): Run => ({ x: BAR * 2, h: c.top(2), v: 0, onBar: true, held: 0, coyote: 0, want: 0, jumped: false, seeds: 0, got: new Set(), dead: null, landed: 9 })
export const press = (s: Run) => { s.want = 0.12 }
export const points = (s: Run) => Math.floor((s.x - BAR * 2) / 60) + s.seeds * 5

/** Moves the run forward by dt seconds. `hold` is whether the button is down. */
export function step(s: Run, c: Course, dt: number, hold: boolean) {
  const vx = speedAt(s.x); s.landed += dt; s.want = Math.max(0, s.want - dt)
  s.coyote = s.onBar ? 0.08 : Math.max(0, s.coyote - dt)
  if (s.want > 0 && s.coyote > 0 && !s.dead) { s.v = JUMP; s.onBar = false; s.coyote = 0; s.want = 0; s.held = HOLD; s.jumped = true }
  if (s.dead) { s.v -= G * dt; s.h += s.v * dt; if (s.dead === 'bonk') s.x -= 60 * dt; return }
  const nx = s.x + vx * dt; const ahead = c.top(Math.floor((nx + 12) / BAR))
  if (ahead > 0 && ahead > s.h + STEP) { s.dead = 'bonk'; s.v = 260; return }
  s.x = nx
  const under = Math.max(c.top(Math.floor((s.x - 8) / BAR)), c.top(Math.floor((s.x + 8) / BAR))) || -1e9
  if (s.onBar) { if (under > s.h || s.h - under <= STEP) s.h = under; else { s.onBar = false; s.v = 0 } }
  if (!s.onBar) {
    const lift = hold && s.held > 0 && s.v > 0; s.held = lift ? s.held - dt : 0
    s.v -= (lift ? G * 0.35 : G) * dt; s.h += s.v * dt
    if (s.v <= 0 && s.h <= under) { s.h = under; s.v = 0; s.onBar = true; s.landed = 0 }
  }
  const at = Math.floor(s.x / BAR)
  for (let i = at - 1; i <= at + 1; i++) c.seeds(i).forEach((q, k) => { const id = `${i}.${k}`; if (!s.got.has(id) && Math.abs(q.x - s.x) < 24 && Math.abs(q.h - (s.h + 18)) < 32) { s.got.add(id); s.seeds++ } })
  if (s.h < -80) s.dead = 'fell'
}
