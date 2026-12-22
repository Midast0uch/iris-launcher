import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useApp } from "@/contexts/AppContext";
import { onFrame } from "@/lib/mark/clock";
import { clamp, lerp, markFor, TAU } from "@/lib/mark/geometry";
import { ageColor, fitCanvas, paintMark } from "@/lib/mark/paint";
import { DotIcon, type DotIconName } from "./DotIcon";
import { HUES, MarkSeat, isLight, isStill } from "./stage";

const X = 24, GAP = 9, RING = 20;

/** The side bar: the trail of dots from the chat, with a small ring that rides to the open page. */
export function Rail({ status, detail }: { status: string; detail?: string }) {
  const { mode } = useApp();
  const navigate = useNavigate();
  const page = useLocation().pathname.split("/")[1] ?? "";
  const places: { path: string; name: string; icon: DotIconName }[] = [
    { path: "", name: "Home", icon: "home" },
    ...(mode === "developer" ? [{ path: "source", name: "Source", icon: "source" as const }] : []),
    { path: "identity", name: "Identity", icon: "identity" },
    { path: "settings", name: "Settings", icon: "settings" },
  ];
  const listRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let ride: number | null = null;
    const still = isStill();
    return onFrame((dt) => {
      const canvas = canvasRef.current, list = listRef.current;
      if (!canvas || !list) return;
      const h = canvas.clientHeight, g = fitCanvas(canvas, 48, h);
      if (!g) return;
      const top = canvas.offsetTop, ground = getComputedStyle(canvas).getPropertyValue("--ih-bg");
      const buttons = [...list.querySelectorAll("button")], mid = (b: HTMLElement) => list.offsetTop - top + b.offsetTop + b.offsetHeight / 2;
      const open = buttons.find((b) => b.getAttribute("aria-current") === "page");
      const disc = (y: number, r: number, color: string) => { g.fillStyle = color; g.beginPath(); g.arc(X, y, r, 0, TAU); g.fill(); };
      const dot = (y: number, age: number) => disc(y, lerp(2.5, 1.1, clamp(age)), ageColor(HUES, clamp(age)));
      if (open) { const to = mid(open); ride = ride === null || still ? to : lerp(ride, to, 1 - Math.exp(-dt * 8)); }
      const end = ride ?? h;
      for (let y = end; y > 0; y -= GAP) dot(y, (end - y) / Math.max(60, end));
      for (let y = end + GAP; y < h - 16; y += GAP) dot(y, 1);
      for (const b of buttons) if (b !== open) { disc(mid(b), 5.5, ground); disc(mid(b), 3.3, ageColor(HUES, 0.6)); disc(mid(b), 1.9, ground); }
      if (open) { disc(end, 11, ground); paintMark(g, markFor(RING), X, end, RING / 2.35, { hues: HUES, edge: isLight() ? 0.6 : 0 }); }
    }, 60);
  }, []);

  return (
    <nav className="ih-rail" aria-label="IRIS Home" data-home={page === "" || undefined}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <header>
        <MarkSeat radius={17.5} rank={0} className="seat" />
        <b>IRIS Home</b>
        <small>{mode === "developer" ? "Developer" : "Personal"}</small>
      </header>
      <div className="places" ref={listRef}>
        {places.map((p) => (
          <button key={p.path} type="button" aria-current={page === p.path ? "page" : undefined} onClick={() => navigate(`/${p.path}`)}>
            <DotIcon name={p.icon} size={20} />{p.name}
          </button>
        ))}
      </div>
      <footer role="status"><b>{status}</b>{detail}</footer>
    </nav>
  );
}
