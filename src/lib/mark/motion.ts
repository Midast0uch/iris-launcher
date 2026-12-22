// Copied from IRISVOICE/lib/mark by scripts/build_film_mark.mjs: change it there.
/** The IRIS mark: how it moves. Every movement returns the same particles, in the same order, in a new place. */
import {
  COUNT, LOOPS, START, TAU, clamp, curve, lerp, plan, smooth, stillFull, walk, type Particle, type Path, type Point,
} from './geometry'

/** One turn of the resting mark takes 28 seconds. All other rates are whole multiples of it. */
const TURN = TAU / 28
const headAt = (t: number) => START + t * TURN
const breathAt = (t: number) => 0.045 * Math.sin(t * TURN * 7)

/** One pulse each time the dot dips to the middle, once per loop. */
const beatAt = (p: number) => {
  p = ((p % 1) + 1) % 1
  return p > 0.88 ? smooth((p - 0.88) / 0.12) : Math.exp(-p * 4.2) * (1 - smooth(clamp((p - 0.6) / 0.28)))
}
/** The mark at rest. When the dot dips in, a pulse runs out: the particles swell, the shape stays. */
export function living(t: number): Particle[] {
  const loops = headAt(t) / (TAU / 8)
  return walk((f) => curve(headAt(t) - f * TAU, LOOPS + breathAt(t))).map(([x, y, r, age], i) => {
    const p = i ? beatAt(loops - 0.12 - (0.16 * (Math.hypot(x, y) - 0.41)) / 0.57) : 0
    return [x, y, r * (1 + 0.12 * p), age]
  })
}
/** At rest the dot changes slowly between white and colour, two loops each. */
export function restTint(t: number): number {
  const u = (((t * TURN) / (TAU / 8) / 4) % 1 + 1) % 1
  return smooth(clamp((u - 0.46) / 0.08)) * (1 - smooth(clamp((u - 0.94) / 0.06)))
}

/** Working: the mark presses itself together. */
export function working(t: number): Particle[] {
  const a = START + t * 0.3, high = 0.62 + 0.05 * Math.sin(t * 2.1)
  return walk((f) => { const p = curve(a - f * TAU, high); return [p[0] * 0.525, p[1] * 0.525] }, COUNT, { press: 1.35, dot: 1.5 })
}

const LETTERS = (() => {
  const arc = (x: number, y: number, rx: number, ry: number, a: number, b: number): Point[] =>
    Array.from({ length: 41 }, (_, i) => { const t = lerp(a, b, i / 40); return [x + rx * Math.cos(t), y + ry * Math.sin(t)] })
  const H = Math.PI / 2
  return [
    [[0, 0.5], [0, -0.5]],
    [[0.42, 0.5], [0.42, -0.5], ...arc(0.7, -0.235, 0.265, 0.265, -H, H), [0.49, 0.03]],
    [[0.75, 0.085], [1, 0.5]],
    [[1.42, 0.5], [1.42, -0.5]],
    [...arc(2.13, 0.235, 0.285, 0.265, Math.PI * 0.86, -H), ...arc(2.13, -0.265, 0.265, 0.235, H, Math.PI * 1.86).slice(1)],
  ] as Point[][]
})()
/** The name IRIS, oldest particles in the first letter. */
export function word(): Particle[] {
  const old = 0.5, step = 1.5, n = COUNT, grow = (u: number) => lerp(old, 1, u)
  const len = LETTERS.map((s) => s.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - s[i][0], p[1] - s[i][1]), 0))
  const all = len.reduce((a, b) => a + b)
  const need = (a: number, b: number) => (all / (step * (1 - old))) * Math.log(grow(b) / grow(a))
  let u = 0
  const parts = len.map((l) => { const a = u; u += l / all; return [a, u] as const })
  const size = need(0, 1) / (n - LETTERS.length)
  const count = parts.map(([a, b]) => Math.max(2, Math.round(need(a, b) / size) + 1))
  count[4] += n - count.reduce((a, b) => a + b)
  const out: Particle[] = []
  LETTERS.forEach((s, k) => {
    const [a, b] = parts[k], ga = grow(a), gb = grow(b)
    let j = 1, done = 0, seg = Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1])
    for (let i = 0; i < count[k]; i++) {
      const g = ga * (gb / ga) ** (i / (count[k] - 1)), d = ((g - old) / (1 - old) - a) * all
      while (j < s.length - 1 && done + seg < d) { done += seg; j++; seg = Math.hypot(s[j][0] - s[j - 1][0], s[j][1] - s[j - 1][1]) }
      const w = clamp(seg ? (d - done) / seg : 0)
      out.push([lerp(s[j - 1][0], s[j][0], w) - 1.21, lerp(s[j - 1][1], s[j][1], w), size * g, 0])
    }
  })
  return out.reverse().map(([x, y, r], i) => [x * 1.28, y * 1.28, r * 1.28 * (i ? 1 : 1.6), i / (n - 1)])
}

