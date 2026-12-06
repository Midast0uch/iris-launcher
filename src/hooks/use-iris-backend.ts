/**
 * React Query hooks for IRISVOICE backend data
 */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { irisApi } from "@/lib/iris-api";
import { useApp } from "@/contexts/AppContext";

const STALE = 10_000; // 10 s

// git, github, source, worktree and diff routes return 403 in Personal mode,
// so their queries only run in Developer mode.
function useDevMode() {
  return useApp().mode === "developer";
}

export function useGitStatus() {
  const dev = useDevMode();
  return useQuery({
    queryKey: ["iris", "git", "status"],
    queryFn: () => irisApi.getGitStatus(),
    refetchInterval: 60_000, // reduced from 15s
    staleTime: STALE,
    retry: false,
    enabled: dev,
  });
}

export function useGitLog(limit = 20) {
  const dev = useDevMode();
  return useQuery({
    queryKey: ["iris", "git", "log", limit],
    queryFn: () => irisApi.getGitLog(limit),
    refetchInterval: 60_000, // reduced from 30s
    staleTime: STALE,
    retry: false,
    enabled: dev,
  });
}

export function useCommitAll() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (message: string) => irisApi.commitAll(message),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["iris", "git"] });
    },
  });
}

export function usePendingWrites() {
  const dev = useDevMode();
  return useQuery({
    queryKey: ["iris", "diff", "pending"],
    queryFn: () => irisApi.getPendingWrites(),
    refetchInterval: 30_000, // reduced from 5s
    staleTime: 0,
    retry: false,
    enabled: dev,
  });
}

export function useApproveWrite() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => irisApi.approveWrite(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["iris", "diff"] });
      qc.invalidateQueries({ queryKey: ["iris", "git"] });
    },
  });
}

export function useRejectWrite() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => irisApi.rejectWrite(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["iris", "diff"] });
    },
  });
}

export function useProjects() {
  return useQuery({
    queryKey: ["iris", "projects"],
    queryFn: () => irisApi.getProjects(),
    staleTime: 60_000,
    retry: false,
  });
}

// GitHub hooks
export function useWorktreeStatus() {
  const dev = useDevMode();
  return useQuery({
    queryKey: ["iris", "worktree", "status"],
    queryFn: () => irisApi.getWorktreeStatus(),
    refetchInterval: 30_000,
    staleTime: STALE,
    retry: false,
    enabled: dev,
  });
}

export function useGitHubStatus() {
  const dev = useDevMode();
  return useQuery({
    queryKey: ["iris", "github", "status"],
    queryFn: () => irisApi.getGitHubStatus(),
    refetchInterval: 10_000,
    staleTime: 0,
    retry: false,
    enabled: dev,
  });
}

export function useGitHubRepos() {
  return useQuery({
    queryKey: ["iris", "github", "repos"],
    queryFn: () => irisApi.getGitHubRepos(),
    staleTime: 60_000,
    retry: false,
    enabled: false, // manual fetch after connect
  });
}

export function useGitHubConnect() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (token: string) => irisApi.connectGitHub(token),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["iris", "github"] });
    },
  });
}

export function useGitHubDisconnect() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => irisApi.disconnectGitHub(),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["iris", "github"] });
    },
  });
}

export function useListSSHKeys() {
  const dev = useDevMode();
  return useQuery({
    queryKey: ["iris", "github", "ssh-keys"],
    queryFn: () => irisApi.listSSHKeys(),
    staleTime: 30_000,
    retry: false,
    enabled: dev,
  });
}

export function useDeleteSSHKey() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => irisApi.deleteSSHKey(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["iris", "github", "ssh-keys"] });
    },
  });
}
