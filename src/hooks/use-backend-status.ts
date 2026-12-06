/**
 * useBackendStatus - the one source of truth for "is the backend up".
 *
 * Inside Tauri it reads the supervisor: invoke("backend_status") once, then the
 * "backend-status" event on every state change. In a plain browser there is no
 * supervisor, so it polls GET /health (200 ready, 503 starting, error offline).
 */
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { irisApi } from "@/lib/iris-api";

export type BackendState =
  | "starting"
  | "ready"
  | "adopted"
  | "restarting"
  | "offline"
  | "port_busy"
  | "unresponsive"
  | "missing"
  | "stopped";

export interface BackendStatusPayload {
  state: BackendState;
  owned: boolean;
  pid: number | null;
  restarts: number;
  last_exit_code: number | null;
  last_error: string | null;
  log_path: string | null;
  since_ms: number;
  spawn_enabled: boolean;
}

export interface BackendStatus {
  state: BackendState;
  /** true when the backend answers requests (ready or adopted) */
  online: boolean;
  /** human label, e.g. "Backend online" */
  label: string;
  /** extra detail (last error) when the supervisor reports one */
  detail: string | null;
  payload: BackendStatusPayload | null;
  loading: boolean;
}

const inTauri = () => typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;

const LABELS: Record<BackendState, string> = {
  ready: "Backend online",
  adopted: "Backend online",
  starting: "Backend starting…",
  restarting: "Backend restarting",
  offline: "Backend offline",
  port_busy: "Port 8090 used by another program",
  missing: "Backend not installed",
  unresponsive: "Backend not responding",
  stopped: "Backend stopped",
};

export function useBackendStatus(): BackendStatus {
  const tauri = inTauri();
  const [payload, setPayload] = useState<BackendStatusPayload | null>(null);

  useEffect(() => {
    if (!tauri) return;
    let cancelled = false;
    let unlisten: (() => void) | undefined;
    (async () => {
      try {
        const { invoke } = await import("@tauri-apps/api/core");
        const { listen } = await import("@tauri-apps/api/event");
        // Subscribe first so a change between the two calls is not lost.
        const un = await listen<BackendStatusPayload>("backend-status", (e) => {
          if (!cancelled) setPayload(e.payload);
        });
        if (cancelled) {
          un();
          return;
        }
        unlisten = un;
        const first = await invoke<BackendStatusPayload>("backend_status");
        if (!cancelled) setPayload((cur) => cur ?? first);
      } catch (err) {
        console.error("[IRIS] backend_status unavailable:", err);
      }
    })();
    return () => {
      cancelled = true;
      unlisten?.();
    };
  }, [tauri]);

  // Browser fallback. Poll fast until the first ready, then slow.
  const { data: health, isLoading } = useQuery({
    queryKey: ["iris", "health"],
    queryFn: () => irisApi.getHealthStatus(),
    enabled: !tauri,
    refetchInterval: (q) => (q.state.data === "ready" ? 30_000 : 2_000),
    staleTime: 0,
  });

  if (tauri) {
    const state: BackendState = payload?.state ?? "starting";
    return {
      state,
      online: state === "ready" || state === "adopted",
      label: LABELS[state] ?? "Backend offline",
      detail: payload?.last_error ?? null,
      payload,
      loading: payload === null,
    };
  }

  const state: BackendState = health ?? "starting";
  return {
    state,
    online: state === "ready",
    label: LABELS[state],
    detail: null,
    payload: null,
    loading: isLoading,
  };
}