/** The pupil: dots on a ball that press flat into a ring. It lives only inside a change of shape. */
function pupil(t: number, p: number, look: Point): Particle[] {
  const burst = Math.sin(Math.PI * clamp(p)), coin = 0.5 - 0.5 * Math.cos(p * TAU), k = 0.71 * (1 + 0.35 * burst), n = 57
  const ca = Math.cos(0.6), sa = Math.sin(0.6), ct = Math.cos(t * 1.1 + p * 4), st = Math.sin(t * 1.1 + p * 4)
  return Array.from({ length: n }, (_, i) => {
    const v = 1 - (2 * (i + 0.5)) / n, a = i * 2.39996 + t * 0.9 + burst * 2
    const R = lerp(0.205 * Math.sqrt(1 - v * v), 0.165 + (0.065 * (i % 3)) / 2, coin)
    const X = R * Math.cos(a), Y = R * Math.sin(a), Z = 0.205 * v * (1 - 0.9 * coin)
    const u = X * ca + Y * sa, q = -X * sa + Y * ca, w = q * ct - Z * st, z = q * st + Z * ct
    let b = u * ca - w * sa, c = u * sa + w * ca
    const open = Math.sqrt(1 + (0.18 * burst) ** 2 / (b * b + c * c + 0.008)), far = Math.hypot(b, c) * open || 1
    const fit = open * (far > 0.25 ? (0.25 + 0.07 * Math.tanh((far - 0.25) / 0.07)) / far : 1)
    b *= fit; c *= fit
    const lit = clamp(0.46 + 1.75 * (b * look[0] + c * look[1]) + 0.7 * z)
    return [b * k, c * k, (0.0115 + 0.026 * lit ** 1.35) * (1 + 1.3 * z) * (1 + 0.22 * burst) * (0.2 + 0.8 * k),
      lerp(1, 0.05, lit), clamp(0.22 * burst * lit + 0.3 * (lit - 0.85)), -3 + z]
  })
}
/** p runs 0 to 1 from one shape to the next. The pupil gathers out of the old shape and is thrown into the new one. */
export function between(t: number, p: number, from: Particle[], to: Particle[]): Particle[] {
  if (p >= 1) return to
  const path = to.map((q, i): Particle => {
    const o = from[i], d = (i / (COUNT - 1)) * 0.3, k = clamp((p - 0.08 - d) / 0.62), e = k * k * k * (k * (k * 6 - 15) + 10)
    const swirl = Math.sin(Math.PI * e) * 0.28, dx = q[0] - o[0], dy = q[1] - o[1]
    return [lerp(o[0], q[0], e) - dy * swirl, lerp(o[1], q[1], e) + dx * swirl, lerp(o[2], q[2], e), lerp(o[3], q[3], e)]
  })
  const held = p < 0.4 ? smooth(clamp(p / 0.4)) : 1 - smooth(clamp((p - 0.55) / 0.4))
  if (held <= 0) return path
  const far = Math.hypot(path[0][0], path[0][1]) || 1
  return [...path, ...pupil(t, p, [path[0][0] / far, path[0][1] / far]).map(([x, y, r, age, light, depth], i): Particle => {
    const home = (p < 0.5 ? from : to)[(i * 3 + 1) % COUNT]
    return [lerp(home[0], x, held), lerp(home[1], y, held), r * held, age, (light ?? 0) * held, depth]
  })]
}

