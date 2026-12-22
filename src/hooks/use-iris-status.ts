import { useQuery } from "@tanstack/react-query";
import { irisApi } from "@/lib/iris-api";
import { useApp } from "@/contexts/AppContext";
import { useBackendStatus } from "@/hooks/use-backend-status";

interface IRISStatus {
  launcher: Awaited<ReturnType<typeof irisApi.getLauncherStatus>> | null;
  git: Awaited<ReturnType<typeof irisApi.getGitStatus>> | null;
  online: boolean;
  loading: boolean;
}

const POLL_INTERVAL = 30_000;
/** What IRIS works on changes often, and the answer is cheap. */
const LAUNCHER_INTERVAL = 5_000;

export function useIRISStatus(): IRISStatus {
  // Online gating comes from the backend supervisor (or /health in a browser).
  const { mode } = useApp();
  // git routes are developer-only (403 in Personal mode): do not poll them there.
  const devMode = mode === "developer";
  const { online: isOnline, loading: onlineLoading } = useBackendStatus();

  // Use React Query for launcher status
  const { data: launcher, isLoading: launcherLoading } = useQuery({
    queryKey: ["iris", "launcher", "status"],
    queryFn: () => irisApi.getLauncherStatus(),
    refetchInterval: LAUNCHER_INTERVAL,
    staleTime: 2_000,
    retry: false,
    enabled: isOnline,
  });

  // Use React Query for git status
  const { data: git, isLoading: gitLoading } = useQuery({
    queryKey: ["iris", "git", "status"],
    queryFn: () => irisApi.getGitStatus(),
    refetchInterval: POLL_INTERVAL,
    staleTime: 10_000,
    retry: false,
    enabled: isOnline && devMode,
  });

  const loading = onlineLoading || (isOnline && (launcherLoading || (devMode && gitLoading)));

  return { launcher: launcher ?? null, git: git ?? null, online: isOnline, loading };
}
