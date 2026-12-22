// Copied from IRISVOICE/lib/mark by scripts/build_film_mark.mjs: change it there.
/** The IRIS mark: its colours and how it is painted. Particles are flat, solid colour: no shine, no grey glow. */
import { INNER, TAU, clamp, innerMark, lerp, type Particle } from './geometry'

/** Three hues: now, earlier, long ago. The trail runs through them once and never turns back. */
export type Hues = readonly [number, number, number]

/** Per theme: the theme's own hue as set in the app, and the approved hues of the trail against it. */
const THEMES: Record<string, Hues> = {
  aether: [-4, 18, 42],
  ember: [0, -26, -56],
  aurum: [5, -8, -29],
  verdant: [5, 27, 57],
}
/** The trail for the active theme. It follows the hue slider. */
export const trailHues = (theme = 'aether', hue = 190): Hues => {
  const [a, b, c] = THEMES[theme] ?? THEMES.aether
  return [hue + a, hue + b, hue + c]
}
export const ERROR_HUES = trailHues('ember', 30)

/** Bright now, darker with age. */
export function ageColor(hues: Hues, age: number): string {
  const f = clamp(age), k = f < 0.5 ? f * 2 : f * 2 - 1
  const h = f < 0.5 ? lerp(hues[0], hues[1], k) : lerp(hues[1], hues[2], k)
  return `hsl(${((h % 360) + 360) % 360}, ${lerp(100, 82, f)}%, ${lerp(60, 50, f)}%)`
}

type Ctx = CanvasRenderingContext2D
const disc = (g: Ctx, x: number, y: number, r: number, color: string) => {
  g.fillStyle = color
  g.beginPath()
  g.arc(x, y, r, 0, TAU)
  g.fill()
}

/** Size a canvas for sharp dots: at least twice the screen's own pixels. Returns the context, scaled to CSS pixels. */
export function fitCanvas(canvas: HTMLCanvasElement, w: number, h: number): Ctx | null {
  const g = canvas.getContext('2d')
  if (!g) return null
  const ratio = window.devicePixelRatio || 1, d = ratio < 2 ? ratio * 2 : ratio
  const W = Math.round(w * d), H = Math.round(h * d)
  if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H }
  g.setTransform(d, 0, 0, d, 0, 0)
  g.clearRect(0, 0, w, h)
  return g
}

/** The logo for the dot, drawn once per colour and then stamped. */
const stamps = new Map<string, HTMLCanvasElement>()
function stamp(hues: Hues, white: boolean): HTMLCanvasElement {
  const key = white ? 'white' : hues.join()
  const known = stamps.get(key)
  if (known) return known
  if (stamps.size > 12) stamps.clear() // the hue slider passes through many colours
  const c = document.createElement('canvas'), n = 512, k = n / 2.2
  c.width = c.height = n
  const g = c.getContext('2d'), logo = innerMark()
  if (g) for (let i = logo.length - 1; i >= 0; i--) {
    const [x, y, r, age] = logo[i], X = n / 2 + x * k, Y = n / 2 + y * k
    if (!white) disc(g, X, Y, r * 1.12 * k, '#fff')
    disc(g, X, Y, r * k, white ? '#fff' : ageColor(hues, i ? 0.12 + 0.88 * age : 1))
  }
  stamps.set(key, c)
  return c
}

/** tint 0: white, your turn. tint 1: the colours of the trail turn round the dot, IRIS's turn. */
function paintDot(g: Ctx, x: number, y: number, r: number, toTrail: number, tint: number, hues: Hues) {
  // under 3 px the turning colours are one colour to the eye
  if (r < 3) return disc(g, x, y, r, tint < 0.5 ? '#fff' : ageColor(hues, 0.45))
  if (tint < 1) disc(g, x, y, r, '#fff')
  if (tint > 0) {
    const c = g.createConicGradient(toTrail, x, y)
    for (let i = 0; i <= 16; i++) c.addColorStop(i / 16, ageColor(hues, i < 15 ? (i / 14) * 0.95 : 0))
    g.globalAlpha = tint
    g.fillStyle = c
    g.beginPath()
    g.arc(x, y, r, 0, TAU)
    g.fill()
    g.globalAlpha = 1
  }
  if (r < 5) return
  const s = r * INNER * 2.2
  g.imageSmoothingQuality = 'high'
  for (const [white, alpha] of [[false, 1 - tint], [true, tint]] as const) if (alpha > 0) {
    g.globalAlpha = alpha
    g.drawImage(stamp(hues, white), x - s / 2, y - s / 2, s, s)
  }
  g.globalAlpha = 1
}

export interface PaintOptions {
  hues: Hues
  tint?: number
  /** Dark rim in pixels. It keeps the mark clear on any wallpaper or web page. */
  edge?: number
}

/** Paint particles round (x, y), k pixels to the unit. The oldest go first, the dot last. */
export function paintMark(g: Ctx, points: Particle[], x: number, y: number, k: number, { hues, tint = 0, edge = 0 }: PaintOptions) {
  const rim = edge ? 'rgba(8,12,16,.85)' : '#0a0b0c'
  const rest = points.slice(1).sort((a, b) => (a[5] ?? -a[3]) - (b[5] ?? -b[3]))
  for (const [px, py, pr, age, light = 0] of rest) {
    if (pr <= 0) continue
    const X = x + px * k, Y = y + py * k, r = Math.max(0.6, pr * k)
    disc(g, X, Y, edge ? r + edge * clamp(r / 3, 0.3) : r * 1.1, rim)
    disc(g, X, Y, r, ageColor(hues, age))
    if (light > 0.02) {
      g.globalAlpha = Math.min(1, light * 0.85)
      disc(g, X, Y, r, '#fff')
      g.globalAlpha = 1
    }
  }
  const dot = points[0], next = points[1] ?? dot, X = x + dot[0] * k, Y = y + dot[1] * k, r = Math.max(0.8, dot[2] * k)
  disc(g, X, Y, edge ? r + edge : r * 1.05, rim)
  if (!edge && next !== dot) disc(g, x + next[0] * k, y + next[1] * k, Math.max(0.6, next[2] * k), ageColor(hues, next[3]))
  paintDot(g, X, Y, r, Math.atan2(next[1] - dot[1], next[0] - dot[0]), tint, hues)
}