// ── Drawings ─────────────────────────────────────────────────────────

interface Line { at: Path; len: number; shut: boolean }
/** A line to draw at an even pace. A shut line ends at the dot, which ties its two ends together. */
function line(points: Point[], shut = false): Line {
  const n = points.length - 1, at = (k: number) => points[clamp(k, 0, n)]
  const spline: Path = (f) => {
    const x = Math.min(n - 1e-6, f * n), i = Math.floor(x), t = x - i
    const c = (m: 0 | 1) => 0.5 * (2 * at(i)[m] + (at(i + 1)[m] - at(i - 1)[m]) * t
      + (2 * at(i - 1)[m] - 5 * at(i)[m] + 4 * at(i + 1)[m] - at(i + 2)[m]) * t * t
      + (3 * at(i)[m] - at(i - 1)[m] - 3 * at(i + 1)[m] + at(i + 2)[m]) * t ** 3)
    return [c(0), c(1)]
  }
  const steps = n * 24, far = [0]
  let p = spline(0)
  for (let i = 1; i <= steps; i++) { const q = spline(i / steps); far.push(far[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1])); p = q }
  return {
    len: far[steps], shut,
    at: (u) => {
      const d = clamp(u) * far[steps]
      let j = 1
      while (j < steps && far[j] < d) j++
      return spline((j - 1 + (d - far[j - 1]) / (far[j] - far[j - 1] || 1)) / steps)
    },
  }
}
const round = (at: (u: number) => Point) => Array.from({ length: 65 }, (_, i) => at((i / 64) * TAU))
export type Drawing = 'hi' | 'heart' | 'question' | 'forever' | 'done'
const DRAWINGS: Record<Drawing, () => Line> = {
  question: () => line([[-0.56, -0.52], [-0.5, -0.86], [-0.24, -1.1], [0.08, -1.13], [0.38, -0.98], [0.54, -0.7], [0.5, -0.38], [0.3, -0.1], [0.1, 0.12], [0.01, 0.36], [0, 0.62], [0, 0.98]]),
  forever: () => line(round((u) => { const a = Math.PI / 2 + u, d = 1 + Math.sin(a) ** 2; return [(1.72 * Math.cos(a)) / d, (1.95 * Math.sin(a) * Math.cos(a)) / d] }), true),
  heart: () => line(round((u) => { const a = Math.PI + u; return [1.184 * Math.sin(a) ** 3, -0.074 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) - 0.05] }), true),
  hi: () => line(([[-1.12, 0.72], [-0.86, 0.34], [-0.6, -0.3], [-0.5, -0.86], [-0.62, -1.12], [-0.78, -0.86], [-0.8, -0.2], [-0.8, 0.4], [-0.79, 0.76], [-0.76, 0.3], [-0.55, -0.02], [-0.28, -0.02], [-0.14, 0.22], [-0.13, 0.52], [-0.02, 0.74], [0.2, 0.74], [0.36, 0.54], [0.4, 0.24], [0.4, -0.12]] as Point[]).map(([x, y]): Point => [x * 1.1 + 0.35, y * 1.1 + 0.1])),
  done: () => line(([[0.52, -0.2], [0.3, -0.36], [0.05, -0.2], [0, 0.05], [0.12, 0.3], [0.34, 0.3], [0.52, 0.05], [0.58, -0.4], [0.56, -1], [0.57, -0.3], [0.62, 0.22], [0.82, 0.3], [1.02, 0.02], [1.26, -0.3], [1.12, -0.32], [0.96, 0], [1.08, 0.3], [1.32, 0.28], [1.44, 0], [1.36, -0.28], [1.5, -0.2], [1.72, -0.3], [1.8, -0.28], [1.8, 0.3], [1.84, 0], [2.02, -0.3], [2.2, -0.24], [2.24, 0], [2.26, 0.24], [2.4, 0.3], [2.62, 0.08], [2.86, -0.12], [2.84, -0.32], [2.66, -0.3], [2.56, 0], [2.68, 0.28], [2.92, 0.3], [3.14, 0.12]] as Point[]).map(([x, y]): Point => [(x - 1.57) * 0.98, (y + 0.25) * 0.98])),
}

