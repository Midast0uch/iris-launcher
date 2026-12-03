/**
 * IRISVOICE backend API client
 * Base URL from environment variable or default to localhost:8090
 */

const BASE = import.meta.env.VITE_IRIS_BACKEND_URL || "http://localhost:8090";

export interface GitStatus {
  branch: string;
  clean: boolean;
  lastCommit: string;
  lastCommitMessage: string;
  lastGoodCommit: string;
  uncommittedFiles: string[];
  error?: string;
}

export interface GitCommit {
  hash: string;
  message: string;
  time: string;
  auto: boolean;
}

export interface PendingWrite {
  id: string;
  path: string;
  diff: string;
  description: string;
  timestamp: string;
  content?: string;
}

export interface LauncherStatus {
  mode: string;
  sourceValid: boolean;
  driveConnected: boolean;
  agentActive: boolean;
  pendingWrites: number;
  uptime: string;
  version: string;
}

export interface WorktreeStatus {
  exists: boolean;
  worktree_path: string | null;
  branch: string | null;
  uncommitted_files: Array<{ status: string; path: string }>;
  diff_summary: string;
}

export interface IRISProject {
  id: string;
  name: string;
  path: string;
  mode: "personal" | "developer";
  driveType: "local" | "usb" | "network";
  branch?: string;
  active?: boolean;
}

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`${res.status} ${res.statusText}: ${body}`);
  }
  return res.json() as Promise<T>;
}

export const irisApi = {
  getGitStatus: () => apiFetch<GitStatus>("/api/git/status"),

  getGitLog: (limit = 20) =>
    apiFetch<{ commits: GitCommit[] }>(`/api/git/log?limit=${limit}`),

  commitAll: (message: string) =>
    apiFetch<{ status: string }>("/api/git/commit", {
      method: "POST",
      body: JSON.stringify({ message }),
    }),

  rollback: (target: string) =>
    apiFetch<{ status: string }>("/api/git/rollback", {
      method: "POST",
      body: JSON.stringify({ target }),
    }),

  getPendingWrites: () =>
    apiFetch<{ pending: PendingWrite[] }>("/api/diff/pending"),

  approveWrite: (id: string) =>
    apiFetch<{ status: string }>("/api/diff/approve", {
      method: "POST",
      body: JSON.stringify({ id }),
    }),

  rejectWrite: (id: string) =>
    apiFetch<{ status: string }>("/api/diff/reject", {
      method: "POST",
      body: JSON.stringify({ id }),
    }),

  getProjects: () =>
    apiFetch<{ projects: IRISProject[]; active_project?: string | null }>("/api/projects"),

  setActiveProject: (id: string) =>
    apiFetch<{ status: string; active_project: string }>("/api/projects/active", {
      method: "POST", body: JSON.stringify({ id }),
    }),

  getLauncherStatus: () => apiFetch<LauncherStatus>("/api/launcher/status"),

  getMode: () => apiFetch<{ mode: string }>("/api/mode"),

  setMode: (mode: "personal" | "developer") =>
    apiFetch<{ status: string; mode: string }>("/api/mode", {
      method: "POST",
      body: JSON.stringify({ mode }),
    }),

  isOnline: async (): Promise<boolean> => {
    try {
      const res = await fetch(`${BASE}/api/mode`, {
        method: "GET",
        signal: AbortSignal.timeout(2000),
      });
      return res.ok;
    } catch {
      return false;
    }
  },

  // GitHub PAT + API
  getGitHubStatus: () =>
    apiFetch<{ connected: boolean; user: { login: string; avatar_url: string } }>(
      "/api/github/status"
    ),

  connectGitHub: (token: string) =>
    apiFetch<{ status: string; login?: string; avatar_url?: string; error?: string }>(
      "/api/github/connect",
      {
        method: "POST",
        body: JSON.stringify({ token }),
      }
    ),

  disconnectGitHub: () =>
    apiFetch<{ status: string }>("/api/github/disconnect", { method: "POST" }),

  getGitHubRepos: () =>
    apiFetch<{ repos: Array<{ name: string; full_name: string; visibility: string; default_branch: string; updated_at: string; html_url: string }> }>(
      "/api/github/repos"
    ),

  selectGitHubRepo: (full_name: string, path?: string) =>
    apiFetch<{ ok: boolean; state: string; job?: string; path: string; repo: string; error?: string }>(
      "/api/github/select-repo",
      { method: "POST", body: JSON.stringify({ full_name, path }) },
    ),

  getCloneStatus: (job: string) =>
    apiFetch<{ state: string; detail?: string; error?: string; path?: string }>(
      `/api/github/clone-status?job=${encodeURIComponent(job)}`,
    ),

  getSourceInfo: () =>
    apiFetch<{ path: string; repo: string | null; is_backend_repo: boolean }>(
      "/api/source/info",
    ),

  createIsolatedSource: (path?: string) =>
    apiFetch<{ ok: boolean; job: string; state: string; error?: string }>(
      "/api/source/create",
      { method: "POST", body: JSON.stringify({ path }) },
    ),

  cancelSourceJob: (job: string) =>
    apiFetch<{ ok: boolean; state: string; error?: string }>(
      "/api/source/cancel",
      { method: "POST", body: JSON.stringify({ job }) },
    ),

  resetSource: () =>
    apiFetch<{ ok: boolean; path: string; repo: string | null; is_backend_repo: boolean }>(
      "/api/source/reset",
      { method: "POST" },
    ),

  generateSSHKey: (name: string, type: string) =>
    apiFetch<{ status: string; public_key?: string; fingerprint?: string; error?: string }>(
      "/api/github/ssh-keys/generate",
      {
        method: "POST",
        body: JSON.stringify({ name, type }),
      }
    ),

  listSSHKeys: () =>
    apiFetch<{ keys: Array<{ name: string; type: string; fingerprint: string; public_key: string }> }>(
      "/api/github/ssh-keys"
    ),

  deleteSSHKey: (name: string) =>
    apiFetch<{ status: string }>("/api/github/ssh-keys/delete", {
      method: "POST",
      body: JSON.stringify({ name }),
    }),

  // Network / Tailscale
  getNetworkStatus: () =>
    apiFetch<{
      tailscale: { connected: boolean; ip: string | null; machine_name: string; tailnet_name: string };
      urls: { chat: string; launcher: string; api: string };
    }>("/api/network/status"),

  startTailscale: () =>
    apiFetch<{
      started: boolean;
      service_running: boolean;
      error: string | null;
      status: unknown;
    }>("/api/network/tailscale/start", { method: "POST" }),

  getWorktreeStatus: () => apiFetch<WorktreeStatus>("/api/worktree/status"),

  getQRCodeUrl: (url: string) => `${BASE}/api/network/qrcode?url=${encodeURIComponent(url)}`,

  // Post-quantum identity: the 12-word phrase is the recovery secret. The
  // backend stores only its derived seed in the OS keychain; no endpoint
  // returns the seed or the private key.
  getDilithiumStatus: () => apiFetch<{
    configured: boolean;
    source: 'keyring' | 'env' | 'none';
    key_source: string;
    public_key?: string;
  }>("/api/memory/dilithium/status"),

  importDilithium: (phrase: string) => apiFetch<{ ok: boolean; public_key: string }>(
    "/api/memory/dilithium/import",
    { method: "POST", body: JSON.stringify({ phrase }) },
  ),

  generateDilithium: () => apiFetch<{ ok: boolean; phrase: string; public_key: string }>(
    "/api/memory/dilithium/generate",
    { method: "POST" },
  ),
};
