// Copied from IRISVOICE/lib/mark by scripts/build_film_mark.mjs: change it there.
/** One animation clock for every mark in the app. It stops when the window is hidden or no mark is moving. */
type Tick = (dt: number, time: number) => void
interface Entry { tick: Tick; every: number; due: number; last: number }

const entries = new Set<Entry>()
let frame = 0

function run(now: number) {
  frame = 0
  for (const e of [...entries]) {
    if (now < e.due - 2) continue
    const dt = Math.min(0.064, (now - e.last) / 1000)
    e.last = now
    e.due = now + e.every
    e.tick(dt, now / 1000)
  }
  start()
}
const start = () => {
  if (!frame && entries.size && !document.hidden) frame = requestAnimationFrame(run)
}
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', start)

/** Call `tick` on each frame, at most `fps` times a second. Returns the way to stop. */
export function onFrame(tick: Tick, fps = 60): () => void {
  const now = performance.now()
  const e: Entry = { tick, every: fps >= 60 ? 0 : 1000 / fps, due: 0, last: now }
  entries.add(e)
  start()
  return () => {
    entries.delete(e)
    if (!entries.size && frame) { cancelAnimationFrame(frame); frame = 0 }
  }
}