/** Length of the resting trail. */
let coil = 0
const coilLength = () => {
  if (!coil) {
    let p = curve(0, LOOPS)
    for (let i = 1; i <= 2400; i++) { const q = curve((i / 2400) * TAU, LOOPS); coil += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q }
    coil *= 0.965
  }
  return coil
}

/** The tail is exactly where the dot has been. The dot leaves the path, draws a line, comes home and winds up again. */
class Thread {
  private from: Point
  private at = 0
  private startLen: number
  private mode: 'draw' | 'home' | 'coil' = 'draw'
  private left = 1
  constructor(private path: Point[], private len: number, private line: Line, public hold: number) {
    this.from = this.head
    this.startLen = len
  }
  private get head() { return this.path[this.path.length - 1] }
  /** The dot's angle on the resting path, once it is back. */
  angle = 0
  get drawing() { return this.mode === 'draw' }
  get home() { return this.mode === 'coil' && this.left <= 0 }
  private push(p: Point) {
    const h = this.head, n = Math.max(1, Math.ceil(Math.hypot(p[0] - h[0], p[1] - h[1]) / 0.03))
    for (let i = 1; i <= n; i++) this.path.push([lerp(h[0], p[0], i / n), lerp(h[1], p[1], i / n)])
    if (this.path.length > 3200) this.path.splice(0, this.path.length - 2600)
  }
  step(dt: number) {
    const before = this.head
    if (this.mode === 'draw') {
      if (this.at < 1) {
        const p = this.line.at(0), lead = Math.hypot(p[0] - this.from[0], p[1] - this.from[1]), all = lead + this.line.len, go = lead / all
        this.at = Math.min(1, this.at + (4.6 * dt) / all)
        const e = this.at / go
        this.push(this.at < go ? [lerp(this.from[0], p[0], e), lerp(this.from[1], p[1], e)] : this.line.at((this.at - go) / (1 - go)))
        this.len = lerp(this.startLen, this.line.len, smooth(this.at))
      } else if ((this.hold -= dt) < 0) {
        this.mode = 'home'
        this.angle = Math.round((Math.atan2(before[1], before[0]) - START) / (TAU / 8)) * (TAU / 8) + START
      }
      return
    }
    if (this.mode === 'home') {
      const p = curve(this.angle, LOOPS), dx = p[0] - before[0], dy = p[1] - before[1], d = Math.hypot(dx, dy)
      if (d < 0.03) this.mode = 'coil'
      else { const v = Math.min(d, 5 * dt); this.push([before[0] + (dx / d) * v, before[1] + (dy / d) * v]) }
    } else {
      const w = TURN + 2.7 * Math.min(1, this.left * 3), n = Math.max(1, Math.ceil((w * dt) / 0.012))
      for (let i = 0; i < n; i++) { this.angle += (w * dt) / n; this.push(curve(this.angle, LOOPS)) }
      this.left -= (w * dt) / TAU
    }
    this.len = Math.min(coilLength(), this.len + Math.hypot(this.head[0] - before[0], this.head[1] - before[1]))
  }
  points(): Particle[] {
    const path = this.path, sizes = plan(COUNT, 0.3), full = coilLength(), q = (this.len / full) ** 0.27
    const dot = sizes[0][1] * full * (0.55 + 0.45 * q), r = (i: number) => sizes[i][1] * full * q, first = dot + r(1)
    const shut = this.drawing && this.line.shut ? smooth(clamp(this.at * 4 - 3)) * (dot + r(COUNT - 1)) : 0
    const span = this.len - first - shut, out: Particle[] = []
    let j = path.length - 1, d = 0
    for (let i = 0; i < COUNT; i++) {
      const want = i ? first + ((sizes[i][0] - sizes[1][0]) / (sizes[COUNT - 1][0] - sizes[1][0])) * span : 0
      while (j > 0) {
        const s = Math.hypot(path[j][0] - path[j - 1][0], path[j][1] - path[j - 1][1])
        if (d + s >= want) break
        d += s
        j--
      }
      const a = path[j], b = path[Math.max(0, j - 1)], s = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, k = clamp((want - d) / s)
      out.push([lerp(a[0], b[0], k), lerp(a[1], b[1], k), i ? r(i) : dot, i / (COUNT - 1)])
    }
    return out
  }
}

