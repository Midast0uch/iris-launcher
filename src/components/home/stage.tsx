import { useEffect, useRef } from "react";
import { onFrame } from "@/lib/mark/clock";
import { clamp, lerp, smooth } from "@/lib/mark/geometry";
import { MarkPlayer, type Drawing, type MarkState } from "@/lib/mark/motion";
import { fitCanvas, paintMark, trailHues } from "@/lib/mark/paint";

/** IRIS Home always uses the blue of the logo. */
export const HUES = trailHues("aether", 190);

interface Seat { el: HTMLElement; rank: number; radius: number }
/** One window, one mark. Pages offer it a seat; it flies to the best one. */
const stage = {
  seats: [] as Seat[],
  now: "rest" as MarkState,
  over: null as MarkState | null,
  drawing: null as { name: Drawing; hold: number } | null,
};

export const isLight = () => document.documentElement.classList.contains("light");
export const isStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A place for the mark. The highest rank wins: 0 the side bar, 1 a page, 2 a full screen. */
export function MarkSeat({ radius, rank, className }: { radius: number; rank: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const seat: Seat = { el: ref.current!, rank, radius };
    stage.seats.push(seat);
    return () => { stage.seats = stage.seats.filter((s) => s !== seat); };
  }, [radius, rank]);
  return <div ref={ref} className={className} aria-hidden="true" />;
}

/** While this is mounted the mark shows this state, whatever IRIS does. */
export function useMarkState(state: MarkState | null) {
  useEffect(() => {
    stage.over = state;
    return () => { stage.over = null; };
  }, [state]);
}

/** Unwind into a drawing, hold it, come home. */
export const drawMark = (name: Drawing, hold = 1.8) => { stage.drawing = { name, hold }; };

const BOX = 480;
const FLIGHT_S = 0.75;

/** The mark itself, above everything. `state` is what IRIS does. */
export function MarkLayer({ state }: { state: MarkState }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { stage.now = state; }, [state]);
  useEffect(() => {
    const canvas = ref.current!;
    const player = new MarkPlayer(stage.over ?? stage.now);
    const still = isStill();
    player.still = still;
    let seat: Seat | null = null, from = { x: 0, y: 0, r: 0 }, at = from, flight = 1;
    return onFrame((dt) => {
      const best = stage.seats.reduce<Seat | null>((a, s) => (!a || s.rank >= a.rank ? s : a), null);
      if (!best) { canvas.style.visibility = "hidden"; return; }
      if (best !== seat) { from = at; flight = seat && !still ? 0 : 1; seat = best; }
      flight = Math.min(1, flight + dt / FLIGHT_S);
      const box = best.el.getBoundingClientRect(), e = smooth(flight);
      const to = { x: box.left + box.width / 2, y: box.top + box.height / 2, r: Math.min(best.radius, box.height * 0.46) };
      at = { x: lerp(from.x, to.x, e), y: lerp(from.y, to.y, e), r: lerp(from.r, to.r, e) };

      const want = stage.over ?? stage.now;
      if (player.state !== want && !player.drawing) player.show(want);
      if (stage.drawing) { player.draw(stage.drawing.name, stage.drawing.hold); stage.drawing = null; }
      player.step(dt);

      const g = fitCanvas(canvas, BOX, BOX);
      if (!g) return;
      let wide = 0.01, high = 0.01;
      for (const [x, y, r] of player.points) { wide = Math.max(wide, Math.abs(x) + r); high = Math.max(high, Math.abs(y) + r); }
      const k = at.r * Math.min(1, 2 / wide, 1.22 / high);
      canvas.style.visibility = "visible";
      canvas.style.opacity = String(player.alpha);
      canvas.style.transform = `translate(${at.x - BOX / 2}px, ${at.y - BOX / 2}px)`;
      paintMark(g, player.points, BOX / 2 + player.shake * k, BOX / 2, k, {
        hues: HUES, tint: player.tint, edge: isLight() ? clamp(k / 40, 0, 0.7) : 0,
      });
    });
  }, []);
  return <canvas ref={ref} className="ih-mark" style={{ width: BOX, height: BOX }} aria-hidden="true" />;
}
