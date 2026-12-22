import type { MarkState } from "@/lib/mark/motion";
import type { LauncherStatus } from "@/lib/iris-api";
import { useBackendStatus, type BackendState } from "@/hooks/use-backend-status";
import { useIRISStatus } from "@/hooks/use-iris-status";

export interface How {
  online: boolean;
  /** What the mark does. */
  mark: MarkState;
  /** What IRIS says about itself, in large letters, and the line below. */
  say: string;
  text: string;
  /** The foot of the side bar. */
  status: string;
  detail?: string;
  launcher: LauncherStatus | null;
}

const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;
export function longTime(seconds: number): string {
  const m = Math.floor(seconds / 60), h = Math.floor(m / 60), d = Math.floor(h / 24);
  if (d) return `${plural(d, "day")}${h % 24 ? ` and ${plural(h % 24, "hour")}` : ""}`;
  if (h) return `${plural(h, "hour")}${m % 60 ? ` and ${plural(m % 60, "minute")}` : ""}`;
  return m ? plural(m, "minute") : "less than a minute";
}
const shortTime = (seconds: number) => {
  const m = Math.floor(seconds / 60), h = Math.floor(m / 60);
  return h ? `${h} h ${m % 60} min` : `${m} min`;
};

const NOT_THERE: Partial<Record<BackendState, string>> = {
  port_busy: "Another program uses the port that IRIS needs (8090).",
  missing: "A part of IRIS is not installed.",
  unresponsive: "It runs, but it does not answer.",
  stopped: "It was stopped.",
};

/** How IRIS is, in one place: the side bar, the Home page and the mark all read it here. */
export function useHow(): How {
  const backend = useBackendStatus();
  const { launcher } = useIRISStatus();
  const base = { online: backend.online, launcher: backend.online ? launcher : null }; // not what it said before it stopped

  if (!backend.online) {
    const starting = backend.state === "starting" || backend.state === "restarting";
    return starting
      ? { ...base, mark: "reconnecting", say: "One moment.", text: "IRIS is starting. This can take a minute.", status: "Starting" }
      : { ...base, mark: "reconnecting", say: "I can’t hear IRIS.", status: "Not running",
          text: `${NOT_THERE[backend.state] ?? "It is not running."} You can still see your settings.${backend.detail ? ` ${backend.detail}` : ""}` };
  }
  if (launcher && !launcher.agentActive) {
    return { ...base, mark: "reconnecting", say: "One moment.", text: "IRIS is getting ready.", status: "Getting ready" };
  }
  const up = launcher?.uptimeSeconds;
  if (launcher?.workingOn) {
    return { ...base, mark: "working", say: "I’m working.", text: `“${launcher.workingOn}”`, status: "Working", detail: up ? `on for ${shortTime(up)}` : undefined };
  }
  return { ...base, mark: "rest", say: "I’m here.", text: up ? `Running for ${longTime(up)}.` : "Running.", status: "Running", detail: up ? shortTime(up) : undefined };
}