// ── The player ───────────────────────────────────────────────────────

export type MarkState = 'name' | 'rest' | 'listening' | 'speaking' | 'working' | 'reconnecting' | 'error'
const isVoice = (s: MarkState) => s === 'listening' || s === 'speaking'

/** One mark. It decides what the particles do; the caller only says which state holds and which drawing to make. */
export class MarkPlayer {
  points: Particle[]
  /** 0 is the white dot (your turn), 1 the coloured one (IRIS's turn). */
  tint = 0
  /** 1 is solid. Below 1 only while the connection is lost. */
  alpha = 1
  /** Sideways offset in units, for the short shake of an error. */
  shake = 0
  /** Loudness of the voice, 0 to 1, or null when nobody measures it. */
  level: number | null = null
  still = false
  state: MarkState
  drawing: Drawing | null = null
  private t = 0
  private since = 0
  private change = 1.5
  private from: Particle[] | null = null
  private fromTint = 0
  private thread: Thread | null = null
  private was: Particle[] = []
  private back: { points: Particle[]; at: number; tint: number } | null = null
  private stillHold = 0
  private turnFrom = START
  private turnSince = 0
  private loud = 0.5

  constructor(state: MarkState = 'rest') {
    this.state = state
    this.points = this.shape(state)
  }

  get changing() { return this.from !== null }

  /** Go to a state. `fast` is for speech, which must not wait. */
  show(state: MarkState, fast = false) {
    if (state === this.state && !this.drawing && !this.thread) return
    const head = this.angle()
    if (isVoice(state)) { this.turnFrom = head; this.turnSince = this.t } else if (isVoice(this.state)) this.goOnFrom(head)
    this.from = this.points.slice(0, COUNT)
    this.fromTint = this.tint
    this.thread = null
    this.back = null
    this.drawing = null
    this.since = this.t
    this.change = fast ? 0.7 : 1.5
    this.state = state
  }

