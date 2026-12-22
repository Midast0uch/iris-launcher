import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { HUES } from "@/components/home/stage";
import { Page, Panel, Pick, Row } from "@/components/home/ui";
import { useApp, type AppMode } from "@/contexts/AppContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useVersion } from "@/hooks/use-version";
import { irisApi } from "@/lib/iris-api";
import { TAU, stillMark } from "@/lib/mark/geometry";
import { ageColor, fitCanvas, paintMark } from "@/lib/mark/paint";

export const MODES = [
  { id: "personal" as const, title: "Personal", text: "For every day. Access to the network is limited at first." },
  { id: "developer" as const, title: "Developer", text: "IRIS may change its own code. You review each change." },
];

/** This window in small, in one of the two looks. */
function Look({ light }: { light: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const draw = () => {
      const w = canvas.clientWidth, h = 118, g = w > 0 ? fitCanvas(canvas, w, h) : null;
      if (!g) return;
      const box = (x: number, y: number, a: number, b: number) => {
        g.beginPath(); g.roundRect(x, y, a, b, 7);
        g.fillStyle = light ? "#fff" : "#0a0e1b"; g.fill();
        g.strokeStyle = light ? "rgba(20,40,80,.16)" : "rgba(160,190,255,.16)"; g.stroke();
      };
      g.fillStyle = light ? "#eef1f4" : "#05060d"; g.fillRect(0, 0, w, h);
      for (let y = 14; y < h - 6; y += 8) { g.fillStyle = ageColor(HUES, 1 - y / h); g.beginPath(); g.arc(16, y, 1.6, 0, TAU); g.fill(); }
      box(34, 12, w - 46, 54);
      box(34, 74, (w - 54) * 0.58, 34);
      box(42 + (w - 54) * 0.58, 74, (w - 54) * 0.42, 34);
      g.fillStyle = light ? "#12161d" : "#e9edf6";
      g.beginPath(); g.roundRect(48, 28, 70, 7, 3); g.fill();
      g.globalAlpha = 0.4; g.beginPath(); g.roundRect(48, 42, 48, 5, 2); g.fill(); g.globalAlpha = 1;
      paintMark(g, stillMark(), w - 52, 39, 21, { hues: HUES, edge: light ? 0.7 : 0 });
    };
    draw();
    const seen = new ResizeObserver(draw);
    seen.observe(canvas);
    return () => seen.disconnect();
  }, [light]);
  return <canvas ref={ref} aria-hidden="true" />;
}

const SettingsPage = () => {
  const { mode, setMode } = useApp();
  const { theme, setTheme } = useTheme();
  const version = useVersion();
  const [busy, setBusy] = useState<AppMode>(null);

  // Backend first: the local mode changes only after the backend accepts it.
  const select = async (next: "personal" | "developer") => {
    if (next === mode || busy) return;
    setBusy(next);
    try {
      await irisApi.setMode(next);
      setMode(next);
    } catch (e) {
      console.error("[IRIS] mode was not changed:", e);
      toast.error("IRIS did not answer, so the mode stays as it is. Try again when IRIS runs.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <Page title="Settings" lead="The settings of IRIS itself, such as voice and models, are in its dashboard.">
      <h2>Look of IRIS Home</h2>
      <div className="ih-looks" role="radiogroup" aria-label="Look">
        {(["dark", "light"] as const).map((t) => (
          <button key={t} type="button" role="radio" aria-checked={theme === t} onClick={() => setTheme(t)}>
            <Look light={t === "light"} /><span>{t === "dark" ? "Dark" : "Light"}</span>
          </button>
        ))}
      </div>
      <h2>How you use IRIS</h2>
      <Panel choice label="Mode">
        {MODES.map((m) => <Pick key={m.id} on={mode === m.id} title={m.title} text={m.text} busy={!!busy} onPick={() => void select(m.id)} />)}
      </Panel>
      <h2>About</h2>
      <Panel><Row title="Version"><code>{version}</code></Row></Panel>
    </Page>
  );
};

export default SettingsPage;
