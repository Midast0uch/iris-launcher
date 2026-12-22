// Copied from IRISVOICE/lib/mark by scripts/build_film_mark.mjs: change it there.
/**
 * The IRIS mark: where its particles are. Source of truth for the shape: docs/brand/index.html (approved 2026-12-21).
 *
 * One dot runs along one path that never changes, and 171 particles trail behind it. The space between two
 * particles follows their size, so the string keeps one rhythm from the large new ones to the fine old ones.
 * The dot is the present: it touches the first particle and carries the whole logo, pressed together.
 */

export type Point = readonly [number, number]
/** x, y, radius, age 0 (now) to 1 (oldest), light 0 to 1, depth (below 0 lies under the trail). Unit: the mark's radius. */
export type Particle = [x: number, y: number, r: number, age: number, light?: number, depth?: number]
export type Path = (f: number) => Point

export const TAU = Math.PI * 2
export const COUNT = 171
/** Where the living mark starts. */
export const START = -1.02
/** Size of the logo inside the dot, against the dot. */
export const INNER = 0.54
const DOT = 0.115
const FIRST = 0.07265
/** Space between two particle centres, in radii. */
const SPACING = 2.3
export const LOOPS = 0.95

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const smooth = (u: number) => u * u * (3 - 2 * u)
const once = <T,>(make: () => T) => { let v: T | undefined; return () => (v ??= make()) }

/** The one path. `s` is the height of its eight loops. */
export const curve = (a: number, s: number): Point => [
  (7 * Math.cos(a) - 3 * s * Math.cos(9 * a)) * 0.1,
  (7 * Math.sin(a) - 3 * s * Math.sin(9 * a)) * 0.1,
]

/** Places and radii of n particles on a path of length 1. `old` is the size of the last one against the first. */
const plans = new Map<string, Point[]>()
export function plan(n: number, old: number): Point[] {
  const key = `${n}/${old}`
  const known = plans.get(key)
  if (known) return known
  const lay = (R: number) => {
    const lead = R * (DOT / FIRST)
    const out: Point[] = [[0, lead]]
    let d = lead + R
    while (d <= 1) {
      const r = R * lerp(1, old, d ** 0.8)
      out.push([d, r])
      d += SPACING * r
    }
    return out
  }
  let a = 1e-4, b = 0.5
  for (let k = 0; k < 50; k++) {
    const m = (a + b) / 2
    if (lay(m).length > n) a = m
    else b = m
  }
  const made = lay(b).slice(0, n)
  plans.set(key, made)
  return made
}

interface WalkOptions { old?: number; span?: number; press?: number; dot?: number }

/** Particles along any path, newest first. `press` above 1 swells them into each other. */
export function walk(path: Path, n = COUNT, { old = 0.3, span = 0.965, press = 1, dot = 1 }: WalkOptions = {}): Particle[] {
  const steps = 1100
  const at: Point[] = [path(0)]
  const far = [0]
  for (let i = 1; i <= steps; i++) {
    const q = path((i / steps) * span), p = at[i - 1]
    far.push(far[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1]))
    at.push(q)
  }
  const len = far[steps]
  let j = 1
  return plan(n, old).map(([d, r], i) => {
    const want = d * len
    while (j < steps && far[j] < want) j++
    const k = clamp((want - far[j - 1]) / (far[j] - far[j - 1] || 1)), p = at[j - 1], q = at[j]
    return [lerp(p[0], q[0], k), lerp(p[1], q[1], k), r * len * (i ? press : dot), i / (n - 1)]
  })
}

/**
 * The still logo. It is composed, not a frozen moment: the dot is the crown, both sides mirror each other, the
 * loops stand apart, and every crossing is one shared particle. `counts` holds the particles between crossings;
 * pass it on to draw the same particles on tighter loops.
 */