  /** Unwind into a drawing from wherever the particles are, hold it, and come home to rest. */
  draw(name: Drawing, hold = 1.8) {
    const drawing = DRAWINGS[name]()
    if (this.still) {
      const t = new Thread(this.restPath(), coilLength(), drawing, hold)
      for (let i = 0; i < 4000 && t.drawing; i++) { t.hold = 1; t.step(1 / 60); if (t.hold < 1) break }
      this.points = t.points()
      this.tint = 1
      this.stillHold = hold
    } else {
      const atRest = this.state === 'rest' && !this.from && !this.thread
      let path = this.restPath(), len = coilLength()
      if (!atRest) {
        path = this.points.slice(0, COUNT).reverse().flatMap((p, i, all) => {
          const q = all[i + 1] ?? p
          return [0, 0.25, 0.5, 0.75].map((k): Point => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)])
        })
        len = clamp(path.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - path[i - 1][0], p[1] - path[i - 1][1]) : 0), 0), 3, len)
      }
      if (isVoice(this.state)) this.goOnFrom(this.angle())
      this.was = this.points.slice(0, COUNT)
      this.thread = new Thread(path, len, drawing, hold)
      this.since = this.t
    }
    this.state = 'rest'
    this.from = null
    this.back = null
    this.drawing = name
  }

  /** The moment has passed: a drawing goes home now. */
  finish() {
    if (this.thread) this.thread.hold = 0
    this.stillHold = 0
  }

  step(dt: number) {
    this.t += dt
    const s = this.state
    this.alpha = s === 'reconnecting' ? (this.still ? 0.6 : 0.55 + 0.2 * Math.sin(this.t * 2)) : 1
    this.shake = s === 'error' && !this.still ? Math.max(0, 1 - (this.t - this.since) / 0.6) * 0.1 * Math.sin(this.t * 46) : 0
    if (this.level !== null) this.loud += (this.level - this.loud) * (1 - Math.exp(-dt * (this.level > this.loud ? 16 : 6)))
    if (this.still) return this.stepStill(dt)
    if (this.thread) return this.stepThread(this.thread, dt)

    const to = this.shape(s), aim = this.tintOf(s)
    if (this.back) {
      const k = smooth(clamp((this.t - this.back.at) / 0.8)), b = this.back
      this.points = to.map((p, i): Particle => { const o = b.points[i]; return [lerp(o[0], p[0], k), lerp(o[1], p[1], k), lerp(o[2], p[2], k), p[3]] })
      this.tint = lerp(b.tint, aim, k)
      if (k >= 1) this.back = null
      return
    }
    const p = this.from ? (this.t - this.since) / this.change : 1
    if (p >= 1) { this.from = null; this.points = to; this.tint = aim; return }
    this.points = between(this.t, p, this.from!, to)
    this.tint = lerp(this.fromTint, aim, smooth(clamp((p - 0.3) / 0.5)))
  }

  private stepThread(thread: Thread, dt: number) {
    thread.step(dt)
    const k = smooth(clamp((this.t - this.since) / 0.45)), now = thread.points()
    this.points = k < 1 ? now.map((p, i): Particle => { const o = this.was[i] ?? p; return [lerp(o[0], p[0], k), lerp(o[1], p[1], k), lerp(o[2], p[2], k), p[3]] }) : now
    this.tint += ((thread.drawing ? 1 : 0) - this.tint) * (1 - Math.exp(-dt * 5))
    if (!thread.drawing) this.drawing = null
    if (!thread.home) return
    this.goOnFrom(thread.angle)
    this.back = { points: this.points, at: this.t, tint: this.tint }
    this.thread = null
  }

  private stepStill(dt: number) {
    this.thread = null
    this.back = null
    this.from = null
    if (this.drawing && (this.stillHold -= dt) > 0) return
    this.drawing = null
    this.points = this.state === 'rest' || this.state === 'error' || isVoice(this.state) ? stillFull() : this.shape(this.state, 0)
    this.tint = this.state === 'speaking' || this.state === 'working' ? 1 : 0
  }

  private shape(s: MarkState, t = this.t): Particle[] {
    switch (s) {
      case 'name': return word()
      case 'listening': case 'speaking': return this.voice(t, s === 'speaking' ? -1 : 1)
      case 'working': return working(t)
      case 'reconnecting': return walk((f) => { const p = curve(headAt(t) - f * TAU, 0.1 + 0.07 * Math.sin(t * 2)); return [p[0] * 0.86, p[1] * 0.86] })
      default: return living(t)
    }
  }

  /** One voice animation. You speak: clockwise. IRIS speaks: the same path, counter-clockwise. Louder is higher loops. */
  private voice(t: number, way: 1 | -1): Particle[] {
    const head = this.turnFrom + way * (t - this.turnSince) * TURN * 2
    const high = this.level === null ? 0.72 + 0.3 * Math.sin(t * TURN * 22) * Math.cos(t * TURN * 8) : 0.5 + 0.52 * this.loud
    return walk((f) => curve(head - way * f * TAU, high)).map(([x, y, r, age], i) =>
      [x * 0.92, y * 0.92, r * 0.92 * (i ? 1 + 0.32 * Math.sin(age * 26 - t * TURN * 36) : 1), age])
  }

  private tintOf(s: MarkState) { return s === 'rest' ? restTint(this.t) : s === 'speaking' || s === 'working' ? 1 : 0 }
  /** Where the dot is on the path now. */
  private angle() {
    return isVoice(this.state) ? this.turnFrom + (this.state === 'speaking' ? -1 : 1) * (this.t - this.turnSince) * TURN * 2 : headAt(this.t)
  }
  /** Set the clock so that the resting mark goes on from this angle. */
  private goOnFrom(angle: number) { this.t = Math.floor(this.t / 28) * 28 + (((((angle - START) / TURN) % 28) + 28) % 28) }
  private restPath(): Point[] {
    return Array.from({ length: 1401 }, (_, i) => curve(headAt(this.t) - ((1400 - i) / 1400) * TAU, LOOPS + breathAt(this.t)))
  }
}
