import { FolderGit2, GitCommit, RotateCcw, AlertTriangle, Wifi, WifiOff, GitBranch, Container } from "lucide-react";
import { SectionHeader, StatusBadge, MetricCard } from "@/components/dashboard/DashboardPrimitives";
import { LiquidIcon } from "@/components/dashboard/LiquidIcon";
import { Button } from "@/components/ui/button";
import { PageTransition } from "@/components/dashboard/PageTransition";
import GitHubGate from "@/components/dashboard/GitHubGate";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useGitStatus, useGitLog, useCommitAll, useRollback, useBackendOnline, useWorktreeStatus } from "@/hooks/use-iris-backend";
import { irisApi } from "@/lib/iris-api";

const GitPage = () => {
  const { data: online } = useBackendOnline();
  const { data: statusData, isLoading: statusLoading, error: statusError } = useGitStatus();
  const { data: logData, isLoading: logLoading } = useGitLog(10);
  const commitAll = useCommitAll();
  const rollback = useRollback();
  const [commitMessage, setCommitMessage] = useState("");
  const [source, setSource] = useState<{ path: string; repo: string | null; is_backend_repo: boolean } | null>(null);
  useEffect(() => {
    irisApi.getSourceInfo().then(setSource).catch(() => {});
  }, []);

  const gitStatus = statusData?.error || !statusData ? null : {
    clean: !!statusData.clean,
    branch: statusData.branch ?? null,
    lastCommit: statusData.lastCommit ?? null,
    lastCommitMessage: statusData.lastCommitMessage ?? null,
    lastGoodCommit: statusData.lastGoodCommit ?? null,
    uncommittedFiles: Array.isArray(statusData.uncommittedFiles) ? statusData.uncommittedFiles : [],
  };
  const commits = logData?.commits ?? [];
  const { data: wtData, isLoading: wtLoading } = useWorktreeStatus();
  const worktree = wtData && typeof wtData === 'object' && 'exists' in wtData
    ? { exists: !!wtData.exists, branch: wtData.branch ?? null, worktree_path: wtData.worktree_path ?? null, uncommitted_files: Array.isArray(wtData.uncommitted_files) ? wtData.uncommitted_files : [], diff_summary: wtData.diff_summary ?? "" }
    : { exists: false, branch: null, worktree_path: null, uncommitted_files: [], diff_summary: "" };

  const handleCommitAll = () => {
    const msg = commitMessage.trim() || "user: manual commit from iris-launcher";
    commitAll.mutate(msg, {
      onSuccess: () => setCommitMessage(""),
    });
  };

  const handleRollback = () => {
    if (!gitStatus?.lastGoodCommit) return;
    rollback.mutate(gitStatus.lastGoodCommit);
  };

  return (
    <GitHubGate>
      <PageTransition variant="slide-up">
        <div className="space-y-8">
          <SectionHeader
            title="Git & Source Control"
            description="Developer Mode — every agent write is a recoverable git commit"
            action={
              <div className="flex gap-2 items-center">
                {online === false && (
                  <span className="flex items-center gap-1 text-[10px] font-mono text-warning">
                    <WifiOff className="h-3 w-3" />IRIS offline
                  </span>
                )}
                {online && (
                  <span className="flex items-center gap-1 text-[10px] font-mono text-success">
                    <Wifi className="h-3 w-3" />Live
                  </span>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  className="font-mono text-xs border-primary/30 text-primary hover:bg-primary/10"
                  disabled={!gitStatus || commitAll.isPending}
                  onClick={handleCommitAll}
                >
                  <GitCommit className="h-3.5 w-3.5 mr-1.5" />
                  {commitAll.isPending ? "Committing..." : "Commit All"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="font-mono text-xs border-warning/30 text-warning hover:bg-warning/10"
                  disabled={!gitStatus?.lastGoodCommit || rollback.isPending}
                  onClick={handleRollback}
                >
                  <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
                  {rollback.isPending ? "Rolling back..." : "Rollback to Good"}
                </Button>
              </div>
            }
          />

          {statusLoading && (
            <div className="text-xs font-mono text-muted-foreground animate-pulse">Loading git status…</div>
          )}

          {(statusError || statusData?.error) && (
            <div className="glass-card rounded-2xl p-4 border-destructive/20">
              <p className="text-xs font-mono text-destructive">
                Failed to load git status — is IRIS backend running?
              </p>
            </div>
          )}

          {gitStatus && (
            <>
              <div className="flex flex-wrap gap-2">
                <StatusBadge
                  status={gitStatus.clean ? "online" : "warning"}
                  label={gitStatus.clean ? "CLEAN" : "UNCOMMITTED CHANGES"}
                />
                <StatusBadge status="online" label={`BRANCH: ${gitStatus.branch.toUpperCase()}`} />
              </div>
              {source && (
                <div className="glass-subtle rounded-xl p-3 mt-3">
                  <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Agent source</p>
                  <p className="text-xs font-mono text-foreground mt-1 break-all">
                    {source.repo || (source.is_backend_repo ? "IRIS install folder" : source.path)}
                  </p>
                  {!source.is_backend_repo && <p className="text-[10px] font-mono text-muted-foreground mt-0.5 break-all">{source.path}</p>}
                </div>
              )}

              {/* Worktree Isolation Banner */}
              {!wtLoading && (
                <div className={`glass-card rounded-2xl p-4 border ${worktree.exists ? "border-success/20" : "border-muted/20"}`}>
                  <div className="flex items-center gap-3">
                    <LiquidIcon color={worktree.exists ? "success" : "neutral"} size="sm">
                      {worktree.exists ? <Container className="h-4 w-4" /> : <GitBranch className="h-4 w-4" />}
                    </LiquidIcon>
                    <div className="flex-1">
                      <h3 className="text-xs font-semibold text-foreground">
                        {worktree.exists ? "Worktree Isolation Active" : "No Worktree — Personal Mode or Not Set Up"}
                      </h3>
                      {worktree.exists && worktree.worktree_path && (
                        <p className="text-[10px] font-mono text-muted-foreground mt-0.5 truncate">
                          {worktree.worktree_path}
                        </p>
                      )}
                    </div>
                    {worktree.exists && worktree.branch && (
                      <span className="text-[10px] font-mono px-2 py-1 rounded-md bg-success/10 text-success border border-success/20">
                        {worktree.branch}
                      </span>
                    )}
                  </div>
                  {worktree.exists && worktree.uncommitted_files.length > 0 && (
                    <div className="mt-3 space-y-1 border-t border-border pt-3">
                      <p className="text-[10px] font-mono text-muted-foreground">Sandbox uncommitted files:</p>
                      {worktree.uncommitted_files.map((f) => (
                        <div key={f.path} className="flex items-center gap-2 py-1 px-2 glass-subtle rounded-lg">
                          <span className="text-[10px] font-mono text-warning">{f.status}</span>
                          <span className="text-[10px] font-mono text-foreground truncate">{f.path}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <MetricCard
                  label="Last Commit"
                  value={gitStatus.lastCommit}
                  icon={<GitCommit className="h-4 w-4" />}
                  accent="primary"
                  subtitle={gitStatus.lastCommitMessage}
                />
                <MetricCard
                  label="Last Good"
                  value={gitStatus.lastGoodCommit}
                  icon={<FolderGit2 className="h-4 w-4" />}
                  accent="success"
                  subtitle="Verified build"
                />
                <MetricCard
                  label="Uncommitted"
                  value={gitStatus.uncommittedFiles.length}
                  icon={<AlertTriangle className="h-4 w-4" />}
                  accent={gitStatus.uncommittedFiles.length > 0 ? "warning" : "success"}
                  subtitle="Modified files"
                />
              </div>

              {gitStatus.uncommittedFiles.length > 0 && (
                <div className="glass-card rounded-2xl p-6 border-warning/15 space-y-4">
                  <h3 className="text-sm font-semibold text-foreground flex items-center gap-3">
                    <LiquidIcon color="warning" size="sm">
                      <AlertTriangle className="h-4 w-4" />
                    </LiquidIcon>
                    Uncommitted Files
                  </h3>
                  <div className="space-y-1">
                    {gitStatus.uncommittedFiles.map((file) => (
                      <div key={file} className="flex items-center gap-2 py-1.5 px-3 glass-subtle rounded-xl">
                        <span className="text-[10px] font-mono text-warning">M</span>
                        <span className="text-xs font-mono text-foreground">{file}</span>
                      </div>
                    ))}
                  </div>
                  {/* Quick commit with custom message */}
                  <div className="flex gap-2">
                    <input
                      value={commitMessage}
                      onChange={(e) => setCommitMessage(e.target.value)}
                      placeholder="Commit message (optional)"
                      className="flex-1 bg-transparent border border-border rounded-xl px-3 py-1.5 text-xs font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
                      onKeyDown={(e) => e.key === "Enter" && handleCommitAll()}
                    />
                    <Button
                      size="sm"
                      className="font-mono text-xs bg-primary/15 border border-primary/25 text-primary hover:bg-primary/25"
                      onClick={handleCommitAll}
                      disabled={commitAll.isPending}
                    >
                      <GitCommit className="h-3 w-3 mr-1" />
                      Commit
                    </Button>
                  </div>
                  {commitAll.isError && (
                    <p className="text-xs font-mono text-destructive">
                      Commit failed: {(commitAll.error as Error).message}
                    </p>
                  )}
                </div>
              )}
            </>
          )}

          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-foreground mb-5">Commit History</h3>
            {logLoading ? (
              <div className="text-xs font-mono text-muted-foreground animate-pulse">Loading…</div>
            ) : (
              <div className="space-y-1">
                {commits.map((commit, i) => (
                  <motion.div
                    key={commit.hash}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, type: "spring" as const, stiffness: 300, damping: 25 }}
                    className="flex items-center gap-3 py-2.5 border-b border-border last:border-0 hover:bg-muted/30 rounded-lg px-2 -mx-2 transition-colors"
                  >
                    <span className="font-mono text-xs text-primary w-16">{commit.hash}</span>
                    <span className="text-xs font-mono text-foreground flex-1">{commit.message}</span>
                    <span className="text-[10px] font-mono text-muted-foreground">{commit.time}</span>
                    {commit.auto && (
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-md glass-subtle text-muted-foreground">
                        AUTO
                      </span>
                    )}
                  </motion.div>
                ))}
                {commits.length === 0 && (
                  <p className="text-xs text-muted-foreground text-center py-4">No commits found</p>
                )}
              </div>
            )}
          </div>
        </div>
      </PageTransition>
    </GitHubGate>
  );
};

export default GitPage;