function composed({ s = 0.88, R = 0.058, old = 0.5, dot = DOT, counts = [] as number[] } = {}): Particle[] {
  const head = (3.5 * TAU) / 8, eighth = TAU / 8
  // the angle beside a loop's middle where the path crosses itself
  const side = (d: number) => curve(d, s)[1]
  let lo = 0.02, hi = TAU / 16
  for (let d = 0.02; d < TAU / 16; d += 0.002) if (side(d) * side(d + 0.002) <= 0) { lo = d; hi = d + 0.002 }
  for (let i = 0; i < 40; i++) {
    const m = (lo + hi) / 2
    if (side(lo) * side(m) <= 0) hi = m
    else lo = m
  }
  const cross = (lo + hi) / 2
  const cuts = [head]
  for (let k = 3; k > -5; k--) cuts.push(k * eighth + cross, k * eighth - cross)
  cuts.push(head - TAU)

  const pieces = cuts.slice(1).map((end, i) => {
    const far = [0], at = [curve(cuts[i], s)]
    for (let j = 1; j <= 400; j++) {
      const p = curve(lerp(cuts[i], end, j / 400), s)
      far.push(far[j - 1] + Math.hypot(p[0] - at[j - 1][0], p[1] - at[j - 1][1]))
      at.push(p)
    }
    const point = (d: number): Point => {
      let j = 1
      while (j < 400 && far[j] < d) j++
      const k = clamp((d - far[j - 1]) / (far[j] - far[j - 1]))
      return [lerp(at[j - 1][0], at[j][0], k), lerp(at[j - 1][1], at[j][1], k)]
    }
    return { len: far[400], point }
  })
  const all = pieces.reduce((a, q) => a + q.len, 0), size = (u: number) => R * lerp(1, old, u ** 0.8)
  const out: Particle[] = [[...curve(head, s), dot, 0]]
  let gone = 0
  pieces.forEach((q, i) => {
    const from = i ? 0 : dot + size(0), to = i === pieces.length - 1 ? q.len - dot * 1.25 - size(1) : q.len
    const n = (counts[i] ||= Math.max(1, Math.round((to - from) / (SPACING * size((gone + q.len / 2) / all)))))
    for (let j = i ? 1 : 0; j <= n; j++) {
      if (i % 2 && j === n) continue // the way out of a loop ends at the particle the way in has already placed
      const d = lerp(from, to, j / n), u = (gone + d) / all
      out.push([...q.point(d), size(u), u])
    }
    gone += q.len
  })
  return upright(out)
}

/** A drawing turned round its middle. */
export function turned(points: Particle[], angle: number): Particle[] {
  const c = Math.cos(angle), w = Math.sin(angle)
  return points.map(([x, y, r, age]) => [x * c - y * w, x * w + y * c, r, age])
}
/** Turned so that its dot stands on top. */
const upright = (points: Particle[]) => turned(points, -Math.PI / 2 - Math.atan2(points[0][1], points[0][0]))

const counts: number[] = []
/** The still logo, for reduced motion, icons and print. */
export const stillMark = once(() => composed({ counts }))
/** The logo inside the dot. It never moves. */
export const innerMark = once(() => { stillMark(); return composed({ s: 0.6, R: 0.08, dot: 0.17, counts }) })
/** The still logo as exactly COUNT particles, so that it can change into any other shape. */
export const stillFull = once(() => {
  const still = stillMark(), last = still[still.length - 1]
  return Array.from({ length: COUNT }, (_, i): Particle => still[i] ?? [last[0], last[1], 0, 1])
})

/** The still logo at a size in pixels. Below 40 its loops would clot, so the path closes up into a clean ring. */
const ring = (n: number, s: number, old: number) => upright(walk((f) => curve(START - f * TAU, s), n, { old }))
const mediumRing = once(() => ring(30, 0.18, 0.42)), smallRing = once(() => ring(20, 0.08, 0.4))
export const markFor = (px: number) => (px >= 40 ? stillMark() : px >= 22 ? mediumRing() : smallRing())
