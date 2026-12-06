import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { useApp } from "@/contexts/AppContext";
import { irisApi } from "@/lib/iris-api";
import {
  Github, Link, Unlink, GitBranch, Lock, Globe, CheckCircle,
  ExternalLink, KeyRound, Copy, Trash2,
} from "lucide-react";
import { SectionHeader, StatusBadge } from "@/components/dashboard/DashboardPrimitives";
import { LiquidIcon } from "@/components/dashboard/LiquidIcon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageTransition } from "@/components/dashboard/PageTransition";
import { AgentOrb } from "@/components/dashboard/AgentOrb";
import { motion } from "framer-motion";
import { timeAgo } from "@/lib/utils";
import {
  useGitHubStatus,
  useGitHubRepos,
  useGitHubConnect,
  useGitHubDisconnect,
  useListSSHKeys,
  useDeleteSSHKey,
} from "@/hooks/use-iris-backend";

const GitHubPage = () => {
  const { setGitHubConnected, mode } = useApp();
  const [selectedRepo, setSelectedRepo] = useState<string | null>(null);
  const [sourcePath, setSourcePath] = useState<string | null>(null);
  const [cloneState, setCloneState] = useState<string>("idle");
  const [cloneDetail, setCloneDetail] = useState("");
  const [sourceError, setSourceError] = useState("");
  const [clonePath, setClonePath] = useState(() => localStorage.getItem("iris-source-folder") || "");
  const [tokenInput, setTokenInput] = useState("");

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const { data: statusData } = useGitHubStatus();
  const { data: reposData, refetch: refetchRepos } = useGitHubRepos();
  const connect = useGitHubConnect();
  const disconnect = useGitHubDisconnect();
  const { data: sshData } = useListSSHKeys();
  const deleteKey = useDeleteSSHKey();

  const isConnected = statusData?.connected ?? false;
  const user = statusData?.user;
  const limitedToken = isConnected && !user?.login;
  const repos = reposData?.repos ?? [];
  const sshKeys = sshData?.keys ?? [];

  // Sync with AppContext + fetch repos when connected
  useEffect(() => {
    setGitHubConnected(isConnected);
    if (isConnected) {
      refetchRepos();
    }
  }, [isConnected, setGitHubConnected, refetchRepos]);

  const handleConnect = () => {
    if (!tokenInput.trim()) return;
    connect.mutate(tokenInput.trim(), {
      onSuccess: (data) => {
        if (data.status === "ok") {
          setTokenInput("");
          refetchRepos();
        } else {
          toast.error(`GitHub connect failed: ${data.error ?? "unknown error"}`);
        }
      },
      onError: (err) => {
        toast.error(`GitHub connect failed: ${err.message}`);
      },
    });
  };

  const handleDisconnect = () => {
    disconnect.mutate(undefined, {
      onSuccess: () => {
        setSelectedRepo(null);
      },
    });
  };

  // The chosen folder persists across navigation, so it does not revert.
  useEffect(() => { localStorage.setItem("iris-source-folder", clonePath); }, [clonePath]);

  // The selected source lives in the backend, so it survives navigation and
  // restarts. Read it on mount and after a clone completes.
  const loadSource = () => {
    irisApi.getSourceInfo().then((info) => {
      setSelectedRepo(info.repo ?? null);
      setSourcePath(info.is_backend_repo ? null : info.path);
    }).catch(() => {});
  };
  useEffect(() => { if (mode === "developer") loadSource(); }, [mode]);

  // Shared polling for clone and worktree jobs, with a real cancel action.
  const jobRef = useRef("");
  const pollJob = (jobId: string) => {
    jobRef.current = jobId;
    const poll = window.setInterval(async () => {
      try {
        const s = await irisApi.getCloneStatus(jobId);
        setCloneState(s.state);
        setCloneDetail(s.detail || "");
        if (s.state === "done" || s.state === "error" || s.state === "cancelled") {
          window.clearInterval(poll);
          jobRef.current = "";
          if (s.state === "error") setSourceError(s.error || "Clone failed.");
          else if (s.state === "done") loadSource();
        }
      } catch { /* backend busy — keep polling */ }
    }, 1500);
  };
  const handleCancel = async () => {
    if (!jobRef.current) return;
    await irisApi.cancelSourceJob(jobRef.current).catch(() => {});
  };

  const handleSelectRepo = async (repoName: string) => {
    setSourceError("");
    setSelectedRepo(repoName);
    setCloneState("starting");
    setCloneDetail("Checking access…");
    try {
      const result = await irisApi.selectGitHubRepo(repoName);
      if (!result.ok) { setSourceError(result.error || "Could not select that repo."); setCloneState("idle"); return; }
      setSourcePath(result.path);
      if (result.state === "done") { setCloneState("done"); setCloneDetail("Ready"); loadSource(); return; }
      pollJob(result.job!);
    } catch (e) {
      setSourceError(e instanceof Error ? e.message : "Could not select that repo.");
      setCloneState("idle");
    }
  };

  const handleDelete = (id: number) => {
    deleteKey.mutate(id, {
      onError: (e) => toast.error(`Could not delete the key: ${(e as Error).message}`),
    });
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text).catch(() => toast.error("Could not copy to the clipboard"));
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  if (mode !== "developer") {
    return (
      <PageTransition variant="slide-left">
        <SectionHeader title="GitHub Connection" description="Available in Developer mode" />
      </PageTransition>
    );
  }

  return (
    <PageTransition variant="slide-left">
      <div className="space-y-8">
        <SectionHeader
          title="GitHub Connection"
          description="Link a repository to enable Git source control and diff review"
          action={
            isConnected ? (
              <Button
                variant="outline"
                size="sm"
                onClick={handleDisconnect}
                disabled={disconnect.isPending}
                className="font-mono text-xs border-destructive/30 text-destructive hover:bg-destructive/10"
              >
                <Unlink className="h-3.5 w-3.5 mr-1.5" />
                {disconnect.isPending ? "Disconnecting..." : "Disconnect"}
              </Button>
            ) : undefined
          }
        />

        <div className="flex flex-wrap gap-2">
          <StatusBadge
            status={isConnected ? "online" : "offline"}
            label={isConnected ? "GITHUB CONNECTED" : "NOT CONNECTED"}
          />
          {isConnected && user?.login && (
            <StatusBadge status="online" label={`@${user.login.toUpperCase()}`} />
          )}
          {limitedToken && <StatusBadge status="warning" label="CONNECTED (LIMITED TOKEN)" />}
          {sshKeys.length > 0 && (
            <StatusBadge status="online" label={`${sshKeys.length} SSH KEY${sshKeys.length > 1 ? "S" : ""}`} />
          )}
        </div>

        {/* Not connected — show PAT input */}
        {!isConnected && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 max-w-lg mx-auto"
          >
            <div className="flex flex-col items-center justify-center py-8">
              <LiquidIcon color="neutral" size="xl" bounce className="mb-6">
                <Github className="h-10 w-10" />
              </LiquidIcon>
              <h2 className="text-lg font-semibold text-foreground mb-2">Connect to GitHub</h2>
              <p className="text-sm text-muted-foreground text-center max-w-sm mb-8 tracking-wide">
                Paste a Personal Access Token to enable source tracking, commit history, and agent diff reviews.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 space-y-4">
              <p className="text-xs text-muted-foreground tracking-wide">
                Generate a <span className="font-mono text-foreground">fine-grained</span> token from{" "}
                <a href="https://github.com/settings/tokens" target="_blank" rel="noopener noreferrer" className="font-mono text-primary hover:underline">GitHub Settings → Tokens</a> with <span className="font-mono text-foreground">repo</span> scope.
              </p>
              <Input
                type="password"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="github_pat_11XXXXXXXXXXXX..."
                className="font-mono glass-subtle border-0 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary"
              />
              <Button
                className="w-full font-mono bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={!tokenInput.trim() || connect.isPending}
                onClick={handleConnect}
              >
                <Link className="h-4 w-4 mr-2" />
                {connect.isPending ? "Verifying..." : "Connect"}
              </Button>
            </div>
          </motion.div>
        )}

        {/* Agent source — needs no GitHub token, so it is NOT behind the
            connection gate (it used to be, which made "No GitHub token
            needed" unreachable without one). */}
        <div className="mb-6">
            {/* Active source — shown everywhere so the user knows what the agent edits. */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-3">
                <LiquidIcon color="primary" size="sm"><GitBranch className="h-4 w-4" /></LiquidIcon>
                Agent Source
              </h3>
              {selectedRepo || sourcePath ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <StatusBadge status="online" label="ACTIVE SOURCE" />
                    <span className="text-sm font-mono text-foreground">{selectedRepo ?? "Isolated IRIS source"}</span>
                  </div>
                  {sourcePath && <p className="text-[10px] font-mono text-muted-foreground break-all">{sourcePath}</p>}
                  <p className="text-[10px] text-muted-foreground tracking-wide">
                    The agent reads, writes, commits and pushes here. IRIS itself still runs from its own folder.
                  </p>
                  <Button variant="outline" size="sm" className="font-mono text-xs mt-2" onClick={async () => {
                    await irisApi.resetSource();
                    setSelectedRepo(null); setSourcePath(null);
                  }}>
                    Reset to IRIS install folder
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-muted-foreground">Give the agent its own copy of the IRIS source. No GitHub token needed.</p>
              <div>
                <label htmlFor="clone-path" className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider block mb-1.5">
                  Folder for the isolated source (leave empty for the default)
                </label>
                <Input
                  id="clone-path"
                  value={clonePath}
                  onChange={(e) => setClonePath(e.target.value)}
                  placeholder="Documents\IRIS\repos\<repo name>"
                  className="font-mono text-xs glass-subtle border-0 text-foreground"
                />
                <p className="text-[10px] text-muted-foreground mt-1">
                  Used only by "Create isolated source". Choosing a repository below does not use this folder.
                </p>
                <Button variant="outline" size="sm" className="font-mono text-[10px] mt-2" onClick={async () => {
                  try {
                    const { open } = await import("@tauri-apps/plugin-dialog");
                    const dir = await open({ directory: true, multiple: false, title: "Choose a folder for the agent source" });
                    if (typeof dir === "string") setClonePath(dir);
                  } catch (e) { toast.error("The folder picker is only available in the IRIS desktop app."); console.warn("folder picker unavailable", e); }
                }}>
                  Browse…
                </Button>
              </div>

                  <Button className="font-mono bg-primary text-primary-foreground hover:bg-primary/90" size="sm" disabled={cloneState !== "idle" && cloneState !== "done"} onClick={async () => {
                    setSourceError("");
                    setCloneState("creating");
                    setCloneDetail("Creating an isolated worktree…");
                    try {
                      const r = await irisApi.createIsolatedSource(clonePath.trim() || undefined);
                      if (!r.ok) { setSourceError(r.error || "Could not create the source."); setCloneState("idle"); return; }
                      pollJob(r.job);
                    } catch (e) {
                      setSourceError(e instanceof Error ? e.message : "Could not create the source.");
                      setCloneState("idle");
                    }
                  }}>
                    Create isolated source
                  </Button>
                </div>
              )}
              {cloneState !== "idle" && cloneState !== "done" && (
                <div className="mt-3 flex items-center gap-3">
                  <AgentOrb active size="sm" />
                  <div>
                    <p className="text-xs font-mono text-primary">Preparing source… {cloneState}</p>
                    <p className="text-[10px] font-mono text-muted-foreground truncate max-w-md">{cloneDetail}</p>
                    <Button variant="outline" size="sm" className="font-mono text-[10px] mt-2" onClick={handleCancel}>
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
              {sourceError && <p className="mt-3 text-xs font-mono text-destructive">{sourceError}</p>}
            </div>
        </div>

        {/* Connected — select repo */}
        {isConnected && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            {/* Repo selection */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-foreground mb-5 flex items-center gap-3">
                <LiquidIcon color="primary" size="sm">
                  <GitBranch className="h-4 w-4" />
                </LiquidIcon>
                Select Repository
              </h3>
              {repos.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground text-sm">
                  No repositories found. Ensure your token has repo scope.
                </div>
              ) : (
                <div className="glass-card rounded-2xl divide-y divide-border overflow-hidden">
                  {repos.map((repo, i) => (
                    <motion.button
                      key={repo.full_name}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06, type: "spring", stiffness: 300, damping: 25 }}
                      onClick={() => handleSelectRepo(repo.full_name)}
                      className={`w-full flex items-center justify-between p-4 text-left transition-colors hover:bg-muted/30 ${
                        selectedRepo === repo.full_name ? "bg-primary/5" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-8 w-8 rounded-xl flex items-center justify-center ${
                            selectedRepo === repo.full_name
                              ? "liquid-icon liquid-icon-primary"
                              : "glass-subtle"
                          }`}
                        >
                          <Github
                            className={`h-4 w-4 ${
                              selectedRepo === repo.full_name ? "text-primary" : "text-muted-foreground"
                            }`}
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-mono font-medium text-foreground">{repo.name}</p>
                            {repo.visibility === "public" ? (
                              <Globe className="h-3 w-3 text-muted-foreground" />
                            ) : (
                              <Lock className="h-3 w-3 text-muted-foreground" />
                            )}
                            <span className="text-[9px] font-mono text-muted-foreground">{repo.visibility}</span>
                          </div>
                          <p className="text-[10px] font-mono text-muted-foreground">
                            {repo.default_branch} · updated {repo.updated_at ? timeAgo(repo.updated_at) : "unknown"}
                          </p>
                        </div>
                      </div>
                      {selectedRepo === repo.full_name && <CheckCircle className="h-4 w-4 text-primary" />}
                    </motion.button>
                  ))}
                </div>
              )}
            </div>

            {/* What's enabled */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-foreground mb-5 flex items-center gap-3">
                <LiquidIcon color="primary" size="sm">
                  <GitBranch className="h-4 w-4" />
                </LiquidIcon>
                What the Developer Pages Do
              </h3>
              <div className="space-y-3">
                {[
                  { label: "Git & Source Control", desc: "View commit history, branch status, and uncommitted changes" },
                  { label: "Diff Review", desc: "Review and approve/reject agent-proposed code changes before commit" },
                ].map((feature, i) => (
                  <motion.div
                    key={feature.label}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06, type: "spring", stiffness: 300, damping: 25 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="h-4 w-4 text-success mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-mono text-foreground">{feature.label}</p>
                      <p className="text-[10px] text-muted-foreground tracking-wide">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* SSH Key Management */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-3">
                  <LiquidIcon color="accent" size="sm">
                    <KeyRound className="h-4 w-4" />
                  </LiquidIcon>
                  SSH Keys
                </h3>
              </div>

              {(
                <>
                  {sshKeys.length === 0 ? (
                    <div className="text-center py-8">
                      <LiquidIcon color="neutral" size="lg" bounce={false} className="mx-auto mb-3 opacity-40">
                        <KeyRound className="h-6 w-6" />
                      </LiquidIcon>
                      <p className="text-sm text-muted-foreground">No SSH keys on this GitHub account</p>
                      <p className="text-[10px] text-muted-foreground mt-1 tracking-wide">
                        Add keys on GitHub under Settings, SSH keys
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {sshKeys.map((key) => (
                        <motion.div
                          key={key.id}
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ type: "spring", stiffness: 300, damping: 25 }}
                          className="glass-subtle rounded-xl p-3 flex items-center justify-between group"
                        >
                          <div className="flex items-center gap-3">
                            <LiquidIcon color="accent" size="sm" bounce={false}>
                              <KeyRound className="h-4 w-4" />
                            </LiquidIcon>
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-mono font-medium text-foreground">{key.title}</p>
                                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-md glass-subtle text-muted-foreground">
                                  {(key.key ?? "").split(" ")[0].replace(/^ssh-/, "").toUpperCase() || "KEY"}
                                </span>
                              </div>
                              <p className="text-[10px] font-mono text-muted-foreground truncate max-w-xs">{key.key}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => handleCopy(key.key, String(key.id))}
                            >
                              {copiedKey === String(key.id) ? (
                                <CheckCircle className="h-3.5 w-3.5 text-success" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" />
                              )}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => handleDelete(key.id)}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </>
              )}

            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <LiquidIcon color="warning" size="sm" bounce={false}>
                  <ExternalLink className="h-4 w-4" />
                </LiquidIcon>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p className="font-semibold text-foreground text-sm">Quick Links</p>
                  <p>Manage your GitHub settings, SSH keys, and access tokens directly on GitHub.</p>
                  <div className="flex gap-3 mt-2">
                    <a href="https://github.com/settings/tokens" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-mono">
                      Tokens
                    </a>
                    <a href="https://github.com/settings/keys" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-mono">
                      SSH Keys
                    </a>
                    <a href="https://github.com/settings/repositories" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-mono">
                      Repositories
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
};

export default GitHubPage;
