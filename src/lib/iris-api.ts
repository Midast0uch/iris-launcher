/**
 * IRISVOICE backend API client
 * Base URL from environment variable or default to 127.0.0.1:8090
 */

const BASE = import.meta.env.VITE_IRIS_BACKEND_URL || "http://127.0.0.1:8090";

export interface GitStatus {
  branch: string;
  clean: boolean;
  modified: string[];
  untracked: string[];
  files: Array<{ status: string; path: string }>;
  lastCommit: string;
  lastCommitMessage: string;
  lastCommitTime: string;
  error?: string;
}

export interface GitCommit {
  hash: string;
  message: string;
  author: string;
  date: string;
  time: string;
}

export interface PendingWrite {
  id: string;
  session_id?: string;
  status?: string;
  path: string;
  diff: string;
  description: string;
  timestamp: string;
  content?: string;
}

export interface LauncherStatus {
  mode: string;
  sourceValid: boolean;
  agentActive: boolean;
  pendingWrites: number;
  uptime: string;
  uptimeSeconds: number | null;
  /** What the user asked in the turn that runs now. */
  workingOn?: string | null;
  thinksWith?: { model: string; local: boolean } | null;
  /** The words that wake IRIS; null when it does not listen for them. */
  wakePhrase?: string | null;
}

export interface ThreadSummary {
  id: string;
  title: string;
  pinned: boolean;
  updated_at: string;
  strand_count: number;
  message_count: number;
  last_preview: string;
}

export interface NotificationRow {
  id: string;
  /** "completion" is a long job that is done. */
  type: string;
  title: string;
  message: string;
  timestamp: number;
  /** "chat:<conversation>:<turn>" when it belongs to a conversation. */
  link?: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  updated_at: string;
  visibility: "public" | "private" | "internal";
  default_branch: string;
  html_url: string;
}

export interface SSHKey {
  id: number;
  title: string;
  key: string;
}

export interface NetworkStatus {
  _detected_state: "not_installed" | "stopped" | "not_connected" | "connected";
  tailscale: { connected: boolean; ip: string | null; machine_name: string; tailnet_name: string };
  urls: Record<string, string>;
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
  driveType?: "local" | "usb" | "network";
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

  getPendingWrites: () =>
    apiFetch<{ writes: PendingWrite[] }>("/api/diff/pending"),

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

  getThreads: () => apiFetch<ThreadSummary[]>("/api/threads"),

  getNotifications: (limit = 30) =>
    apiFetch<{ notifications: NotificationRow[] }>(`/api/notifications?limit=${limit}`),

  getMode: () => apiFetch<{ mode: string }>("/api/mode"),

  setMode: (mode: "personal" | "developer") =>
    apiFetch<{ status: string; mode: string }>("/api/mode", {
      method: "POST",
      body: JSON.stringify({ mode }),
    }),

  // GET /health: 200 = ready, 503 = starting, network error = offline.
  getHealthStatus: async (): Promise<"ready" | "starting" | "offline"> => {
    try {
      const res = await fetch(`${BASE}/health`, { signal: AbortSignal.timeout(2000) });
      if (res.ok) return "ready";
      return res.status === 503 ? "starting" : "offline";
    } catch {
      return "offline";
    }
  },

  // GitHub PAT + API
  getGitHubStatus: () =>
    apiFetch<{ connected: boolean; user: { login: string | null; avatar_url: string; limited?: boolean } }>(
      "/api/github/status"
    ),

  connectGitHub: (token: string) =>
    apiFetch<{ status: string; login?: string | null; avatar_url?: string; limited?: boolean; error?: string }>(
      "/api/github/connect",
      {
        method: "POST",
        body: JSON.stringify({ token }),
      }
    ),

  disconnectGitHub: () =>
    apiFetch<{ status: string }>("/api/github/disconnect", { method: "POST" }),

  getGitHubRepos: () =>
    apiFetch<{ repos: GitHubRepo[] }>("/api/github/repos"),

  selectGitHubRepo: (full_name: string) =>
    apiFetch<{ ok: boolean; state: string; job?: string; path: string; repo: string; error?: string }>(
      "/api/github/select-repo",
      { method: "POST", body: JSON.stringify({ full_name }) },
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

  listSSHKeys: () => apiFetch<{ keys: SSHKey[] }>("/api/github/ssh-keys"),

  deleteSSHKey: (id: number) =>
    apiFetch<{ status: string }>("/api/github/ssh-keys/delete", {
      method: "POST",
      body: JSON.stringify({ id }),
    }),

  // Network / Tailscale
  getNetworkStatus: () => apiFetch<NetworkStatus>("/api/network/status"),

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

  // store=false: the phrase is returned but not saved. Home saves it through
  // importDilithium only after the user confirms the words, so a cancelled
  // flow never replaces the active identity.
  generateDilithium: () => apiFetch<{ ok: boolean; phrase: string; public_key: string }>(
    "/api/memory/dilithium/generate?store=false",
    { method: "POST" },
  ),

  // Check a phrase against the stored identity. Stores nothing.
  verifyDilithium: (phrase: string) => apiFetch<{ ok: boolean; matches: boolean }>(
    "/api/memory/dilithium/verify",
    { method: "POST", body: JSON.stringify({ phrase }) },
  ),
};
