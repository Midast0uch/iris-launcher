import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Note, Page, Panel, Pick, Row } from "@/components/home/ui";
import { useApp } from "@/contexts/AppContext";
import {
  useDeleteSSHKey, useGitHubConnect, useGitHubDisconnect, useGitHubRepos, useGitHubStatus, useListSSHKeys,
} from "@/hooks/use-iris-backend";
import { irisApi } from "@/lib/iris-api";
import { ago } from "@/lib/utils";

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
  const { data: reposData, isError: reposError, refetch: refetchRepos } = useGitHubRepos();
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

  const making = cloneState !== "idle" && cloneState !== "done" && cloneState !== "error" && cloneState !== "cancelled";

  const pickFolder = async () => {
    try {
      const { open } = await import("@tauri-apps/plugin-dialog");
      const dir = await open({ directory: true, multiple: false, title: "Choose a folder for the copy" });
      if (typeof dir === "string") setClonePath(dir);
    } catch (e) {
      toast.error("You can choose a folder only in the IRIS desktop app.");
      console.warn("[IRIS] folder picker unavailable:", e);
    }
  };

  const makeCopy = async () => {
    setSourceError("");
    setCloneState("creating");
    setCloneDetail("Making a copy of its own…");
    try {
      const r = await irisApi.createIsolatedSource(clonePath.trim() || undefined);
      if (!r.ok) { setSourceError(r.error || "The copy could not be made."); setCloneState("idle"); return; }
      pollJob(r.job);
    } catch (e) {
      setSourceError(e instanceof Error ? e.message : "The copy could not be made.");
      setCloneState("idle");
    }
  };

  const goBack = async () => {
    try {
      await irisApi.resetSource();
      setSelectedRepo(null); setSourcePath(null);
    } catch (e) {
      toast.error(`The folder was not changed: ${(e as Error).message}`);
    }
  };

  return (
    <Page title="GitHub" lead="Connect GitHub, and IRIS can keep its code there. You also choose here where IRIS works on its code.">
      <h2 style={{ marginTop: 0 }}>Your account</h2>
      <Panel>
        {isConnected ? (
          <Row title={user?.login ? `Connected as ${user.login}` : "Connected"} text={limitedToken ? "This token may do only a few things. GitHub does not say whose it is." : "IRIS may read and write the repositories that your token allows."}>
            <button type="button" className="ih-two bad" onClick={handleDisconnect} disabled={disconnect.isPending}>{disconnect.isPending ? "Disconnecting…" : "Disconnect"}</button>
          </Row>
        ) : (
          <div className="ih-pad">
            <b>Not connected</b>
            <p style={{ margin: "2px 0 14px", color: "var(--ih-soft)" }}>
              Make a fine-grained token in <a href="https://github.com/settings/tokens" target="_blank" rel="noopener noreferrer">GitHub’s settings</a>, with the scope <code>repo</code>, and paste it here.
            </p>
            <form className="ih-acts" style={{ flexWrap: "nowrap" }} onSubmit={(e) => { e.preventDefault(); if (!connect.isPending) handleConnect(); }}>
              <input className="ih-field" type="password" autoComplete="off" value={tokenInput} onChange={(e) => setTokenInput(e.target.value)} placeholder="Your token" aria-label="GitHub token" />
              <button type="submit" className="ih-go" disabled={!tokenInput.trim() || connect.isPending}>{connect.isPending ? "Checking…" : "Connect"}</button>
            </form>
          </div>
        )}
      </Panel>

      {/* Needs no token, so it does not wait for the connection. */}
      <h2>Where IRIS works on its code</h2>
      <Panel>
        {selectedRepo || sourcePath ? (
          <Row title={selectedRepo ?? "A copy of its own"} text={<>{sourcePath && <><code>{sourcePath}</code><br /></>}IRIS reads, writes and saves here. The IRIS that runs stays in its own folder.</>}>
            <button type="button" className="ih-two" onClick={() => void goBack()}>Use the first folder again</button>
          </Row>
        ) : (
          <div className="ih-pad">
            <b>Give IRIS a copy of its own code</b>
            <p style={{ margin: "2px 0 14px", color: "var(--ih-soft)" }}>Then it cannot break the IRIS that runs. You need no GitHub account for this.</p>
            <div className="ih-acts" style={{ flexWrap: "nowrap" }}>
              <input className="ih-field" value={clonePath} onChange={(e) => setClonePath(e.target.value)} placeholder="Folder (leave it empty for the usual one)" aria-label="Folder for the copy" />
              <button type="button" className="ih-two" onClick={() => void pickFolder()}>Choose…</button>
              <button type="button" className="ih-go" disabled={making} onClick={() => void makeCopy()} style={{ whiteSpace: "nowrap" }}>Make a copy</button>
            </div>
          </div>
        )}
        {making && (
          <Row title="IRIS prepares the code…" text={cloneDetail || cloneState}>
            <button type="button" className="ih-two" onClick={handleCancel}>Stop</button>
          </Row>
        )}
      </Panel>
      {sourceError && <Note kind="bad">{sourceError}</Note>}

      {isConnected && (
        <>
          <h2>Your repositories</h2>
          <Panel choice label="Repository">
            {repos.map((r) => (
              <Pick key={r.full_name} on={selectedRepo === r.full_name} title={r.name} busy={making}
                text={`${r.visibility} · ${r.default_branch}${r.updated_at ? ` · changed ${ago(r.updated_at)}` : ""}`} onPick={() => void handleSelectRepo(r.full_name)} />
            ))}
            {!repos.length && (reposData ? <Row title="No repositories found." text="Your token needs the scope “repo”." />
              : <Row title={reposError ? "Your repositories could not be read." : "Reading your repositories…"} />)}
          </Panel>
          <h2>SSH keys</h2>
          <Panel>
            {sshKeys.map((k) => (
              <Row key={k.id} title={k.title} text={<code>{k.key.length > 60 ? `${k.key.slice(0, 40)}…${k.key.slice(-12)}` : k.key}</code>}>
                <button type="button" className="ih-two" onClick={() => handleCopy(k.key, String(k.id))}>{copiedKey === String(k.id) ? "Copied" : "Copy"}</button>
                <button type="button" className="ih-two bad" disabled={deleteKey.isPending} onClick={() => handleDelete(k.id)}>Delete</button>
              </Row>
            ))}
            {!sshKeys.length && <Row title="No SSH keys on this account." text="You can add keys on GitHub, under Settings." />}
            <Row title="On GitHub">
              <a className="ih-two" href="https://github.com/settings/tokens" target="_blank" rel="noopener noreferrer">Tokens</a>
              <a className="ih-two" href="https://github.com/settings/keys" target="_blank" rel="noopener noreferrer">SSH keys</a>
              <a className="ih-two" href="https://github.com/settings/repositories" target="_blank" rel="noopener noreferrer">Repositories</a>
            </Row>
          </Panel>
        </>
      )}
    </Page>
  );
};

export default GitHubPage;
